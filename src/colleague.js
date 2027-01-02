import { Vector3 } from 'three'
import { clamp, floor } from './geometry.js'
import { contour, portrait } from './portrait.js'

const white=0xeef3f5, navy=0x203648, ink=0x102431
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const smooth=t=>t*t*(3-2*t)

function walkingLeg(assistant,side,fabric,{group,box,batchMarks},oval) {
  const thigh=group(assistant)
  contour(thigh,fabric,[[-42,7.5,8.7],[-36,8.2,9.6],[-22,9,10.3],[-9,10,12],[3,10,11]])
  batchMarks(thigh,0)
  const calf=group(thigh)
  contour(calf,fabric,[[-37,7.4,8],[-33,7.8,8.6],[-30,7.1,8],[-14,8,9.2],[-4,7.4,8.4],[2,7.8,9.2]])
  oval(calf,fabric,0,0,0,7.65,7,8.7)
  batchMarks(calf,0)
  const shoe=group(calf)
  box(shoe,0x607683,0,-4.7,4,13,4.5,26,2)
  oval(shoe,white,0,-1,4,6.8,5.6,13.5)
  for (const z of [6,8,10]) box(shoe,0xaabac5,0,4.5-(z-6)*.24,z,8,.55,.7)
  batchMarks(shoe,0)
  thigh.position.set(side*10.2,83,0)
  calf.position.y=-40
  shoe.position.y=-36
  shoe.rotation.y=.09*side
  // Solve the two joints from the desired ankle height and stride.
  return (swing,raise,drop)=>{
    const reach=side*(3+21*swing)
    const y=76-drop-Math.max(0,side*raise)*11
    const bend=Math.acos(clamp((reach*reach+y*y-40*40-36*36)/(2*40*36),-1,1))
    thigh.rotation.x=Math.atan2(-reach,y)-Math.atan2(36*Math.sin(bend),40+36*Math.cos(bend))
    calf.rotation.x=bend
    shoe.rotation.x=-bend-thigh.rotation.x
  }
}

