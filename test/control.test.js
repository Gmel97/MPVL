import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from 'three'
import { DeliveryInterlocks, SimulatedExposure } from '../src/delivery.js'
import { VaultFeeds, staffPosition, vaultCameras } from '../src/feeds.js'
import { initial, setupWaterScan, waterSetup } from '../src/geometry.js'
import { expose } from '../src/dosimetry.js'
import { approachStop } from '../src/route.js'
import { location, step } from '../src/walk.js'
import { createVault } from '../src/vault.js'

const consoleState = { pose:{...approachStop('console',35.5),department:true},
  operating:true, open:false, hidden:false, error:'' }

test('A manual room check and a separate enable are required at the working console', () => {
  const controls = new DeliveryInterlocks()
  const c = consoleState
  controls.confirm(c)
  assert.equal(controls.checked,false)
  controls.setCameras(true)
  for (const diff of [{operating:false},{hidden:true},{open:true},{pose:null}]) {
    controls.confirm({...c,...diff})
    assert.equal(controls.checked,false)
  }
  controls.enable(c)
  assert.equal(controls.enabled,false)
  controls.confirm(c)
  assert.ok(controls.startBlock(c))
  const fault = {...c,error:'Connect the chamber.'}
  controls.enable(fault)
  assert.equal(controls.enabled,false)
  assert.equal(controls.startBlock(fault),fault.error)
  controls.enable(c)
  assert.equal(controls.startBlock(c),'')
  controls.setCameras(false)
  controls.setCameras(true)
  assert.equal(controls.checked,false)
  assert.equal(controls.enabled,false)
})

test('Staff can enter and exit only through the open door and cannot be cleared while inside', () => {
  const controls = new DeliveryInterlocks()
  assert.equal(controls.changeOccupancy(false),false)
  assert.equal(controls.changeOccupancy(true),true)
  assert.equal(controls.staffInside,true)
  controls.setCameras(true)
  controls.confirm(consoleState)
  assert.equal(controls.checked,false)
  assert.match(controls.roomBlock(consoleState),/Staff/)
  assert.equal(controls.changeOccupancy(false),false)
  assert.equal(controls.changeOccupancy(true),true)
  assert.equal(controls.staffInside,false)
  assert.equal(controls.camerasReady,false)
  controls.setCameras(true)
  assert.equal(controls.roomBlock(consoleState),'')
  assert.ok(controls.startBlock(consoleState))
})

test('Both stops latch independently. Release at both sources before the separate console reset.', () => {
  const c = new DeliveryInterlocks()
  c.setCameras(true)
  c.confirm(consoleState)
  c.enable(consoleState)
  c.emergencyStop('console')
  c.emergencyStop('vault')
  c.emergencyStop('vault')
  c.release('console')
  assert.equal(c.resetStop(),false)
  assert.match(c.roomBlock(consoleState),/vault/)
  c.release('vault')
  c.confirm(consoleState)
  assert.equal(c.checked,false)
  assert.match(c.roomBlock(consoleState),/Reset/)
  assert.equal(c.resetStop(),true)
  assert.equal(c.roomBlock(consoleState),'')
  assert.ok(c.startBlock(consoleState))
  assert.equal(c.enabled,false)
})

test('Late camera or stop faults prevent a sample from committing, even after recovery', t => {
  t.mock.timers.enable({apis:['setTimeout']})
  const c = new DeliveryInterlocks(), s = initial(), readings = []
  setupWaterScan(s)
  const sample = new SimulatedExposure(()=>c.startBlock(consoleState),()=>{
    readings.push(expose(s,waterSetup(s),100).charge)
    return 'Saved'
  },()=>{})
  function start() {
    c.setCameras(true)
    c.confirm(consoleState)
    c.enable(consoleState)
    sample.start()
    assert.ok(sample.on)
    t.mock.timers.tick(2499)
  }
  start()
  c.toggleCameraFault()
  assert.match(c.startBlock(consoleState),/camera B/)
  c.toggleCameraFault()
  c.setCameras(true)
  t.mock.timers.tick(1)
  assert.equal(readings.length,0)
  start()
  c.emergencyStop('console')
  c.release('console')
  c.resetStop()
  t.mock.timers.tick(1)
  assert.equal(readings.length,0)
  start()
  t.mock.timers.tick(1)
  assert.equal(readings.length,1)
  assert.ok(Math.abs(readings[0]-17.6)<1e-10)
})

test('Camera sampling skips unchanged and hidden views, throttles motion and refreshes the final pose', () => {
  const seen = [], s = initial(), monitor = {}
  s.mv = true
  const feeds = new VaultFeeds((target,pose)=>seen.push([target,pose]))
  const draw = (t,m=0,targets=['a','b']) => feeds.update(targets,s,m,+s.kv,monitor,1,false,t)
  draw(0)
  draw(10,.1)
  draw(124,.2)
  assert.deepEqual(seen,[['a',vaultCameras[0]],['b',vaultCameras[1]]])
  draw(125,.8)
  draw(126,1)
  draw(9999,1)
  assert.equal(feeds.frames,6)
  monitor.staffInside = true
  draw(10000,1)
  monitor.beamOn = true
  draw(10001,1)
  draw(10002,1,['a',null])
  assert.equal(feeds.frames,11)
  draw(10003,1,null)
  assert.equal(feeds.frames,11)
  draw(10004,1)
  assert.equal(feeds.frames,13)
})

test('The wide camera includes staff, the couch view covers the tank and staff block walking only in the exercise', () => {
  const [x,z] = staffPosition, s = initial()
  setupWaterScan(s)
  const pose = {x:x+90,z,yaw:0}
  assert.equal(location(x,z,s,true),'')
  assert.equal(step(pose,s,-160,0,true,true),'Vault staff')
  assert.ok(pose.x >= x+45)
  for (const [i,view] of vaultCameras.entries()) {
    const camera = new PerspectiveCamera(view.fov,16/9,1,2400)
    camera.position.copy(view)
    camera.rotation.set(view.pitch,-view.yaw,0,'YXZ')
    camera.updateMatrixWorld()
    const point = i ? new Vector3(0,-5,0) : new Vector3(x,5,z)
    assert.ok(point.project(camera).toArray().every(v=>Math.abs(v)<1))
  }
  const vault = createVault(), before = structuredClone(s), eye = new Vector3().copy(vaultCameras[0])
  const staff = vault.root.getObjectByName('vault-assistant')
  const sign = vault.root.getObjectByName('vault-warning')
  const objects = new Set()
  let count
  for (let i=0;i<12;i++) {
    const beamOn = i%2===0
    vault.update(s,eye,0,0,false,true,{beamOn,staffInside:!beamOn})
    assert.equal(staff.visible,!beamOn)
    assert.equal(sign.visible,beamOn)
    vault.root.traverse(o=>{ if (o.isMesh) objects.add(o.geometry) })
    count ??= objects.size
    assert.equal(objects.size,count)
    assert.ok(Math.abs(expose(s,waterSetup(s),100).charge-17.6)<1e-10)
  }
  assert.deepEqual(s,before)
})
