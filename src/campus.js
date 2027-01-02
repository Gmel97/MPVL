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
  const visitor=routes?.visit
  if (visitor && Math.hypot(x-visitor.x,z-visitor.z)<52) return 'Staff'
  // Crossing the perimeter requires a doorway. Include the approach
  // to each jamb from the atrium as well as the inner wall clearance.
  for (const room of suites) {
    const {u,v} = localAt(room,x,z)
    // Overlap the 30 cm atrium perimeter so even sub-centimeter steps cross.
    if (u < -32 || Math.abs(v)>roomSpan/2) continue
    if (u>650 || Math.abs(v)>roomSpan/2-28 || (u<=28 && Math.abs(v)>84)) return 'Wall'
    if (u<=28 && (routes?.closed.has(room.id) || routes?.sliding?.has(room.id))) return 'Workroom door closed'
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
  if (routes?.visit?.home!==room.id && Math.hypot(u-staffX(t),v-staffZ(t))<52) return 'Staff'
  if (Math.hypot(u-607,v-218)<58) return 'Planter'
  if (room.id==='simulation' && ((u>282 && u<550 && Math.abs(v)<60) ||
      (u>405 && u<550 && Math.abs(v)<130))) return 'Scanner'
  if (room.id!=='simulation' && u>460 && Math.abs(v+45)<49) return 'Desk chair'
  if (u>493 && Math.abs(v)<150) return 'Workstation'
  if (v < -202 && u>110 && u<346) return 'Bookcase'
  return ''
}

// Local workstation movements and optional handoffs between suites.
export const staffX = t=>372+90*t
export const staffZ = t=>-132-48*t
// Mira stays on the aisle side of the desk (east edge x=1215).
export const controlStaff = (t=0)=>({x:1274+88*t,z:138+45*t})
export const handoff = {office:'simulation',simulation:'planning',planning:'dosimetry',dosimetry:'office'}

