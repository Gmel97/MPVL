import test from 'node:test'
import assert from 'node:assert/strict'
import { annexStart, worldAt, localAt, suites, suiteById } from '../src/campus.js'
import { initial } from '../src/geometry.js'
import { approachStop, roomAt, transferBB } from '../src/route.js'
import { step, location } from '../src/walk.js'
import { LaserAssignment } from '../src/workboard.js'

test('Walk from the hall around both sides of the atrium to all four assisted stops',()=>{
  const s = initial()
  const p = {x:840,z:-380,yaw:0}
  function go(x,z) {
    assert.equal(step(p,s,x-p.x,p.z-z,true),'')
    assert.ok(Math.hypot(p.x-x,p.z-z)<1e-7)
  }
  go(840,-995)
  const atrium=approachStop('atrium',35)
  go(atrium.x,atrium.z)
  assert.equal(roomAt(p.x,p.z),'atrium')
  go(1655,-995)
  go(2235,-995)
  go(2235,-1615)
  go(1655,-1615)
  go(1655,-995)
  for (const [id,x,z,tx,tz] of [
    ['office',1655,-1590,1159,-1590],['planning',1630,-1615,1630,-2111],
    ['simulation',2210,-1615,2210,-2111],['dosimetry',2235,-1350,2731,-1350],
  ]) {
    const room=suiteById[id], target=approachStop(id,35.5)
    assert.deepEqual([target.x,target.z],[tx,tz])
    go(x,-995)
    go(x,z)
    assert.equal(roomAt(p.x,p.z),'atrium')
    go(tx,tz)
    assert.equal(roomAt(p.x,p.z),id)
    assert.deepEqual(localAt(room,tx,tz),{u:206,v:-25})
    for (const [u,v,name] of [[0,150,'Wall'],[372,-132,'Staff'],[660,0,'Wall'],[120,-280,'Wall']]) {
      const point = worldAt(room,u,v)
      assert.equal(location(point.x,point.z,s,true),name)
    }
    go(x,z)
    go(x,-995)
  }
  go(840,-995)
  go(840,-380)
  assert.equal(roomAt(p.x,p.z),'hall')
  for (const [x,z,name] of [[1250,annexStart,'Wall'],[1945,-1325,'Tree bench'],
    [1945,-810,'Window seat'],[930,-1280,'Lounge'],[2450,-1905,'Wall'],[2530,-900,'Wall']])
    assert.equal(location(x,z,s,false),name)
})

test('Taking the BB, placing, recentering and returning produces distinct pairs from the same 5 mm observation',()=>{
  for (const example of ['laser','couch']) {
    const job = new LaserAssignment(example), s = initial()
    assert.equal(job.place(s),false)
    assert.equal(job.next(s)[2],'shelf')
    assert.ok(transferBB(s,'take'))
    assert.ok(job.place(s))
    assert.equal(job.recenter(s),false)
    s.laser = false
    job.observe(s)
    assert.equal(job.before,null)
    s.laser = true
    job.observe(s)
    assert.equal(job.before.distance,5)
    assert.equal(job.next(s)[2],'pendant')
    assert.ok(job.recenter(s))
    job.observe(s)
    assert.equal(job.before.distance,5)
    assert.equal(job.after.distance,example==='laser'?5:0)
    assert.equal(job.finish(s),false)
    assert.ok(transferBB(s,'collect'))
    assert.equal(job.finish(s),false)
    assert.ok(transferBB(s,'return'))
    assert.equal(job.next(s)[2],'office')
    assert.ok(job.finish(s))
    assert.equal(job.finish(s),false)
  }
})

import { section, startOffset } from '../src/sections.js'
test('The sphere section peaks at its own longitudinal plane and vanishes at tangency',()=>{
  const s = startOffset()
  assert.deepEqual(section({...s,slice:-8}),{inside:true,x:12,z:6,diameter:24,radius:12})
  assert.ok(Math.abs(section(s).diameter-2*Math.sqrt(80))<1e-10)
  assert.equal(section({...s,slice:4}).diameter,0)
  assert.equal(section({...s,slice:52}).inside,true)
  assert.equal(section({...s,slice:53}).inside,false)
})

