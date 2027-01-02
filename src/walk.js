import { conversationView } from './conversation.js'
import { fittingView } from './fittings.js'
import { cartPose } from './cart.js'
import { walkKeys } from './keys.js'
import { worldAt, suiteAt, suiteById } from './campus.js'
import { staffPosition } from './feeds.js'
import { kitView } from './kit.js'
import { pendantMount, pendantPosition } from './pendant.js'
import { clamp, floor, items, rad } from './geometry.js'
import { doorX, atDoor, approachStop, destination, wingObstacle } from './route.js'

export const walkSpeed=270 // cm/s at full input

// Renderer X/Z in cm. Conservative footprints include space for the viewer.
// These are navigation limits only, never clinical collision checks.
export function location(x, z, s, doorOpen, staffInside = false, routes) {
  const parked=routes?.parked
  if (parked && Math.hypot(x-parked.x,z-parked.z)<62) return 'Parked cart'
  if (x > 366 && doorOpen !== undefined) return wingObstacle(x,z,doorOpen,routes)
  if (staffInside && Math.hypot(x-staffPosition[0],z-staffPosition[1]) < 45) return 'Vault staff'
  if (x>366 || x < -426 || z < -345 || z > 540) return 'Wall'
  if ((x < -170 && z < -295) || (x > 170 && z > 490)) return 'Storage'
  if (Math.abs(x)<138 && z>-240 && z<-50) return 'Gantry'
  if (Math.abs(x)<(s.kv || s.mv ? 185 : 145) && z>=-50 && z<72) return 'Treatment head and arms'
  const cos = Math.cos(s.rot * rad), sin = Math.sin(s.rot * rad)
  const u = x*cos-z*sin, v = x*sin+z*cos
  if (Math.hypot(u-pendantMount[0],v-pendantMount[2]) < 24) return 'Couch pendant'
  if (Math.abs(u)<60 && Math.abs(v-115)<60) return 'Couch base'
  if (Math.abs(u-s.x)<48 && Math.abs(v+s.y-52)<136) return 'Couch'
  // Circle against each oriented footprint. The chamber origin is its
  // sensitive center, 6.5 cm left of the center of the 17 cm body.
  for (const key in s.objects) {
    const o = s.objects[key], [,w,,d] = items[key]
    const dx = u-s.x-o.x, dz = v+s.y+o.y
    const a = o.r*rad, c = Math.cos(a), sn = Math.sin(a)
    const ox = dx*c-dz*sn-(key==='chamber' ? 6.5 : 0)
    const oz = dx*sn+dz*c
    if (Math.hypot(Math.max(0,Math.abs(ox)-w/2),Math.max(0,Math.abs(oz)-d/2))<22)
      return 'Equipment'
  }
  return ''
}

export function step(p, s, side, forward, doorOpen, staffInside = false, routes) {
  const dx = side*Math.cos(p.yaw)+forward*Math.sin(p.yaw)
  const dz = side*Math.sin(p.yaw)-forward*Math.cos(p.yaw)
  const n = Math.max(1, Math.ceil(Math.hypot(dx,dz)/5))
  let blocked = ''
  for (let i=0;i<n;i++) {
    const x = location(p.x+dx/n,p.z,s,doorOpen,staffInside,routes)
    if (!x) p.x += dx/n
    const z = location(p.x,p.z+dz/n,s,doorOpen,staffInside,routes)
    if (!z) p.z += dz/n
    blocked = x || z
  }
  return blocked
}

// Accessible alternative to walking: choose an unoccupied viewpoint on
// the operator side. Search in the base frame so the stop follows couch yaw.
export function pendantStop(s, eyeY, staffInside = false) {
  const point = pendantPosition(s)
  for (const angle of [22, 45, 0, 65, -25, -50, 80, -75]) {
    const a = (angle + s.rot) * rad
    const x = point.x - 90*Math.cos(a), z = point.z + 90*Math.sin(a)
    if (!location(x,z,s,undefined,staffInside)) return {
      x, z, yaw: Math.atan2(point.x-x,z-point.z), pitch: Math.atan2(point.y-eyeY,90),
    }
  }
  return null
}

const labStart = () => ({ x:-205, z:240, yaw:0.707, pitch:-0.12 })
const departmentStart = () => ({ x:-279, z:315, yaw:0.79, pitch:-0.19, department:true })

