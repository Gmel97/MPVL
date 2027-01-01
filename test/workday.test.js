import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { align, initial, measure, reference, setSlabs, slabCount } from '../src/geometry.js'
import { placeFromTray, transfer, removeFromCouch, bays } from '../src/inventory.js'
import { odiReading, odiCsv } from '../src/pendant.js'
import { location, step } from '../src/walk.js'
import { createVault } from '../src/vault.js'
import { cartPose } from '../src/cart.js'
import { StaffRoutes, suiteById, suites, handoff, worldAt, localAt, annexObstacle } from '../src/campus.js'
import { approachStop, roomAt } from '../src/route.js'
import { speaker, Shift } from '../src/shift.js'
import { lightMaskKey } from '../src/display.js'
import { BallSeries, prepareBall, ballIssue } from '../src/cardinal.js'
import { logCsv } from '../src/qaPanel.js'

test('Fixed couch, plate count and independent optical records agree through storage, rotation and realignment',()=>{
  const s=initial(), rows=[odiReading(s)], key=lightMaskKey(s)
  for (const n of [0,11,1.5,Infinity]) assert.equal(setSlabs(s,n),false)
  assert.equal(slabCount(s),5)
  assert.ok(setSlabs(s,8))
  assert.notEqual(key,lightMaskKey(s))
  assert.equal(s.z,-10)
  assert.equal(measure(s).distance,94)
  rows.push(odiReading(s))
  assert.match(odiCsv(rows),/100.0000,5\r\n2,.*94.0000,8/)
  placeFromTray(s,'ruler')
  assert.equal(s.objects.ruler.h,16)
  setSlabs(s,4)
  assert.equal(s.objects.ruler.h,8)
  assert.equal(measure(s).distance,101.7)
  removeFromCouch(s,'ruler')
  for (const action of ['collect','return','take','place']) assert.ok(transfer(s,'slabs',action))
  assert.equal(s.z,-8)
  Object.assign(s.objects.slabs,{x:8,y:12,r:50,h:3})
  s.rot=90
  align(s,'slabs')
  assert.equal(s.z,-11)
  assert.ok(reference(s,'slabs').length()<1e-8)
  s.g=60
  setSlabs(s,6)
  assert.ok(Math.abs(measure(s).distance-92)<1e-8)
})

test('Cart steers around obstructions and never crosses the shut vault door',()=>{
  const s=initial()
  const clear=(x,z)=>location(x,z,s,false)
  const spot=cartPose({x:1950,z:-980,yaw:Math.PI/2},clear)
  assert.equal(spot.x,2066)
  assert.equal(spot.z,-980)
  const door=cartPose({x:780,z:-117,yaw:-Math.PI/2},clear)
  assert.ok(!door || door.x>704)
  assert.equal(cartPose({x:0,z:0,yaw:0},()=>true),null)
})

test('Slab layers, cart and nine cargo slots reuse their meshes without mutating measurements',()=>{
  const scene=createVault(),s=initial(),eye=new Vector3(1400,35,-980)
  const cart=scene.root.getObjectByName('kit-cart')
  const slots=Object.keys(bays)
  const meshes=new Set()
  cart.traverse(o=>{if(o.isMesh) meshes.add(o.geometry)})
  for (let i=1;i<=10;i++) {
    setSlabs(s,i)
    scene.update(s,new Vector3(100,50,212),0,0)
    assert.equal(scene.root.getObjectByName('slab-10').visible,i===10)
    assert.ok(!cart.visible)
    transfer(s,'slabs','collect')
    for (const k of slots) transfer(s,k,'take')
    const before=structuredClone(s)
    scene.update(s,eye,0,0,false,true,{},null,{x:1516,z:-980,yaw:Math.PI/2})
    assert.ok(cart.visible)
    for (const k of slots) assert.ok(cart.getObjectByName('cart-'+k).visible)
    cart.traverse(o=>{if(o.isMesh) assert.ok(meshes.has(o.geometry))})
    assert.deepEqual(s,before)
    assert.ok(transfer(s,'slabs','place'))
  }
})

