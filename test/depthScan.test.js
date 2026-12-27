import test from 'node:test'
import assert from 'node:assert/strict'
import { depthPlan, DepthScan } from '../src/depthScan.js'
import { initial, setupWaterScan, setWaterDepth, waterSetup } from '../src/geometry.js'
import { expose, exposureSeries } from '../src/dosimetry.js'

test('Plans include both endpoints in either direction and shorten only the final step', () => {
  assert.deepEqual(depthPlan(0, 5, 2), { depths: [0, 2, 4, 5], shortLastStep: true })
  assert.deepEqual(depthPlan(5, 0, 2), { depths: [5, 3, 1, 0], shortLastStep: true })
  assert.deepEqual(depthPlan(2.2, 1.8, 0.1), {
    depths: [2.2, 2.1, 2, 1.9, 1.8], shortLastStep: false,
  })
  assert.deepEqual(depthPlan(1, 1.1, 3).depths, [1, 1.1])
  assert.deepEqual(depthPlan(0, 30, 0.1).depths, Array.from({ length: 301 }, (_, i) => i / 10))
})

test('Reject invalid settings before scheduling a depth', () => {
  for (const settings of [
    [0, 1, 0], [0, 1, -1], [0, 1, 0.05], [0, 1, 31], [5, 5, 1],
    [-1, 0, 1], [0, 30.1, 1], [1.01, 5, 1], [null, 5, 1], [0, NaN, 1], [0, 1, Infinity],
  ]) assert.ok(depthPlan(...settings).error)
})

test('Pause and resume move to the next chamber position exactly once at fixed SSD', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const s = initial()
  setupWaterScan(s)
  const log = []
  const scan = new DepthScan(depth => {
    setWaterDepth(s, depth)
    const setup = waterSetup(s)
    assert.equal(setup.ssd, 100)
    const point = expose(s, setup, 50)
    if (point.error) return false
    log.push(point)
    return true
  }, () => {})
  scan.start(depthPlan(0, 30, 1).depths)
  scan.pause()
  t.mock.timers.tick(5000)
  assert.equal(scan.count, 1)
  assert.ok(Math.abs(waterSetup(s).depth) < 1e-9)
  scan.start([10, 20])
  scan.resume()
  assert.equal(scan.count, 2)
  for (let i = 0; i < 35; i++) t.mock.timers.tick(500)
  assert.equal(scan.status, 'complete')
  assert.deepEqual(log.map(p => p.depth), Array.from({ length: 31 }, (_, i) => i))
  assert.ok(Math.abs(waterSetup(s).depth - 30) < 1e-9)
  assert.equal(log[2].charge, 10)
  assert.equal(Math.round(exposureSeries(log)[10].pdd), 68)
})

test('Stop, reset and rejected acquisitions cancel pending work without losing earlier points', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const recorded = []
  const scan = new DepthScan(d => {
    if (d === 3) return false
    recorded.push(d)
    return true
  }, () => {})
  scan.start([0, 1])
  scan.stop()
  t.mock.timers.tick(1000)
  assert.equal(scan.status, 'stopped')
  scan.start([1, 2])
  scan.reset()
  t.mock.timers.tick(1000)
  assert.equal(scan.status, 'idle')
  scan.start([2, 3, 4])
  t.mock.timers.tick(1000)
  assert.equal(scan.status, 'stopped')
  assert.equal(scan.count, 1)
  t.mock.timers.tick(1000)
  assert.deepEqual(recorded, [0, 1, 2])
})
