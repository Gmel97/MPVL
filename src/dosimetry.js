import { tilted } from './level.js'
import { waterDepth, tankExercise, waterFill } from './geometry.js'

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

// Common physical requirements for independent synthetic experiments.
export function waterBlock(s, setup) {
  if (tankExercise(s)) {
    if (tilted(s)) return { error: 'Level the tank using the X and Y screw pairs before recording.' }
    if (waterFill(s) !== waterDepth) return { error: 'Fill the tank to 30 cm for the synthetic profile.' }
    if (!s.objects.chamber?.mounted) return { error: 'Mount the chamber on the scanning rail.' }
    if (!s.objects.chamber.connected) return { error: 'Connect the chamber cable to the meter.' }
  }
  if (!setup?.vertical) return { error: 'Use the tank and chamber at gantry 0°.' }
  if (!setup.submerged) return { error: 'Move the cavity center into the water.' }
  return null
}

export function depthFieldError(s) {
  if (s.x1 !== -5 || s.x2 !== 5 || s.y1 !== -5 || s.y2 !== 5)
    return { error: 'In Field, select the 10 × 10 cm jaw preset.' }
  if (s.leaves.some(([a, b]) => a !== -20 || b !== 20))
    return { error: 'In Field, choose Retract all under Multileaf collimator.' }
  return null
}

// One fixed setup per depth profile. Never extrapolate a different field or SSD.
export function sample(s, setup) {
  const block = waterBlock(s,setup)
  if (block) return block
  if (setup.offset > 1e-7) return { error: 'Center the cavity on the beam axis.' }
  if (setup.ssd == null || Math.abs(setup.ssd - 100) > 1e-7)
    return { error: 'Align the water surface to isocenter for 100 cm SSD.' }
  if (s.objects.ruler) return { error: 'Remove the ruler for this exercise.' }
  const fieldError = depthFieldError(s)
  if (fieldError) return fieldError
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

// Invented response at the profile peak in nC per monitor unit. No dose calibration.
export const peakResponse = 0.2
export const maxMU = 500

export function expose(s, setup, mu) {
  if (!Number.isInteger(mu) || mu < 1 || mu > maxMU)
    return { error: 'Select 1–' + maxMU + ' whole monitor units.' }
  const point = sample(s, setup)
  if (point.error) return point
  const response = peakResponse * point.reading / signal(peakDepth)
  return { depth: point.depth, mu, charge: mu * response }
}

// Keep repeats in exposure order. Normalize charge per MU, never raw charge.
export function exposureSeries(exposures) {
  const reference = exposures.find(point => point.depth === peakDepth)
  const peak = reference && reference.charge / reference.mu
  return exposures.map(({ depth, mu, charge }) => {
    const reading = charge / mu
    return { depth, mu, charge, reading, pdd: peak == null ? null : 100 * (reading / peak) }
  })
}

export function exposureCsv(points) {
  return [
    'exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm',
    ...points.map(({ depth, mu, charge, reading, pdd }, i) =>
      [i + 1, depth.toFixed(1), mu, charge.toFixed(6), reading.toFixed(6),
        pdd?.toFixed(2) ?? '', 100, 10, 10].join(',')),
  ].join('\r\n') + '\r\n'
}
