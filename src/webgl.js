import { surfaceShadows, castShader } from './shadows.js'
import { controlStaff, suiteById } from './campus.js'
import { finishShader } from './finishes.js'
import { indoorShader } from './lighting.js'
// WebGL 2 consumes the same Three.js meshes and transforms as the software renderer.
// No scene pixels are read back. Optics and scenery have separate depth buffers.
import { inView } from './display.js'
import { Matrix4, DynamicDrawUsage } from 'three'
import { beamFrame, floor, laserIntersection, rad, SAD } from './geometry.js'

const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 model, projectionView;
out vec3 world;
out vec3 surfaceNormal;
out vec3 objectPoint;
out float shade;
void main() {
  vec4 p = model * vec4(position, 1.);
  gl_Position = projectionView * p;
  world = p.xyz;
  objectPoint=position;
  mat3 axes=mat3(model);
  // Correct nonuniform scales on the animated scene's orthogonal axes.
  vec3 lengths=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
  vec3 n=normalize(axes*(normal/max(lengths,vec3(.000001))));
  surfaceNormal=n;
  float key = max(0., dot(n, vec3(-.45,.81,.37)));
  float rim = max(0., dot(n, vec3(.7,.44,-.55)));
  float spec = max(0., dot(n, vec3(-.65,.62,.44)));
  shade = .70 + .115*n.y + .35*key + .27*rim + .26*pow(spec,20.);
}`

const fragment = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec3 world;
in float shade;
uniform vec4 material;
uniform vec3 laser;
uniform bool lasersOn, lightOn, surfaceDetail;
uniform mat4 inverseBeam;
uniform vec4 jaws;
uniform vec2 tips[60];
uniform sampler2D entry;
uniform vec2 viewport, yaw;
uniform float focal, sad, floorY, roomLight;
out vec4 pixel;

${indoorShader}
${castShader}
${finishShader}
bool illuminated(vec2 uv, float depth) {
  if (uv.x < jaws.x || uv.x > jaws.y || uv.y < jaws.z || uv.y > jaws.w) return false;
  float v = uv.y;
  int i = clamp(int(floor(v < -10. ? v+20. : v < 10. ? 30.+2.*v : v+40.)), 0, 59);
  if (uv.x < tips[i].x || uv.x > tips[i].y || tips[i].x >= tips[i].y) return false;
  // Same projection and near/far planes as the source pass, with a 0.23 cm bias.
  float z = (2400./2399.) * (1. - 1./(depth - .23));
  return z <= texture(entry, vec2(.5) + uv/42.).r;
}

void main() {
  float d = 1./gl_FragCoord.w;
  float unit = d/focal;
  float tag = material.w;
  vec2 screen = (gl_FragCoord.xy - viewport*.5)/focal;
  float light = roomLight * shade * (1. - min(.13,.065*dot(screen,screen)));
  vec2 xz = world.xz;
  if (world.y < floorY + 2.) {
    vec2 local = mat2(yaw.x,yaw.y,-yaw.y,yaw.x)*xz - vec2(0.,114.);
    vec2 base = xz + vec2(0.,119.);
    float b = dot(base*base,vec2(.00006,.0001));
    float c = dot(local,local)*.00026;
    light *= 1. - .54/(1.+b*b) - .56/(1.+c*c) - .14/(1.+dot(local*local,vec2(1.,.1))*.00032);
    light *= 1. - .10*min(1.,dot(xz,xz)/120000.);
    if (tag == 1.) {
      light *= interiorLight(xz);
      vec2 grid = abs(xz - round(xz/60.)*60.);
      light *= 1. - .095*max(0.,1.-min(grid.x,grid.y)/(.25+.9*unit));
    }
  }
  if (tag == 6. || tag == 14.) light = roomLight;
  else if (world.y > 148. && world.y < 212.) light += .21*roomLight*smoothstep(148.,185.,world.y);
  vec3 rgb = material.rgb * (tag == 2. ? 1. : light);
  if (surfaceDetail && (tag<=1. || tag>=7.)) {
    rgb=finish(rgb,tag,unit);
    if (tag!=14.) {
      float visibility=exposureAt(world,normalize(surfaceNormal));
      rgb*=mix(vec3(.65,.70,.77),vec3(1.),visibility);
    }
  }
  // Roll off bright diffuse surfaces before optical and laser overlays.
  if (surfaceDetail && tag!=2. && tag!=6.) {
    vec3 high=max(vec3(0.),rgb-205.);
    rgb=rgb-high+high/(1.+high*.019);
  }
  if (tag == 3. || tag == 4.) rgb += vec3(74.,36.,42.)*(tag == 3. ? .56 : .65);
  if (lightOn) {
    vec3 b = (inverseBeam * vec4(world,1.)).xyz;
    float depth = sad - b.y;
    if (depth > 54. && depth < 220.) {
      vec2 uv = vec2(b.x,-b.z)*sad/depth;
      if (illuminated(uv,depth)) {
        float crosshair = min(abs(uv.x),abs(uv.y)) < max(.05,.48*unit) ? .52 : 1.;
        rgb = (rgb*vec3(.35,.32,.23)+vec3(210.,128.,10.))*crosshair;
      }
    }
  }
  if (!lasersOn) {pixel=vec4(rgb/255.,1.); return;}
  vec3 face = abs(cross(dFdx(world),dFdy(world)));
  if (world.x <= 405. && world.y > floorY + 2. && tag != 2.) {
    vec3 gap = abs(world - laser);
    if (face.x > 100.*(face.y+face.z)) gap.x = 1000.;
    if (face.y > 100.*(face.x+face.z)) gap.y = 1000.;
    if (face.z > 100.*(face.x+face.y)) gap.z = 1000.;
    float r = min(gap.x,min(gap.y,gap.z))/max(.055,unit);
    if (r < 5.) {
      float a = clamp(1.22-r,0.,1.);
      float glow = .55/(1.+2.*r*r);
      rgb = rgb*(1.-a*vec3(.86,0.,.45)) + vec3(12.*a,200.*(a+glow),88.*(a+glow));
    }
  }
  pixel = vec4(rgb/255.,1.);
}`

