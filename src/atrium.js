import { floor } from './geometry.js'
import { island } from './campus.js'
import { lettering } from './signs.js'
import { landscape } from './interior.js'

const white=0xe6efef, navy=0x21364b, wood=0xe2b98b, steel=0x799198, teal=0x22867f

function tree(parent,{group,cyl,mesh,batchMarks}) {
  const seat = group(parent)
  const r = island.radius
  cyl(seat,navy,0,17,0,r-16,34)
  cyl(seat,wood,0,38,0,r,10)
  cyl(seat,white,0,57,0,94,32,'y',101)
  cyl(seat,0x53463c,0,74,0,94,3)
  cyl(seat,0x78543c,0,149,0,14,156,'y',8)
  for (let i=0;i<9;i++) {
    const a=i*2.4, h=232+(i%3)*31
    const branch = group(seat,0,h-82,0)
    branch.rotation.y=a
    const limb = cyl(branch,0x78543c,40,32,0,6,111,'y',3)
    limb.rotation.z=-.9
    for (let j=0;j<4;j++) {
      const leaf = mesh(branch,'sphere',[1,9,6],[0x327962,0x4e9467,0x83b963,0x62a969][j],
        65+24*Math.cos(i+j*2),65+11*j,35*Math.sin(j*2))
      leaf.scale.set(61-j*4,35,45)
      leaf.rotation.z=.28
    }
  }
  for (let i=0;i<26;i++) {
    const a=i*2.4
    const leaf = mesh(seat,'sphere',[1,6,4],i%2?0x388370:0x86b45e,65*Math.cos(a),87,65*Math.sin(a))
    leaf.scale.set(11,25+i%4*4,18)
    leaf.rotation.set(0,-a,-.64,'YXZ')
  }
  batchMarks(seat,0)
  seat.position.set(island.x,floor,island.z)
}

function sofa(parent,{box,group},x,z,count,angle) {
  const row=group(parent,x,floor,z)
  row.rotation.y=angle
  box(row,navy,0,15,0,count*64,30,59)
  box(row,wood,0,31,0,count*64+4,7,65)
  for (let i=0;i<count;i++) {
    const u=64*(i-(count-1)/2)
    box(row,teal,u,42,4,63,16,58,3)
    box(row,0x50a698,u,67,-24,63,65,15,3)
  }
  for (const side of [-1,1]) box(row,wood,side*(count*32+3),46,0,6,33,65)
}

