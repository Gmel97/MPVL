import { beamFrame, rad, SAD } from './geometry.js'
import { Vector3 } from 'three'

export const insertDefaults = ()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0})
export function insertSection({x,z,rx,ry,rz,y,angle}) {
  const scale = Math.sqrt(Math.max(0,1-(y/ry)**2))
  const c = Math.cos(angle*rad), s = Math.sin(angle*rad)
  const w = rx*scale, h = rz*scale
  return {x,z,w,h,angle,area:Math.PI*w*h,
    inside(u,v) {
      const dx = u-x, dz = v-z
      return scale>0 && ((dx*c+dz*s)/w)**2 + ((dz*c-dx*s)/h)**2 <= 1
    }}
}

// Oblique geometric view. Coordinates below use renderer axes X, Z, −Y.
export function wireframe(canvas,fields,p,azimuth) {
  const ctx = canvas.getContext('2d')
  ctx.setTransform(2,0,0,2,300,194)
  ctx.fillStyle = '#0b1723'
  ctx.fillRect(-150,-97,300,194)
  const cos = Math.cos(azimuth*rad), sin = Math.sin(azimuth*rad)
  // Keep the entire jaw outline visible even for large oblique fields.
  let scale = 1
  const paths = []
  function line(points,color,closed=false) {
    const coordinates = points.map(({x,y,z})=>[4*(x*cos+z*sin),-3.4*y+2*(z*cos-x*sin)])
    for (const [u,v] of coordinates) scale = Math.max(scale,Math.abs(u)/140,Math.abs(v)/90)
    paths.push({coordinates,color,closed})
  }
  function stroke({coordinates,color,closed}) {
    ctx.strokeStyle=color
    ctx.beginPath()
    for (const [u,v] of coordinates) ctx.lineTo(u/scale,v/scale)
    if (closed) ctx.closePath()
    ctx.stroke()
  }
  const plane = y=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([x,z])=>new Vector3(x,z,-y))
  function outline(a,b,color) {
    line(a,color,true)
    line(b,color,true)
    for (let i=0;i<4;i++) line([a[i],b[i]],color)
  }
  outline(plane(-15),plane(15),'#415468')
  line(plane(p.y),'#e9f3ff',true)
  fields.forEach((f,i)=>{
    const frame = beamFrame(f)
    const opening = h=>[[f.x1,f.y1],[f.x2,f.y1],[f.x2,f.y2],[f.x1,f.y2]].map(([u,v])=>{
      const k = (SAD-h)/SAD
      return new Vector3(u*k,h,-v*k).applyMatrix4(frame)
    })
    outline(opening(11),opening(-11),i?'#78afff':'#41d7bb')
  })
  function ring(y,color) {
    const section = insertSection({...p,y})
    if (!section.w) return
    const c = Math.cos(p.angle*rad), s = Math.sin(p.angle*rad)
    const points = Array.from({length:48},(_,i)=>{
      const t = Math.PI*i/24, u = section.w*Math.cos(t), v = section.h*Math.sin(t)
      return new Vector3(p.x+u*c-v*s,p.z+u*s+v*c,-y)
    })
    line(points,color,true)
  }
  for (const fraction of [-.9,-.6,0,.6,.9]) ring(p.ry*fraction,'#d6ac5980')
  ring(p.y,'#ffd77d')
  paths.forEach(stroke)
}
