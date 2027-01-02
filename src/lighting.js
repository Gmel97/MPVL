// Soft pools of light under ceiling panels and contact shading for fixed
// furniture. Baked footprints cost no shadow map or extra scene pass.
import { controlStaff, staffX, staffZ, annexStart, entrance, roomSpan, suites, suiteAt, localAt, island } from './campus.js'

function footprint(x,z,w,d) {
  const a = x*x/(w*w)+z*z/(d*d)
  return 1/(1+a*a)
}

export function interiorLight(x,z,positions,visit,control) {
  const dx = x-Math.round(x/180)*180
  const dz = z-Math.round(z/195)*195
  let light = .94+.115*footprint(dx,dz,74,85)
  if (z>=annexStart && x<entrance) return light
  if (z>=annexStart) {
    const mira=controlStaff(control)
    return light-.34*footprint(x-1155,z-55,80,135)
    -.38*footprint(x-1510,z+420,78,164)-.29*footprint(x-mira.x,z-mira.z,40,34)
  }
  if (visit) light-=.36*footprint(x-visit.x,z-visit.z,39,39)
  const room = suiteAt(x,z)
  if (!room) return light+.19*footprint(x-1945,z+941,435,138)-.44*footprint(x-island.x,z-island.z,175,175)
    -.32*footprint(x-1945,z+802,320,55)-.32*footprint(x-991,z+1276,200,55)
  const {u,v} = localAt(room,x,z)
  const sim = room.id==='simulation'
  const t = positions?.[room.index] ?? 0
  return light-(visit?.home===room.id ? 0 : .36*footprint(u-staffX(t),v-staffZ(t),41,36))-.29*footprint(u-607,v-218,39,36)
    -.36*footprint(u-225,v+258,106,56)
    -(sim ? .39*footprint(u-443,v,132,99) : .35*footprint(u-578,v,94,160))
}

export const indoorShader = `
uniform vec4 staffSteps;
uniform vec2 therapist;
uniform vec3 visitor;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float roomLightAt(float light, vec2 q, float t, bool sim) {
  float skirting=min(680.-q.x,290.-abs(q.y));
  float edge=1./(1.+skirting*skirting*.0026);
  return light-.25*edge-.20*pool(q-vec2(510.,-45.),vec2(48.,43.))*(sim?0.:1.)-(t<0.?0.:.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.)))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.y >= ${annexStart}. && p.x < ${entrance}.) return light;
  if (p.y >= ${annexStart}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-therapist,vec2(40.,34.));
  if (visitor.z>=0.) light-=.36*pool(p-visitor.xy,vec2(39.));
  vec2 q;
  ${suites.map(({x,z,dx,dz,index,id})=>`
  q = mat2(${dx}.,${-dz}.,${dz}.,${dx}.)*(p-vec2(${x}.,${z}.));
  if (q.x>=0. && q.x<=680. && abs(q.y)<=${roomSpan/2}.)
    return roomLightAt(light,q,visitor.z==${index}.?-1.:staffSteps[${index}],${id==='simulation'});`).join('')}
  light-=.17*pool(p-vec2(1882.,-1380.),vec2(215.,206.));
  return light+.19*pool(p-vec2(1945.,-941.),vec2(435.,138.))-.44*pool(p-vec2(${island.x}.,${island.z}.),vec2(175.))
    -.32*pool(p-vec2(1945.,-802.),vec2(320.,55.))-.32*pool(p-vec2(991.,-1276.),vec2(200.,55.));
}`
