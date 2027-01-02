import{t as e}from"./casserole-D5P_7Tfs.js";import{dt as t}from"./index-B-p97MAE.js";import{B as n,D as r,H as i,I as a,M as o,P as s,S as c,T,U,W as d,Y as f,at as p,ct as m,lt as h,q as g,rt as _,x,z}from"./render-C5gFhGLW.js";import{t as b}from"./world-DOc6skV4.js";var v=6,S=.45,C=2.4,w=5.2,l={legs:[`legL`,`legR`],cap:[`cap`],boots:[`bootL`,`bootR`],surrender:[`flag`]},E=class{stage;buried=[];nobody=!0;lane=0;most=0;constructor(e){this.stage=e}clear(){this.buried=[],this.hide()}begin(e,t){this.lane=e,this.nobody=!0,this.buried=[{x:6.6,aside:t*.37%1*.4-.2,look:`cap`,late:.5}]}add(e,t){this.nobody&&(this.nobody=!1,this.buried=[]);let n=this.buried.length;n>=v||this.buried.push({x:p(t,5,9.1),aside:n*.618%1*.5-.25,look:e===`player`?n%3==2?`surrender`:`boots`:n%3==2?`cap`:`legs`,late:n*.43%1*.5})}hide(){for(let e=0;e<this.most;e++)this.stage.puppet(`buried`,e)?.place(0,-9,0,0).size(0);this.most=0}update(e,t){this.most=Math.max(this.most,this.buried.length),this.buried.forEach(({x:n,aside:r,look:i,late:a},o)=>{let s=this.stage.puppet(`buried`,o);if(!s)return;let c=e-S-a,U=m(p(c/.3))*(1-h(e,w,6.300000000000001)),d=s.place(n,t*.9-.06,(this.lane+.5)*T+r,-.55+r);d.size(c<0?0:1.12),d.y-=(1-U)*.55;let f=c>0?1-h(c,1.4,C):0,g=Math.exp(-(((c-C-.7)/.09)**2));for(let e of[`legL`,`legR`,`bootL`,`bootR`,`cap`,`flag`])s.j(e).hidden=!l[i].includes(e);for(let[e,t]of[[`L`,0],[`R`,Math.PI]]){let n=Math.sin(c*17+t)*.5*f+(e===`R`?g*.5:0);for(let t of[`leg`,`boot`])s.j(t+e).rz=n-.1,s.j(t+e).rx=(e===`L`?-1:1)*(.12+.1*f)}s.j(`cap`).rz=.24+Math.sin(c*9)*.2*f,s.j(`flag`).rz=-.1+Math.sin(c*7)*.42*(f*.8+.2)})}},D=t.fromX-.1,O=`
uniform float front, crest, depth, churn, middle;
out vec3 worldAt, worldNormal; out float high;
float lumps(vec2 p) { return sin(p.x * 5.3 + churn * 7.) * sin(p.y * 6.1 + 1.3) * .5 + sin(p.x * 9.7 - churn * 11. + p.y * 4.) * .3 + sin(p.y * 13.1 + p.x * 3.1 + churn * 5.) * .2; }
vec3 snow(vec2 at) {
  float behind = at.x - front, side = at.y / ${(T/2).toFixed(2)};
  float across = clamp(1.05 - pow(abs(side) * (.92 + .10 * lumps(vec2(at.x * .8, 1.))), 2.3), 0., 1.);
  behind -= .55 * side * side;
  float rise = smoothstep(-.02, .34, behind + .10 * lumps(vec2(at.y * 2., 3.)));
  float wave = crest * exp(-pow((behind - .55) / .72, 2.));
  float h = rise * across * (depth * (.78 + .34 * lumps(at)) + wave * (1.6 + .34 * lumps(at * 1.3 + 4.)));
  h *= smoothstep(13.9, 12.6, at.x);
  return vec3(at.x - wave * h * .34, h - .025, middle + at.y * (1. + .10 * wave));
}
void main() {
  vec2 at = position.xz;
  worldAt = snow(at);
  high = worldAt.y;
  const float E = .05;
  worldNormal = normalize(cross(snow(at + vec2(0., E)) - snow(at - vec2(0., E)), snow(at + vec2(E, 0.)) - snow(at - vec2(E, 0.))));
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,k=`
precision highp float;
${x}
${c}
in vec3 worldAt, worldNormal; in float high;
out vec4 result;
void main() {
  if (high < -.004) discard;
  Surface s;
  s.albedo = mix(vec3(.24, .40, .80), vec3(.60, .71, .92), smoothstep(0., .55, high));
  s.rough = .8; s.metal = 0.; s.coat = 0.; s.glow = s.lit = 0.; s.soft = .22; s.ao = .55 + .45 * smoothstep(-.02, .3, high);
  vec3 n = normalize(worldNormal);
  result = finished(shade(s, worldAt, n, keyShadow(worldAt, n)), worldAt);
}`;function A(e){let t={front:{value:14.2},crest:{value:0},depth:{value:0},churn:{value:0},middle:{value:0}},n=new d(9.8,T*1.16,110,18).rotateX(-Math.PI/2).translate(8.95,0,0),r=new U(n,new f({glslVersion:a,uniforms:{...e.light,...t},vertexShader:O,fragmentShader:k}));r.frustumCulled=!1,r.visible=!1,e.build(r);let i=new E(e),o=0,s=-1/0,c=0;return{begin(){s=-1/0,i.clear()},handle(e,t){e.type===`avalancheSoon`?(o=e.lane,s=t.time+e.seconds):e.type===`avalanche`?(o=e.lane,s=t.time,i.begin(o,s)):e.type===`defeated`&&e.how===`avalanche`?i.add(`sleeper`,e.x):e.type===`lost`&&e.how===`avalanche`&&i.add(`player`,e.col+.5)},update({dt:n,game:a}){let U=a?a.time-s:1/0;if(r.visible=U>-.8&&U<6.5,!a||!r.visible){i.hide();return}let d=Math.min(1,(U+.8)/.8),f=Math.max(0,U);t.middle.value=(o+.5)*T,t.front.value=14.2+(D-14.2)*d**1.35,t.crest.value=Math.exp(-f*3.4);let p=.46*(1-h(f,2.2,6.5));t.depth.value=p+.3*Math.exp(-f*5),t.churn.value=Math.min(U,.12)+.05*(1-Math.exp(-f*3)),c-=n,U<.25&&c<0&&(c=.03,e.effects.puff([t.front.value+.1,.5+Math.random()*.5,o+.2+Math.random()*.6],2,.7,[1.12,1.2,1.34],[-2.6,1.1,0]),e.effects.tremble(.12+.16*d)),i.update(f,p)}}}function j(e){let t=Array.from({length:6},()=>new _(2.6,.16)),n=Array.from({length:6},()=>new _(4,.4)),r=Array.from({length:5},()=>({age:1.5,x:0,y:0,z:0,tilt:0})),i=0,a=0,o=0,s=(n,r)=>{(a-=r)>0||(a=.16,n.snowbanks.forEach((r,i)=>{for(let a of n.zombies)a.lane!==r.lane||a.y>.3||a.pace===0||Math.abs(a.x-r.x)>.34||(e.effects.puff([a.x-.16,.34,a.z],1,.2,[1,1.06,1.18],[-.5,.7,0]),t[i].kick(.8))}))};return{begin(){for(let e of r)e.age=1.5},handle(e,a){if(e.type!==`fizzle`||e.against!==`snow`)return;let o=a.snowbanks.findIndex(t=>t.lane===Math.floor(e.z)&&Math.abs(t.x-e.x)<1);if(o<0)return;t[o].kick(3.2),n[o].kick(-1.5);let s=a.snowbanks[o];r[i++%5]={age:0,x:s.x-.17,y:.52,z:e.z*T+(i*.37%1-.5)*.4,tilt:(i*.61%1-.5)*1.6}},update({dt:i,game:a}){let c=a?.snowbanks??[];o=Math.max(o,Math.min(6,c.length));for(let r=0;r<o;r++){let a=c[r],o=e.puppet(`snowbank`,r);if(!o)continue;if(!a){o.place(0,-9,0,0).size(0);continue}let s=o.place(a.x,0,(a.lane+.5)*T,a.lane%2?.07:-.05),U=n[r].step(0,i);s.sy=1+U*.5+a.lane%3*.05,s.sx=1-U*.4,s.sz=1.02;let d=t[r].step(0,i);o.j(`flag`).rz=d*.35-.05,o.j(`flag`).rx=d*.16}r.forEach((t,n)=>{if(t.age>=1.5&&t.age<2.5&&(e.puppet(`toot`,n)?.place(0,-9,0,0).size(0),t.age=1/0),t.age>=1.5)return;t.age+=i;let r=p((t.age-1.5*.55)/.675),a=e.puppet(`toot`,n)?.place(t.x-r*.16,t.y-r*r*.46,t.z,-.35);a&&(a.rz=t.tilt+Math.sin(t.age*40)*.25*Math.exp(-t.age*7),a.size(1.15*(1-p((t.age-1.5+.15)/.15))))}),a&&s(a,i)}}}var M=[-1.31,2.12,-1.5];function N(e){let t=0;return{update({dt:n}){(t-=n)>0||(t=.24,e.effects.puff(M,1,.5,[.62,.64,.82],[.25,1.15,0]))}}}var P=[[14.6,1.62,1.6],[11.6,1.95,-2.3],[-6,-2,-3.4]],F=[.12,.75];function I(e){let t=Math.min(Math.floor(e),1),n=e-t,r=P[t],i=P[t+1];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n-F[t]*4*n*(1-n),r[2]+(i[2]-r[2])*n]}var L=e=>e<.2?e/.2:1+(e-.2)/.8;function R(e){return{update({time:t}){for(let n=0;n<4;n++){let r=n%2==0,i=(t/74+n*.27)%1,[a,o,s]=I(L(r?1-i:i)),c=e.puppet(`gondola`,n);if(!c)return;c.place(a,o,s+(r?.22:-.22),0).size(.92);let T=Math.sin(t*1.1+n*2.1);c.j(`car`).rz=T*.05,c.j(`car`).rx=Math.sin(t*.8+n)*.04;for(let[e,i]of[[`one`,0],[`two`,1.3]]){let a=c.j(e),o=Math.max(0,Math.sin(t*.7+i+n))**6;a.hidden=!r,a.rz=-T*.16,a.y=-.05*o}}}}}var y={geometry:()=>new r().setAttribute(`position`,new s([-1,-1,0,3,-1,0,-1,3,0],3)),vertexShader:`
/** Along the horizon and up from the valley, in units of the painting. */
out vec2 aloft;
const vec3 EDGE_WIDE = vec3(4.5, 0., -1.2), EDGE_TALL = vec3(14., 0., 3.);
/** From the valley to well up into the aurora. */
const float SHOWS = 3.15;
void main() {
  gl_Position = vec4(position.xy, .99999, 1.);
  vec3 back = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  float yaw = atan(back.x, back.z);
  float along = smoothstep(.7, 1.3, abs(yaw));
  vec4 edge = projectionMatrix * viewMatrix * vec4(mix(EDGE_WIDE, EDGE_TALL, along), 1.);
  vec2 tile = edge.w / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), onScreen = (position.xy - edge.xy / edge.w) * tile;
  float room = (1. - edge.y / edge.w) * tile.y;
  aloft = onScreen / clamp(room / SHOWS, .40, 1.7) + vec2(4.6 - yaw * 7.4, .15);
}`,fragmentShader:`
precision highp float;
${x}

