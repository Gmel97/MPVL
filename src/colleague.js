// Original stylized staff models in cm. Use elliptical sections so changes
// in shoulder, hip and trouser width become part of the silhouette.
import { BufferGeometry, Float32BufferAttribute, Mesh, Vector3 } from 'three'
import { floor } from './geometry.js'

function garment(parent,c,sections) {
  const position = [], index = [], segments = 16
  for (const [y,w,d,x=0,z=0] of sections) {
    for (let i=0;i<segments;i++) {
      const a = i*2*Math.PI/segments, j = position.length/3
      position.push(x+w*Math.sin(a),y,z+d*Math.cos(a))
      if (j<segments) continue
      const k = i===segments-1 ? j-i : j+1
      index.push(j-segments,k-segments,j,j,k-segments,k)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(position,3))
  g.setIndex(index)
  g.computeVertexNormals()
  const m = new Mesh(g,null)
  m.userData = {c}
  parent.add(m)
}

const white=0xf5f8f9, navy=0x203648, ink=0x102431
export function colleague(parent,{group,box,cyl,mesh,batchMarks},x,z,scrubs,yaw=-.91,role) {
  const assistant = group(parent), body = group(assistant), head = group(assistant)
  const fabric = role==='office'?navy:0x305466
  const skin = {planning:0x915e45,office:0xd89f77,dosimetry:0xedbb90}[role] ?? 0xba7f59
  const hair = {office:0x716964,dosimetry:0x78472b}[role] ?? 0x36262a
  function oval(p,c,x,y,z,w,h,d) {
    const m = mesh(p,'sphere',[1,12,8],c,x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  function limb(a,b,r,t) {
    const dir = new Vector3(...b).sub(new Vector3(...a))
    const mid = new Vector3(...a).addScaledVector(dir,.5)
    const part = cyl(body,skin,...mid.toArray(),r,dir.length(),'y',t)
    part.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.normalize())
  }
  const legs = []
  const tablet = role==='office' || role==='planning'
  garment(body,scrubs,[[78,1,1],[79,21,14],[86,21,14],[106,17,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]])
  cyl(body,skin,0,141,0,6,11)
  for (const side of [-1,1]) {
    const leg = group(assistant)
    legs.push(leg)
    const foot = side*12, dz = side*3
    box(leg,0x8ca1aa,foot,2.5-83,4+dz,13,4,26,1.8)
    oval(leg,white,foot,6-83,4+dz,7,6,13)
    garment(leg,fabric,[[-75,7,8,foot,dz],[-70,8,9,foot,dz],[-39,7,9,side*10,1],[-34,8,10,side*10,1],[0,10,12,side*10]])
    batchMarks(leg,0)
    leg.position.y = 83
    const elbow = [side*24,105,tablet?5:0]
    const wrist = tablet?[side*15,106,26]:[side*22,83,5]
    limb([side*21,128,0],elbow,6,5)
    oval(body,skin,...elbow,5.1,5.1,5.1)
    limb(elbow,wrist,5,3.6)
    oval(body,skin,wrist[0],wrist[1]-(tablet?0:5),wrist[2],3.6,6,4)
    garment(body,scrubs,[[115,7,8,side*23,2],[129,8,9,side*21],[135,6,7,side*20],[137,1,1,side*18]])
    box(body,navy,side*4,132,11.8,2,15,2).rotation.z=-side*.6
    // A cloth pocket and seam on either side.
    box(body,scrubs,side*10,94,11,12,13,2,1).rotation.y=side*.35
    box(body,fabric,side*10,100,12,12,1,1).rotation.y=side*.35
    oval(head,skin,side*9,1,0,2,3,2)
    oval(head,ink,side*3.95,3.2,9.25,1,.99,.78)
    box(head,hair,side*4,5.6,9,4.6,.68,.8).rotation.z=-side*.1
    box(head,white,side*8,-1,6,1,1.4,11).rotation.y=-side*.31
  }
  if (tablet) {
    const pad = group(body,0,111,27)
    pad.rotation.x=.42
    box(pad,ink,0,0,0,29,19,2,1)
    box(pad,0x4f6679,0,0,1,27,17,1)
    box(pad,white,0,0,2,5,3,.2)
  }
  box(body,white,-10,120,13,7,10,1,.4).rotation.y=-.32
  box(body,0xe9ac4a,-10,123,13.6,7,2,1).rotation.y=-.32
  oval(head,skin,0,0,0,10,13,10.6)
  oval(head,hair,0,6,-2,10.7,9,11)
  oval(head,hair,-4,10,4,6.5,4.2,6).rotation.z=.25
  if (role==='simulation' || role==='dosimetry')
    oval(head,hair,0,12,-9,7,7,7)
  if (tablet) {
    box(head,ink,0,5,10.6,18,.7,.74)
    for (const side of [-1,1]) {
      for (const dx of [1,9]) box(head,ink,side*dx,3,10.6,.7,4,.74)
      box(head,ink,side*5,1,10.6,8,.7,.74)
    }
  }
  oval(head,0xcbe4ed,0,-4,7,9,6,5.4)
  for (const y of [-3,-5]) box(head,0x99bfce,0,y,12.2,10,.45,.3)
  batchMarks(body,0)
  batchMarks(head,0)
  head.position.y=157
  assistant.position.set(x,floor,z)
  assistant.rotation.y=yaw
  const local = new Vector3()
  // Repose only on an existing camera update. No idle animation timer.
  assistant.userData.lookAtVisitor = (eye,trip)=>{
    const phase = trip?.phase ?? 0
    const turn = trip?.travel!=null && !trip.arrived ? 1 : Math.min(1,5*phase,5*(1-phase))
    const stride = Math.max(0,Math.min(1,(phase-.2)/.6))
    const swing = trip?.travel!=null ? (trip.arrived || trip.blocked ? 0 : .29*Math.sin(trip.travel*.056)) : .29*Math.sin(2*Math.PI*stride)
    legs[0].rotation.x = swing
    legs[1].rotation.x = -swing
    const heading = trip && trip.to>trip.from ? 2.06 : -1.08
    assistant.rotation.y = trip?.heading ?? yaw+turn*(heading-yaw)
    assistant.position.y = floor-83*(1-Math.cos(swing))

    local.copy(eye).sub(assistant.position)
    const bearing = Math.atan2(local.x,local.z)-assistant.rotation.y
    const angle = Math.atan2(Math.sin(bearing),Math.cos(bearing))
    const distance = local.length()
    const weight = (1-turn)*Math.min(1,Math.max(0,(420-distance)/160)) * Math.min(1,Math.max(0,2.3-Math.abs(angle)))
    head.rotation.y = Math.max(-.75,Math.min(.75,angle))*weight
    head.rotation.x = (tablet ? .34 : 0)*(1-weight) + weight*Math.atan2(157-local.y,Math.max(100,Math.hypot(local.x,local.z)))
    assistant.updateMatrixWorld()
  }
  return assistant
}
