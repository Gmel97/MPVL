import { buildFittings } from './fittings.js'
import { Box3, Vector3 } from 'three'
import { buildScanner } from './sections.js'
import { staffX, staffZ, annexStart, suiteAt, localAt, entrance, roomSpan, suites, west } from './campus.js'
import { buildAtrium } from './atrium.js'
import { landscape, planter, slats } from './interior.js'
import { lettering } from './signs.js'
import { floor } from './geometry.js'

const white=0xe6efef, navy=0x21364b, wood=0xe2b98b, steel=0x799198, ink=0x0e2637
function workstation(parent,{box,cyl,group,batchMarks,display},{id,color}) {
  let update
  const desk = group(parent)
  desk.userData.shadowArea=id
  box(desk,navy,585,-87,0,96,84,256)
  box(desk,id==='planning'?steel:id==='dosimetry'?white:wood,579,-50,0,110,7,266)
  for (const z of [-89,89]) {
    for (let j=0;j<3;j++) {
      if (j===0 && z===89) continue
      box(desk,white,536,-68-j*24,z,4,22,66)
      box(desk,steel,533,-62-j*24,z,3,3,22)
    }
    box(desk,steel,578,-45,z,30,3,45)
    box(desk,navy,584,-31,z,5,28,10)
    const planning = id==='planning'
    box(desk,navy,576,-3,z,7,planning?69:49,planning?114:78)
    box(desk,ink,572,-3,z,2,planning?64:44,planning?108:72)
    if (id==='planning') {
      // Schematic field icons, independent of the editable comparison.
      for (let i=-3;i<=3;i++) {
        box(desk,navy,571,-3+8*i,z,1,.75,102)
        box(desk,navy,571,-3,z+12*i,1,58,.75)
      }
      cyl(desk,steel,570,-4,z+4,15,1,'x')
      cyl(desk,ink,569,-4,z+4,13,1,'x')
      const icon = group(desk,568,-4,z)
      icon.rotation.x = z>0 ? Math.PI/3 : 0
      for (const side of [-1,1]) {
        box(icon,0x80f5db,0,12*side,0,1,1,28)
        box(icon,0x80f5db,0,0,14*side,1,25,1)
      }
      box(desk,wood,567,-4,z,1,1,50)
      box(desk,wood,567,-4,z,1,34,1)
    } else if (id==='dosimetry' && z<0) {
      lettering(parent,[['CHARGE',570,10,z,1.15],['nC',570,-18,z,1]])
      const screen = group(parent,570,-20,z)
      screen.rotation.y = -Math.PI/2
      screen.scale.setScalar(3)
      const indicate = display(screen)
      update = monitor=>indicate(monitor.lastCharge)
    } else {
      box(desk,color,570,14,z,2,4,68)
      if (id==='office') {
        for (let j=0;j<4;j++) {
          box(desk,j===0?wood:0x63ccc1,570,6-8*j,z-28,1,5,5)
          box(desk,steel,570,6-8*j,z-1-3*j,1,3,40-6*j)
        }
      } else {
        for (let i=0;i<11;i++) {
          const h = 6+20*Math.sin((i+1)*.25)
          box(desk,i===4?wood:0x63ccc1,570,-21+h*.5,z-29+5.8*i,1,h,4)
        }
      }
    }
  }
  // Mouse, coiled notebook and a task chair tucked under the far monitor.
  box(desk,steel,544,-45,37,18,1,15)
  box(desk,ink,544,-43,37,10,4,6,1)
  box(desk,white,553,-45,-86,28,2,22)
  for (let i=0;i<6;i++) {
    box(desk,navy,543+4*i,-43,-96,1,3,3)
    box(desk,steel,543+4*i,-43,-85,.45,.5,13)
  }
  box(desk,navy,511,-83,-45,40,7,45,2)
  box(desk,color,490,-64,-45,6,49,45,2)
  cyl(desk,steel,511,-105,-45,4,38)
  for (const side of [-1,1]) {
    box(desk,navy,511,-121,-45+side*10,37,4,5)
    for (const end of [-1,1]) cyl(desk,ink,511+end*16,-125,-45+side*10,4,4,'z')
  }
  // Keyboard, small instrument and a bench lamp.
  box(desk,navy,544,-45,0,19,3,55)
  for (let i=-2;i<=2;i++) box(desk,steel,544+i*3,-43,0,2,1,51)
  box(desk,steel,605,-39,0,42,15,53)
  box(desk,ink,583,-39,-6,3,10,33)
  for (let i=0;i<3;i++) box(desk,color,581,-39,14+i*4,2,4,2)
  if (id==='office') {
    // Incoming and outgoing document trays on the shared desk.
    for (const side of [-1,1]) {
      const tray = group(desk,548,-43,side<0?-49:69)
      tray.rotation.y = side*.12
      box(tray,navy,0,0,0,27,6,32)
      box(tray,white,0,3,0,24,2,29)
      box(tray,color,8,4,0,3,1,26)
      for (let i=0;i<4;i++) box(tray,steel,4-i*3,4,0,1,1,23)
    }
  }
  box(desk,navy,609,7,-125,4,108,4)
  box(desk,white,579,60,-125,65,6,12)
  box(desk,0xfff6d4,579,56,-125,60,2,10,0,'fixture')
  if (id==='dosimetry') {
    // Stacked meters on the bench, with terminal posts and adjustment knobs.
    for (let i=0;i<2;i++) {
      const y = -22+20*i
      box(desk,white,604,y,0,42,19,58)
      box(desk,navy,582,y,-7,2,12,34)
      cyl(desk,steel,580,y,18,6,8,'x')
      for (let j=0;j<4;j++) cyl(desk,j%2?ink:color,580,y,-19+j*8,2,5,'x')
    }
  }
  // Steel rail below the top, cable grommets, pen cup and chair arms.
  box(desk,steel,525,-54,0,3,3,259)
  for (const side of [-1,1]) {
    cyl(desk,ink,622,-46,side*109,4,1)
    box(desk,steel,506,-75,-45+side*24,4,19,3)
    box(desk,navy,511,-65,-45+side*24,27,4,6)
  }
  cyl(desk,color,589,-40,110,5,13)
  for (let i=-1;i<=1;i++)
    box(desk,i?navy:white,589,-31,110+i*2,1,16,1).rotation.x=.18*i
  batchMarks(desk,0)
  return update
}

