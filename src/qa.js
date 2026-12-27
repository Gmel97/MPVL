// Temporary, reproducible training setups. Results use geometry or synthetic signals, never pixels.
import {
  initial, measure, reference, source, gantry, beamFrame, setupLaserQA,
  setupWaterScan, setWaterDepth, waterSetup, SAD, rad, pairs,
} from './geometry.js'
import { sample, signal } from './dosimetry.js'

const control = (label, unit, min, max, start, fault, step = 0.1) =>
  ({ label, unit, min, max, start, fault, step })
const choice = (label, options, start = options[0]) => ({ label, options, start })
const mm = (label, fault) => control(label, 'mm', -5, 5, 0, fault)
const field = control('Square field', 'cm', 5, 20, 10)
const angle = control('Gantry', '°', 0, 360, 0)
const spokes = [0, 30, 60, 90, 120, 150]
const pickets = [-80, -40, 0, 40, 80]

export const checks = {
  odi: {
    title: 'ODI accuracy',
    task: 'Move the solid water surface. Compare its geometric distance with the optical distance indicator.',
    inputs: { ssd: control('Surface distance', 'cm', 90, 110, 100), bias: mm('ODI bias', 3) },
  },
  jaws: {
    title: 'Jaw positions & field size',
    task: 'Select a jaw. Compare its edge and the opening at isocenter with the requested square.',
    inputs: { size: field, edge: choice('Test jaw', ['X1', 'X2', 'Y1', 'Y2'], 'X2'), bias: mm('Jaw shift', 3) },
  },
  angles: {
    title: 'Gantry & collimator angles',
    task: 'Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0°.',
    inputs: {
      axis: choice('Axis', ['Gantry', 'Collimator']),
      dial: control('Dial', '°', 0, 360, 90),
      bias: control('Rotation error', '°', -5, 5, 0, 2),
    },
  },
  couch: {
    title: 'Couch travel',
    task: 'Track the ball from isocenter. Reverse the travel and compare the signed displacement error.',
    inputs: {
      axis: choice('Room axis', ['X', 'Y', 'Z']),
      travel: control('Command', 'cm', -10, 10, 5),
      gain: control('Travel scale error', '%', -10, 10, 0, 4),
    },
  },
  coincidence: {
    title: 'Light & radiation fields',
    task: 'Compare the geometric light field with a synthetic radiation outline on the isocenter plane.',
    inputs: { size: field, dx: mm('Radiation X shift', 3), dy: mm('Radiation Y shift', -2) },
  },
  star: {
    title: 'Star shot · collimator',
    task: 'Inspect six collimator slit axes. Shift the 60° slit and compare its miss with the fitted center.',
    inputs: { view: choice('Slit angle (°)', spokes, 60), bias: mm('60° slit shift', 3) },
  },
  fence: {
    title: 'MLC picket fence',
    task: 'Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.',
    inputs: {
      pair: control('Leaf pair', '', 1, 60, 31, undefined, 1),
      picket: choice('Picket X (mm)', pickets, 0),
      bias: control('Bank A shift', 'mm', -3, 3, 0, 2),
    },
  },
  wl: {
    title: 'Winston–Lutz',
    task: 'Project the ball into a 2 × 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.',
    inputs: { angle, dx: mm('Ball X', 3), dy: mm('Ball Y', 1), dz: mm('Ball Z', -2) },
  },
  output: {
    title: 'Output constancy',
    task: 'Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.',
    inputs: {
      depth: control('Cavity depth', 'cm', 0, 30, 5),
      drift: control('Signal drift', '%', -10, 10, 0, -3),
    },
  },
  profile: {
    title: 'Flatness & symmetry',
    task: 'Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.',
    inputs: {
      size: field,
      horns: control('Edge curvature', '%', -10, 10, 0, 5),
      tilt: control('Linear tilt', '%', -10, 10, 0, 3),
    },
  },
}

