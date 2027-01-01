import { Euler, Vector3 } from 'three'
import { bases, placementLimits, environment, bays, benchActions, kit, rackAction, whereabouts } from './inventory.js'
import { couch, equipment, railSlots, tankExercise, waterFill, waterSetup } from './geometry.js'
import { rackX, wingZ } from './route.js'
import { maxRise } from './level.js'

const keys = Object.keys(bays)
const text = {
  take:'Take', return:'Return', place:'Place', mount:'Mount', collect:'Collect', align:'Align',
  connect:'Connect', disconnect:'Disconnect', fill:'Fill', drain:'Drain', read:'Read',
  prepare:'Drain for assembly', attach:'Attach', detach:'Detach', plug:'Plug in', unplug:'Unplug',
}
const el = id => document.getElementById(id)
const point = (key, s) => s.objects[key] ? equipment(s,key) : couch(s)

// Shift the inspection camera parallel to the image plane. Both renderers
// can then use the same centered lens and projected interaction points.
export function kitView(id,s,w,h) {
  const rack = id === 'rack'
  const compact = w <= 740
  const side = compact ? 0 : 366, bottom = compact ? h*.5 : 0
  const distance = rack ? 238 : 116
  const scale = Math.max((rack ? 296 : 100)/(w-side), (rack ? 195 : 94)/(h-bottom))
  const yaw = rack ? Math.PI/2 : .38, pitch = rack ? 0 : -.38
  const focus = rack ? new Vector3(rackX-28,16,wingZ-90) :
    new Vector3(0,s.objects.water ? 17 : 5,0).applyMatrix4(point(s.objects.water ? 'water' : s.active,s))
  const eye = new Vector3(side*scale/2,-bottom*scale/2,distance)
    .applyEuler(new Euler(pitch,-yaw,0,'YXZ')).add(focus)
  return {x:eye.x,y:eye.y,z:eye.z,yaw,pitch,fov:2*Math.atan(h*scale/(2*distance))*180/Math.PI,department:true}
}

function detail(s,key) {
  const { water, chamber } = s.objects
  const loc = whereabouts(s,key)
  if (key === 'thermometer' && water?.temperature != null) return water.temperature.toFixed(1)+' °C'
  if (key === 'barometer' && water?.pressure != null) return water.pressure.toFixed(1)+' kPa'
  if (loc !== 'couch') return loc === 'shelf' ? 'In storage' : 'On cart'
  if (key === 'water') return waterFill(s).toFixed(1)+' cm water'
  if (key === 'chamber' && chamber.mounted) return 'On rail'
  if (key === 'detector') return water.detector.connected ? 'Connected' : 'On rim'
  return key === 'cable' ? 'Connected' : 'On couch'
}

export function conditions(s) {
  const tank = s.objects.water
  return [tank?.temperature != null && tank.temperature.toFixed(1)+' °C',
    tank?.pressure != null && tank.pressure.toFixed(1)+' kPa'].filter(Boolean).join(' · ')
}

