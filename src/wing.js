// Original procedural scenery. Dimensions and travel coordinates in route.js
// share the vault frame. Rack contents follow the shared inventory.
import { BufferGeometry, Float32BufferAttribute, Mesh } from 'three'
import { floor } from './geometry.js'
import { bays, whereabouts } from './inventory.js'
import { wingX, wingZ, stations } from './route.js'

// Five-column sign lettering. Each horizontal ink run is a pair of triangles.
// All labels in a room share one mesh, with no fonts or texture uploads.
const glyph = {
  F:[31,16,16,30,16,16,16],
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[15,16,16,16,16,16,15],
  D:[30,17,17,17,17,17,30], E:[31,16,16,30,16,16,31], G:[15,16,16,23,17,17,15],
  H:[17,17,17,31,17,17,17], I:[14,4,4,4,4,4,14], K:[17,18,20,24,20,18,17],
  L:[16,16,16,16,16,16,31], M:[17,27,21,21,17,17,17], N:[17,25,25,21,19,19,17],
  O:[14,17,17,17,17,17,14], P:[30,17,17,30,16,16,16], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4], U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4], X:[17,17,10,4,10,17,17],
  0:[14,17,19,21,25,17,14], 1:[4,12,4,4,4,4,14], 2:[14,17,1,2,4,8,31],
  4:[2,6,10,18,31,2,2], 5:[31,16,16,30,1,1,30], 6:[14,16,16,30,17,17,14],
  7:[31,1,2,4,8,8,8], 8:[14,17,17,14,17,17,14], 9:[14,17,17,15,1,1,14],
  3:[30,1,1,14,1,1,30], '<':[0,4,8,31,8,4,0], '>':[0,4,2,31,2,4,0],
}
function lettering(parent, labels) {
  const vertices = []
  for (const [str,x,y,z,size,side=1] of labels) {
    for (let i=0; i<str.length; i++) {
      if (str[i] === ' ') continue
      glyph[str[i]].forEach((bits,row) => {
        for (let k=0; k<5; k++) {
          if (!(bits & (16 >> k))) continue
          const start = k
          while (k<4 && bits & (8 >> k)) k++
          const left = z + side*(6*i+start-str.length*3+.5)*size
          const right = left + side*(k-start+1)*size
          const top = y+(3.5-row)*size, bottom = top-size
          vertices.push(x,bottom,left, x,bottom,right, x,top,right,
            x,bottom,left, x,top,right, x,top,left)
        }
      })
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  const mesh = new Mesh(g,null)
  mesh.userData = { c:0xeffcff, tag:'lit' }
  parent.add(mesh)
  return mesh
}

const navy = 0x182c40, ink = 0x0c1c2b, trim = 0x4f6679, steel = 0x839bad
const white = 0xe2eef2, wall = 0xa6b8c5, teal = 0x128d96, mint = 0x52efcf
const amber = 0xe0a04a, blue = 0x437eaf
const rackZ = -90, deskZ = 215, dividerZ = 65, partitionX = 645

export function buildWing(root, {group,box,batchMarks,phantom,display}) {
  const wing = group(root,wingX,0,wingZ)
  // Avoid coplanar faces at the edge of the existing floor.
  box(wing,0x748999, 723,floor-.9,103,636,2,726,0,'floor')
  const shell = group(wing)
  box(shell,0xa6b9c8,723,159,103,636,8,726)
  for (const z of [-260,466]) {
    box(shell,wall,723,13,z,636,286,8)
    box(shell,trim,723,-89,z,636,81,12)
    box(shell,teal,723,-49,z,636,6,13)
    box(shell,navy,723,floor+6,z,636,12,14)
  }
  box(shell,wall,1044,13,103,8,286,726)
  box(shell,wall,843,13,dividerZ,392,286,9)
  box(shell,trim,843,-90,dividerZ,392,80,14)
  box(shell,white,843,-48,dividerZ,392,4,15)
  // West wall exterior, east partitions and open lintels.
  function partition(x,from,to) {
    const z = (from+to)/2, length = to-from
    box(shell,wall,x,13,z,8,286,length)
    box(shell,0x516e82,x,-89,z,10,81,length)
    box(shell,white,x,-48,z,13,5,length)
    box(shell,navy,x,-124,z,14,11,length)
    box(shell,trim,x,143,z,10,11,length)
  }
  partition(416,-260,127.5)
  partition(416,297.5,466)
  partition(partitionX,-260,-165)
  partition(partitionX,-15,140)
  partition(partitionX,290,466)
  for (const [x,z,width,color] of [[416,212.5,170,teal],[partitionX,rackZ,150,amber],[partitionX,deskZ,150,blue]]) {
    box(shell,wall,x,125,z,8,61,width)
    box(shell,navy,x,96,z,14,10,width+14)
    box(shell,color,x,116,z,14,25,width+14)
    for (const side of [-1,1]) {
      box(shell,navy,x,-18,z+side*width/2,14,222,9)
      box(shell,color,x,-18,z+side*width/2,15,222,3)
    }
  }
  // Directory and two color-coded routes in the floor.
  box(shell,navy,638,24,61,7,93,99)
  for (const [y,c] of [[52,amber],[24,blue],[-4,teal]]) box(shell,c,634,y,19,2,18,6)
  for (const [x,z,color] of [[512,rackZ,amber],[538,deskZ,blue]]) {
    box(shell,color,x,floor+.22,(z+164)/2,6,.18,Math.abs(z-164)+6)
    box(shell,color,(x+827)/2,floor+.22,z,827-x,.18,6)
    box(shell,color,825,floor+.22,z,5,.18,38)
  }
  box(shell,teal,458,floor+.22,187,106,.18,6)
  for (let i=0;i<6;i++) {
    const z = -211+i*122
    box(shell,steel,723,154,z,636,2,1.2)
    for (const x of [525,815,977]) {
      box(shell,trim,x,153,z,57,4,84)
      box(shell,0xe2fcff,x,150,z,52,3,78)
    }
  }
  for (const x of [462,589,730,909]) box(shell,steel,x,154,103,1.2,2,726)
  batchMarks(shell,0)
  lettering(wing,[
    ['02  STORAGE',637,116,rackZ,1.86],
    ['03  CONTROL',637,116,deskZ,1.86],['< STORAGE',633,52,67,1.35],
    ['CONTROL >',633,24,67,1.35],['01 VAULT',633,-4,67,1.35],
  ])

  const stock = group(wing)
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
  for (const x of [725,806,887]) {
    box(stock,steel,x,-9,-223,78,240,66)
    for (const z of [-190,-187]) box(stock,z===-190 ? navy : trim,x,-10,z,76,232,4)
    box(stock,white,x,59,-184,49,12,2)
    box(stock,ink,x+26,-14,-183,4,30,4)
    for (let i=0;i<4;i++) box(stock,navy,x,-73-i*6,-184,45,2,2)
  }
  // Flat, reusable transport cases. Shelf numbers stay visible when empty.
  const labels = [['BB  01',1005,26,rackZ,1.63]]
  const cases = {}
  for (const [key,{y,z,code}] of Object.entries(bays)) {
    const bay = cases[key] = group(wing,983,y+4,z)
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
  lettering(wing,labels)

  const office = group(wing)
  // A dual-display workstation with a shared laser reading and a door lamp.
  box(office,0x354e63,1036,12,deskZ,10,285,280)
  for (let i=-6;i<=6;i++) box(office,0x516782,1030,12,deskZ+i*21,2,282,1)
  box(office,blue,1028,85,deskZ,3,21,279)
  batchMarks(office,0)
  const desk = group(wing,1750,0,565)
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
  lettering(wing,[['03  CONTROL',1026,85,deskZ,2]])
  lettering(desk,[['DOOR',964,23,deskZ-88,1.15]])
  const laser = lettering(desk,[['LASER   MM',964,23,deskZ,1.1]])
  const depth = lettering(desk,[['DEPTH   CM',964,23,deskZ,1.1]])
  const beam = box(desk,trim,954,-26,deskZ+82,17,4,13,0,'lit')
  const lamp = box(desk,mint,964,10,deskZ-88,2,5,43,0,'lit')
  const screen = group(desk,964,-20,deskZ)
  screen.rotation.y = -Math.PI/2
  screen.scale.setScalar(3)
  const indicate = display(screen)
  return (s,visible,open,monitor) => {
    wing.visible = visible
    if (!visible) return
    for (const key in cases) cases[key].visible = whereabouts(s,key) === 'shelf'
    lamp.userData.c = open ? amber : mint
    beam.userData.c = monitor.beamOn ? 0xff4839 : trim
    laser.visible = !monitor.water
    depth.visible = !!monitor.water
    indicate(monitor.reading)
  }
}

// The maze has two offset openings. The adjacent control area looks toward
// the outer door. No barrier or door is used in a radiation calculation.
export function buildMaze(root, {group,box,batchMarks}) {
  const maze = group(root), entry = group(root)
  box(maze,0x627789,537,floor-.9,45,270,2,548,0,'floor')
  const walls = group(maze)
  box(walls,wall,537,154,45,270,8,548)
  for (const z of [-227,316]) {
    box(walls,wall,536,12,z,267,288,6)
    box(walls,trim,536,-91,z,267,80,9)
    box(walls,teal,536,-48,z,267,6,10)
    box(walls,navy,536,-124,z,267,11,11)
  }
  for (const [x,from,to] of [[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]) {
    const z = (from+to)/2, d = to-from
    box(walls,wall,x,12,z,9,288,d)
    box(walls,trim,x,-91,z,11,80,d)
    box(walls,teal,x,-48,z,12,6,d)
    box(walls,navy,x,-124,z,13,11,d)
  }
  box(walls,wall,411,128,212.5,9,54,170)
  box(walls,navy,410,105,212.5,18,10,183)
  for (const z of [128,297]) box(walls,navy,410,-13,z,18,232,9)
  for (const z of [-159,-27,105,237]) {
    box(walls,trim,536,147,z,104,4,49)
    box(walls,0xd8f6ff,536,144,z,98,3,43)
  }
  box(walls,teal,535,floor+.22,47,7,.2,335)
  box(walls,teal,468,floor+.22,212.5,135,.2,7)
  box(walls,teal,601,floor+.22,-117.5,129,.2,7)
  box(walls,navy,651,34,212,6,39,132)
  box(walls,navy,420,34,-117,7,39,134)
  batchMarks(walls,0)
  lettering(maze,[['< EXIT',647,34,212,2.65],['< VAULT',425,34,-117,2.5,-1]])
  // Access signage and status appear on both sides, independently of the
  // illustrative beam-path overlay. The activity has no beam-on state.
  const fixed = group(entry), panel = group(entry)
  const x = stations.door.x, z = stations.door.z
  box(fixed,wall,x,128,z,12,55,174)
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
