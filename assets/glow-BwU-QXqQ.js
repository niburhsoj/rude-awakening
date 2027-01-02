import{t as w}from"./casserole-D5P_7Tfs.js";import{$,B,D as nt,I as i,P as a,Q as o,R as s,T as c,U as l,V as u,W,Y,Z,at as m,dt as h,et as g,j,k as v,lt as y,ot as b,rt as x,st as S,ut as C,x as e,z}from"./render-XTDUIy1n.js";import{z as E}from"./index-CwmjHh_1.js";import{t as D}from"./BufferGeometryUtils-BALJycRH.js";import{n as t,t as ee}from"./hung-L93CKCk0.js";import{t as n}from"./world-DOc6skV4.js";var A=.45,_=.62,M={round:14,out:[1,4.5],in:[6,9.5],wind:.24},N=class{weather={comes:{value:0},still:{value:0},gust:{value:-1}};run=0;blow=new x(.75,.42);told=new x(.5,.7);idle=0;get now(){return this.blow.at}begin(){let{comes:e,still:t,gust:n}=this.weather;this.blow.at=this.blow.speed=this.told.at=this.told.speed=e.value=t.value=0,n.value=-1}step(e,t,n){let{comes:r,still:i,gust:a}=this.weather,o=(e?.wind??(t?0:this.asleep(n)))/A,s=e?.isAnnounced?e.next:null;this.blow.step(o,n),r.value=this.told.step(s&&!o?s.phase===`out`?-.62:_:0,n),this.run-=this.blow.at*n*(this.blow.at<0?1.5:1.1);let c=+(e?.phase===`silence`);i.value+=(c-i.value)*Math.min(1,n*(c?1.1:5)),e?.isLast&&e.phase===`out`?a.value=Math.max(0,a.value)+n:a.value>=0&&(a.value+=n)}asleep(e){this.idle=(this.idle+e)%M.round;let t=([e,t])=>this.idle>e&&this.idle<t;return t(M.out)?-M.wind:t(M.in)?M.wind:0}},P=[[8,1.16,-.8,1.65],[10.22,1.17,6.52,1.35]],F={y:1.47,asideX:.28,nearer:.72},I={from:-.58,to:.62,long:1.16},te=[[-1.6,-.8],[4.16,-.8],[6.08,-.8],[9.85,-.8],[9.88,0]],ne=[[-1.72,1.9,-1.15],[3.02,1.75,-1.12],[9.72,1.55,-1.08],[10.05,1.7,6.6]],re={sock:0,plain:1,stripes:2,towel:3},ie=class{rows={position:[],held:[],cut:[],one:[],other:[]};index=[];chance=0;add(e,t,n=!1){let r=this.rows.position.length/3,i=t[0].length,a=this.chance=(this.chance+.618)%1;for(let n of t)for(let t of n)this.rows.position.push(...t),this.rows.held.push(...e.at,e.long),this.rows.cut.push(e.weight,a,re[e.print],+!!e.pegged),this.rows.one.push(...e.one),this.rows.other.push(...e.other);for(let e=0;e+1<t.length;e++)for(let t=0;t<(n?i:i-1);t++){let n=r+e*i+t,a=r+e*i+(t+1)%i;this.index.push(n,n+i,a,a,n+i,a+i)}}get geometry(){let e=new nt,t={position:3,held:4,cut:4,one:3,other:3};for(let n of Object.keys(t))e.setAttribute(n,new a(this.rows[n],t[n]));return e.setIndex(this.index)}},L=e=>Array.from({length:e+1},(t,n)=>n/e),R=(e,t)=>L(e).map(e=>{let[n,r]=t(e);return[[e,n,0],[e,(n+r)/2,0],[e,r,0]]}),ae=`
in vec4 held, cut;
in vec3 one, other;
uniform float time, stirred, comes, sways, still, gust;
/** The washing at the gate: the middle of its row across the lanes, how fast it runs there, and 1 when there is any. */
uniform vec3 pulled;
float fromBehind() { vec3 b = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); return smoothstep(-.4, -.8, b.x / length(b.xz)); }
out vec3 worldAt; out vec2 cloth; flat out vec3 first, second; flat out float print;
void main() {
  /* The far end knows first. What is told of it comes in tugs. */
  float air = stirred + comes * (cut.w > .5 ? 1. : smoothstep(3., 8., held.x)) * (.80 + .20 * sin(time * 8.4)), hard = abs(air), t = position.x;
  /* The last breath takes the ribbons on our ropes with it, one after another. */
  float gone = max(0., gust - .7 - cut.y * 2.6) * step(1.45, held.y) * (1. - cut.w);
  float lean = (cut.w > .5 ? .50 * air / (1. + .55 * hard) + .03 * hard * sin(time * 17. + cut.y * 20.) : atan(air * mix(3.4, .85, cut.x))) + sways * 2.;
  float wave = sin(t * 5.2 - time * (7. + 5. * hard) + cut.y * 6.28) * (.02 * (1. - still) + .16 * min(hard, 1.3)) * t * mix(1.3, .45, cut.x);
  float a = lean * (1. - .10 * t) + wave;
  vec2 along = vec2(sin(a), -cos(a)), square = vec2(cos(a), sin(a));
  float open = cut.z < .5 ? mix(.62, 1., min(hard * 1.4, 1.)) : 1.;
  vec3 p = held.xyz + vec3(along * held.w * t, 0.);
  if (cut.w > .5) {
    /* Across the lane for whoever looks along it; turned to the audience for whoever looks from the side. */
    vec3 row = normalize(mix(vec3(.99, 0., -.12), vec3(0., 0., 1.), fromBehind()));
    float hurry = min(abs(pulled.y) * .35, 1.), trails = pulled.y / (1. + .22 * abs(pulled.y)), belly = sin(t * 3.14) * cos(position.y * 7.) * air * .30;
    p = vec3(${E.toFixed(2)} + ${F.asideX} * (1. - fromBehind()), held.y, pulled.x + ${F.nearer} * (1. - fromBehind())) + row * (held.x + position.y) + vec3(along * held.w * t, 0.) + vec3(belly, 0., 0.);
    /* On its way it trails behind, and the long johns run. */
    p.z -= trails * .17 * t * t;
    p.y += abs(trails) * .05 * t;
    p.x += sin(time * 24. + cut.y * 40.) * .26 * t * hurry + .02 * sin(time * 1.9 + held.x * 9.) * t * (1. - still);
    p.y -= (1. - pulled.z) * 40.;
  } else p += vec3(square * position.y * open, position.z * open + .10 * sin(time * 2.7 + t * 3. + cut.y * 9.) * t * (.3 * (1. - still) + hard));
  p += gone * vec3(-2.6 - gone * 3.2, .9 - gone * .15 + .5 * sin(gone * 5. + cut.y * 9.), -.5 + .6 * cos(gone * 4.));
  worldAt = p; cloth = vec2(t, position.y); first = one; second = other; print = cut.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,oe=`