export function kitPanel(run,edit) {
  const panel = el('kitPanel'), list = el('kitList'), pins = el('kitPins')
  const markers = new Map()
  let previousRows = ''
  const actionButton = (key,act) => '<button data-item="'+key+'" data-move="'+act+'" aria-label="'+
    text[act]+' '+bays[key].label+'">'+text[act]+'</button>'
  function click(e) {
    const b = e.target.closest('[data-move]')
    if (b) run(b.dataset.item,b.dataset.move)
  }
  list.onclick = pins.onclick = click
  for (const axis of ['X','Y']) {
    const field = el('screw'+axis)
    field.min = -maxRise
    field.max = maxRise
    field.onchange = () => {
      if (field.validity.valid && Number.isFinite(field.valueAsNumber)) edit('rise'+axis,field.valueAsNumber)
      else field.value = field.defaultValue
    }
  }
  const inputs = panel.querySelectorAll('[data-condition]')
  for (const field of inputs) {
    const key = field.dataset.condition
    field.min = environment[key].min
    field.max = environment[key].max
    field.onchange = () => {
      if (field.validity.valid && field.value !== field.defaultValue) edit(key,field.valueAsNumber)
      else field.value = field.defaultValue
    }
  }
  const positions=panel.querySelectorAll('[data-base]')
  for (const control of positions) control.onchange=()=>{
    if (control.validity.valid) edit(control.dataset.base,control.valueAsNumber)
    else control.value=control.defaultValue
  }
  el('leadPath').onchange=e=>edit('lead',+e.target.value)
  const index = el('railSlot')
  for (const [i,z] of railSlots.entries()) index.add(new Option('Slot '+(i+1)+' · Y −'+z+' cm',z))
  index.onchange = () => edit('index',Number(index.value))
  el('kitTilt').onclick = () => { edit('riseX',2.4); edit('riseY',-1.8) }
  function marker(key,action,label,p) {
    const b = document.createElement('button')
    b.dataset.item = key
    b.dataset.move = action
    b.textContent = label
    b.tabIndex = -1 // Matching actions in the list have keyboard focus stops.
    b.title = text[action]+' '+bays[key].label
    pins.append(b)
    markers.set(b,p)
  }
  function sync(s,id,hint) {
    const rack = id === 'rack'
    el('kitTitle').textContent = rack ? '02 · Equipment storage' : '01 · Couch setup'
    el('kitHint').textContent = hint
    el('kitCount').textContent = Object.keys(s.carried).length + ' on cart'
    const rows = []
    pins.replaceChildren()
    markers.clear()
    for (const key of keys) {
      const {label,code,y,z} = bays[key]
      const loc = whereabouts(s,key)
      if (!rack && loc === 'shelf') continue
      const actions = rack ? [rackAction(s,key)].filter(Boolean) : benchActions(s,key)
      if (rack && actions.length)
        marker(key,actions[0],(loc==='shelf' ? '+ ' : '↩ ')+label,new Vector3(rackX-31,y+19,wingZ+z))
      if (!rack && key==='cable' && actions.length)
        marker(key,actions[0],text[actions[0]]+' cable',new Vector3(18,35,22).applyMatrix4(equipment(s,'water')))
      rows.push('<div class="kitRow '+loc+'"><span class="bayCode">'+code+'</span><div>'+label+
        '<small>'+(rack && loc==='shelf' ? (kit.includes(key) ? 'Water kit' : 'In storage') : detail(s,key))+
        '</small></div><div class="kitActions">'+actions.map(a=>actionButton(key,a)).join('')+'</div></div>')
    }
    const focus = document.activeElement
    const html = rows.join('') || '<p>Collect equipment in Storage.</p>'
    if (previousRows !== html) {
      previousRows = html
      list.innerHTML = html
      if (focus.dataset.item) list.querySelector('[data-item="'+focus.dataset.item+'"]')?.focus({preventScroll:true})
    }
    const base=bases.find(k=>s.objects[k])
    el('basePlacement').hidden=rack || !base
    if (!rack && base) {
      for (const field of positions) {
        const axis=field.dataset.base
        const [min,max]=placementLimits(base,axis)
        field.min=min
        field.max=max
        field.disabled=!!s.objects[base].r
        field.value=field.defaultValue=s.objects[base][axis]
      }
    }
    el('leadLine').hidden=rack || !s.objects.chamber?.connected
    el('leadPath').value=s.objects.chamber?.sideLoop?'1':'0'
    const tank = s.objects.water
    el('kitLevel').hidden = rack || !tankExercise(s)
    if (!el('kitLevel').hidden) {
      for (const field of inputs) {
        const key = field.dataset.condition
        field.value = field.defaultValue = (tank.ambient?.[key] ?? environment[key].start).toFixed(1)
      }
      index.value = tank.y===0 || railSlots.includes(-tank.y) ? String(-tank.y) : 'free'
      for (const axis of ['X','Y']) {
        const field = el('screw'+axis)
        field.defaultValue = tank['rise'+axis].toFixed(1)
        if (document.activeElement !== field) field.value = field.defaultValue
      }
      const setup = waterSetup(s)
      const cm = n => n == null ? '—' : n.toFixed(1)+' cm'
      el('kitDepth').textContent = 'SSD '+cm(setup?.ssd)+' · Depth '+cm(setup?.depth)
    }
  }
  return {
    panel,sync,
    show(open) {
      panel.hidden = pins.hidden = !open
      document.body.classList.toggle('usingKit',open)
    },
    draw(camera) {
      for (const [node,point] of markers) {
        const p = point.clone().project(camera)
        node.hidden = Math.abs(p.z)>1 || Math.abs(p.x)>1 || Math.abs(p.y)>1
        node.style.left = (1+p.x)*50+'%'
        node.style.top = (1-p.y)*50+'%'
      }
    },
  }
}