export function defaults(id) {
  return Object.fromEntries(Object.entries(checks[id].inputs).map(([k, input]) => [k, input.start]))
}

export function applyFault(id, values, enabled) {
  for (const [key, input] of Object.entries(checks[id].inputs)) {
    if (input.fault != null) values[key] = enabled ? input.fault : input.start
  }
}

// For independent practice, vary one error at a time without changing setpoints.
export function hiddenFault(id, values, random = Math.random) {
  applyFault(id, values, false)
  const candidates = Object.entries(checks[id].inputs).filter(([, f]) => f.fault != null)
  const [key, field] = candidates[Math.floor(random() * candidates.length)]
  const magnitude = 1 + Math.floor(random() * field.max)
  values[key] = random() < 0.5 ? -magnitude : magnitude
}

const wrap = deg => ((deg % 360) + 360) % 360

// In collimator coordinates at isocenter, with point-source magnification.
export function ballProjection(s) {
  const p = reference(s, 'bb').applyMatrix4(beamFrame(s).invert())
  const scale = 10 * SAD / (SAD - p.y)
  const u = p.x * scale, v = -p.z * scale
  return { u, v, distance: Math.hypot(u, v) }
}

function starShot(s, q) {
  // A vertical slit at local X = b has transverse normal (cos c, -sin c).
  const lines = spokes.map(angle => ({
    angle, nx: Math.cos(angle * rad), ny: -Math.sin(angle * rad),
    b: angle === 60 ? q.bias : 0,
  }))
  s.c = q.view
  const shift = lines.find(l => l.angle === q.view).b / 10
  s.x1 = shift - 0.1
  s.x2 = shift + 0.1
  // Equally spaced normals over half a turn give NᵀN = (n/2)I.
  const x = 2 * lines.reduce((a, l) => a + l.nx * l.b, 0) / lines.length
  const y = 2 * lines.reduce((a, l) => a + l.ny * l.b, 0) / lines.length
  const miss = Math.max(...lines.map(l => Math.abs(x * l.nx + y * l.ny - l.b)))
  return {
    metrics: { 'Fit X (mm)': x, 'Fit Y (mm)': y, 'Largest miss from fit (mm)': miss },
    plot: { lines, x, y },
  }
}

function picketFence(s, q) {
  s.x1 = -10
  s.x2 = 10
  s.y1 = -20
  s.y2 = 20
  const shots = pickets.map(x => ({
    x, tips: pairs.map((_, i) => [(x - 2 + (i + 1 === q.pair ? q.bias : 0)) / 10, (x + 2) / 10]),
  }))
  s.leaves = shots.find(shot => shot.x === q.picket).tips
  const [a, b] = s.leaves[q.pair - 1]
  return {
    metrics: { 'Gap (mm)': (b - a) * 10, 'Center error (mm)': (a + b) * 5 - q.picket,
      'A tip error (mm)': a * 10 - (q.picket - 2) },
    plot: { shots },
  }
}

function beamProfile(q) {
  // t = lateral coordinate / half width. Evaluate 81 samples inside the central 80%.
  const value = t => 100 + q.horns * t * t + q.tilt * t
  const points = Array.from({ length: 81 }, (_, i) => {
    const t = (i - 40) / 50
    return [t * q.size / 2, value(t)]
  })
  const readings = points.map(p => p[1])
  const high = Math.max(...readings), low = Math.min(...readings)
  const difference = Math.max(...readings.map((v, i) => Math.abs(v - readings[80 - i])))
  return {
    metrics: { 'Central signal (%)': value(0), 'Flatness (%)': 100 * (high - low) / (high + low),
      'Symmetry difference (%)': 100 * difference / value(0) },
    plot: { points },
  }
}

