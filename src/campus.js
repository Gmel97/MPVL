// Each doorway is the origin of a workroom. Its unit vector points inward.
// u is depth, v runs along the doorway. All floor coordinates are in cm.
export const annexStart = -745, roomSpan = 580, west = 675, entrance = 1005
export const island = {x:1945,z:-1325,radius:152}
export const suites = [
  {id:'office',x:1365,z:-1615,dx:-1,dz:0, name:'Physics office', action:'Work board', sign:'04  PHYSICS', color:0x15847e, accent:'#6ae7cf'},
  {id:'simulation',x:2235,z:-1905,dx:0,dz:-1, name:'Simulation room', action:'Align phantom', sign:'05  SIMULATION', color:0x306ea6, accent:'#8dcfff'},
  {id:'planning',x:1655,z:-1905,dx:0,dz:-1, name:'Planning room', action:'Compare light fields', sign:'06  PLANNING', color:0x8062a7, accent:'#c7b6f9'},
  {id:'dosimetry',x:2525,z:-1325,dx:1,dz:0, name:'Dosimetry lab', action:'Review measurements', sign:'07  DOSIMETRY', color:0xa95f38, accent:'#ffc78e'},
].map((suite,i)=>({...suite,index:i, number:'0'+(4+i)}))

export function worldAt(room,u,v) {
  return {x:room.x+u*room.dx-v*room.dz, z:room.z+u*room.dz+v*room.dx}
}
export function localAt(room,x,z) {
  const a=x-room.x, b=z-room.z
  return {u:a*room.dx+b*room.dz, v:b*room.dx-a*room.dz}
}
export function suiteAt(x,z) {
  for (const room of suites) {
    const {u,v}=localAt(room,x,z)
    if (u>=0 && u<=680 && Math.abs(v)<=roomSpan/2) return room
  }
}
export const suiteById = Object.fromEntries(suites.map(item=>[item.id,item]))

export function annexObstacle(x,z,routes) {
  // Crossing the perimeter requires a doorway. Include the approach
  // to each jamb from the atrium as well as the inner wall clearance.
  for (const room of suites) {
    const {u,v} = localAt(room,x,z)
    if (u < -28 || Math.abs(v)>roomSpan/2) continue
    if (u>650 || Math.abs(v)>roomSpan/2-28 || (u<=28 && Math.abs(v)>84)) return 'Wall'
    return suiteObstacle(room,u,v,routes)
  }
  if (x<west+30 || x>2495 || z< -1875 || (x<1395 && z< -1295) ||
      (x>entrance-28 && z>annexStart-30)) return 'Wall'
  if (Math.hypot(x-island.x,z-island.z)<island.radius+26) return 'Tree bench'
  if (x<1230 && z< -1210) return 'Lounge'
  if (x>1560 && x<2330 && z> -860) return 'Window seat'
  return ''
}

function suiteObstacle(room,u,v,routes) {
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
    const {u,v} = localAt(suite,eye.x,eye.z)
    const dx = u-staffX(next), dz = v-staffZ(next)
    // The 3 cm margin covers the maximum step chord. Resume only after
    // another user action invalidates the scene (e.g. stepping aside).
    if (dx*dx+dz*dz<55*55) return false
    this.positions[suite.index] = next
    trip.phase = phase
    if (phase===1) this.trip = null
    return !!this.trip
  }
}