function buildRoom(root,builders,suite,person) {
  const {group,box,batchMarks} = builders
  const room = group(root,suite.x,0,suite.z)
  room.rotation.y = Math.atan2(-suite.dz,suite.dx)
  room.name = suite.id
  const inside = group(room)
  const shell = group(inside)
  const front = group(room)
  const doorway = new Box3().setFromCenterAndSize(
    new Vector3(suite.x,-10,suite.z),
    new Vector3(suite.dx ? 26 : 232,250,suite.dz ? 26 : 232),
  )
  const {color,sign} = suite
  box(shell,white,340,35,-290,680,330,8)
  // Interior back panel remains visible when adjacent rooms are culled.
  box(shell,white,340,35,284,680,330,2)
  box(shell,0x9dbdbf,340,-90,282,680,80,2)
  box(shell,white,680,35,0,8,330,580)
  for (const side of [-1,1]) {
    box(shell,wood,340,-48,side*279,680,6,5)
    box(shell,navy,340,-122,side*279,680,12,6)
    box(shell,steel,340,174,side*279,680,9,6)
    box(shell,0xfff3df,340,176,side*275,680,5,3,0,'fixture')
  }
  box(shell,0x9dbdbf,340,-90,-284,680,80,6)
  box(shell,white,340,202,0,680,8,580)
  for (const side of [-1,1]) {
    box(front,white,0,35,side*201,10,330,180)
    box(front,0x99baba,0,-90,side*201,13,80,180)
    box(front,navy,0,-122,side*201,14,14,180)
    box(front,color,0,-9,side*111,19,241,9)
  }
  box(front,white,0,154,0,10,91,222)
  box(front,navy,0,107,0,19,10,231)
  box(front,color,0,132,0,15,33,230)
  // Hood and downlight over each entrance leave the sliding leaves clear.
  box(front,navy,-16,156,0,28,6,252)
  box(front,0xffefd3,-20,152,0,11,2,210,0,'fixture')
  for (const side of [-1,1]) {
    box(front,navy,-7,-42,side*202,5,8,168)
    box(front,color,-9,-41,side*202,4,4,164)
  }
  batchMarks(front,0)
  for (const x of [110,340,570]) for (const z of [-175,0,175]) {
    box(shell,steel,x,196,z,115,4,58)
    box(shell,0xfffdf6,x,193,z,110,3,54,0,'fixture')
  }
  for (let i=-2;i<=2;i++) {
    box(shell,0xc4d0d0,340,197,116*i,680,2,1)
    box(shell,0xc4d0d0,340+136*i,197,0,1,2,580)
  }
  // Recessed daylight panels with a sill, mullions and a partial blind.
  // Keep the simulation suite enclosed.
  if (suite.id!=='simulation') {
    for (const side of [-1,1]) {
      const z = side*223
      box(shell,steel,673,44,z,7,196,89)
      box(shell,0xcceafa,668,44,z,4,188,82,0,'daylight')
      box(shell,0xeaf6f7,666,2,z,2,104,82,0,'daylight')
      // A stylized city silhouette behind the frosted lower panels.
      for (let j=0;j<7;j++) {
        const h=19+(j*19+side*7+17)%46
        box(shell,j%2 ? 0xadcbdc : 0xc1d9e2,664,-49+h/2,z-34+j*11,2,h,11,0,'daylight')
      }
      box(shell,white,662,53,z,3,4,83)
      box(shell,white,661,42,z,4,185,3)
      for (let j=0;j<5;j++) box(shell,white,662,136-j*9,z,7,5,82)
      box(shell,wood,661,-53,z,25,6,94)
    }
  }
  // A cork rail with pinned sheets and a marker tray on the inner wall.
  box(shell,wood,331,31,278,201,110,5)
  box(shell,navy,331,31,274,194,103,4)
  for (let i=0;i<4;i++) {
    const x=262+i*46,y=31+(i%2)*8
    box(shell,white,x,y,271,39,57,1)
    box(shell,color,x,y+21,270,31,5,1)
    for (let line=0;line<4;line++)
      box(shell,steel,x-line,y+9-line*7,270,29-line*2,1.5,1)
    box(shell,wood,x,y+28,269,9,5,2)
  }
  box(shell,steel,331,-25,273,205,4,13)
  const titleHeight = suite.id==='simulation' || suite.id==='dosimetry' ? 154 : 107
  if (suite.id==='planning') {
    box(shell,navy,672,30,0,6,320,350)
    for (let i=-7;i<=7;i++) box(shell,steel,668,30,i*22,2,320,1)
    box(shell,0xe5f9ff,664,74,0,4,4,308,0,'fixture')
  } else if (suite.id==='dosimetry') {
    // Workshop wall with labeled instrument bins above the meters.
    box(shell,steel,672,30,0,6,320,350)
    for (let i=0;i<2;i++) {
      box(shell,white,640,12+i*49,0,62,5,315)
      for (let j=0;j<7;j++) {
        const z = j*44-132, y = 29+i*49
        box(shell,navy,643,y,z,53,30,41)
        box(shell,white,616,y,z,2,9,25)
        box(shell,color,615,y,z-9,2,9,7)
      }
    }
  } else slats(shell,box,674,0,350)
  box(shell,color,665,titleHeight,0,6,40,308)
  box(shell,wood,225,-32,-258,176,194,46)
  // The books are fully enclosed when the cabinet is shut. Keep them
  // out of the wall batches so closed cabinets skip the shelf geometry.
  const books=group(inside)
  books.name=suite.id+'-books'
  for (const side of [-1,1]) {
    box(shell,wood,225+side*86,-32,-227,4,194,22)
    box(shell,wood,225,-32+side*95,-227,174,4,22)
  }
  for (let i=0;i<4;i++) {
    const y = -102+i*46
    box(books,navy,225,y,-234,167,40,3)
    for (let j=0;j<15;j++) {
      const h = 22+(i*3+j*7)%16
      if (j%6===5) continue
      box(books,[steel,white,color,wood][(i+j)%4],149+j*11,y-20+h/2,-229,10,h,11)
      box(books,white,149+j*11,y-10,-223,6,3,2)
    }
  }
  batchMarks(books,0)
  batchMarks(shell,0)
  lettering(room,[[sign,-8,132,0,2.6]])
  lettering(inside,[[sign,661,titleHeight,0,3.2]])
  const contents = group(inside)
  contents.name = suite.id+'-contents'
  planter(contents,builders,607,218)
  landscape(contents,builders,494,38,-281,0,265)
  let update
  if (suite.id==='simulation') {
    const move=buildScanner(contents,builders)
    update=monitor=>move(monitor.simulation)
  } else update=workstation(contents,builders,suite)
  const fittings=buildFittings(room,inside,builders,suite)
  // Keep a traveling colleague out of the home room's dimmer cache.
  const colleague = person(contents,builders,staffX(0),staffZ(0),color,-.91,suite.id)
  return {room,inside,doorway,contents,colleague,update,fittings,books}
}