const strokeVertex = `#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`
const strokeFragment = `#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`

function program(gl, vs, fs) {
  const handle = gl.createProgram()
  for (const [type, code] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(handle, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(handle)
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    const info = gl.getAttachedShaders(handle).map(shader => gl.getShaderInfoLog(shader))
    throw new Error(gl.getProgramInfoLog(handle) + info.join('\n'))
  }
  const uniforms = {}
  for (let i = 0; i < gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(handle, i)
    uniforms[name.split('[')[0]] = gl.getUniformLocation(handle, name)
  }
  return { handle, uniforms }
}

function attribute(gl, slot, width, stride = 0, offset = 0) {
  gl.enableVertexAttribArray(slot)
  gl.vertexAttribPointer(slot, width, gl.FLOAT, false, stride, offset)
}

function upload(gl, geometry) {
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const { position, normal } = geometry.attributes
  const dynamic = []
  for (const [slot, data] of [position, normal].entries()) {
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data.array, data.usage)
    if (data.usage === DynamicDrawUsage) dynamic.push({ data, buffer, version: data.version })
    attribute(gl, slot, 3)
  }
  const index = geometry.index
  if (!index) return { vao, dynamic, count: position.count }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index.array, gl.STATIC_DRAW)
  return { vao, dynamic, count: index.count, type: index.array instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT }
}

