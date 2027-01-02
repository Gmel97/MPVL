import { controlStaff, staffX, staffZ, suiteById, worldAt } from './campus.js'
import { staffHeight } from './portrait.js'
import { floor, rad } from './geometry.js'

// Aim the temporary camera at the same person the learner approached.
// Keep the speaker on the open side of the desktop conversation panel.
export function conversationView(id,routes,pose,width,height) {
  const visiting=routes.visit?.home===id
  let target, eye
  if (visiting) {
    target=routes.visit
    // Stay on the existing line of sight, including through a doorway.
    const dx=pose.x-target.x, dz=pose.z-target.z
    const t=Math.min(1,102/Math.max(1,Math.hypot(dx,dz)))
    eye={x:target.x+t*dx,z:target.z+t*dz}
  } else if (id==='control') {
    target=controlStaff(routes.control)
    eye={x:target.x+17,z:target.z-101}
  } else {
    const room=suiteById[id], t=routes.position(id)
    target=worldAt(room,staffX(t),staffZ(t))
    eye=worldAt(room,staffX(t)-96,staffZ(t)+35)
  }
  const distance=Math.hypot(target.x-eye.x,target.z-eye.z)
  const fov=2*Math.atan(41/Math.max(48,distance))/rad
  const offset=(Math.min(410,width*.43)+16)/height
  const pan=Math.atan(offset*Math.tan(fov*.5*rad))
  return {...eye,y:floor+158*staffHeight(id),yaw:Math.atan2(target.x-eye.x,eye.z-target.z)+pan,
    pitch:-Math.atan2(15,Math.max(48,distance)*Math.cos(pan)),fov,department:true}
}

// One greeting per conversation. No timers or rendering while reading.
export function greeting(previous,id,time,reduced) {
  if (!id) return null
  const start=previous?.id===id ? previous.start : time
  return {id,start,progress:reduced ? 1 : Math.min(1,(time-start)/900)}
}
