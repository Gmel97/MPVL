// Original staff portraits. Heights and widths are relative to the shared
// shoulder and eye pivots, so a change of build doesn't displace the gaze.
import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Mesh, TubeGeometry, Vector3 } from 'three'

const styles={
  control:    [0xc88664,0x291f2a,0x473239,.968,.93],
  office:     [0xd4a17e,0x554e4b,0xaca59b,1.036,1.06],
  planning:   [0x9d6047,0x251b20,0x39272a,1.017,1.01],
  simulation: [0xb97755,0x382421,0x56352c,.985,.97],
  dosimetry:  [0xe1ac86,0x783f27,0x985537,1.055,1.025],
  vault:      [0xc88664,0x291f2a,0x473239,1,1],
}
export const staffHeight=role=>styles[role][3]
const white=0xeff4f3, ink=0x18202a
function attach(parent,geometry,c,tag) {
  const m=new Mesh(geometry,null)
  m.userData={c,tag}
  parent.add(m)
}

// Closed rings, with shared normals at the seam. A custom section can
// vary its height around the ring (e.g. above the ears and at the nape).
function rings(parent,c,count,n,point,tag) {
  const position=[], index=[]
  for (let row=0;row<count;row++) for (let i=0;i<n;i++) {
    const a=i*2*Math.PI/n, j=row*n+i, k=row*n+(i+1)%n
    position.push(...point(row,Math.sin(a),Math.cos(a)))
    if (row) index.push(j-n,k-n,j,j,k-n,k)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(position,3))
  g.setIndex(index)
  g.computeVertexNormals()
  attach(parent,g,c,tag)
}
export function contour(parent,c,sections,tag,n=12) {
  rings(parent,c,sections.length,n,(i,s,f)=>{
    const [y,w,d,x=0,z=0]=sections[i]
    return [x+w*s,y,z+d*f]
  },tag)
}