float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wander(float x) { float i = floor(x), f = fract(x); return mix(hash1(i), hash1(i + 1.), f * f * (3. - 2. * f)); }
/** One curtain: a bright hem that waves, and rays that rise from it and turn from green to violet. */
vec3 curtain(vec2 p, float seed, float hem, float tall, float t) {
  float sway = sin(p.x * .55 + seed * 5. + t * .11) * .34 + sin(p.x * 1.35 - t * .16 + seed * 9.) * .13 + sin(p.x * 3.1 + t * .23) * .04;
  float up = (p.y - hem - sway) / tall;
  float fold = p.x + .22 * sin(p.x * 2.1 + t * .2 + seed);
  float rays = .35 + .65 * wander(fold * 7. + seed * 31. + t * .24) * (.55 + .45 * wander(fold * 23. - t * .5));
  float awake = smoothstep(.02, .62, wander(p.x * .32 + seed * 17. - t * .045));
  float body = smoothstep(-.07, .03, up) * exp(-max(up, 0.) * 2.6) * smoothstep(1.5, .5, up);
  vec3 tint = mix(vec3(.10, 1.0, .46), vec3(.12, .62, .82), smoothstep(.05, .5, up));
  tint = mix(tint, vec3(.62, .16, .95), smoothstep(.32, .95, up));
  return (tint * body * rays + vec3(.55, 1., .62) * .5 * exp(-abs(up) * 26.) * rays) * awake;
}
vec3 aurora(vec2 p, float t) {
  return curtain(p, .13, 1.55, 1.7, t) * 1.25 + curtain(p + vec2(3.1, 0.), .57, 1.9, 1.4, t * 1.15) * .95 + curtain(p + vec2(7.7, 0.), .81, 1.3, 1.1, t * .8) * .6;
}
/** What reaches the ground of it. */
vec3 auroraLight(float x, float t) {
  return vec3(.10, .62, .40) * (.35 + .8 * wander(x * .32 + 2.2 - t * .045)) + vec3(.26, .10, .42) * wander(x * .4 + 9. + t * .05);
}
uniform sampler2D painting;
uniform float time;
in vec2 aloft;
out vec4 result;
const float WIDE = 24., HIGH = 3., TOWN = .60;

