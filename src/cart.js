import { floor } from './geometry.js'
import { bays } from './inventory.js'

// The handle follows the walker. Try the near and far wheel tracks as
// well as the center line, using the same clearance as a walking person.
export function cartPose(pose,blocked) {
  for (const angle of [0,.65,-.65,1.3,-1.3,Math.PI]) {
    const yaw=pose.yaw+angle, sx=Math.sin(yaw), cz=Math.cos(yaw)
    let clear=true
    for (const d of [28,55,86,116,144]) {
      const x=pose.x+sx*d, z=pose.z-cz*d
      if (blocked(x,z) || blocked(x+cz*19,z+sx*19) || blocked(x-cz*19,z-sx*19)) {
        clear=false
        break
      }
    }
    if (clear) return {x:pose.x+116*sx,z:pose.z-116*cz,yaw}
  }
  return null
}

export function buildCart(root,{group,box,cyl,mesh,batchMarks,phantom}) {
  const cart=group(root), body=group(cart)
  cart.name='kit-cart'
  const steel=0xb7cdd5, navy=0x1c3447, teal=0x19978e, white=0xf0f6f4, gold=0xffc069
  for (const side of [-1,1]) {
    for (const end of [-1,1]) {
      const x=side*30,z=end*25
      cyl(body,navy,x,6,z,6,5,'x')
      cyl(body,steel,x,6,z,3,6,'x')
      cyl(body,steel,x,46,z,1.8,74)
    }
    cyl(body,steel,side*30,95,25,1.7,28)
    box(body,teal,side*32,81,0,2,6,57)
  }
  for (const y of [17,52,78]) {
    box(body,navy,0,y,0,66,4,58,1)
    box(body,steel,0,y+2,0,60,1,53)
    box(body,teal,0,y,29,57,2,1)
  }
  cyl(body,navy,0,109,25,2.4,63,'x')
  cyl(body,teal,0,109,25,2.6,46,'x')
  batchMarks(body,0)
  const cargo={}
  for (const key of Object.keys(bays)) {
    const item=cargo[key]=group(cart)
    item.name='cart-'+key
    if (key==='bb') {
      phantom(item)
      item.position.set(21,81,-14)
    } else if (key==='cable') {
      for (let i=0;i<3;i++) mesh(item,'torus',[8,.85,6,24],navy,-16,82+i*1.6,9).rotation.x=Math.PI/2
      box(item,gold,-7,82,14,3,3,6)
    } else if (key==='ruler') {
      box(item,gold,9,81,20,34,1,3)
      for (let i=0;i<16;i++) box(item,navy,-6+2*i,81.6,20,.3,.3,1.7)
    } else {
      const [x,y,z,w,h,d,c]={
        water:[0,20,0,54,29,48,0x4481a3], slabs:[0,55,0,37,20,37,white],
        chamber:[-11,81,-15,33,8,10,navy],detector:[-11,81,-4,33,7,9,teal],
        thermometer:[13,81,4,27,6,6,0x3877a6],barometer:[13,81,12,27,6,7,navy],
      }[key]
      box(item,c,x,y+h/2,z,w,h,d,1)
      box(item,steel,x,y+h*.72,z,w+.5,1,d+.5)
      box(item,gold,x-w*.33,y+h+.2,z,4,.5,d*.7)
      box(item,white,x+2,y+h+.2,z,w*.36,.5,d*.5)
      if (y<80) {
        box(item,navy,x,y+h*.52,z+d/2,17,5,2)
        box(item,steel,x,y+h*.52,z+d/2+2,11,2,2)
      }
    }
    batchMarks(item,0)
  }
  return (pose,inventory)=>{
    cart.visible=!!pose
    if (!pose) return
    cart.position.set(pose.x,floor,pose.z)
    cart.rotation.y=-pose.yaw
    for (const key in cargo) cargo[key].visible=!!inventory.carried[key]
    cart.updateMatrixWorld(true)
  }
}

// Fixed parking pads avoid blocking doors, staff paths and assisted stops.
export const parkingPads={
  storage:{x:1340,z:-605,yaw:0,label:'02 · Storage'},
  vault:{x:-315,z:68,yaw:Math.PI/2,label:'01 · Vault'},
}
export function parkCart(room,pose) {
  const pad=parkingPads[room]
  return pad && Math.hypot(pad.x-pose.x,pad.z-pose.z)>80 ? pad : null
}