test('All handoffs stay on walkable floor, clear assisted stops, wait for closed doors and return',()=>{
  for (const {id} of suites) {
    const routes=new StaffRoutes(), target=handoff[id], eye=approachStop(id,35)
    const from=speaker(id,routes).point
    routes.send(id)
    assert.equal(speaker(id,routes),null)
    assert.ok(routes.toggleDoor(id,eye))
    for (let i=0;i<70;i++) routes.advanceVisit(eye,i*100)
    assert.match(routes.visit.blocked,/Waiting at/)
    assert.ok(localAt(suiteById[id],routes.visit.x,routes.visit.z).u>=40)
    routes.toggleDoor(id,eye)
    const stops=[id,target].map(r=>approachStop(r,35))
    for (let i=70;i<600 && routes.visit;i++) {
      routes.advanceVisit(eye,i*100)
      const v=routes.visit
      if (!v) break
      assert.equal(annexObstacle(v.x,v.z,{closed:routes.closed,visit:{home:id,x:Infinity,z:Infinity},position:k=>routes.position(k)}),'',id+' '+v.x+' '+v.z)
      for (const p of stops) assert.ok(Math.hypot(v.x-p.x,v.z-p.z)>55)
      if (v.arrived) {
        assert.equal(roomAt(v.x,v.z),target)
        routes.recall()
      }
    }
    assert.equal(routes.visit,null)
    assert.ok(speaker(id,routes).point.equals(from))
  }
})

test('An occupied threshold stays open. A closed suite door blocks walking in both directions',()=>{
  for (const suite of suites) {
    const routes=new StaffRoutes(), s=initial()
    assert.equal(routes.toggleDoor(suite.id,suite),false)
    assert.equal(routes.toggleDoor(suite.id,worldAt(suite,110,0)),true)
    for (const sign of [-1,1]) {
      const p={...worldAt(suite,sign*70,0),yaw:0}
      assert.equal(step(p,s,-sign*140*suite.dx,sign*140*suite.dz,false,false,routes),'Workroom door closed')
      assert.ok(localAt(suite,p.x,p.z).u*sign>=28)
    }
    routes.reset()
    assert.equal(annexObstacle(suite.x,suite.z,routes),'')
  }
})

test('Cardinal views require the BB and keep only matching captured coordinates in the live series',()=>{
  const s=initial(), series=new BallSeries(), log=[]
  const record=row=>{ log.push(row); return row }
  assert.equal(prepareBall(s,[0,0,0]),false)
  assert.ok(transfer(s,'bb','take'))
  assert.equal(prepareBall(s,[1,1,6]),false)
  assert.ok(prepareBall(s,[3,1,-2]))
  assert.equal(s.carried.bb,undefined)
  assert.equal(s.z,-5.2)
  assert.equal(ballIssue(s),'')
  for (const [angle,u,d] of [[0,3,1002],[90,2,997],[180,-3,998],[270,-2,1003]]) {
    s.g=angle
    assert.ok(series.acquire(s,record))
    const p=series.current(s,log).at(-1)
    assert.ok(Math.abs(p.u-1000*u/d)<1e-8)
    assert.ok(Math.abs(p.v-1000/d)<1e-8)
  }
  assert.match(series.table(s,log),/Maximum of four · 3.17 mm/)
  series.acquire(s,record)
  assert.equal(series.current(s,log).length,4)
  assert.equal(log.length,5)
  const previous=logCsv(log)
  for (const patch of [{g:45},{x2:5},{c:90},{rot:5},{mv:false},{leaves:[[0,0]]},{x:2}])
    assert.equal(series.acquire({...s,...patch},record),undefined)
  assert.equal(series.next({...s,g:45,x2:5},log)[2],'pendant')
  s.z=-5
  assert.equal(series.current(s,log).length,0)
  assert.equal(logCsv(log),previous)
  series.acquire(s,record)
  assert.equal(series.current(s,log).length,1)
  log.length=0
  assert.equal(series.current(s,log).length,0)
  assert.ok(prepareBall(s,[0,0,0]))
  series.acquire(s,record)
  assert.equal(series.current(s,log)[0].distance,0)
})

