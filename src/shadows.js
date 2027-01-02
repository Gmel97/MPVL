import { Matrix4 } from 'three'
import { island, suiteAt, worldAt } from './campus.js'
import { roomAt } from './route.js'
import { lightMaskKey } from './display.js'

// One directional map for the occupied space. The key omits the camera,
// aperture, laser traces and light field. Those cannot move these casters.
export function shadowArea(eye,outside,state,m,k,monitor) {
  if (!outside) return {id:'vault',x:0,z:0,size:710,
    key:['vault',lightMaskKey(state),m,k,!!state.cut].join('/')}
  const suite=suiteAt(eye.x,eye.z)
  if (suite) {
    const {id}=suite
    const {x,y,z}=monitor.simulation??{}
    return {id,...worldAt(suite,365,0),size:830,
      key:id==='simulation'?[id,x,y,z].join('/'):id}
  }
  if (roomAt(eye.x,eye.z)==='atrium') return {id:'atrium',...island,size:1260,key:'atrium'}
  return {id:'control',x:1200,z:0,size:790,key:'control'}
}

// Shear the overhead orthographic projection along the key light.
// Depth increases toward the floor. Keep the transform in world space
// so even sub-pixel shadow samples stay fixed while dragging the camera.
export function sunProjection({x,z,size}) {
  const s=2/size
  return new Matrix4().set(
    s,.48*s,0,-x*s,
    0,-.36*s,s,-z*s,
    0,-1/280,0,.22,
    0,0,0,1)
}

export const castShader=`
uniform highp sampler2DShadow surfaceDepth;
uniform mat4 sunProjection;
float exposureAt(vec3 p,vec3 n) {
  vec3 q=.5+.5*(sunProjection*vec4(p,1.)).xyz;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if (edge>=.5) return 1.;
  // Four bilinear comparisons at a fixed world footprint. Increase the
  // depth bias on slanted faces to reduce self-shadowing.
  float slope=1.-abs(dot(n,vec3(-.412,.857,.309)));
  q.z-=.0038+.004*slope;
  vec2 d=vec2(1.23,.54)/1024.;
  float visible=.25*(texture(surfaceDepth,q+vec3(d,0.))+
                      texture(surfaceDepth,q-vec3(d,0.))+
                      texture(surfaceDepth,q+vec3(-d.y,d.x,0.))+
                      texture(surfaceDepth,q-vec3(-d.y,d.x,0.)));
  return mix(visible,1.,smoothstep(.41,.5,edge));
}
`

// Share the geometry uploads and depth-only program with the optical pass.
// Use separate storage, texture unit, sampler type and cache lifetime.
export function surfaceShadows(gl,root,depth,draw) {
  const size=1024
  const casters=new Map()
  root.traverse(o=>{
    const id=o.userData.shadowArea
    if (!id) return
    if (!casters.has(id)) casters.set(id,[])
    casters.get(id).push(o)
  })
  const buffer=gl.createFramebuffer()
  gl.activeTexture(gl.TEXTURE1)
  const texture=gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D,texture)
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size)
  for (const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)
  gl.bindFramebuffer(gl.FRAMEBUFFER,buffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,texture,0)
  gl.drawBuffers([gl.NONE])
  gl.readBuffer(gl.NONE)
  gl.activeTexture(gl.TEXTURE0)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)
    throw new Error('Surface depth buffer unavailable')
  let key, matrix
  return {bytes:size*size*4, update(area) {
    if (area.key===key) return matrix
    matrix=sunProjection(area)
    gl.bindFramebuffer(gl.FRAMEBUFFER,buffer)
    gl.viewport(0,0,size,size)
    gl.clear(gl.DEPTH_BUFFER_BIT)
    gl.useProgram(depth.handle)
    gl.uniformMatrix4fv(depth.uniforms.projectionView,false,matrix.elements)
    // The shear reverses front winding relative to the camera. Render
    // both sides, including the thin canopy and open equipment covers.
    gl.disable(gl.CULL_FACE)
    for (const object of casters.get(area.id)) draw(object,depth.uniforms)
    gl.enable(gl.CULL_FACE)
    key=area.key
    return matrix
  }}
}
