import{$ as e,B as T,C,I,U as m,V as v,Y as b,Z as p,a,d,i,o,r,s,u,x,z as g}from"./render-XTDUIy1n.js";import{a as _,c,i as y,l,n,o as S,r as h,s as w,t}from"./junction-G3k22dpQ.js";import{Et as E}from"./index-CwmjHh_1.js";var D=4,O=[[8.15,.86,.66,0],[.35,.8,.52,1],[12.35,.84,.6,2],[18.35,.88,.66,3]],k=.78,A=[[.17,-1.3],[.36,-1.08],[.66,-.74],[.9,-.34],[1,.1],[.95,.46],[.76,.78],[.44,.985],[.18,1.045],[.001,1.06]],j=`
float swellOf(float slot) { float t = mod(beat - slot * 2., 8.); return max(smoothstep(0., .22, t) * exp(-t * .62), cheers); }
vec3 swayed(vec3 p, float slot) { float high = max(p.y - .4, 0.); return p + vec3(.045 * high * sin(time * .8 + slot * 2.1), .035 * sin(time * 1.1 + slot * 1.7), 0.); }`;function M(C,a){let d=new T,i=new v(new p(A.map(([T,C])=>new e(T,C))).getPoints(a?7:16),a?12:48);for(let e of[`position`,`normal`,`uv`])d.setAttribute(e,i.getAttribute(e));d.setIndex(i.index),d.setAttribute(`moored`,new g(new Float32Array(O.flat()),4)),d.instanceCount=O.length;let o=new m(d,new b({glslVersion:I,side:2,uniforms:{...C,mirrored:{value:a}},vertexShader:`
uniform float time, nears, beat, cheers, mirrored;
${c}
${j}
in vec4 moored;
out vec3 worldAt, worldNormal; out vec2 cloth; flat out float lit, kind;
void main() {
  float slot = floor(moored.x / 3.), gore = abs(sin(uv.x * 37.699));
  vec3 p = position; p.xz *= 1. + .04 * gore * smoothstep(-1.3, -.4, p.y) * smoothstep(1.06, .6, p.y);
  p = swayed(vec3(moored.x, moored.y + 1.30 * moored.z, 0.) + p * moored.z, slot);
  float s = p.x - nears;
  worldAt = onLine(s, p.y, ${k.toFixed(2)} - p.z); worldNormal = turnedAt(normal, s);
  cloth = uv; lit = swellOf(slot); kind = moored.w;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt.x, mirrored > .5 ? -worldAt.y : worldAt.y, worldAt.z, 1.);
}`,fragmentShader:`
precision highp float;
${x}
uniform float mirrored;
in vec3 worldAt, worldNormal; in vec2 cloth; flat in float lit, kind;
out vec4 result;
const vec3 CREAM = vec3(1., .72, .38), RED = vec3(.90, .070, .040), AMBER = vec3(1., .34, .045), ROSE = vec3(1., .17, .15), TEAL = vec3(.03, .33, .36);
void main() {
  if (ink > .5) discard;
  float round_ = cloth.x * 12., gore = floor(round_), seam = abs(fract(round_) - .5), nv = abs(dot(normalize(worldNormal), normalize(eye - worldAt)));
  vec3 other = kind < .5 ? RED : kind < 1.5 ? ROSE : kind < 2.5 ? TEAL : AMBER, c = mod(gore, 2.) < .5 ? CREAM : other;
  if (kind > .5 && kind < 1.5 && mod(gore, 4.) > 2.5) c = AMBER;
  /* A band of the other colour round its waist, and the name of nobody on it. */
  c = mix(c, mod(gore, 2.) < .5 ? other : CREAM, smoothstep(.012, .0, abs(cloth.y - .56) - .045));
  /* The flame is at the mouth: brightest there, deep at the edges, a dark thread at every seam. */
  c *= (.34 + (.75 + 1.7 * lit) * exp(-cloth.y * 2.1)) * (.30 + .80 * nv) * mix(.55, 1., smoothstep(.5, .455, seam));
  c += vec3(1., .5, .16) * .22 * (.4 + lit) * exp(-cloth.y * 7.);
  if (mirrored > .5) { if (worldAt.y < .01) discard; result = vec4(c * (1. - lightGone) * .9, clamp(worldAt.y * .25, 0., .5) + .5); return; }
  result = finished(c * (1. - lightGone), worldAt);
}`}));return o.frustumCulled=!1,o.renderOrder=1.5,o}var N={set:{light:.85,sky:1,bulbs:15,windows:3},setHelpers:`
uniform float nears, beat, cheers;
${_}
${j}
/** From the front and nearly level: nothing but a portrait is looked at like that. */
bool isPortrait() { return viewMatrix[1][2] < .4 && abs(viewMatrix[0][2]) < .05; }
void layAlong(inout vec3 p, inout vec3 n) { float s = p.x - nears; n = turnedAt(n, s); p = onLine(s, p.y, SEAM - p.z); }`,setMotion:`
  if (pattern == 16) { float slot = floor(worldAt.x / 3.); worldAt = swayed(worldAt, slot); surface4.z *= .9 + .1 * swellOf(slot); }
  /* The first name board, smaller for as long as somebody stands close before it, so that it can be read. Its feet stay on the ground. */
  if (pattern == 17 && isPortrait() && abs(worldAt.x - ${4.55.toFixed(2)}) < 3.) {
    float foot = .5, high = ${1.02.toFixed(2)}, small = ${.66.toFixed(2)}, lifted = high + (foot - high) * small;
    worldAt.x = ${4.55.toFixed(2)} + (worldAt.x - ${4.55.toFixed(2)}) * small;
    worldAt.y = worldAt.y > foot ? high + (worldAt.y - high) * small : worldAt.y * lifted / foot;
  }
  if (pattern > 7) layAlong(worldAt, worldNormal);`};async function P({light:e,build:T,reflect:C}){let[I,m]=await Promise.all([E(a),i(o),d.ready]),v={value:w},b={value:0},p={value:0},{seen:s,mirror:x}=r(u(I,d.decodeGltfBuffer),N,e,m,{nears:v,beat:b,cheers:p}),g={...e,nears:v,beat:b,cheers:p},_=M(g,0),c=M(g,1);T(s,m),C(x),T(_),C(c);let y=0;return{update(e,T,C){v.value=e??-1e3,b.value=T,p.value=C,s.visible=x.visible=_.visible=c.visible=e!==null||y++<D}}}var F=`
${c}
out vec3 worldAt, strip;
void main() {
  strip = position; worldAt = onLine(position.x, position.y, position.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
  /* In front of the sky and behind everything else, a train beside us too. */
  gl_Position.z = gl_Position.w * .9999;
}`,f=`
precision highp float;
${x}
${C}
uniform sampler2D country;
uniform float time, rush, leans, looksAlong, nears, beat, cheers;
in vec3 worldAt, strip;
out vec4 result;
const float HORIZON = .30, WATER = -.80;
const vec3 MOON = vec3(.66, .84, 1.05);
float within(float d, float w) { return smoothstep(w, -w, d); }
float noise(vec2 p) { return textureLod(caustics, vec2(fract(p.x) * .496 + .002, .505 + fract(p.y) * .49), 1.5).r; }
/** Those that have set off already: where, how large, and the beat of its burner. They go up, a little with every breath of their fire. */
const vec4 ALOFT[12] = vec4[12](vec4(.9, 1.55, .20, 0.), vec4(2.6, .92, .10, 3.), vec4(3.9, 1.95, .26, 5.), vec4(5.7, 1.22, .13, 2.), vec4(7.0, 2.35, .19, 7.), vec4(8.6, 1.02, .09, 4.), vec4(10.2, 1.72, .22, 1.), vec4(12.7, 1.05, .11, 6.), vec4(13.7, 2.05, .27, 3.), vec4(15.4, 1.32, .13, 0.), vec4(16.6, 2.5, .20, 5.), vec4(18.2, 1.45, .17, 2.));
vec4 lantern(vec2 p, float slot, float w) {
  float t = mod(beat - slot, 8.), lit = max(smoothstep(0., .22, t) * exp(-t * .62), cheers);
  float belly = p.y > .1 ? sqrt(max(0., 1. - (p.y - .1) * (p.y - .1) * 1.085)) : mix(.17, 1., smoothstep(-1.3, .1, p.y)), across = p.x / max(belly, .02);
  float silk = within(abs(p.x) - belly, w) * step(-1.3, p.y) * step(p.y, 1.06), gore = floor(asin(clamp(across, -1., 1.)) * 2.55 + 40.);
  vec3 a = mod(slot, 3.) < .5 ? vec3(.92, .09, .05) : mod(slot, 3.) < 1.5 ? vec3(1., .40, .07) : vec3(.10, .42, .46);
  vec3 c = mix(a, vec3(1., .74, .42), mod(gore, 2.)) * (.50 + (.55 + 1.5 * lit) * exp(-max(p.y + 1.1, 0.) * .85)) * (.45 + .55 * sqrt(max(0., 1. - across * across)));
  float basket = within(max(abs(p.x) - .22, abs(p.y + 2.05) - .17), w), ropes = within(abs(abs(p.x) - mix(.10, .20, (-1.3 - p.y) / .6)) - .012, w) * step(-1.9, p.y) * step(p.y, -1.3);
  c = mix(c, vec3(.16, .085, .035) * (.6 + 1.4 * lit), max(basket, ropes));
  c += vec3(1.7, .95, .35) * exp(-dot(p - vec2(0., -1.36), p - vec2(0., -1.36)) * 40.) * (.4 + 2. * lit);
  return vec4(c, max(silk, max(basket, ropes)));
}
/** Turns out of the strip's way: x of the nearest of those that come every so many tiles. */
float every(float x, float apart) { return (fract(x / apart + .5) - .5) * apart; }
float roundBox(vec2 p, vec2 half_, float r) { vec2 q = abs(p) - half_ + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
/** She stands in the last meadow and chews; when we are nearly past she looks up. p in tiles, from where her feet are; up: 0..1. Returns a colour, and how much of her is there. */
vec4 cow(vec2 p, float up) {
  float chews = .006 * sin(time * 5.) * (1. - up);
  float body = roundBox(p - vec2(.05, .30), vec2(.27, .125), .10), legs = 9.;
  for (int k = 0; k < 4; k++) legs = min(legs, roundBox(p - vec2(k < 2 ? -.17 + float(k) * .08 : .15 + float(k - 2) * .09, .11), vec2(.021, .12), .012));
  vec2 head = mix(vec2(-.36, .15), vec2(-.31, .47), up) + vec2(0., chews), h = p - head;
  vec2 neckTo = head - vec2(-.17, .33), along = p - vec2(-.17, .33);
  float neck = length(along - neckTo * clamp(dot(along, neckTo) / dot(neckTo, neckTo), 0., 1.)) - .062;
  float face = roundBox(h, vec2(.062, .080), .045), ears = roundBox(vec2(abs(h.x) - .092, h.y - .040), vec2(.042, .017), .015), horns = length(vec2(abs(h.x) - .052, h.y - .100)) - .017;
  float tail = roundBox(p - vec2(.335, .25), vec2(.011, .13), .01), all = min(min(min(body, legs), min(neck, face)), min(min(ears, horns), tail));
  vec3 hide = mix(vec3(.62, .66, .66), vec3(.030, .030, .036), smoothstep(.02, -.02, min(length((p - vec2(-.05, .34)) * vec2(1., 1.3)) - .10, min(length((p - vec2(.20, .27)) * vec2(1., 1.2)) - .085, length(h - vec2(.045, .03)) - .045))));
  hide *= .45 + .75 * smoothstep(.10, .50, p.y);
  hide = mix(hide, vec3(.62, .34, .32), within(roundBox(h + vec2(0., .058), vec2(.050, .028), .025), .008));
  /* Our lamps, in both her eyes. */
  hide = mix(hide, vec3(.01), within(length(vec2(abs(h.x) - .032, h.y - .018)) - .015, .005) * step(.3, up));
  hide += vec3(2.2, 1.5, .7) * within(length(vec2(abs(h.x) - .034, h.y - .024)) - .006, .004) * smoothstep(.6, 1., up);
  return vec4(hide, within(all, .009));
}
/** A farm where somebody is still up: a barn, a silo, a house with one lit window, and a cat in it. */
vec4 farm(vec2 p) {
  float house = max(roundBox(p - vec2(0., .22), vec2(.34, .24), .0), 0.), roof = max(p.y - (.80 - abs(p.x) * .85), .44 - p.y);
  float barn = roundBox(p - vec2(-1.05, .25), vec2(.50, .26), .0), top = max(p.y - (1.02 - max(abs(p.x + 1.05) - .22, 0.) * .85 - abs(p.x + 1.05) * .22), .50 - p.y), silo = min(roundBox(p - vec2(-1.78, .42), vec2(.14, .44), .0), length(p - vec2(-1.78, .86)) - .14);
  float chimney = roundBox(p - vec2(.20, .78), vec2(.045, .13), .0), fence = min(max(abs(abs(p.y - .11) - .045) - .010, abs(p.x - 1.05) - .70), max(roundBox(vec2(every(p.x, .20), p.y - .09), vec2(.012, .10), .0), abs(p.x - 1.05) - .70));
  vec2 leaf = p - vec2(.76, .62);
  float tree = min(min(min(length(leaf) - .20, length(leaf - vec2(-.19, -.06)) - .14), min(length(leaf - vec2(.20, -.04)) - .15, length(leaf - vec2(.05, .17)) - .15)), roundBox(p - vec2(.76, .2), vec2(.028, .24), .0));
  float walls = min(house, min(barn, silo)), all = min(min(min(walls, roof), min(top, chimney)), min(fence, tree));
  /* Boards, and the moon from the right. */
  float board = .80 + .20 * smoothstep(.06, .14, abs(fract(p.x * 11.) - .5) * 2.);
  vec3 c = vec3(.110, .135, .130) * (.75 + .5 * smoothstep(-.4, .4, p.x));
  c = mix(c, vec3(.085, .024, .022) * board * (.6 + .9 * smoothstep(-1.6, -.5, p.x)), within(barn, .01));
  c = mix(c, vec3(.050, .078, .095) + MOON * .09 * smoothstep(-.35, .35, max(p.x, -9.) < -.52 ? p.x + 1.05 : p.x), max(within(roof, .01), within(top, .01)));
  c = mix(c, vec3(.30, .36, .36) * .5, within(abs(roundBox(p - vec2(-1.05, .20), vec2(.17, .19), .0)) - .012, .006));
  c = mix(c, vec3(.008, .026, .024) + MOON * .07 * smoothstep(.0, .32, leaf.x * .6 + leaf.y), within(tree, .02));
  vec2 pane = p - vec2(-.10, .27);
  float lit = within(roundBox(pane, vec2(.085, .10), .008), .006), bars = max(within(abs(pane.x) - .006, .004), within(abs(pane.y - .01) - .006, .004)), cat = min(length((pane - vec2(.03, -.062)) * vec2(1., .8)) - .030, length(pane - vec2(.03, -.018)) - .017);
  c = mix(c, vec3(2.6, 1.35, .42) * (1. - .85 * max(bars, within(cat, .004))), lit);
  c += vec3(1., .50, .15) * .22 * exp(-dot(pane, pane) * 16.);
  return vec4(c, within(all, .012));
}
/** A level crossing: a gate in red and white, its two lamps, the keeper's cottage, and somebody on a bicycle who has been waiting since Thursday. */
vec4 crossing(vec2 p, float blur) {
  float w = .008 + blur, gate = roundBox(p - vec2(0., .36), vec2(.95, .034), .0), under = roundBox(p - vec2(0., .16), vec2(.95, .012), .0), posts = roundBox(vec2(abs(p.x) - .95, p.y - .27), vec2(.035, .32), .01);
  float slats = max(roundBox(vec2(every(p.x, .19), p.y - .25), vec2(.007, .10), .0), abs(p.x) - .95);
  vec2 rider = p - vec2(.18, .06), wheel = vec2(abs(rider.x - .10) - .25, rider.y - .20);
  /* One foot on the ground, one hand up: he thought it was the last one. */
  float person = min(length(rider - vec2(-.02, .98)) - .098, roundBox(rider - vec2(.02, .70), vec2(.092, .19), .08)), waves = .10 * sin(time * 7.);
  vec2 arm = rider - vec2(-.05, .80), up = vec2(-.20 - waves, .26);
  person = min(person, length(arm - up * clamp(dot(arm, up) / dot(up, up), 0., 1.)) - .032);
  float cap = roundBox(rider - vec2(-.05, 1.06), vec2(.13, .030), .028), bicycle = min(abs(length(wheel) - .165) - .014, min(roundBox(rider - vec2(.10, .36), vec2(.24, .016), .0), roundBox(rider - vec2(-.14, .40), vec2(.014, .17), .0)));
  vec3 c = mix(vec3(.62, .60, .55), vec3(.55, .035, .025), smoothstep(-w * 3., w * 3., every(p.x, .38)) * step(.12, abs(every(p.x, .38)) + 1.));
  c *= .75;
  vec3 coat = mix(vec3(.050, .080, .115), vec3(.50, .36, .27), within(length(rider - vec2(-.02, .97)) - .080, w));
  coat = mix(coat, vec3(.10, .035, .03), within(cap, w)) * (.8 + .9 * smoothstep(.1, -.1, rider.x)) + vec3(.16, .010, .004);
  vec4 all = vec4(mix(vec3(.02, .025, .03), coat, within(min(person, cap), w)), within(min(min(person, cap), bicycle), w));
  all = mix(all, vec4(vec3(.17, .20, .21), 1.), within(min(slats, under), w));
  all = mix(all, vec4(c, 1.), within(min(gate, posts), w));
  float lamp = length(vec2(abs(p.x) - .95, p.y - .70));
  all.rgb = mix(all.rgb, vec3(3.2, .16, .06), within(lamp - .060, w));
  all.a = max(all.a, within(lamp - .060, w));
  return all;
}
/** One of three painted strips: x along it, y from its foot. What it covers, its lights, and how much moon lies on it. */
vec3 painted(float x, float y, float row) {
  float inside = step(0., y) * step(y, .985);
  return texture(country, vec2(x, (row + 1. - clamp(y, .012, .985)) / 3.)).rgb * inside;
}
void main() {
  if (ink > .5) discard;
  float s = strip.x + tide;
  /* The last of the rain hangs about the end of the platform. */
  if (s - ${(l[1]-3).toFixed(1)} < 6. * speckle(gl_FragCoord.xy)) discard;
  /* The world stays level when we do not. */
  float y = strip.y - leans * mix(3.2, (worldAt.z - 3.) * 1.35, looksAlong), x = strip.x;
  float moonAt = mix(${S.wide.toFixed(2)}, passing.z + ${S.along.toFixed(2)}, looksAlong);

  float up = y - HORIZON;
  /* 1 where solid ground is below us, 0 where there is only the river. */
  float ground = max(smoothstep(${(y[0]+1.2).toFixed(1)}, ${(y[0]-1.2).toFixed(1)}, s), smoothstep(${(y[1]-1.2).toFixed(1)}, ${(y[1]+1.2).toFixed(1)}, s));
  /* 1 where the land has ended: a cliff, and below it the clouds. */
  float cliff = nears > -900. ? smoothstep(-6., -2.5, x + nears) : 0.;
  vec3 c = mix(vec3(.085, .165, .225), vec3(.020, .046, .095), smoothstep(0., 1.2, up));
  vec2 to = vec2(x - moonAt, (y - .86) * .68);
  float d = length(to), cloud = smoothstep(.42, .66, noise(vec2(x * .07 + tide * .0012, y * .33)) * .7 + noise(vec2(x * .19 + tide * .002, y * .8)) * .3);
  c += MOON * (.55 * exp(-d * 2.4) + .24 * exp(-d * .7));
  c = mix(c, vec3(.085, .125, .16) + MOON * .60 * exp(-d * 1.7), cloud * .65);
  /* She has bags under her eyes. She has been following trains since Thursday. */
  float face = within(d - .26, .012), seas = noise(to * 1.2 + .3);
  vec3 moon = vec3(1.9, 1.78, 1.42) * (.72 + .5 * seas) * (.8 + .3 * dot(to, vec2(-1.3, 1.4)));
  for (int k = 0; k < 2; k++) { vec2 q = to - vec2(k == 0 ? -.095 : .087, .017); moon *= 1. - .62 * within(abs(length(q * vec2(1., 1.25)) - .048) - .008, .007) * step(q.y, .006) - .30 * within(length(q + vec2(0., .058)) - .033, .014); }
  moon *= 1. - .5 * within(length((to + vec2(0., .115)) * vec2(1., 1.6)) - .028, .010);
  c = mix(c, moon, face * (1. - cloud * .45));

  /* The valley: as one looks down from a viaduct, near water fast and far water slow. */
  float t = clamp((y - WATER) / (HORIZON - WATER), 0., 1.), deep = 1. / (1.06 - t);
  if (y < HORIZON) {
    float drift = tide / (.7 + deep * 1.5);
    float ripple = (noise(vec2((x * .9 + drift) * .10, t * 5. + time * .012)) - .5) * .5;
    /* Banks: meadows with the mist lying on them, that come and go. */
    float land = noise(vec2((x + drift * 1.4) * .021 + .13, .37)) * 1.3 + noise(vec2((x + drift * 1.4) * .09, t * .9)) * .35;
    /* The valley opens under us and closes again, its far side later than its near one. */
    float opens = s - t * 9., shore = max(smoothstep(${(y[0]-1).toFixed(1)}, ${(y[0]-2.5).toFixed(1)}, opens + ripple * 3.), smoothstep(${(y[1]+1).toFixed(1)}, ${(y[1]+2.5).toFixed(1)}, s + t * 9. + ripple * 3.));
    float bank = max(shore, smoothstep(.0, .025, t - .90 + (land - .85) * .16));
    /* Most of the picture is either river or meadow: neither is made where only the other one is seen. */
    vec3 water = vec3(0.), meadow = vec3(0.);
    if (bank < 1. && cliff < 1.) {
      water = mix(vec3(.012, .046, .058), vec3(.080, .160, .200), t * t);
      /* Moonlight in it, always just there. */
      float beam = abs(x - moonAt + ripple * .5) / (.12 + .42 * (1. - t));
      float glints = smoothstep(.50, .78, noise(vec2((x * 2. + drift * .4) * .35, t * 13. + time * .05)));
      water += MOON * exp(-beam * beam * 1.3) * (.22 + 2.4 * glints) * (.45 + .55 * t);
      /* The viaduct upside down: its arches run by, our windows stay where they are. */
      float across = x + ripple * .28, below = (t - .36) + ripple * .035;
      /* Seen in water the parapet is lowest: from there upwards the deck, the spandrels, and the piers down to where they stand. */
      float pier = abs(fract((across + tide * .72) / 1.30) - .5) * 1.30, opening = within(length(vec2(pier, max(0., .10 - below) * 4.2)) - .47, .03) * step(.035, below);
      float viaduct = smoothstep(-.012, .012, below) * smoothstep(.44, .34, below) * (1. - opening);
      water = mix(water, vec3(.006, .012, .016) + MOON * .03 * within(abs(below - .035) - .008, .006), viaduct * .92);
      float carriage = smoothstep(-.115, -.105, below) * step(below, .0), slot = fract(across / 2.7);
      water = mix(water, vec3(.005, .014, .013), carriage * .85 * step(.02, slot));
      float pane = within(abs(fract(across / .30) - .5) * .30 - .088, .022) * step(.05, slot) * step(slot, .97), lit = within(abs(below + .058) - .026, .012);
      water += vec3(1., .52, .17) * pane * (lit * 2.6 + .30 * smoothstep(-.34, -.10, below) * step(below, -.07)) * (.6 + .7 * noise(vec2(x * .5, t * 6. + time * .06)));
    }
    if (bank > 0. && cliff < 1.) {
      meadow = mix(vec3(.018, .044, .038), vec3(.070, .130, .130), t) * (.6 + .8 * noise(vec2((x + drift * 1.4) * .11, deep * .31)));
      /* Fields in the moonlight: each of its own colour, hedges between them, mist in the hollows, sheep that nobody is counting. */
      float over = x + drift * 1.4, slope = over * .33 + t * 2.1, plot = floor(slope) + 7. * floor(t * 3.4 + .25 * sin(over * .21)), own = fract(sin(plot * 12.9898) * 43758.5);
      vec2 border = vec2(abs(fract(slope) - .5), abs(fract(t * 3.4 + .25 * sin(over * .21)) - .5));
      meadow = mix(meadow, meadow * mix(vec3(.55, .80, .75), vec3(1.7, 1.55, 1.15), own), .85) * (.86 + .14 * sin((slope * 26. + t * 40.) * (own > .5 ? 1. : .4)));
      float hedge = max(smoothstep(.462, .478, border.x), smoothstep(.455, .48, border.y + .03 * noise(vec2(over * .4, .2))));
      meadow = mix(meadow, vec3(.006, .018, .016), hedge * .85);
      meadow += MOON * .05 * smoothstep(.43, .46, border.y) * (1. - hedge);
      vec2 fold = vec2(over * 2.2, t * 15.), sheep = fract(fold) - .5;
      float woolly = step(.86, fract(sin(dot(floor(fold), vec2(41.7, 289.1))) * 43758.5)) * step(.55, own) * step(t, .82);
      meadow = mix(meadow, vec3(.42, .52, .56), woolly * within(length(sheep * vec2(1., 1.5)) - .17, .06));
      meadow = mix(meadow, vec3(.13, .20, .23), smoothstep(.50, .72, noise(vec2(over * .035 + time * .002, t * .5 + .3))) * .75 * smoothstep(.1, .5, t));
    }
    c = mix(water, meadow, bank);
    c = mix(c, vec3(.120, .190, .220), smoothstep(.72, 1., t) * .7);
  }

  if (cliff > 0. && y < HORIZON + .1 && y > -.9) {
    /* A sea of cloud with the moon on it, and what light comes down from the balloons. */
    float far_ = x + tide * .05, heap = noise(vec2(far_ * .06 * (1.6 - t), t * 1.1 + time * .003)) * .62 + noise(vec2(far_ * .17 * (1.6 - t), t * 2.6 - time * .004)) * .38;
    float crest = smoothstep(.38, .66, heap + .10 * sin(t * 26. + heap * 9.));
    vec3 sea = mix(vec3(.035, .075, .125), vec3(.27, .38, .47), crest) * (.55 + .6 * t) + MOON * .42 * crest * exp(-abs(x - moonAt) * .42) + vec3(.34, .14, .05) * crest * (1. - t) * .55;
    c = mix(c, sea, cliff * smoothstep(HORIZON + .08, HORIZON - .02, y - .06 * heap));
  }

  /* Hills with a village that has given up on the night, trees on the bank, and now and then a wood right beside us. */
  vec3 far = painted((x + tide * .055) * .038, (y - HORIZON + .04) / .46, 0.), mid = painted((x + tide * .17) * .046 + .4, (y - HORIZON + .22) / .50, 1.);
  c = mix(c, vec3(.045, .092, .115) + MOON * .16 * far.b, far.r * (1. - cliff)) + vec3(1.6, .82, .28) * far.g * (1. - cliff);
  c = mix(c, vec3(.014, .036, .042) + MOON * .22 * mid.b, mid.r * (1. - cliff)) + vec3(1.9, .95, .30) * mid.g * (1. - cliff);
  float wood = (1. - cliff) * ground * smoothstep(.40, .52, noise(vec2(s * .016 + .30, .81)) + .4 * smoothstep(14., 4., s - ${l[1].toFixed(1)}));
  vec3 near = painted((x + tide * .62) * .060, (y + 1.06) / 1.25, 2.);
  c = mix(c, vec3(.006, .016, .017) + MOON * .12 * near.b + vec3(.10, .045, .012) * smoothstep(-.1, -1., y), near.r * wood);

  /* The parapet, near enough to touch: our lamps run along it, faster than its stones can be counted. */
  float edge = y + .84 - ground * .10 * noise(vec2(s * .05, .3)), blur = .02 + rush * .16;
  if (edge < .02 && cliff < .5) {
    float block = fract(s * .8), joint = smoothstep(.0, blur * .5, min(block, 1. - block));
    vec3 stone = vec3(.075, .068, .058) * mix(.5, 1., joint) * (.7 + .6 * noise(vec2(s * .03, y * .6)));
    float lamps = .45 + .55 * smoothstep(.42 + rush * .2, .0, abs(fract(x / 1.2) - .5));
    /* On the ground there is a hedge instead. */
    stone = mix(stone, vec3(.020, .040, .022) * (.3 + 1.6 * noise(vec2(s * .09, y * 1.7))), ground);
    c = stone * (MOON * .5 + vec3(1., .56, .22) * 2.4 * lamps * smoothstep(-.34, .0, edge)) + MOON * .10 * within(abs(edge) - .012, .012);
  }
  /* The farm, the cow and the crossing are where there is ground to stand on, each at the pace of its own distance. */
  float farmX = every(x + tide * .30 - 22., 44.), farmY = y + .30;
  if (abs(farmX) < 2.2 && farmY > -.02 && farmY < 1.2 && ground > .5 && cliff < .1) { vec4 seen = farm(vec2(farmX, farmY) * 1.15); c = mix(c, seen.rgb, seen.a); }
  float cowX = every(x + tide * .40 - 30., 37.);
  if (abs(cowX) < .7 && y > -.80 && y < .1 && ground > .5 && cliff < .1) { vec4 seen = cow(vec2(cowX, y + .72), smoothstep(moonAt + 1., moonAt - .3, x)); c = mix(c, seen.rgb, seen.a); }
  float crossingX = min(abs(s - ${n[0].toFixed(1)}), abs(s - ${n[1].toFixed(1)})) == abs(s - ${n[0].toFixed(1)}) ? s - ${n[0].toFixed(1)} : s - ${n[1].toFixed(1)};
  if (abs(crossingX) < 3. && cliff < .1) {
    /* The road comes down to it, wet, with the red lamps in it. */
    float road = within(abs(crossingX) - .85 + .35 * t, .03) * step(y, HORIZON - .04) * step(-.84, y);
    c = mix(c, vec3(.045, .068, .082) + MOON * .10 * smoothstep(.35, .0, abs(crossingX - .25)) + vec3(.34, .018, .008) * exp(-abs(abs(crossingX) - .82) * 9.) * (1. - t), road);
    vec4 seen = crossing(vec2(crossingX, y + .84), rush * .010);
    c = mix(c, seen.rgb, seen.a);
    c += vec3(1., .05, .02) * .30 * exp(-length(vec2(abs(crossingX) - .95, y + .14)) * 6.);
  }
  /* Telegraph poles, on the beat of the rails, and the wires that rise and fall between them. */
  float post = fract(s / ${h.toFixed(1)}) - .5, wide = .012 + rush * .020, pole = within(abs(post) * ${h.toFixed(1)} - .045, .012 + rush * .085) * step(-.86, y) * mix(1., .55, rush);
  float arm = within(abs(y - 1.22) - .025, .01) * within(abs(post) * ${h.toFixed(1)} - .30, .05 + rush * .2);
  float sag = .30 * (1. - 4. * (abs(post) - .5) * (abs(post) - .5));
  float wire = 0.;
  for (int k = 0; k < 3; k++) wire = max(wire, within(abs(y - 1.27 + float(k) * .11 + .30 - sag) - .004, .006 + rush * .004));
  c = mix(c, vec3(.004, .007, .009), max(max(pole, arm * .8), wire * .75) * step(cliff, .3));
  if (nears > -900. && y > .3) for (int k = 0; k < 12; k++) {
    /* Further away than the halt, so they come into sight before it and arrive with it. */
    vec4 it = ALOFT[k];
    vec2 p = (vec2(x, y) - vec2(it.x - nears * .22 + .06 * sin(time * .21 + it.w * 2.), it.y + .05 * sin(time * .37 + it.w))) / it.z;
    c += vec3(1., .42, .13) * .075 * exp(-dot(p, p) * .30);
    if (abs(p.x) > 1.1 || p.y > 1.1 || p.y < -2.3) continue;
    vec4 seen = lantern(p, it.w, .012 / it.z);
    c = mix(c, seen.rgb, seen.a);
  }

  /* Out of the station's glow and into the night. */
  c = mix(c, vec3(.10, .085, .06), .55 * smoothstep(5., 0., s - ${l[1].toFixed(1)}));
  result = vec4(c * (1. - lightGone), .93);
}`;async function L(e){let[T,C]=await Promise.all([i(s),P(e)]),v={value:w},p={value:0},a={value:0},d={value:0},o={value:0},r={value:0},u=new m(t([[.015,-.02],[1.04,-1.15],[1.04,14]],-18,44),new b({glslVersion:I,uniforms:{...e.light,country:{value:T},rush:d,leans:o,looksAlong:r,nears:v,beat:p,cheers:a},vertexShader:F,fragmentShader:f,side:2,depthWrite:!1}));return u.frustumCulled=!1,u.renderOrder=2.5,e.build(u,T),{update(e,T,I,m,b,i){d.value=e,o.value=T,r.value=+!!I,v.value=m??-1e3,p.value=b,a.value=i,C.update(m,b,i)}}}export{L as country};