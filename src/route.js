// All floor positions use renderer X/Z in cm.
import { Vector3 } from 'three'
import { removeFromCouch, transfer, whereabouts } from './inventory.js'
import { laserCheck } from './geometry.js'

export const rooms = {
  vault:'LINAC vault', maze:'Vault maze', hall:'Staff corridor', storage:'Equipment storage', control:'Control room',
}
// The vault opens into an offset maze. The access door is at its outer end.
// Coordinates describe the walkable illustration only, never barrier thickness.
export const wingX = 260, wingZ = -330
export const mouthX = 405, doorX = wingX+405, partitionX = wingX+645, dividerZ = wingZ+65
export const stations = {
  door: new Vector3(doorX, 10, wingZ+212.5),
  shelf: new Vector3(wingX+983, -10, wingZ-90),
  console: new Vector3(wingX+785, 1, wingZ+350),
}
export const stops = {
  maze:[535,212.5], door:[553,stations.door.z], hall:[wingX+484,wingZ+122],
  shelf:[wingX+892,stations.shelf.z], console:[wingX+895,wingZ+210],
}
export function roomAt(x,z) {
  if (x < mouthX) return 'vault'
  if (x < doorX) return 'maze'
  if (x < partitionX) return 'hall'
  return z < dividerZ ? 'storage' : 'control'
}

export function atDoor(x,z) {
  return Math.abs(x-doorX) <= 39 && Math.abs(z-stations.door.z) <= 62
}

// From outside the maze a corner of the opposite room can be seen only
// between rays through the opposite jambs of the two 170 cm openings.
export function throughMaze({x,z}) {
  if (x > mouthX && x < doorX) return true
  const west = x <= mouthX
  const ahead = west ? stations.door.z : 212.5
  const near = west ? 212.5 : stations.door.z
  const k = Math.abs(x - (west ? mouthX : doorX)) / (doorX-mouthX)
  const center = near + k*(near-ahead)
  return Math.abs(z-center) <= 85*(1+2*k)
}

export function wingObstacle(x,z,open) {
  if (x <= mouthX+30) return Math.abs(z-212.5) <= 62 ? '' : 'Maze wall'
  if (x < doorX-39) return z < -193 || z > 281 ? 'Maze wall' : ''
  if (x <= doorX+39) {
    if (!atDoor(x,z)) return 'Wall'
    return open ? '' : 'Vault door closed'
  }
  if (x > wingX+1010 || z < wingZ-230 || z > wingZ+431) return 'Wall'
  if (x >= partitionX-26 && x <= partitionX+26 &&
      Math.abs(z-stations.shelf.z) > 52 && Math.abs(z-stations.door.z) > 52) return 'Wall'
  if (x > partitionX && Math.abs(z-dividerZ) < 26) return 'Wall'
  if (x >= partitionX && z < dividerZ && (x > wingX+927 || z < wingZ-168)) return 'Storage rack'
  if (x >= wingX+686 && x <= wingX+853 && z > wingZ+216) return 'Control desk'
  return ''
}

export function destination(id,x,open) {
  if (id === 'door') return id
  const inside = id === 'pendant' || id === 'maze'
  return !open && inside !== (x < doorX) ? 'door' : id
}

export function approachStop(id, eyeY, fromX) {
  const [x,z] = id === 'door' && fromX >= doorX ? [doorX+117,stations.door.z] : stops[id]
  const target = id === 'hall' ? new Vector3(partitionX,18,wingZ+41) : id === 'maze' ? stations.door : stations[id]
  return {x,z, yaw:Math.atan2(target.x-x,z-target.z),
    pitch:Math.atan2(target.y-eyeY, Math.hypot(target.x-x,target.z-z))}
}

export function tripStep(location, recorded, returned, lasers) {
  if (location === 'shelf') return returned
    ? ['Returned','BB back in storage. Review your measurements in the QA log.','shelf']
    : ['1 of 5','Collect the ball-bearing (BB) phantom from bay BB 01.','shelf']
  if (location === 'carried') return recorded
    ? ['5 of 5','Return the BB phantom to its marked shelf.','shelf']
    : ['2 of 5','Carrying BB. Use the couch pendant to place it at isocenter.','pendant']
  if (recorded) return ['4 of 5','Collect the BB at the pendant or repeat the measurement.','pendant']
  return lasers ? ['3 of 5','Record the laser offset at the control console.','console']
    : ['3 of 5','Turn on the room lasers at the pendant.','pendant']
}

export const bbLocation = s => whereabouts(s,'bb')

// The BB shortcut confirms full setup replacement before placing the ball.
export function transferBB(s, action) {
  if (action === 'place' && bbLocation(s) === 'carried') s.objects = {}
  if (action === 'collect' && bbLocation(s) === 'couch') {
    removeFromCouch(s,'bb')
    s.carried.bb = true
    return true
  }
  return transfer(s,'bb',action)
}

export function laserRecord(s) {
  if (!s.laser || !s.objects.bb) return null
  const { residual, distance, ball } = laserCheck(s)
  return {
    title:'Room laser check',
    setup:'BB XYZ (mm) ' + ball.map(n=>n.toFixed(1)).join(' / '),
    metrics:{ 'ΔX (mm)':residual[0], 'ΔY (mm)':residual[1], 'ΔZ (mm)':residual[2], 'Distance (mm)':distance },
  }
}