test('Scheduled handoffs run once per workroom and wait for the learner to move',()=>{
  const routes=new StaffRoutes(), log=new Shift()
  log.onHandoff=id=>routes.send(id)
  log.save('simulation','first')
  log.save('simulation','revised')
  log.save('meter','no trip')
  log.save('planning','second')
  assert.deepEqual(routes.queue,['planning'])
  const eye=worldAt(suiteById.simulation,222,-140)
  for (let i=0;i<40;i++) routes.advanceVisit(eye,i*100)
  assert.match(routes.visit.blocked,/step aside/)
  assert.ok(Math.hypot(eye.x-routes.visit.x,eye.z-routes.visit.z)>=55)
  const aside=approachStop('atrium',35)
  for (let i=40;i<700;i++) routes.advanceVisit(aside,i*100)
  assert.equal(routes.visit.home,'planning')
  assert.ok(routes.visit.arrived)
  routes.reset()
  assert.equal(routes.visit,null)
})

test('Room controls, daylight and staff visits share one reusable scene and reset independently of the setup',()=>{
  const {root,update}=createVault(), s=initial(), before=structuredClone(s)
  const eye=new Vector3(1350,35,-971), routes=new StaffRoutes()
  const render=shiftMinutes=>update(s,eye,0,0,false,true,{routes,shiftMinutes})
  const office=root.getObjectByName('office-contents')
  const jo=office.children.find(o=>o.userData.lookAtVisitor)
  const colors=node=>{
    const palette=[]
    node.traverse(o=>{if(o.isMesh) palette.push(o.userData.c)})
    return palette
  }
  const cabinet=root.getObjectByName('office-cabinet')
  const drawer=root.getObjectByName('office-drawer')
  const door=root.getObjectByName('office-door')
  render(480)
  const clothing=colors(jo), original=colors(cabinet)
  const sky=colors(root.getObjectByName('atrium-court'))
  routes.dim.add('office')
  routes.cabinets.add('office')
  routes.drawers.add('office')
  routes.toggleDoor('office',eye)
  render(660)
  assert.ok(door.children.every(o=>o.position.z===0) && !cabinet.visible && drawer.position.x<0)
  assert.notDeepEqual(colors(cabinet),original)
  assert.notDeepEqual(colors(root.getObjectByName('atrium-court')),sky)
  routes.send('office')
  render(930)
  assert.notEqual(jo.parent,office)
  assert.deepEqual(colors(jo),clothing)
  routes.reset()
  render(480)
  assert.equal(jo.parent,office)
  assert.ok(door.visible && door.children.every(o=>Math.abs(o.position.z)===116) && cabinet.visible && drawer.position.x===0)
  assert.deepEqual(colors(cabinet),original)
  assert.deepEqual(colors(root.getObjectByName('atrium-court')),sky)
  assert.deepEqual(s,before)
})

test('Every open workroom threshold admits slow and fast steps both ways',()=>{
  const routes=new StaffRoutes(),s=initial()
  for (const suite of suites) for (const v of [-78,0,78]) {
    for (const stride of [.5,1,2,5,15]) for (const sign of [-1,1]) {
      const p={...worldAt(suite,sign*75,v),yaw:0}
      for (let d=0;d<150;d+=stride)
        assert.equal(step(p,s,-sign*stride*suite.dx,sign*stride*suite.dz,false,false,routes),'',suite.id)
      assert.equal(localAt(suite,p.x,p.z).u,-sign*75)
    }
  }
})
