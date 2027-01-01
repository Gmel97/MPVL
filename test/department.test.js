import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, measure, setupWaterScan } from '../src/geometry.js'
import { location, step, pendantStop } from '../src/walk.js'
import { pendantPosition, pendantReach, odiReading, distanceExercise, odiCsv } from '../src/pendant.js'
import { createVault } from '../src/vault.js'

const near = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a + ' ≠ ' + b)

test('Pendant follows the rotating base, independently of tabletop motion', () => {
  const s = initial()
  assert.deepEqual(pendantPosition(s).toArray(),[-68,-12,126])
  assert.equal(location(-68,126,s),'Couch pendant')
  const eye = {x:-217,z:235,yaw:0.87}
  assert.equal(pendantReach(eye,s).near,false)
  step(eye,s,0,90)
  assert.equal(pendantReach(eye,s).near,true)
  assert.equal(pendantReach({x:10,z:126},s).near,false)
  Object.assign(s, {x:20,y:35,z:30,rot:90})
  const p = pendantPosition(s)
  near(p.x,126)
  near(p.y,-12)
  near(p.z,68)
  assert.ok(location(p.x,p.z,s)) // Also inside the conservative head footprint at 90°.
  s.rot = 45
  const at45 = pendantPosition(s)
  assert.equal(location(at45.x,at45.z,s),'Couch pendant')
})

test('Assisted approach finds a clear stop facing the pendant with rotated couch and extended arms', () => {
  const s = initial()
  s.kv = true
  for (const x of [-30,0,30]) for (const y of [-100,0,100]) {
    for (let rot=-90; rot<=90; rot+=5) {
      Object.assign(s,{x,y,rot})
      const eye = pendantStop(s,35.5)
      assert.equal(location(eye.x,eye.z,s),'')
      const {near:ready, point, distance} = pendantReach(eye,s)
      assert.ok(ready)
      near(eye.x + distance*Math.sin(eye.yaw),point.x)
      near(eye.z - distance*Math.cos(eye.yaw),point.z)
      near(35.5 + distance*Math.tan(eye.pitch),point.y)
    }
  }
})

test('The optical distance task uses saved solid-water records, not transient distances or other setups', () => {
  const s = initial()
  const rows = [odiReading(s)]
  s.z -= 5
  near(measure(s).distance,105)
  assert.equal(distanceExercise(rows),1)
  s.objects.ruler = {x:0,y:0,h:10,r:0}
  rows.push(odiReading(s))
  near(rows.at(-1).distance,104.7)
  assert.equal(rows.at(-1).name,'Ruler')
  assert.equal(distanceExercise(rows),1)
  delete s.objects.ruler
  s.g = 360
  rows.push(odiReading(s))
  assert.equal(distanceExercise(rows),2)
  assert.equal(distanceExercise(rows.slice(1)),0)
  assert.equal(distanceExercise(rows.slice(0,1),6),0)
  assert.equal(distanceExercise(rows.slice(0,1),5),1)
  const sixPlates = {...rows[0],slabs:6,z:-12}
  assert.equal(distanceExercise([sixPlates,rows.at(-1)],6),1)
  assert.equal(distanceExercise([rows[0],sixPlates,rows.at(-1)],5),2)
  assert.equal(distanceExercise([{...rows[0],gantry:90}]),0)
  const csv = odiCsv(rows)
  assert.match(csv,/1,Solid water,0,0,0,0,-10,100.0000,5\r\n/)
  assert.match(csv,/3,Solid water,360,0,0,0,-15,105.0000,5\r\n/)
  setupWaterScan(s)
  assert.equal(distanceExercise([odiReading(s)]),0)
  s.x = 30
  assert.equal(odiReading(s),null)
  assert.equal(odiCsv(rows),csv)
})

test('Changing viewpoints reuses the same pendant display buffer without modifying readings', () => {
  const scene = createVault(), s = initial()
  scene.indicate(100)
  let screen
  scene.setup.traverse(o => { if (o.name === '100.0') screen = o })
  const buffer = screen.geometry.attributes.position
  const original = buffer.array.slice()
  const before = structuredClone(s)
  const version = buffer.version
  for (let i=0; i<12; i++) {
    scene.indicate(100)
    scene.update(s,new Vector3(40*i,30,250),0,0)
    assert.equal(buffer.version,version)
    assert.equal(measure(s).distance,100)
  }
  assert.deepEqual(s,before)
  scene.indicate(105)
  assert.notDeepEqual(buffer.array,original)
  scene.indicate(null)
  assert.ok(buffer.array.every(v=>v===0))
  scene.indicate(100)
  assert.equal(screen.geometry.attributes.position,buffer)
  assert.deepEqual(buffer.array,original)
})
