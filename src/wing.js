import { annexStart, entrance, suiteAt, west } from './campus.js'
import { buildSuites } from './suites.js'
// Original procedural scenery. Dimensions and travel coordinates in route.js
// share the vault frame. Rack contents follow the shared inventory.
import { BufferGeometry, Float32BufferAttribute, Mesh, Vector3 } from 'three'
import { staffPosition, vaultCameras } from './feeds.js'
import { floor } from './geometry.js'
import { bays, whereabouts } from './inventory.js'
import { wingX, wingZ, stations } from './route.js'

import { landscape, planter, slats } from './interior.js'
import { lettering } from './signs.js'

const navy = 0x182c40, ink = 0x0c1c2b, trim = 0x4f6679, steel = 0x839bad
const white = 0xe2eef2, wall = 0xe2ebe8, teal = 0x128d96, mint = 0x52efcf
const amber = 0xe0a04a, blue = 0x437eaf
const rackZ = -90, deskZ = 215, dividerZ = 65, partitionX = 745

export function buildWing(root, builders) {
  const {group,box,batchMarks,phantom,display,cyl} = builders
  const wing = group(root,wingX,0,wingZ)
  // Keep the outer door fixed. The staff passage is 3.4 m across,
  // with a 5.6 m deep bay on its east side.
  box(wing,0xc8d6d5,855,floor-.9,110.5,900,2,1051,0,'floor')
  const shell = group(wing)
  box(shell,0xe5efef,855,202,110.5,900,8,1051)
  const extension = buildSuites(root,builders,colleague)
  colleague(wing,builders,844,469,0x576da6,-2.85)
  box(shell,wall,1085,35,-415,680,330,8)
  box(shell,0x95b8ba,1085,-89,-415,680,81,12)
  for (const z of [636]) {
    box(shell,wall,855,35,z,900,330,8)
    box(shell,0x95b8ba,855,-89,z,900,81,12)
    box(shell,teal,855,-49,z,900,5,13)
    box(shell,navy,855,floor+6,z,900,12,14)
  }
  box(shell,wall,1305,35,110.5,8,330,1051)
  box(shell,wall,1025,35,dividerZ,560,330,9)
  box(shell,0xa0bcc0,1025,-90,dividerZ,560,80,14)
  box(shell,white,1025,-48,dividerZ,560,4,15)
  // West wall exterior, east partitions and open lintels.
  function partition(x,from,to) {
    const z = (from+to)/2, length = to-from
    box(shell,wall,x,35,z,8,330,length)
    box(shell,0x8bb5b9,x,-89,z,10,81,length)
    box(shell,white,x,-48,z,13,5,length)
    box(shell,navy,x,-124,z,14,11,length)
    box(shell,trim,x,174,z,10,11,length)
  }
  partition(416,-415,127.5)
  partition(416,297.5,636)
  partition(partitionX,-415,-190)
  partition(partitionX,10,115)
  partition(partitionX,315,636)
  for (const [x,z,width,color] of [[416,212.5,170,teal],[partitionX,rackZ,200,amber],[partitionX,deskZ,200,blue]]) {
    box(shell,wall,x,147,z,8,106,width)
    box(shell,navy,x,96,z,14,10,width+14)
    box(shell,color,x,116,z,14,25,width+14)
    for (const side of [-1,1]) {
      box(shell,navy,x,-18,z+side*width/2,14,222,9)
      box(shell,color,x,-18,z+side*width/2,15,222,3)
    }
  }
  // Directory and color-coded routes in the floor.
  box(shell,navy,738,24,61,7,93,99)
  box(shell,navy,738,90,61,7,31,99)
  box(shell,0x15847e,734,90,19,2,18,6)
  box(shell,0x15847e,553,floor+.22,-254,6,.18,322)
  for (const [y,c] of [[52,amber],[24,blue],[-4,teal]]) box(shell,c,734,y,19,2,18,6)
  for (const [x,z,color] of [[547,rackZ,amber],[580,deskZ,blue]]) {
    box(shell,color,x,floor+.22,(z+164)/2,6,.18,Math.abs(z-164)+6)
    box(shell,color,(x+928)/2,floor+.22,z,928-x,.18,6)
    box(shell,color,925,floor+.22,z,5,.18,38)
  }
  box(shell,teal,492,floor+.22,187,174,.18,6)
  for (let i=0;i<8;i++) {
    const z = -350+i*133
    box(shell,steel,855,197,z,900,2,1.2)
    for (const x of [575,882,1163]) {
      box(shell,steel,x,196,z,67,4,84)
      box(shell,0xffffff,x,193,z,62,3,78,0,'fixture')
    }
  }
  for (const x of [450,705,982,1240]) box(shell,steel,x,197,110,1.2,2,1051)
  slats(shell,box,1295,477,260)
  for (let i=0;i<4;i++) {
    const x = 840+i*115
    box(shell,0xe2c6a4,x,-86,603,114,83,52)
    box(shell,white,x,-43,602,115,4,56)
    for (const side of [-1,1]) {
      box(shell,0xc6986e,x+side*28,-86,576,55,79,2)
      box(shell,navy,x+side*7,-68,574,2,15,3)
    }
  }
  batchMarks(shell,0)
  landscape(wing,builders,1010,49,626,Math.PI,335)
  const notices = group(wing)
  box(notices,navy,751,42,459,4,97,178)
  box(notices,0xb88c64,754,42,459,3,91,172)
  for (const [i,color] of [white,0xffedba,0xccedf2,white].entries()) {
    const z = 399+i*40, y = i%2 ? 49 : 36
    box(notices,color,756,y,z,1,48,33)
    box(notices,teal,757,y+17,z,1,4,27)
    for (let j=0;j<5;j++) box(notices,steel,757,y+9-j*5,z+j%2*3,1,1,26-j%2*6)
    box(notices,navy,758,y+24,z,3,5,7)
  }
  batchMarks(notices,0)
  landscape(wing,builders,1138,54,-404,0,195)
  landscape(wing,builders,570,27,624,Math.PI,236)
  planter(wing,builders,1243,558)
  planter(wing,builders,476,570)
  planter(wing,builders,1248,-355)
  lettering(wing,[
    ['< 04 TO 07',733,90,66,1.28],
    ['02  STORAGE',737,116,rackZ,1.86],
    ['03  CONTROL',737,116,deskZ,1.86],['< STORAGE',733,52,67,1.35],
    ['CONTROL >',733,24,67,1.35],['01 VAULT',733,-4,67,1.35],
  ])

  const storage = group(wing,260,0,0)
  const stock = group(storage)
  // Modular shelving and transport cases, with a lit bay for the BB.
  for (const z of [-181,rackZ,1]) {
    box(stock,0x385062,1031,2,z,12,259,89)
    for (const y of [-109,-64,-18,43,99]) {
      box(stock,steel,997,y,z,77,4,88)
      box(stock,navy,957,y,z,3,5,88)
      if (y !== -109) continue
      for (const offset of [-20,20]) {
        box(stock,y===43 ? 0x405969 : trim,995,y+18,z+offset,55,31,37)
        box(stock,navy,967,y+23,z+offset,2,3,37)
        box(stock,white,966,y+11,z+offset,1,7,18)
        box(stock,y===43 ? amber : teal,965,y+11,z+offset-5,1,7,6)
        box(stock,ink,966,y+22,z+offset,2,5,12)
      }
    }
    for (const k of [-1,1]) box(stock,navy,958,-13,z+k*43,5,232,4)
  }
  box(stock,navy,1011,11,rackZ,6,56,80)
  box(stock,teal,1007,14,rackZ,3,2,77)
  box(stock,amber,957,-18,rackZ,4,9,82)
  box(stock,ink,983,-15.5,rackZ,31,2,36)
  box(stock,amber,983,-14.4,rackZ,17,.5,17)
  box(stock,white,972,40,rackZ,26,2,69)
  for (const x of [550,631,712]) {
    box(stock,steel,x,-9,-378,78,240,66)
    for (const z of [-345,-342]) box(stock,z===-345 ? navy : trim,x,-10,z,76,232,4)
    box(stock,white,x,59,-339,49,12,2)
    box(stock,ink,x+26,-14,-338,4,30,4)
    for (let i=0;i<4;i++) box(stock,navy,x,-73-i*6,-339,45,2,2)
  }
  // Flat, reusable transport cases. Shelf numbers stay visible when empty.
  const labels = [['BB  01',1005,26,rackZ,1.63]]
  const cases = {}
  for (const [key,{y,z,code}] of Object.entries(bays)) {
    const bay = cases[key] = group(storage,983,y+4,z)
    bay.name = 'bay-' + key
    const stripe = y===43 ? teal : y===-18 ? amber : blue
    box(stock,stripe,955,y,z,3,9,80)
    if (key === 'bb') {
      phantom(bay)
      continue
    }
    const h = key === 'water' ? 39 : y===43 ? 25 : 22
    const width = key === 'slabs' || key === 'water' ? 60 : 48
    box(bay,trim,10,h/2-2,0,51,h,width)
    box(bay,navy,-16,h*.62,0,2,3,width)
    box(bay,ink,-17,h*.62,0,2,6,14)
    for (const side of [-1,1]) box(bay,white,-17,h*.62,side*(width/2-6),2,7,4)
    box(bay,stripe,-16,h*.24,0,2,4,width-8)
    batchMarks(bay,0)
    labels.push([code,953,y,z,.97])
  }
  batchMarks(stock,0)
  lettering(storage,labels)

  const office = group(wing,260,0,0)
  // A dual-display workstation with a shared laser reading and a door lamp.
  box(office,0x325665,1036,12,deskZ,10,285,280)
  for (let i=-6;i<=6;i++) box(office,0x5e8692,1030,12,deskZ+i*21,2,282,1)
  box(office,blue,1028,85,deskZ,3,21,279)
  batchMarks(office,0)
  const desk = group(wing,1880,0,600)
  desk.rotation.y = Math.PI
  const furniture = group(desk)
  box(furniture,navy,980,-57,deskZ,105,8,218)
  box(furniture,white,978,-52,deskZ,106,4,220)
  for (const side of [-1,1]) {
    const z = deskZ+side*84
    box(furniture,trim,985,-95,z,86,68,48)
    for (let i=0;i<3;i++) {
      box(furniture,steel,941,-73-i*22,z,2,20,46)
      box(furniture,ink,939,-67-i*22,z,2,3,22)
    }
  }
  for (const [z,width] of [[deskZ,102],[deskZ-88,65]]) {
    box(furniture,navy,985,-34,z,6,34,9)
    box(furniture,navy,980,-48,z,27,3,42)
    box(furniture,ink,973,0,z,9,66,width)
    box(furniture,0x143341,968,0,z,2,59,width-6)
    box(furniture,teal,966,17,z,2,2,width-7)
  }
  for (let i=0;i<5;i++) {
    box(furniture,trim,966,6-i*6,deskZ-89,2,2,44)
    box(furniture,blue,964,6-i*6,deskZ-97+i*2,2,2,28+i*4)
  }
  box(furniture,navy,945,-48,deskZ,21,3,60)
  for (let i=0;i<5;i++) {
    for (let j=0;j<13;j++) box(furniture,i===4 ? steel : trim,937+i*3.7,-46,deskZ-25+j*4.1,3,1.5,3.5)
  }
  box(furniture,trim,945,-48,deskZ+47,22,2,21)
  box(furniture,white,945,-45,deskZ+47,11,4,7)
  box(furniture,navy,957,-42,deskZ+82,38,16,34)
  box(furniture,trim,957,-32,deskZ+82,37,4,32)
  box(furniture,ink,954,-29,deskZ+82,23,3,19)
  batchMarks(furniture,0)
  lettering(office,[['03  CONTROL',1026,85,deskZ,2]])
  lettering(desk,[['DOOR',964,23,deskZ-88,1.15]])
  const laser = lettering(desk,[['LASER   MM',964,23,deskZ,1.1]])
  const depth = lettering(desk,[['DEPTH   CM',964,23,deskZ,1.1]])
  const beam = box(desk,trim,954,-26,deskZ+82,17,4,13,0,'lit')
  cyl(desk,0xffc451,957,-29,deskZ+70,5,1)
  const stop = cyl(desk,0xf73743,957,-26,deskZ+70,3.6,4,'y',4,'lit')
  const lamp = box(desk,mint,964,10,deskZ-88,2,5,43,0,'lit')
  const screen = group(desk,964,-20,deskZ)
  screen.rotation.y = -Math.PI/2
  screen.scale.setScalar(3)
  const indicate = display(screen)
  return (s,open,monitor,eye) => {
    extension(eye,monitor)
    // Beyond the suite entrance the wall hides the wing once a ray
    // through the nearest jamb can no longer reach the passage.
    const room = suiteAt(eye.z)
    const jamb = room?.z + 120
    wing.visible = !room || eye.x <= entrance ||
      (eye.x-entrance)*(annexStart-jamb) <= (jamb-eye.z)*(entrance-west)
    if (!wing.visible) return
    for (const key in cases) cases[key].visible = whereabouts(s,key) === 'shelf'
    lamp.userData.c = open ? amber : mint
    beam.userData.c = monitor.beamOn ? 0xff4839 : monitor.enabled ? amber : trim
    stop.position.y = monitor.consoleStop ? -28 : -26
    stop.updateMatrixWorld()
    laser.visible = !monitor.water
    depth.visible = !!monitor.water
    indicate(monitor.reading)
  }
}