// Batch depth-tested beam and laser guides as screen-space quads. Their endpoints
// already share the camera projection used by the 2D labels.
function strokes(gl, stats) {
  const { handle } = program(gl, strokeVertex, strokeFragment)
  const vao = gl.createVertexArray(), buffer = gl.createBuffer()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  attribute(gl, 0, 3, 32)
  attribute(gl, 1, 4, 32, 12)
  attribute(gl, 2, 1, 32, 28)
  const data = []
  function line(x, y, z, u, v, d, color, width, dashed) {
    const length = Math.hypot(u - x, v - y)
    if (!length) return
    const half = Math.max(1, width) / 2
    const dx = (v - y) * half / length, dy = (x - u) * half / length
    const rgba = (color.length === 7 ? color + 'ff' : color).slice(1).match(/../g).map(n => parseInt(n, 16) / 255)
    for (const i of [1, -1, 2, 2, -1, -2]) {
      const end = Math.abs(i) === 2
      const a = (end ? u : x) + Math.sign(i) * dx
      const b = (end ? v : y) + Math.sign(i) * dy
      const depth = 2400 / 2399 * (1 - 1.002 / (end ? d : z))
      data.push(2 * a / gl.canvas.width - 1, 1 - 2 * b / gl.canvas.height,
        2 * depth - 1, ...rgba, dashed && end ? length : 0)
    }
  }
  function flush() {
    if (!data.length) return
    gl.useProgram(handle)
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW)
    gl.disable(gl.CULL_FACE)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    gl.depthMask(false)
    stats.calls++
    stats.triangles += data.length / 24
    gl.drawArrays(gl.TRIANGLES, 0, data.length / 8)
    gl.depthMask(true)
    gl.disable(gl.BLEND)
    gl.enable(gl.CULL_FACE)
    data.length = 0
  }
  return { line, flush }
}

