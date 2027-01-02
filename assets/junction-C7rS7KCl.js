const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./departure-CjoEpWW2.js","./render-C5gFhGLW.js","./index-B-p97MAE.js","./index-DuDaswo8.css"])))=>i.map(i=>d[i]);
import{A as i,Ct as e,H as t,_ as c,ft as n,mt as a,t as o}from"./index-B-p97MAE.js";import{B as s,C as r,D as l,I as u,K as d,M,O,P as m,S,T as g,U,W,Y,at as b,c as p,dt as ee,et as h,l as C,lt as w,rt as T,st as E,tt as D,x,z}from"./render-C5gFhGLW.js";import{t as A}from"./casserole-D5P_7Tfs.js";import{t as j}from"./world-DOc6skV4.js";var te=[[`23:52`,`MORNING`,`ON TIME`],[`00:07`,`BEDFORDSHIRE`,`DUE`],[`00:40`,`FORTY WINKS`,`ON TIME`],[`01:15`,`UP THE STAIRS`,`SOON`],[`02:30`,`LAND OF NOD`,`NEARLY`],[`03:33`,`FIVE MORE MINS`,`ON TIME`],[`04:10`,`GREAT SNORING`,`SOON`],[`05:59`,`MORNING, REALLY`,`HONEST`]],f=-.86,N=6.98,P=[-16,27],F=[-3,21.5],I={first:-1.9,apart:2.75,at:[0,1,4,5,7,8]},ne=-1e3,L={wide:11.5,tall:9.95,queue:13.9},re={wide:7.6,along:6.2},R=`
const float SEAM = ${f.toFixed(2)}, ROUND = ${1.6.toFixed(2)}, MIDDLE = ${1.3.toFixed(2)}, EDGE = ${.64.toFixed(2)}, TRAIN = ${.76.toFixed(2)}, QUARTER = 1.5707963;
float bendAt(float s) { return clamp((s - passing.z + ROUND) / (ROUND + MIDDLE), 0., QUARTER); }
vec3 onLine(float s, float y, float d) {
  float a = bendAt(s), x0 = passing.z - ROUND, over = s - x0;
  if (a <= 0.) return vec3(s, y, SEAM - d);
  vec3 p = vec3(x0 + (ROUND + d) * sin(a), y, SEAM + ROUND - (ROUND + d) * cos(a));
  p.z += max(0., over - QUARTER * (ROUND + MIDDLE));
  return p;
}
/** From the straight line to the bent one. */
vec3 turnedAt(vec3 v, float s) { float a = bendAt(s), c = cos(a), k = sin(a); return vec3(c * v.x - k * v.z, v.y, k * v.x + c * v.z); }
/** And back: s and d of a place on the ground. */
vec2 lineAt(vec2 p) {
  vec2 q = vec2(p.x - passing.z + ROUND, SEAM + ROUND - p.y);
  if (q.x <= 0.) return vec2(p.x, SEAM - p.y);
  if (q.y <= 0.) return vec2(passing.z - ROUND + QUARTER * (ROUND + MIDDLE) - q.y, p.x - passing.z);
  return vec2(passing.z - ROUND + atan(q.x, q.y) * (ROUND + MIDDLE), length(q) - ROUND);
}`,k=`
uniform vec4 passing;
uniform float tide;
${R}
/** What belongs to the first station is not even begun once that is far behind. */
vec4 unlessLeft(vec4 p) { return tide > ${62 .toFixed(1)} ? vec4(2., 2., 2., 1.) : p; }`;function B(e,t,n){let r=n-1.6,i=e-r;if(i<=0)return[e,f-t];let a=Math.min(i/2.9000000000000004,Math.PI/2),o=Math.max(0,i-Math.PI/2*2.9000000000000004);return[r+(1.6+t)*Math.sin(a),.7400000000000001-(1.6+t)*Math.cos(a)+o]}var V={x:1.17,y:1.16,d:.125,wide:2.04,high:.46},ie=` ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:,.`,ae=`
${k}
out vec2 at; out vec3 worldAt;
void main() { at = uv; worldAt = onLine(position.x - tide, position.y, position.z); gl_Position = unlessLeft(projectionMatrix * viewMatrix * vec4(worldAt, 1.)); }`,oe=`
precision highp float;
${x}
uniform sampler2D letters, lines;
uniform float since;
in vec2 at; in vec3 worldAt;
out vec4 result;
void main() {
  if (ink > .5) discard;
  vec2 grid = vec2(at.x * 30., at.y * 3.), cell = floor(grid), in_ = fract(grid);
  vec2 goals = texelFetch(lines, ivec2(cell), 0).rg * 255.;
  float late = step(${3.4.toFixed(1)}, since), t = since - late * ${3.4.toFixed(1)}, goal = late > .5 ? goals.g : goals.r;
  /* Flaps fall one after another until the right one is up, the last letters last. */
  float left = late > .5 && abs(goals.r - goals.g) < .5 ? 0. : max(0., 3. + mod(cell.x * 7. + cell.y * 11., 9.) + cell.x * .2 - t * 13.);
  float now = mod(goal + ceil(left), 40.), falls = fract(-left) * step(.01, left);
  vec2 half_ = vec2(in_.x, in_.y);
  float squash = falls > 0. ? 1. - .8 * sin(falls * 3.14159) * step(.5, in_.y) : 1.;
  half_.y = .5 + (half_.y - .5) / squash;
  float glyph = max(abs(half_.y - .5), 0.) < .5 ? texture(letters, vec2((now + .1 + in_.x * .8) / 40., half_.y)).r : 0.;
  float flap = smoothstep(.0, .06, min(in_.x, 1. - in_.x)) * smoothstep(.0, .08, min(in_.y, 1. - in_.y));
  vec3 c = vec3(.012, .015, .015) * (.4 + flap) * (1. - .7 * smoothstep(.035, .0, abs(in_.y - .5)));
  c += mix(vec3(.95, .80, .52), vec3(1.6, .62, .10), step(22., cell.x)) * glyph * .95;
  result = finished(c * (1. - lightGone), worldAt);
}`;function se({light:e,build:t}){let n=function(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=1280,e.height=48,t.fillStyle=`#fff`,t.font=`bold 37.76px "Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,[...ie].forEach((n,r)=>t.fillText(n,(r+.5)*32,e.height*.54,29.44));let n=new O(e);return n.flipY=!1,n}(),r=new Uint8Array(180),i=new M(r,30,3,d),a={value:0},o=(e,t,n,i)=>[...n].forEach((n,a)=>{r[(e*30+t+a)*2+i]=Math.max(0,ie.indexOf(n))}),s=0,c=()=>{r.fill(0);for(let e=0;e<3;e++){let[t,n,r]=te[(s+e)%te.length];for(let i of[0,1])o(e,0,t,i),o(e,6,n,i),o(e,22,i?`DELAYED`:r,i)}s++,a.value=0,i.needsUpdate=!0};c();let l=new W(V.wide,V.high).translate(V.x,V.y,V.d),m=l.getAttribute(`uv`);for(let e=0;e<m.count;e++)m.setY(e,1-m.getY(e));let S=new U(l,new Y({glslVersion:u,uniforms:{...e,letters:{value:n},lines:{value:i},since:a},vertexShader:ae,fragmentShader:oe,side:2}));return S.frustumCulled=!1,S.renderOrder=2,t(S,n,i),{step(e){a.value+=e,a.value>11&&c()}}}var ce={wide:{x:4.42,z:-.44},tall:{x:-1.72,z:5.05}};function le({puppet:e}){let t=new T(1.1,.6),n=new T(1.6,.7),r=new T(3,.3);return{update(i,a,o,s,c,l){let u=e(`waitingdog`);if(!u)return;u.eyes.step(i);let{x:d,z:M}=ce[s?`tall`:`wide`],O=b(t.step(c===null?0:1,i)),m=Math.max(O,l);u.place(d,0,M,s?-.75:-.45).size(1.36);let S=u.j(`body`),g=Math.sin(a*2.1);S.stretch(1+g*.012+m*.03*Math.abs(Math.sin(o*Math.PI))),u.j(`tail`).ry=m*.75*Math.sin(a*15),u.j(`tail`).rz=E(-.25,.45,m);let U=u.j(`head`);U.ry=n.step(c===null?.35:b((d-c)*.16,-.9,1.1),i),U.rz=E(-.2,.12,m)+g*.015;let W=r.step(l,i);for(let[e,t]of[[`earL`,-1],[`earR`,1]])u.j(e).rx=t*(.1*O+W*(.75+.22*Math.sin(a*21+t))),u.j(e).rz=W*.3;u.face(E(.32,-.1,m),E(.32,-.1,m),m*.01,E(.35,0,m))}}}var H={s:7.42,d:.24,y:.14};function ue({effects:e}){let t=0;return{update(n,r,i){let a=Math.floor(n/2+.5);if(a===t)return;let o=a===t+1;if(t=a,!o||i>.01)return;let[s,c]=B(H.s,H.d,r);e.drip([s,2.1,c/g],H.y),e.later(Math.sqrt((2.1-H.y)*2/7),()=>e.splash([s,H.y+.03,c/g],3,.26))}}}var _=1.28,de=[1.1,.62,.27],et=[.3,.35,.37];function tt({puppet:e,effects:t}){let n=0;return{stand(r,i,a,o){if(!a)return;let s=e(`nightengine`);if(!s)return;let c=B(r+.3*_,1.32,i),l=B(r+3.9*_,1.32,i),u=Math.atan2(c[1]-l[1],l[0]-c[0]);s.place(c[0]-Math.cos(u)*.3*_,-.5,c[1]+Math.sin(u)*.3*_,u).size(_);let d=r-o,M=d/(.27*_),O=s.j(`rod`);for(let e of[`drive0`,`drive1`,`drive2`])s.j(e).rz=-M;for(let e of[`small0`,`small1`,`small2`])s.j(e).rz=-M*1.8;if(O.x=Math.cos(M)*.14,O.y=-Math.sin(M)*.14,Math.abs(d-n)<1.05)return;n=d;let m=B(r+.42*_,1.32,i);t.puff([m[0],1.25,m[1]/g],3,.62,et,[.5,1.5,0]),t.puff([c[0],0,(c[1]+.55)/g],2,.5,de,[.3,.4,.35])}}}var nt=Array.from({length:9},(e,t)=>({s:2.5+t*2.75,y:1.46,d:.29,kind:1})),rt=[3.88,6.62,14.88,20.4].map(e=>({s:e,y:1.34,d:.42,kind:2})),it=[...nt,...rt],at=I.at.map(e=>({s:I.first+e*I.apart,y:1.31,d:.28,kind:1})),v={from:[-8,-1.5],size:[32,8.5]},G=e=>e.toFixed(3),ot=`
precision highp float;
precision highp int;
${p}
${C}
${R}
uniform float lanes, time, stirred;
uniform vec4 sets[3];
uniform vec4 called;
uniform vec3 lamps[6];
uniform float ride, dimmed, nears, welcome;
out vec4 result;

const vec3 STEEL = vec3(.50, .59, .62);
/** What the wet boards hold of the lamps all together, and of the moon once there are none: soft, everywhere, so that a tile is a tile. */
const vec3 LAMPS_ALL_TOGETHER = vec3(.46, .34, .23), RAINY_SKY = vec3(.17, .32, .40), MOON_ALL_OVER = vec3(.30, .41, .56), LANTERN = vec3(1.25, .62, .28);
const float CLEAR = ${.6.toFixed(2)};
float within(float d, float w) { return smoothstep(w, -w, d); }
bool alongTheLanes() { return viewMatrix[0][2] < -.3; }
vec3 wetness(vec2 p) { return textureGrad(caustics, vec2(fract(p.x) * .496 + .002, .5 + fract(p.y) * .496 + .002), dFdx(p) * .5, dFdy(p) * .5).rgb; }

/** How far beside the middle of a track, for all of them; and the way a set leads when it lies over. */
float besideTrack(vec2 tile) { return (fract(tile.y) - .5) * ${g}; }
float besideBranch(vec2 tile, vec4 set) {
  float x = tile.x - set.z;
  if (set.y > -.5 && set.y < lanes - .5) {
    float t = clamp(1. - x, 0., 1.), k = t * t * (3. - 2. * t), slope = 6. * t * (1. - t) * (set.y - set.x) * ${g};
    return x < -.02 || x > 1.02 ? 9. : (tile.y - .5 - mix(set.x, set.y, k)) * ${g} / sqrt(1. + slope * slope);
  }
  /* The loop line: round outside the first or the last lane, and back to the gate. */
  float way = set.y < 0. ? -1. : 1., from = (set.x + .5) * ${g}, to = set.y < 0. ? -${G(t*g)} : lanes * ${g} + ${G(t*g)}, r = abs(to - from) * .5;
  vec2 q = vec2(x - .62, tile.y * ${g} - (from + to) * .5);
  if (q.x > 0.) return q.y * way > 0. ? tile.y * ${g} - to : 9.;
  return length(q) - r;
}

void main() {
  vec2 line = lineAt(worldAt.xz);
  float halt = line.x + nears;
  bool atHalt = line.y > 0. && halt > ${G(F[0])} && halt < ${G(F[1])};
  if (line.y > EDGE || worldAt.z > ${G(N)}) discard;
  bool theirs = line.y > 0.;
  /* The station moves and we do not: its stones, and all of its light. */
  vec2 stone = theirs ? vec2(atHalt ? halt : line.x + tide, SEAM - line.y) : worldAt.xz, lit = theirs ? stone : worldAt.xz + vec2(tide, 0.);
  if (theirs && !atHalt && (stone.x < ${G(P[0])} || stone.x > ${G(P[1])})) discard;

  vec2 tile = vec2(worldAt.x, worldAt.z / ${g}), cell = floor(tile);
  bool field = !theirs && tile.x > 0. && tile.x < 9. && tile.y > 0. && tile.y < lanes;
  vec2 px = fwidth(worldAt.xz), gx = dFdx(worldAt.xz), gy = dFdy(worldAt.xz);
  float w = max(px.x, px.y);

  vec3 worn = wetness(stone * .11), fine = wetness(stone * .43 + .37);
  vec3 albedo, d = vec3(.5, .5, 1.);
  float water;
  if (field) {
    albedo = toLinear(texture(ground, tile * .5).rgb);
    d = texture(detail, tile * .5).rgb;
    water = .72 + .20 * worn.r;
    vec2 q = abs(fract(tile + .5) - .5) * vec2(1., ${g});
    float seam = within(min(q.x, q.y) - .009, w);
    albedo = mix(albedo, lineColour, seam * .9);
  } else if (atHalt) {
    /* White boards, scrubbed by the sea air and by nobody else. */
    float plank = floor(halt / .21), n = fract(sin(plank * 12.99) * 43758.5);
    albedo = vec3(.30, .29, .26) * (.62 + .45 * n) * (1. - .8 * within(abs(fract(halt / .21) - .5) * -.21 + .100, w));
    water = .30 + .5 * smoothstep(.50, .68, worn.r);
  } else {
    /* Flags of the platform, laid across. */
    vec2 slab = stone / vec2(1.15, .72); slab.x += .5 * mod(floor(slab.y), 2.);
    vec2 q = abs(fract(slab + .5) - .5) * vec2(1.15, .72);
    float n = fract(sin(dot(floor(slab), vec2(12.99, 78.23))) * 43758.5);
    albedo = vec3(.020, .025, .027) * (.72 + .5 * n) * (1. - .7 * within(min(q.x, q.y) - .006, w));
    water = .42 + .75 * smoothstep(.44, .62, worn.r);
  }
  albedo *= .90 + .22 * fine.b;
  vec2 tilt = (d.xy - .5) * 1.4 + (fine.rg - .5) * mix(1.6, .5, water);

  /* Painted: the edge, worn by those who did not mind it, and a seam that nobody has ever asked about. */
  float paint = 0.;
  vec3 colour = vec3(.52, .48, .36);
  if (theirs) paint = within(abs(line.y - EDGE + .10) - .055, w);
  else {
    paint = max(within(abs(line.y + .085) - .03, w), within(abs(${G(N)} - worldAt.z - .12) - .055, w));
    float brass = within(abs(line.y + .012) - .012, w);
    albedo = mix(albedo, vec3(.42, .27, .10), brass);
  }

  /* Rails, let in flush; dark beside them, where the flange runs. */
  float steel = 0., groove = 0., isPlate = 0.;
  vec3 leads = vec3(0.);
  if (!theirs && tile.x > 0. && line.y < 0.) {
    float off = tile.y > 0. && tile.y < lanes ? besideTrack(tile) : 9.;
    float rail = abs(abs(off) - ${G(.23)}), seen = smoothstep(.4, 5.4, tile.x);
    steel = within(rail - .016, w) * (.42 + .58 * seen);
    groove = within(rail - .040, w) * (.4 + .45 * seen);
    if (tile.x > 5.5) for (int i = 0; i < 3; i++) {
      vec4 set = sets[i];
      bool isLoop = set.y < -.5 || set.y > lanes - .5;
      if (set.z < 0. || tile.x < set.z - 1. || !isLoop && tile.x > set.z + 1.1 || abs(tile.y - set.x - .5) > 1.6) continue;
      vec2 in_ = abs(tile - vec2(set.z + .5, set.x + .5));
      float plate = within(max(in_.x, in_.y * ${g} - .1) - .485, w);
      if (plate > 0.) {
        /* An iron deck with studs, framed in the yellow and black of all places where nobody should stand. */
        vec2 stud = fract(vec2(tile.x + tile.y * ${g}, tile.x - tile.y * ${g}) * 5.) - .5;
        float rim = max(in_.x, in_.y * ${g} - .1), border = within(abs(rim - .443) - .036, w), stripe = smoothstep(.5 - w * 4., .5 + w * 4., abs(fract((tile.x + tile.y * ${g}) * 3.2) - .5) * 2.);
        albedo = mix(albedo, vec3(.050, .074, .076) + .10 * within(length(stud) - .17, w * 5.), plate);
        albedo = mix(albedo, mix(vec3(.010, .010, .009), vec3(.62, .36, .05), stripe), border * plate);
        water = mix(water, .55, plate);
        isPlate = max(isPlate, plate);
        /* Its lamp shines on it: red where the track runs straight, green once it lies over. */
        vec2 lamp = vec2(tile.x - set.z - .5, (tile.y - set.x - .10) * ${g});
        leads += mix(vec3(1., .07, .03), vec3(.05, 1., .36), step(.97, set.w)) * plate * (.16 * exp(-dot(lamp, lamp) * 3.2) + .05);
      }
      float branch = besideBranch(tile, set), turnout = abs(abs(branch) - ${G(.23)}), over = set.w;
      /* The tongues: two blades that begin at the gate's side of the tile and lie against one way or the other. */
      float t = clamp(set.z + 1. - tile.x, 0., 1.), blade = step(abs(tile.x - set.z - .78), .22) * step(abs(tile.y - set.x - .5), .5);
      float between = mix(off, branch, over), tongue = within(abs(abs(between) - ${G(.23)} + .012) - .024, w) * blade;
      float lies = within(turnout - .017, w) * (1. - blade * .8);
      groove = max(groove, within(turnout - .036, w) * .75);
      steel = max(steel, lies * mix(.62, 1., over));
      steel *= 1. - .75 * blade * within(rail - .014, w) * over;
      steel = max(steel, tongue);
      leads += vec3(.10, 1., .34) * over * max(within(abs(branch) - ${G(.26)}, .05) * .10, max(lies, tongue) * 1.5);
    }
    if (called.y > 0. && (called.x < 0. || abs(tile.y - called.x - .5) < .5)) {
      float comes = smoothstep(6.2, 9.4, tile.x), pulse = .6 + .4 * sin(tile.x * 5. + time * 7.);
      leads += vec3(.12, 1., .36) * called.y * (steel * 1.6 * comes + within(abs(off) - ${G(.23)}, .06) * .13 * comes) * pulse;
    }
    /* The number of the track, at the gate, for whoever looks from here. */
    vec2 at = vec2(tile.x - 9.42, (fract(tile.y) - .5) * ${g});
    vec2 glyph = (alongTheLanes() ? vec2(at.y, -at.x) : at) / vec2(.62, .72);
    if (cell.y >= 0. && cell.y < lanes && max(abs(glyph.x), abs(glyph.y)) < .48) {
      float n = cell.y, up = floor(n / 3.);
      vec2 place = vec2((mod(n, 3.) + glyph.x + .5) / 3., (up + (glyph.y + .5)) / 2.);
      float ink = textureGrad(caustics, .5 + place * .5, (alongTheLanes() ? gx.yx : gx) * .24, (alongTheLanes() ? gy.yx : gy) * .24).r;
      bool calls = called.y > 0. && (called.x < 0. || abs(called.x - cell.y) < .5);
      paint = max(paint, ink * .9);
      if (calls) leads += vec3(.16, 1.1, .40) * ink * called.y * 1.3;
    }
  }
  albedo *= 1. - groove * .75;
  albedo = mix(albedo, colour * (.5 + .7 * fine.b), paint * .85);

  float shadow = theirs || tile.x < -1.6 ? 1. : keyShadow(worldAt, vec3(0., 1., 0.));
  vec3 glow = texture(lightmap, (clamp(lit, vec2(${G(v.from[0])}, ${G(v.from[1])}), vec2(${G(v.from[0]+v.size[0])}, ${G(v.from[1]+v.size[1])})) - vec2(${G(v.from[0])}, ${G(v.from[1])})) / vec2(${G(v.size[0])}, ${G(v.size[1])})).rgb;
  float inStation = smoothstep(${G(P[1]+1)}, ${G(P[1]-5)}, lit.x) * step(nears, -900.);
  if (atHalt) glow = vec3(0.);
  vec3 light = keyAt(worldAt) * mix(.10, 1., shadow) * .55 + glow * glow * 6. * bakedLight * inStation + washAt(worldAt) * .10;
  if (nears > -900.) {
    /* Pools under the paper lanterns: they glide in with them, and come over the seam to us. */
    float beside = (fract((halt - ${G(I.first)}) / ${G(I.apart)} + .5) - .5) * ${G(I.apart)}, far = line.y - .28;
    light += LANTERN * (exp(-(beside * beside * .9 + far * far * (far > 0. ? 2. : .55))) + .42 * exp(-far * far * .055)) * smoothstep(${G(F[0]-.5)}, ${G(F[0]+1.5)}, halt) * (atHalt ? 1.5 : 1.);
  }
  vec3 windows = passingAt(worldAt, vec3(0., 1., 0.));
  vec3 c = albedo * (light + windows * (field ? 2.6 : 1.2)) * .5;
  if (!theirs) {
    /* Warm towards the lamps and the band, cool where only the sky is left. Shadows lie in it, or nobody would stand on anything. */
    vec3 sheen = mix(MOON_ALL_OVER, mix(RAINY_SKY, LAMPS_ALL_TOGETHER, clamp(exp(-max(worldAt.z + .4, 0.) * .30) * .75 + .5 * smoothstep(5., -1., worldAt.x) + .55 * welcome, 0., 1.)), max(inStation, welcome)) * (1. + .35 * welcome) * (1. - lightGone);
    c += albedo * sheen * (field ? 1. : 1.5) * mix(.45, 1., shadow) * (.90 + .20 * fine.g) * CLEAR * (1. - dimmed);
  }

  /* The mirror. Near feet it is sharp; lamps are drawn out towards the eye. */
  vec3 n = normalize(vec3(tilt.x * .05, 1., tilt.y * .05)), v = normalize(eye - worldAt);
  vec2 at = gl_FragCoord.xy / screen;
  vec4 wide = textureLod(mirror, at, 2.);
  float near = clamp(wide.a / max(min(wide.a * 2., 1.), .05) * 2. - 1., 0., 1.);
  vec2 wobble = tilt * vec2(.010, .014) * (.25 + near);
  vec4 m = textureLod(mirror, at + wobble, clamp(.6 + near * 4.5, 0., 4.));
  vec3 beyond = mirrorOf(reflect(-v, n), .22) * .6;
  float gloss = water * (.17 + .9 * fresnel(clamp(dot(n, v), 0., 1.)));
  vec3 seen = m.rgb + beyond * (1. - clamp(m.a * 2., 0., 1.));
  /* The calm part: half as much of the lamps where people stand. */
  float calm = theirs ? 1. : mix(.72, 1., max(smoothstep(.9, -.5, worldAt.z), max(smoothstep(8.9, 9.8, worldAt.x), smoothstep(5.9, 6.6, worldAt.z))));
  vec3 drawn = vec3(0.);
  for (int i = 0; i < 2; i++) {
    float k = (float(i) + .5) / 2.;
    vec3 far = textureLod(mirror, at + vec2(tilt.x * .03 * k, .008 + k * k * .40), 2.8 + k * 2.4).rgb;
    drawn += max(far - .08, 0.) * (1. - k * .8) * 2.5;
  }
  /* Broken up by the ripples it lies in: thin dashes across the way one looks. */
  float dashes = smoothstep(.34, .64, wetness((alongTheLanes() ? stone.yx : stone) * vec2(.16, 1.15) + .21).g);
  drawn *= .50 + .95 * dashes;
  c = c * (1. - gloss) + seen * gloss * mix(.8 + .2 * shadow, 1., .5) + min(drawn * 1.8, 4.) * water * .20 * calm;
  /* The lamps themselves: a bright foot where a mirror has them, and a long broken streak towards whoever looks. */
  for (int i = 0; i < 6; i++) {
    if (lamps[i].z < .5) continue;
    vec2 q = worldAt.xz - lamps[i].xy, way = normalize(eye.xz - lamps[i].xy);
    float along = dot(q, way);
    if (along < -.3 || along > 7. || abs(dot(q, vec2(-way.y, way.x))) > .75) continue;
    float across = abs(dot(q, vec2(-way.y, way.x)) + (fine.r - .5) * .10 * clamp(along, 0., 1.5));
    float narrow = .045 + .040 * clamp(along + .2, 0., 3.), foot = exp(-(across * across + along * along * .35) / .008);
    float streak = smoothstep(-.12, .02, along) * exp(-max(along, 0.) * mix(1.35, .80, calm)) * exp(-across * across / (narrow * narrow)) * (.22 + 1.15 * dashes);
    if (lamps[i].z > 2.5) { across *= .34; streak = smoothstep(-.12, .3, along) * exp(-max(along, 0.) * .42) * exp(-across * across / (narrow * narrow)) * (.15 + 1.1 * dashes); foot = 0.; }
    vec3 tone = lamps[i].z > 2.5 ? vec3(.46, .62, .80) * .62 : lamps[i].z < 1.5 ? vec3(1., .54, .17) * 1.05 : mix(vec3(1.35, .06, .02), vec3(.03, 1.10, .38), stirred) * 1.75;
    c += tone * (foot * 1.3 + streak) * water * calm;
  }
  /* On the tiles it only makes more of what is there, so that light and dark ones stay as far apart as ever. */
  c += windows * water * (field ? .55 * dot(albedo, vec3(.33)) : .10) * (.55 + .9 * dashes);
  c = mix(c, STEEL * (light * .26 + windows * .7 + .10) + seen * .35 + beyond * .7, steel * .88 * (1. - lightGone.x));
  c += leads * .55;
  /* Studs along the seam that nobody has looked at twice: once we are off, they are the lamps along the side of a train. */
  if (!theirs && ride > 0.) {
    vec2 stud = vec2((fract(line.x / 1.2) - .5) * 1.2, line.y + .10);
    float r = dot(stud, stud);
    c += vec3(1., .58, .22) * ride * (3.2 * smoothstep(.0011, .0006, r) + .16 * exp(-r * 9.) + .05 * exp(-r * 1.6));
  }

  if (hand.w > 0. && field) c += selection(tile);
  result = finished(c, worldAt);
}`;function st({floor:e,build:t}){let n=Array.from({length:3},()=>new D(0,0,-1,0)),r=new D,i=Array.from({length:6},()=>new h),a={value:0},o={value:0},s={value:ne},c={value:0},l=new W(38,12).rotateX(-Math.PI/2).translate(3,.0014,2.4),d=new U(l,new Y({glslVersion:u,uniforms:{...e,sets:{value:n},called:{value:r},lamps:{value:i},ride:a,dimmed:o,nears:s,welcome:c},vertexShader:`
out vec3 worldAt; out vec2 light2;
void main() { worldAt = position; light2 = vec2(0.); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:ot}));return d.renderOrder=.5,d.frustumCulled=!1,t(d),{lamps:i,ride:a,dimmed:o,lay(e,t,r){n.forEach((n,i)=>{let a=e?.sets[i];a?n.set(a.lane,a.to===`round`?a.lane===0?-1:r:a.to,a.col,t[i]??0):n.z=-1})},approach(e,t){s.value=e??-1e3,c.value=t},call(e,t){r.set(e,t,0,0)}}}var ct={wide:1.22,tall:1.5};function lt({puppet:e,effects:t}){let n=[0,1,2].map(()=>new T(3.2,.32)),r=new Set;return{begin(){for(let e of n)e.at=0,e.speed=0},handle(e,{points:n}){if(e.type!==`pointsSet`||!n)return;let r=n.sets[e.over??-1];r&&(t.sparks([r.col+.6,.06,r.lane+.5],7,[2.2,1.5,.7],1.5),t.tremble(.012))},update(t,i,a,s){for(let t of r)i?.sets[t]||e(`pointlever`,t)?.place(0,-9,0,0);i?.sets.forEach(({lane:i,col:c},l)=>{let u=e(`pointlever`,l);if(!u)return;r.add(l);let d=a[l],M=n[l];u.place(c+o.col,0,(i+o.lane)*g,s?-Math.PI/2:0).size(ct[s?`tall`:`wide`]),u.j(`arm`).rz=M.step(d,t)*1.71,u.j(`red`).hidden=d>.97,u.j(`green`).hidden=d<=.97})}}}var K=5.4,ut=K*e.junction.bpm/60,dt={wide:{usual:.8,leaving:1.35,onTheWay:.85,arrived:2.1},tall:{usual:.7,leaving:2.3,onTheWay:1.1,arrived:2.5}},en={from:17,whole:4},q={from:.1,until:1.9,back:15,settled:19},tn=[12,40],nn={keyNear:[1.32,1.02,.74],keyFar:[1.12,1.02,1],washNear:[2,1.4,.96],washFar:[1.45,1.35,1.4]},rn={keyNear:[1.16,1.06,.96],keyFar:[.86,1.16,1.56],washNear:[1.55,1.36,1.22],washFar:[1.05,1.42,1.88]},J=a.gathersSpeed-a.jerk,an=e=>{let t=Math.max(0,e-a.jerk);return t<J?ut*t*t/(2*J):ut*(t-J/2)},on=(e,t)=>b(e-t+a.brakes,0,a.brakes),sn=(e,t)=>Math.min(b((e-a.jerk)/J),1-on(e,t)/a.brakes);function y(e,t=1/0){let n=on(e,t),r=t-a.brakes;return n<=0?an(e):an(r)+ut*b((r-a.jerk)/J)*(n-n*n/(2*a.brakes))}var cn=[4.5+y(n.viaduct.from),4.5+y(n.viaduct.until)],ln=[K*17.5,K*78.5];function un({light:e,effects:t}){let n=new T(.85,.42),r=Object.entries(rn).map(([t,n])=>({now:e[t],moonlit:new h(...n),lanternlit:new h(...nn[t]),usual:null})),i=0,o=0,s=1,c=0,l=!0;return{away:0,speed:0,nears:null,welcome:0,get lean(){return n.at},air:dt.wide.usual,begin(){n.at=n.speed=o=0},handle(e){e.type===`departs`&&(l=!1),e.type===`bend`&&(o=1.5,s=e.way,t.tremble(.05))},rest(e,t){this.away=900,this.speed=0,this.nears=e,this.welcome=1,n.at=n.speed=0;for(let e of r)e.now.value.copy(e.usual??=e.now.value.clone()).copy(e.lanternlit).multiplyScalar(E(1,.72,t))},squeal(e){if(!((i+=e)<.16/(.3+this.speed))){i=0;for(let e of[1.4+Math.random(),5.2+Math.random(),8+Math.random()])t.sparks([e,.03,f/g],3,[2.4,1.5,.6],1+this.speed)}},update(e,i,u,d,M){let O=i?.journey??null,m=i?.time??0,S=O?m-O.since:0,g=O?O.arrivesAt-O.since:1/0;this.away=y(S,g),this.speed=sn(S,g),this.nears=Number.isFinite(g)?this.away-y(g,g):null,this.welcome=this.nears===null?0:w(this.nears,-en.from,-en.whole);let{usual:U,leaving:W,onTheWay:Y,arrived:p}=dt[M?`tall`:`wide`];this.air=E(E(E(U,W,w(S,q.from,q.until)),Y,w(S,q.back,q.settled)),p,this.nears===null?0:w(S,g-a.brakes,g-.4)),!l&&this.speed>0&&(l=!0,t.tremble(.06)),this.nears!==null&&e>0&&this.speed>.04&&this.squeal(e),o=Math.max(0,o-e);let ee=O?.bend.isAnnounced?w(m,O.bend.at-a.warning*.7,O.bend.at):0;n.step(o>0?s*.085:ee*.028*(O?.bend.way??1)+Math.sin(this.away*.11)*.003*this.speed,e);let h=this.speed<1?Math.floor(this.away/K):Math.floor(d);h!==c&&e>0&&this.speed>.2&&t.tremble(.007*this.speed),c=h;let C=b((this.away-tn[0])/(tn[1]-tn[0]));for(let e of r)e.now.value.copy(e.usual??=e.now.value.clone()).lerp(e.moonlit,C).lerp(e.lanternlit,this.welcome).multiplyScalar(E(1,.3,u))}}}var dn={s:5.25,y:1.44,d:.3};function er({light:e,build:t}){let n=new l;n.setAttribute(`position`,new m([0,-.02,0,1,.55,0,.8,-.5,0,0,-.02,0,-.8,-.5,0,-1,.55,0],3));let r=new U(n,new Y({glslVersion:u,uniforms:e,side:2,vertexShader:`
uniform float time;
${k}
out vec3 worldAt; out float near;
void main() {
  /* Round and round, and now and then into the glass. */
  float t = time * 2.3, r = .17 + .07 * sin(time * 1.31) + .05 * sin(time * 3.7);
  vec3 c = onLine(${dn.s} - tide + r * cos(t), ${dn.y} + .10 * sin(t * 1.7) + .05 * sin(t * 4.1), ${dn.d} - r * .8 * sin(t));
  vec4 q = viewMatrix * vec4(c, 1.);
  q.xy += vec2(position.x * (.35 + .65 * abs(sin(time * 27.))), position.y) * .048;
  worldAt = c; near = r;
  gl_Position = projectionMatrix * q;
}`,fragmentShader:`
precision highp float;
${x}
in vec3 worldAt; in float near; out vec4 result;
void main() { if (ink > .5) discard; result = finished(vec3(1.5, 1.05, .62) * (1. - lightGone) * smoothstep(.45, .1, near), worldAt); }`}));r.frustumCulled=!1,r.renderOrder=2,t(r)}var X=-.55;function Z(e,t,n,r=.5){let i=Math.round((n-t)/r),a=[],o=[],s=[],c=0,u=e.map(([t,n],r)=>{let i=e[r-1];return c+=i?Math.hypot(t-i[0],n-i[1]):0});for(let n=0;n<=i;n++)e.forEach(([e,i],o)=>{a.push(t+n*r,i,e),s.push(u[o])});let d=e.length;for(let e=0;e<i;e++)for(let t=0;t<d-1;t++){let n=e*d+t;o.push(n,n+d,n+1,n+1,n+d,n+d+1)}let M=new l;return M.setAttribute(`position`,new m(a,3)),M.setAttribute(`across`,new m(s,1)),M.setIndex(o)}var tr=`
${k}
out vec3 worldAt, strip;
uniform bool before;
void main() { strip = position; worldAt = before ? vec3(position.x, position.y, position.z) : onLine(position.x, position.y, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.); if (!before) gl_Position = unlessLeft(gl_Position); }`,nr=`
precision highp float;
${x}
${r}
uniform float time;
uniform bool before;
in vec3 worldAt, strip;
out vec4 result;
float within(float d, float w) { return smoothstep(w, -w, d); }
void main() {
  if (ink > .5) discard;
  /* Beyond the platform's far end lies whatever the line runs through. */
  if (before && worldAt.x > passing.z + 1.04) discard;
  float s = strip.x + tide, d = before ? strip.z - ${(N-.5).toFixed(2)} : strip.z, y = strip.y;
  if (s < ${P[0].toFixed(1)} || s > ${P[1].toFixed(1)}) {
    if (!before) discard;
    /* On the way, what one sees over the front edge: grass and stones, drawn out by our speed, in the light of our own lamps. */
    float streaks = textureLod(caustics, vec2(fract(s * .035) * .496 + .002, .505 + fract(d * 1.3 + y * 2.) * .49), 1.).g;
    vec3 rushing = vec3(.016, .030, .026) * (.3 + 1.5 * streaks) + vec3(.16, .085, .032) * smoothstep(.30, .75, streaks) * exp(-(d - .5) * 1.4);
    result = finished(rushing * (1. - lightGone), worldAt);
    return;
  }
  vec2 grain = textureLod(caustics, vec2(fract(s * .7) * .496 + .002, .505 + fract(d * .7 + y) * .49), 1.).gb;
  float w = max(fwidth(d), fwidth(s));
  vec3 c;
  if (y > ${(-.54).toFixed(2)} && d < 2.) {
    /* The wall below the edge: brick, soot, and a lamp's worth of light on its top. */
    c = vec3(.030, .026, .024) * (.5 + grain.y) * smoothstep(${(-.8500000000000001).toFixed(2)}, 0., y);
  } else {
    float tie = within(abs(fract(s * 1.9) - .5) - .22, .06) * step(abs(d - 1.3), .72), rail = min(abs(abs(d - 1.3) - .36), 9.);
    float stones = smoothstep(.35, .75, grain.x);
    c = mix(vec3(.020, .024, .023) * (.35 + 1.3 * stones), vec3(.030, .023, .018) * (.6 + .6 * grain.y), tie * .8);
    /* Wet steel holds the signals: red and green lie along it. */
    float steel = within(rail - .035, w);
    vec3 lamps = vec3(.95, .10, .05) * exp(-abs(strip.x - 3.3) * .42) + vec3(.06, .85, .38) * exp(-abs(strip.x - 7.3) * .42) + vec3(.9, .48, .16) * exp(-abs(strip.x + 1.5) * .3) + vec3(.10, .14, .15);
    c = mix(c, lamps * (.45 + .75 * grain.y), steel);
    c += lamps * stones * .018;
  }
  /* A train standing here is its own lamp. */
  c += passingColour * passing.x * vec3(.020) * exp(-abs(d - .9) * 2.) * step(passingSpan.x, strip.x) * step(strip.x, passingSpan.y);
  result = finished(c, worldAt);
}`;function rr({light:e,build:t}){let n=t=>new Y({glslVersion:u,uniforms:{...e,before:{value:t}},vertexShader:tr,fragmentShader:nr,side:2}),r=new U(Z([[.64,0],[.64,X],[2.15,X],[2.6,-.2]],-18,24),n(!1)),i=new U(Z([[N,0],[N,X],[N+18,X]],-18,20),n(!0));for(let e of[r,i])e.frustumCulled=!1,e.renderOrder=1.5,t(e)}var ir=2.6,ar={geometry:()=>Z([[ir,-.6],[ir,15]],-18,44,1),vertexShader:`
${k}
out vec3 worldAt, strip;
void main() { strip = position; worldAt = onLine(position.x, position.y, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.); gl_Position.z = gl_Position.w * .99999; gl_Position = unlessLeft(gl_Position); }`,fragmentShader:`
precision highp float;
${x}
${r}
uniform sampler2D painting;
uniform vec4 setLight;
uniform vec3 heaven;
uniform float time;
in vec3 worldAt, strip;
out vec4 result;
void main() {
  if (strip.x + tide > ${(P[1]+4).toFixed(1)}) discard;
  float y = strip.y;
  vec3 c = toLinear(texture(painting, vec2((strip.x + tide * .4) * .052, clamp(.99 - (y + .1) * .30, .01, .99))).rgb) * setLight.y * heaven;
  /* Higher up, low cloud that has the station's lamps in it, and the rain coming out of it. */
  float up = smoothstep(2.2, 4.2, y);
  if (up > 0.) {
    vec2 q = vec2((strip.x + tide * .4) * .030 + time * .0015, y * .055);
    float cloud = textureLod(caustics, vec2(fract(q.x) * .496 + .002, .505 + fract(q.y) * .49), 1.).r * .7 + textureLod(caustics, vec2(fract(q.x * 2.3 + .4) * .496 + .002, .505 + fract(q.y * 2.1) * .49), 1.).r * .3;
    vec3 heavy = mix(vec3(.016, .034, .042), vec3(.052, .088, .098), smoothstep(.34, .68, cloud)) + vec3(.085, .052, .022) * exp(-(y - 2.) * .32) * (.4 + cloud);
    c = mix(c, heavy, up);
  }
  result = vec4(c * (1. - lightGone), .35);
}`},or=`
${k}
out vec3 worldAt, strip;
void main() { strip = position; worldAt = onLine(position.x, position.y, position.z); gl_Position = unlessLeft(projectionMatrix * viewMatrix * vec4(worldAt, 1.)); }`,sr=`
precision highp float;
${x}
uniform float time, slant;
in vec3 worldAt, strip;
out vec4 result;
float chance(vec2 p) { return fract(sin(dot(p, vec2(41.7, 289.1))) * 43758.5453); }
/** One layer of falling lines: columns that each have their own hurry. */
float falls(vec2 p, float wide, float long_, float speed) {
  p.x += p.y * slant;
  float column = floor(p.x / wide), own = chance(vec2(column, long_));
  float y = p.y / long_ + time * speed * (.8 + .4 * own) + own * 17.;
  float drop = floor(y), here = chance(vec2(column, drop));
  float x = abs(fract(p.x / wide) - .5 - (here - .5) * .6) * wide, thin = max(.006, fwidth(p.x) * .55);
  return step(.45, here) * smoothstep(thin, 0., x) * smoothstep(0., .12, fract(y)) * smoothstep(.62, .12, fract(y));
}
void main() {
  if (ink > .5) discard;
  /* It stays behind with the station. */
  float here = smoothstep(${(P[1]+6).toFixed(1)}, ${(P[1]-6).toFixed(1)}, strip.x + tide);
  if (here <= 0.) discard;
  vec2 p = vec2(strip.x + strip.z * 3.1 + tide, strip.y);
  float rain = falls(p, .11, .9, 5.2) + .8 * falls(p + 3.7, .07, .62, 6.6);
  /* It is only there where a lamp finds it. */
  float s = strip.x + tide;
  vec3 light = vec3(.16, .24, .27) + vec3(1., .62, .28) * (exp(-pow((s + 2.4) * .7, 2.)) * 1.2 + .8 * pow(.5 + .5 * cos((s - 2.5) * 2.285), 5.)) * smoothstep(-.4, 1.2, strip.y);
  light += passingColour * passing.x * .16 * step(passingSpan.x, strip.x) * step(strip.x, passingSpan.y) * smoothstep(1.5, .4, strip.y);
  result = vec4(light * rain * here * .75 * (1. - lightGone), 0.);
}`;function cr({light:e,build:t}){let n={value:.06},r=new U((e=>Z([[e,-.5],[e,2.45]],-14,24,1))(.69),new Y({glslVersion:u,uniforms:{...e,slant:n},vertexShader:or,fragmentShader:sr,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}));return r.frustumCulled=!1,r.renderOrder=4,t(r),{slant:n}}var lr=`
uniform float time, thick;
${k}
in vec4 cloud;
out vec2 at; out vec3 worldAt; flat out float fades, own;
void main() {
  float age = fract(time * .11 * cloud.w + cloud.z), size = (.30 + .85 * age) * (.7 + .5 * cloud.w);
  at = position.xy; own = cloud.z * 7.; fades = sin(age * 3.14159) * thick;
  worldAt = onLine(cloud.x - tide + .3 * sin(time * .3 + own), -.42 + age * 1.15, .74 + cloud.y * .35);
  vec4 q = viewMatrix * vec4(worldAt, 1.);
  q.xy += position.xy * vec2(1.35, .8) * size;
  worldAt.y += position.y * .5 * size;
  gl_Position = projectionMatrix * q;
}`,ur=`
precision highp float;
${x}
uniform float time;
in vec2 at; in vec3 worldAt; flat in float fades, own;
out vec4 result;
void main() {
  if (ink > .5) discard;
  float n = textureLod(caustics, vec2(fract(at.x * .13 + own * .37) * .496 + .002, .505 + fract(at.y * .13 - time * .012 + own * .11) * .49), 2.).r;
  float r = length(at) + (n - .5) * 1.1, a = smoothstep(.95, .1, r) * fades;
  if (a < .004) discard;
  vec3 c = vec3(.10, .13, .135) + passingColour * passing.x * .62 * smoothstep(1.1, -.3, worldAt.y) * (.5 + .8 * smoothstep(.5, -.6, at.y));
  a *= .52;
  result = vec4(c * (1. - lightGone) * a, a);
}`;function dr({light:e,build:t}){let n=new s,r={value:1};n.setAttribute(`position`,new m([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`cloud`,new z(new Float32Array(Array.from({length:9},(e,t)=>[-3+t*2.7,t*.618%1,t*.37%1,.7+t*.7548%1*.6]).flat()),4)),n.instanceCount=9;let i=new U(n,new Y({glslVersion:u,uniforms:{...e,thick:r},vertexShader:lr,fragmentShader:ur,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}));return i.frustumCulled=!1,i.renderOrder=3,t(i),{update(e,t,n){r.value+=((t?1:.38)-r.value)*Math.min(1,e*.8),i.visible=n<30}}}var ei=`
${R}
void layAlong(inout vec3 p, inout vec3 n) {
  float s = max(p.x - tide, -40.);
  n = turnedAt(n, s);
  p = onLine(s, p.y, SEAM - p.z);
}`,ti=.6*9,ni=`
uniform float mirrored;
${k}
in float across;
out vec3 worldAt, strip, away; out float round_;
void main() {
  strip = position; round_ = across;
  worldAt = onLine(position.x, position.y, position.z);
  away = turnedAt(vec3(0., 0., -1.), position.x);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt.x, mirrored > .5 ? -worldAt.y : worldAt.y, worldAt.z, 1.);
}`,ri=`
precision highp float;
precision highp int;
${x}
${S}
uniform float time, mirrored, head, inside, rush;
in vec3 worldAt, strip, away; in float round_;
out vec4 result;
const vec3 GREEN = vec3(.010, .052, .036), CREAM = vec3(.50, .40, .24), GOLD = vec3(.62, .36, .10);
float within(float d, float w) { return smoothstep(w, -w, d); }
float boxed(vec2 p, vec2 half_, float r) { vec2 q = abs(p) - half_ + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float chance(float n) { return fract(sin(n * 12.9898 + 4.1) * 43758.5453); }
void main() {
  if (ink > .5) discard;
  float u = strip.x - head - ${5.5.toFixed(2)}, y = strip.y;
  if (u < 0. || u > ${(ti*6).toFixed(2)}) discard;
  float car = floor(u / ${ti.toFixed(2)}), x = u - car * ${ti.toFixed(2)}, edge = min(x, ${ti.toFixed(2)} - x);
  vec3 v = normalize(eye - worldAt), side = vec3(-away.z, 0., away.x);
  float w = max(fwidth(strip.x), fwidth(round_)) * .8;
  bool roof = round_ > ROOF_FROM;
  if (roof && edge < .06) discard;
  float number = floor(u / ${.6.toFixed(2)}), slot = fract(u / ${.6.toFixed(2)}) - .5;
  bool between = x < .3 || x > ${5.1.toFixed(2)};
  /* Eight windows stand in the middle of a carriage; the pattern on the floor goes by the same steps. */
  float shifted = x - .3, pane = floor(shifted / ${.6.toFixed(2)}), across = (fract(shifted / ${.6.toFixed(2)}) - .5) * ${.6.toFixed(2)};
  vec3 c;
  if (roof) {
    /* Wet roof: the sky in it, ribs, and light that comes up between the carriages. */
    float up = (round_ - ROOF_FROM) / (ROOF_TO - ROOF_FROM);
    vec3 n = normalize(-away * (1.1 - up * 1.6) + vec3(0., .55 + up, 0.));
    c = vec3(.018, .024, .024) * (.7 + .3 * within(abs(fract(x / .9) - .5) - .47, .02));
    c += mirrorOf(reflect(-v, n), .35) * (.10 + .5 * fresnel(clamp(dot(n, v), 0., 1.)));
    c += passingColour * .035 * exp(-up * 9.);
  } else if (edge < .10) c = vec3(.006) + vec3(.02, .012, .004) * within(abs(fract(y * 9.) - .5) - .2, .1);
  else {
    vec2 q = vec2(across, y - .70);
    float hole = boxed(q, vec2(.235, .31), .06), frame = within(abs(hole - .014) - .014, w);
    bool open = !between;
    /* The paint: bottle green, lined in gold, wet. */
    vec3 paint = mix(GREEN, GREEN * .5, smoothstep(.12, -.3, y));
    float lining = within(abs(y - .30) - .010, w) + within(abs(y - 1.06) - .010, w) + .6 * within(abs(y - 1.12) - .005, w);
    paint = mix(paint, GOLD * .55, min(1., lining));
    paint = mix(paint, vec3(.012), within(y + .02, w));
    vec3 n = -away;
    float lamps = .55 + .45 * cos((strip.x + tide - 2.5) * 2.285);
    c = paint * (vec3(1., .66, .36) * lamps * 1.5 * smoothstep(-.2, 1., y) + .35);
    c += mirrorOf(reflect(-v, normalize(n + vec3(0., .12 * sin(x * 40.) * .15, 0.))), .28) * (.03 + .5 * fresnel(clamp(dot(n, v), 0., 1.)));
    c = mix(c, GOLD * (.35 + .55 * lamps), open ? frame : 0.);
    if (open && hole < .0) {
      /* Into the compartment: what is further in moves less. */
      float deep = max(dot(v, n), .2);
      vec2 slide = vec2(dot(v, side), v.y) / deep * .055, at = (q - slide) / vec2(.47, .62) + .5;
      float which = mod(floor(chance(car * 8. + pane + 3.) * 32.) + pane * 5. + car * 3., 32.);
      vec2 cellAt = clamp(vec2(at.x, 1. - at.y), .015, .985);
      /* Somebody breathes; the train rocks them all a little. */
      cellAt.y = clamp(cellAt.y + .007 * sin(time * 1.6 + which) * step(cellAt.y, .98), .015, .985);
      vec2 place = (vec2(mod(which, 8.), floor(which / 8.)) + cellAt) / vec2(8., 4.) * vec2(1., .5);
      vec3 room = textureGrad(caustics, place, dFdx(at) * vec2(.125, .125), dFdy(at) * vec2(.125, .125)).rgb;
      room *= room;
      float own = .78 + .44 * chance(which + car * 7.);
      c = room * vec3(1.18, 1., .82) * inside * own * smoothstep(0., -.035, hole);
      c += vec3(1., .60, .24) * .30 * inside * own * smoothstep(.30, -.25, q.y - .25 + .4);
    }
    /* Faster than one can look, windows are one band of light. */
    c = mix(c, mix(paint * 1.2, vec3(1., .52, .19) * inside * .38, within(abs(y - .70) - .22, .06)), rush);
    if (between && rush < .9) {
      /* A door, with a pane of its own and a brass handle. */
      float d = edge - .20;
      c = mix(c, vec3(.004), within(abs(abs(d) - .085) - .006, w));
      float small = boxed(vec2(d, y - .78), vec2(.052, .17), .02);
      c = mix(c, vec3(1., .55, .2) * inside * .55, within(small, w));
    }
  }
  if (mirrored > .5) { if (worldAt.y < .01) discard; result = vec4(c * 1.5, clamp(worldAt.y * .25, 0., .5) + .5); return; }
  vec4 done = finished(c, worldAt);
  result = done;
}`,Q=[[.76,-.5],[.76,1.2],[.73,1.22],[.75,1.27],[.88,1.4],[1.08,1.5],[.76+.6,1.55],[1.71,1.5],[1.86,1.3]],ii=e=>Q.slice(1,e).reduce((e,[t,n],r)=>e+Math.hypot(t-Q[r][0],n-Q[r][1]),0);function ai({light:e,build:t,reflect:n}){let r=Z(Q,-18,24),i={value:0},a={value:1.7},o={value:0},s=ri.replaceAll(`ROOF_FROM`,ii(3).toFixed(3)).replaceAll(`ROOF_TO`,ii(Q.length).toFixed(3)),c=t=>{let n=new U(r,new Y({glslVersion:u,uniforms:{...e,head:i,inside:a,rush:o,mirrored:{value:t}},vertexShader:ni,fragmentShader:s,side:2}));return n.frustumCulled=!1,n},l=c(0),d=c(1);return l.renderOrder=1.5,t(l),n(d),{stand(e,t,n){i.value=e,o.value=t,a.value=1.7*(1+n*.5),l.visible=d.visible=e<24&&e+37.9>-18}}}var oi=9,si=25,$=-12.6,ci=-56.9,li=4.4,ui=9,di=7.5,ea=16,ta=7,na=1.2,ra=5.5,ia=2.6,aa=[2.5,8],oa=[.7,1.7],sa=.5,ca=1.2,la=2,ua=4,da=class{front=$;speed=0;doing=`stands`;since=0;waits=1/0;stood=0;isDue=!1;isClosed=!1;flood=0;begin(e=!1){this.go(e?`away`:`stands`),this.front=e?ci:$,this.speed=0,this.waits=1/0,this.isDue=!1,this.isClosed=e,this.flood=0}handle(e,t){e.type===`departs`?(this.go(`left`),this.stood=this.front):e.type===`arrivesSoon`?this.close():this.isClosed||(e.type===`expressSoon`||e.type===`waveSoon`&&e.flag&&!t.express?this.arrive(e.type===`expressSoon`?17:ta):e.type===`wave`&&e.wave<=1&&this.doing===`stands`&&!t.express&&this.go(`leaves`))}get hurry(){return w(this.speed,...aa)}get flow(){return w(this.speed,...oa)}get isHere(){return this.doing!==`away`}go(e){this.doing=e,this.since=0}arrive(e){this.waits=e,this.doing===`away`?this.pullIn():this.doing!==`arrives`&&(this.isDue=!0),this.doing===`stands`&&this.go(`leaves`)}close(){this.isClosed=!0,this.isDue=!1,this.doing!==`away`&&this.doing!==`leaves`&&this.go(this.doing===`arrives`&&this.front>oi?`away`:`leaves`)}pullIn(){this.isDue=!1,this.go(`arrives`),this.front=si}step(e,t,n){let r=this.front,i=this.isDue&&(this.doing===`leaves`||this.doing===`through`);if(this.since+=i?e*ua:e,this.doing===`arrives`){let e=1-b(this.since/li);this.front=$+37.6*e**2.1,e<=0&&this.go(`stands`)}else if(this.doing===`leaves`){let e=this.isClosed?ia:n>0?ra:ui;this.front=$+(ci-$)*b(this.since/e)**2.3,this.since>=e&&this.go(`away`)}else this.doing===`left`?(this.front=this.stood-n,this.front<=ci&&this.go(`away`)):this.doing===`through`?(this.front=si-this.since*di,this.front<=ci&&this.go(`away`)):this.doing===`stands`&&t&&this.since>(n>0?na:this.waits)?this.go(`leaves`):this.doing===`away`&&this.isDue?this.pullIn():this.doing===`away`&&n===0&&this.since>ea&&(this.front=si,this.go(`through`));let a=this.doing===`arrives`&&this.front<oi||this.doing===`stands`&&this.flood>.99&&this.since<ca;this.flood=b(this.flood+(a?e/sa:-e/la)),e>0&&(this.speed=Math.abs(this.front-r)>20?0:(r-this.front)/e)}},eo=[.75,.68,.62],to=[1,.36,.06],no={usual:3,flood:6.4},ro={usual:.33,flood:.13},io=j({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y;
  vec3 c = mix(vec3(.030, .036, .034), vec3(.085, .125, .135), smoothstep(-.1, .9, up));
  /* The roof: panes between ribs. */
  if (up > .12) {
    vec2 at = d.xz / up * 1.6;
    float ribs = min(smoothstep(.02, .07, abs(fract(at.x) - .5)), smoothstep(.01, .035, abs(fract(at.y * .5) - .5)));
    c *= mix(.30, 1.25, ribs) * mix(.4, 1., smoothstep(.12, .4, up));
  }
  float turn = atan(d.x, -d.z), behind = smoothstep(1.25, .9, abs(turn));
  float panes = smoothstep(.36, .30, abs(fract(turn * 7.) - .5));
  c += vec3(1., .55, .20) * 2.6 * behind * smoothstep(.02, .06, up) * smoothstep(.24, .19, up) * (.18 + .82 * panes);
  c += vec3(1., .50, .18) * 5. * box(d, normalize(vec3(-1., .30, -.35)), vec2(.18, .14), .05);
  c += vec3(1., .10, .05) * 3.4 * box(d, normalize(vec3(.75, .42, -.9)), vec2(.05, .05), .03);
  c += vec3(.10, 1., .42) * 2.6 * box(d, normalize(vec3(1., .34, .25)), vec2(.06, .06), .03);
  c += vec3(1., .66, .36) * 1.25 * box(d, normalize(vec3(-.35, .35, 1.)), vec2(.80, .30), .30);
  if (withKey) c += vec3(1., .88, .70) * 6. * box(d, normalize(vec3(-.42, .82, .36)), vec2(.36, .22), .06);
  else c += vec3(1., .80, .58) * .62 * box(d, normalize(vec3(-.2, .7, .75)), vec2(.9, .7), .5);
  return c;
}`,backdrop:ar,setHelpers:ei,setMotion:`
  if (pattern == 9) { float breath = sin(time * 1.35), wakes = smoothstep(.10, .55, tide); worldAt.y += .014 * breath * (1. - wakes) + .15 * wakes + .02 * wakes * sin(time * 17.); worldAt.z += .006 * breath + .05 * wakes; }
  else if (pattern == 13) surface4.z *= mix(1., .16, stirred);
  else if (pattern == 14) surface4.z *= mix(.12, 1., stirred);
  /* The glass of the roof: from the front it would lie over the far end of the line like a lid, so there it ends at its beam. */
  if (pattern == 15 && viewMatrix[0][2] > -.3) worldAt.z = mix(worldAt.z, max(worldAt.z, -1.45), smoothstep(-.3, .5, worldAt.x - tide - passing.z + ROUND));
  if (pattern > 7) layAlong(worldAt, worldNormal);`,setShade:`
{
  c += albedo * passingAt(worldAt, n) * .5;
}`,key:{from:[-.42,.82,.36],colour:[3.2,3,2.75]},warmth:{keyNear:[1.12,.8,.52],keyFar:[.72,.9,1.04],washNear:[1.8,1.22,.74],washFar:[.92,1.15,1.3],turnsAt:[.5,8.5]},mist:{colour:[.13,.15,.14],amount:.3,along:[9.8,16],height:[-1,2.2],puffs:5},set:{light:.8,sky:1.3,bulbs:16,windows:3},field:{isOwn:!0,polish:1,line:[.13,.16,.155],light:1.2,water:[.02,.05,.06]},grade:{exposure:1.14,bloom:.11,saturation:1.12,vignette:[.42,.46,.5],shadows:[-.004,.001,.008],highlights:[1.03,1,.97]},ambience:function(e){let{light:t}=e,n=st(e),r=ai(e),a=new da,o=un(e),s=tt(e),l=dr(e),u=se(e),d=lt(e),M=le(e),O=ue(e),m=A(e,{get x(){return 6.45-o.away},y:0,z:-1.14,size:.8});rr(e),cr(e),er(e);let S=null,U=!1,W=async()=>{S=await(await i(async()=>{let{country:e}=await import(`./departure-CjoEpWW2.js`);return{country:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).country(e)},Y=!1,b=!1,p=0,h=!1,C=(t,{level:{journey:n}})=>{if(t.type===`waveSoon`&&n&&t.wave===n.departs)Y=!0;else if(t.type===`departs`)Y=!1;else if(t.type===`arrives`){b=!0;for(let t of[.6,3.2,5.9,8.4])e.effects.puff([t,.05,(f+.1)/g],5,.55,eo,[0,.5,.7])}},w=null,T=0,D=0;return t.passingColour.value.set(...to),{get lean(){return o.lean},get air(){return o.air},begin(e){a.begin(e),d.begin(),o.begin(),w=null,Y=!1,h=e,b=e,p=0},handle(e,t){a.handle(e,t),d.handle(e,t),o.handle(e),C(e,t)},update(e){let{dt:i,time:g,beat:C,game:x,tall:z,shot:A}=e,j=A.at===`queue`?L.queue:z?L.tall:L.wide,te=x?.lanes??5;(x?.level.journey||h)&&!U&&(U=!0,c(`the country`,W));let f=+(A.at===`queue`);D=i>0?D+(f-D)*Math.min(1,i*3):f,w=w===null||i===0?j:w+(j-w)*Math.min(1,i*5),h&&S?o.rest(L.tall-w,D):o.update(i,x,Math.max(D,a.flood*.5),C,z);let{away:N,speed:F,nears:I,welcome:ne}=o;t.tide.value=N,t.sharpFrom.value.z=-1.35,t.sharpTo.value.x=Math.max(t.sharpTo.value.x,j+1.3),a.step(i,x?.status===`playing`,N),p+=(+!!b-p)*Math.min(1,i*3),S?.update(F,o.lean,z||A.at===`queue`,I,C,p),n.approach(I,ne);let{front:R,hurry:k}=a;r.stand(R,k,a.flood),s.stand(R,w,R>P[0]&&R<24,N),t.passing.value.set(E(no.usual,no.flood,a.flood),R+5.5,w,.6),t.passingSpan.value.set(R+5.5,R+37.9,a.flow,E(ro.usual,ro.flood,a.flood));let V=function(e,t){return e?.sets.map((n,r)=>{let{over:i,coming:a}=e,o=+(i===r);return a?E(o,+(a.over===r),ee((t-a.since)/Math.max(.01,a.at-a.since))):o})??[]}(x?.points??null,x?.time??0);n.lay(x?.points,V,te),n.call(Y?-1:x?.express?.lane??0,Y||x?.express?1:0),d.update(i,x?.points??null,V,z),T+=(+(a.speed>.2)-T)*Math.min(1,i*6),t.stirred.value=T,l.update(i,a.isHere,N),u.step(i),M.update(i,g,C,z&&A.at===`field`,a.speed>.2&&R<24?R:null,F),m.update(e),O.update(C,w,N),function(e,t,n,r,i,a){let o=a?n+6.5:5,s=[...it.map(e=>({...e,s:e.s-r})),...i===null?[]:at.map(e=>({...e,s:e.s-i}))].map(e=>({...e,off:Math.abs(e.s-o)})).sort((e,t)=>e.off-t.off);r>34&&s.unshift({s:a?n+re.along:re.wide,y:.86,d:1.04,kind:3,off:0}),e.forEach((e,r)=>{let{s:i,y:a,d:o,kind:c,off:l}=s[r],[u,d]=B(i,o,n),M=a/(a+t.y);e.set(u+(t.x-u)*M,d+(t.z-d)*M,l<11?c:0)})}(n.lamps,t.eye.value,w,N,I,z||A.at===`queue`),n.ride.value=F,n.dimmed.value=a.flood*.5}}},props:[`nightengine`,`pointlever`,`waitingdog`,`casserole`],asleep:{wide:{yaw:-82,pitch:[16,20],over:3.3},tall:{yaw:-86,pitch:[21,25],over:3.7}},queue:{wide:{yaw:-80,pitch:[9,12],over:2.7},tall:{yaw:-86,pitch:[19,24],over:3.2}}});export{R as a,k as c,io as default,cn as i,P as l,ln as n,re as o,K as r,ne as s,Z as t};