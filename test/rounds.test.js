import test from 'node:test'
import assert from 'node:assert/strict'
import { Pattern } from '../src/pattern.js'
import { factorSummary } from '../src/patternPanel.js'
import { reference, initial, setSlabs, setupTank, mountChamber, align, waterSetup, setWaterDepth } from '../src/geometry.js'
import { surveyPoint, surveyEdit } from '../src/survey.js'
import { Shift } from '../src/shift.js'
import { StaffRoutes, suites, annexObstacle, worldAt } from '../src/campus.js'
import { placeBase, transfer } from '../src/inventory.js'
import { location } from '../src/walk.js'
import { parkCart, parkingPads } from '../src/cart.js'
import { readPad, stick } from '../src/gamepad.js'
import { createVault } from '../src/vault.js'
import { Vector3 } from 'three'

function example(id,seed=1) {
  const run=new Pattern(id,seed), s=initial(), log=[]
  const record=row=>{log.push(row); return row}
  assert.ok(run.prepare(s,3,-6))
  assert.equal(reference(s,'slabs').length(),0)
  assert.equal(s.x,-3)
  assert.equal(s.y,6)
  return {s,run,log,record}
}

test('The partial star only includes completed unique angles and fits six distinct axes',()=>{
  const {run,s,log,record}=example('star')
  assert.equal(run.acquire(s,()=>null),undefined)
  assert.equal(run.saved(log).length,0)
  for (const angle of [90,60,60,30,0,120]) {
    assert.ok(run.setView(s,angle))
    assert.equal(s.c,angle)
    assert.ok(run.acquire(s,record))
  }
  assert.equal(run.saved(log).length,5)
  assert.equal(log.length,6)
  assert.equal(log[1].metrics['Axis offset (mm)'],-4)
  assert.doesNotMatch(run.inspect(log).html,/Fit X/)
  run.setView(s,150)
  run.acquire(s,record)
  const result=run.inspect(log)
  assert.ok(result.full)
  assert.match(result.summary,/Fit X \(mm\) -0.67 · Fit Y \(mm\) 1.15 · Largest miss from fit \(mm\) 2.67/)
  s.c=11
  assert.equal(run.acquire(s,record),undefined)
  s.c=150
  setSlabs(s,4)
  assert.ok(run.issue(s))
  log.length=0
  assert.equal(run.inspect(log).full,false)
})

test('Pickets use the selected bank geometry and independently repeat a seeded fault',()=>{
  const {run,s,log,record}=example('fence')
  assert.deepEqual(run.params,new Pattern('fence',1).params)
  for (const x of [-80,-40,0,40,80]) {
    run.setView(s,x)
    assert.deepEqual(s.leaves[17],[(x-1)/10,(x+2)/10])
    assert.ok(run.acquire(s,record))
  }
  assert.match(run.inspect(log).summary,/4.00/)
  run.pair=18
  assert.match(run.inspect(log).summary,/3.00 .*0.50/)
  s.leaves[0][0]=0
  assert.equal(run.acquire(s,record),undefined)
  assert.match(run.inspect(log).summary,/3.00/)
  assert.ok(run.inspect(log).full)
})

test('Coincidence requires a marked illuminated surface and matching aperture',()=>{
  const {s,run,record,log}=example('coincidence')
  s.light=false
  assert.ok(!run.mark(s))
  assert.ok(!run.acquire(s,record))
  s.light=true
  s.x1=-7
  assert.ok(!run.mark(s))
  assert.ok(run.setView(s,10))
  assert.ok(run.mark(s))
  s.light=false
  assert.ok(run.acquire(s,record))
  assert.equal(log[0].metrics['ΔY (mm)'],1)
  assert.equal(log[0].metrics['ΔX (mm)'],0)
  assert.ok(transfer(s,'slabs','collect'))
  assert.ok(!run.positioned(s))
  assert.ok(run.prepare(s,0,0))
  assert.ok(!run.inspect(log).full)
  assert.ok(run.issue(s))
  assert.equal(log.length,1)
})