// The maze has two offset openings. The adjacent control area looks toward
// the outer door. No barrier or door is used in a radiation calculation.
export function buildMaze(root, {group,box,batchMarks}) {
  const maze = group(root), entry = group(root)
  box(maze,0xc2d4d5,537,floor-.9,45,270,2,548,0,'floor')
  const walls = group(maze)
  box(walls,0xe4efef,537,202,45,270,8,548)
  for (const z of [-227,316]) {
    box(walls,wall,536,35,z,267,330,6)
    box(walls,0x94b9bb,536,-91,z,267,80,9)
    box(walls,teal,536,-48,z,267,6,10)
    box(walls,navy,536,-124,z,267,11,11)
  }
  for (const [x,from,to] of [[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]) {
    const z = (from+to)/2, d = to-from
    box(walls,wall,x,35,z,9,330,d)
    box(walls,0x94b9bb,x,-91,z,11,80,d)
    box(walls,teal,x,-48,z,12,6,d)
    box(walls,navy,x,-124,z,13,11,d)
  }
  box(walls,wall,411,150,212.5,9,98,170)
  box(walls,navy,410,105,212.5,18,10,183)
  for (const z of [128,297]) box(walls,navy,410,-13,z,18,232,9)
  for (const z of [-159,-27,105,237]) {
    box(walls,trim,536,196,z,104,4,49)
    box(walls,0xd8f6ff,536,193,z,98,3,43,0,'fixture')
  }
  box(walls,teal,535,floor+.22,47,7,.2,335)
  box(walls,teal,468,floor+.22,212.5,135,.2,7)
  box(walls,teal,601,floor+.22,-117.5,129,.2,7)
  box(walls,navy,651,34,212,6,39,132)
  box(walls,navy,420,34,-117,7,39,134)
  batchMarks(walls,0)
  lettering(maze,[['< EXIT',647,34,212,2.65],['< VAULT',425,34,-117,2.5,-1]])
  // Access signage and status appear on both sides, independently of the
  // illustrative beam-path overlay.
  const fixed = group(entry), panel = group(entry)
  const x = stations.door.x, z = stations.door.z
  box(fixed,wall,x,150,z,12,99,174)
  box(fixed,navy,x,102,z,19,10,182)
  for (const sign of [-1,1]) {
    box(fixed,navy,x,-14,z+sign*85,21,234,8)
    box(fixed,ink,x+sign*21,116,z,4,23,158)
    box(panel,0xfbc34c,x+sign*16,32,z+49,4,38,36)
    box(panel,ink,x+sign*16,32,z-19,4,38,99)
  }
  batchMarks(fixed,0)
  const signs = [], warning = []
  for (const side of [-1,1]) {
    const front = x-19*side
    warning.push(['01 BEAM OFF',x-24*side,116,z,1.85,side])
    signs.push(['RADIATION',front,40,z-19,1.37,side],
      ['RESTRICTED',front,24,z-19,1.37,side])
    // Three dark sectors and a central disk on a yellow field.
    const vertices = []
    const vertex = (a,r) => [front,32+r*Math.sin(a),z+49+side*r*Math.cos(a)]
    for (let i=0;i<48;i++) {
      const a = i*Math.PI/24, b = (i+1)*Math.PI/24
      vertices.push(...vertex(a,0),...vertex(a,2.5),...vertex(b,2.5))
      if (i%16>=8) continue
      vertices.push(...vertex(a,4),...vertex(a,15),...vertex(b,15),
        ...vertex(a,4),...vertex(b,15),...vertex(b,4))
    }
    const g = new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(vertices,3))
    g.computeVertexNormals()
    const symbol = new Mesh(g,null)
    symbol.userData = {c:ink}
    panel.add(symbol)
  }
  const leaf = group(entry,x,-14,z)
  box(leaf,steel,0,0,0,14,232,170)
  box(leaf,teal,0,-41,0,15,38,170)
  box(leaf,trim,0,-94,0,15,44,170)
  // Attach signs to the sliding leaf so the opening remains clear.
  const off = lettering(entry,warning)
  const on = lettering(entry,warning.map(([, ...pos])=>['01 BEAM ON',...pos]))
  on.userData.c = 0xff665e
  lettering(panel,signs)
  const beacon = box(entry,mint,x,100,z,49,5,56,0,'lit')
  return (open,inside,beamOn) => {
    maze.visible = inside || open
    on.visible = !!beamOn
    off.visible = !beamOn
    beacon.userData.c = beamOn ? 0xff4839 : open ? amber : mint
    leaf.position.z = z+(open ? 172 : 0)
    panel.position.z = open ? 172 : 0
  }
}

