import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, measure, setupWaterScan, setupLaserQA, waterSetup } from '../src/geometry.js'
import { expose } from '../src/dosimetry.js'
import { location, step } from '../src/walk.js'
import { approachStop, atDoor, bbLocation, destination, doorX, laserRecord, roomAt, stations,
  stops, throughMaze, transferBB, tripStep } from '../src/route.js'
import { createVault } from '../src/vault.js'
import { beamBlock, SimulatedExposure } from '../src/delivery.js'

test('Walk the bends to both rooms and back, with no shortcut through a wall or closed door', () => {
  const s = initial(), p = {x:285,z:210,yaw:0}
  const move = (dx,dz,open=true) => step(p,s,dx,-dz,open)
  const room = () => roomAt(p.x,p.z)
  assert.equal(step({...p},s,220,0),'Wall') // Laboratory Walk stays inside.
  assert.equal(move(245,0,false),'')
  assert.equal(room(),'maze')
  assert.equal(move(0,-330,false),'')
  const here = {...p}
  assert.equal(move(320,0,false),'Vault door closed')
  assert.ok(p.x < doorX && !atDoor(p.x,p.z))
  assert.equal(move(156,0),'')
  assert.equal(room(),'hall')
  assert.equal(move(0,-300),'')
  assert.equal(move(350,0),'')
  assert.equal(room(),'storage')
  assert.equal(move(-350,0),'')
  assert.equal(move(0,300),'')
  assert.equal(move(365,0),'')
  assert.equal(room(),'control')
  assert.equal(move(-365,0),'')
  assert.equal(move(-156,0,false),'Vault door closed')
  assert.ok(p.x > doorX)
  Object.assign(p,here)
  assert.equal(move(0,330),'')
  assert.equal(move(-245,0),'')
  assert.equal(room(),'vault')
  assert.equal(location(410,0,s,true),'Maze wall')
  assert.equal(atDoor(doorX,-116),true)
})

test('Assisted routes stop at the closed door on the starting side. Console faces a clear doorway.', () => {
  const s = initial()
  for (const id of Object.keys(stops)) {
    for (const x of [0,900]) {
      const stop = approachStop(id,35.5,x)
      assert.equal(location(stop.x,stop.z,s,false),'',id)
      const dest = destination(id,x,false)
      const limited = approachStop(dest,35.5,x)
      assert.equal(limited.x<doorX,x<doorX)
      assert.equal(destination(id,x,true),id)
    }
  }
  assert.equal(destination('pendant',1000,false),'door')
  const [x,z] = stops.console
  for (let i=0;i<=100;i++) {
    const t=i/100
    assert.equal(location(x+(doorX-x)*t,z+(stations.door.z-z)*t,s,true),'')
  }
  // No straight view from isocenter via the maze entry to the outer door.
  for (let z=stations.door.z-85;z<=stations.door.z+85;z+=5)
    assert.equal(location(410,410*z/doorX,s,true),'Maze wall')
})

test('A view through both openings can show the far corner but never isocenter', () => {
  assert.equal(throughMaze({x:0,z:0}),false)
  assert.equal(throughMaze({x:300,z:212}),true)
  assert.equal(throughMaze({x:760,z:-120}),true)
  assert.equal(throughMaze({x:760,z:10}),false)
  assert.equal(throughMaze(approachStop('console',35.5)),false)
})