// Keep the path on the north side of the tree. Leave the assisted stops
// clear in both directions, including the narrow approach beside the scanner.
function visitPath(home,t) {
  const from=suiteById[home], to=suiteById[handoff[home]]
  const exit=worldAt(from,-130,-70), entry=worldAt(to,-130,65)
  return [
    worldAt(from,staffX(t),staffZ(t)),worldAt(from,222,-140),worldAt(from,148,-80),
    worldAt(from,0,-70),exit,
    {x:from.dx===1?2250:exit.x,z:-1615},
    {x:to.dx===1?2250:entry.x,z:-1615},entry,
    worldAt(to,0,65),worldAt(to,180,100),worldAt(to,376,95),
  ]
}
export class StaffRoutes {
  parked = null
  closed = new Set()
  dim = new Set()
  drawers = new Set()
  cabinets = new Set()
  visit = null
  queue = []
  sliding = new Map()
  slide(id,eye) {
    const from=this.doorFraction(id)
    if (!this.toggleDoor(id,eye)) return false
    this.sliding.set(id,{fraction:from})
    this.onFitting?.(id,'slide')
    return true
  }
  doorFraction(id) {
    return this.sliding.get(id)?.fraction ?? (this.closed.has(id)?0:1)
  }
  advanceDoors(time) {
    for (const [id,motion] of this.sliding) {
      const dt=Math.max(0,time-(motion.last??time))
      motion.last=time
      motion.fraction+=(this.closed.has(id)?-1:1)*dt/520
      if (dt && (motion.fraction<=0 || motion.fraction>=1)) {
        this.sliding.delete(id)
        this.onFitting?.(id,'latch')
      }
    }
    return !!this.sliding.size
  }
  toggleDoor(id,eye) {
    if (this.closed.delete(id)) return true
    for (const p of [eye,this.visit]) {
      if (!p) continue
      const {u,v}=localAt(suiteById[id],p.x,p.z)
      if (Math.abs(u)<42 && Math.abs(v)<140) return false
    }
    this.closed.add(id)
    return true
  }
  send(home) {
    if (!handoff[home]) return
    if (this.visit) {
      if (!this.queue.includes(home)) this.queue.push(home)
      if (this.visit.arrived) this.recall()
      return
    }
    this.trip=null
    const path=visitPath(home,this.position(home))
    this.visit={home,path,...path[0],index:1,heading:0,travel:0}
  }
  recall() {
    const v=this.visit
    if (!v || v.returning) return
    v.returning=true
    v.arrived=false
    v.index=Math.min(v.index-1,v.path.length-2)
    v.last=null
  }
  advanceVisit(eye,time) {
    const v=this.visit
    if (!v || v.arrived) return false
    const dt=v.last==null ? 0 : Math.max(0,Math.min(100,time-v.last))
    v.last=time
    const target=v.path[v.index]
    const dx=target.x-v.x, dz=target.z-v.z, length=Math.hypot(dx,dz)
    const stride=Math.min(length,dt*.115)
    const x=v.x+dx*(stride/(length||1)), z=v.z+dz*(stride/(length||1))
    v.blocked=''
    if (Math.hypot(x-eye.x,z-eye.z)<55) v.blocked='Waiting for you to step aside'
    for (const {id} of suites) {
      if (!this.closed.has(id) && !this.sliding.has(id)) continue
      const local=localAt(suiteById[id],x,z)
      if (Math.abs(local.u)<40 && Math.abs(local.v)<120) v.blocked='Waiting at '+suiteById[id].name
    }
    if (v.blocked) return false
    if (length) {
      const targetHeading=Math.atan2(dx,dz)
      const delta=targetHeading-v.heading
      const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
      v.heading=v.travel ? v.heading+Math.sign(turn)*Math.min(Math.abs(turn),dt*.007) : targetHeading
    }
    v.x=x
    v.z=z
    v.travel+=stride
    if (stride<length) return true
    v.index+=v.returning?-1:1
    if (v.index<0) {
      this.visit=null
      if (this.queue.length) this.send(this.queue.shift())
      return !!this.visit
    }
    if (v.index===v.path.length) {
      v.arrived=true
      const room=suiteById[handoff[v.home]]
      v.heading=Math.atan2(-room.dx+.6*room.dz,-room.dz-.6*room.dx)
      if (this.queue.length) this.recall()
    }
    return !v.arrived
  }
  // Independent errands use time spent exploring the staff wing. No
  // interval or animation loop is kept alive to wait for the next trip.
  routines=false
  elapsed=0
  nextErrand=15000
  worker=0
  nextDesk=6500
  advanceRoutine(time,room) {
    const dt=time-(this.lastTick??time)
    this.lastTick=time
    const active=dt>0 && dt<500 ? dt : 0
    this.elapsed+=active
    // A saved handoff and an independent errand both end on their own.
    // Only time exploring the workroom wing counts towards a return.
    const v=this.visit
    if (v?.arrived && room!=='control') {
      v.dwell=(v.dwell??0)+active
      if (v.dwell>=12000) this.recall()
    }
    if (this.trip && this.trip.room!==room) this.trip=null
    if (this.trip) return
    const errand=this.routines && room!=='control' && !this.visit
    if (errand && this.elapsed>=this.nextErrand) {
      this.send(suites[this.worker].id)
      this.worker=(this.worker+1)%suites.length
      this.nextErrand=this.elapsed+60000
      return
    }
    // Staff move around their own work area even outside a shift.
    if ((suiteById[room] || room==='control') && this.elapsed>=this.nextDesk &&
        this.visit?.home!==room && (!errand || this.elapsed+2000<this.nextErrand)) {
      this.start(room)
      this.nextDesk=this.elapsed+18000
    }
  }
  control = 0
  positions = new Float32Array(suites.length)
  trip = null
  reset() {
    this.sliding.clear()
    this.routines=false
    this.elapsed=this.worker=0
    this.lastTick=null
    this.nextErrand=15000
    this.nextDesk=6500
    this.parked=null
    this.closed.clear()
    this.dim.clear()
    this.drawers.clear()
    this.cabinets.clear()
    this.visit=null
    this.queue.length=0
    this.greeting=null
    this.control = 0
    this.positions.fill(0)
    this.trip = null
  }
  position(room) { return room==='control' ? this.control : this.positions[suiteById[room].index] }
  start(room) {
    if ((!suiteById[room] && room!=='control') || this.visit?.home===room) return
    const from = this.position(room)
    const to=from<.5?1:0
    const local=t=>room==='control'?controlStaff(t):{x:staffX(t),z:staffZ(t)}
    const a=local(from), b=local(to)
    this.trip={room,from,to,phase:0,heading:Math.atan2(b.x-a.x,b.z-a.z)}
  }
  advance(room,eye,time) {
    const trip = this.trip
    if (!trip || trip.room!==room) return false
    const dt = trip.last==null ? 0 : Math.min(100,Math.max(0,time-trip.last))
    trip.last = time
    const phase = Math.min(1,trip.phase+dt/1850)
    const progress = Math.min(1,Math.max(0,(phase-.2)/.6))
    const ease=progress*progress*(3-2*progress)
    const next = Math.fround(trip.from+(trip.to-trip.from)*ease)
    const suite = suiteById[room]
    const target = suite ? worldAt(suite,staffX(next),staffZ(next)) : controlStaff(next)
    const dx = eye.x-target.x, dz = eye.z-target.z
    // The 3 cm margin covers the maximum step chord. Resume only after
    // another user action invalidates the scene (e.g. stepping aside).
    trip.blocked=dx*dx+dz*dz<55*55
    if (trip.blocked) return false
    if (suite) this.positions[suite.index] = next
    else this.control = next
    trip.phase = phase
    if (phase===1) this.trip = null
    return !!this.trip
  }
}