// Department-only props stay outside the tabletop used for optical testing.
export function buildSafety(vault,{group,box,cyl,mesh,batchMarks}) {
  const props = group(vault)
  // The mounts and the views share a pose. Local -Z points out of the
  // lens, so all housing geometry sits behind the eye.
  const mounts = group(props)
  for (const {x,y,z,pitch,yaw} of vaultCameras) {
    const body = group(mounts,x,y,z)
    body.rotation.set(pitch,-yaw,0,'YXZ')
    box(body,white,0,0,15,15,13,19,2)
    cyl(body,ink,0,0,4,5,8,'z')
    cyl(body,trim,0,0,1,3,1,'z')
    const neck = body.localToWorld(new Vector3(0,0,15))
    cyl(mounts,ink,neck.x,(209+neck.y)/2,neck.z,2,209-neck.y)
  }
  batchMarks(mounts,0)
  const assistant = colleague(props,{group,box,cyl,mesh,batchMarks},...staffPosition,0x17aca8,-.65)
  assistant.name = 'vault-assistant'

  const indicators = []
  for (const sign of [-1,1]) {
    const panel = group(props,(sign < 0 ? -455 : 395),68,4)
    if (sign < 0) panel.rotation.y = Math.PI
    box(panel,ink,0,0,0,6,28,104)
    const light = box(panel,mint,-3.2,10,0,1,3,98,0,'lit')
    const on = lettering(panel,[['BEAM ON',-3.5,-2,0,1.9]])
    const off = lettering(panel,[['BEAM OFF',-3.5,-2,0,1.9]])
    on.name = 'vault-warning'
    on.userData.c = 0xff7358
    indicators.push({light,on,off})
  }
  const emergency = group(props)
  cyl(emergency,0xffc451,-68,-28,128,5.2,2,'z')
  const button = cyl(emergency,0xf73743,-68,-28,130,3.5,3,'z',4,'lit')
  return (s,department,monitor) => {
    props.visible = department
    assistant.visible = !!monitor.staffInside
    emergency.rotation.y = s.rot*Math.PI/180
    button.position.z = monitor.vaultStop ? 129 : 130
    for (const {light,on,off} of indicators) {
      on.visible = !!monitor.beamOn
      off.visible = !on.visible
      light.userData.c = on.visible ? 0xff4839 : mint
    }
  }
}

