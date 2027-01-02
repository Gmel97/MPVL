import { localAt, suiteById, suites, worldAt } from './campus.js'

export function nearEntrance(eye) {
  return suites.find(room=>{
    const {u,v}=localAt(room,eye.x,eye.z)
    return u<=0 && u>=-185 && Math.abs(v)<125
  })
}

// Temporary inspection cameras only. Walking and access checks use the
// learner's unchanged position and never the borrowed view.
export function fittingView(id,part) {
  const room=suiteById[id]
  const [u,v,y,a,b,h]={
    cabinet:[218,-25,22,225,-221,-20],
    drawer:[383,120,13,520,87,-65],
    door:[235,0,28,0,0,-8],
    light:[55,12,20,565,0,58],
  }[part]
  const p=worldAt(room,u,v), target=worldAt(room,a,b)
  return {...p,y,yaw:Math.atan2(target.x-p.x,p.z-target.z),
    pitch:Math.atan2(h-y,Math.hypot(a-u,b-v)),fov:70,department:true}
}

const navy=0x1b3649, silver=0xb2c5cd, white=0xe5ecef, wood=0xdfb687
export function buildFittings(room,inside,{box,group,batchMarks},suite) {
  const panels=group(room)
  panels.name=suite.id+'-door'
  const leaves=[]
  for (const sign of [-1,1]) {
    const leaf=group(panels)
    leaves.push(leaf)
    const z=sign*55
    box(leaf,wood,0,-13,z,8,232,110)
    for (const x of [-5,5]) {
      box(leaf,navy,x,36,z,3,82,75)
      box(leaf,0x8bb4c4,x*1.45,36,z,3,74,68)
      box(leaf,suite.color,x,-76,z,3,12,110)
      box(leaf,navy,x*1.55,-22,sign*14,5,48,4)
    }
    batchMarks(leaf,0)
  }
  const cabinet=group(inside)
  cabinet.name=suite.id+'-cabinet'
  for (const sign of [-1,1]) {
    box(cabinet,white,225+sign*43,-32,-219,86,189,4)
    box(cabinet,navy,225+sign*8,-19,-215,3,30,5)
    box(cabinet,suite.color,225+sign*43,36,-216,63,7,2)
  }
  batchMarks(cabinet,0)
  const drawer=group(inside)
  drawer.name=suite.id+'-drawer'
  if (suite.id!=='simulation') {
    box(drawer,white,536,-68,89,4,22,66)
    box(drawer,silver,533,-62,89,3,3,22)
    box(drawer,navy,552,-77,89,31,2,62)
    for (const side of [-1,1]) box(drawer,silver,552,-70,89+30*side,30,13,2)
    for (let i=0;i<3;i++) {
      box(drawer,white,552,-74+i*2,87+i*2,22,1.8,39)
      box(drawer,suite.color,552,-73+i*2,69+i*2,21,1,4)
    }
    batchMarks(drawer,0)
  }
  const lightSwitch=box(room,white,8,0,143,7,20,14)
  const switchKey=box(lightSwitch,suite.color,5,0,0,5,10,6)
  const materials=[]
  inside.traverse(o=>{
    if (o.isMesh && o.userData.tag!=='lit') materials.push([o.userData,o.userData.c])
  })
  let dim=false, open=false
  let previous
  return routes=>{
    const fraction=routes?.doorFraction(suite.id) ?? 1
    if (fraction!==previous) {
      previous=fraction
      const travel=116*fraction*fraction*(3-2*fraction)
      // Slide clear of the jambs on the atrium side of the wall.
      leaves.forEach((leaf,i)=>{
        leaf.position.set(-13,0,i?travel:-travel)
        leaf.updateMatrixWorld(true)
      })
    }
    cabinet.visible=!routes?.cabinets.has(suite.id)
    const extended=!!routes?.drawers.has(suite.id)
    if (open!==extended) {
      open=extended
      drawer.position.x=open?-29:0
      drawer.updateMatrixWorld(true)
    }
    const reduced=!!routes?.dim.has(suite.id)
    if (dim===reduced) return
    dim=reduced
    switchKey.rotation.z=dim?-.38:.38
    switchKey.updateMatrixWorld(true)
    for (const [data,c] of materials) {
      const factor=data.tag==='fixture' ? .22 : .57
      data.c=dim ? (Math.floor((c>>16)*factor)<<16) | (Math.floor((c>>8&255)*factor)<<8) | Math.floor((c&255)*factor) : c
    }
  }
}

const el=id=>document.getElementById(id)
export function roomPanel(id,routes,eye,modal,refresh) {
  const suite=suiteById[id]
  modal(suite.name,`<section class="study" id="roomPanel" data-room="${id}" data-view="light">
    <small>Workroom controls</small>
    <button class="border" data-fitting="light"></button>
    <button class="border" data-fitting="door"></button>
    <button class="border" data-fitting="cabinet"></button>
    ${id==='simulation'?'':'<button class="border" data-fitting="drawer"></button>'}
    <p role="status" id="roomMessage"></p>
    <p class="muted">Choose a control to inspect the change. Closing this panel restores your walking view. Map travel opens workroom doors.</p>
  </section>`)
  const panel=el('roomPanel')
  const parts={light:[routes.dim,'Dim lights','Brighten lights'],door:[routes.closed,'Close door','Open door'],
    cabinet:[routes.cabinets,'Open cabinet','Close cabinet'],drawer:[routes.drawers,'Open drawer','Close drawer']}
  function sync() {
    for (const b of panel.querySelectorAll('button')) {
      const [set,off,on]=parts[b.dataset.fitting]
      b.textContent=set.has(id)?on:off
    }
    refresh()
  }
  panel.onclick=e=>{
    const part=e.target.dataset.fitting
    if (!part) return
    const [set]=parts[part]
    panel.dataset.view=part
    el('roomMessage').textContent=''
    if (part==='door') {
      if (!routes.slide(id,eye)) el('roomMessage').textContent='Clear the doorway first.'
    } else {
      if (!set.delete(id)) set.add(id)
      routes.onFitting?.(id,part)
    }
    sync()
  }
  sync()
}