import { fieldDefaults, fieldCopy, admits, sampleFields } from '../src/fieldStudy.js'
test('Beam projection includes divergence, gantry and collimator rotation and leaf clipping',()=>{
  const {slots:[a,b]} = fieldDefaults()
  assert.equal(admits(a)(4.8,10),false)
  assert.equal(admits(a)(4.8,-10),true)
  assert.equal(admits(b)(0,4),false)
  b.c = 90
  assert.equal(admits(b)(0,4),true)
  const copy = fieldCopy(a)
  copy.leaves[30] = [1,1]
  assert.equal(admits(copy)(0,0),false)
  assert.equal(admits(a)(0,0),true)
  const all = {...a,x1:-20,x2:20}, none = {...a,x1:0,x2:0}
  const r = sampleFields([all,none])
  assert.deepEqual([r.a,r.b,r.both],[100,0,0])
})

import { WaterStudy } from '../src/waterStudy.js'
import { transfer } from '../src/inventory.js'
import { expose } from '../src/dosimetry.js'
import { waterSetup } from '../src/geometry.js'

test('A water assignment needs the manual instruments and uses charge per MU across different MU settings',()=>{
  const s = initial(), lab = new WaterStudy()
  lab.start()
  for (const patch of [{g:90},{x2:3},{leaves:[[1,1]]}])
    assert.equal(lab.next({...s,...patch})[2],'planning')
  assert.equal(lab.next(s)[2],'shelf')
  for (const key of ['water','cable','chamber','detector','thermometer','barometer']) assert.ok(transfer(s,key,'take'))
  assert.equal(lab.next(s)[2],'pendant')
  for (const [k,a] of [['water','place'],['water','fill'],['water','align'],['chamber','mount'],
    ['cable','connect'],['detector','attach'],['detector','plug'],['thermometer','read']]) assert.ok(transfer(s,k,a))
  const atFive = expose(s,waterSetup(s),100)
  lab.observe(s,'charge',atFive)
  assert.deepEqual(lab.points,{})
  assert.ok(transfer(s,'barometer','read'))
  assert.equal(lab.next(s)[2],'console')
  lab.observe(s,'charge',atFive)
  lab.observe(s,'charge',{depth:2,mu:50,charge:10})
  assert.ok(Math.abs(lab.pdd-88)<1e-9)
  assert.ok(!lab.ready)
  lab.observe(s,'pair',{depth:5,corrected:220,reference:105,raw:231})
  assert.ok(lab.ready)
  s.objects.water.temperature = 22
  assert.equal(lab.points.deep.temperature,21.4)
  assert.equal(lab.next(s)[2],'dosimetry')
  lab.start()
  assert.equal(lab.pdd,null)
})

import { Frustum, Matrix4, PerspectiveCamera, Vector3 } from 'three'
import { createVault } from '../src/vault.js'

test('Doorway visibility preserves the moving table, lab display and shared vault state across visits',()=>{
  const scene = createVault(), s = initial(), before = structuredClone(s)
  const table = scene.root.getObjectByName('simulation-table')
  const view = (x,z,monitor)=>scene.update(s,new Vector3(x,35,z),0,0,false,true,monitor)
  const visible = name=>{
    let found = false
    scene.root.traverseVisible(o=>{ if (o.name===name) found=true })
    return found
  }
  view(2235,-1860)
  assert.ok(visible(table.name))
  assert.ok(!visible('planning-contents'))
  view(1630,-2111)
  assert.ok(!visible(table.name))
  view(2725,-1325,{lastCharge:17.6})
  assert.ok(visible('17.6'))
  view(2235,-2105,{simulation:{x:-18,y:17,z:21}})
  assert.ok(visible(table.name))
  const xyz = new Vector3().setFromMatrixPosition(table.matrixWorld)
  assert.ok(xyz.distanceTo(new Vector3(2235-1.8,-13+2.1,-1905-478-1.7))<1e-8)
  view(2725,-1325)
  assert.ok(!visible('17.6'))
  assert.deepEqual(s,before)
})

