// Original layered landscape prints, millwork and greenery. Batch before
// positioning their parent so all baked coordinates remain local.
import { BufferGeometry, Float32BufferAttribute, Mesh } from 'three'
import { floor } from './geometry.js'

export function landscape(parent,{box,cyl,group,batchMarks},x,y,z,angle,width=240) {
  const print = group(parent)
  const frame = group(print)
  box(frame,0x566768,0,0,0,248,114,5)
  box(frame,0xd9ae7a,0,0,2,246,112,4)
  box(frame,0xb6e2f1,0,0,4,238,104,1)
  cyl(frame,0xffdc9a,53,21,5,19,1,'z')
  for (let i=-1;i<=1;i++) {
    box(frame,0xfff2db,-62+23*i,28-i*6,5,38-i*10,2,1)
    box(frame,0xe0b786,i*81,0,10,2,108,2)
  }
  batchMarks(frame,0)
  const bands = [
    [0x7facc0,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],
    [0x528b98,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],
    [0x2d6572,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],
    [0x75bfbe,Array(13).fill(-17)],
    [0x275760,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]],
  ]
  for (const [i,[c,heights]] of bands.entries()) {
    const points = []
    for (let j=0;j<12;j++) {
      const a = -119+238*j/12, b = a+238/12, d = 6+i*.5
      points.push(a,-52,d,b,-52,d,a,heights[j],d,b,-52,d,b,heights[j+1],d,a,heights[j],d)
    }
    const g = new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(points,3))
    g.computeVertexNormals()
    const band = new Mesh(g,null)
    band.userData.c = c
    print.add(band)
  }
  print.scale.setScalar(width/240)
  print.rotation.y = angle
  print.position.set(x,y,z)
}

export function planter(parent,{group,cyl,mesh,batchMarks},x,z) {
  const pot = group(parent)
  cyl(pot,0xddd4c0,0,24,0,17,48,'y',23)
  cyl(pot,0x4d5140,0,48,0,21,1)
  for (let i=0;i<15;i++) {
    const tier = i%3, a = i*2.4, r = 9+tier*5
    const leaf = mesh(pot,'sphere',[1,6,4],[0x468378,0x659961,0x357568][tier],r*Math.cos(a),85-tier*6,r*Math.sin(a))
    leaf.scale.set(2,43-tier*5,10)
    leaf.rotation.set(0,-a,-.24-tier*.22,'YXZ')
  }
  batchMarks(pot,0)
  pot.position.set(x,floor,z)
}

export function slats(parent,box,x,z,width,height=320) {
  box(parent,0x8c6e58,x,30,z,4,height,width)
  for (let i=5;i<width;i+=10)
    box(parent,0xe0b98a,x-3,30,z+i-width/2,4,height,7)
}
