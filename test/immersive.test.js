import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, measure, setupWaterScan } from '../src/geometry.js'
import { displaySize } from '../src/display.js'
import { summary } from '../src/diagnostics.js'
import { createVault } from '../src/vault.js'

test('Display budgets never change with WebGL motion and percentiles use nearest ranks', () => {
  for (const name of ['low','standard','high']) {
    const size = moving => displaySize(3000,2000,2,moving,true,name)
    assert.deepEqual(size(true),size(false))
  }
  assert.match(summary(Array.from({length:100},(_,i)=>100-i)),/95.0 \/ 99.0/)
})

test('Repeated ruler placement reuses meshes and leaves physical state untouched', () => {
  const scene = createVault(), s = initial(), eye = new Vector3(10,10,200)
  setupWaterScan(s)
  const geometries = new Set()
  let first
  for (let i=0; i<12; i++) {
    if (i%2) s.objects.ruler = {x:0,y:0,h:31,r:0}
    else delete s.objects.ruler
    const copy = structuredClone(s)
    scene.update(s,eye,0,0)
    let count = 0
    scene.root.traverseVisible(o=>{if (o.isMesh) {geometries.add(o.geometry);count++}})
    assert.ok(count < 650)
    assert.deepEqual(s,copy)
    assert.ok(Math.abs(measure(s).distance - (i%2 ? 99.7 : 100)) < 1e-7)
    if (i===1) first = geometries.size
    if (i>1) assert.equal(geometries.size,first)
  }
})

test('Exterior cameras hide the near wall and door motion never changes the setup', () => {
  const scene = createVault(), s = initial()
  const view = (x,open) => {
    scene.update(s,new Vector3(x,20,0),0,0,open)
    const projected = []
    scene.root.traverseVisible(o => {
      if (o.isMesh && o.userData.c === 0x8ba5b5) projected.push(o.matrixWorld.elements[14])
    })
    return projected
  }
  assert.equal(view(-470,false).length,1)
  assert.equal(view(470,false).length,0)
  assert.ok(view(0,true)[0] > view(0,false)[0])
  assert.deepEqual(s,initial())
})

import { step, location } from '../src/walk.js'
test('Walking cannot cross the near couch, walls or base, even on a large step', () => {
  const s = initial(), p = {x:0,z:330,yaw:0}
  assert.equal(step(p,s,0,500),'Couch')
  assert.ok(p.z >= 188)
  assert.equal(step(p,s,-600,0),'Wall')
  assert.equal(p.x,-425)
  s.rot = 90
  assert.equal(location(165,0,s),'Couch base')
  assert.equal(measure(s).distance,100)
})

import { PerspectiveCamera } from 'three'
import { reference } from '../src/geometry.js'
import { place, planePoint } from '../src/placement.js'
test('Projected equipment handles invert couch yaw and translation with deterministic snapping', () => {
  const s=initial()
  Object.assign(s,{x:10,y:20,rot:90})
  place(s.objects.slabs,2.34,3.47)
  const camera = new PerspectiveCamera(60,1,1,1200)
  camera.position.set(150,200,250)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  const ndc=reference(s,'slabs').project(camera)
  const p=planePoint(camera,ndc,s,'slabs')
  assert.ok(Math.abs(p.x-2.3)<1e-7 && Math.abs(p.y-3.5)<1e-7)
  place(s.objects.slabs,100,-150)
  assert.deepEqual([s.objects.slabs.x,s.objects.slabs.y],[25,-100])
})

import { practiceStation, stations, defaults, runCheck } from '../src/qa.js'
import { snapshot } from '../src/qaPanel.js'
test('A practice set reproduces one hidden fault per station, preserving blind records', () => {
  for (const [i,id] of stations.entries()) {
    const station = practiceStation(713,i)
    const keys = Object.keys(station.values).filter(k=>station.values[k] !== defaults(id)[k])
    assert.equal(keys.length,1)
    assert.deepEqual(station,practiceStation(713,i))
    station.result = runCheck(id,station.values)
    const blind = snapshot(station)
    assert.match(blind.setup,/Set 713 station .*Hidden error/)
    station.hidden = false
    assert.doesNotMatch(snapshot(station).setup,/Hidden error/)
    assert.match(blind.setup,/Hidden error/)
  }
  assert.throws(()=>practiceStation(0,1),RangeError)
})

import { motion, motorEvent, muffled } from '../src/audio.js'
test('Stationary equipment stays silent and cue speed follows movement', () => {
  const s=initial(), before=motion(s,0,0)
  assert.equal(motorEvent(null,before,10),null)
  assert.equal(motorEvent(before,motion(s,0,0),10),null)
  s.g=4
  const after=motion(s,0,0)
  assert.equal(motorEvent(before,after,50).name,'Head drive')
  assert.ok(motorEvent(before,after,50).speed > motorEvent(before,after,200).speed)
  assert.ok(muffled(new Vector3(0,10,-180),new Vector3(0,0,0)))
  assert.ok(!muffled(new Vector3(200,10,-180),new Vector3(200,0,0)))
})

import { position, orient } from '../src/audio.js'
test('Legacy audio vector setters preserve meter scale and camera orientation', () => {
  const listener = {
    setPosition(...v) { this.location = v },
    setOrientation(...v) { this.orientation = v },
  }
  position(listener,new Vector3(120,-50,300))
  orient(listener,new Vector3(0,0,-1),new Vector3(0,1,0))
  assert.deepEqual(listener.location,[1.2,-0.5,3])
  assert.deepEqual(listener.orientation,[0,0,-1,0,1,0])
})

import { keyMap } from '../src/keys.js'
test('Custom navigation keys require six distinct letters or digits and preserve action order', () => {
  assert.deepEqual(keyMap('JLiK5F'),{move:['j','l','i','k'],crouch:'5',interact:'f',label:'IJKL'})
  assert.equal(keyMap('adwsce').label,'WASD')
  assert.equal(keyMap('qdzsce').label,'ZQSD')
  for (const invalid of ['adwscA','adwscex','adws','adwsc+','adws e']) assert.equal(keyMap(invalid),null)
})

test('Walking clearance follows a protruding, rotated ruler and chamber stem on a translated couch', () => {
  const s = initial()
  s.x = 30
  s.objects = {ruler:{x:25,y:-85,h:0,r:0}}
  assert.equal(location(89,85,s),'Equipment')
  s.objects.ruler.r = 90
  assert.equal(location(89,85,s),'')
  s.objects = {chamber:{x:25,y:-85,h:0,r:0}}
  assert.equal(location(90,85,s),'Equipment')
  s.objects.chamber.r = 180
  assert.equal(location(90,85,s),'')
  s.rot = 90
  s.objects.chamber.r = 0
  assert.equal(location(85,-90,s),'Gantry')
})

import { acoustics, behindDoor } from '../src/audio.js'
import { rooms, stations as stationPoints } from '../src/route.js'
test('Every room has a bounded reflection. A closed door attenuates distant cues but keeps its own indicator.', () => {
  for (const id in rooms) {
    const room = acoustics[id]
    assert.ok(room.mix>0 && room.mix<.25 && room.delay>0 && room.delay<.1)
    assert.ok(room.air>0 && room.air<8000)
  }
  const origin = new Vector3()
  assert.ok(behindDoor(origin,stationPoints.console,false))
  assert.ok(behindDoor(stationPoints.console,origin,false))
  assert.equal(behindDoor(stationPoints.console,origin,true),false)
  assert.equal(behindDoor(stationPoints.console,stationPoints.door,false),false)
  assert.equal(behindDoor(stationPoints.shelf,stationPoints.console,false),false)
})
