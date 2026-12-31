import { walkKeys } from './keys.js'
import { kitView } from './kit.js'
import { pendantMount, pendantPosition } from './pendant.js'
import { clamp, floor, items, rad } from './geometry.js'
import { atDoor, approachStop, destination, wingObstacle } from './route.js'

// Renderer X/Z in cm. Conservative footprints include space for the viewer.
// These are navigation limits only, never clinical collision checks.
export function location(x, z, s, doorOpen) {
  if (x > 366 && doorOpen !== undefined) return wingObstacle(x,z,doorOpen)
  if (Math.abs(x)>366 || z < -260 || z > 455) return 'Wall'
  if ((x < -170 && z < -210) || (x > 170 && z > 405)) return 'Storage'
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

export function step(p, s, side, forward, doorOpen) {
  const dx = side*Math.cos(p.yaw)+forward*Math.sin(p.yaw)
  const dz = side*Math.sin(p.yaw)-forward*Math.cos(p.yaw)
  const n = Math.max(1, Math.ceil(Math.hypot(dx,dz)/5))
  let blocked = ''
  for (let i=0;i<n;i++) {
    const x = location(p.x+dx/n,p.z,s,doorOpen)
    if (!x) p.x += dx/n
    const z = location(p.x,p.z+dz/n,s,doorOpen)
    if (!z) p.z += dz/n
    blocked = x || z
  }
  return blocked
}

// Accessible alternative to walking: choose an unoccupied viewpoint on
// the operator side. Search in the base frame so the stop follows couch yaw.
export function pendantStop(s, eyeY) {
  const point = pendantPosition(s)
  for (const angle of [22, 45, 0, 65, -25, -50, 80, -75]) {
    const a = (angle + s.rot) * rad
    const x = point.x - 90*Math.cos(a), z = point.z + 90*Math.sin(a)
    if (!location(x,z,s)) return {
      x, z, yaw: Math.atan2(point.x-x,z-point.z), pitch: Math.atan2(point.y-eyeY,90),
    }
  }
  return null
}

const labStart = () => ({ x:-205, z:240, yaw:0.707, pitch:-0.12 })
const departmentStart = () => ({ x:-217, z:235, yaw:0.87, pitch:-0.19, department:true })

export function walkMode(canvas, state, invalidate) {
  const $ = id => document.getElementById(id)
  const keys = new Set()
  // Temporary operator view toward the outer maze door. Exit restores the
  // learner's own position and sightline, including crouch and lens settings.
  const operator = {...approachStop('console',35.5),y:35.5,yaw:-1.66,pitch:0,fov:66,department:true}
  const door = () => inDepartment ? $('door').checked : undefined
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
  function release() {
    stop()
    if (document.pointerLockElement === canvas) document.exitPointerLock()
  }
  function department(on) {
    if (on === inDepartment) return
    if (on) labWalking = active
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
    if (!on && document.pointerLockElement === canvas) document.exitPointerLock()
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
  $('lock').onclick = async () => {
    try { await canvas.requestPointerLock() }
    catch { $('lock').textContent = 'Drag to look' }
  }
  document.addEventListener('pointerlockerror', () => { $('lock').textContent = 'Drag to look' })
  document.addEventListener('pointerlockchange', () => {
    $('lock').textContent = document.pointerLockElement === canvas ? 'Esc to unlock' : 'Lock mouse'
    stop()
  })
  document.addEventListener('mousemove', e => {
    if (active && !held && document.pointerLockElement === canvas) look(e.movementX*.003,e.movementY*.003)
  })
  const mapping = walkKeys(stop)
  const bindings = () => [...mapping().move,'arrowleft','arrowright','arrowup','arrowdown']
  document.addEventListener('keydown', e => {
    if (!active || held || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
    if (!inDepartment && e.key === 'Escape' && !document.pointerLockElement) return setActive(false)
    if (e.target.matches?.('input,select,textarea')) return
    const key = e.key.toLowerCase()
    if (key === mapping().crouch && !e.repeat) $('stance').click()
    if (!bindings().includes(key)) return
    e.preventDefault()
    keys.add(key)
    invalidate(true)
  })
  document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
  window.addEventListener('blur',stop)
  document.addEventListener('visibilitychange',stop)
  document.addEventListener('focusin',e=>{ if (e.target.matches?.('input,select')) stop() })
  function move(side, forward) {
    const obstacle = step(pose,state(),side,forward,door())
    $('walkInfo').textContent = obstacle || Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
  }
  for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => {
    const [side, forward] = b.dataset.step.split(',').map(Number)
    move(side*15,forward*15)
    invalidate()
  }
  function advance(t) {
    if (!active) return false
    if (location(pose.x,pose.z,state(),door())) {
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
    const distance = dt * +$('walkSpeed').value / Math.max(1,Math.hypot(right-left,forward-back))
    move((right-left)*distance,(forward-back)*distance)
    pose.yaw += (r-l)*dt*1.6
    pose.pitch = clamp(pose.pitch+(u-d)*dt*1.2,-1.42,1.42)
    return true
  }
  return {
    get interact() { return mapping().interact },
    get pose() { return active ? pose : null },
    get view() {
      if (held === 'rack' || held === 'bench') return kitView(held,state(),canvas.clientWidth,canvas.clientHeight)
      return held === 'console' ? operator : active ? pose : null
    }, advance, stop, release, department,
    get inDoorway() {
      const p = inDepartment ? pose : other
      return atDoor(p.x,p.z)
    },
    get held() { return !!held },
    hold(id) { release(); held = id },
    approach(id = 'pendant') {
      id = destination(id,pose.x,door())
      const spot = id === 'pendant' ? pendantStop(state(),pose.y) : approachStop(id,pose.y,pose.x)
      if (!spot) return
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
