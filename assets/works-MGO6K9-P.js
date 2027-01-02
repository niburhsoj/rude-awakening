import{t as ee}from"./casserole-D5P_7Tfs.js";import{D,G as le,H as ue,I as i,J as a,L as o,M as s,N as c,P as l,T as u,U as d,W as f,Y as p,at as m,ct as h,dt as g,et as _,h as v,it as y,lt as b,ot as x,rt as S,st as C,tt as w,x as e}from"./render-C5gFhGLW.js";import{n as t}from"./hung-B4a7diZW.js";import{Ct as te,Et as ne,Tt as re,gt as E,i as ie,r as ae,xt as T,yt as O}from"./index-B-p97MAE.js";import{i as oe,n as se,o as ce,r as k,t as A}from"./sun-parts-CVmurNpJ.js";import{t as n}from"./world-DOc6skV4.js";var r=t({wide:[4.5,0,-.8],tall:[9.95,0,3],queue:[13.9,0,3]},{wide:[3.3,1.3,1.45],tall:[0,1.85,1.5],queue:[0,1.55,1.7]}),j=[11.75,3.05,2.95],de={wide:[12.2,4.55,-5.6],tall:[16,7,2.7]};function et(e,t){let n=de[t?`tall`:`wide`],r=t=>(n[t]-j[t])*e;return[r(0),r(1),r(2)]}var M={x:[-7.5,10.3],z:[-1.35,7.35],water:-.62},tt=`
precision highp float;
${e}
uniform float time;
in vec3 worldAt;
out vec4 result;
const vec4 RAFT = vec4(${[...M.x,...M.z].map(e=>e.toFixed(2)).join(`, `)});
void main() {
  if (ink > .5) discard;
  vec2 off = max(max(RAFT.xz - worldAt.xz, worldAt.xz - RAFT.yw), 0.);
  float d = length(off), restless = textureLod(caustics, worldAt.xz * .11 + time * .008, 1.).r, near = smoothstep(${3 .toFixed(1)}, .4, d);
  /* Its shadow lies on the water, away from him, and the water laps at it. */
  float dark = .62 * exp(-d * 1.25) * smoothstep(-.1, .3, d + .3);
  float laps = d + .10 * sin(time * 1.1 + worldAt.x * .7) + (restless - .5) * .9;
  float ring = .42 * smoothstep(.16, .0, abs(laps - .16)) + .16 * smoothstep(.14, .0, abs(laps - .85)) + .08 * smoothstep(.12, .0, abs(laps - 1.6));
  float there = near * smoothstep(.45, .95, struck.y);
  vec3 c = vec3(.012, .10, .13) * dark + vec3(1.5, 1.42, 1.25) * ring * morning.y;
  result = vec4(c * there, clamp(dark + ring * .6, 0., 1.) * there);
}`,nt={geometry:()=>new D().setAttribute(`position`,new l([-1,-1,0,3,-1,0,-1,3,0],3)),vertexShader:`
${r}
uniform vec4 struck;
uniform vec3 himself;
/** Tiles from the middle of the far edge. */
out vec2 at;
flat out vec3 him;
flat out float along, level;
void main() {
  gl_Position = vec4(position.xy, .99999, 1.);
  vec4 edge = projectionMatrix * viewMatrix * vec4(anchor(), 1.);
  vec2 tile = edge.w / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  at = (position.xy - edge.xy / edge.w) * tile;
  along = looksAlong(); level = looksLevel();
  him = faceAt();
  if (struck.x > .5) {
    /* On his own evening he is not behind the wall but wherever his face is. */
    vec4 face = projectionMatrix * viewMatrix * vec4(himself, 1.);
    him = vec3((face.xy / face.w - edge.xy / edge.w) * tile, 2.05);
  }
}`,fragmentShader:`
precision highp float;
${e}
uniform float time, stirred;
uniform vec3 heaven;
in vec2 at;
flat in vec3 him;
flat in float along, level;
out vec4 result;
float drift(vec2 p, float level_) { return textureLod(caustics, p, level_).r; }
/** The real thing, at last: a sky with the night still going out of it, and a sea that has nobody at the crank. */
vec3 morningSea(vec2 p) {
  float horizon = mix(mix(1.30, 1.62, along), 1.15, level), up = p.y - horizon, beside = p.x - him.x;
  vec3 c;
  if (up > 0.) {
    c = mix(vec3(2.05, 1.18, .62), vec3(1.10, .98, 1.02), smoothstep(0., .62, up));
    c = mix(c, vec3(.36, .66, 1.18), smoothstep(.35, 1.9, up));
    /* Long clouds, pink from below. */
    float high = pow(up + .04, .7), bank = drift(vec2(p.x * .036 + time * .0009, high * .34 + .13), 1.5) * .56 + drift(vec2(p.x * .10 - time * .0014, high * .95 + .4), 1.) * .30 + drift(vec2(p.x * .27, high * 2.3), 0.) * .14;
    float cover = smoothstep(.47, .72, bank) * smoothstep(.02, .30, up);
    vec3 lit = mix(vec3(2.1, 1.02, .66), vec3(1.5, 1.25, 1.2), smoothstep(.2, 1.3, up));
    c = mix(c, lit * (.72 + .7 * smoothstep(.70, .52, bank)), cover * .85);
    c += vec3(1.5, .85, .35) * exp(-(beside * beside * .22 + up * up * .9)) * .9;
  } else {
    float deep = 1. / (.055 - up), x = beside * deep, far = smoothstep(1., 9., deep), calm = struck.w;
    /* Long, slow and soft: green where it is near, the sky's own colour where it lies flat and far. */
    float swell = drift(vec2(x * .017 + time * .003, deep * .075 - time * .009), 2.) * .62 + drift(vec2(x * .045 - time * .004, deep * .17 - time * .021), 1.) * .38;
    c = mix(mix(vec3(.050, .30, .36), vec3(.10, .47, .50), smoothstep(.30, .70, swell)), vec3(.86, .78, .68), far * .82);
    /* Rows of waves, as we know them from the wheel; they lie down as the day comes. */
    float row = deep * 1.35 + time * .10 + .55 * drift(vec2(x * .020, deep * .05 + .2), 2.), k = fract(row);
    float crest = smoothstep(.35, .90, k) * smoothstep(1., .90, k) * smoothstep(.40, .62, drift(vec2(x * .045 + floor(row) * .37, floor(row) * .21), 1.));
    c += vec3(.62, .60, .52) * crest * mix(.42, .11, calm) * (1. - far);
    /* His light on it: a road straight to whoever looks, whole where he is and in pieces where it is near. */
    float road = exp(-beside * beside * mix(1.5, .16, smoothstep(0., 2.6, -up)));
    float pieces = smoothstep(.42, .66, drift(vec2(x * .10 + time * .013, deep * .40 - time * .04), 1.) * .6 + drift(vec2(x * .26 - time * .02, deep * 1.05 + time * .03), 0.) * .4);
    c += vec3(2.1, 1.42, .72) * road * (.13 + .72 * pieces) * mix(.55, 1., calm);
    c = mix(c, vec3(1.9, 1.15, .66), exp(up * 9.) * .75);
  }
  /* First light: indigo that lets go from below, rose, and a rim of gold where he will be. \`struck.w\` is how much of the day has come. */
  float grey = 1. - struck.w;
  if (grey > .001) {
    float low = exp(-abs(up) * 1.5), near = exp(-beside * beside * .05);
    vec3 dawn = c * mix(vec3(.13, .15, .34), vec3(.95, .50, .34), low) + vec3(.62, .20, .10) * low * low * near * .7;
    vec2 cell = floor(p * 5.), off = vec2(speckle(cell + 3.), speckle(cell + 41.)) - .5;
    dawn += vec3(.9, .95, 1.) * smoothstep(.055, 0., length(fract(p * 5.) - .5 - off * .7)) * step(.80, speckle(cell * 1.7 + 9.)) * smoothstep(.7, 1.8, up) * smoothstep(.62, .95, grey);
    c = mix(c, dawn, grey);
  }
  /* The air about him is full of it. */
  vec2 off = (p - him.xy) / him.z;
  float round_ = length(off);
  c += vec3(1.9, 1.08, .42) * mix(.42, 1., struck.w) * (.95 * exp(-round_ * round_ * .75) + .34 * exp(-round_ * .95));
  return c;
}
void main() {
  if (ink > .5) discard;
  float here = morning.y <= 0. ? 0. : mix(smoothstep(-.8, .8, 4.5 + at.x - at.y * .4 - morning.x), 1., along) * morning.y;
  /* By broad daylight nobody asks what the night looked like. */
  if (here >= .999) { result = vec4(morningSea(at), .985); return; }
  float d = length((at - him.xy) * vec2(.62, .85)) / him.z;
  vec3 c = mix(vec3(.34, .075, .016), vec3(1.25, .44, .075), exp(-d * .62));
  c += vec3(2.1, 1.02, .24) * exp(-d * d * .55) + vec3(1.9, 1.30, .60) * exp(-d * d * 2.6);
  /* On his own evening he lies before all this himself: umber and teal behind him, and what he gives off in the dust. */
  float open = min(struck.x, 1.) * mix(smoothstep(2.55, 3.05, at.x), 1., along);
  if (open > 0.) {
    float dust = drift(at * vec2(.05, .09) + vec2(time * .003, 0.), 0.);
    vec3 dark = mix(vec3(.040, .017, .012), vec3(.005, .020, .024), smoothstep(-.4, 1.9, at.y)) * (.5 + 1. * dust);
    dark += vec3(.095, .034, .010) * exp(-d * d * .30) * (.4 + 1.2 * dust);
    c = mix(c, dark, open);
  }
  c *= .62 + .62 * stirred;
  c *= heaven * (1. - lightGone);
  if (here > 0.) c = mix(c, morningSea(at), here);
  /* Sharp enough that the soft lens lets it be: it would look forty times at every pixel of the sky. */
  result = vec4(c, .985);
}`};function rt({light:e}){return{update({dt:t,game:n}){let r=n?.daylight?n.zombies.filter(({kind:e,turned:t})=>e===`warden`&&!t):[];e.darks.value.forEach((e,n)=>{let i=r[n];i&&e.set(i.x,i.z*u,e.z),e.z=Math.max(0,Math.min(1,e.z+(i?3:-3)*t))})}}}var{village:N,more:it,theTwo:at,everybody:ot}=T,st=-14;function P(e){let t=e?.sun;return t?.scene===`rises`?function(e){let t=(e-T.rises)*4,n=(t,n)=>b(e,t,t+n),r=Math.min(5,Math.floor(e-N+.02)),i=e<N?0:r>=5?5:r+h(b(e-N-r,0,.42));return{bar:e,front:Math.max(st,9.6-t),day:n(T.rises,3)*.16+n(N,4)*.16+n(it,4)*.18+n(at,4)*.06+n(ot-.25,1.6)*.44,turned:i,struck:n(it-.1,3.4),risen:C(0,.16,n(at,3.2))+.84*n(ot-.2,3.7)}}(ne((e.time-t.since)*te.works.bpm/60)):null}var ct={exposure:1.08,bloom:.16,saturation:1.02,vignette:[.5,.46,.62],shadows:[.002,.002,.022],highlights:[1.06,.97,.92]},F=(e,t,n)=>[C(e[0],t[0],n),C(e[1],t[1],n),C(e[2],t[2],n)],I=(e,t,n)=>({exposure:C(e.exposure,t.exposure,n),bloom:C(e.bloom,t.bloom,n),saturation:C(e.saturation,t.saturation,n),vignette:F(e.vignette,t.vignette,n),shadows:F(e.shadows,t.shadows,n),highlights:F(e.highlights,t.highlights,n)});function lt({light:e},t,n){let r;return{get grade(){return r},update({game:i}){let a=i?.sun??null,o=P(i),s=i?.level.sun!==void 0;if(o){let{front:t,day:i,turned:a,struck:s,risen:c,bar:l}=o,u=Math.min(1,l-1);e.morning.value.set(t,C(.5,1,i),u*C(.4,1,i)),e.struck.value.set(1+c,s,a,i),r=I(I(n,ct,u),ae.grade,i)}else e.morning.value.set(1e3,0,0),e.struck.value.set(+!!s,0,0,0),r=s?n:void 0;let c=a!==null&&ie(a)&&a.scene!==`out`;e.keyDirection.value.set(...c?ae.from:t).normalize()}}}var L=[[-2.18,2,-.6],[-.57,1.9,-.66],[.87,1.8,-.4],[2.67,1.6,-.68],[4.53,1.9,-.42]];function ut({light:e,effects:t}){let n=L.map(()=>new S(2.1,.16)),r=0;return{begin(){r=0;for(let e of n)e.at=e.speed=0},update({dt:i,game:a}){let o=P(a)?.turned??0,s=Math.min(5,Math.floor(o+.5));for(;r<s;r++){let[e,,i]=L[r];s-r===1&&t.puff([e,.05,i/u],7,.34),n[r].kick(9)}n.forEach((t,n)=>{e.glad.value[n]=t.step(0,i)})},touch(e){let i=L.findIndex(([t,n,i],a)=>a<r&&e(t,n,i)<.85);if(i<0)return null;let[a,o,s]=L[i];return n[i].kick(15),t.glitter([a,o+.5,s/u],10),`house`}}}var dt=[5.4,3.7,1.7],R={x:9.95,y:.8,size:.62,aside:{wide:0,tall:.85}},en={middle:1.14,radius:.44},z={wide:.62,tall:0},tn=[.12,.36,.62,.9],nn=`
precision highp float;
${e}
uniform float time;
in vec3 worldAt; in vec2 in2; flat in float layer;
out vec4 result;
void main() {
  float thin = smoothstep(1., .82, abs(in2.x)) * smoothstep(1., .55, in2.y) * smoothstep(0., .055, in2.y) * mix(1., .45, layer) * (1. - darknessAt(worldAt));
  if (ink > .5 || thin < .01) discard;
  float dust = textureLod(caustics, worldAt.xz * vec2(.11, .19) + vec2(time * .013, layer * .7 - time * .007), 0.).r, streaks = textureLod(caustics, vec2(in2.x * .21 + layer * .13, in2.y * .3), 0.).g;
  /* The Warden's dark has an edge, and the light in the dust ends there too. */
  float a = thin * (.30 + 1.5 * dust * dust) * (.55 + .8 * streaks) * (1. + 1.5 * exp(-in2.y * 12.));
  result = vec4(shaftColour * vec3(1., .82, .62) * a * shaftSize.y * .030, 0.);
}`,rn=({from:e,to:t})=>Math.atan2((t.z-e.z)*u,e.x-t.x),an=`
float closeness() { return smoothstep(.40, .66, viewMatrix[1][2]) * step(viewMatrix[0][2], -.3); }
vec3 closer(vec3 p) { p.x = mix(p.x, min(p.x, 9.75) + max(p.x - 9.75, 0.) * .15, closeness()); return p; }`,on=`
${an}
/** About an axis along z. */
void spin(inout vec3 p, inout vec3 n, vec2 about, float a) {
  mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  p.xy = about + m * (p.xy - about); n.xy = m * n.xy;
}
/** Somebody turns these by hand, and has to put his back into it: heavy up, and quickly down. */
float cranked(float beat) { return beat * 1.5708 + .28 * sin(beat * 1.5708); }
/** One row of the sea is carried round by its crank, and never tips. */
void carried(inout vec3 p, float a, float r) { p.xy += r * vec2(cos(a), .62 * sin(a)); }
/** \`struck.x\`: his own evening, and past 1 how far he has risen. The wall ends before his pillow, the sea is folded up to stand beside it, and everything beyond the gate is somewhere else. */
void makeRoom(inout vec3 p, int part) {
  if (part == 17) { p.x = min(p.x, 7.42); p.z = min(p.z, -1.25); return; }
  if (part == 29) return;
  bool wheel = part == 11 || part == 13;
  if (wheel) p.x -= 1.50;
  else if (p.x > 4.35 && p.x < 9.25 && p.z < -.34 && part != 16) p.x = 4.35 + (p.x - 4.35) * .66;
  /* What sways hangs clear of the line, or it would be torn in two. */
  if (p.x > 9.40 || p.x > (part == 16 ? 8.4 : 8.8) && p.z < -.4) p.y = -40.;
}
/** The old sets, x and z of their feet, as in art/worlds/works/flats.py. */
/** 1 just after somebody has touched it, and it swings out. */
uniform float glad[5];
const vec2 FLATS[5] = vec2[5](vec2(-1.05, -.80), vec2(.02, -.86), vec2(.98, -.60), vec2(2.18, -.88), vec2(3.42, -.62));
void lean(inout vec2 yz, vec2 foot, float a) { float c = cos(a), s = sin(a); vec2 q = yz - foot; yz = foot + vec2(c * q.x + s * q.y, c * q.y - s * q.x); }
/** \`struck.z\`: one after the other they hop, turn round, and show what they have been all these years. */
void turnRound(inout vec3 p, inout vec3 n, int which) {
  float k = clamp(struck.z - float(which), 0., 1.12), on = min(k, 1.), turning = sin(3.14159 * on);
  vec2 at = FLATS[which];
  /* Each looks at whoever looks at it. */
  float a = 3.14159 * k - .85 * on * atan(-viewMatrix[0][2], max(viewMatrix[2][2], .05)), c = cos(a), s = sin(a);
  vec2 q = p.xz - at, m = n.xz;
  /* A toy town grows when somebody believes in it. */
  float grows = 1. + .62 * on + .05 * glad[which];
  /* It leant against the wall; now it leans back on its own feet. */
  lean(p.yz, vec2(-.14, at.y), -.32 * on); lean(n.yz, vec2(0.), -.32 * on);
  q = p.xz - at; m = n.xz;
  p.xz = at + vec2(c * q.x + s * q.y, c * q.y - s * q.x) * grows + vec2((at.x - 1.2) * .5 * on, 0.); p.y = -.14 + (p.y + .14) * grows;
  n.xz = vec2(c * m.x + s * m.y, c * m.y - s * m.x);
  p.y += .32 * turning; p.z += .34 * turning + .10 * on;
}
/** \`struck.y\`, 0..1: the wall goes down into the floor, those boards first that are nearest to him, and the painted sea sinks into the real one. */
void strike(inout vec3 p, int part) {
  if (p.y < -30.) return;
  float late = clamp((8.5 - p.x) / 17., 0., 1.) * .55, k = clamp((struck.y - late) / .45, 0., 1.);
  k = k * k * (3. - 2. * k);
  bool sinks = part == 17 || part >= 8 && part <= 15, flies = part == 21 || part == 16;
  /* What stood round the sea, and what was nailed to the wall. */
  bool goesToo = part == 30 || part < 24 && p.z < -.34 && p.x > 3.6;
  if (struck.y >= 1. && (sinks || flies || goesToo)) { p = vec3(0., -90., 0.); return; }
  /* There is only a raft to go down into. */
  if (sinks || goesToo && !flies) p.y = max(p.y - k * 10., -.70);
  else if (flies) p.y += k * 12.;
  /* And the floor draws in to its edges. */
  if (part == 29) {
    float in_ = smoothstep(.1, 1., struck.y);
    p.x = clamp(p.x, mix(-13., ${M.x[0].toFixed(2)}, in_), mix(14.4, ${M.x[1].toFixed(2)}, in_)); p.z = min(p.z, mix(15., ${M.z[1].toFixed(2)}, in_));
  }
}`,sn=[[7.9,.05],[10.15,.1],[12.95,.1],[14.6,.07],[15.8,.15],[17.05,.09],[18,.19],[19.15,.12],[22.6,.14],[24.1,.09],[25,.2],[26.6,.34],[28,.16],[28.9,.1],[30.4,.2]];function cn(e){let t=2.6*Math.PI/2;if(e<20.8)return{x:-9+e,z:-1.38,isEnd:!1};let n=Math.min((e-20.8)/2.6,Math.PI/2);return{x:11.8+2.6*Math.sin(n),z:-1.38+2.6*(1-Math.cos(n))+Math.max(0,e-20.8-t),isEnd:!0}}var ln={back:[12.6,3.7,-6.2],end:[20.5,3.6,3]},un={back:2.7,end:4.2},dn=`
${an}
uniform vec4 struck;
uniform vec3 morning;
in vec4 at;
out vec4 ray; out vec3 worldAt;
void main() {
  ray = at; worldAt = closer(position); gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
  /* On his own evening the wall ends before his pillow; and by day there is nothing left to stand in the dust. */
  if (struck.x > .5 && at.w > 16.3 || morning.z >= 1.) gl_Position = vec4(2., 2., 2., 1.);
}`,er=`
precision highp float;
${e}
uniform float time, stirred;
in vec4 ray; in vec3 worldAt;
out vec4 result;
void main() {
  float t = ray.x;
  float a = smoothstep(0., .06, t) * pow(clamp(1. - t, 0., 1.), 1.6) * smoothstep(.1, .5, ray.y) * smoothstep(2.9, 2.2, ray.y) * (.55 + .75 * stirred);
  /* The field is no place for it, and most of what lies over it is nothing: no need to ask how the dust hangs there. */
  a *= max(smoothstep(.15, -.35, worldAt.z), smoothstep(9.1, 10.2, worldAt.x)) * step(-.14, worldAt.y);
  if (ink > .5 || a < .004) discard;
  float dust = textureLod(caustics, vec2(ray.y * .16 - t * .10 + time * .006, ray.w * .37 + t * .22 - time * .009), 0.).r;
  float grain = textureLod(caustics, vec2(ray.y * .33 + ray.w * .7, t * .05), 0.).g;
  a *= (.25 + 1.5 * dust * dust) * (.45 + 1.1 * grain);
  result = vec4(vec3(1., .58, .20) * a * (.10 + 2.2 * ray.z) * .55 * (1. - lightGone) * (1. - morning.z), 0.);
}`,tr=({light:e})=>({update({beat:t}){e.stirred.value=re(t)}}),B=8,nr=16,V=60,H=136,rr=6,ir=`
const vec3 SEAT = vec3(${[9.95,.8,3].map(e=>e.toFixed(2)).join(`, `)});
uniform float time, heaves, uncovered;
/** How far it has gone up with him. */
uniform vec3 aloft;
/** Radians that he has turned to whoever looks: up there it turns with him. */
uniform float turns;
/** The bed: x of the hem at the gate and of its far side; z of its head and of its foot. */
uniform vec4 bed;
/** Where the chin is, and how wide the face; and the knee that the foot belongs to. */
uniform vec4 chin;
uniform vec3 knee;
/** 1: he lies along the lanes, facing them; 0: across the far end, head first. */
uniform float facesUs;
/** Something pushes from below: x, z, how wide, how high. */
uniform vec4 pushes;
/** 0..1 for each lane: how far the hem is lifted by whoever comes out from under it. */
uniform float lifted[MOST_LANES];
out vec3 worldAt, worldNormal;
out vec2 sheet;
out float hollow;
/** Balls of wool side by side, large ones and small: 1 on top of one, 0 where they meet. */
uniform sampler2D wool;
float hump(vec2 p, vec2 at, vec2 size) { vec2 q = (p - at) / size; return exp(-dot(q, q)); }
vec3 surface(vec2 uv, out float deep) {
  /* The first fifth hangs down before the gate, the rest lies on him. */
  float over = smoothstep(.0, .24, uv.x), lies = max(0., uv.x - .12) / .88;
  vec2 p = vec2(mix(bed.x, bed.y, lies), mix(bed.z, bed.w, uv.y));
  float breath = heaves * .16;
  float body = facesUs > .5
    ? .10 * hump(p, vec2(mix(bed.x, bed.y, .5), chin.z), vec2(1.7, 3.)) * (1. + breath * 2.5)
    : .95 * hump(p, vec2(mix(bed.x, bed.y, .52), chin.z + 2.2), vec2(1.45, 1.9)) * (1. + breath * 1.4) + .55 * hump(p, vec2(mix(bed.x, bed.y, .5), 5.2), vec2(1.2, 1.7));
  float h = mix(.52, .20, facesUs) + body + .55 * hump(p, knee.xy, vec2(.7, .8)) * knee.z + pushes.w * hump(p, pushes.xy, vec2(pushes.z));
  /* It thins out at the foot of the bed, and lies on the floor there. */
  float ends = smoothstep(1., .86, uv.y) * mix(1., smoothstep(0., .14, uv.y), facesUs);
  h *= mix(.12, 1., ends);
  /* Tucked under the chin, or slipped down from it. */
  float edge = facesUs > .5 ? lies : 1. - uv.y;
  float up = smoothstep(.55, 1., edge) * (facesUs > .5 ? hump(p, chin.xz, vec2(9., chin.w)) : hump(p, chin.xz, vec2(chin.w, 9.)));
  h += up * mix(mix(.15, -.45, uncovered), mix(-.1, -.5, uncovered), facesUs);
  /* Great balls of it with smaller ones on them; down the front they go on as on top. */
  vec2 at = (vec2(p.x + p.y * .35, p.y - p.x * .35) * .72 + vec2(-1.1 * (1. - over), 0.)) / ${B.toFixed(1)};
  float large = textureLod(wool, at, 0.).r, small = textureLod(wool, at * 2.3 + vec2(.87, .87 + time * .0015), 0.).g;
  deep = large * .66 + small * .34;
  float plump = mix(.95, .48, facesUs) * large * large + .30 * small;
  plump *= mix(.35, 1., ends);
  /* The mirror stands in a hollow of it. */
  float seat = hump(p, SEAT.xz, vec2(.62, .62)) * .95;
  h = mix(h, SEAT.y - .10, seat); plump *= 1. - seat * .85;
  float slow = .03 * sin(time * .5 + p.y * 1.7) + .02 * sin(time * .37 + p.x * 2.);
  float hang = 1. - over;
  float raised = 0.;
  for (int lane = 0; lane < MOST_LANES; lane++) { float away = (p.y - (float(lane) + .5) * LANE) / .62; raised += lifted[lane] * exp(-away * away); }
  h += raised * .30 * smoothstep(.55, .16, uv.x);
  vec3 q = vec3(p.x - (.05 + plump * .62) * hang + .05, (h + slow) * over + plump * over + .05, p.y);
  /* Up and back over whoever comes out. */
  q = mix(q, vec3(bed.x + .20 + .30 * hang, h + .50 + plump * .35 - .30 * hang * hang, p.y), clamp(raised, 0., 1.) * smoothstep(0., .5, hang));
  /* The edges are rolled in, so that it is thick everywhere. */
  float hem = smoothstep(.0, .06, uv.y) * smoothstep(1., .94, uv.y), far = smoothstep(1., .93, uv.x);
  q.y = mix(q.y - .55, q.y, sqrt(min(hem, far)));
  q.z += (uv.y - .5) * .2 * (1. - hem);
  float free = smoothstep(.25, 1.7, aloft.y);
  if (free > 0.) {
    /* Off the bed it is a cloud again: it closes below him, round on every side. */
    vec2 r = uv * 2. - 1.;
    float far_ = max(abs(r.x), abs(r.y)), turn = far_ * 2.75;
    vec2 way = r / max(length(r), 1e-3);
    vec3 round_ = vec3(-way.x * sin(turn), cos(turn), way.y * sin(turn)), ball = sign(round_) * pow(abs(round_), vec3(.8)) * vec3(2.15, 1.25, 3.1);
    /* Its wool is laid round it anew, or it would be drawn out from the top like a cake. */
    vec2 over_ = vec2(atan(round_.z, -round_.x) / 6.28319, round_.y * .24);
    float puff = textureLod(wool, over_ + .13, 0.).r, tuft = textureLod(wool, over_ * 2. + .4, 0.).g, bulge = .98 * puff * puff + .22 * tuft;
    deep = mix(deep, puff * .66 + tuft * .34, free);
    ball *= .72 + bulge * .42;
    float c = cos(turns), s = sin(turns);
    q = mix(q, vec3(11.6 + ball.x * c + ball.z * s, .02 + ball.y, 2.95 - ball.x * s + ball.z * c), free);
  }
  return q + aloft;
}
void main() {
  float deep, other;
  vec2 uv = position.xy;
  vec3 p = surface(uv, deep), a = surface(uv + vec2(.004, 0.), other), b = surface(uv + vec2(0., .003), other);
  worldNormal = normalize(cross(b - p, a - p));
  worldAt = p; sheet = uv; hollow = deep;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,ar=`
