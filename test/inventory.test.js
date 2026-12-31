import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, setupTank, setupWaterScan, waterSetup, updateMount } from '../src/geometry.js'
import { KitHistory, setCondition, assemblyIssue, assemblyStep, bays, kit, placeFromTray, removeFromCouch, setFill,
  transfer, whereabouts } from '../src/inventory.js'
import { conditions, kitView } from '../src/kit.js'
import { expose, sample } from '../src/dosimetry.js'
import { compareSignals } from '../src/detector.js'
import { createVault } from '../src/vault.js'

function move(s, key, action) {
  assert.equal(transfer(s,key,action), true, action+' '+key)
}

function setup() {
  const s = initial()
  s.rot = 37
  for (const k of kit) move(s,k,'take')
  move(s,'water','place')
  move(s,'water','fill')
  move(s,'chamber','mount')
  move(s,'cable','connect')
  move(s,'water','align')
  return s
}

test('Manual assembly requires the actual equipment. A quick preset alone cannot clear this activity.', () => {
  const s = initial()
  assert.equal(assemblyStep(s)[2],'shelf')
  setupWaterScan(s)
  assert.ok(assemblyIssue(s))
  move(s,'water','prepare')
  move(s,'cable','take')
  assert.equal(transfer(s,'cable','connect'),false)
  move(s,'water','fill')
  move(s,'chamber','mount')
  assert.match(assemblyIssue(s),/cable/)
  move(s,'cable','connect')
  assert.equal(assemblyIssue(s),'')
  assert.equal(assemblyStep(s),null)
})

test('A manual, rotated setup gives the reference reading. A rail displacement releases the plug.', () => {
  const s = setup()
  const p = waterSetup(s)
  assert.equal(p.ssd,100)
  assert.ok(Math.abs(p.depth-5)<1e-10)
  assert.deepEqual(sample(s,p),{depth:5,reading:220})
  assert.ok(Math.abs(expose(s,p,100).charge-17.6)<1e-10)
  s.objects.water.riseX = .5
  assert.match(assemblyIssue(s),/Level/)
  s.objects.water.riseX = 0
  s.active = 'chamber'
  s.objects.chamber.x += 1
  updateMount(s)
  assert.equal(whereabouts(s,'cable'),'shelf')
  assert.match(assemblyIssue(s),/Mount/)
  assert.equal(assemblyStep(s)[2],'shelf')
})

test('Disassemble before carrying. A cable, a rim detector and a full tank block premature collection.', () => {
  const s = setup()
  move(s,'detector','take')
  move(s,'detector','attach')
  move(s,'detector','plug')
  assert.equal(compareSignals(s).corrected,220)
  for (const [key,action] of [['chamber','collect'],['detector','detach'],['water','collect'],
    ['cable','take'],['bb','place'],['unknown','take']]) {
    const before = structuredClone(s)
    assert.equal(transfer(s,key,action),false)
    assert.deepEqual(s,before)
  }
  move(s,'cable','disconnect')
  assert.match(assemblyIssue(s),/cable/)
  move(s,'chamber','collect')
  move(s,'water','drain')
  assert.equal(transfer(s,'water','collect'),false)
  move(s,'detector','unplug')
  move(s,'detector','detach')
  move(s,'water','collect')
  assert.equal(s.active,null)
  for (const key of [...kit,'detector']) {
    assert.equal(whereabouts(s,key),'carried')
    move(s,key,'return')
    assert.equal(whereabouts(s,key),'shelf')
  }
})

test('Both modes consume the same cart and return removed items without duplicates', () => {
  const s = initial()
  for (const k of ['water','chamber','bb','ruler']) move(s,k,'take')
  setupTank(s)
  assert.equal(whereabouts(s,'chamber'),'carried')
  placeFromTray(s,'bb')
  placeFromTray(s,'ruler')
  assert.equal(s.objects.ruler.h,5)
  assert.equal(transfer(s,'bb','collect'),false)
  removeFromCouch(s,'bb')
  assert.equal(s.objects.ruler.h,0)
  setupWaterScan(s)
  assert.deepEqual(s.carried,{})
  assert.equal(whereabouts(s,'ruler'),'shelf')
  assert.equal(whereabouts(s,'bb'),'shelf')
  assert.equal(whereabouts(s,'chamber'),'couch')
})