import { interiorLight } from '../src/lighting.js'
test('Staff turn toward visitors on camera changes and contact shading stays local to each suite',()=>{
  const scene = createVault(), s = initial()
  const [office] = suites
  const who = scene.root.getObjectByName('office-contents').children.find(m=>m.userData.lookAtVisitor)
  const head = who.children[1]
  scene.update(s,new Vector3(office.x-212,35,office.z-55),0,0,false,true)
  const first = head.rotation.y
  scene.update(s,new Vector3(office.x-212,35,office.z+178),0,0,false,true)
  assert.ok(Math.abs(head.rotation.y-first)>.4)
  for (const room of suites) {
    const staff=worldAt(room,372,-132), door=worldAt(room,72,0)
    assert.ok(interiorLight(staff.x,staff.z)<.8)
    assert.ok(interiorLight(door.x,door.z)>.9)
  }
  assert.deepEqual(s,initial())
})

test('Baked scenery and staff meshes contain finite vertex positions and normals',()=>{
  createVault().root.traverse(o=>{
    if (!o.isMesh) return
    for (const key of Object.keys(o.geometry.attributes))
      assert.ok(o.geometry.attributes[key].array.every(Number.isFinite),key)
  })
})

import { insertDefaults, insertSection } from '../src/phantom.js'
import { Shift } from '../src/shift.js'

test('Rotated ellipsoid slices preserve area, obey longitudinal clipping and rotate their major axis',()=>{
  const p = {...insertDefaults(),rx:6,rz:2,angle:90,y:2}
  const cut = insertSection(p)
  assert.ok(cut.inside(3,5))
  assert.ok(!cut.inside(5,0))
  assert.ok(Math.abs(cut.area-9*Math.PI)<1e-10)
  const {slots} = fieldDefaults()
  const result = sampleFields(slots,{...p,y:4})
  assert.equal(result.both,null)
  assert.equal(result.section.area,0)
  assert.ok(result.grid.some(v=>v!==0))
})

test('Noncentral Y slices select the correct leaf, with divergence and rotation',()=>{
  const {slots:[a]} = fieldDefaults()
  a.leaves[34] = [0,0]
  assert.equal(admits(a)(0,0,2.25),false)
  assert.equal(admits(a)(0,0,-2.25),true)
  assert.equal(admits(a)(0,0,4.8),true)
  assert.equal(admits(a)(0,5,4.8),false)
  a.c = 90
  assert.equal(admits(a)(0,0,2.25),true)
})

test('Shift reports retain independent observations and reset explicitly',()=>{
  const log = new Shift()
  log.save('office','First observation')
  log.save('planning','Second observation')
  log.note = '<text>'
  assert.match(log.report(),/First observation[\s\S]*Second observation[\s\S]*<text>/)
  log.reset()
  assert.doesNotMatch(log.report(),/First observation|Second observation|<text>/)
})

import { StaffRoutes, staffX, staffZ } from '../src/campus.js'
import { speaker } from '../src/shift.js'

test('Staff stop for the viewer, remain in their own suite, and take their prompt and collision with them',()=>{
  const s = initial(), routes = new StaffRoutes()
  const view = (id,t)=>worldAt(suiteById[id],staffX(t),staffZ(t))
  for (const {id} of suites) {
    const p = worldAt(suiteById[id],208,0), block = view(id,.8)
    routes.start(id)
    assert.equal(routes.advance('hall',p,0),false)
    for (let i=0;i<35;i++) routes.advance(id,block,i*100)
    const t = routes.position(id)
    assert.ok(t>0 && t<.5)
    assert.ok(Math.hypot(block.x-view(id,t).x,block.z-view(id,t).z)>=55)
    for (let i=35;i<65;i++) routes.advance(id,p,i*100)
    assert.equal(routes.trip,null)
    assert.equal(routes.position(id),1)
    const mark = speaker(id,routes).point
    assert.deepEqual([mark.x,mark.z],[view(id,1).x,view(id,1).z])
    assert.equal(location(mark.x,mark.z,s,true,false,routes),'Staff')
    assert.equal(location(view(id,0).x,view(id,0).z,s,true,false,routes),'')
    routes.start(id)
    for (let i=65;i<95;i++) routes.advance(id,p,i*100)
    assert.equal(routes.position(id),0)
  }
  routes.start('vault')
  assert.equal(routes.trip,null)
  assert.deepEqual(s,initial())
})