export function portrait(assistant,head,role,{group,box,batchMarks},oval) {
  const [skin,hair,accent,height,width]=styles[role]
  assistant.scale.set(width,height,width)
  const fine=group(head), eyes=group(head)
  const soft=role==='control'||role==='simulation'
  const lip=role==='planning'?0x663533:soft?0x994943:0xa36050
  const jaw=soft?6.1:7.2
  function curve(p,c,r,...points) {
    const path=new CatmullRomCurve3(points.map(v=>new Vector3(...v)))
    attach(p,new TubeGeometry(path,points.length*2,r,5,false),c)
  }
  contour(head,skin,[
    [-10.9,.1,.1,0,5],[-10.4,3.7,4.2,0,4.5],[-9,jaw,7.3,0,1.9],
    [-6,7.6,9.3,0,.25],[-2,8.8,10.2,0,-.15],[.1,9,10.3,0,-.35],
    [1.6,8.9,10,0,-.25],[3.5,9.05,10.5,0,-.22],[6.7,8.9,10.4,0,-.55],
    [10,7.3,8.9,0,-1],[12,5.1,5.5,0,-1],[13,.1,.1,0,-1],
  ],'skin',24)
  // Hair follows the forehead and sweeps down behind the ears.
  rings(head,hair,9,24,(i,s,f)=>{
    const line=Math.max(.12,Math.min(.96,.5+.47*f+.055*s))
    const a=(.13+line*.83)*(1-i/8)+i/8*1.57
    const low=Math.min(0,f)*7+Math.min(0,f-.75)*5
    return [10.5*s*Math.cos(a*.8),.3+13.5*Math.sin(a)+low*(1-i/8),
      12*f*Math.cos(a*.8)-1]
  })
  // Crown and side locks.
  oval(head,hair,0,7,-2,9.5,7.2,10.5)
  oval(head,hair,0,.3,-6.3,8.75,9,5.4)
  for (const side of [-1,1]) {
    oval(head,hair,side*8.35,4,-.9,1.53,6.3,6.4)
    oval(head,skin,side*8.95,-.5,-.3,1.55,2.83,1.7)
    oval(fine,lip,side*9.8,-.32,.54,.62,1.56,.65)
    if (soft) oval(fine,0xf5cc83,side*9.65,-2.45,.53,.55,.55,.56)
  }
  if (role==='planning') {
    for (let i=0;i<22;i++) {
      const a=2.4*i, d=Math.sqrt(i/22)
      oval(head,i%4?hair:accent,8.4*d*Math.cos(a),14-5*d*d,10*d*Math.sin(a)-1,3.35,3.6,3.4)
    }
  } else {
    for (let i=0;i<5;i++) {
      const swept=role==='simulation' || role==='dosimetry'
      const tuft=oval(head,i===2?accent:hair,swept?1.5:-3.2+i*.55,
        9.4+i*.88,6.8-i*1.58,swept?7.6:6.75,2.5,3.4)
      tuft.rotation.z=swept?-.28:.35
    }
    const part=role==='simulation'||role==='dosimetry'?-1:1
    oval(head,hair,6.5*part,8.2,4.35,3.2,5.25,4.15).rotation.z=.53*part
    if (role==='office') for (const side of [-1,1])
      oval(head,accent,side*8.67,4.9,1.5,1.21,4.1,4).rotation.x=.42
    if (role==='control') {
      oval(head,hair,0,5.4,-12,4.2,4,4)
      oval(head,hair,0,-3,-14,4.1,11.7,4.25).rotation.x=.19
    }
    if (role==='simulation') oval(head,hair,0,11,-9,7.5,7,7.8)
  }
  if (role==='vault') {
    oval(head,0xcbe4ed,0,-4,7,9,6,5.4)
    for (const y of [-3,-5]) box(head,0x99bfce,0,y,12.2,10,.45,.3)
    for (const s of [-1,1]) box(head,white,s*8,-1,6,1,1.4,11).rotation.y=-s*.31
  } else {
    contour(fine,skin,[[-3,.42,.51,0,10.3],[-2.34,1.62,1.32,0,10.46],
      [-1.63,1.35,1.68,0,10.58],[-.7,1,1.1,0,10.24],[2.9,.87,.75,0,9.52]],'skin')
    for (const s of [-1,1]) oval(fine,lip,s*.92,-2.43,11.32,.41,.19,.38)
    curve(fine,lip,.28,[-2.9,-4.74,9.13],[-1,-5,9.81],[0,-5.03,9.85],[1,-5,9.81],[2.9,-4.64,9.13])
    curve(fine,lip,.31,[-2,-5.15,9.43],[0,-5.53,9.75],[2,-5.12,9.43])
    if (role==='dosimetry') {
      contour(head,hair,[[-11.5,.5,.5,0,5],[-11,4.5,4.9,0,4.5],[-9,7.35,7.8,0,1.9],
        [-7.6,7.75,9,0,.55],[-5.5,7.88,8.7],[-2,9,6]],undefined,20)
      for (const s of [-1,1]) oval(fine,hair,1.65*s,-4,9.78,2,.52,.42).rotation.z=-s*.27
    }
  }
  for (const s of [-1,1]) {
    const socket=group(eyes,3.55*s,0,9.02)
    socket.rotation.y=s*.4
    oval(socket,0xfff3e0,0,0,0,1.91,.88,.48)
    oval(socket,role==='dosimetry'?0x326268:0x493029,-s*.15,0,.4,.79,.82,.2)
    oval(socket,ink,-s*.15,.05,.57,.49,.57,.13)
    oval(socket,white,-s*.15-.22,.31,.68,.15,.15,.1)
    curve(socket,hair,.16,[-1.93,.07,.01],[0,.84,.22],[1.93,.1,.04])
    curve(fine,hair,soft?.29:.4,[1.55*s,3.42,10.17],[4.35*s,3.87,9.22],[6.32*s,3.45,7.39])
    if (role==='office' || role==='planning') {
      const frame=group(fine,4*s,1.42,10.66)
      frame.rotation.y=s*.13
      curve(frame,ink,.23,[-3.02*s,1.97,0],[3.33*s,1.97,0],[3.08*s,-1.56,0],
        [1.6*s,-2.26,0],[-1.73*s,-2.26,0],[-2.96*s,-1.42,0],[-3.02*s,1.97,0])
      curve(fine,ink,.23,[7.4*s,2.98,10.2],[9.5*s,2.4,5],[9.59*s,1.63,-1])
    }
  }
  if (role==='office' || role==='planning') box(fine,ink,0,2.48,11.1,2.15,.42,.52)
  // Bake each rigid part in isolation. Save fine landmarks for near views.
  fine.removeFromParent()
  eyes.removeFromParent()
  batchMarks(head,0)
  batchMarks(fine,0)
  batchMarks(eyes,0)
  head.add(fine,eyes)
  eyes.position.y=1.35
  head.position.y=157
  return {skin,hair,height,expression(distance,blink) {
    fine.visible=distance<540
    eyes.scale.y=1-.93*blink
  }}
}
