// Look up finishes once during construction. Dimming a room changes its
// diffuse color, never its material. Explicit optical and light tags win.
const finishes=new Map()
for (const [name,palette] of Object.entries({
  timber:[0xe2b98b,0xe0b98a,0xdfb687,0xc5936b,0xd3a579],
  alloy:[0x9baebb,0x647582,0x799198,0x839bad,0xb2c5cd,0x8b9ca4],
  enamel:[0xe5ecf2,0xb8c7d1,0x168e9b,0x283847,0x364958,0x546979],
  plaster:[0xc2d2da,0xe6efef,0xe2ebe8,0x7d9dad,0x99baba,0x9dbdbf],
  upholstery:[0x50a698,0x22867f],
})) for (const c of palette) finishes.set(c,name)

export const finishFor=color=>finishes.get(color)
export const surfaceTags={floor:1,lit:2,water:3,glass:4,target:5,fixture:6,
  timber:7,alloy:8,enamel:9,plaster:10,upholstery:11,foliage:12,skin:13,daylight:14}

// Single color pass. Analytic reflections represent broad ceiling lights
// and window bands. All coordinates and filter widths are in centimeters.
export const finishShader=`
uniform vec3 viewer;
in vec3 surfaceNormal;
in vec3 objectPoint;

float square(float x) {return x*x;}
float softBand(float x,float width) {
  float d=square(x/width);
  return 1./(1.+d*d);
}

uniform float daylight;
float grainAt(vec2 p) {
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float skyNoise(vec2 p) {
  vec2 a=floor(p), t=smoothstep(vec2(0.),vec2(1.),fract(p));
  return mix(mix(grainAt(a),grainAt(a+vec2(1.,0.)),t.x),
             mix(grainAt(a+vec2(0.,1.)),grainAt(a+1.),t.x),t.y);
}

// A continuous outdoor panorama behind the window frames. Evaluate only
// on glazing. Use a far sight line so neighboring panes join as you walk.
vec3 outdoors(vec3 eyeRay) {
  float dusk=max(0.,daylight);
  float y=eyeRay.y;
  float azimuth=atan(eyeRay.z,eyeRay.x);
  vec2 uv=eyeRay.xz/(.35+max(0.,y));
  float cloud=.6*skyNoise(uv*3.)+.28*skyNoise(uv*9.)+.12*skyNoise(uv*21.);
  vec3 horizon=mix(vec3(255.,238.,214.),vec3(255.,190.,145.),dusk);
  vec3 sky=mix(horizon,mix(vec3(87.,167.,217.),vec3(113.,130.,186.),dusk),
      smoothstep(-.04,.64,y));
  vec3 sun=normalize(vec3(-.52,.69,.55));
  sky=mix(sky,mix(vec3(243.,249.,250.),horizon,dusk),smoothstep(.49,.73,cloud));
  sky+=vec3(85.,68.,43.)*pow(max(0.,dot(eyeRay,sun)),14.);
  if (y<.23) {
    float along=azimuth*6.;
    float ridge=.03+.125*skyNoise(vec2(along*2.,1.))+.045*skyNoise(vec2(along*7.,2.));
    sky=mix(sky,mix(vec3(153.,184.,200.),vec3(171.,150.,160.),dusk),
        1.-smoothstep(ridge-.005,ridge+.006,y));
    float hill=.083*skyNoise(vec2(along*4.,5.));
    sky=mix(sky,vec3(113.,156.,174.),1.-smoothstep(hill-.004,hill+.005,y));
    for (int i=0;i<2;i++) {
      float layer=float(i);
      float block=along*(4.-layer*1.3);
      float id=grainAt(vec2(floor(block),layer+14.));
      float top=.145*id-.075-.052*layer;
      float pane=fract(block);
      if (y<top && pane<.9) {
        vec3 facade=mix(vec3(145.,172.,186.),vec3(90.,126.,143.),layer);
        facade+=vec3(35.,30.,23.)*step(.69,pane);
        facade+=14.*id+13.*step(.55,fract((top-y)*100.))*step(.4,fract(pane*7.));
        sky=mix(sky,facade,smoothstep(0.,.004,top-y));
      }
    }
  }
  return sky*vec3(.98,1.,1.02);
}

float skylight(vec3 p) {
  vec2 drift=vec2(-.48,.36)*(306.-p.y);
  vec2 at=p.xz-vec2(1945.,-1325.)+drift;
  float edge=1.-smoothstep(483.,553.,max(abs(at.x),abs(at.y)));
  vec2 rib=abs(at-136.*round(at/136.));
  float beam=smoothstep(3.,24.,rib.x)*smoothstep(1.,16.,rib.y);
  return edge*(.13+.87*beam);
}

vec3 floorFinish(vec3 base,vec3 p,vec3 ray) {
  float height=max(35.,viewer.y-floorY);
  // Intersect a mirrored sight line with the ceiling light layout.
  vec2 ceiling=p.xz+(p.xz-viewer.xz)*(332./height);
  vec2 pitch=p.x<405.?vec2(108.,214.):vec2(180.,195.);
  vec2 offset=p.x<405.?vec2(45.,-10.):vec2(0.);
  vec2 tile=(ceiling-offset)/pitch;
  vec2 lightBox=abs(tile-round(tile));
  float gloss=softBand(lightBox.x,.22)*softBand(lightBox.y,.26);
  float sheen=square(1.-abs(ray.y));
  float day=0.;
  if (p.z< -745. && p.z> -1905. && p.x>1365. && p.x<2525.) {
    // Diffuse diagonal sunlight between the south window mullions.
    float along=(p.x-1945.+(p.z+760.)*.34)/145.;
    day=softBand(p.z+989.,213.)*softBand(along,3.4)
        *smoothstep(.025,.14,.5-abs(along-round(along)));
    float window=skylight(p);
    base*=vec3(.84,.87,.92);
    base+=window*roomLight*mix(vec3(66.,53.,29.),vec3(80.,46.,22.),max(0.,daylight));
    gloss=softBand(ceiling.x-1945.,504.)*softBand(ceiling.y+1325.,515.);
  }
  if (p.x<405. && p.x> -465. && p.z> -385. && p.z<580.) {
    vec2 wall=min(p.xz+vec2(465.,385.),vec2(405.,580.)-p.xz);
    float border=min(wall.x,wall.y);
    base*=1.-.28/(1.+square(border*.055));
    // Fade panel reflections toward the perimeter of the real grid.
    gloss*=softBand(ceiling.x,430.)*softBand(ceiling.y-97.,462.);
  }
  return base*(.89+.06*sheen)+roomLight*(
    vec3(13.,16.,19.)*gloss*(.32+.68*sheen)+vec3(30.,22.,10.)*day);
}

vec3 finish(vec3 rgb,float tag,float unit) {
  if (tag==1.) return floorFinish(rgb,world,normalize(viewer-world));
  float above=max(0.,world.y-floorY);
  vec3 n=normalize(surfaceNormal);
  // Darken wall feet and the seams around the plinths. A diffuse cool
  // fill and a warmer top edge separate upright surfaces from the floor.
  float foot=1./(1.+square(above*.066));
  float face=1.-abs(n.y);
  float lift=smoothstep(-90.,168.,world.y);
  rgb*=1.-.22*foot-.11*face*(1.-lift);
  vec3 ray=normalize(viewer-world);
  if (tag==14.) return outdoors(-ray);
  if (tag==13.) {
    // Soften overhead contrast and add a warm reflected fill on skin.
    float wrap=.5+.5*dot(n,normalize(vec3(-.44,.81,.36)));
    float side=1.-abs(dot(ray,n));
    vec3 warm=material.rgb*roomLight*(.72+.32*wrap);
    return mix(warm,rgb,.38)+vec3(16.,8.,5.)*side;
  }
  if (world.z< -745. && world.z> -1905. && world.x>1365. && world.x<2525. && world.y<190.) {
    rgb*=vec3(.88,.91,.96)+vec3(.51,.39,.20)*skylight(world)*max(.14,n.y);
  }
  if (tag==12.) {
    float sky=smoothstep(60.,230.,world.y);
    return rgb*(.86+.36*sky)+vec3(6.,13.,4.)*(1.-abs(dot(ray,n)));
  }
  if (tag==10.) {
    float x=abs(n.x)>abs(n.z)?world.z:world.x;
    float near=abs(x-180.*round(x/180.));
    float wash=softBand(near,72.)*softBand(world.y-119.,84.);
    rgb*=vec3(.90,.93,.96)+vec3(.23,.18,.12)*wash;
  } else if (tag==7. || tag==11.) {
    // Grain stays on the sliding panel. Fade detail before it falls
    // below pixel resolution, including at grazing angles.
    float width=unit/max(.08,abs(dot(ray,n)));
    float along=objectPoint.y+objectPoint.z*.18;
    float across=objectPoint.x+objectPoint.z*.93;
    if (tag==7.) {
      float grain=across+.61*sin(.051*along+.27*across)+.12*sin(.42*across);
      float rings=sin(grain*1.6+.7*sin(grain*.55));
      float fibres=sin(grain*6.7+2.*rings);
      rgb*=.96+.051*rings*(1.-smoothstep(.6,2.2,width))
              +.036*fibres*(1.-smoothstep(.11,.42,width));
    } else {
      rgb*=.92+.05*sin(across*9.)*sin((along+objectPoint.z)*8.)*
        (1.-smoothstep(.12,.36,width));
    }
  } else if (tag==8. || tag==9.) {
    vec3 r=reflect(-ray,n);
    float rim=square(1.-abs(dot(ray,n)));
    float band=softBand(r.y-.68,.19)*softBand(abs(r.x)-.45,.34);
    float edge=softBand(r.y-.14,.09)*softBand(abs(r.z)-.72,.25);
    float strength=tag==8.?1.:.55;
    rgb=rgb*(.92+.07*r.y)+strength*roomLight*
      (vec3(31.,39.,47.)*rim+vec3(57.,56.,50.)*band+vec3(21.,29.,35.)*edge);
  }
  return rgb;
}
`