test('Factor handoff requires four center points and shares the original survey denominator',()=>{
  const log=[{width:10,x:1,reading:220}]
  assert.equal(factorSummary(log).next,10)
  for (const width of [20,5,10,15]) {
    assert.ok(factorSummary(log).next)
    log.push({width,x:0,reading:220*(1+.006*(width-10))})
  }
  const result=factorSummary(log)
  assert.equal(result.next,undefined)
  assert.match(result.text,/0.970 .*1.000 .*1.030 .*1.060/)
  const shift=new Shift()
  shift.save('factors',result.text)
  assert.match(shift.report(),/Output factors\n5 cm/)
  assert.equal(shift.time,'08:00')
})

test('Controller dead zone, diagonal speed and alternate right stick mapping',()=>{
  assert.deepEqual(stick(.08,.1),[0,0])
  assert.deepEqual(stick(0,-1),[0,-1])
  assert.ok(Math.abs(Math.hypot(...stick(1,1))-1)<1e-8)
  const pad={mapping:'',axes:[0,0,-1,1,0,-1],buttons:[{pressed:true}]}
  assert.deepEqual(readPad(pad).look,[1,0])
  assert.ok(readPad(pad).buttons[0])
  assert.deepEqual(readPad({...pad,mapping:'standard',axes:[1,0,0,-1]}).look,[0,-1])
})

test('Sliding leaves block both staff and the walker until fully open',()=>{
  const routes=new StaffRoutes(), id='office', door=suites[0]
  const eye=worldAt(door,210,0)
  routes.slide(id,eye)
  routes.advanceDoors(0)
  routes.advanceDoors(260)
  assert.equal(routes.doorFraction(id),.5)
  assert.ok(annexObstacle(door.x,door.z,routes))
  routes.slide(id,eye)
  routes.advanceDoors(300)
  assert.ok(routes.advanceDoors(540))
  assert.ok(annexObstacle(door.x,door.z,routes))
  assert.equal(routes.advanceDoors(600),false)
  assert.equal(annexObstacle(door.x,door.z,routes),'')
})

test('Independent visits advance on active exploration, return home and pause on long gaps',()=>{
  const routes=new StaffRoutes(),eye={x:1350,z:-971}
  routes.routines=true
  routes.advanceRoutine(0)
  routes.advanceRoutine(90000)
  assert.equal(routes.elapsed,0)
  for (let t=0;t<=70000;t+=100) {
    routes.advanceRoutine(90000+t)
    routes.advanceVisit(eye,90000+t)
    if (t===15100) assert.equal(routes.visit.home,'office')
    if (t===36000) assert.equal(routes.visit.arrived,true)
  }
  assert.equal(routes.visit,null)
  routes.reset()
  assert.ok(!routes.routines)
})

test('Parking pads clear fixed geometry and become obstacles. Cable routing leaves readings intact',()=>{
  const s=initial(), routes=new StaffRoutes()
  for (const [room,pad] of Object.entries(parkingPads)) {
    routes.parked=null
    assert.equal(location(pad.x,pad.z,s,true,false,routes),'')
    assert.equal(parkCart(room,pad),null)
    routes.parked=parkCart(room,{x:0,z:0})
    assert.equal(location(pad.x,pad.z,s,true,false,routes),'Parked cart')
  }
  setupTank(s)
  s.objects.water.fill=30
  mountChamber(s)
  s.objects.chamber.connected=true
  assert.ok(!placeBase(s,'x',6))
  assert.ok(placeBase(s,'x',3))
  assert.ok(placeBase(s,'y',-10))
  assert.equal(s.objects.chamber.x,3)
  assert.equal(s.objects.chamber.y,-10)
  align(s,'water')
  setWaterDepth(s,5)
  surveyEdit(s,'width',10)
  const before=surveyPoint(s,waterSetup(s))
  assert.equal(before.reading,220)
  const scene=createVault(), eye=new Vector3(0,55,240)
  const mesh=scene.root.getObjectByName('outer-cable')
  for (let i=0;i<12;i++) {
    assert.ok(placeBase(s,'lead',i%2))
    scene.update(s,eye,0,0)
    assert.equal(mesh.visible,!!(i%2))
    assert.deepEqual(surveyPoint(s),before)
  }
})
