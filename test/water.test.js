import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, setupWaterScan, setWaterDepth, waterSetup, measure, reference } from '../src/geometry.js'

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-7, actual + ' ≠ ' + expected)
function scan() {
  const s = initial()
  Object.assign(s, { g: 90, x: 12, y: -7, rot: 35 })
  setupWaterScan(s)
  return s
}
test('Only chamber height changes in a vertical scan at fixed SSD', () => {
  const s = scan()
  assert.equal(s.g, 0)
  assert.equal(s.z, -31)
  near(waterSetup(s).depth, 5)
  const before = structuredClone(s)
  for (const d of [0, 0.1, 10, 15.3, 30]) {
    setWaterDepth(s, d)
    const { ssd, offset, depth } = waterSetup(s)
    near(ssd, 100)
    near(offset, 0)
    near(depth, d)
    near(reference(s, 'chamber').y, -d)
    near(s.objects.chamber.h, 30.6 - d)
    before.objects.chamber.h = s.objects.chamber.h
    assert.deepEqual(s, before)
  }
})
test('A couch drop changes SSD and a ruler changes ODI independently of depth', () => {
  const s = scan()
  s.z -= 5
  s.objects.ruler = { x: 0, y: 0, h: 31, r: 0 }
  near(measure(s).distance, 104.7)
  near(waterSetup(s).ssd, 105)
  near(waterSetup(s).depth, 5)
  s.objects.water.h = 2
  near(waterSetup(s).depth, 7)
  setWaterDepth(s, 10)
  near(s.objects.chamber.h, 22.6)
  near(waterSetup(s).ssd, 103)
})
test('Water footprint and off-axis distances respect tank and couch yaw', () => {
  const s = scan()
  s.objects.chamber.x = 3
  s.objects.chamber.y = -4
  near(waterSetup(s).offset, 5)
  s.objects.water.x = 21
  assert.equal(waterSetup(s).ssd, null)
  near(waterSetup(s).depth, 5)
  s.objects.water.r = 45
  near(waterSetup(s).ssd, 100)
  s.objects.chamber.x = -10
  assert.equal(waterSetup(s).depth, null)
})
test('Missing equipment and nonvertical beams do not give a false scan SSD', () => {
  const s = scan()
  s.g = 360
  near(waterSetup(s).ssd, 100)
  s.g = 30
  assert.equal(waterSetup(s).ssd, null)
  assert.equal(waterSetup(s).offset, null)
  near(waterSetup(s).depth, 5)
  delete s.objects.water
  assert.equal(waterSetup(s), null)
  assert.equal(waterSetup(initial()), null)
})