export function webglRenderer(gl, scene, tags, stats) {
  const main = program(gl, vertex, fragment)
  const depth = program(gl, vertex, '#version 300 es\nvoid main() {}')
  const guides = strokes(gl, stats)
  const timer = gl.getExtension('EXT_disjoint_timer_query_webgl2')
  let pending = null, sampling = false
  function begin() {
    if (!timer || !stats.enabled) return
    if (pending) {
      const invalid = gl.getParameter(timer.GPU_DISJOINT_EXT)
      if (!invalid && !gl.getQueryParameter(pending, gl.QUERY_RESULT_AVAILABLE)) return
      stats.gpu = invalid ? null : gl.getQueryParameter(pending, gl.QUERY_RESULT) / 1e6
      gl.deleteQuery(pending)
    }
    pending = gl.createQuery()
    gl.beginQuery(timer.TIME_ELAPSED_EXT, pending)
    sampling = true
  }
  let bytes = 0
  const meshes = new Map()
  const projection = new Matrix4()
  const tips = new Float32Array(120)
  const resolution = 768
  const mask = gl.createFramebuffer()
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, resolution, resolution)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.bindFramebuffer(gl.FRAMEBUFFER, mask)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, texture, 0)
  gl.drawBuffers([gl.NONE])
  gl.readBuffer(gl.NONE)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
    throw new Error('Optical depth buffer unavailable')
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.CULL_FACE)
  gl.clearColor(38 / 255, 51 / 255, 69 / 255, 1)

  // Let furniture and equipment occlude the large, reflective floor
  // planes. Keep all other drawing and optical depth order stable.
  const floors=[]
  function draw(root, uniforms, frustum) {
    root.traverseVisible(o => {
      if (!o.isMesh || (frustum && !inView(o,frustum))) return
      if (uniforms.material && o.userData.tag==='floor') floors.push(o)
      else submit(o,uniforms)
    })
    for (const floor of floors) submit(floor,uniforms)
    floors.length=0
  }
  function submit(o,uniforms) {
    const { geometry, userData } = o
    if (!meshes.has(geometry)) {
      meshes.set(geometry, upload(gl, geometry))
      bytes += geometry.attributes.position.array.byteLength + geometry.attributes.normal.array.byteLength
        + (geometry.index?.array.byteLength ?? 0)
    }
    const mesh = meshes.get(geometry)
    for (const attr of mesh.dynamic) {
      if (attr.version === attr.data.version) continue
      gl.bindBuffer(gl.ARRAY_BUFFER, attr.buffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, attr.data.array)
      attr.version = attr.data.version
    }
    stats.calls++
    stats.triangles += mesh.count / 3
    if (uniforms.material) stats.visible++
    gl.bindVertexArray(mesh.vao)
    gl.uniformMatrix4fv(uniforms.model, false, o.matrixWorld.elements)
    if (uniforms.material) {
      const color = userData.c
      gl.uniform4f(uniforms.material, color >> 16, (color >> 8) & 255, color & 255, tags[userData.tag] || 0)
    }
    if (mesh.type) gl.drawElements(gl.TRIANGLES, mesh.count, mesh.type, 0)
    else gl.drawArrays(gl.TRIANGLES, 0, mesh.count)
  }

  const shadows=surfaceShadows(gl,scene.root,depth,draw)
  let lastMask
  function render(s, camera, focal, maskKey, sourceView, frustum, area) {
    begin()
    const { width, height } = gl.canvas
    if (s.light && lastMask !== maskKey) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, mask)
      gl.viewport(0, 0, resolution, resolution)
      gl.clear(gl.DEPTH_BUFFER_BIT)
      gl.useProgram(depth.handle)
      projection.makePerspective(-.21, .21, .21, -.21, 1, 2400).multiply(sourceView)
      gl.uniformMatrix4fv(depth.uniforms.projectionView, false, projection.elements)
      draw(scene.setup, depth.uniforms)
      lastMask = maskKey
    }
    const sun=area && shadows.update(area)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, width, height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.useProgram(main.handle)
    const u = main.uniforms
    gl.uniform1i(u.surfaceDepth,1)
    if (sun) gl.uniformMatrix4fv(u.sunProjection,false,sun.elements)
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    gl.uniformMatrix4fv(u.projectionView, false, projection.elements)
    gl.uniformMatrix4fv(u.inverseBeam, false, beamFrame(s).invert().elements)
    gl.uniform2f(u.viewport, width, height)
    gl.uniform2f(u.yaw, Math.cos(s.rot * rad), Math.sin(s.rot * rad))
    gl.uniform1f(u.focal, focal)
    gl.uniform1f(u.sad, SAD)
    gl.uniform1f(u.floorY, floor)
    gl.uniform1f(u.daylight,stats.shiftMinutes>=930?1:0)
    gl.uniform1f(u.roomLight, stats.lighting)
    gl.uniform3f(u.viewer,camera.position.x,camera.position.y,camera.position.z)
    const mira=controlStaff(stats.control)
    gl.uniform2f(u.therapist,mira.x,mira.z)
    const visitor=stats.visitor
    gl.uniform3f(u.visitor,visitor?.x??0,visitor?.z??0,visitor?suiteById[visitor.home].index:-1)
    if (stats.steps) gl.uniform4fv(u.staffSteps,stats.steps)
    gl.uniform3fv(u.laser, laserIntersection(s).toArray())
    gl.uniform1i(u.surfaceDetail,stats.detail!==false)
    gl.uniform1i(u.lasersOn, s.laser)
    gl.uniform1i(u.lightOn, s.light)
    gl.uniform4f(u.jaws, s.x1, s.x2, s.y1, s.y2)
    s.leaves.forEach((pair, i) => tips.set(pair, i * 2))
    gl.uniform2fv(u.tips, tips)
    draw(scene.root, u, frustum)
  }
  function flush() {
    guides.flush()
    stats.bytes = bytes + shadows.bytes + resolution * resolution * 4
    if (sampling) gl.endQuery(timer.TIME_ELAPSED_EXT)
    sampling = false
  }
  return { render, line: guides.line, flush }
}