vec3 night(vec2 p) {
  vec3 c = mix(vec3(.050, .135, .230), vec3(.012, .026, .092), smoothstep(.6, 2.3, p.y));
  vec2 cell = floor(p * 15.), at = fract(p * 15.) - .5;
  float chance = hash2(cell), size = hash2(cell + 7.);
  vec2 off = (vec2(hash2(cell + 3.), hash2(cell + 5.)) - .5) * .7;
  float star = smoothstep(.10 * size + .05, 0., length(at - off)) * step(.72, chance);
  return c + vec3(.8, .9, 1.) * star * (.35 + 1.1 * size * size) * (.75 + .25 * sin(time * (1. + 3. * size) + chance * 90.));
}

/** Little Slumbering, a long way down: windows, and one car that has been trying to get home all night. */
vec3 village(vec2 p) {
  float near = 0.;
  vec3 c = vec3(0.);
  for (int layer = 0; layer < 2; layer++) {
    float fine = layer == 0 ? 13. : 21.;
    vec2 q = p * vec2(1., 1.9), cell = floor(q * fine), at = fract(q * fine) - .5;
    float town = exp(-pow((p.x - 6.1) / .85, 2.)) + .8 * exp(-pow((p.x - 9.6) / .5, 2.)) + .75 * exp(-pow((p.x - 2.4) / .5, 2.)) + .7 * exp(-pow((p.x - 13.2) / .7, 2.)) + .7 * exp(-pow((p.x - 16.8) / .6, 2.));
    float there = step(1. - .55 * town * exp(-pow((p.y - TOWN) / .13, 2.)), hash2(cell + float(layer) * 40.));
    vec2 off = (vec2(hash2(cell + 1.), hash2(cell + 2.)) - .5) * .6;
    float warm = hash2(cell + 9.);
    c += mix(vec3(1., .50, .16), vec3(1., .80, .45), warm) * smoothstep(.30, .0, length(at - off)) * there * (.8 + .2 * sin(time * 2. * warm + warm * 50.));
    near = max(near, town * exp(-pow((p.y - TOWN) / .2, 2.)));
  }
  float ride = fract(time * .012), x = mix(3., 9.6, ride);
  vec2 car = p - vec2(x, TOWN - .17 + .03 * sin(x * 3.));
  c += vec3(1., .9, .7) * .9 * smoothstep(.035, 0., length(car * vec2(.7, 1.))) + vec3(1., .85, .6) * .25 * exp(-length((car - vec2(.09, 0.)) * vec2(8., 22.)));
  return c * 4.2 + vec3(1., .52, .2) * near * .085;
}