precision highp float;
precision highp int;
${e}
in vec3 worldAt, worldNormal;
in vec2 sheet;
in float hollow;
uniform vec3 ember;
uniform float warmth;
out vec4 result;
/** Two looks are enough: whatever falls on wool is soft. */
float softShadow(vec3 p) {
  vec3 s = (shadowMatrix * vec4(p, 1.)).xyz * .5 + .5;
  if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.;
  float turn = speckle(gl_FragCoord.xy) * 6.28318;
  return .5 * (shadowTap(s, turn, 2.) + shadowTap(s, turn, 5.));
}
void main() {
  vec3 n = normalize(worldNormal), v = normalize(eye - worldAt);
  if (!gl_FrontFacing) n = -n;
  float nl = dot(n, keyDirection), open = mix(.26, 1., smoothstep(.44, .95, hollow)), shadow = softShadow(worldAt + n * .06);
  /* Light goes in on one side of a cloud and comes out on the other. */
  vec3 light = keyAt(worldAt) * smoothstep(-.25, 1., nl) * mix(.35, 1., shadow) * .55 + texture(wash, n).rgb * washAt(worldAt) * 1.1;
  /* By night it is the grey of a cloud that has been slept in; by day it is white. */
  vec3 c = mix(vec3(.20, .17, .34), vec3(.80, .77, .88), smoothstep(.50, .95, hollow)) * light * open * mix(.46, .62, morningAt(worldAt));
  c += vec3(.55, .60, .95) * pow(1. - clamp(dot(n, v), 0., 1.), 2.4) * .22 * (1. - lightGone);
  /* And he is under it. */
  float near = exp(-dot(worldAt - ember, worldAt - ember) * .16);
  c += mix(vec3(1.5, .34, .10), vec3(1.7, .92, .34), near) * warmth * (near * 1.3 + .30) * mix(1.9, .22, smoothstep(.46, .92, hollow));
  result = finished(c, worldAt);
}`,or=class{bed={value:new w};chin={value:new w};knee={value:new _};facesUs={value:0};heaves={value:0};uncovered={value:0};aloft={value:new _};turns={value:0};pushes={value:new w(0,0,1,0)};lifted={value:Array.from({length:rr},()=>0)};ember={value:new _};warmth={value:0};mesh;constructor({light:e,build:t}){let{bed:n,chin:r,knee:c,facesUs:f,heaves:m,uncovered:h,aloft:g,turns:_,pushes:v,lifted:y,ember:b,warmth:x}=this,S=function(){let e=new Float32Array(65536),t=e=>(e+B)%B,n=(e,n,r,i,a)=>{let o=Math.floor(e),s=Math.floor(n),c=2;for(let i=s-1;i<=s+1;i++)for(let s=o-1;s<=o+1;s++){let o=s+.5+(sr(t(s),t(i),a)-.5)*r-e,l=i+.5+(sr(t(s),t(i),a+1)-.5)*r-n;c=Math.min(c,o*o+l*l)}return Math.sqrt(Math.max(0,1-c*i))};for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=(r+.5)/nr,a=(t+.5)/nr;e.set([n(i,a,.6,1.05,1),n(i,a,.8,.85,5),0,1],(t*128+r)*4)}let r=new s(cr(e),128,128,le,o);return r.wrapS=r.wrapT=a,r.minFilter=r.magFilter=ue,r.needsUpdate=!0,r}();this.mesh=new d(function(){let e=[],t=[];for(let t=0;t<=H;t++)for(let n=0;n<=V;n++)e.push(n/V,t/H,0);for(let e=0;e<H;e++)for(let n=0;n<V;n++){let r=e*61+n;t.push(r,r+61,r+1,r+1,r+61,r+61+1)}return new D().setAttribute(`position`,new l(e,3)).setIndex(t)}(),new p({glslVersion:i,side:2,vertexShader:ir,fragmentShader:ar,defines:{LANE:u.toFixed(2),MOST_LANES:rr},uniforms:{...e,wool:{value:S},bed:n,chin:r,knee:c,facesUs:f,heaves:m,uncovered:h,aloft:g,turns:_,pushes:v,lifted:y,ember:b,warmth:x}})),this.mesh.frustumCulled=!1,t(this.mesh,S)}get isThere(){return this.mesh.visible}set isThere(e){this.mesh.visible=e}},sr=(e,t,n)=>(e=>e-Math.floor(e))(Math.sin(e*127.1+t*311.7+n*91.7)*43758.5453),cr=e=>Uint16Array.from(e,e=>c.toHalfFloat(e)),lr=1.7,ur=1.8,dr=2.35,U=1.7,W={x:11.6,y:.55},ei=O.arm.reachesTo+2.45,ti=.5,ni=class{side;constructor(e){this.side=e}hide(e){for(let t of[`arm`,`fore`,`hand`])e.j(t+this.side).hidden=!0}feels(e,t,n,r){let i=b(t,-O.arm.soon,-O.arm.soon+.8),a=b(t,-1.15,-.3),o=m(1+t/.26)**2,s=(1-a)*i,c=n+s*Math.sin(t*2.6)*.75,l=s*Math.max(0,Math.sin(t*9))*.22,u=[C(C(11,8.9,i),6.6,a),C(C(-.4,1.2,i)-l,4.3,a),c],d=[ei,ti,n];this.stretch(e,[W.x,W.y,n],[C(u[0],d[0],o),C(u[1],d[1],o),C(u[2],d[2],o)],dr,{yaw:Math.PI+s*Math.sin(t*2.6)*.3,up:C(C(-.25,.75,a),0,o),curl:s*.22,fidgets:s*.3},r)}pats(e,t,n){let r=Math.max(x(t,.3,.48,.52,.66),x(t,.78,.94,.98,1.1)),i=g((t-1.2)/1.05);this.stretch(e,[W.x,W.y-i*.8,n],[C(ei+b(t,.3,1.1)*1.1,11.6,i),ti+r*.95-i*.9+x(i,0,.3,.6,1)*.5,n],dr,{yaw:Math.PI,up:r*.4-x(i,0,.2,.8,1)*.3,curl:i*.35},1)}finds(e,t,n,r,i){let a=b(i,1.2,2.6),o=t[1]+(1-r)*.9-a*.5+.35*Math.exp(-i*6)*Math.abs(Math.sin(i*14));this.stretch(e,n,[C(n[0],t[0],r)-.1,C(n[1],o,r),C(n[2],t[2],r)+.75],U,{yaw:Math.PI/2+.15,up:-.35,curl:.25,fidgets:(1-r)*.4},1)}undresses(e,t,n,r,i){let a=this.side===`R`?1:-1,o=[n[0]-1.35,1.75,n[2]+a*.1],s=x(t,2.8,3.1,4.35,4.7),c=[i[0]-.35,i[1]-.35+.1*Math.sin(t*13),i[2]-a*.55+.12*Math.cos(t*13)],l=r?x(t,1.1,1.8,2.05,2.7):0,u=b(t,.3,1.2),d=G(r?G(o,[r[0]-.1,r[1]+.25,r[2]-.3],l):o,c,s);this.stretch(e,n,[C(12,d[0],u),C(.4,d[1],b(u,0,.6)),d[2]],U,{yaw:C(Math.PI,Math.PI+a*.75,s),up:C(C(-.1,.5,l),1.25,s),roll:0,curl:C(l*.7,1,s)},.55)}lies(e,t,n,r,i,a=0){let o=Math.cos(a),s=Math.sin(a),c=(e,n,r)=>[t[0]+e*o+r*s,t[1]+n,t[2]-e*s+r*o],l=c(-1.35,.85,n*.1),u=c(-1,1.5,-n*1.15);this.stretch(e,t,G(l,u,r),U,{yaw:Math.PI+a+n*r*.4,up:C(-.12,1.35,r),roll:r*Math.sin(i*7)*.28,curl:.12*(1-r),fidgets:r*.12},.55)}stretch(e,t,n,r,{yaw:i,up:a,roll:o=0,curl:s=0,fidgets:c=0},l){let{side:u}=this,d=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],f=Math.hypot(...d),p=3.5*r,m=Math.max(1,f/p);for(let t of[`arm`,`fore`,`hand`])e.j(t+u).hidden=!1;let h=Math.min(Math.sqrt(Math.max(0,(p*m)**2-f*f))/2,l*r*.8),g=[t[0]+d[0]*.48,t[1]+d[1]*.48+h,t[2]+d[2]*.48];this.bone(e,`arm`,t,g,lr,r),this.bone(e,`fore`,g,n,ur,r),k(e,`hand`+u,n,i,a,o,r);let _=t=>Math.sin(e.clock*9+t*2)*c;e.j(`fingers`+u).rz=-s*1.35+_(0),e.j(`tips`+u).rz=-s*1.5+_(1),e.j(`thumb`+u).rx=_(2)*.5,e.j(`thumb`+u).ry=(u===`R`?1:-1)*s*.5}bone(e,t,n,r,i,a){let o=r[0]-n[0],s=r[1]-n[1],c=r[2]-n[2],l=Math.hypot(o,s,c);k(e,t+this.side,n,Math.atan2(-c,o),Math.asin(m(s/Math.max(l,1e-6),-1,1)),0,a),e.j(t+this.side).sx=l/i}},G=(e,t,n)=>[C(e[0],t[0],n),C(e[1],t[1],n),C(e[2],t[2],n)],K=2.05,ri=.54,q=.5,ii=.25,ai=[`head`,`handL`,`handR`],oi=[`pillow`,`torso`,`foot`,`armL`,`foreL`,`armR`,`foreR`],J={x:j[0],y:j[1],z:j[2],yaw:-Math.PI,back:.1,loll:0},Y={share:.88,most:1.15},si={cornet:1.5,face:4.2},X=[`sitsUp`,`asks`,`told`,`rises`],ci=[`out`,`note`,...X],Z={every:8,in:.42},li={mouth:`Sleep`,open:1,wide:1,left:1,right:1,smiles:0,browLeft:0,browRight:0,worry:.1,nod:0,turn:0,loll:0,blush:0},ui=class{snored=0;isAwake=!1;springs={open:new S(3.4,.42,1),wide:new S(3.4,.42,1),left:new S(3.6,.8,1),right:new S(3.6,.8,1),smiles:new S(2.4,.7),browLeft:new S(2.6,.4),browRight:new S(2.6,.4),worry:new S(2,.6),nod:new S(1.5,.42),turn:new S(1,.62),loll:new S(.8,.5),blush:new S(.7,.95)};tail=new S(.6,.16);bobble=new S(.85,.12);foot=new S(1.2,.5);slipped=new S(.55,.8);rising=new S(.55,.5);turnsTo=new S(.7,.8);lift=new _;press=new S(3,.25);boing=new S(3.4,.13);shine=new S(.32,.95);arms={L:new ni(`L`),R:new ni(`R`)};heard=0;hasHeard=!1;isTall=!1;sinceReached=1/0;tickled=0;cosy=0;patted=null;stage;puppet;duvet;golden=null;spot=new _;face=new _;constructor(e,t){this.stage=e,this.puppet=t,this.duvet=new or(e)}get isSeen(){return this.duvet.isThere}set isSeen(e){if(this.duvet.isThere=e,!e)for(let e of[this.puppet,this.golden])e&&(e.j(`root`).hidden=!0)}goBackToBed(){this.patted=null,this.heard=this.cosy=0,this.hasHeard=!1,this.sinceReached=1/0,this.isAwake=!1,this.slipped.at=this.rising.at=this.shine.at=this.foot.at=this.boing.at=0}flyToHisEar(e,t){if(this.sinceReached<ii)return;this.sinceReached=0;let{stage:{effects:n},face:r,isTall:i}=this,a=[9.4,.8,(e+.5)*u],o=[r.x-K*.8,r.y+K*(i?.3:.1),r.z+K*(i?-.6:.55)],[s,c,l]=[0,1,2].map(e=>(o[e]-a[e])/q);n.particles.add({shape:`glow`,colour:v,x:a[0],y:a[1],z:a[2],vx:s,vy:c,vz:l,from:.34,to:.2,life:q,gravity:0,drag:0,angle:0,spin:0,light:1,strength:1,age:0}),n.later(q,()=>{let e=[o[0],o[1],o[2]/u];n.flash(e,t?.7:.4,v,.3),n.glitter(e,t?14:5)})}hear(e){let{browLeft:t,browRight:n,nod:r}=this.springs;if(e.type===`sunHears`){let i=!this.hasHeard,a=i?1:m(e.worth*260,.3,1);this.hasHeard=!0,this.heard=Math.min(1,this.heard+a*.35),t.kick(i?1.6:.35*a),n.kick(i?3:.8*a),r.kick(i?.9:.22*a),this.flyToHisEar(e.lane,i)}(e.type===`sunLulled`||e.type===`tuckedUp`)&&(this.cosy=5,r.kick(-.5)),e.type===`arm`&&(this.patted={at:0,z:(e.lane+e.lanes/2)*u}),e.type===`button`&&(this.press.kick(-9),this.patted=null,this.cosy=0)}isTickled(e){let{stage:t,face:n}=this;return!this.isSeen||e(n.x,n.y,n.z)>K*.95?!1:(this.tickled=1,this.boing.kick(5),this.springs.nod.kick(1.1),t.effects.glitter([n.x,n.y+K*.7,n.z/u],14),!0)}act(e){let{puppet:t}=this,{dt:n,sun:r,tall:i,inFront:a}=e,o=e.game.time-r.since,s=P(e.game),c=ci.includes(r.scene),l=X.includes(r.scene);this.isAwake=c&&r.scene!==`out`,this.heard=Math.max(0,this.heard-n*.6),this.sinceReached+=n,this.isTall=i,this.cosy=Math.max(0,this.cosy-n),this.tickled=Math.max(0,this.tickled-n*.7),this.patted&&={...this.patted,at:this.patted.at+n};let u=i||a?di:this.across(e.lens),d=this.breathe(e);t.crowd.show(`close`),t.crowd.castsShadow=r.arm!==null||this.patted!==null&&this.patted.at<2.4,t.place(0,0,0,0),t.eyes.look(0,0,9);let f=c?this.wakeUp(r.scene,o,s):this.sleep(e,d),p=this.rising.step(+!!l,n),m=r.scene===`rises`?x(o,.1,.8,1.6,3):0,{lift:h}=this.goUp(s,i),g=this.turnsTo.step(l?this.towards(e.lens):0,n),_={x:C(u.x,J.x,p)+h.x,y:C(u.y,J.y,p)+d.full*.05+m*.2+h.y,z:C(u.z,J.z,p)+h.z,yaw:u.yaw+g,back:C(u.back,J.back,p),loll:u.loll*(1-p)};this.wear(f,n);let{nod:v,turn:y,loll:S}=this.springs;this.put(`head`,_.x,_.y,_.z,_.yaw+y.at,_.back+d.full*.04+v.at,_.loll+S.at,K*(1+d.full*.015)),this.put(`pillow`,u.x+.5*p+h.x,u.y+.7*p+h.y,u.z+h.z,u.yaw+g*.5,C(u.back,.25,p),u.loll*.4,K),t.j(`pillow`).sx*=.9,t.j(`torso`).hidden=p<.05,this.put(`torso`,_.x+.15,_.y-.8*K+.15,_.z,_.yaw,.06,0,K),this.dressFor(r.scene,o,n,d),t.pose.solve(),this.face.set(...t.pose.point(`head`,A[0],A[1],A[2])),this.reach(e,_,u,o);let w=c?0:b(r.waking,.17,.34)*(this.cosy>0?.1:1),ee=this.foot.step(a?0:w,n);this.putFoot(i,ee,this.taps(e)),this.cover(e,u,d,p),this.lightUp(e,o,d),this.shineAlone(l)}goUp(e,t){let{lift:n}=this,r=e?.risen??0;return{lift:n.set(...et(r,t))}}towards(e){let{spot:t,lift:n}=this;return t.setFromMatrixPosition(e.matrixWorld).sub(n),m(Math.atan2(t.z-J.z,J.x-t.x)*Y.share,-Y.most,Y.most)}breathe({beat:e,sun:t}){let n=this.snored,r=this.stage.light.stirred.value;this.snored=e/Z.every;let i=this.snored%1,a=x(i,Z.in,Z.in+.06,.84,.96),o=this.isAwake||this.springs.right.at<.75;if(!o&&t.waking<O.feels&&Math.floor(this.snored+1-Z.in)>Math.floor(n+1-Z.in)){let e=this.puppet.pose.point(`head`,A[0]+.4,A[1]+.4,A[2]);this.stage.effects.zed([e[0],e[1],e[2]/u])}return{full:r,blows:o?0:a*(1-this.heard*b(t.waking,.1,.7)*Math.max(0,Math.sin(e*y*2)))}}sleep({game:e,sun:t,tall:n,beat:r},{full:i,blows:a}){let{waking:o,eye:s,arm:c}=t,{heard:l}=this,u={...li},{time:d}=e,f=b(o,.3,.75),p=b(o,.6,.95),m=Math.max(0,Math.cos(r*y))**2;return u.browLeft=i*.03+l*.02+p*.03,u.browRight=i*.03+l*.07+p*.02,u.worry=.1-l*.14*(1-f),u.nod=-f*.05*m*(.4+l),u.loll=f*.05*Math.sin(r*Math.PI),u.left=u.right=1-p*.12*m+a*Math.sin(this.snored*260)*.02,a>.3?(u.mouth=`Oh`,u.open=.3+a*.32,u.wide=.5+a*.12):f>.45&&l>.2||this.cosy>0?(u.mouth=`Smile`,u.wide=.8,u.smiles=.25):u.open=C(1,.7,i),this.cosy>0&&(u.nod=-.08,u.loll=.12,u.worry=.16),(c||this.patted&&this.patted.at<1.6)&&this.searches(u,d),s&&this.peep(u,d-s.opensAt,s.until-d,s.lane,n),u}searches(e,t){e.browLeft=-.02,e.browRight=.07,e.worry=-.08,e.turn=Math.sin(t*3.1)*.06,e.mouth=`Sleep`,e.wide=.8+.15*Math.sin(t*9)}peep(e,t,n,r,i){let a=b(t,-O.eye.soon*.6,0);if(!(t>0)){e.right=1-a*.3*Math.max(0,Math.sin(t*23)),e.browRight=.05+a*.06;return}let o=1-b(n,.5,1.7),s=x(t%3.1,2.7,2.78,2.84,2.95);e.right=Math.max(s,C(t<.8?.62:.32,1,o)),e.browRight=C(.15,-.02,o),e.browLeft=-.02,e.mouth=o>.5?`Sleep`:`Oh`,e.open=o>.5?.6:.3,e.wide=o>.5?.7:.45,e.turn=o*(i?-.12:.1),e.loll=o*.1,this.puppet.eyes.look(...i?[(r-2)*.19,-.24,9]:[-.16-(4-r)*.05,-r*.08,9])}wakeUp(e,t,n){let r={...li},{eyes:i}=this.puppet;return e===`out`?(r.right=C(.1,1,b(t,.9,2.2)),r.mouth=`Smile`,r.wide=.85,r.browRight=.08*(1-b(t,.4,1.6)),r.nod=-.05,i.look(0,.16,9)):e===`note`?(r.right=C(1,.16,b(t,1.1,1.7))+x(t,2.1,2.18,2.22,2.34),r.left=C(1,.16,b(t,2.3,2.7)),r.browRight=.15*b(t,.7,1.4),r.browLeft=.14*b(t,2.1,2.7),r.worry=.22*b(t,2.4,3.6),r.mouth=t<3.7?`Oh`:`Smile`,r.open=t<2?.3:.42,r.wide=t<3.7?.45:.7,r.nod=-.12*b(t,1.4,3),i.look(0,-.16,9)):e===`sitsUp`?this.getsUp(r,t):e===`asks`?this.asks(r,t):e===`told`?this.isTold(r,t):n&&this.shines(r,t,n),r}getsUp(e,t){let{eyes:n}=this.puppet,r=x(t,3,3.2,4.3,4.55),i=t-4.6;if(e.left=e.right=Math.max(r,t<3?.5+.2*x(t,0,.3,1,1.6):t<4.9?.36:.16,x(t,4.75,4.8,4.86,4.96),x(t,5,5.05,5.1,5.2)),e.browLeft=e.browRight=C(.08,.13,b(t,4.6,4.9))-r*.05,e.worry=.12,e.mouth=t>2.9&&t<4.4?`Oh`:`Sleep`,e.open=e.mouth===`Oh`?C(.5,1.15,x(t,2.9,3.5,3.9,4.4)):.8,e.wide=e.mouth===`Oh`?.9:.8,e.nod=.12*x(t,2.9,3.5,3.9,4.4),e.smiles=r*.7,i>0){let t=i<.5?-.34:i<1?.34:0;e.turn=t*.5,n.look(t,-.1,9)}}asks(e,t){let{eyes:n}=this.puppet,r=Math.max(...[.12,.42,.72,1].map(e=>x(t,e-.09,e,e+.07,e+.19))),i=b(t,1.5,2),a=t<3.1?0:t<4?-.36:t<4.9?.36:0;e.left=e.right=Math.max(.16,x(t,2.5,2.57,2.62,2.74),x(t,5.1,5.17,5.24,5.36)),e.browLeft=.12+.03*r,e.browRight=.16+.03*r,e.worry=.14+.1*i,e.mouth=t<1.6?`Oh`:`Smile`,e.open=t<1.6?.25+r*.75:.8,e.wide=t<1.6?.5+r*.4:.62,e.loll=.13*(1-i)+a*.15,e.nod=.04*r,e.turn=a*.55,n.look(a,t<3.1?-.1:-.14,9)}isTold(e,t){let{eyes:n}=this.puppet,r=b(t,.2,2.4),i=t>Q.looksUp,a=t>Q.knows;e.left=e.right=a?.16:i?-.12:C(.2,0,r),e.browLeft=C(.08,.17,r),e.browRight=C(.1,.17,r),e.worry=a?.32:.14,e.mouth=t<1.7?`Smile`:`Oh`,e.open=t<1.7?.8:a?.24:.42,e.wide=t<1.7?.6:a?.3:.45,e.loll=a?.05:i?0:-.09*(1-r),e.nod=i&&!a?-.07:a?.05:0,i&&!a?n.look(0,.42,9):a?(n.look(t<Q.knows+.7?.34:0,-.02,9),e.blush=.85):n.look(0,-.16,9)}shines(e,t,{bar:n,turned:r}){let{eyes:i}=this.puppet,{village:a,more:o,theTwo:s,everybody:c,home:l}=T,u=Math.max(1-b(t,2.2,3.2),x(n,c-.1,c+.3,c+1.6,c+2.4),b(n,l,l+.3)*.8,this.tickled),d=x(n,s+.2,s+1,c-.9,c-.3),f=Math.sin((n-1)*Math.PI);if(e.blush=C(1,.55,b(t,3,7))+d*.3,e.mouth=t<.16||d>.3?`Smile`:n<a||n>c-.2||u>.1?`Beam`:`Smile`,e.open=1+u*.12*Math.sin(t*15),e.wide=e.mouth===`Beam`?1.04:1,e.left=e.right=Math.max(C(.1,.84,u*.9),d,x(t%3.7,3.4,3.47,3.52,3.64)),e.smiles=C(.7,.9,Math.max(u,d)),e.browLeft=e.browRight=.11+u*.02*Math.sin(t*15)+d*.05,e.worry=.17+d*.16,e.nod=u*.05*Math.sin(t*15)+.03-d*.06,e.loll=(.05+.05*b(n,a,o))*f,u>.4)return i.look(0,-.05,9);let p=n>a-.3&&r<5.01,m=(t-2.6)*.42%1,h=p?-.34:m<.33?-.17:m<.66?.17:0;e.turn=h*(p?.3:.6),i.look(h,-.12,9)}waves(e,t){if(!e)return 0;let{bar:n}=e,{everybody:r,home:i}=T,a=x(n,r-.15,r+.35,i-.8,i-.2);return t>0?Math.max(a,x(n,2.5,2.7,3.5,3.7),b(n,i+.1,i+.5)):a}wear(e,t){let{puppet:n,springs:r}=this;ce(n,e.mouth,r.open.step(e.open,t),r.wide.step(e.wide,t));for(let n of[`nod`,`turn`,`loll`,`blush`])r[n].step(e[n],t);let i=r.left.step(e.left,t),a=r.right.step(e.right,t);n.eyes.step(t),oe(n,i,a,r.worry.step(e.worry,t),r.smiles.step(e.smiles,t)),n.j(`browL`).y=r.browLeft.step(e.browLeft,t),n.j(`browR`).y=r.browRight.step(e.browRight,t),se(n,r.blush.at)}dressFor(e,t,n,{full:r,blows:i}){let{puppet:a}=this,o=e===`sitsUp`?b(t,na.off,na.down):+!!X.includes(e),s=o>0,c=a.j(`cap`);c.sy=1+this.press.step(0,n)*.4,a.j(`tail`).rx=this.tail.step(r*.5-i*.35+o*.6,n),a.j(`bobble`).rx=this.bobble.step(r*.6-i*.9-this.heard*.2,n),c.x+=o*.75+x(o,0,.4,.6,1)*.25,c.y+=-o*1.62+x(o,0,.35,.5,1)*.75,c.z+=o*-.95,c.rz-=o*.5,c.rx+=o*.35;let l=a.j(`clock`),u=this.boing.step(+!!s,n),d=(e===`told`?x(t,Q.rings,Q.rings+.05,Q.looksUp+.3,Q.looksUp+.45):0)*Math.sin(t*67);l.hidden=!s,l.sy=Math.max(.1,u),l.sx=l.sz=1/Math.sqrt(m(u,.5,2)),l.rx=d*.09+(u-1)*.3,a.j(`hammer`).rx=d*.5,a.j(`bellL`).rx=a.j(`bellR`).rx=d*.1,a.j(`minute`).rx=e===`rises`?-y/60*Math.floor(1+t/4)*h(b(t%4,0,.16)):0}reach(e,t,n,r){let{puppet:i,arms:a,patted:o}=this,{sun:s,dt:c,game:l}=e,d=(e,t,n=0)=>i.pose.point(`head`,A[0]+n,A[1]+e,A[2]+t),f=this.turnsTo.at,p=Math.cos(f),m=Math.sin(f),h=e=>[t.x+.2*p-e*1.35*m,t.y-1.05*K,t.z-.2*m-e*1.35*p];s.arm?a.R.feels(i,l.time-s.arm.at,(s.arm.lane+s.arm.lanes/2)*u,e.tall?.3:1.2):o&&o.at<2.4?a.R.pats(i,o.at,o.z):s.scene===`out`||s.waking>.955&&!this.isAwake?a.R.finds(i,d(1.12,.05,.1),[n.x+(e.tall||e.inFront?.4:0),.2,n.z+(e.tall||e.inFront?2.7:2.9)],s.scene===`out`?1:b(s.waking,.955,1)*.8,s.scene===`out`?r:0):s.scene===`sitsUp`?(a.R.undresses(i,r,h(1),d(.92,.28,.22),d(.17,.4,.3)),a.L.undresses(i,r,h(-1),null,d(.17,-.4,.3))):X.includes(s.scene)?(a.R.lies(i,h(1),1,this.waves(P(l),1),r,f),a.L.lies(i,h(-1),-1,this.waves(P(l),-1),r,f)):a.R.hide(i),X.includes(s.scene)||a.L.hide(i)}taps({beat:e,sun:t}){return Math.max(0,Math.cos(e*y))**3*b(t.waking,.2,.6)*(.45+.55*this.heard)}putFoot(e,t,n){let{puppet:r}=this;r.j(`foot`).hidden=t<.2;let i=n*.16;e?this.put(`foot`,10.15,C(-.5,.72,t),6.15,-Math.PI+.12,.42-i,-.14,1.45):this.put(`foot`,10.75,C(-.5,.95,t),6.75,-Math.PI/2-.35,.42-i,.16,1.45),r.j(`bigtoe`).rz=n*.55,r.j(`toes`).rz=n*-.35}cover({dt:e,game:t,sun:n,tall:r,inFront:i},a,{full:o},s){let{duvet:c}=this,l=r||i;c.bed.value.set(9.75,l?10.75:12.9,i?-1.5:r?-3.6:a.z+2.2,i?7.5:r?9.4:7.9),c.facesUs.value=+!!l,l?c.chin.value.set(10.5,0,a.z,2.1):c.chin.value.set(a.x,0,a.z+2.5,2),c.uncovered.value=this.slipped.step(this.cosy>0?-.25:n.waking*.75+s*.4,e),c.heaves.value=o,c.aloft.value.copy(this.lift),c.turns.value=this.turnsTo.at,this.stage.light.himself.value.copy(this.face);let{value:d}=c.lifted;d.forEach((n,r)=>{let i=Math.min(...t.zombies.filter(e=>Math.floor(e.z)===r&&e.y>=0).map(({x:e})=>Math.abs(e-ta)));d[r]=n+(+(i<.75)-n)*Math.min(1,e*(i<.75?9:5))});let f=n.arm??null;f?c.pushes.value.set(10.4,(f.lane+f.lanes/2)*u,1,.35):c.pushes.value.w*=Math.exp(-e*4)}shineAlone(e){this.golden??=e?this.stage.puppet(`oversleeper`,1):null;let{golden:t,puppet:n}=this;if(t){t.pose.joints.forEach((e,t)=>Object.assign(e,n.pose.joints[t]));for(let e of oi)t.j(e).hidden=!0;for(let r of ai)e?n.j(r).hidden=!0:t.j(r).hidden=!0;t.dress.glow=this.shine.at*ri}}lightUp({dt:e,game:t,sun:n},r,{full:i}){let{stage:{light:a},puppet:o,duvet:s,springs:c}=this,{scene:l,waking:d}=n;a.sharpTo.value.x=14+this.lift.x,a.sharpTo.value.y=8+this.lift.y,a.sharpFrom.value.z=-4+Math.min(0,this.lift.z);let f=this.shine.step(l===`rises`?.3+.7*(P(t)?.day??0):X.includes(l)?.16:l===`note`?.1*b(r,1,4):0,e);o.dress.glow=this.isAwake?.02:.045+i*.055+d*.04,s.warmth.value=l===`out`?.07:C(.16,.36,d)*(.8+i*.8)+f*.8,s.ember.value.set(this.face.x,this.face.y-.5*K,this.face.z);let p=ci.includes(l)&&l!==`rises`;o.j(`shineL`).hidden=!0,o.j(`shineR`).hidden=c.right.at>.8||!(n.eye||p&&!a.eyesShine);let m=l===`note`||l===`sitsUp`&&r<.8?t.defenders.find(({kind:e})=>e===`cornet`):void 0;m?a.spot.value.set(m.x,m.z*u,si.cornet,1):p&&X.includes(l)&&a.spot.value.set(11.4,3,si.face,.62)}across(e){let{spot:t}=this,n=n=>t.set(n,1.1,-.3).project(e).x,r=n(9),i=9+(1-r)/(n(10)-r),a=m(i-K*.72,9.4,11.6),o=t.set(a,1.1,-.3).project(e).y,s=t.set(a,1.1,-1.3).project(e).y-o,c=m((.86-o)/s-K*.95,0,ea);return{x:a,y:1.1+.5*(1-c/ea),z:-.3-c,yaw:-Math.PI/2-.42,back:.62,loll:-.2}}put(e,t,n,r,i,a,o,s){k(this.puppet,e,[t,n,r],i,a,o,s)}},di={x:11.6,y:1.22,z:2.9,yaw:-Math.PI,back:.74,loll:.1},ea=2.6,ta=9.75,na={off:2,down:2.75},Q={rings:3.3,looksUp:3.65,knows:4.6},ra={keyNear:.62,keyFar:.62,washNear:.34,washFar:.34};function ia({light:e}){let t=Object.keys(ra).map(t=>({now:e[t],least:ra[t],usual:null})),n=0;return{update({dt:e,shot:r}){let i=+(r.at===`queue`);n=e>0?n+(i-n)*Math.min(1,e*3):i;for(let e of t)e.now.value.copy(e.usual??=e.now.value.clone()).multiplyScalar(C(1,e.least,n))}}}var aa={exposure:1.18,bloom:.13,saturation:1.14,vignette:[.42,.4,.46],shadows:[-.002,.004,.006],highlights:[1.03,1,.95]},$=[.46,.84,-.3],oa=n({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y, round_ = atan(d.x, -d.z);
  vec3 c = mix(vec3(.085, .058, .052), vec3(.022, .040, .046), smoothstep(-.2, .7, up));
  /* The wall runs from behind the left round to the far end; he is at 1. */
  float near = exp(-pow((round_ - 1.05) / .75, 2.)), slit = smoothstep(.30, .16, abs(fract(round_ * 3.4 + .2) - .5));
  c += vec3(1., .52, .15) * (.10 + 3.6 * near * slit) * smoothstep(-.08, .02, up) * smoothstep(.62, .30, up) * smoothstep(-1.4, .2, round_) * smoothstep(2.4, 1.9, round_);
  c += vec3(.95, .48, .42) * 1.05 * box(d, normalize(vec3(-.45, .32, 1.)), vec2(.80, .36), .30);
  c += vec3(1., .52, .20) * 2.6 * box(d, normalize(vec3(-1., .25, -.30)), vec2(.14, .10), .05);
  if (withKey) c += vec3(1., .78, .46) * 5.5 * box(d, normalize(vec3(.66, .72, -.10)), vec2(.34, .22), .07);
  else c += vec3(.98, .78, .66) * .55 * box(d, normalize(vec3(-.2, .7, .75)), vec2(.9, .7), .5);
  return c;
}`,backdrop:nt,setHelpers:on,setMotion:`
  if (pattern > 7) {
    float a = -cranked(tide);
    if (pattern == 8) carried(worldAt, a, .115);
    else if (pattern == 9) carried(worldAt, a + 2.1, .13);
    else if (pattern == 10) carried(worldAt, a + 4.2, .14);
    else if (pattern == 11) spin(worldAt, worldNormal, vec2(8.98, .20), a);
    else if (pattern == 12) spin(worldAt, worldNormal, vec2(4.12, .42), a + 2.1);
    else if (pattern == 13) spin(worldAt, worldNormal, vec2(9.12, .74), a + 4.2);
    else if (pattern == 14) { worldAt.x += .55 * sin(tide * .131); worldAt.y += .03 * abs(sin(tide * 1.5708)); }
    else if (pattern == 15) { worldAt.x -= .50 * sin(tide * .131 + .9); worldAt.y += .03 * abs(cos(tide * 1.5708)); }
    else if (pattern == 16) { float s = .018 * sin(time * 1.1 + worldAt.x * 1.7 + worldAt.z * 2.3) * max(4. - worldAt.y, 0.); worldAt.x += s; worldAt.z += s * .6; }
    else if (pattern == 19) spin(worldAt, worldNormal, vec2(9.85, .33), -tide * 1.9);
    else if (pattern == 23) worldAt.y += .022 * abs(sin(tide * 6.2832 + worldAt.x * 23.));
    else if (pattern == 22) spin(worldAt, worldNormal, vec2(floor((worldAt.x - 9.61) / .47) * .47 + 9.845, 1.92), .05 * sin(time * 1.3 + floor(worldAt.x * 2.1)));
  }
  if (struck.x > .5) makeRoom(worldAt, pattern);
  if (struck.z > 0. && pattern > 23 && pattern < 29) turnRound(worldAt, worldNormal, pattern - 24);
  if (struck.y > 0.) strike(worldAt, pattern);
  worldAt = closer(worldAt);`,setShade:`
{
  float breath = .55 + .75 * stirred;
  c *= .80 + .34 * stirred;
  /* Between the mirror and the field the shaft lies on whatever is there. */
  if (n.y > .5 && worldAt.y < .1) c += albedo * shaftColour * inShaft(worldAt, .02) * .42 * (1. - lightGone);
  /* A little comes from the band's side too, or painted things would be holes. */
  float front = clamp(dot(n, normalize(vec3(-.25, .45, .85))), 0., 1.);
  bool painted = pattern >= 8 && pattern <= 10, canvas = pattern > 23 && pattern < 29;
  if (painted || canvas) c += albedo * vec3(.95, .74, .66) * front * (painted ? .42 : .30) * (1. - lightGone);
  if (canvas) {
    /* It hangs before the light, and is thin: his glow comes through, more to his side, and not through a lath. */
    float warm = smoothstep(-2.5, 4.5, worldAt.x), weave = texture(stones, worldAt.xy * 1.4).b, blot = texture(stones, worldAt.xy * .21).r;
    c += albedo * vec3(1.5, .70, .28) * step(.5, made.x - .4) * (.30 + .85 * warm) * (.55 + .5 * weave) * (.6 + .8 * blot) * breath * smoothstep(-.2, .9, worldAt.y) * (1. - lightGone);
    /* Somebody is up in there. */
    c += albedo * made.z * 3.2 * smoothstep(.5, 0., -n.z) * step(.5, struck.z);
  }
  if (pattern == 17) c += albedo * vec3(1.6, .72, .20) * pow(clamp(1. - abs(n.z * step(worldAt.x, 11.8) + n.x * step(11.8, worldAt.x)), 0., 1.), 1.5) * breath * .5 * (1. - lightGone);
  else if (pattern >= 8 && pattern <= 10 || pattern == 14 || pattern == 15) {
    float edge = pow(1. - nv, 2.) * smoothstep(-.4, .5, dot(n, normalize(vec3(.6, .5, -.6))));
    c += vec3(1.5, .72, .20) * edge * breath * .55 * (1. - lightGone);
  }
}`,shadeHelpers:`uniform float stirred;`,key:{from:$,colour:[1.9,1.62,1.3]},warmth:{keyNear:[1,.84,.72],keyFar:[1.25,.92,.56],washNear:[2.35,1.78,1.72],washFar:[1.72,1.98,2.16],turnsAt:[1,8.5]},mist:{colour:[.2,.105,.045],amount:.3,along:[9.8,16],height:[-.8,1.8],puffs:6},set:{light:.85,sky:1,bulbs:15,windows:3},field:{polish:.42,line:[.13,.085,.06],light:1,water:[.02,.04,.05],pools:{colour:[1,.5,.16],at:[[9.6,.2,3.4,.95],[9.8,3.4,2.6,.35],[.1,1.2,2.2,.34],[.2,3.9,2.2,.3]]}},grade:aa,ambience:function(e){var t;let n=lt(e,$,aa),r=[tr(e),function(e){let t=null;return{get breath(){return t?.isSeen&&!t.isAwake?t.snored:null},begin(){t?.goBackToBed()},handle(e){t?.hear(e)},touch:e=>t?.isTickled(e)?`sun`:null,update({dt:n,beat:r,game:i,tall:a,lens:o,shot:s}){let c=i?.sun??null,l=c&&e.puppet(`oversleeper`);t&&(t.isSeen=!!l),c&&i&&l&&(t??=new ui(e,l)).act({dt:n,beat:r,game:i,sun:c,tall:a,lens:o,inFront:s.at===`sunrise`})}}}(e),n,function(e){let{light:t,effects:n}=e,r=Array.from({length:2},()=>new S(2.2,.22)),a=Array.from({length:2},()=>new S(1.6,.45)),o=new Set,s={value:0},c=new d(function(){let e=[],t=[],n=[];for(let r=0;r<2;r++)for(let i of tn){let a=e.length/3;for(let n of[0,.25,.5,.75,1])for(let a of[-1,1])e.push(n,i,a),t.push(r);for(let e=0;e<8;e+=2)n.push(a+e,a+e+1,a+e+3,a+e,a+e+3,a+e+2)}let r=new D;return r.setAttribute(`position`,new l(e,3)),r.setAttribute(`which`,new l(t,1)),r.setIndex(n)}(),new p({glslVersion:i,uniforms:{...t,aside:s},vertexShader:`
uniform vec4 shafts[2];
uniform vec2 shaftSize;
uniform float aside;
in float which;
out vec3 worldAt; out vec2 in2; flat out float layer;
void main() {
  vec4 shaft = shafts[int(which + .5)];
  float t = position.x, far = t * 12.2;
  vec2 way = vec2(-shaft.z, shaft.w), side = vec2(way.y, -way.x);
  /* It leaves the glass as high as that is and comes down to everybody's knees. */
  float high = mix(1.62, .62, smoothstep(0., .75, t));
  vec2 at = shaft.xy + vec2(0., aside * smoothstep(.16, 0., t)) + way * far + side * position.z * shaftSize.x * mix(.80, 1., smoothstep(0., .10, t));
  worldAt = vec3(at.x, position.y * high + .02, at.y); in2 = vec2(position.z, t); layer = position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
  if (abs(shaft.y) > 100. || shaftSize.y <= 0.) gl_Position = vec4(2., 2., 2., 1.);
}`,fragmentShader:nn,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}));c.frustumCulled=!1,c.renderOrder=5,e.build(c);let f=0,m=0,h=t=>{let n=o.has(t)?e.puppet(`mirror`,t):null;if(!n)return null;let{x:r,y:i,z:a}=n,s=n.j(`root`).sy;return{x:r,y:i+en.middle*s,z:a,radius:en.radius*s}},g=({from:e},t)=>{let r=1+Math.random()*9.5,i=(Math.random()*2-1)*E.half*.9,a=Math.random()*(1.4-r*.08);n.particles.add({shape:`glow`,colour:[1.6,1.1,.5],x:e.x-r*Math.cos(t)+i*Math.sin(t),y:.1+a,z:e.z*u+r*Math.sin(t)+i*Math.cos(t),vx:.04-Math.random()*.08,vy:.03-Math.random()*.05,vz:.04-Math.random()*.08,from:.014+Math.random()*.022,to:.02,life:1.8+Math.random()*1.6,gravity:0,drag:0,angle:0,spin:0,light:1,strength:1.1,age:0})},_=e=>{let t=h(e);t&&(n.flash([t.x-.15,t.y,t.z/u],t.radius*.9,[2,1.5,.7],.3),n.glitter([t.x-.2,t.y,t.z/u],8))};return{mirrorAt(e){return[...o].flatMap(t=>{let n=h(t);return n?[{which:t,missedBy:Math.max(0,e(n.x,n.y,n.z)-n.radius)}]:[]}).toSorted((e,t)=>e.missedBy-t.missedBy)[0]??null},begin(){f=0;for(let e of a)e.at=e.speed=0},handle(e){e.type===`mirrorTurns`&&e.seconds===0&&_(e.shaft),e.type===`mirrorTurns`&&r[e.shaft]?.kick(e.seconds>0?1.6:30),e.type===`mirrorRests`&&r[e.shaft]?.kick(-.9)},update({dt:n,time:i,game:c,tall:l,shot:d}){let p=c?.daylight??null,h=c?!p||c.time<p.cloudedUntil:d.at!==`field`,_=et(Math.max(0,t.struck.value.x-1),l);s.value=c?.level.sun?R.aside[l?`tall`:`wide`]:0;let v=p!==null&&!ie(c.sun)&&c.time<p.cloudedUntil;t.shaftColour.value.set(...dt),f+=(+!h-f)*(n>0?Math.min(1,n*5):1),t.shaftSize.value.set(E.half,f<.004?0:f);let y=d.at===`queue`?[]:p?.shafts??[{from:{x:E.behind,z:2.5},to:{x:-1,z:4.1}}];for(let d=0;d<2;d++){let p=y[d],m=t.shafts.value[d];if(!p){m.set(1e3,1e3,1,0),o.delete(d)&&e.puppet(`mirror`,d)?.place(0,-9,0,0);continue}let h=rn(p);m.set(p.from.x,p.from.z*u,Math.cos(h),Math.sin(h));let g=e.puppet(`mirror`,d);if(!g)continue;o.add(d),c?.level.sun?g.place(R.x+_[0],R.y+t.stirred.value*.04+_[1],p.from.z*u+s.value+_[2],Math.PI).size(R.size):g.place(10.12,-.14,p.from.z*u,Math.PI).size(1.2),g.j(`head`).ry=h+z[l?`tall`:`wide`],g.j(`glass`).rz=-.3+r[d].step(0,n)*.14+.03*t.stirred.value;let b=a[d].step(+!!v,n),x=g.j(`cloud`);x.hidden=b<.03,x.size(Math.max(.05,b)),x.y+=.03*Math.sin(i*1.7+d),x.ry=z[l?`tall`:`wide`]*.6,g.dress.tint.setRGB(.06,.05,.05),g.dress.tinted=.97*(1-f)*(1-t.morning.value.z)}if(m-=n,p&&f>.5&&m<0){m=.09;let e=p.shafts[Math.floor(Math.random()*p.shafts.length)];g(e,rn(e))}}}}(e),rt(e),ut(e),function(e){let{x:[t,n],z:[r,a],water:o}=M,s=n-t+6,c=a-r+6,l=new d(new f(s,c).rotateX(-Math.PI/2).translate((t+n)/2,o,(r+a)/2),new p({glslVersion:i,uniforms:e.light,vertexShader:`out vec3 worldAt; void main() { worldAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:tt,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}));return l.renderOrder=3,e.build(l),{update(){l.visible=e.light.struck.value.y>.45}}}(e),(t=new d(function(){let e=[],t=[],n=[];for(let[r,i]of sn){let{x:a,z:o,isEnd:s}=cn(r),c=ln[s?`end`:`back`],l=e.length/3;for(let n of[.1,2.9]){let l=[a-c[0],n-c[1],o-c[2]],u=un[s?`end`:`back`]/Math.hypot(...l);e.push(a,n,o,a+l[0]*u,n+l[1]*u,o+l[2]*u),t.push(0,n,i,r,1,n,i,r)}n.push(l,l+1,l+3,l,l+3,l+2)}let r=new D;return r.setAttribute(`position`,new l(e,3)),r.setAttribute(`at`,new l(t,4)),r.setIndex(n)}(),new p({glslVersion:i,uniforms:e.light,vertexShader:dn,fragmentShader:er,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201})),t.frustumCulled=!1,t.renderOrder=4,e.build(t),{update(){}}),ia(e),ee(e,{x:4.02,y:-.14,z:-.62,size:.8})];return{get grade(){return n.grade},begin(e){for(let t of r)t.begin?.(e)},touch(e){return r.reduce((t,n)=>t??n.touch?.(e)??null,null)},mirrorAt(e){return r.find(e=>e.mirrorAt)?.mirrorAt?.(e)??null},handle(e,t){for(let n of r)n.handle?.(e,t)},update(t){e.light.tide.value=t.beat;for(let e of r)e.update(t)}}},props:[`casserole`,`mirror`],showsTo:10.6,queue:{wide:{yaw:-82,pitch:[9,12],over:2.8},tall:{yaw:-87,pitch:[11,15],over:3}}});export{oa as default};