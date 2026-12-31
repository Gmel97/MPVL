// Fixed teaching viewpoints in renderer centimeters. Camera A includes the
// staff position, camera B looks across the table from the opposite side.
function camera(x,y,z,tx,ty,tz,fov) {
  return { x,y,z, fov, department:true,
    yaw:Math.atan2(tx-x,z-tz),
    pitch:Math.atan2(ty-y,Math.hypot(tx-x,tz-z)) }
}
export const vaultCameras = [
  camera(-334,147,372, 50,-22,52,54),
  camera(294,106,180, 0,-12,25,40),
]
export const staffPosition = [191, 124]

// The simulation is event driven. Hold the current images at idle and only
// sample moving hardware at a reduced rate. Always refresh the final pose.
export class VaultFeeds {
  key = ''
  lastMotion = -Infinity
  frames = 0
  constructor(draw) {
    this.draw = draw
  }

  update(targets,s,m,k,monitor,lighting,door,t) {
    if (!targets) {
      this.key = ''
      return
    }
    const moving = m !== +s.mv || k !== +s.kv
    const key = JSON.stringify([s,lighting,door,monitor.beamOn,monitor.staffInside,monitor.vaultStop,!!targets[1]])
    const changed = this.key !== key
    if (!changed && this.m === m && this.k === k) return
    if (!changed && moving && t-this.lastMotion<125) return
    for (let i=0;i<vaultCameras.length;i++) {
      if (!targets[i]) continue
      this.draw(targets[i],vaultCameras[i],s,m,k,monitor,lighting,door)
      this.frames++
    }
    this.lastMotion = t
    this.key = key
    this.m = m
    this.k = k
  }
}
