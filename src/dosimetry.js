// Invented training readings [depth in cm, arbitrary units]. No machine or energy calibration.
const profile = [
  [0, 50], [0.5, 175], [1, 225], [1.5, 245], [2, 250], [3, 244],
  [5, 220], [10, 170], [15, 130], [20, 100], [25, 77], [30, 59],
]
export const peakDepth = 2

export function signal(depth) {
  if (!Number.isFinite(depth) || depth < 0 || depth > 30) return null
  for (let i = 1; i < profile.length; i++) {
    const [x, y] = profile[i]
    if (depth <= x) {
      const [a, b] = profile[i - 1]
      return b + ((depth - a) * (y - b)) / (x - a)
    }
  }
}

// One fixed setup per profile. Never extrapolate a different field or SSD.
export function sample(s, setup) {
  if (!setup?.vertical) return { error: 'Use the tank and chamber at gantry 0°.' }
  if (!setup.submerged) return { error: 'Move the cavity center into the water.' }
  if (setup.offset > 1e-7) return { error: 'Center the cavity on the beam axis.' }
  if (setup.ssd == null || Math.abs(setup.ssd - 100) > 1e-7)
    return { error: 'Align the water surface to isocenter for 100 cm SSD.' }
  if (s.objects.ruler) return { error: 'Remove the ruler for this exercise.' }
  if (s.x1 !== -5 || s.x2 !== 5 || s.y1 !== -5 || s.y2 !== 5)
    return { error: 'In Field, select the 10 × 10 cm jaw preset.' }
  if (s.leaves.some(([a, b]) => a !== -20 || b !== 20))
    return { error: 'In Field, choose Retract all under Multileaf collimator.' }
  // Match the 0.1 cm input grid and discard transform roundoff.
  const depth = Math.max(0, Math.round(setup.depth * 10) / 10)
  return { depth, reading: signal(depth) }
}

export function series(readings) {
  const peak = readings.get(peakDepth)
  return [...readings].sort(([a], [b]) => a - b).map(([depth, reading]) => ({
    depth, reading, pdd: peak == null ? null : 100 * reading / peak,
  }))
}

export function scanCsv(points) {
  return [
    'depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm',
    ...points.map(({ depth, reading, pdd }) =>
      [depth.toFixed(1), reading.toFixed(2), pdd?.toFixed(2) ?? '', 100, 10, 10].join(',')),
  ].join('\r\n') + '\r\n'
}