export function runCheck(id, q) {
  const s = initial()
  s.laser = false
  if (q.size) {
    s.x1 = s.y1 = -q.size / 2
    s.x2 = s.y2 = q.size / 2
  }
  switch (id) {
    case 'odi': {
      s.z += SAD - q.ssd
      const actual = measure(s).distance
      const indicated = actual + q.bias / 10
      return { s, indicated, metrics: { 'Geometry (cm)': actual, 'ODI (cm)': indicated,
        'ODI − geometry (mm)': 10 * (indicated - actual) } }
    }
    case 'jaws': {
      const key = q.edge.toLowerCase()
      const target = s[key]
      s[key] += q.bias / 10
      return { s, metrics: { 'Edge (cm)': s[key], 'Width (cm)': s.x2 - s.x1,
        'Height (cm)': s.y2 - s.y1, 'Edge error (mm)': 10 * (s[key] - target) } }
    }
    case 'angles': {
      const isGantry = q.axis === 'Gantry'
      s[isGantry ? 'g' : 'c'] = wrap(q.dial + q.bias)
      s.x1 = -2
      s.x2 = 7
      const p = source(s)
      const m = gantry(s).invert().multiply(beamFrame(s)).elements
      const actual = wrap((isGantry ? Math.atan2(p.x, p.y) : Math.atan2(m[2], m[0])) / rad)
      return { s, metrics: { 'Dial (°)': q.dial, 'Orientation (°)': actual,
        'Shortest error (°)': wrap(actual - q.dial + 180) - 180 }, plot: { actual } }
    }
    case 'couch': {
      setupLaserQA(s)
      const key = q.axis.toLowerCase()
      s[key] += q.travel * (1 + q.gain / 100)
      const p = reference(s, 'bb')
      const actual = { X: p.x, Y: -p.z, Z: p.y }[q.axis]
      return { s, metrics: { 'Command (cm)': q.travel, 'BB travel (cm)': actual,
        'Travel error (mm)': 10 * (actual - q.travel) } }
    }
    case 'coincidence':
      return { s, metrics: { 'ΔX (mm)': q.dx, 'ΔY (mm)': q.dy, 'Center distance (mm)': Math.hypot(q.dx, q.dy) } }
    case 'star': return { s, ...starShot(s, q) }
    case 'fence': return { s, ...picketFence(s, q) }
    case 'wl': {
      setupLaserQA(s)
      s.laser = false
      s.mv = s.beam = true
      s.x1 = s.y1 = -1
      s.x2 = s.y2 = 1
      s.g = q.angle
      s.x = q.dx / 10
      s.y = q.dy / 10
      s.z += q.dz / 10
      const current = ballProjection(s)
      const views = [0, 90, 180, 270].map(g => ballProjection({ ...s, g }))
      return { s, metrics: { 'Ball U (mm)': current.u, 'Ball V (mm)': current.v,
        'Current miss (mm)': current.distance, 'Max of 4 views (mm)': Math.max(...views.map(v => v.distance)) },
        plot: { ...current, views } }
    }
    case 'output': {
      setupWaterScan(s)
      setWaterDepth(s, q.depth)
      const measured = sample(s, waterSetup(s)).reading * (1 + q.drift / 100)
      const baseline = signal(5)
      return { s, metrics: { 'Reference (a.u.)': baseline, 'Signal (a.u.)': measured,
        'Change (%)': 100 * (measured / baseline - 1) } }
    }
    case 'profile': return { s, ...beamProfile(q) }
    default: throw new Error('Unknown QA procedure')
  }
}

// Each station has an independent reproducible stream. Replaying a station does
// not depend on which controls were used or how many steps the learner took.
export const stations = Object.keys(checks)
export function practiceStation(seed, index) {
  if (!Number.isInteger(seed) || seed < 1 || seed > 999999 ||
      !Number.isInteger(index) || !stations[index]) throw new RangeError('Invalid practice station')
  const id = stations[index], values = defaults(id)
  let state = seed + 1000000 * index
  function random() {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
  random()
  hiddenFault(id, values, random)
  return { id, values, hidden:true, seed, index }
}