test('Lounge clock follows the next unsaved round and the court is hidden behind the storage wall',()=>{
  const scene=createVault(), log=new Shift(), s=initial()
  const view=(id)=>{
    const {x,z}=approachStop(id,35.5)
    scene.update(s,new Vector3(x,35.5,z),0,0,false,true,{shiftMinutes:log.minutes})
  }
  const court=scene.root.getObjectByName('atrium-court')
  view('shelf')
  assert.equal(court.parent.visible,false)
  view('atrium')
  assert.equal(court.visible,true)
  log.save('planning','out of order')
  assert.equal(log.time,'08:00')
  log.save('office','done')
  view('rounds')
  assert.equal(log.time,'09:30')
  assert.ok(Math.abs(scene.root.getObjectByName('round-hour').rotation.z+9.5*Math.PI/6)<1e-9)
  assert.ok(Math.abs(Math.cos(scene.root.getObjectByName('round-minute').rotation.z)+1)<1e-9)
  log.reset()
  assert.equal(log.minutes,480)
})

test('Turning back to an open doorway reveals the atrium without changing the meter reading',()=>{
  const s=initial(), scene=createVault(), camera=new PerspectiveCamera(72,1.6,1,4200)
  const court=scene.root.getObjectByName('atrium-court')
  for (const {id} of suites) {
    const {x,z,yaw}=approachStop(id,35.5)
    camera.position.set(x,35.5,z)
    for (const turn of [0,Math.PI,0]) {
      camera.rotation.y=-yaw+turn
      camera.updateMatrixWorld()
      const frustum=new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(
        camera.projectionMatrix,camera.matrixWorldInverse))
      scene.update(s,camera.position,0,0,false,true,{lastCharge:17.6},frustum)
      assert.equal(court.visible,!!turn)
      assert.ok(scene.root.getObjectByName(id+'-contents').visible)
      if (id==='dosimetry') assert.ok(scene.root.getObjectByName('17.6'))
    }
  }
  assert.deepEqual(s,initial())
})

import { Box3 } from 'three'

test('Mira stays clear of the desk, follows the control aisle and gives way to the learner',()=>{
  const scene=createVault(), s=initial(), routes=new StaffRoutes()
  const mira=scene.root.getObjectByName('staff-control')
  const stop=approachStop('console',35.5)
  const eye=new Vector3(stop.x,35.5,stop.z)
  assert.equal(location(1104,139,s,true,false,routes),'Control desk')
  for (const end of [1,0]) {
    routes.start('control')
    for (let time=0;time<=2000;time+=50) {
      routes.advance('control',eye,time)
      scene.update(s,eye,0,0,false,true,{routes})
      const p=speaker('control',routes).point
      const pos=mira.getWorldPosition(new Vector3())
      assert.deepEqual([pos.x,pos.z],[p.x,p.z])
      const bounds=new Box3().setFromObject(mira,true)
      assert.ok(bounds.min.x>1215 && bounds.max.z<244)
      assert.equal(location(p.x,p.z,s,true,false,routes),'Staff')
      assert.equal(location(stop.x,stop.z,s,true,false,routes),'')
      assert.ok(interiorLight(p.x,p.z,null,null,routes.control)<.8)
    }
    assert.equal(routes.control,end)
  }
  routes.start('control')
  for (let i=0;i<25;i++) routes.advance('control',{x:1362,z:183},i*100)
  assert.ok(routes.trip.blocked && routes.control>0 && routes.control<1)
  routes.reset()
  assert.equal(routes.control,0)
  assert.equal(routes.trip,null)
  assert.deepEqual(s,initial())
})
