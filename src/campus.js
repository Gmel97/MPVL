// The staff corridor extends toward negative renderer Z. Each station
// and its doorway share the room centerline. All dimensions are in cm.
export const annexStart = -745, roomSpan = 580, west = 675, east = 1685, entrance = 1005
export const suites = [
  {id:'office', name:'Physics office', action:'Work board', sign:'04  PHYSICS', color:0x15847e, accent:'#6ae7cf'},
  {id:'simulation', name:'Simulation room', action:'Align phantom', sign:'05  SIMULATION', color:0x306ea6, accent:'#8dcfff'},
  {id:'planning', name:'Planning room', action:'Compare light fields', sign:'06  PLANNING', color:0x8062a7, accent:'#c7b6f9'},
  {id:'dosimetry', name:'Dosimetry lab', action:'Review measurements', sign:'07  DOSIMETRY', color:0xa95f38, accent:'#ffc78e'},
].map((suite,i)=>({...suite, number:'0'+(4+i), z:annexStart-roomSpan*(i+.5)}))

export const end = annexStart-suites.length*roomSpan
export const suiteAt = z => suites[Math.floor((annexStart-z)/roomSpan)]
export const suiteById = Object.fromEntries(suites.map(item=>[item.id,item]))

export function annexObstacle(x,z) {
  if (x<west+30 || x>east-30 || z<end+30) return 'Wall'
  if (x<entrance-28) return ''
  const room = suiteAt(z)
  if (!room) return 'Wall'
  const u = x-entrance, v = z-room.z
  if (Math.abs(v)>roomSpan/2-28 || (u<=28 && Math.abs(v)>84)) return 'Wall'
  if (Math.hypot(u-372,v+132)<52) return 'Staff'
  if (Math.hypot(u-607,v-218)<58) return 'Planter'
  if (room.id==='simulation' && ((u>282 && u<550 && Math.abs(v)<60) ||
      (u>405 && u<550 && Math.abs(v)<130))) return 'Scanner'
  if (u>493 && Math.abs(v)<150) return 'Workstation'
  if (v < -202 && u>110 && u<346) return 'Bookcase'
  return ''
}