// A low entrance lounge opens into a taller daylit court. Everything is
// local scenery. The raised roof and window panels need no extra light pass.
export function buildAtrium(area,lounge,court,builders) {
  const {group,box,batchMarks} = builders
  const shell=group(lounge)
  box(area,0xd3deda,1940,floor-.9,-1665,2530,2,1840,0,'floor')
  box(shell,white,1020,202,-1035,690,8,580)
  box(shell,white,675,35,-1035,10,330,580)
  box(shell,white,1020,35,-1318,690,330,4)
  box(shell,white,1765,35,-751,1520,330,10)
  box(shell,teal,1765,-86,-758,1520,86,6)
  box(shell,wood,1765,-42,-763,1520,6,12)
  const upper=group(court)
  for (const z of [-1760,-890]) {
    box(upper,white,2525,35,z,10,330,290)
    box(upper,teal,2518,-86,z,6,86,290)
    box(upper,wood,2513,-42,z,9,6,290)
    for (let i=-11;i<=11;i++) box(upper,wood,2517,76,z+i*11,8,229,6)
  }
  sofa(shell,builders,991,-1276,6,0)
  landscape(lounge,builders,1123,37,-1316,0,288)
  sofa(upper,builders,1945,-802,10,Math.PI)
  // A bench and the uninterrupted band of windows mark the south side.
  for (let i=-3;i<=3;i++) {
    const x=1945+145*i
    box(upper,steel,x,57,-758,145,194,6)
    box(upper,0xb7e4fb,x,57,-763,137,186,5,0,'fixture')
    box(upper,0xe0f4fb,x,30,-766,137,124,3,0,'fixture')
    for (let j=0;j<6;j++) {
      const h=22+(j*29+i*37+125)%52
      box(upper,j%2?0x9bbdd2:0xb8d4df,x+j*22.5-56,-35+h/2,-769,22.5,h,3,0,'fixture')
    }
    box(upper,white,x,88,-772,141,5,4)
    box(upper,wood,x,-36,-775,145,5,17)
  }
  const roof=group(upper,island.x,0,island.z)
  box(roof,0xc6eaf9,0,328,0,1160,8,1160,0,'fixture')
  for (const side of [-1,1]) {
    box(roof,white,side*580,261,0,10,130,1160)
    box(roof,white,0,261,side*580,1160,130,10)
    box(roof,navy,side*565,201,0,32,15,1160)
    box(roof,navy,0,201,side*565,1160,15,32)
    box(roof,0xffecc8,side*548,201,0,5,6,1100,0,'fixture')
    box(roof,0xffecc8,0,201,side*548,1100,6,5,0,'fixture')
    for (let i=-10;i<=10;i++) {
      box(roof,wood,side*570,266,i*54,14,115,12)
      box(roof,wood,i*54,266,side*570,12,115,14)
    }
  }
  for (let i=-4;i<=4;i++) {
    box(roof,wood,136*i,306,0,18,38,1160)
    box(roof,white,0,319,136*i,1160,8,8)
    box(roof,0xfff4db,136*i,286,0,7,3,1070,0,'fixture')
  }
  for (let i=0;i<8;i++) {
    box(shell,wood,712+i*86,187,-1035,13,22,580)
    box(shell,0xfff4db,712+i*86,174,-1035,8,4,548,0,'fixture')
  }
  // Floor inlays follow the two routes around the island.
  const line=(x,z,w,d)=>box(shell,teal,x,floor+.26,z,w,.18,d)
  line(813,-870,6,250)
  line(1524,-995,1428,6)
  line(1945,-1615,1160,6)
  for (const x of [1655,2235]) line(x,-1450,6,904)
  line(2380,-1325,290,6)
  const directory=group(shell,844,44,-1312)
  directory.rotation.y=Math.PI/2
  box(directory,navy,0,0,0,9,112,228)
  box(directory,teal,-6,48,0,3,8,228)
  lettering(directory,[['ATRIUM  >',-6,15,0,3.3],['04 TO 07',-6,-24,0,2.1]])
  box(shell,navy,1359,128,-1035,9,52,261)
  lettering(shell,[['< 01 TO 03',1365,128,-1035,3.2,-1]])
  batchMarks(shell,0)
  batchMarks(upper,0)
  tree(court,builders)
  const clock=roundsBoard(lounge,builders)
  const glazing=upper.children.filter(o=>[0xc6eaf9,0xb7e4fb,0xe0f4fb].includes(o.userData.c))
  const colors=glazing.map(o=>o.userData.c)
  return (minutes=480)=>{
    clock(minutes)
    const evening=minutes>=930, early=minutes<570
    glazing.forEach((o,i)=>{
      const sky=colors[i]===0xc6eaf9
      o.userData.c=evening ? (sky?0xffcc9e:0xfdd8c2) : early ? (sky?0xf6e5cb:0xc3def0) : colors[i]
    })
  }
}

// The hands show the next open round, with no wall-clock timer or idle frames.
function roundsBoard(parent,{group,box,cyl,batchMarks}) {
  const board=group(parent,1190,44,-769)
  board.rotation.y=Math.PI
  const panel=group(board)
  box(panel,navy,0,0,0,253,148,7)
  box(panel,wood,-48,-13,5,138,98,4)
  for (let i=0;i<3;i++) {
    const x=-92+i*44
    box(panel,white,x,-13,9,38,74,2)
    box(panel,teal,x,12,11,29,8,2)
    for (let j=0;j<5;j++) box(panel,steel,x,-1-j*8,11,29,2,2)
  }
  const label=group(panel,-48,53,5)
  label.rotation.y=Math.PI/2
  lettering(label,[['ROUNDS',0,0,0,3]])
  cyl(panel,white,72,0,7,45,6,'z')
  for (let i=0;i<12;i++) {
    const mark=group(panel,72,0,11)
    mark.rotation.z=i*Math.PI/6
    box(mark,navy,0,38,0,2,7,1)
  }
  batchMarks(panel,0)
  function hand(length,color,z) {
    const pivot=group(board,72,0,z)
    box(pivot,color,0,length/2,0,4,length,2)
    return pivot
  }
  const hour=hand(23,navy,13), minute=hand(34,teal,16)
  hour.name='round-hour'
  minute.name='round-minute'
  let last
  return (minutes=480)=>{
    if (minutes===last) return
    last=minutes
    hour.rotation.z=-minutes*Math.PI/360
    minute.rotation.z=-minutes*Math.PI/30
    hour.updateMatrixWorld(true)
    minute.updateMatrixWorld(true)
  }
}