precision highp float;
${e}
in vec3 worldAt; in vec2 cloth; flat in vec3 first, second; flat in float print;
out vec4 result;
void main() {
  vec3 n = normalize(cross(dFdx(worldAt), dFdy(worldAt))), v = normalize(eye - worldAt);
  if (dot(n, v) < 0.) n = -n;
  float w = fwidth(cloth.x) * 1.5 + .001;
  vec3 dye = first;
  if (print < .5) dye = mix(first, second, smoothstep(-w * 5., w * 5., abs(fract(cloth.x * 2.5) - .5) - .25));
  else if (print > 1.5 && print < 2.5) dye = mix(first, second, smoothstep(.06, -.06, abs(fract(cloth.y * 15.) - .5) - .16));
  else if (print > 2.5) { vec2 q = abs(vec2(cloth.y / .165, cloth.x * 2. - 1.)); dye = mix(first, second, max(smoothstep(.09, .05, abs(q.x - .72)), smoothstep(.06, .03, abs(q.y - .82)))); }
  float nl = dot(n, keyDirection);
  /* Thin: what shines on one side is seen on the other. */
  vec3 light = keyAt(worldAt) * (max(nl, 0.) + .35 * max(-nl, 0.)) * .8 + texture(wash, n).rgb * washAt(worldAt) + burnersAt(worldAt, n) * .8 + burnersAt(worldAt, -n) * .8;
  vec3 c = dye * light * .62;
  if (print < .5) c += dye * .20;
  c += vec3(.30, .42, .85) * pow(1. - clamp(dot(n, v), 0., 1.), 3.) * .3 * (1. - lightGone);
  result = finished(c, worldAt);
}`;function se({light:e,build:t},n,r){let a=new l(function(){let e=new ie;for(let[t,n,r,i]of P)e.add({at:[t,n,r],long:i,weight:.12,pegged:!1,print:`sock`,one:[1,.2,.035],other:[1,.8,.58]},L(18).map(e=>L(13).map(t=>{let n=.235*(1-.52*e),r=t*Math.PI*2;return[e,n*Math.cos(r),n*Math.sin(r)]})));let t=(t,n,r,i=.045)=>e.add({at:t,long:n,weight:0,pegged:!1,print:`plain`,one:r,other:r},R(12,e=>[-i*(1-e*.5),i*(1-e*.5)])),n=[[1,.16,.1],[1,.52,.08],[.14,.52,.58],[1,.3,.36],[.95,.8,.5]];te.forEach(([e,r],i)=>t([e,.54,r],.62,n[i%5])),ne.forEach(([e,r,i],a)=>{t([e,r,i],1.25,n[(a+1)%5],.06),t([e,r-.03,i],.95,n[(a+3)%5],.05)});let r=(t,n,r,i,a,o,s)=>e.add({at:[t,F.y,0],long:n,weight:r,pegged:!0,print:i,one:a,other:o},s),i=[.95,.1,.07],a=[.14,.3,.72],o=[1,.93,.84];r(-.4,.34,.8,`plain`,i,i,R(3,()=>[-.175,.175]));for(let e of[-1,1])r(-.4+e*.092,1.16,.8,`plain`,i,i,R(9,t=>[-.086*(1-t*.25)+e*.03*t,.086*(1-t*.25)+e*.03*t]));r(.03,1.05,1,`stripes`,o,a,R(8,e=>[-.15-.08*e,.15+.08*e]));for(let e of[-1,1])r(.03+e*.19,.42,.9,`stripes`,o,a,R(3,t=>[-.06+e*.05*t,.06+e*.05*t]));return r(.45,.72,.85,`towel`,o,[.1,.52,.46],R(6,()=>[-.165,.165])),e.geometry}(),new Y({glslVersion:i,uniforms:{...e,...n,pulled:r},vertexShader:ae,fragmentShader:oe,side:2}));a.frustumCulled=!1,t(a)}var ce=`
in vec4 gust4;
uniform float tide, stirred, gust;
/** The lane that the washing keeps the wind out of; below 0 for none. */
uniform float calm;
out vec2 at; out vec3 worldAt; flat out float strength, way;
void main() {
  float hard = clamp(abs(stirred) - .12, 0., 1.6), x = fract(gust4.y - tide * .34 * (.8 + .4 * gust4.w)) * ${12.5.toFixed(1)} - 1.9, own = gust4.w * 6.28;
  way = stirred < 0. ? -1. : 1.;
  strength = hard * smoothstep(-1.9, -.2, x) * smoothstep(10.6, 9.2, x) * (abs(gust4.x - calm) < .5 ? 0. : 1.);
  at = position.xy;
  float reach = .62 + .30 * gust4.z;
  vec3 middle = vec3(x, .22 + .62 * gust4.z + .06 * sin(x * 1.7 + own), (gust4.x + .5 + (gust4.w - .5) * .62) * ${c.toFixed(1)});
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), sideways = normalize(cross(vec3(1., 0., 0.), vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])));
  worldAt = middle + vec3(1., 0., 0.) * at.x * way * reach + sideways * at.y * .17;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
  if (strength <= 0.) gl_Position = vec4(2., 2., 2., 1.);
}`,le=`
precision highp float;
${e}
in vec2 at; in vec3 worldAt; flat in float strength, way;
out vec4 result;
void main() {
  if (ink > .5) discard;
  float x = at.x, thick = .16 * smoothstep(-1., .4, x) + .05, y = at.y + .22 + .10 * sin(x * 3.);
  float a = smoothstep(thick, thick * .3, abs(y)) * smoothstep(-1., -.2, x) * step(x, .58);
  vec2 q = (vec2(x, at.y) - vec2(.58, .13)) * vec2(3.4, 1.);
  float turn = atan(q.x, -q.y) / 6.283, round_ = turn < 0. ? turn + 1. : turn, r = length(q);
  a = max(a, smoothstep(.17, .05, abs(r - mix(.42, .16, round_))) * smoothstep(.86, .60, round_) * step(.0, x - .30));
  vec3 c = mix(vec3(1.25, .82, .50), vec3(.62, .90, 1.40), step(0., way)) * (1. - lightGone);
  a *= min(strength, 1.) * .62;
  result = vec4(c * a, a);
}`;function ue({light:e,build:t},n){let r=new B,o=C(.63),s={value:-1};r.setAttribute(`position`,new a([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute(`gust4`,new z(new Float32Array(Array.from({length:20},(e,t)=>[t%5,(Math.floor(t/5)+o())/4,o(),o()]).flat()),4)),r.instanceCount=20;let c=new l(r,new Y({glslVersion:i,uniforms:{...e,...n,calm:s},vertexShader:ce,fragmentShader:le,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}));return c.frustumCulled=!1,c.renderOrder=4,t(c),{update(t,n){s.value=n??-1,c.visible=t&&Math.abs(e.stirred.value)>.1}}}var de={silk:0,basket:1,rope:2,flame:3},T=-1.3,et={top:-1.86,foot:-2.24,wide:.27};function k(e,t){let n=e.index?e.toNonIndexed():e;return n.setAttribute(`part`,new a(new Float32Array(n.getAttribute(`position`).count).fill(de[t]),1))}var V=e=>e.map(([e,t])=>new $(e,t)),H=(e,t,n)=>new u(new Z(V(e)).getPoints(t),n),U=(e,t,n,r)=>new o(new v(e.map(e=>new g(...e))),n,t,r);function d(e){let{top:t,foot:n,wide:r}=et,i=[[1,1],[1,-1],[-1,-1],[-1,1]],a=new u(V([[0,n],[r*.86,n],[r*.92,(n+t)/2],[r*1.06,t-.03],[r*1.12,t],[r*.9,t],[r*.8,n+.1]]),e?12:6),o=i.map(([n,i])=>U([[n*r*.72,t,i*r*.72],[n*.11,-1.32,i*.11]],e?.014:.022,1,3)),s=new u(V([[0,-1.56],[.07,-1.46],[.085,T],[.05,-1.08],[0,-.8600000000000001]]),e?8:4);return[k(a,`basket`),...o.map(e=>k(e,`rope`)),k(s,`flame`)]}var G=[[.17,T],[.36,-1.08],[.66,-.74],[.9,-.34],[1,.1],[.95,.46],[.76,.78],[.44,.985],[.18,1.045],[.001,1.06]],K=(e,t,n)=>D([k(H(G,e,t),`silk`),...d(n)]),tt={wide:[4.5,0,-.8],tall:[9.95,0,3],queue:[13.9,0,3]},q={wide:[2.15,.96,1.34],tall:[.45,1.62,1.5],queue:[.75,1.8,1.7]},r=t(tt,q),J=[{wide:[-6.15,1.95,4,1.3],tall:[-2.75,2.35,4,1.02],style:[0,.3,0,.1]},{wide:[-3.35,1.42,7,.78],tall:[-1.95,.8,8,.62],style:[2,1.1,1,.3]},{wide:[6.25,1.62,5,1.12],tall:[2.95,.95,5,.66],style:[5,2,2,.5]},{wide:[-.7,1.72,9,.6],tall:[-1.75,2.15,9,.44],style:[1,.2,3,.7]},{wide:[4.55,.82,14,.42],tall:[2.62,3.05,12,.46],style:[3,.9,5,.9]},{wide:[-7.6,-1.6,6,1.05],tall:[-3.55,-2.4,7,.55],style:[4,.4,4,.2]},{wide:[7.35,-2.3,6,.95],tall:[3.65,-3.2,7,.6],style:[6,.7,6,.4]},{wide:[-7.9,-5,9,.85],tall:[3.7,-6,9,.5],style:[7,.1,7,.6]},{wide:[8.1,-5.4,9,.8],tall:[-3.75,-6.6,9,.55],style:[8,.5,2,.8]}],f={wide:[-1.95,.78,11,.46],tall:[-1.02,.95,13,.32],style:[9,.55,6,.35]},X={wide:[4.75,1.92,12,.44],tall:[2.72,1.85,11,.4],style:[10,2.7,4,.65]},rt=[{wide:[9.4,1.35,6,.86],tall:[-2.2,5,6,.7],style:[4,.2,0,.4],after:.5},{wide:[9.8,.62,9,.56],tall:[1.4,5,10,.46],style:[7,1.2,2,.1],after:1.1},{wide:[9.6,2.1,5,.98],tall:[3.35,5.2,5,.74],style:[1,.6,4,.8],after:1.9},{wide:[9.2,-6.75,-5,1.05],tall:[-3.6,4.6,7,.6],style:[6,.9,6,.3],after:2.5},{wide:[9.6,1.1,7,.72],tall:[.2,5.2,12,.52],style:[2,2,1,.6],after:3.3},{wide:[9.8,1.8,6,.9],tall:[-3.2,5,6,.72],style:[0,.4,3,.9],after:4.4},{wide:[9.6,.8,8,.62],tall:[2.7,5,8,.56],style:[8,.1,5,.5],after:5.4},{wide:[9.8,1.65,6,.84],tall:[-1.2,5.2,7,.6],style:[5,1.5,7,.2],after:6.6}],it=`
uniform float beat, together, burns;
/** One burner after the other, each on its own note; at a flag all of them. */
float swellOf(float slot) {
  float t = mod(beat - slot, ${8 .toFixed(1)});
  return max(smoothstep(0., .22, t) * exp(-t * .62), together);
}`,at=`
${r}
uniform float time, stirred, comes, still, gust;
in vec4 wide, tall, style;
in float loose;
/** Those that have come adrift are flung past, down the wind, and never come near the floor. */
vec4 place() {
  vec4 at = mix(wide, tall, looksAlong());
  if (loose > 0.) {
    float t = gust - loose;
    if (gust < 0. || t < 0.) return vec4(0., 0., 0., 0.);
    at.x -= t * (4.4 + 1.3 * t) * (1. - looksAlong()); at.y -= t * (2.2 + 1.2 * t) * looksAlong();
    at.y += .35 * sin(t * 3.1 + loose * 7.);
  }
  return at;
}
/** How far over it has gone. */
float tumbles() { return loose > 0. ? max(gust - loose, 0.) * (1.7 + fract(loose * 3.7)) : 0.; }
/** The air where it hangs: what comes from beyond the far end reaches those out there first. */
float airAt(vec4 place) { return stirred + comes * mix(smoothstep(-1., 6., place.x), smoothstep(.4, 2.6, place.y), looksAlong()); }`,ot=`
${at}
${it}
in float part;
out vec3 worldAt, worldNormal, own; out vec2 cloth;
flat out vec4 look; flat out float lit, dim, which, sharp;
void main() {
  vec4 at = place();
  float own_ = style.w * 6.283, air = airAt(at), larger;
  at.xy += vec2(.10 * sin(time * .11 + own_ * 3.), .05 * sin(time * .37 + own_)) * (1. - still) + vec2(air * .30 * (1. - looksAlong()), air * .16 * looksAlong()) * (1.4 - min(at.w, 1.));
  vec3 middle = hung(at.xy, at.z, larger);
  float size = at.w * larger;
  /* Those in the sky are seen from the side, as one draws a balloon; those below from above. */
  vec3 up = normalize(mix(vec3(0., 1., 0.), upwards(), mix(.35, .86, smoothstep(-1.5, .6, at.y)))), side = normalize(cross(up, toUs())), front = cross(side, up);
  float over = tumbles();
  if (over > 0.) { vec3 u = up * cos(over) + side * sin(over); side = side * cos(over) - up * sin(over); up = u; }
  float a = style.y + .10 * sin(time * .17 + own_), c = cos(a), s = sin(a);
  mat3 stands = mat3(side * c - front * s, up, side * s + front * c);
  vec3 p = position, n = normalize(normal);
  own = p; which = part; cloth = uv;
  if (part < .5) {
    /* Gores: the silk bulges between its seams. */
    float gore = abs(sin(uv.x * 25.133)), belly = smoothstep(-1.3, -.2, p.y) * smoothstep(1.06, .5, p.y);
    p.xz *= 1. + .035 * gore * belly;
  }
  vec3 world = stands * p;
  n = stands * n;
  float high = (p.y + 2.24) / 3.3, blow = clamp(air, -1.7, 1.7);
  if (part < .5) {
    float hit = clamp(-n.x * sign(blow), 0., 1.) * smoothstep(-1.3, -.4, p.y);
    world.x += blow * hit * .20 + abs(blow) * .018 * sin(time * 9. + p.y * 7. + own_ * 5.) * hit;
    n = normalize(n + vec3(blow * .4 * hit, 0., 0.));
  }
  world.x += blow * (.46 * high * high - .10);
  world.y -= abs(blow) * .05 * high;
  worldAt = middle + world * size;
  worldNormal = n;
  lit = swellOf(style.z); dim = burns; look = style;
  if (part > 2.5) worldAt += up * size * (p.y + 1.3) * (.25 + 1.5 * lit) * burns;
  sharp = mix(1., .90, smoothstep(8., 26., at.z));
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,st=`
precision highp float;
precision highp int;
${e}
in vec3 worldAt, worldNormal, own; in vec2 cloth;
flat in vec4 look; flat in float lit, dim, which, sharp;
uniform float time;
out vec4 result;

const vec3 CREAM = vec3(1., .74, .42), RED = vec3(.92, .075, .045), AMBER = vec3(1., .36, .045), ROSE = vec3(1., .20, .20), PLUM = vec3(.42, .045, .24), TEAL = vec3(.03, .30, .33), CORAL = vec3(1., .19, .075), GOLD = vec3(1., .50, .10), BLUE = vec3(.07, .15, .50);
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
vec3 someOf(float n) { n = floor(fract(n) * 7.); return n < 1. ? RED : n < 2. ? AMBER : n < 3. ? CREAM : n < 4. ? ROSE : n < 5. ? PLUM : n < 6. ? GOLD : CORAL; }
float hem(float d, float w) { return smoothstep(w, -w, d); }
vec3 printOf(int kind, vec2 c, float chance) {
  float w = fwidth(c.y) * 1.2 + .004, round_ = c.x * 16., gore = floor(round_), in_ = fract(round_) - .5, wr = min(fwidth(c.x * 16.), .9) + .01;
  if (fwidth(c.x) > .4) wr = .05;
  if (kind == 0) return mix(CREAM, RED, step(.5, fract(gore * .5)));
  /* Pyjamas: broad cream, a thin pair of stripes in each. */
  if (kind == 1) return mix(CREAM, BLUE * 1.5, max(hem(abs(in_ - .14) - .07, wr), hem(abs(in_ + .14) - .07, wr)));
  /* A quilt: whatever was left over from other balloons. */
  if (kind == 2) { vec2 q = vec2(floor(gore * .5), floor(c.y * 7.)); vec2 f = vec2(fract(gore * .5) * 2. + in_ + .5, fract(c.y * 7.)); f.x = fract(round_ * .5); float seam = hem(min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) - .06, .04); return mix(someOf(hash1(q.x * 7.3 + q.y * 3.1)), CREAM, seam * .6); }
  if (kind == 3) return mix(AMBER, PLUM, step(.5, fract(gore * .5)) * step(c.y, .72)) ;
  /* Bands, like a stocking. */
  if (kind == 4) return mix(CORAL, CREAM, hem(abs(fract(c.y * 4.5) - .5) - .24, w * 4.5));
  /* Lozenges. */
  if (kind == 5) { vec2 q = vec2(round_ * .5, c.y * 6.); float d = abs(fract(q.x) - .5) + abs(fract(q.y) - .5); return mix(ROSE, mix(CREAM, GOLD, step(.5, fract(floor(q.y) * .5))), hem(d - .36, .03)); }
  /* Spots. */
  if (kind == 6) { float row = floor(c.y * 8.); vec2 q = vec2(fract(round_ * .5 + row * .5) - .5, fract(c.y * 8.) - .5); return mix(TEAL * 1.7, CREAM, hem(length(q * vec2(1.25, 1.)) - .25, .05)); }
  if (kind == 7) { float zig = abs(fract(round_ * .5) - .5) * .20; return mix(RED, GOLD, hem(abs(fract((c.y + zig) * 4.) - .5) - .22, w * 4.)); }
  /* Tartan. */
  if (kind == 8) { float a = hem(abs(in_) - .26, wr), b = hem(abs(fract(c.y * 8.) - .5) - .26, w * 8.); vec3 k = mix(RED, PLUM, .5 * (a + b)); return mix(k, CREAM, .75 * max(hem(abs(abs(in_) - .42) - .03, wr), hem(abs(abs(fract(c.y * 8.) - .5) - .42) - .03, w * 8.))); }
  /* The teapot: the good china. */
  if (kind == 9) { vec2 q = vec2(fract(c.x * 6.) - .5, (c.y - .52) * 3.2); float a = atan(q.y, q.x), r = length(q); vec3 k = mix(CREAM, ROSE * 1.1, hem(r - .20 - .06 * cos(a * 5.), .02)); k = mix(k, GOLD, hem(r - .08, .02)); return mix(k, BLUE * 1.4, hem(abs(abs(c.y - .52) - .27) - .018, .008)); }
  /* The nightcap. */
  return mix(ROSE, CREAM, hem(abs(fract(c.y * 6.) - .5) - .24, w * 6.));
}
void main() {
  if (ink > .5) discard;
  vec3 n = normalize(worldNormal), v = normalize(cameraPosition - worldAt);
  float nv = clamp(dot(n, v), 0., 1.), burn = dim * mix(.30, 1.20, lit);
  /* She lights them from behind, above; the cloud from below. */
  float rim = pow(1. - nv, 2.4) * clamp(.35 + dot(n, normalize(vec3(.45, .7, -.55))), 0., 1.);
  vec3 c;
  if (which < .5) {
    float up = clamp((own.y + 1.30) / 2.36, 0., 1.);
    vec3 dye = printOf(int(look.x + .5), vec2(cloth.x, up), look.w);
    float seam = abs(fract(cloth.x * 16.) - .5), thin = min(fwidth(cloth.x * 16.), .5);
    float stitched = smoothstep(.5 - .035 - thin, .5, seam) * (1. - thin * 1.6);
    /* Brightest just above the fire; the shoulders glow; the edge, where one looks through more silk, is deeper in colour. */
    float fire = 2.6 * exp(-up * 3.4) + .20 + .34 * exp(-pow((up - .55) / .30, 2.));
    vec3 deep = dye * dye;
    vec3 silk = mix(deep * .45, dye, smoothstep(.05, .85, nv));
    c = silk * fire * burn * (1. - .40 * stitched);
    c += vec3(1., .62, .26) * .85 * exp(-up * 9.) * burn;
    c += dye * vec3(.016, .020, .060) + vec3(.34, .44, .80) * rim * .34;
  } else if (which < 1.5) {
    float weave = .72 + .28 * sin(own.y * 90.) * sin(cloth.x * 60.);
    c = vec3(.30, .135, .055) * weave * (.05 + 1.1 * burn * smoothstep(-2.6, -1.8, own.y)) + vec3(.40, .48, .80) * rim * .22;
  } else if (which < 2.5) c = vec3(.10, .055, .035) + vec3(.5, .22, .07) * burn * .5;
  else c = mix(vec3(1.4, .42, .08), vec3(3.2, 2.1, 1.0), smoothstep(-1.1, -1.4, own.y)) * (.5 + 1.6 * lit) * dim;
  c = mix(c, vec3(.052, .054, .165), .5 * (1. - sharp));
  result = vec4(c * (1. - lightGone), sharp);
}`,ct=`
${at}
${it}
out vec2 at; flat out vec3 tint;
void main() {
  vec4 p = place();
  float larger, air = airAt(p), swell = swellOf(style.z);
  vec3 middle = hung(p.xy + vec2(air * .25 * (1. - looksAlong()), 0.), p.z + 1.6, larger);
  at = position.xy;
  float kind = style.x;
  tint = (kind < 1.5 ? vec3(1., .42, .20) : kind < 2.5 ? vec3(1., .36, .22) : kind < 3.5 ? vec3(1., .34, .08) : kind < 5.5 ? vec3(1., .28, .18) : kind < 6.5 ? vec3(.45, .55, .42) : vec3(1., .34, .14)) * burns * mix(.14, .62, swell);
  gl_Position = projectionMatrix * viewMatrix * vec4(middle + (toTheRight() * at.x + upwards() * (at.y - .16)) * p.w * larger * 2.5, 1.);
}`;function lt({light:e,build:t},n){let r={...e,...n,beat:{value:0},together:{value:0},burns:{value:1}},a=new Y({glslVersion:i,uniforms:r,vertexShader:ot,fragmentShader:st}),o=function(){let e=C(.417),t=[],n=(n,r,i,a)=>{for(;;){let o=e(),s=(n===`wide`?.13:.12)+.17*o*o,c=(e()*2-1)*r,l=i+(a-i)*e(),u=[q[n],...n===`tall`?[q.queue]:[]].some(([e,t,n])=>Math.hypot(c-e,l-t)<n*.84+s),W=[...J,f,X,...t].some(e=>Math.hypot(e[n][0]-c,e[n][1]-l)<(e[n][3]+s)*1.15);if(!u&&!W)return[c,l,12+14*(1-o),s]}};for(let r=0;r<26;r++)t.push({wide:n(`wide`,8.4,.55,3.3),tall:n(`tall`,3.5,.55,3.7),style:[Math.floor(e()*9),e()*6,r*3%8,e()]});return t}(),c=[...J,f,X,...o,...rt],u=(e,n,r,i)=>{let a=new B;a.index=e.index;for(let[t,n]of Object.entries(e.attributes))a.setAttribute(t,n);for(let e of[`wide`,`tall`,`style`])a.setAttribute(e,new z(new Float32Array(n.flatMap(t=>t[e])),4));a.setAttribute(`loose`,new z(new Float32Array(n.map(e=>`after`in e?e.after:0)),1)),a.instanceCount=n.length;let o=new l(a,r);return o.frustumCulled=!1,o.renderOrder=i,t(o),o};u(K(15,48,!0),J,a,0);let Z=u(K(15,48,!0),rt,a,0);return u(function(){let e=H([[.17,T],[.42,-1],[.86,-.62],[1.06,-.12],[.98,.34],[.62,.66],[.5,.7]],15,36),t=H([[.56,.68],[.54,.74],[.4,.86],[.16,.95],[.07,.98],[.09,1.04],[.135,1.1],[.1,1.19],[.001,1.22]],14,28),n=function(e,t,n){let r=e.getAttribute(`position`),i=r.count/t,a=new g,o=new g;for(let e=0;e<i;e++){a.set(0,0,0);for(let n=0;n<12;n++)a.add(o.fromBufferAttribute(r,e*t+n));a.divideScalar(12);for(let s=0;s<t;s++)o.fromBufferAttribute(r,e*t+s).sub(a).multiplyScalar(n(e/(i-1))).add(a),r.setXYZ(e*t+s,o.x,o.y,o.z)}return e.computeVertexNormals(),e}(U([[.8,-.38,0],[1.24,-.26,0],[1.42,.16,0],[1.7,.5,0]],.15,14,12),13,e=>1.9-1.25*Math.min(1,e*1.5)+.45*Math.max(0,e-.8)*5),r=U([[-.86,.36,0],[-1.28,.52,0],[-1.56,.16,0],[-1.36,-.3,0],[-.94,-.4,0]],.085,18,10);return D([...[e,t,n,r].map(e=>k(e,`silk`)),...d(!0)])}(),[f],a,0),u(function(){let e=H([[.17,T],[.52,-1.1],[.88,-.84],[.93,-.6],[.9,-.42],[.8,-.05],[.62,.42],[.42,.86],[.24,1.26],[.12,1.56],[.06,1.7]],22,32),t=H([[.86,-.9],[1.05,-.86],[1.1,-.66],[1.05,-.46],[.86,-.42]],8,32),n=new s(.2,2).translate(0,1.84,0),r=e=>{let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getY(e),r=Math.max(0,n-.05),i=Math.min(2.5,r*1.55);if(r<=0)continue;let a=t.getX(e),o=r-i/1.55;t.setXY(e,.8*(1-Math.cos(i))+a*Math.cos(i)+o*Math.sin(i),.05+.8*Math.sin(i)*.8-a*Math.sin(i)+o*Math.cos(i))}return e.computeVertexNormals(),e};return D([k(r(e),`silk`),k(t,`silk`),k(r(n),`silk`),...d(!0)])}(),[X],a,0),u(K(9,16,!1),o,a,0),u(new W(2,2),c,new Y({glslVersion:i,uniforms:r,vertexShader:ct,fragmentShader:`
precision highp float;
in vec2 at; flat in vec3 tint;
uniform float ink;
uniform vec3 lightGone;
out vec4 result;
void main() {
  float light = max(0., 1. - length(at));
  result = vec4(tint * light * light * light * 1.3 * (1. - ink) * (1. - lightGone), 0.);
}`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),2),{update(e,t,i){r.beat.value=e,r.together.value=t,r.burns.value=i,Z.visible=n.gust.value>=0}}}var ut=[0,1,2,3,4,5],p={taut:{wide:1.7,tall:3.3},out:{wide:3.8,tall:7.4},pays:1.6,hauls:.62},dt={white:1,black:3,any:0},en=`
uniform float time, stirred, beat, burns;
in vec3 place; in vec4 style; in vec3 state;
in float part;
out vec3 worldAt, worldNormal, own; out vec2 cloth;
flat out vec4 look; flat out float lit, dim, which, sharp;
float swell(float slot) { float t = mod(beat - slot, 8.); return smoothstep(0., .22, t) * exp(-t * .62); }
void main() {
  float line = state.x, fires = state.y, size = state.z, blow = clamp(stirred, -1.7, 1.7);
  vec3 sway = vec3(.10 * sin(time * .61 + style.w * 6.) + blow * .55, 0., .08 * sin(time * .47 + style.w * 9.)) * (.4 + line * .16);
  vec3 middle = place + vec3(0., ${.44.toFixed(2)} + line + ${(-T).toFixed(2)} * size, 0.) + sway;
  float a = style.y + .08 * sin(time * .21), c = cos(a), s = sin(a);
  mat3 turns = mat3(c, 0., -s, 0., 1., 0., s, 0., c);
  vec3 p = position, n = normalize(normal);
  own = p; which = part; cloth = uv; look = style; dim = burns; sharp = 1.;
  lit = max(swell(style.z), fires);
  if (part > 1.5 && part < 2.5) {
    /* A rope: x and z say which corner it comes from, y how far along it is. */
    vec3 foot = place + vec3(sign(uv.x) * ${.9.toFixed(2)}, ${.44.toFixed(2)}, sign(uv.y) * ${1.02.toFixed(2)}), mouth = middle + vec3(sign(uv.x) * .12, ${T.toFixed(2)}, sign(uv.y) * .12) * vec3(size, size, size);
    float slack = (1. - fires) * .10 * sin(p.y * 3.1416);
    worldAt = mix(foot, mouth, p.y) + vec3(p.x, -slack, p.z);
    worldNormal = normalize(vec3(p.x, .001, p.z));
  } else {
    if (part < .5) p.xz *= 1. + .035 * abs(sin(uv.x * 25.133)) * smoothstep(-1.3, -.2, p.y) * smoothstep(1.06, .5, p.y);
    if (part > 2.5) p.y += (p.y + 1.3) * (.25 + 1.5 * lit) * burns;
    p.x += blow * .16 * smoothstep(-1.3, 1., p.y);
    worldAt = middle + turns * p * size;
    worldNormal = turns * n;
  }
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`;function tn({light:e,build:t},n){let r={...e,...n,beat:{value:0},burns:{value:1}},o=function(){let e=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([e,t])=>{let n=k(new j(.02,.02,1,5,6,!0).translate(0,.5,0),`rope`);return n.setAttribute(`uv`,new a(Array.from({length:n.getAttribute(`position`).count},()=>[e,t]).flat(),2))}),t=new u(V([[0,-1.56],[.07,-1.46],[.085,T],[.05,-1.08],[0,-.8600000000000001]]),8);return D([k(H(G,18,64),`silk`),...e,k(t,`flame`)])}(),s=new B;s.index=o.index;for(let[e,t]of Object.entries(o.attributes))s.setAttribute(e,t);let W=new z(new Float32Array(6),3),Z=new z(new Float32Array(8),4),m=new z(new Float32Array(6),3);s.setAttribute(`place`,W),s.setAttribute(`style`,Z),s.setAttribute(`state`,m);let g=new l(s,new Y({glslVersion:i,uniforms:r,vertexShader:en,fragmentShader:st}));g.frustumCulled=!1,g.visible=!1,t(g);let v=new Map;return{begin(){v.clear()},update(e,t,n,i){let a=e?.trial??null;if(g.visible=a!==null,e&&a){(function(e,t){let n=new Map;for(let{uid:r,y:i}of e.baskets){let a=v.get(r)??{uid:r,landedAt:1/0,leavesAt:null};n.set(r,{uid:r,landedAt:Math.min(a.landedAt,i<.02?t:1/0),leavesAt:e.isOver?a.leavesAt??t:null})}v=n})(a,e.time),r.beat.value=t,r.burns.value=n,s.instanceCount=Math.min(2,a.baskets.length),a.baskets.slice(0,2).forEach(({uid:t,x:n,y:r,z:a,wool:o},s)=>{let{landedAt:l,leavesAt:u}=v.get(t),Y=h((e.time-l)/p.pays),g=u===null?0:h((e.time-u)/p.hauls),j=i?`tall`:`wide`,b=p.taut[j]+Y*(1-g)*p.out[j];W.setXYZ(s,n,r,a*c),Z.setXYZW(s,dt[o??`any`],.3+s*1.3,3+s*2,.2+s*.5),m.setXYZ(s,b,Math.max(g,y(r,0,.4)),1.5)});for(let e of[W,Z,m])e.needsUpdate=!0}}}}var nn={geometry:()=>new nt().setAttribute(`position`,new a([-1,-1,0,3,-1,0,-1,3,0],3)),vertexShader:`
${r}
/** Tiles from the middle of the horizon. */
out vec2 at;
flat out vec3 moon;
flat out float along, level;
void main() {
  gl_Position = vec4(position.xy, .99999, 1.);
  along = looksAlong(); level = looksLevel(); moon = faceAt();
  vec4 edge = projectionMatrix * viewMatrix * vec4(anchor(), 1.);
  vec2 tile = edge.w / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  at = (position.xy - edge.xy / edge.w) * tile;
  float a = -sways * mix(-.35, 1., along), c = cos(a), s = sin(a);
  at.y -= sways * 5. * (1. - along);
  at = vec2(c * at.x - s * at.y, s * at.x + c * at.y);
}`,fragmentShader:`
precision highp float;
${e}
uniform sampler2D painting;
uniform float time;
uniform vec3 heaven;
in vec2 at;
flat in vec3 moon;
flat in float along, level;
out vec4 result;

const vec3 ROWS[3] = vec3[3](vec3(0., .16667, 8.), vec3(.16667, .25, 5.3333), vec3(.41667, .33333, 4.));
vec4 bank(int row, float x, float down, float high) {
  vec3 r = ROWS[row];
  vec2 uv = vec2(x / (high * r.z), r.x + clamp(down / high, .012, .985) * r.y);
  vec2 dx = vec2(dFdx(x) / (high * r.z), 0.), dy = vec2(0., dFdy(down) / high * r.y);
  /* Far below its crest a bank goes on for ever: there and back again through its own folds. */
  float d = down / high;
  uv.y = r.x + clamp(d < .96 ? d : .96 - abs(mod(d - .96, .96) - .48) , .012, .985) * r.y;
  return textureGrad(painting, uv, dx, dy) * vec4(1., 1., 1., step(0., down));
}
const vec3 PEARL = vec3(.40, .50, .86), SHADE = vec3(.026, .030, .110), HAZE = vec3(.052, .054, .165);
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec3 night(vec2 p) {
  vec3 c = mix(vec3(.048, .050, .170), vec3(.004, .007, .040), smoothstep(-.1, 2.6, p.y));
  vec2 cell = floor(p * 6.), off = (vec2(hash2(cell + 3.), hash2(cell + 5.)) - .5) * .7;
  float chance = hash2(cell), size = hash2(cell + 7.), d = length(fract(p * 6.) - .5 - off);
  float star = smoothstep(.07 * size + .035, 0., d) * step(.62, chance);
  c += mix(vec3(.75, .85, 1.), vec3(1., .82, .6), step(.8, size)) * star * (.5 + 1.6 * size * size) * (.8 + .2 * sin(time * (.7 + 2. * size) + chance * 90.)) * smoothstep(.1, 1.2, p.y);
  /* She lights a good deal of it, tired as she is. */
  float away = length(p - moon.xy) / moon.z;
  c += vec3(.22, .29, .56) * (.62 * exp(-max(away - 1., 0.) * 3.2) + .16 * exp(-max(away - 1., 0.) * 1.1));
  return c;
}
/** What of the last strip lies here: its colour, and how much. box: where it is in the picture, in shares of 1024 by 192. */
vec4 stands(vec2 p, vec2 foot, float high, vec2 box) {
  vec2 q = vec2((p.x - foot.x) / (high * (box.y - box.x) * 5.3333) + .5, (p.y - foot.y) / high);
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > .99) return vec4(0.);
  return textureLod(painting, vec2(mix(box.x, box.y, q.x), .75 + .25 * (1. - q.y)), 0.);
}
float crestOf(float q) { return .20 + .26 * along - .17 * q - .085 * q * q; }

void main() {
  if (ink > .5) discard;
  vec2 p = vec2(at.x, at.y - mix(.34, .52, along) - level * .35);
  float runs = tide * along, step_ = fract(runs), number = floor(runs);
  float moonlight = exp(-pow((p.x - moon.x) / 3.4, 2.));
  vec3 c = vec3(0.);
  float left = 1.;
  /* The nearest first: most of the picture is done after one. */
  for (int i = 6; i >= 0; i--) {
    float q = float(i) + step_ * along, crest = crestOf(q), own = float(i) - number;
    if (p.y > crest + .12) continue;
    int row = along > .5 ? int(mod(own, 3.)) : i < 2 ? 0 : i < 4 ? 1 : 2;
    float high = 1.05 + .52 * q + .05 * q * q, x = p.x + own * 3.71 + 40. + tide * (1. - along) * (.10 + .16 * q) + time * .012 * (1. + q);
    vec4 b = bank(row, x, crest + high * .15 - p.y, high);
    float a = b.a * (along > .5 ? smoothstep(0., .8, q) : 1.);
    if (a <= .002) continue;
    float near = q / 6., down = clamp((crest - p.y) / high, 0., 1.);
    vec3 cloud = PEARL * pow(b.r, 1.7) * (.42 + .95 * moonlight) * mix(1., .72, near) + SHADE * b.g * mix(1.25, .8, near);
    /* The silk shines down on it, wherever there is a balloon. */
    float lamps = .5 + .5 * sin(x * 1.1 + own * 2.) * sin(x * .43 + own);
    cloud += vec3(1., .42, .20) * b.g * b.g * (.02 + .15 * lamps * lamps) * aglow;
    cloud = mix(cloud, HAZE, .62 * exp(-q * .9) + .28 * down * down);
    c += left * a * cloud;
    left *= 1. - a;
    if (left < .01) break;
  }
  if (left > .01) {
    vec3 far = night(p);
    vec2 hill = mix(vec2(-3.2, -.32), vec2(-2.35, -.30), along), church = mix(vec2(-1.05, -.26), vec2(-.95, -.24), along);
    vec4 h = stands(p, hill, 1.15, vec2(.015625, .390625));
    far = mix(far, mix(PEARL * h.r * .75 + SHADE * h.g, HAZE, .30), h.a);
    vec4 s = stands(p, church, .98, vec2(.421875, .609375));
    vec3 slates = PEARL * s.r * .62 + SHADE * s.g * .9;
    slates = mix(slates, vec3(2.6, 1.25, .38), smoothstep(.86, .97, s.b));
    far = mix(far, slates, s.a);
    c += left * far;
  }
  result = vec4(c * heaven * (1. - lightGone), .93);
}`},rn={wide:{x:9.25,z:-.45,yaw:-1},tall:{x:9.62,z:-.2,yaw:Math.PI-.5},queue:{x:13.5,z:.15,yaw:Math.PI-.6}};function an(e,{gust:t}){let n=new x(1.3,.35),r=new x(2.2,.25),i=0;return{begin(){i=0},handle(e){e.type===`wave`&&e.flag&&(i=1.6)},update({dt:a,time:o,tall:s,shot:l}){let u=e.puppet(`stork`);if(!u)return;i=Math.max(0,i-a);let{x:W,z:Y,yaw:Z}=rn[l.at===`queue`?`queue`:s?`tall`:`wide`],h=e.light.stirred.value,g=o%7/7,j=Math.max(0,t.value-1.4),v=u.place(W-j*j*1.5,j*.8+Math.abs(Math.sin(j*7))*.12*Math.min(1,j),Y-j*.5,Z+j*1.2);v.size(j>5?0:1.05);let y=b(g,0,.08,.42,.5)+b(g,.66,.74,.94,1),x=b(g,.5,.56,.6,.66);v.rz=n.step(h*.16,a),u.eyes.step(a);let S=u.j(`head`);S.rz=-.34*y+.1*x,S.ry=y*-.42+x*Math.sin(o*2.2)*.7,S.rx=i>0?.3*Math.sin(i*5):0,u.j(`wingR`).rz=.1+r.step(-h*.5,a)+.03*Math.sin(o*1.7),u.j(`wingL`).rx=-m(Math.abs(h)*.5+j)*(.7+.5*Math.sin(o*19)*m(j+Math.abs(h)-.4)),u.j(`bundle`).rz=-S.rz+Math.sin(o*1.9)*.06-h*.3;let C=Math.floor(o/11)%2==0;u.j(`legL`).rz=C?.9*b(o%11,.3,1,10,10.7):0,u.j(`legR`).rz=C?0:.9*b(o%11,.3,1,10,10.7),u.face(.05,.05,0,.2),i>1.5&&l.at===`field`&&j===0&&(i=1.5,e.effects.say(`?`,[W+.1,1.3,Y/c],.3,1.2))}}}var on=class{pulled={value:new g(0,0,0)};at=new x(2.6,.42);lane=null;step(e,t,n){let{value:r}=this.pulled,i=r.z===0;if(r.z=+!!e,this.lane=e&&!e.coming?e.lane:null,!e)return;let{lane:a,coming:o}=e,s=o?Math.min(1,Math.max(0,(t-o.since)/Math.max(.01,o.at-o.since))):0,l=((o?a+(o.lane-a)*s*s*(3-2*s):a)+.5)*c;i&&(this.at.at=l,this.at.speed=0),r.x=this.at.step(l,n),r.y=this.at.speed}},sn=[[-2.8,4.4,4.2,0],[2.6,-2.4,3.4,2.5],[9.4,-2,3.4,5]],cn=[1,.46,.17],Q=8,O={air:{wide:1.15,tall:.9},swings:.085,often:.3,lasts:13},ln=(e,t)=>{let n=((e-t)%Q+Q)%Q;return Math.min(1,n/.22)*Math.exp(-n*.62)},un=n({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y;
  vec3 c = mix(vec3(.15, .16, .36), vec3(.040, .050, .19), smoothstep(-.05, .5, up));
  c = mix(vec3(.17, .19, .38), c, smoothstep(-.10, .06, up));
  c += vec3(1., .40, .12) * 4.6 * box(d, normalize(vec3(-1., .42, -.40)), vec2(.24, .30), .12);
  c += vec3(1., .26, .14) * 3.2 * box(d, normalize(vec3(.15, .38, -1.)), vec2(.10, .13), .05);
  c += vec3(1., .55, .20) * 3.2 * box(d, normalize(vec3(-.45, .30, -1.)), vec2(.08, .10), .04);
  c += vec3(1., .36, .16) * 2.6 * box(d, normalize(vec3(1., .40, .75)), vec2(.16, .20), .08);
  c += vec3(.80, .88, 1.20) * 2.2 * box(d, normalize(vec3(.9, .34, -.75)), vec2(.22, .22), .08);
  c += vec3(1., .66, .38) * 1.15 * box(d, normalize(vec3(-.35, .38, 1.)), vec2(.85, .34), .30);
  if (withKey) c += vec3(1., .82, .58) * 6. * box(d, normalize(vec3(-.38, .84, .38)), vec2(.36, .24), .08);
  else c += vec3(.92, .80, .78) * .55 * box(d, normalize(vec3(-.2, .7, .75)), vec2(.9, .7), .5);
  return c;
}`,backdrop:nn,setHelpers:`
/** Not so at the look at who is waiting: they stand on the jetty, and the line across the gate would hang before their noses. */
bool seenFromAfar() { return viewMatrix[1][2] > .5 || viewMatrix[0][2] > -.4; }`,setMotion:`
  if (pattern > 8) {
    float blow = clamp(stirred, -1.8, 1.8);
    if (pattern == 17 && !seenFromAfar()) worldAt.y -= 60.;
    else if (pattern == 9 || pattern == 17) { worldAt.x += blow * .06 * smoothstep(.0, .4, worldAt.y); worldAt.y += (abs(blow) * .022 + .003) * sin(time * 31. + worldAt.x * 5.) * (.4 + .6 * sin(worldAt.x * 1.63)); }
    else if ((pattern == 10 || pattern == 11) && seenFromAfar()) worldAt.y -= 60.;
    else if (pattern == 12) { worldAt.y += .010 * sin(time * 1.5) * smoothstep(.05, .2, worldAt.y); }
    else if (pattern == 13) { float turn = mod(time / .75 - floor((worldAt.x - .55) / .135), 13.); worldAt.y += .075 * smoothstep(0., .12, turn) * smoothstep(.36, .12, turn); }
    else if (pattern == 14) { worldAt.x += blow * .05; }
    else if (pattern == 16) { float high = max(worldAt.y - .2, 0.); worldAt.x += blow * high * .10; worldAt.z += abs(blow) * .03 * sin(time * 37. + high * 6.) * min(high, 1.); }
  }`,setShade:`
{
  vec3 a = abs(n);
  if (pattern == 8 || pattern == 10) {
    vec2 q = a.y > .62 ? worldAt.xz : a.x > a.z ? worldAt.zy : worldAt.xy;
    vec3 w = texture(stones, q * .46).rgb;
    vec3 slope = a.y > .62 ? vec3(w.x - .5, 0., w.y - .5) : a.x > a.z ? vec3(0., .5 - w.y, w.x - .5) : vec3(w.x - .5, .5 - w.y, 0.);
    c *= (.34 + 1.05 * w.b) * (1. + 1.5 * dot(slope, vec3(-.4, .7, .5)));
  }
  c += albedo * burnersAt(worldAt, n) * .5;
  if (pattern == 14 || pattern == 11 || pattern == 15) c += albedo * made.z * aglow * 1.2;
}`,key:{from:[-.38,.84,.38],colour:[1.75,1.62,1.55]},warmth:{keyNear:[1.1,.76,.5],keyFar:[.5,.64,1.04],washNear:[1.15,.92,.84],washFar:[.72,.92,1.42],turnsAt:[.5,8.5]},mist:{colour:[.07,.08,.2],amount:.26,along:[9.8,16],height:[-.6,1.6],puffs:5},set:{light:.55,sky:1,bulbs:14,windows:3},field:{polish:.35,line:[.16,.1,.1],light:.7,water:[.02,.04,.1]},grade:{exposure:1.12,bloom:.12,saturation:1.12,vignette:[.4,.4,.62],shadows:[-.002,0,.014],highlights:[1.03,1,.96]},ambience:function(e){let{light:t}=e,n=new N,{weather:r}=n,i=lt(e,r),a=new on,o=ue(e,r),s=tn(e,r),c=[function(e,t){let n=new g,r=new g,i=ut.map(e=>new x(1.5+e*.13,.16)),a=new x(.35,.6),o=1/0,s=23*.6,c=0;return{begin(){o=1/0,s=23*.6},handle(e){e.type===`wave`&&e.flag&&(o=0)},update({dt:l,time:u,tall:W,shot:Y,lens:Z}){let g=t.still.value,j=t.gust.value,v=e.puppet(`moon`);if(!v)return;o+=l,(s-=l)<0&&(s=23,o>11.5&&g<.1&&(o=0)),c+=(g-c)*Math.min(1,l*3);let x=Y.at===`queue`?`queue`:W?`tall`:`wide`,[C,w,z]=q[x],E=ee(Z,tt[x],C,w+.03*Math.sin(u*.23),30,n);Z.getWorldDirection(r).negate();let D=o/4.2,$=b(D,.1,.42,.62,.86),B=b(D,.86,.9,.97,1.12),A=v.place(n.x,n.y,n.z,Math.atan2(-r.z,r.x));A.size(z*E),A.rz=Math.asin(r.y)*.93+a.step(-.06*(1-$)+.16*$,l),A.rx=-.1+.02*Math.sin(u*.19)-.05*$,v.eyes.step(l,2.4);let _=Math.sin(u*.8)*.5+.5,M=S(.3+.06*_,-.25,c);v.face(S(M,1,h($*1.3))-B*.5,S(M,1,h($*1.3))-B*.4,$*.07+c*.06,.12+$*.2),v.j(`face`).stretch(1+$*.035),v.j(`yawn`).hidden=$<.04,v.j(`yawn`).size(S(.25,1.3,$)),v.j(`yawn`).sz=S(.35,.95,$);let N=v.j(`mouth`);N.hidden=$>=.04,N.sz=1-c*.45,N.sy=1+B*.5+c*.3,v.j(`nose`).size(1+$*.06),ut.forEach(t=>{v.j(`curl${t}`).rx=i[t].step(e.light.stirred.value*-.2+$*.05*(t-2.5),l)+.012*Math.sin(u*1.1+t)});let P=Math.max(0,j-2.2),F=v.j(`curl4`);P>0&&(F.z+=P*(.9+P*.8),F.y+=P*.55-P*P*.22,F.rx+=P*5,F.hidden=P>4,v.eyes.look(m(P*.5,0,.7),.1,1)),v.dress.glow=.1+.012*_+y($,0,1)*.015}}}(e,r),an(e,r),w(e,{x:5.25,y:0,z:-.42,size:.8})],l=new x(O.often,.1),u=0,W=0,Y=!1;return se(e,r,a.pulled),t.burnerColour.value.set(...cn),{get lean(){return l.at},get air(){return W*O.air[Y?`tall`:`wide`]},get washing(){let{x:e,z:t}=a.pulled.value;return t?function(e,t){let{y:n}=F,r=E+F.asideX,i=e+F.nearer;return t===`wide`?[[r+I.from,n-I.long,i],[r+I.to,n,i]]:[[E,n-I.long,e+I.from],[E,n,e+I.to]]}(e,Y?`tall`:`wide`):null},begin(e){n.begin(),s.begin(),u=W=l.at=l.speed=0;for(let t of c)t.begin?.(e)},handle(e,t){e.type===`wave`&&e.flag&&(u=1);for(let n of c)n.handle?.(e,t)},update(e){let{dt:Z,beat:m,game:h,tall:g}=e,{still:j,gust:v}=r;Y=g,n.step(h?.breath??null,h!==null,Z);let b=v.value>=0&&v.value<O.lasts;b&&v.value<Z*1.5&&l.kick(O.swings*O.often*6.28),l.step(b?O.swings*.35*y(v.value,0,1.5)*(1-y(v.value,8,O.lasts)):0,Z),W+=((j.value>.3||b?1:0)-W)*Math.min(1,Z*.55),u=Math.max(b?1-y(v.value,9,O.lasts):0,u-Z*.28);let x=1-.78*j.value;t.beyond.value=16,t.stirred.value=n.now,t.tide.value=n.run,t.sways.value=l.at,a.step(h?.breath?.washing,h?.time??0,Z),o.update(h!==null,a.lane),t.aglow.value=x;let S=Math.max(y(u,0,.5),h?0:.6);i.update(m,S,x),s.update(h,m,x,g),sn.forEach(([e,n,r,i],a)=>t.burners.value[a].set(e,n,r,x*(1.15+1.25*Math.max(ln(m,i),S))));for(let t of c)t.update(e)}}},props:[`moon`,`stork`,`casserole`,`parachute`],queue:{wide:{yaw:-80,pitch:[9,12],over:2.9},tall:{yaw:-86,pitch:[16,20],over:3.4}}});export{un as default};