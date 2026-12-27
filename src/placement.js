import { Plane, Raycaster, Vector3 } from 'three'
import { couch, reference, items, clamp } from './geometry.js'

// The pointer selects a point on the horizontal plane through the physical reference.
// Convert back to local couch coordinates before applying the drag displacement.
export function planePoint(camera, ndc, s, key) {
  const caster = new Raycaster()
  caster.setFromCamera(ndc,camera)
  const { ray } = caster
  if (Math.abs(ray.direction.y)<.035) return null
  const plane = new Plane(new Vector3(0,1,0),-reference(s,key).y)
  const hit = ray.intersectPlane(plane,new Vector3())
  if (!hit) return null
  const local = hit.applyMatrix4(couch(s).invert())
  return { x:local.x, y:-local.z }
}
export function place(object, x, y, grid = .1) {
  object.x = clamp(Math.round(x/grid)*grid,-25,25)
  object.y = clamp(Math.round(y/grid)*grid,-100,50)
  object.x = Number(object.x.toFixed(1))
  object.y = Number(object.y.toFixed(1))
}

export function positionTool(state, refresh) {
  const grip = document.getElementById('grip')
  const view = document.getElementById('scene')
  let camera, drag, selected = null
  const history = [], future = []
  function reset() {
    selected = drag = null
    history.length = future.length = 0
    grip.hidden = true
  }
  function controls() {
    for (const [name,list] of [['undo',history],['redo',future]]) {
      const button = document.querySelector('[data-place="'+name+'"]')
      if (button) button.disabled = !list.length
    }
  }
  function save(before) {
    if (['x','y','r'].every(k=>selected[k]===before[k])) return
    history.push(before)
    if (history.length>50) history.shift()
    future.length = 0
  }
  const snapshot = () => ({x:selected.x,y:selected.y,r:selected.r})
  function act(action) {
    const s = state()
    if (action === 'toggle') {
      if (selected) reset()
      else selected = s.objects[s.active]
    } else if (selected) {
      const before = snapshot()
      if (action === 'undo' || action === 'redo') {
        const [from,to] = action === 'undo' ? [history,future] : [future,history]
        if (from.length) { to.push(before); Object.assign(selected,from.pop()) }
      } else {
        if (action === 'snap') place(selected,0,0)
        if (action === 'turn') selected.r = (selected.r+270)%360-180
        save(before)
      }
    }
    refresh()
  }
  function draw(cam) {
    camera = cam
    if (!selected) return
    const s = state()
    const p = reference(s,s.active).project(cam)
    grip.hidden = Math.abs(p.z)>1 || Math.abs(p.x)>.98 || Math.abs(p.y)>.98
    grip.style.left = (p.x+1)*50+'%'
    grip.style.top = (1-p.y)*50+'%'
    grip.textContent = items[s.active][0]+' · '+selected.x.toFixed(1)+' / '+selected.y.toFixed(1)
  }
  function point(e) {
    const r = view.getBoundingClientRect()
    return planePoint(camera, {x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},
      state(),state().active)
  }
  grip.onpointerdown = e => {
    if (!selected || drag) return
    const start = point(e)
    if (!start) { grip.textContent = 'Tilt view or use arrows'; return }
    grip.setPointerCapture(e.pointerId)
    drag = { start, before:snapshot(), id:e.pointerId }
  }
  grip.onpointermove = e => {
    if (!drag || drag.id!==e.pointerId) return
    const end = point(e)
    if (!end) return
    place(selected,drag.before.x+end.x-drag.start.x,drag.before.y+end.y-drag.start.y,e.shiftKey?1:.1)
    refresh(true)
  }
  grip.onlostpointercapture = () => {
    if (!drag) return
    save(drag.before)
    drag = null
    refresh()
  }
  grip.onkeydown = e => {
    if (!selected || !e.key.startsWith('Arrow')) return
    e.preventDefault()
    e.stopPropagation()
    const before = snapshot(), n = e.shiftKey?1:.1
    place(selected,selected.x+n*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),
      selected.y+n*((e.key==='ArrowUp')-(e.key==='ArrowDown')))
    save(before)
    refresh()
  }
  function panel() {
    return `<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90°</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`
  }
  function sync(locked) {
    const toggle = document.querySelector('[data-place="toggle"]')
    if (!toggle) return
    if (locked) reset()
    toggle.disabled = locked
    toggle.textContent = selected ? 'Finish positioning' : 'Position in vault'
    document.getElementById('moves').hidden = !selected
    controls()
  }
  return { panel, draw, reset, sync, act }
}