function colleague(parent,{group,box,cyl,mesh,batchMarks},x,z,scrubs,yaw=-.91,role) {
  const assistant = group(parent)
  const fabric = role==='office' ? navy : 0x1b6e81
  const skin = {planning:0x865941,office:0xc68d6d,dosimetry:0xe4ae81}[role] ?? 0xb77b5a
  const hair = {office:0x64636a,dosimetry:0x79492e}[role] ?? 0x33272c
  for (const side of [-1,1]) {
    const x = side*10
    box(assistant,white,x,5,4,15,10,26,3)
    box(assistant,fabric,x,47,0,17,80,19,4)
    box(assistant,scrubs,side*23,128,0,15,24,21,4).rotation.z = side*.13
    cyl(assistant,skin,side*26,100,1,5,36,'y',6)
    mesh(assistant,'sphere',[5,10,8],skin,side*26,80,1).scale.y = 1.6
  }
  box(assistant,scrubs,0,109,0,40,63,25,5)
  cyl(assistant,skin,0,142,0,7,10)
  mesh(assistant,'sphere',[11,16,12],skin,0,158,1).scale.set(1,1.25,1.04)
  mesh(assistant,'sphere',[11.4,16,10],hair,0,163,-1)
  if (role==='simulation' || role==='dosimetry')
    mesh(assistant,'sphere',[7.5,12,8],hair,0,170,-9)
  if (role==='office' || role==='planning') {
    box(assistant,ink,0,163,12,19,.88,1)
    for (const side of [-1,1]) {
      for (const dx of [1,9]) box(assistant,ink,side*dx,161,12,.75,4,1)
      box(assistant,ink,side*5,159,12,8,.75,1)
    }
  }
  box(assistant,white,0,155,11,17,10,4,1)
  for (const side of [-1,1]) box(assistant,ink,side*4,162,11.1,2,1.5,1)
  box(assistant,white,-9,121,13,8,11,1,.3)
  box(assistant,amber,-9,124,14,8,3,1)
  batchMarks(assistant,0)
  assistant.position.set(x,floor,z)
  assistant.rotation.y = yaw

  return assistant
}
