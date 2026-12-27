import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import {
  initial, setupTank, mountChamber, updateMount, align, waterSetup, measure,
  setupWaterScan, setWaterDepth, reference, waterFill,
} from '../src/geometry.js'
import { sample, expose } from '../src/dosimetry.js'
import { lightMaskKey } from '../src/display.js'
import { createVault } from '../src/vault.js'

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b)
function tank() {
  const s = initial()
  s.rot = 35
  setupTank(s)
  return s
}

test('Filling raises the surface without lifting the cavity or moving the couch', () => {
  const s = tank()
  near(measure(s).distance, 135)
  assert.equal(waterSetup(s), null)
  mountChamber(s)
  const dry = waterSetup(s)
  assert.equal(dry.ssd, null)
  assert.equal(dry.depth, null)
  assert.equal(dry.submerged, false)
  near(dry.center.y, -10)
  const key = lightMaskKey(s)
  s.objects.water.fill = 14
  assert.notEqual(lightMaskKey(s), key)
  near(waterSetup(s).ssd, 121)
  near(waterSetup(s).depth, -11)
  near(measure(s).distance, 109.6)
  s.objects.water.fill = 28
  near(measure(s).distance, 107)
  near(waterSetup(s).depth, 3)
  near(waterSetup(s).center.y, -10)
  setWaterDepth(s, 30)
  near(waterSetup(s).depth, 28)
  near(reference(s, 'chamber').y, -35)
  align(s, 'water')
  near(s.z, -29)
  near(waterSetup(s).ssd, 100)
})

test('Only a connected, full, aligned assembly reproduces quick scan readings', () => {
  const s = tank()
  const read = () => sample(s, waterSetup(s))
  s.objects.water.fill = 30
  assert.match(read().error, /Mount/)
  mountChamber(s)
  assert.match(read().error, /cable/)
  s.objects.chamber.connected = true
  assert.match(read().error, /SSD/)
  align(s, 'water')
  const quick = initial()
  setupWaterScan(quick)
  for (const d of [0, 2, 5, 16.7, 30]) {
    for (const state of [quick, s]) setWaterDepth(state, d)
    assert.deepEqual(read(), sample(quick, waterSetup(quick)))
    assert.deepEqual(expose(s, waterSetup(s), 100), expose(quick, waterSetup(quick), 100))
  }
  s.objects.water.fill = 29.9
  align(s, 'water')
  assert.ok(waterSetup(s).submerged)
  assert.match(read().error, /Fill/)
  assert.match(expose(s, waterSetup(s), 100).error, /Fill/)
})

test('A rotated tank carries its mount, while sliding the chamber off releases the cable', () => {
  const s = tank()
  const { water } = s.objects
  water.fill = 30
  mountChamber(s)
  const chamber = s.objects.chamber
  chamber.connected = true
  Object.assign(water, { x: 3, y: 4, r: 90, h: 2 })
  updateMount(s, 2)
  near(waterSetup(s).offset, 5)
  near(waterSetup(s).depth, 5)
  near(chamber.r, 90)
  align(s, 'water')
  assert.equal(sample(s, waterSetup(s)).reading, 220)
  s.active = 'chamber'
  chamber.y += 0.1
  updateMount(s)
  assert.equal(chamber.mounted, false)
  assert.equal(chamber.connected, false)
  assert.match(sample(s, waterSetup(s)).error, /Mount/)
})

test('Repeated fills and cable changes reuse the scene and preserve physical state', () => {
  const scene = createVault(), s = tank()
  const geometries = new Set()
  let count
  for (let i = 0; i < 24; i++) {
    setupTank(s)
    s.objects.water.fill = [0, 10, 30][i % 3]
    mountChamber(s)
    s.objects.chamber.connected = i % 2 === 0
    const before = structuredClone(s)
    scene.update(s, new Vector3(i, 5, 100), 0, 0)
    let liquid, cable
    scene.root.traverseVisible(o => {
      if (!o.isMesh) return
      geometries.add(o.geometry)
      if (o.userData.tag === 'water') liquid = o
      if (o.geometry.type === 'TubeGeometry') cable = o
    })
    assert.equal(!!cable, s.objects.chamber.connected)
    assert.equal(!!liquid, waterFill(s) > 0)
    if (liquid) {
      near(liquid.getWorldScale(new Vector3()).y * 30, waterFill(s))
      near(liquid.getWorldPosition(new Vector3()).y, -35 + waterFill(s) / 2)
    }
    assert.deepEqual(s, before)
    if (i === 2) count = geometries.size
    if (i > 2) assert.equal(geometries.size, count)
  }
})