export function buildSuites(root,builders,person) {
  const area = builders.group(root)
  const lounge = builders.group(area)
  const court = builders.group(area)
  court.name = 'atrium-court'
  const clock = buildAtrium(area,lounge,court,builders)
  const rooms = suites.map(suite=>buildRoom(area,builders,suite,person))
  const visitor = new Vector3()
  return (eye,monitor,frustum)=>{
    // A line through the nearest storage or control jamb must reach
    // the hall opening. The second turn into the court is at x=1365.
    const jamb = eye.z < -265 ? -520 : -225
    area.visible = eye.z < annexStart || eye.x < entrance ||
      (eye.x-entrance)*(jamb-annexStart) <= (eye.z-jamb)*(entrance-west)
    if (!area.visible) return
    // Inside a room all exterior rays must pass through its doorway.
    // Keep the shared floor visible even when the entire court is hidden.
    const here = suiteAt(eye.x,eye.z)
    const sealed=id=>monitor.routes?.doorFraction(id)===0
    const enclosed = here && (sealed(here.id) || (frustum && !frustum.intersectsBox(rooms[here.index].doorway)))
    lounge.visible = !enclosed
    if (lounge.visible) clock(monitor.shiftMinutes)
    court.visible = !enclosed && (eye.z < annexStart ||
      (entrance-eye.x)*580 >= (eye.z-annexStart)*(1365-entrance))
    for (let i=0;i<rooms.length;i++) {
      const {u,v} = localAt(suites[i],eye.x,eye.z)
      const {room,inside,doorway,contents,colleague,update,fittings,books} = rooms[i]
      const visit=monitor.routes?.visit
      const traveling=visit?.home===room.name
      const parent=traveling ? area : contents
      if (colleague.parent!==parent) parent.add(colleague)
      if (traveling) {
        const where=suiteAt(visit.x,visit.z)
        colleague.visible=!enclosed || where===here
        colleague.position.set(visit.x,floor,visit.z)
        colleague.userData.lookAtVisitor(eye,visit,monitor.routes?.greeting)
      } else colleague.visible=true
      room.visible = court.visible || here===suites[i]
      if (!room.visible) continue
      fittings(monitor.routes)
      books.visible=!!monitor.routes?.cabinets.has(room.name)
      inside.visible = here===suites[i] || (!sealed(room.name) && (!frustum || frustum.intersectsBox(doorway)))
      if (!inside.visible) continue
      // Limit furniture to rays that could pass through the 222 cm
      // doorway. The shells also form the perimeter of the court.
      const reach = 116 + (116+roomSpan/2)*Math.max(0,-u)/250
      contents.visible = Math.abs(v) <= (u>=0 ? roomSpan/2 : reach)
      if (contents.visible) update?.(monitor)
      if (contents.visible && !traveling) {
        const t = monitor.routes?.position(room.name) ?? 0
        const trip = monitor.routes?.trip
        colleague.position.set(staffX(t),floor,staffZ(t))
        colleague.userData.lookAtVisitor(visitor.set(u,eye.y,v),trip?.room===room.name ? trip : null,monitor.routes?.greeting)
      }
    }
    return enclosed
  }
}
