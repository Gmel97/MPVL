// The pendant is fixed to the rotating couch base, outside the moving top.
// Local renderer coordinates in cm. It is an accessory outside the ODI model.
import { Vector3 } from 'three'
import { items, slabCount, measure, rad } from './geometry.js'

export const pendantMount = [-68, -12, 126]
export const verticalTravel = [-60, 30]
const up = new Vector3(0, 1, 0)

export function pendantPosition(s) {
  return new Vector3(...pendantMount).applyAxisAngle(up, s.rot * rad)
}

// Reach uses floor distance, so eye height and crouching don't affect the keys.
// Require the operator to be on the exposed side of the couch.
export function pendantReach(pose, s) {
  const point = pendantPosition(s)
  const distance = Math.hypot(point.x - pose.x, point.z - pose.z)
  const localX = pose.x * Math.cos(s.rot * rad) - pose.z * Math.sin(s.rot * rad)
  return { point, distance, near: distance <= 110 && localX <= pendantMount[0] + 10 }
}

export function odiReading(s) {
  const { name, distance } = measure(s)
  if (!Number.isFinite(distance)) return null
  return { name, distance, slabs:s.objects.slabs ? slabCount(s) : null, x:s.x, y:s.y, z:s.z, rot:s.rot, gantry:s.g }
}

// Progress is evidence in the shared notebook. A mode change or a transient
// readout at the requested distance never counts as a recorded observation.
export function distanceExercise(rows, count) {
  const baselines = new Map()
  for (const row of rows) {
    if (row.gantry % 360 || row.name !== items.slabs[0]) continue
    if (Math.abs(row.distance - 100) < 1e-7) baselines.set(row.slabs,row)
    const baseline = baselines.get(row.slabs)
    if (baseline && Math.abs(row.distance - 105) < 1e-7 &&
        Math.abs(baseline.z - row.z - 5) < 1e-7) return 2
  }
  return (count == null ? baselines.size : baselines.has(count)) ? 1 : 0
}

export function odiCsv(rows) {
  return [
    'reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm,slab_count',
    ...rows.map(({ name, gantry, rot, x, y, z, distance, slabs }, i) =>
      [i+1, name, gantry, rot, x, y, z, distance.toFixed(4), slabs??''].join(',')),
  ].join('\r\n') + '\r\n'
}
