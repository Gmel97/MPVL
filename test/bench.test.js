import test from 'node:test'
import assert from 'node:assert/strict'
import { BenchRun, airCorrection } from '../src/bench.js'
import { initial, setupWaterScan, waterSetup } from '../src/geometry.js'
import { expose } from '../src/dosimetry.js'
import { Shift } from '../src/shift.js'

function near(v,w) { assert.ok(Math.abs(v-w)<1e-9, v+' expected '+w) }
const source={charge:20,depth:2,mu:100}

test('Offset remains signed and separate from bias response, even if input off is recorded last',()=>{
  const run=new BenchRun(source,'A',20,101.325,true)
  near(run.record('negative'),-19.77)
  near(run.record('low'),19.53)
  near(run.record('positive'),20.03)
  assert.equal(run.net('positive'),null)
  assert.equal(run.result,null)
  assert.match(run.csv(),/positive,200,20.03,\r\n/)
  near(run.record('dark'),.03)
  near(run.net('negative'),-19.8)
  near(run.result.reverse,-1)
  near(run.result.loss,2.5)
  near(run.result.response,.2)
  near(run.record('low'),19.53)
  assert.equal(run.csv().trim().split('\r\n').length,5)
})

test('Air density changes raw readings while the bench preserves the water setup and source',()=>{
  const s=initial()
  setupWaterScan(s)
  const before=structuredClone(s)
  const point=expose(s,waterSetup(s),100)
  const run=new BenchRun(point,'B',20,50.6625,false)
  near(airCorrection(20,50.6625),2)
  near(airCorrection(30,101.325),303.15/293.15)
  near(run.record('dark'),0)
  near(run.record('positive'),3.52)
  near(run.record('negative'),-3.5728)
  near(run.record('low'),3.3088)
  near(run.net('positive'),7.04)
  near(run.result.loss,6)
  near(run.result.reverse,1.5)
  near(run.result.response,.0704)
  assert.deepEqual(s,before)
  assert.deepEqual(point,expose(s,waterSetup(s),100))
  point.charge=0
  near(run.source.charge,17.6)
  const log=new Shift()
  log.save('meter','Chamber B')
  assert.match(log.report(),/14:30.*offset\nChamber B/)
})

test('A fresh run never mixes samples or invalid inputs',()=>{
  for (const args of [[null,'A',20,100],[source,'C',20,100],[source,'A',20,0],[source,'B',NaN,100]])
    assert.throws(()=>new BenchRun(...args,true),RangeError)
  const run=new BenchRun(source,'A',20,100,false)
  assert.throws(()=>run.record('invalid'),RangeError)
  run.record('dark')
  run.record('positive')
  const next=new BenchRun(source,'B',20,100,false)
  assert.deepEqual(next.readings,{})
  assert.equal(next.result,null)
})