test('One BB moves between shelf, hands and couch. An existing log is a snapshot.', () => {
  const s = initial()
  s.rot = 90
  s.laserMm = {x:3,y:-4,z:0}
  assert.equal(transferBB(s,'place'),false)
  assert.equal(transferBB(s,'take'),true)
  assert.equal(transferBB(s,'take'),false)
  assert.equal(bbLocation(s),'carried')
  assert.equal(measure(s).distance,100)
  assert.equal(transferBB(s,'place'),true)
  assert.equal(bbLocation(s),'couch')
  assert.deepEqual(Object.keys(s.objects),['bb'])
  assert.equal(measure(s).distance,95)
  const row = laserRecord(s)
  s.z = -6
  assert.equal(row.metrics['Distance (mm)'],5)
  assert.equal(laserRecord(s).metrics['ΔZ (mm)'],10)
  s.laser = false
  assert.equal(laserRecord(s),null)
  assert.equal(transferBB(s,'collect'),true)
  assert.equal(transferBB(s,'collect'),false)
  assert.equal(s.active,null)
  assert.equal(transferBB(s,'return'),true)
  assert.equal(transferBB(s,'return'),false)
  assert.equal(bbLocation(s),'shelf')
  assert.equal(tripStep('shelf',true,true,true)[0],'Returned')
  transferBB(s,'take')
  setupLaserQA(s)
  assert.equal(bbLocation(s),'couch')
  setupWaterScan(s)
  assert.equal(bbLocation(s),'shelf')
  assert.equal(laserRecord(s),null)
})

test('Beam permit requires active delivery console, closed door and valid setup', () => {
  const pose = {...approachStop('console',35.5),department:true}
  const ok = {pose,operating:true,hidden:false,open:false}
  assert.equal(beamBlock(ok),'')
  for (const diff of [{operating:false},{hidden:true},{open:true},{error:'invalid setup'},
    {pose:null},{pose:{...pose,department:false}},{pose:{...pose,x:0}},{pose:{...pose,z:-420}}])
    assert.ok(beamBlock({...ok,...diff}))
})

test('An interrupted exposure never commits or resumes. A fresh start records exactly once.', t => {
  t.mock.timers.enable({apis:['setTimeout']})
  const s = initial(), readings = []
  setupWaterScan(s)
  let blocked = ''
  const beam = new SimulatedExposure(()=>blocked,()=>{
    readings.push(expose(s,waterSetup(s),100))
    return 'Saved'
  },()=>{})
  beam.start()
  t.mock.timers.tick(1300)
  beam.stop()
  blocked = 'Door'
  beam.start()
  assert.equal(beam.on,false)
  blocked = ''
  t.mock.timers.tick(5000)
  assert.equal(readings.length,0)
  beam.start()
  blocked = 'Console left'
  t.mock.timers.tick(3000)
  assert.equal(readings.length,0)
  assert.equal(beam.on,false)
  blocked = ''
  beam.start()
  beam.start()
  t.mock.timers.tick(5000)
  assert.equal(beam.on,false)
  assert.equal(readings.length,1)
  assert.ok(Math.abs(readings[0].charge - 17.6) < 1e-10)
})

test('Repeated mode switches, trips and door states reuse geometry and leave the water reading unchanged', () => {
  const scene = createVault(), s = initial()
  setupWaterScan(s)
  const before = structuredClone(s)
  const geometries = new Set()
  let first
  for (let i=0;i<10;i++) {
    for (const [x,z,open,dept] of [[0,310,false,false],[520,120,true,true],[1100,-110,false,true]]) {
      scene.update(s,new Vector3(x,35,z),0,0,open,dept,{water:true,reading:5,beamOn:i%2===1})
      scene.root.traverseVisible(o=>{ if (o.isMesh) geometries.add(o.geometry) })
      assert.ok(Math.abs(expose(s,waterSetup(s),100).charge - 17.6) < 1e-10)
    }
    if (i<2) first=geometries.size // Warm up both beam signs.
    assert.equal(geometries.size,first)
  }
  assert.deepEqual(s,before)
})

test('The expanded rooms allow more circulation while fixtures and walls block the viewer',()=>{
  const s = initial()
  for (const [x,z] of [[-410,310],[110,510],[795,-640],[1380,-590],[1450,180]]) {
    assert.equal(location(x,z,s,true),'')
  }
  for (const [x,z] of [[-470,310],[0,581],[1150,-690],[1520,-420],[1200,260],[1170,40]]) {
    assert.ok(location(x,z,s,true))
  }
})
