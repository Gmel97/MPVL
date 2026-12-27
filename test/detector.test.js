import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, setupTank, mountChamber, align, waterSetup, setWaterDepth, measure } from '../src/geometry.js'
import { sample, expose } from '../src/dosimetry.js'
import { detectorHome, detectorPosition, detectorProjection, compareSignals, comparisonCsv } from '../src/detector.js'
import { lightMaskKey } from '../src/display.js'
import { createVault } from '../src/vault.js'

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' ≠ ' + b)

function assembly() {
  const s = initial()
  setupTank(s)
  s.objects.water.fill = 30
  mountChamber(s)
  s.objects.chamber.connected = true
  s.objects.water.detector = { ...detectorHome, connected: true }
  align(s, 'water')
  return s
}

test('The reference follows the tank and projects into rotated collimator coordinates', () => {
  const s = assembly()
  assert.deepEqual(detectorPosition(s).toArray(), [-3, 4, -2])
  near(detectorProjection(s).u, -3.125)
  near(detectorProjection(s).v, 2 * 100 / 96)
  s.rot = 30
  s.objects.water.r = 60
  const p = detectorPosition(s)
  near(p.x, -2)
  near(p.z, 3)
  s.c = 270
  near(detectorProjection(s).u, -3.125)
  near(detectorProjection(s).v, 2 * 100 / 96)
  s.z -= 4
  near(detectorProjection(s).u, -3)
  near(detectorProjection(s).v, 2)
})

test('Jaws, leaf tips, leaf boundaries and divergence affect the point independently of display settings', () => {
  const s = assembly()
  const detector = s.objects.water.detector
  Object.assign(s, { light:false, laser:false, beam:false })
  detector.x = -4.9
  assert.equal(detectorProjection(s).open, false)
  assert.match(compareSignals(s).error, /open field/)
  detector.x = -4.8
  assert.equal(detectorProjection(s).open, true)
  s.x1 = -4
  assert.equal(detectorProjection(s).open, false)
  s.x1 = -5
  Object.assign(detector, {x:-3, y:0})
  s.leaves[29] = [0,0]
  assert.equal(detectorProjection(s).open, true)
  s.c = 360
  assert.equal(detectorProjection(s).open, true)
  s.leaves[30] = [-3,20]
  assert.equal(detectorProjection(s).open, false)
  s.g = 30
  assert.match(compareSignals(s).error, /gantry/)
})

test('Common output changes cancel in a pair without changing the profile or electrometer', () => {
  const s = assembly()
  const key = lightMaskKey(s)
  const referencePosition = detectorPosition(s)
  const charge = expose(s,waterSetup(s),100)
  s.refDrift = 5
  assert.equal(lightMaskKey(s), key)
  const first = compareSignals(s)
  near(first.raw, 231)
  near(first.reference, 105)
  near(first.corrected, 220)
  assert.deepEqual(expose(s,waterSetup(s),100), charge)
  setWaterDepth(s,10)
  const second = compareSignals(s)
  near(second.raw, 178.5)
  near(second.reference, 105)
  near(second.corrected, 170)
  for (const drift of [-10,-1.5,0,5,10]) {
    s.refDrift = drift
    for (const depth of [0,2,5,12.3,30]) {
      setWaterDepth(s,depth)
      near(compareSignals(s).corrected, sample(s,waterSetup(s)).reading)
      assert.deepEqual(detectorPosition(s), referencePosition)
    }
  }
  s.objects.water.detector.x = -10
  const csv = comparisonCsv([first,second])
  assert.match(csv, /1,5,-3,2,-3.12500,2.08333,5,231.00000,105.00000,220.00000/)
  assert.match(csv, /2,10,-3,2,-3.12500,2.08333,5,178.50000,105.00000,170.00000/)
})

test('Loss of either channel prevents paired readings while the other remains independent', () => {
  const s = assembly()
  s.objects.chamber.connected = false
  const fixed = compareSignals(s)
  near(fixed.reference, 100)
  assert.equal(fixed.corrected, undefined)
  assert.match(fixed.error, /cable/)
  s.objects.chamber.connected = true
  s.objects.water.detector.connected = false
  const moving = compareSignals(s)
  near(moving.raw, 220)
  assert.equal(moving.reference, undefined)
  assert.equal(moving.corrected, undefined)
  assert.match(moving.error, /reference cable/)
  delete s.objects.water.detector
  assert.equal(detectorPosition(s), null)
  assert.equal(detectorProjection(s), null)
  assert.match(compareSignals(s).error, /Mount/)
  near(sample(s,waterSetup(s)).reading, 220)
  near(measure(s).distance, 100)
})

test('Repeated mounting reuses meshes and the tip follows tilted tank geometry in either view', () => {
  const s = assembly(), scene = createVault()
  const geometries = new Set()
  let size
  for (let i=0; i<20; i++) {
    if (i%2) delete s.objects.water.detector
    else s.objects.water.detector = { x:-1-i/2, y:9-i, connected:i%4===0 }
    s.objects.water.riseX = 2
    s.objects.water.riseY = -1.5
    s.rot = i*13
    const before = structuredClone(s)
    scene.update(s,new Vector3(i,5,150),0,0)
    let tip
    scene.root.traverseVisible(o => {
      if (!o.isMesh) return
      geometries.add(o.geometry)
      if (o.userData.c === 0xbc85ff && o.geometry.type === 'SphereGeometry') tip = o
    })
    if (i%2) assert.equal(tip, undefined)
    else near(tip.getWorldPosition(new Vector3()).distanceTo(detectorPosition(s)),0)
    assert.deepEqual(s,before)
    size ??= geometries.size
    assert.equal(geometries.size,size)
  }
})