test('Illustrative room readings do not scale charge. Changing the fill invalidates the temperature.', () => {
  const s = setup(), before = expose(s,waterSetup(s),100)
  for (const k of ['thermometer','barometer']) {
    move(s,k,'take')
    move(s,k,'read')
  }
  assert.equal(conditions(s),'21.4 °C · 99.8 kPa')
  assert.deepEqual(expose(s,waterSetup(s),100),before)
  setFill(s,0)
  assert.equal(conditions(s),'99.8 kPa')
  assert.equal(transfer(s,'thermometer','read'),false)
})

test('All nine storage bays reuse their meshes across trips and never mutate the experiment', () => {
  const scene = createVault(), s = initial()
  removeFromCouch(s,'slabs')
  const eye = new Vector3().copy(kitView('rack',s,1080,680))
  const stock = Object.keys(bays).map(key=>scene.root.getObjectByName('bay-'+key))
  const geometries = new Set()
  let count
  for (let i=0;i<10;i++) {
    const before = structuredClone(s)
    scene.update(s,eye,0,0,true,true)
    assert.deepEqual(s,before)
    scene.root.traverse(o=>{ if (o.isMesh) geometries.add(o.geometry) })
    count ??= geometries.size
    assert.equal(geometries.size,count)
    assert.ok(stock.every(o=>o.visible === !(i%2)))
    for (const k of Object.keys(bays)) move(s,k,i%2?'return':'take')
  }
})

import { indexTank, align, reference } from '../src/geometry.js'
test('Longitudinal indexing moves the chamber with the tank. Couch alignment recovers the same reading.', () => {
  const s = setup()
  const before = structuredClone(s)
  assert.equal(indexTank(s,17),false)
  assert.deepEqual(s,before)
  assert.equal(indexTank(s,25),true)
  assert.equal(s.y,before.y)
  assert.equal(s.objects.chamber.y,-25)
  const surface = reference(s,'water')
  assert.ok(Math.abs(surface.x-25*Math.sin(37*Math.PI/180))<1e-9)
  assert.ok(Math.abs(surface.z-25*Math.cos(37*Math.PI/180))<1e-9)
  assert.ok(assemblyIssue(s))
  align(s,'water')
  assert.equal(s.y,25)
  assert.ok(Math.abs(expose(s,waterSetup(s),100).charge-17.6)<1e-10)
})

test('Bench edits require fresh instrument readings and leave charge unchanged',()=>{
  const s = setup()
  for (const k of ['thermometer','barometer']) {
    move(s,k,'take')
    move(s,k,'read')
  }
  assert.ok(setCondition(s,'temperature',24.2))
  assert.equal(conditions(s),'99.8 kPa')
  assert.ok(setCondition(s,'pressure',75.6))
  assert.equal(conditions(s),'')
  for (const value of [NaN,Infinity,0,150,75.65]) assert.ok(!setCondition(s,'pressure',value))
  for (const k of ['thermometer','barometer']) move(s,k,'read')
  assert.equal(conditions(s),'24.2 °C · 75.6 kPa')
  assert.ok(Math.abs(expose(s,waterSetup(s),100).charge-17.6)<1e-10)
})

test('Kit history isolates snapshots, limits retention and discards redo on a new action',()=>{
  const h = new KitHistory()
  let s = initial()
  h.save(s)
  move(s,'water','take')
  s = h.move(s,false)
  assert.equal(whereabouts(s,'water'),'shelf')
  s = h.move(s,true)
  assert.equal(whereabouts(s,'water'),'carried')
  s = h.move(s,false)
  for (let i=0;i<40;i++) h.save(s)
  assert.equal(h.past.length,32)
  assert.equal(h.move(s,true),undefined)
  h.clear()
  assert.equal(h.move(s,false),undefined)
})