void main() {
  if (ink > .5) discard;
  vec2 p = aloft;
  vec3 light = auroraLight(p.x, time), haze = vec3(.030, .100, .175) + light * .055;
  vec3 c = night(p) + aurora(p, time);
  vec4 land = texture(painting, vec2(p.x / WIDE, clamp(1. - p.y / HIGH, .002, .998)));
  float far = land.b;
  vec3 snow = vec3(.38, .58, 1.) * pow(land.r, 2.1) * .44 + (light * .58 + vec3(.022, .052, .14)) * pow(land.g, 1.8);
  snow *= smoothstep(.25, 1.15, p.y) * .75 + .25;
  snow = mix(snow, haze, .05 + .32 * far * far);
  c = mix(c, snow, land.a);
  float low = smoothstep(.72, .08, p.y + .05 * sin(p.x * 2.3 + time * .05) + .03 * sin(p.x * 5.1 - time * .07));
  c = mix(c, haze * 1.15, low * .80);
  c += village(p);
  c = mix(c, haze * 1.3, smoothstep(.16, -.02, p.y) * .8);
  result = vec4(c, .86);
}`};function B(e){let t=new n;t.setAttribute(`position`,new s([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let r=new Float32Array(1944);for(let e=0;e<486;e++)r.set([e*.618034%1,e*.754878%1,e*.56984%1,(e<460?0:1)+.02+.96*(e*.38197%1)],e*4);t.setAttribute(`seed`,new z(r,4)),t.instanceCount=486;let i=new U(t,new f({glslVersion:a,uniforms:{time:e.light.time,ink:e.light.ink},vertexShader:`
in vec4 seed;
uniform float time;
out vec2 at; flat out float strength;
const vec3 LOW = vec3(-6., -1.6, -4.5), SIZE = vec3(24., 8., 14.);
void main() {
  at = position.xy;
  float near = step(1., seed.w), size = fract(seed.w);
  vec3 p = seed.xyz;
  p.y = fract(p.y - time * (.045 + .035 * size));
  p.x = fract(p.x + .012 * sin(time * .7 + seed.z * 40.) + time * .006);
  vec3 world = LOW + p * SIZE;
  world.z += .2 * sin(time * .9 + seed.x * 50.);
  vec3 back = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  world += back * near * 13.;
  strength = mix(.30 + .55 * size, .14 + .1 * size, near) * smoothstep(0., .08, p.y) * smoothstep(1., .92, p.y);
  vec4 q = viewMatrix * vec4(world, 1.);
  q.xy += position.xy * mix(.016 + .024 * size, .09 + .10 * size, near);
  gl_Position = projectionMatrix * q;
}`,fragmentShader:`
precision highp float;
in vec2 at; flat in float strength;
uniform float ink;
out vec4 result;
void main() {
  float a = smoothstep(1., .15, length(at)) * strength * (1. - ink);
  result = vec4(vec3(.78, .90, 1.12) * a, a * .8);
}`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}));return i.frustumCulled=!1,i.renderOrder=3.5,e.build(i),{update(){}}}var V=`
precision highp float;
${x}
uniform sampler2D trodden;
in vec3 worldAt; in vec2 at;
out vec4 result;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
void main() {
  if (ink > .5) discard;
  vec2 p = worldAt.xz, tile = vec2(p.x, p.y / ${T.toFixed(1)});
  float gone = texture(trodden, at).r;
  vec2 slope = vec2(texture(trodden, at + vec2(1. / 324., 0.)).r - texture(trodden, at - vec2(1. / 324., 0.)).r, texture(trodden, at + vec2(0., 1. / 210.)).r - texture(trodden, at - vec2(0., 1. / 210.)).r);
  float blown = soft(p * vec2(1.1, 2.3) + soft(p * 1.7) * 1.6), fine = soft(p * 9.);
  vec2 rim = min(tile, vec2(9., 5.) - tile);
  float border = smoothstep(.34, .0, min(rim.x + .12, rim.y) + .12 * blown);
  float lying = .05 + .17 * smoothstep(.45, .9, blown) + .05 * fine + .45 * border;
  vec2 seam = abs(fract(tile + .5) - .5);
  lying *= .45 + .55 * smoothstep(.0, .035, min(seam.x, seam.y));
  lying = lying * (1. - gone) + .34 * clamp(length(slope) * 1.3 - gone * .6, 0., .8);
  vec3 light = keyAt(worldAt) * keyDirection.y * (keyShadow(worldAt, vec3(0., 1., 0.)) + dot(slope, vec2(.5, .5))) + texture(wash, vec3(0., 1., 0.)).rgb * washAt(worldAt) * 1.5;
  vec2 cell = floor(p * 46.);
  float glint = step(.9965, hash(cell)) * pow(.5 + .5 * sin(hash(cell + 3.) * 60. + dot(eye.xy, vec2(3.)) + worldAt.x * 4.), 6.) * lying;
  vec3 c = vec3(.60, .74, .98) * light * .5 + vec3(1.2, 1.4, 1.7) * glint * 3.;
  lying = clamp(lying, 0., .85);
  float bare = .34 * gone * (1. - lying);
  result = vec4(finished(c, worldAt).rgb * lying + vec3(.012, .035, .10) * bare, lying + bare);
}`;function H(e){let n=new Uint8Array(68040),r=new o(n,324,210,g);r.minFilter=r.magFilter=i,r.unpackAlignment=1,r.needsUpdate=!0;let s=new d(9,5*T).rotateX(-Math.PI/2).translate(4.5,.002,5*T/2),c=new U(s,new f({glslVersion:a,transparent:!0,depthWrite:!1,uniforms:{...e.light,trodden:{value:r}},blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`out vec3 worldAt; out vec2 at; void main() { worldAt = position; at = vec2(position.x / 9., position.z / ${(5*T).toFixed(1)}); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:V}));c.frustumCulled=!1,c.renderOrder=.5,e.build(c,r);let p=new Map,m=.3,h=!1,_=(e,t,r,i,a)=>{let o=e*36,s=t*42,c=r*36,T=i*42;for(let e=Math.max(0,Math.floor(s-T));e<=Math.min(209,Math.ceil(s+T));e++)for(let t=Math.max(0,Math.floor(o-c));t<=Math.min(323,Math.ceil(o+c));t++){let r=((t-o)/c)**2+((e-s)/T)**2;if(r<1){let i=e*324+t;n[i]=Math.max(n[i],255*a*Math.min(1,(1-r)*2.2))}}h=!0},x=(e,t)=>{for(let n of[-.26,.26])_(e,t+n,.14,.05,1)},z=e=>{for(let t of e.zombies){if(t.y>.1||t.y<-.1)continue;let e=p.get(t.uid);if(e&&Math.abs(e.x-t.x)<(t.kind===`bedsled`?.08:.27))continue;let n=!e?.left;p.set(t.uid,{x:t.x,left:n}),t.kind===`bedsled`?x(t.x,t.z):_(t.x-.1,t.z+(n?-.105:.105),t.kind===`bignan`?.19:.125,t.kind===`bignan`?.1:.062,.95)}for(let t of e.rollers)_(t.x,t.z,.12,.24,1);for(let t of e.pianos)t.state===`rolling`&&x(t.x,t.lane+.5)};return{begin(){n.fill(0),p.clear(),h=!0},handle(e){if(e.type===`placed`)_(e.col+.5,e.lane+.54,.34,.27,.8);else if(e.type===`blast`)_(e.x,e.z,e.radius,e.radius,1);else if(e.type===`defeated`||e.type===`left`)p.delete(e.zombie);else if(e.type===`avalanche`)for(let r=0;r<42;r++)n.fill(0,(e.lane*42+r)*324+Math.floor(t.fromX*36),(e.lane*42+r+1)*324)},update({dt:e,game:t}){if(t&&z(t),(m-=e)<0){m=.3;for(let e=0;e<n.length;e++)n[e]>0&&(n[e]=Math.max(0,n[e]-3));h=!0}h&&=(r.needsUpdate=!0,!1)}}}var u=b({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y, turn = atan(d.z, d.x), back = smoothstep(-.35, .8, -d.z);
  vec3 c = mix(vec3(.09, .17, .38), vec3(.03, .05, .17), smoothstep(0., .7, up));
  float hem = up - .30 - .10 * sin(turn * 3. + 1.) - .04 * sin(turn * 8.);
  float rays = .55 + .45 * sin(turn * 37. + 3. * sin(turn * 11.));
  c += mix(vec3(.10, 1.05, .50), vec3(.55, .16, .95), smoothstep(.05, .42, hem)) * 1.5 * smoothstep(-.04, .03, hem) * exp(-max(hem, 0.) * 4.) * rays * (.35 + .65 * back);
  c = mix(vec3(.26, .36, .58), c, smoothstep(-.06, .04, up));
  c += vec3(1., .56, .22) * 6. * (box(d, normalize(vec3(-.75, .16, -1.)), vec2(.13, .08), .02) + box(d, normalize(vec3(-.4, .16, -1.)), vec2(.06, .07), .02) + box(d, normalize(vec3(-1., .2, .5)), vec2(.10, .10), .03));
  if (withKey) c += vec3(1., .93, .84) * 7.5 * box(d, normalize(vec3(-.42, .8, .62)), vec2(.42, .26), .07);
  else c += vec3(.8, .9, 1.) * .5 * box(d, normalize(vec3(-.3, .7, .7)), vec2(.9, .7), .5);
  return c;
}`,backdrop:y,key:{from:[-.46,.84,.6],colour:[3.1,2.85,2.6]},warmth:{keyNear:[1.15,1,.85],keyFar:[.52,.7,.98],washNear:[1.05,1,.98],washFar:[.78,1.12,1.3],turnsAt:[4.5,10]},mist:{colour:[.07,.15,.25],amount:.5,along:[9.8,16],height:[-.3,2.2],puffs:8},set:{light:.62,sky:1,bulbs:11,windows:3.6},field:{polish:1.25,line:[.1,.18,.36],light:1.15,water:[.05,.14,.24]},grade:{exposure:1.04,bloom:.06,saturation:1.1,vignette:[.3,.34,.52],shadows:[-.004,.002,.014],highlights:[1.02,1,.97]},ambience:function(t){let n=[...[H,j,A,B,R,N].map(e=>e(t)),e(t,{x:-2.75,y:1,z:-.95})];return{begin(e){for(let t of n)t.begin?.(e)},handle(e,t){for(let r of n)r.handle?.(e,t)},update(e){for(let t of n)t.update(e)}}},props:[`snowbank`,`buried`,`gondola`,`toot`],queue:{wide:{yaw:-24,pitch:[14,17],over:3},tall:{yaw:-80,pitch:[18,24],over:3}}});export{u as default};