// The staff corridor extends toward negative renderer Z. Each station
// and its doorway share the room centerline. All dimensions are in cm.
export const annexStart = -745, roomSpan = 580, west = 675, east = 1685, entrance = 1005
export const suites = [
  {id:'office', name:'Physics office', action:'Work board', sign:'04  PHYSICS', color:0x15847e, accent:'#6ae7cf'},
  {id:'simulation', name:'Simulation room', action:'Align phantom', sign:'05  SIMULATION', color:0x306ea6, accent:'#8dcfff'},
  {id:'planning', name:'Planning room', action:'Compare light fields', sign:'06  PLANNING', color:0x8062a7, accent:'#c7b6f9'},
  {id:'dosimetry', name:'Dosimetry lab', action:'Review measurements', sign:'07  DOSIMETRY', color:0xa95f38, accent:'#ffc78e'},
].map((suite,i)=>({...suite,index:i, number:'0'+(4+i), z:annexStart-roomSpan*(i+.5)}))

export const end = annexStart-suites.length*roomSpan
export const suiteAt = z => suites[Math.floor((annexStart-z)/roomSpan)]
export const suiteById = Object.fromEntries(suites.map(item=>[item.id,item]))

export function annexObstacle(x,z,routes) {
  if (x<west+30 || x>east-30 || z<end+30) return 'Wall'
  if (x<entrance-28) return ''
  const room = suiteAt(z)
  if (!room) return 'Wall'
  const u = x-entrance, v = z-room.z
  if (Math.abs(v)>roomSpan/2-28 || (u<=28 && Math.abs(v)>84)) return 'Wall'
  const t = routes?.position(room.id) ?? 0
  if (Math.hypot(u-staffX(t),v-staffZ(t))<52) return 'Staff'
  if (Math.hypot(u-607,v-218)<58) return 'Planter'
  if (room.id==='simulation' && ((u>282 && u<550 && Math.abs(v)<60) ||
      (u>405 && u<550 && Math.abs(v)<130))) return 'Scanner'
  if (u>493 && Math.abs(v)<150) return 'Workstation'
  if (v < -202 && u>110 && u<346) return 'Bookcase'
  return ''
}

// Short staff routes live entirely inside the four public workrooms.
// Movement and collision use the same normalized location along each line.
export const staffX = t=>372+90*t
export const staffZ = t=>-132-48*t
export class StaffRoutes {
  positions = new Float32Array(suites.length)
  trip = null
  reset() {
    this.positions.fill(0)
    this.trip = null
  }
  position(room) { return this.positions[suiteById[room].index] }
  start(room) {
    if (!suiteById[room]) return
    const from = this.position(room)
    this.trip = {room,from,to:from<.5?1:0,phase:0}
  }
  advance(room,eye,time) {
    const trip = this.trip
    if (!trip || trip.room!==room) return false
    const dt = trip.last==null ? 0 : Math.min(100,Math.max(0,time-trip.last))
    trip.last = time
    const phase = Math.min(1,trip.phase+dt/1850)
    const progress = Math.min(1,Math.max(0,(phase-.2)/.6))
    const next = Math.fround(trip.from+(trip.to-trip.from)*progress)
    const suite = suiteById[room]
    const dx = eye.x-entrance-staffX(next), dz = eye.z-suite.z-staffZ(next)
    // The 3 cm margin covers the maximum step chord. Resume only after
    // another user action invalidates the scene (e.g. stepping aside).
    if (dx*dx+dz*dz<55*55) return false
    this.positions[suite.index] = next
    trip.phase = phase
    if (phase===1) this.trip = null
    return !!this.trip
  }
}