export function colleague(parent,builders,x,z,scrubs,yaw=-.91,role='vault') {
  const {group,box,cyl,mesh,batchMarks}=builders
  const assistant=group(parent), body=group(assistant), head=group(assistant)
  assistant.name='staff-'+role
  const coat=role==='office', tablet=coat || role==='planning'
  const fabric=coat?navy:0x294756, uniform=coat?white:scrubs
  function oval(p,c,x,y,z,w,h,d) {
    const m=mesh(p,'sphere',w<6?[1,8,6]:[1,14,9],c,x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  const {skin,hair,height,expression}=portrait(assistant,head,role,builders,oval)
  function limb(parent,a,b,r,t,c=skin) {
    const dir=new Vector3(...b).sub(new Vector3(...a))
    const mid=new Vector3(...a).addScaledVector(dir,.5)
    const part=mesh(parent,'cyl',[t,r,dir.length(),12],c,...mid.toArray())
    part.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.normalize())
  }
  const legs=[], arms=[]
  contour(body,uniform,[[coat?68:79,1,1],[coat?69:80,23,16.7],[86,22.5,16],[88,21.5,14],
    [96,19,12.7],[108,17.6,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]],undefined,20)
  contour(body,skin,[[129,.3,.3,0,13],[135,5.4,3,0,9.3],[138,6.5,5,0,4.6],
    [141,5.4,5.9,0,1],[147,5,5.2],[150,5.7,5.5]],'skin')
  contour(body,coat?scrubs:navy,[[125,.5,.6,0,13.4],[130,4.1,1.6,0,12],
    [133,5.4,1.8,0,10.9],[135,6.5,1.5,0,9.8],[138,6.4,2.4,0,6.2]])
  for (const side of [-1,1]) {
    legs.push(walkingLeg(assistant,side,fabric,builders,oval))
    const elbow=[side*24,105,tablet?6:0]
    const wrist=tablet?[side*15,106,26]:[side*22,83,5]
    const arm=tablet?body:group(assistant)
    limb(arm,[side*21,128,0],elbow,6,4.5,coat?white:skin)
    oval(arm,coat?white:skin,...elbow,4.8,4.8,4.8)
    limb(arm,elbow,wrist,4.7,3.2,coat?white:skin)
    const palm=group(arm,...wrist)
    palm.rotation.x=tablet?-1.18:-.15
    palm.rotation.z=tablet?-side*.51:side*.08
    oval(palm,skin,0,-3.1,0,2.85,5.4,3.65)
    oval(palm,skin,-side*2,-3.8,2.6,1.6,3.36,1.52).rotation.x=-.4
    for (let j=0;j<4;j++) oval(palm,skin,-side*.75,-7.1,j*1.56-2.4,1.48,3.9-Math.abs(j-2)*.58,1)
    if (side===1) {
      limb(arm,elbow.map((v,i)=>.16*v+.84*wrist[i]),wrist,3.78,3.65,navy)
      box(arm,ink,wrist[0]+side*3.45,wrist[1]+1.8,wrist[2],1.5,4,4,.6)
    }
    if (!tablet) {
      batchMarks(arm,0)
      for (const part of arm.children) part.position.y=-128
      arm.position.y=128
      arms.push(arm)
    }
    contour(body,uniform,[[114,7.2,7.8,side*23,1],[116,7.4,8,side*23,1],[129,8,9,side*21],[135,6,7,side*20],[137,1,1,side*18]])
    const edge=coat?0xd0dee4:navy
    limb(body,[0,125,13.9],[side*6,135,11.2],coat?1.6:.9,coat?2.1:1,edge)
    limb(body,[side*6,135,11.2],[side*6.3,139,4.9],coat?2.1:1,coat?2.1:1,edge)
    if (coat) {
      limb(body,[0,108,12.6],[side*9,134,11],1,2.9,0xe3ebef)
      box(body,0xd0dee4,side*.45,91,13.6,.61,40,.8)
    }
    box(body,uniform,side*10,94,11,12,13,2,1).rotation.y=side*.35
    box(body,coat?0xb6c5ca:fabric,side*10,100,12,12,.81,1).rotation.y=side*.35
  }
  if (tablet) {
    const pad=group(body,0,111,27)
    pad.rotation.x=.42
    box(pad,ink,0,0,0,29,19,2,1)
    box(pad,0x536876,0,0,1,27,17,1)
    box(pad,white,0,0,1.6,4.8,3,.2)
    cyl(pad,ink,-11,6.5,1.65,1,.4,'z')
  }
  // Clip-on badge with portrait, role band and pocket pens.
  const badge=group(body,-10,119,12.75)
  badge.rotation.y=-.34
  box(badge,white,0,0,0,7,9,.8,.35)
  box(badge,0xe9ac4a,0,3,.48,7,1.7,.3)
  box(badge,navy,0,4.8,.5,1.55,2,.6)
  oval(badge,fabric,0,-.6,.44,1.15,1.37,.22)
  box(badge,navy,0,-3,.44,4,.42,.2)
  for (let j=0;j<2;j++) cyl(body,j?navy:0xcaceda,9+j*2,122,12,.55,10)
  box(body,uniform,10,115,12,9,10,2,1).rotation.y=.32
  batchMarks(body,0)
  // At the far side of the atrium only a few pixels distinguish the
  // faces. Keep the same build, colors, carried tablet and foot spacing.
  const close=assistant.children.slice()
  const distant=group(assistant)
  distant.name='distant-'+role
  distant.visible=false
  if (role!=='vault') {
    contour(distant,uniform,[[coat?69:80,22,15],[107,18,13],[131,24,13],[140,6,7]],undefined,8)
    oval(distant,skin,0,156,0,9,11,10)
    oval(distant,hair,0,164,-2,10.6,8,11)
    cyl(distant,skin,0,144,0,5.6,10)
    if (tablet) box(distant,navy,0,111,26,29,18,3).rotation.x=.42
    for (const side of [-1,1]) {
      const x=side*10
      limb(distant,[x,9,side*3],[x,83,0],7.6,10,fabric)
      box(distant,white,x,5,4+3*side,13,9,26)
      limb(distant,[side*21,132,0],[side*24,114,1],8,7,uniform)
      const elbow=[side*24,105,tablet?6:0]
      limb(distant,[side*23,115,0],elbow,6,5,coat?white:skin)
      limb(distant,elbow,tablet?[side*14,106,26]:[side*22,77,5],5,4,coat?white:skin)
    }
    batchMarks(distant,0)
  }
  assistant.traverse(o=>{
    if (o.isMesh && o.userData.c===skin) o.userData.tag='skin'
  })
  assistant.position.set(x,floor,z)
  assistant.rotation.y=yaw
  const local=new Vector3()
  assistant.userData.lookAtVisitor=(eye,trip,greeting)=>{
    const talking=greeting?.id===role
    const phase=trip?.phase??0
    const turn=trip?.travel!=null && !trip.arrived ? 1 : smooth(Math.min(1,5*phase,5*(1-phase)))
    const advance=smooth(clamp((phase-.2)/.6,0,1))
    const cycle=trip?.travel!=null?trip.travel*Math.PI/57:2*Math.PI*advance
    const moving=!!trip && !(trip.blocked || trip.arrived || talking)
    local.copy(eye).sub(assistant.position)
    const distance=local.length()
    const far=role!=='vault' && !trip && !talking && distance>640
    if (far!==distant.visible) {
      distant.visible=far
      for (const part of close) part.visible=!far
    }
    if (far) {
      assistant.rotation.y=yaw
      assistant.position.y=floor
      assistant.updateMatrixWorld()
      return
    }
    const swing=moving?Math.sin(cycle):0
    const raise=moving ? Math.cos(cycle)*(trip.travel!=null?1:Math.sin(advance*Math.PI)**.5) : 0
    const drop=.6+3.6*swing*swing
    assistant.position.y=floor-drop*height
    for (const leg of legs) leg(swing,raise,drop)
    const facing=trip?.travel!=null ? trip.heading : yaw+turn*wrap((trip?.heading??yaw)-yaw)
    local.y=eye.y-assistant.position.y
    const angle=wrap(Math.atan2(local.x,local.z)-facing)
    const attention=talking?1:(1-turn)*clamp((420-distance)/160,0,1)*clamp(2.3-Math.abs(angle),0,1)
    const glance=clamp(angle,-.75,.75)*attention
    assistant.rotation.y=facing+(talking?angle-glance*.45:0)
    const t=talking?greeting.progress:1
    const nod=Math.sin(t*Math.PI)**2
    const blink=clamp(1-Math.abs(t-.31)*11,0,1)
    expression(distance,blink)
    for (let i=0;i<arms.length;i++) arms[i].rotation.x=(i?1:-1)*swing*.26-(i ? .22:.06)*nod
    body.rotation.y=swing*(tablet ? .05:.1)
    body.rotation.x=tablet?-.055*nod:0
    body.position.z=tablet?6*nod:0
    body.position.x=1.1*swing
    head.rotation.y=glance*(talking ? .45:1)
    head.rotation.x=(tablet ? .32:0)*(1-attention)+.135*nod+
      attention*Math.atan2(157*height-local.y,Math.max(50,Math.hypot(local.x,local.z)))
    head.rotation.z=-.028*attention-.05*nod
    assistant.updateMatrixWorld()
  }
  return assistant
}
