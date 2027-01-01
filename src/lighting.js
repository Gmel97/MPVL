// Soft pools of light under ceiling panels and contact shading for fixed
// furniture. Baked footprints cost no shadow map or extra scene pass.
import { staffX, staffZ, annexStart, entrance, roomSpan, suiteById } from './campus.js'

function footprint(x,z,w,d) {
  const a = x*x/(w*w)+z*z/(d*d)
  return 1/(1+a*a)
}

export function interiorLight(x,z,positions) {
  const dx = x-Math.round(x/180)*180
  const dz = z-Math.round(z/195)*195
  let light = .94+.115*footprint(dx,dz,74,85)
  if (x<entrance) return light
  if (z>=annexStart) return light-.34*footprint(x-1155,z-55,80,135)
    -.38*footprint(x-1510,z+420,78,164)-.29*footprint(x-1104,z-139,40,34)
  const u = x-entrance, v = z-annexStart-(Math.floor((z-annexStart)/roomSpan)+.5)*roomSpan
  const sim = Math.abs(z-suiteById.simulation.z)<roomSpan/2
  const t = positions?.[Math.floor((annexStart-z)/roomSpan)] ?? 0
  return light-.36*footprint(u-staffX(t),v-staffZ(t),41,36)-.29*footprint(u-607,v-218,39,36)
    -.36*footprint(u-225,v+258,106,56)
    -(sim ? .39*footprint(u-443,v,132,99) : .35*footprint(u-578,v,94,160))
}

export const indoorShader = `
uniform vec4 staffSteps;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.x < ${entrance}.) return light;
  if (p.y >= ${annexStart}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-vec2(1104.,139.),vec2(40.,34.));
  vec2 q = vec2(p.x-${entrance}.,mod(p.y-(${annexStart}.),${roomSpan}.)-${roomSpan/2}.);
  bool sim = abs(p.y-(${suiteById.simulation.z}.))<${roomSpan/2}.;
  float t = staffSteps[clamp(int(floor((${annexStart}.-p.y)/${roomSpan}.)),0,3)];
  return light-.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}`
