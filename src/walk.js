import { clamp, floor, rad } from './geometry.js'

// Renderer X/Z in cm. Conservative footprints include space for the viewer.
// These are navigation limits only, never clinical collision checks.
export function location(x, z, s) {
  if (Math.abs(x)>366 || z < -260 || z > 455) return 'Wall'
  if ((x < -170 && z < -210) || (x > 170 && z > 405)) return 'Storage'
  if (Math.abs(x)<138 && z>-240 && z<-50) return 'Gantry'
  if (Math.abs(x)<(s.kv || s.mv ? 185 : 145) && z>=-50 && z<72) return 'Treatment head and arms'
  const cos = Math.cos(s.rot * rad), sin = Math.sin(s.rot * rad)
  const u = x*cos-z*sin, v = x*sin+z*cos
  if (Math.abs(u)<60 && Math.abs(v-115)<60) return 'Couch base'
  if (Math.abs(u-s.x)<48 && Math.abs(v+s.y-52)<136) return 'Couch'
  for (const o of Object.values(s.objects))
    if (Math.hypot(u-s.x-o.x,v+s.y+o.y)<42) return 'Equipment'
  return ''
}

export function step(p, s, side, forward) {
  const dx = side*Math.cos(p.yaw)+forward*Math.sin(p.yaw)
  const dz = side*Math.sin(p.yaw)-forward*Math.cos(p.yaw)
  const n = Math.max(1, Math.ceil(Math.hypot(dx,dz)/5))
  let blocked = ''
  for (let i=0;i<n;i++) {
    const x = location(p.x+dx/n,p.z,s)
    if (!x) p.x += dx/n
    const z = location(p.x,p.z+dz/n,s)
    if (!z) p.z += dz/n
    blocked = x || z
  }
  return blocked
}

export function walkMode(canvas, state, invalidate) {
  const $ = id => document.getElementById(id)
  const keys = new Set()
  const pose = { x:-205, z:240, yaw:0.707, pitch:-0.12, fov:66 }
  let active = false, crouch = false, previous = 0
  const stop = () => { keys.clear(); previous = 0 }
  const look = (dx,dy) => {
    pose.yaw += dx
    pose.pitch = clamp(pose.pitch-dy,-1.42,1.42)
    invalidate(true)
  }
  function update() {
    pose.y = floor + (crouch ? 98 : +$('eyeHeight').value)
    pose.fov = +$('walkFov').value
    $('stance').textContent = crouch ? 'Stand' : 'Crouch'
    $('walkInfo').textContent = Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
    invalidate()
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
  $('layout').onchange = stop
  $('walk').onclick = () => setActive(!active)
  $('stance').onclick = () => { crouch = !crouch; update() }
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
    if (active && document.pointerLockElement === canvas) look(e.movementX*.003,e.movementY*.003)
  })
  const bindings = () => [...$('layout').value,'arrowleft','arrowright','arrowup','arrowdown']
  document.addEventListener('keydown', e => {
    if (!active || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
    if (e.key === 'Escape' && !document.pointerLockElement) return setActive(false)
    if (e.target.matches?.('input,select,textarea')) return
    const key = e.key.toLowerCase()
    if (key === 'c' && !e.repeat) $('stance').click()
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
    const obstacle = step(pose,state(),side,forward)
    $('walkInfo').textContent = obstacle || Math.round(pose.y-floor)+' cm · '+pose.fov+'°'
  }
  for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => {
    const [side, forward] = b.dataset.step.split(',').map(Number)
    move(side*15,forward*15)
    invalidate()
  }
  function advance(t) {
    if (!active) return false
    if (location(pose.x,pose.z,state())) {
      pose.x = -205
      pose.z = 240
      $('walkInfo').textContent = 'Repositioned'
    }
    if (!keys.size || document.hidden || document.querySelector('dialog[open]')) {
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
    get pose() { return active ? pose : null }, advance, stop,
    exit() { if (active) setActive(false) },
    drag(dx,dy) { if (!document.pointerLockElement) look(dx*.004,dy*.004) },
    reset() { Object.assign(pose,{x:-205,z:240,yaw:.707,pitch:-.12}); crouch=false; setActive(false) },
  }
}
