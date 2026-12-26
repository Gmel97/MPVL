import test from 'node:test'
import assert from 'node:assert/strict'
import { checks, defaults, runCheck, applyFault, hiddenFault, ballProjection } from '../src/qa.js'
import { snapshot, logCsv } from '../src/qaPanel.js'
import { aperture, initial, setupLaserQA } from '../src/geometry.js'

const run = (id, changes) => runCheck(id, { ...defaults(id), ...changes })
const near = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-8, actual + ' differs from ' + expected)

test('Each example changes its baseline and can be removed independently', () => {
  for (const id of Object.keys(checks)) {
    const q = defaults(id)
    const before = runCheck(id, q)
    applyFault(id, q, true)
    const after = runCheck(id, q)
    assert.notDeepEqual(after.metrics, before.metrics, id)
    applyFault(id, q, false)
    assert.deepEqual(runCheck(id, q).metrics, before.metrics, id)
    assert.ok(Object.values(after.metrics).every(Number.isFinite))
  }
})

test('ODI offset changes the indication, not the phantom position', () => {
  const result = run('odi', { ssd: 105, bias: -2 })
  near(result.s.z, -15)
  near(result.indicated, 104.8)
  near(result.metrics['Geometry (cm)'], 105)
})

test('Positive shift narrows a negative jaw and widens a positive jaw', () => {
  for (const edge of ['X1', 'X2', 'Y1', 'Y2']) {
    const { s } = run('jaws', { size: 8, edge, bias: 2 })
    const area = aperture(s).reduce((sum, [l, r, b, t]) => sum + (r - l) * (t - b), 0)
    near(area, (edge[1] === '1' ? 7.8 : 8.2) * 8)
  }
})

test('Both rotating axes use signed circular differences through zero', () => {
  for (const axis of ['Gantry', 'Collimator']) {
    const { metrics } = run('angles', { dial: 359, bias: 3, axis })
    near(metrics['Orientation (°)'], 2)
    near(metrics['Shortest error (°)'], 3)
    near(run('angles', { dial: 1, bias: -2, axis }).metrics['Shortest error (°)'], -2)
  }
})

test('Couch gain changes sign with direction and preserves zero travel', () => {
  for (const axis of ['X', 'Y', 'Z']) {
    for (const travel of [-10, 0, 10])
      near(run('couch', { axis, travel, gain: 3 }).metrics['Travel error (mm)'], travel * 0.3)
  }
})

test('Radiation translation leaves the geometric light field centered', () => {
  const { metrics, s } = run('coincidence', { dx: -3, dy: 4 })
  near(metrics['Center distance (mm)'], 5)
  near(s.x1 + s.x2, 0)
  near(s.y1 + s.y2, 0)
})

test('Star fit minimizes squared transverse distances across the six slit axes', () => {
  const { s, plot, metrics } = run('star', { bias: 3 })
  near(plot.x, 0.5)
  near(plot.y, -Math.sqrt(3) / 2)
  near(metrics['Largest miss from fit (mm)'], 2)
  near((s.x1 + s.x2) / 2, 0.3)
  const other = run('star', { bias: 3, view: 90 })
  near(other.s.x1 + other.s.x2, 0)
  assert.deepEqual(other.metrics, metrics)
})

test('Fence moves only the chosen A tip at all five positions, including outer leaves', () => {
  const { s, metrics, plot } = run('fence', { bias: -2, pair: 60, picket: -80 })
  near(metrics['Gap (mm)'], 6)
  near(metrics['Center error (mm)'], -1)
  near(s.leaves[59][0], -8.4)
  assert.equal(plot.shots.length, 5)
  for (const { x, tips } of plot.shots) {
    near(tips[59][0] * 10, x - 4)
    near(tips[59][1] * 10, x + 2)
    near(tips[58][0] * 10, x - 2)
  }
})

test('Winston–Lutz isolates in-plane components, divergence and collimator rotation', () => {
  const { plot } = run('wl', { dx: 3, dy: -4, dz: 5, angle: 90 })
  near(plot.u, -5 * 1000 / 997)
  near(plot.v, -4 * 1000 / 997)
  near(plot.views[0].distance, 5 * 1000 / 995)
  near(plot.views[2].distance, 5 * 1000 / 1005)
  const s = initial()
  setupLaserQA(s)
  s.c = 90
  s.x = 0.3
  near(ballProjection(s).v, 3)
})

test('Output compares current depth and drift with a fixed depth reference', () => {
  near(run('output', { drift: -3 }).metrics['Signal (a.u.)'], 213.4)
  near(run('output', { depth: 10 }).metrics['Change (%)'], -50 / 220 * 100)
})

test('Even curvature preserves symmetry, a linear tilt changes both metrics', () => {
  const even = run('profile', { horns: 5 }).metrics
  near(even['Symmetry difference (%)'], 0)
  near(even['Flatness (%)'], 320 / 203.2)
  const tilted = run('profile', { tilt: -5 }).metrics
  near(tilted['Symmetry difference (%)'], 8)
  near(tilted['Flatness (%)'], 4)
})

test('Log snapshots keep original settings and units after edits', () => {
  const values = defaults('odi')
  const result = runCheck('odi', values)
  const record = snapshot({ id: 'odi', values, result })
  values.ssd = 95
  result.metrics['ODI (cm)'] = 1
  const csv = logCsv([record])
  assert.match(csv, /Surface distance 100 cm/)
  assert.match(csv, /"ODI \(cm\)","100.00"/)
})

test('Blind exercise varies one parameter, preserves setpoints and withholds its value', () => {
  for (const id of Object.keys(checks)) {
    const values = defaults(id)
    applyFault(id, values, true)
    hiddenFault(id, values, () => 0.99)
    const changed = Object.keys(values).filter(key => values[key] !== defaults(id)[key])
    assert.equal(changed.length, 1)
    const field = checks[id].inputs[changed[0]]
    assert.equal(values[changed[0]], field.max)
    const record = snapshot({ id, values, result: runCheck(id, values), hidden: true })
    assert.ok(record.setup.includes('Hidden error'))
    assert.ok(!record.setup.includes(field.label))
  }
})
