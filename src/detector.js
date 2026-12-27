// Optional point monitor on the left rim. All distances are in cm.
import { Vector3 } from 'three'
import { beamFrame, equipment, pairs, SAD, waterSetup } from './geometry.js'
import { sample } from './dosimetry.js'

export const detectorHeight = 35
export const detectorHome = { x: -3, y: 2 }

export function detectorPosition(s) {
  const detector = s.objects.water?.detector
  if (!detector) return null
  return new Vector3(detector.x, detectorHeight, -detector.y).applyMatrix4(equipment(s, 'water'))
}

// Project the sensitive point to the isocenter plane in collimator coordinates.
// The leaf rows use lower-inclusive and upper-exclusive boundaries.
export function detectorProjection(s) {
  const point = detectorPosition(s)
  if (!point) return null
  point.applyMatrix4(beamFrame(s).invert())
  if (point.y >= SAD) return null
  const scale = SAD / (SAD - point.y)
  const u = point.x * scale, v = -point.z * scale
  // Snap only transform roundoff at jaw and leaf boundaries (e.g. 360°).
  const x = Math.round(u * 1e9) / 1e9, y = Math.round(v * 1e9) / 1e9
  const row = pairs.findIndex(([a,b]) => y >= a && y < b)
  if (row < 0 || s.y1 >= s.y2 || y < s.y1 || y > s.y2) return { u, v, open: false }
  const left = Math.max(s.x1, s.leaves[row][0])
  const right = Math.min(s.x2, s.leaves[row][1])
  return { u, v, open: left < right && x >= left && x <= right }
}

// Synthetic output comparison only. The ordinary profile, meter and acquisition
// logs never consume the variation or the detector's connection state.
export function compareSignals(s) {
  const detector = s.objects.water?.detector
  if (!detector) return { error: 'Mount the detector on the left rim.' }
  const projection = detectorProjection(s)
  const drift = s.refDrift
  const scale = 1 + drift / 100
  const point = sample(s, waterSetup(s))
  const raw = point.error ? null : point.reading * scale
  const result = { projection, raw, depth: point.depth }
  if (!detector.connected) return { ...result, error: 'Connect the reference cable.' }
  if (s.g % 360 !== 0) return { ...result, error: 'Set the gantry to 0° for the reference exercise.' }
  if (!projection?.open) return { ...result, error: 'Move the violet point inside the open field.' }
  const reference = 100 * scale
  if (point.error) return { ...result, reference, error: point.error }
  return {
    ...result, x: detector.x, y: detector.y, drift,
    reference, corrected: raw * 100 / reference,
  }
}

export function comparisonCsv(log) {
  return [
    'pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au',
    ...log.map(({ depth, x, y, projection, drift, raw, reference, corrected }, i) =>
      [i+1, depth, x, y, projection.u.toFixed(5), projection.v.toFixed(5), drift,
        raw.toFixed(5), reference.toFixed(5), corrected.toFixed(5)].join(',')),
  ].join('\r\n') + '\r\n'
}