export function walkMode(canvas, state, invalidate, monitor = {}, walking) {
  const $ = id => document.getElementById(id)
  const keys = new Set()
  // Temporary operator view toward the outer maze door. Exit restores the
  // learner's own position and sightline, including crouch and lens settings.
  const operator = {...approachStop('console',35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:true}
  const door = () => inDepartment ? $('door').checked : undefined
  const staff = () => inDepartment && monitor.staffInside
  let pose = labStart(), other = departmentStart()
  let active = false, inDepartment = false, labWalking = false, held = false, previous = 0
  const stop = () => { keys.clear(); previous = 0 }
  const look = (dx,dy) => {
    pose.yaw += dx
    pose.pitch = clamp(pose.pitch-dy,-1.42,1.42)
    invalidate(true)
  }
  function update() {
    pose.height = +$('eyeHeight').value
    pose.y = floor + (pose.crouch ? 98 : pose.height)
    pose.fov = +$('walkFov').value
    $('stance').textContent = pose.crouch ? 'Stand' : 'Crouch'
    $('walkInfo').textContent = Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
    invalidate()
  }
  // A station borrows the pointer for its controls. Nested dialogs must
  // neither forget the prior lock nor reacquire it over an open station.
  let resumeLock = false, retryLock = false
  function requestLock() {
    if (!active || held || $('dialog').open || document.hidden || !document.hasFocus()) return
    try {
      canvas.requestPointerLock()?.catch(lockDenied)
    } catch { lockDenied() }
  }
  function lockDenied() {
    $('lock').textContent = 'Lock mouse'
    $('walkInfo').textContent = retryLock ? 'Move to resume mouse lock' : 'Mouse unlocked · drag to look'
  }
  function hold(id,restore = true) {
    if (id) suspend()
    held = id
    if (!id && restore) resume()
  }
  function suspend() {
    resumeLock ||= document.pointerLockElement === canvas || retryLock
    retryLock = false
    release()
  }
  function resume() {
    if (!resumeLock || held || $('dialog').open) return
    resumeLock = false
    // Escape alone may not provide browser activation. In that case
    // use the next intentional movement key as the return gesture.
    retryLock = true
    if (navigator.userActivation?.isActive === false) lockDenied()
    else requestLock()
  }
  function release() {
    stop()
    if (document.pointerLockElement === canvas) document.exitPointerLock()
  }
  function department(on) {
    if (on === inDepartment) return
    if (on) labWalking = active
    resumeLock = retryLock = false
    release()
    held = false
    inDepartment = on
    const saved = pose
    pose = other
    other = saved
    $('eyeHeight').value = pose.height ?? saved.height ?? $('eyeHeight').value
    $('walkFov').value = pose.fov ?? saved.fov ?? $('walkFov').value
    setActive(on || labWalking)
  }
  function setActive(on) {
    active = on
    stop()
    if (!on) {
      resumeLock = retryLock = false
      release()
    }
    $('walkBar').hidden = !on
    $('walk').textContent = on ? 'Exit walk' : 'Walk'
    $('walk').setAttribute('aria-pressed',on)
    $('view').closest('label').hidden = on
    $('fit').hidden = on
    $('viewport').classList.toggle('walking',on)
    if (on) canvas.focus({preventScroll:true})
    update()
  }
  update()
  $('layout').onchange = stop
  $('walk').onclick = () => { if (!inDepartment) setActive(!active) }
  $('stance').onclick = () => { pose.crouch = !pose.crouch; update() }
  $('eyeHeight').oninput = $('walkFov').oninput = update
  $('lock').onclick = requestLock
  document.addEventListener('pointerlockerror',lockDenied)
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas
    $('lock').textContent = locked ? 'Esc to unlock' : 'Lock mouse'
    if (!locked) return stop()
    if (!active || held || $('dialog').open || document.hidden || !document.hasFocus()) return release()
    retryLock = false
    $('walkInfo').textContent = Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
  })
  document.addEventListener('mousemove', e => {
    if (active && !held && document.pointerLockElement === canvas) look(e.movementX*.003,e.movementY*.003)
  })
  const mapping = walkKeys(stop)
  const bindings = () => [...mapping().move,'arrowleft','arrowright','arrowup','arrowdown']
  document.addEventListener('keydown', e => {
    if (!active || held || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
    if (e.key === 'Escape') retryLock = false
    if (!inDepartment && e.key === 'Escape' && !document.pointerLockElement) return setActive(false)
    if (e.target.matches?.('input,select,textarea')) return
    const key = e.key.toLowerCase()
    if (key === mapping().crouch && !e.repeat) $('stance').click()
    if (!bindings().includes(key)) return
    e.preventDefault()
    if (retryLock && !e.repeat) {
      retryLock = false
      requestLock()
    }
    keys.add(key)
    invalidate(true)
  })
  document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
  function loseFocus() { resumeLock = retryLock = false; stop() }
  window.addEventListener('blur',loseFocus)
  window.addEventListener('pagehide',loseFocus)
  document.addEventListener('visibilitychange',loseFocus)
  document.addEventListener('focusin',e=>{ if (e.target.matches?.('input,select')) stop() })
  function move(side, forward) {
    const {x,z}=pose, s=state()
    const obstacle = step(pose,s,side,forward,door(),staff(),monitor.routes)
    const distance=Math.hypot(x-pose.x,z-pose.z)
    if (distance) walking?.(distance,pose,inDepartment && !monitor.routes?.parked && Object.keys(s.carried).length>0)
    $('walkInfo').textContent = obstacle || Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
  }
  for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => {
    const [side, forward] = b.dataset.step.split(',').map(Number)
    move(side*15,forward*15)
    invalidate()
  }
  function advance(t) {
    if (!active) return false
    if (location(pose.x,pose.z,state(),door(),staff(),monitor.routes)) {
      pose.x = -205
      pose.z = 240
      $('walkInfo').textContent = 'Repositioned'
    }
    if (held || !keys.size || document.hidden || document.querySelector('dialog[open]')) {
      stop()
      return false
    }
    const dt = previous ? Math.min(.1,(t-previous)/1000) : 1/60
    previous = t
    const [left,right,forward,back,l,r,u,d] = bindings().map(k=>Number(keys.has(k)))
    const distance = dt * walkSpeed / Math.max(1,Math.hypot(right-left,forward-back))
    move((right-left)*distance,(forward-back)*distance)
    pose.yaw += (r-l)*dt*1.6
    pose.pitch = clamp(pose.pitch+(u-d)*dt*1.2,-1.42,1.42)
    return true
  }
  function cart() {
    const s=state()
    return monitor.routes?.parked ?? cartPose(pose,(x,z)=>location(x,z,s,door(),staff(),monitor.routes))
  }
  return {
    cart,
    drive([side,vertical],[yaw,pitch],dt,speed) {
      if (!active || held) return
      const distance=dt*walkSpeed
      move(side*distance,-vertical*distance)
      look(yaw*speed*dt,pitch*speed*dt*.8)
    },
    startShift() {
      if (inDepartment) return
      other={...departmentStart(),...approachStop('office',35.5)}
    },
    get interact() { return mapping().interact },
    get pose() { return active ? pose : null },
    get view() {
      const speaker=inDepartment && monitor.routes?.greeting?.id
      if (speaker && canvas.clientWidth>760)
        return conversationView(speaker,monitor.routes,pose,canvas.clientWidth,canvas.clientHeight)
      const panel=inDepartment && $('roomPanel')?.dataset
      if (panel?.room && canvas.clientWidth>760) return fittingView(panel.room,panel.view)
      if (inDepartment && $('simulationView') && canvas.clientWidth>760) {
        // Close view along the bore, with space for the sectional image.
        const aspect = canvas.clientWidth/canvas.clientHeight
        return {...worldAt(suiteById.simulation,270,0),y:16,yaw:.34,
          pitch:-.14,fov:Math.min(61,76/aspect),department:true}
      }
      if (held === 'rack' || held === 'bench') return kitView(held,state(),canvas.clientWidth,canvas.clientHeight)
      if (active && inDepartment && !held && monitor.routes?.parked) {
        const spot=monitor.routes.parked
        return {...pose,cart:(pose.x<doorX)===(spot.x<doorX)?spot:null}
      }
      if (active && inDepartment && !held && Object.keys(state().carried).length) {
        const spot=cart()
        if (spot && $('cartContents')) return {...pose,cart:spot,yaw:spot.yaw,
          y:floor+154,pitch:-.69,fov:65}
        return {...pose,cart:spot}
      }
      return held === 'console' ? operator : active ? pose : null
    }, advance, stop, suspend, resume, department,
    get inDoorway() {
      const p = inDepartment ? pose : other
      return atDoor(p.x,p.z)
    },
    get held() { return !!held },
    hold,
    approach(id = 'pendant') {
      id = destination(id,pose.x,door())
      const spot = id === 'pendant' ? pendantStop(state(),pose.y,staff()) : approachStop(id,pose.y,pose.x)
      if (!spot) return
      // Assisted visits open only ordinary workroom doors. The vault
      // door always uses destination() and its explicit control.
      if (inDepartment && monitor.routes) {
        for (const key of [suiteAt(pose.x,pose.z)?.id,id])
          if (suiteById[key]) {
            monitor.routes.closed.delete(key)
            monitor.routes.sliding.delete(key)
          }
      }
      stop()
      Object.assign(pose,spot)
      canvas.focus({preventScroll:true})
      invalidate()
    },
    exit() { if (active) setActive(false) },
    drag(dx,dy) { if (!held && !document.pointerLockElement) look(dx*.004,dy*.004) },
    reset() {
      department(false)
      pose = labStart()
      other = departmentStart()
      setActive(false)
    },
  }
}
