import{t as e}from"./casserole-D5P_7Tfs.js";import{D as t,I,P as r,T,U,W,Y as s,c,it as u,l,n,rt as f,x}from"./render-XTDUIy1n.js";import{t as m}from"./BufferGeometryUtils-BALJycRH.js";import{t as h}from"./world-DOc6skV4.js";var g={x:5.2,y:-3.2,z:-1.3,r:6},_={x:14.6,y:1,z:3,r:4.9},v=`float closeness() { return smoothstep(.40, .66, viewMatrix[1][2]) * step(viewMatrix[0][2], -.3); }`,y=`
const vec3 EAST_AT = vec3(${_.x.toFixed(2)}, ${_.y.toFixed(2)}, ${_.z.toFixed(2)}), EAST_CLOSE = vec3(8.8, -2.75, 3.);
vec3 leant(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x + s * v.y, -s * v.x + c * v.y, v.z); }
${v}
vec3 eastPlace(vec3 p) { float k = closeness(); return leant(p - EAST_AT, k * .5) + mix(EAST_AT, EAST_CLOSE, k); }
vec3 eastTurn(vec3 n) { return leant(n, closeness() * .5); }
`,b=`
uniform float handAt;
/** It has been trying to get to twelve for nine days: four ticks forward, and on the fifth it slips back. */
float creep(float beat) {
  float bar = floor(beat / 2.), in2 = fract(beat / 2.) * 2., step = mod(bar, 8.);
  float before = max(0., step - 1.), settle = 1. - exp(-in2 * 9.) * cos(in2 * 26.);
  float at = step < .5 ? 6. * (1. - settle) : before + settle;
  return radians(.32) * at * (1. - min(1., abs(handAt) * 30.)) + handAt;
}`,p=`
  if (pattern > 7) {
    float swing = sin(tide * .78540);
    if (pattern == 8) spin(worldAt, worldNormal, vec2(-1.15, 6.3), .27 * swing);
    else if (pattern == 9) spin(worldAt, worldNormal, vec2(.95, 1.12), ticking(tide) * .1745);
    else if (pattern == 10) spin(worldAt, worldNormal, vec2(2.02, 1.98), -ticking(tide) * .314);
    else if (pattern == 11) spin(worldAt, worldNormal, vec2(2.02, .72), -ticking(tide) * .5236);
    else if (pattern == 12) spin(worldAt, worldNormal, vec2(${g.x.toFixed(2)}, ${g.y.toFixed(2)}), creep(tide));
    else if (pattern == 13 || pattern == 14) {
      if (pattern == 14) { vec3 q = worldAt - EAST_AT; float a = -creep(tide), c = cos(a), s = sin(a); worldAt.yz = EAST_AT.yz + vec2(c * q.y - s * q.z, s * q.y + c * q.z); }
      worldAt = eastPlace(worldAt); worldNormal = eastTurn(worldNormal);
    } else if (pattern == 15) {
      float k = closeness(), a = .26 * swing, c = cos(a), s = sin(a);
      vec2 q = worldAt.yz - vec2(7.4, 3.);
      worldAt.yz = vec2(7.4, 3.) + vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      worldAt.x -= 3.2 * k; worldAt.y += .1 * k;
    } else if (pattern == 16) worldAt.y += .32 * sin(tide * .049);
    else if (pattern == 17) worldAt.y -= .5 * sin(tide * .049);
    else if (pattern == 18) { float a = stirred * .5 * sin(time * 8. + worldAt.x), c = cos(a), s = sin(a); vec2 q = worldAt.yz - vec2(1.54, -.75); worldAt.yz = vec2(1.54, -.75) + vec2(c * q.x - s * q.y, s * q.x + c * q.y); }
    else if (pattern == 19) spin(worldAt, worldNormal, vec2(3.68, 1.04), .05 * sin(tide * 1.5708) + stirred * .25 * sin(time * 7.));
  }`,S=`
${y}
${b}
/** About an axis along z. */
void spin(inout vec3 p, inout vec3 n, vec2 about, float a) {
  mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  p.xy = about + m * (p.xy - about); n.xy = m * n.xy;
}
/** An escapement: a tooth a beat, with a little recoil. */
float ticking(float beat) { float t = fract(beat); return floor(beat) + 1. - exp(-t * 11.) * cos(t * 24.); }
`,C=e=>e.toFixed(2),w=`
const vec3 NORTH_AT = vec3(${C(g.x)}, ${C(g.y)}, ${C(g.z)});
const float NORTH_R = ${C(g.r)}, EAST_R = ${C(_.r)};
/** The way the light travels: into the hall, down, and towards the band. */
const vec3 FALLS = vec3(-.52, -.40, .76);
const vec3 MOON_BLUE = vec3(.50, .68, 1.);

/** Behind the queue it stands low, so that everybody is dark against it. */
vec2 heartOf(float far) { return far > .5 ? mix(vec2(.17, .20), vec2(-.20, .66), closeness()) : vec2(.20, .775); }
/** Iron between here and the moon: 0..1, the softer the higher the level. */
float ironAt(sampler2D dial, vec2 p, float level) { return textureLod(dial, p * .5 + .5, level).b; }

/** What the glass gives off: a bright heart, then ivory, amber-grey and blue. */
vec3 glassAt(sampler2D dial, vec2 p, float far) {
  vec2 q = p - heartOf(far);
  float d = length(q * vec2(.92, 1.12));
  float drift = time * .0045;
  float cloud = textureLod(dial, p * vec2(.36, .62) + vec2(drift, .1 + far * .37), 1.).r * .65 + textureLod(dial, p * vec2(.8, 1.3) + vec2(drift * 1.7, .5), 1.).r * .35;
  float mottle = textureLod(dial, p * 1.9 + far * .3, 0.).g;
  vec3 c = mix(vec3(.86, .60, .34) * .62, vec3(.20, .33, .60) * .50, smoothstep(.20, .60, d));
  c = mix(c, vec3(.06, .14, .36) * .42, smoothstep(.50, .98, d));
  /* The queue sees all of a dial, from near: there the glow is wider. */
  float wide = far * (1. - closeness());
  c = c * (1. + .9 * wide) + vec3(1., .84, .58) * .95 * wide * exp(-d * d * 5.5);
  c += vec3(1., .80, .48) * 1.05 * exp(-d * d * 24.) + vec3(1., .94, .78) * 3.4 * smoothstep(.150, .100, d + (mottle - .5) * .012);
  float veil = smoothstep(.46, .68, cloud);
  c *= 1. - .60 * veil * smoothstep(.06, .26, d);
  /* Thin edges of the clouds light up near the moon. */
  c += vec3(1., .88, .66) * .55 * smoothstep(.40, .49, cloud) * smoothstep(.60, .50, cloud) * exp(-d * d * 7.);
  return c * (.80 + .40 * mottle);
}

/** Where a ray that is here now came through the dial. */
vec2 throughGlass(vec3 p) { float t = (p.z - NORTH_AT.z) / FALLS.z; return (p.xy - FALLS.xy * t - NORTH_AT.xy) / NORTH_R; }
/** How much moon arrives there, by the clouds, the round of the opening and its iron. */
float arrives(sampler2D dial, vec3 p, float level) {
  vec2 q = throughGlass(p);
  float d = length(q - heartOf(0.));
  return smoothstep(1., .93, length(q)) * step(-.14, q.y * NORTH_R + NORTH_AT.y) * (1. - ironAt(dial, q, level)) * mix(.35, 1., exp(-d * d * 5.));
}

/** Machinery further in, that one only guesses at: a wheel as a soft shape. */
float cogShape(vec2 p, float r, float teeth, float turn, float soft) {
  float l = length(p), a = atan(p.y, p.x) + turn;
  float edge = r + .035 * r * smoothstep(-.4, .4, sin(a * teeth));
  float rim = smoothstep(edge + soft, edge - soft, l) * smoothstep(r * .76 - soft, r * .76 + soft, l);
  float spoke = smoothstep(.10 * r + soft, .10 * r - soft, abs(sin(a * 2.5)) * l * .4) * step(l, r * .8);
  return max(max(rim, spoke), smoothstep(r * .22 + soft, r * .22 - soft, l));
}
float machinery(vec2 p) {
  float t = tide * .035;
  return max(max(cogShape(p - vec2(2.75, 1.75), 1.15, 26., t, .07), cogShape(p - vec2(-.35, 1.65), 1.35, 30., -t * .85, .07)), max(cogShape(p - vec2(4.5, 3.0), .80, 18., -t * 1.44, .07), cogShape(p - vec2(9.9, 1.9), 1.25, 28., t * .9, .08)));
}`,i=`
${y}
in float side;
uniform float mirrored;
out vec3 worldAt; out vec2 at; flat out float far, closer;
void main() {
  closer = closeness();
  at = uv; far = side;
  worldAt = side > .5 ? eastPlace(position) : position;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt.x, mirrored > .5 ? -worldAt.y : worldAt.y, worldAt.z, 1.);
}`,E=`
precision highp float;
${x}
uniform float time, mirrored;
${b}
${v}
${w}
in vec3 worldAt; in vec2 at; flat in float far, closer;
out vec4 result;
/** The shadow of a hand outside: a bar from the middle, soft because the glass is thick. */
float handShadow(vec2 p, float turn, float reach, float wide) {
  vec2 d = vec2(sin(turn), cos(turn));
  float along = dot(p, d), across = abs(p.x * d.y - p.y * d.x);
  return smoothstep(wide + .022, wide - .012, across) * smoothstep(reach + .03, reach - .03, along) * step(-.1, along);
}
void main() {
  if (ink > .5) discard;
  float r = length(at);
  if (r > 1.) discard;
  vec3 c = glassAt(caustics, at, far);
  /* Panes: each a little different, with a dark seam that light leaks past. */
  float turn = atan(at.x, at.y) / 6.28318, count = r < .60 ? 12. : r < .86 ? 24. : 60., place = turn * count + (r < .60 ? 0. : .5), seam = abs(fract(place) - .5) / count * 6.28318 * r;
  float pane = fract(sin(floor(place) * 12.9898 + count + far * 3.1) * 43758.5453);
  c *= (.86 + .24 * pane) * mix(vec3(1.), vec3(1.05, .98, .88), fract(pane * 7.3)) * mix(.62, 1., smoothstep(.001, .011, abs(seam - 3.14159 * r / count) ));
  /* The iron darkens the glass about itself, as thick glass does. */
  c *= 1. - .42 * ironAt(caustics, at, 3.4);
  float shade = max(handShadow(at + vec2(.028, -.02), -radians(330.) - creep(tide), .86, .022), handShadow(at + vec2(.028, -.02), -radians(357.5), .56, .03));
  c *= 1. - .38 * shade;
  if (far < .5) c *= 1. - .70 * machinery(worldAt.xy);
  c *= mix(1., .55, smoothstep(.90, 1., r));
  c *= mix(1., 1.35, far * closer) * (1. - lightGone);
  if (mirrored > .5) { if (worldAt.y < .01) discard; result = vec4(c * .55, clamp(worldAt.y * .25, 0., .5) + .5); return; }
  /* The mist lies before it, not on it; a little out of focus, so that it bleeds round whatever stands before it. */
  result = vec4(mix(c, finished(c, worldAt).rgb, .35), max(0., finished(c, worldAt).a - .07));
}`;function D({x:e,y:t,z:I,r},T){let U=[],W=[];for(let[s,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])U.push(...T?[e+.05,t+c*r,I+s*r]:[e+s*r,t+c*r,I-.05]),W.push(s,c);return{position:U,uv:W,side:[,,,,].fill(+!!T)}}var O={key:.75,wash:.32},k=u/12,A=u/26,j=u/60,M=[[0,.1],[.17,.24],[.3,.52],[.62,.68],[.9,.97]],N={wide:{x:8.05,y:1.7,z:-.75,yaw:-1.15},tall:{x:9.22,y:.02,z:6.25,yaw:Math.PI-.35}},P={small:1.6,great:4.2},F={x:4.5,z:2.5},d=`
uniform float lanes, shift;
out vec3 worldAt; out vec2 light2;
void main() {
  worldAt = position + vec3(shift, 0., 0.); light2 = vec2(worldAt.x / 9., position.z / (lanes * ${T}));
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,L=`
precision highp float;
${c}
${l}
uniform float angle, shift;
out vec4 result;

const float QUARTER = 1.5707963;
vec2 turned(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
vec2 quarters(vec2 p, float k) { return k < .5 ? p : k < 1.5 ? vec2(p.y, -p.x) : k < 2.5 ? -p : vec2(-p.y, p.x); }
/** 1 inside, with an edge one pixel wide. */
float within(float d, float w) { return smoothstep(w, -w, d); }

void main() {
  vec2 p = vec2(worldAt.x, worldAt.z / ${T}) - vec2(${F.x} + shift, ${F.z});
  vec2 q = turned(p, -(angle - QUARTER * floor(angle / QUARTER + .5)));
  float r = length(q), round_ = atan(q.y, q.x), w = max(fwidth(p.x), fwidth(p.y));

  /* Each tile as it would lie to the right of the hub, so that the four sides are one drawing; the hub itself is four wedges. */
  vec2 o = clamp(floor(q + 1.5), 0., 2.) - 1., mine = q - o;
  bool hub = o == vec2(0.);
  float k = hub ? (abs(q.x) > abs(q.y) ? (q.x > 0. ? 0. : 2.) : (q.y > 0. ? 1. : 3.)) : o.x > 0. && o.y >= 0. ? 0. : o.y > 0. ? 1. : o.x < 0. ? 2. : 3.;
  vec2 board = quarters(mine, k) + .5;
  bool side = !hub && abs(o.x) + abs(o.y) < 1.5;
  vec2 at = (hub ? board * .999 : clamp(board, .003, .997)) + (hub || side ? vec2(1., 0.) : vec2(0.));
  vec3 albedo = toLinear(textureGrad(ground, at * .5, dFdx(p) * .5, dFdy(p) * .5).rgb), d = textureGrad(detail, at * .5, dFdx(p) * .5, dFdy(p) * .5).rgb;
  albedo *= hub ? vec3(1.75, 1.5, 1.25) : side ? vec3(1.22, 1.14, 1.) : vec3(1.12, 1.08, 1.);

  /* Brass: a line between the tiles, a ring about the hub, the rim and its teeth. */
  vec2 e = abs(fract(q) - .5);
  float seam = within(min(e.x, e.y) - .009, w) * step(max(abs(q.x), abs(q.y)), 1.49) * step(.5, r);
  float ring = within(abs(r - .47) - .022, w) + within(abs(r - .36) - .007, w);
  float minute = within(abs(fract(round_ / QUARTER * 15.) - .5) * QUARTER / 15. * r - .008, w) * within(abs(r - 1.40) - .045, w);
  float rim = within(abs(r - 1.79) - .075, w);
  float tooth = within((abs(fract(round_ / QUARTER * ${12 .toFixed(1)}) - .5) - .27) * QUARTER / ${12 .toFixed(1)} * r, w) * step(1.79, r) * within(r - 2.0, w);
  float below = smoothstep(1.86 - w, 1.86 + w, r) * (1. - tooth);
  float brass = clamp(max(max(seam * .8, ring), max(max(minute * .75, rim), tooth)), 0., 1.) * (1. - below);
  float groove = within(abs(r - 1.69) - .02, w) * .6;

  float shadow = keyShadow(worldAt, vec3(0., 1., 0.));
  vec3 light = floorLight(shadow);
  vec2 tilt = turned((d.xy - .5) * 2., k * QUARTER + angle);
  vec3 c = polished(albedo * light * .5, tilt, polish * d.z, shadow);
  vec3 v = normalize(eye - worldAt);
  float brushed = .86 + .14 * sin(r * 210.);
  vec3 metal = vec3(.74, .46, .17) * (light * .30 * brushed + mirrorOf(reflect(-v, vec3(0., 1., 0.)), .42) * .55);
  c = mix(c * (1. - groove), metal, brass);
  c = mix(c, light * vec3(.012, .010, .014), below);

  /* The opening stands still: a brass edge, and the boards' own shadow on what lies in it. */
  vec2 in_ = ${1.5.toFixed(1)} - abs(p);
  float border = min(in_.x, in_.y);
  c *= mix(.42, 1., smoothstep(.02, .13, border));
  c = mix(c, vec3(.80, .52, .20) * light * .48, within(border - .024, w));
  if (hand.w > 0.) {
    vec2 middle = vec2(${F.x} + shift, ${F.z}), lit = abs(hand.yx + .5 - middle);
    c += selection((max(lit.x, lit.y) < 1.5 ? q : p) + middle);
  }
  result = finished(c, worldAt);
}`;function R({floor:e,build:t}){let r=new W(3,3*T).rotateX(-Math.PI/2).translate(F.x,.0012,F.z*T),c={value:0},u={value:0},l=new U(r,new s({glslVersion:I,uniforms:{...e,angle:c,shift:u},vertexShader:d,fragmentShader:L}));return l.renderOrder=-3,t(l),l.frustumCulled=!1,{update({game:e}){c.value=e?.floor?.angle??0,u.value=(e?.floor?.middle.x??F.x)-F.x}}}var z=`
precision highp float;
${x}
uniform float time;
${b}
${v}
${w}
in vec3 worldAt;
out vec4 result;
float hand(vec2 p, float turn, float reach, float wide, float soft) {
  vec2 d = vec2(sin(turn), cos(turn));
  float along = dot(p, d), across = abs(p.x * d.y - p.y * d.x), leaf = wide * (1. + 1.4 * smoothstep(reach - .22, reach - .13, along) * smoothstep(reach + .01, reach - .13, along));
  return smoothstep(leaf + soft, leaf - soft, across) * smoothstep(reach + soft, reach - soft, along) * step(0., along);
}
void main() {
  if (ink > .5) discard;
  vec2 p = throughGlass(worldAt);
  float gone = worldAt.z - NORTH_AT.z, soft = .006 + gone * .003;
  float hands = max(hand(p, radians(30.) - creep(tide), .87, .018, soft), hand(p, radians(2.5), .58, .024, soft));
  float light = arrives(caustics, worldAt, 1. + gone * .3) * (1. - hands);
  float far = smoothstep(4.4, .0, worldAt.z);
  vec3 more = mix(vec3(1., .92, .74), MOON_BLUE * 1.1, smoothstep(0., 3., worldAt.z)) * light * 1.15 * far - vec3(.26, .21, .13) * far;
  result = vec4(more * (1. - lightGone), 0.);
}`,B=[-.62,-.26,.14,.58],V=[-4.2,11.2],H=`
precision highp float;
${x}
uniform float time;
${v}
${w}
in vec3 worldAt;
out vec4 result;
void main() {
  if (ink > .5) discard;
  float gone = worldAt.z - NORTH_AT.z;
  float light = arrives(caustics, worldAt, 2.6 + gone * .5);
  if (light < .01) discard;
  float dust = textureLod(caustics, worldAt.xy * vec2(.13, .21) + vec2(time * .006, worldAt.z * .4 - time * .003), 0.).r;
  /* Seen from the side a beam is a bundle of thinner ones. */
  vec2 from = throughGlass(worldAt);
  light *= smoothstep(.15, .85, .5 + .5 * sin(from.x * 21. + 1.3 * sin(from.x * 9.) + time * .05)) * .9 + .1;
  light *= (.35 + 1.3 * dust) * smoothstep(-.14, .35, worldAt.y) * smoothstep(3.5, 2.2, worldAt.y);
  vec3 c = mix(vec3(1., .88, .66), MOON_BLUE, smoothstep(.1, 1.3, gone));
  result = vec4(c * light * .095 * (1. - lightGone), 0.);
}`,a={from:11.45,run:.46,rise:.2};function o({light:{stirred:e}}){return{begin(){e.value=0},handle(t){t.type===`floorTurns`&&t.hour===13?e.value=2.4:(t.type===`floorTurns`||t.type===`blast`&&t.by!==`triangle`)&&(e.value=1)},update({dt:t}){e.value*=Math.exp(-t*1.1)}}}var G=h({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y;
  vec3 c = mix(vec3(.060, .048, .052), vec3(.022, .028, .060), smoothstep(-.2, .7, up));
  float north = smoothstep(.74, .80, dot(d, normalize(vec3(.05, .0, -1.)))) , east = smoothstep(.78, .84, dot(d, normalize(vec3(1., .0, 0.))));
  float bars = smoothstep(.02, .06, abs(fract(atan(d.x, -d.z) * 3.8 + .5) - .5));
  c = mix(c, mix(vec3(.30, .40, .60), vec3(3.0, 2.7, 2.1), smoothstep(.80, .985, dot(d, normalize(vec3(.22, .10, -1.))))) * (.35 + .65 * bars), north * smoothstep(-.1, .05, up) * smoothstep(.52, .30, up));
  c = mix(c, vec3(.80, .92, 1.08) * (.35 + .65 * bars), east * smoothstep(-.1, .05, up) * smoothstep(.52, .30, up));
  c += vec3(1., .50, .18) * 6.5 * box(d, normalize(vec3(-1., .22, -.35)), vec2(.16, .12), .04);
  c += vec3(1., .58, .27) * 1.35 * box(d, normalize(vec3(-.45, .30, 1.)), vec2(.75, .34), .30);
  c += bulbs(d, .30, .05, 16., .0) * .6 * smoothstep(.2, -.4, d.x);
  if (withKey) c += vec3(.86, .95, 1.) * 5. * box(d, normalize(vec3(.62, .78, .06)), vec2(.34, .24), .06);
  else c += vec3(1., .86, .72) * .55 * box(d, normalize(vec3(-.2, .7, .75)), vec2(.9, .7), .5);
  return c;
}`,props:[`owl`,`casserole`],setHelpers:S,setMotion:p,setShade:`
{
  bool iron = pattern == 12 || pattern == 13 || pattern == 14 || pattern == 20, bob = pattern == 8 || pattern == 15, wall = pattern == 21;
  float far = pattern == 13 || pattern == 14 ? 1. : 0.;
  float cold = smoothstep(-1.4, 5.4, worldAt.x);
  if (iron) {
    vec2 p = far > .5 ? vec2(worldAt.z - EAST_AT.z, worldAt.y - EAST_AT.y) / EAST_R : (worldAt.xy - NORTH_AT.xy) / NORTH_R;
    if (far < .5) {
      vec3 behind = glassAt(stones, p, 0.);
      /* Light creeps round iron: most where the moon is, and more on its edges than on its face. */
      c = c * .7 + behind * (.035 + .17 * smoothstep(.6, 3.2, behind.r)) + behind * .34 * pow(1. - abs(n.z), 1.5);
      blur = .07;
    } else {
      float d = length(p - heartOf(1.));
      c = c * .30 + vec3(1., .86, .62) * .34 * exp(-d * d * 12.) * (1. - .7 * closeness());
      blur = .06;
    }
  } else {
    /* The glass is a great lamp behind everything that stands before it. */
    vec3 l = vec3(clamp(worldAt.x, 1.2, 9.2), 1.5, -1.75) - worldAt;
    float away = dot(l, l), near = 1. / (1. + away * .28) * step(-1.24, worldAt.z);
    l /= sqrt(away);
    float edge = pow(1. - nv, 2.2) * smoothstep(-.35, .55, dot(n, l)), open = clamp(dot(lit, vec3(.6)) + .25, .25, 1.);
    vec3 moon = mix(vec3(.95, .86, .70), MOON_BLUE, .55 + .3 * smoothstep(0., 3., abs(worldAt.x - 6.)));
    c += moon * near * open * (edge * 1.25 + albedo * clamp(dot(n, l), 0., 1.) * .9);
  }
  /* The far dial lies over the landing and the boards beside it, barred like the glass. */
  if (n.y > .6 && worldAt.y < .1 && worldAt.x > 9.) {
    vec2 q = vec2(worldAt.z - 3. + (14.6 - worldAt.x) * .16, (14.6 - worldAt.x) * .62 - 1.1) / EAST_R;
    c += albedo * vec3(.34, .62, 1.15) * 5.5 * (1. - ironAt(stones, q, 2.6)) * smoothstep(1., .8, length(q)) * smoothstep(9., 11.5, worldAt.x);
  }
  if (bob) {
    float swing = sin(tide * .78540), a = .30 * swing;
    bool north = pattern == 8;
    float turnBy = north ? .27 * swing : .26 * swing;
    vec2 hangs = north ? vec2(-1.15, 6.3) : vec2(3., 7.4 + .1 * closeness());
    float size = north ? .66 : .78, longs = north ? 4.9 : 6.1;
    vec2 here = north ? worldAt.xy : vec2(worldAt.z, worldAt.y), q = here - hangs - vec2(north ? sin(turnBy) : -sin(turnBy), -cos(turnBy)) * longs;
    float r = length(q) / size;
    if (r < 1.02) {
      float dent = textureLod(stones, q * .55 + .3, 0.).g, wear = textureLod(stones, q * .21 + .7, 0.).r, ring = .5 + .5 * sin(r * 260. + dent * 2.);
      vec2 w = normalize(q + 1e-3);
      /* Brushed in circles, so that light lies on it in two fans, which turn as it swings. */
      float fan = .42 + .9 * turnBy + (dent - .5) * .3, across = cos(atan(w.y, w.x) - fan);
      float sheen = pow(abs(across), 7.) * smoothstep(.04, .30, r);
      vec3 brass = mix(vec3(.33, .175, .062), vec3(.47, .27, .10), wear) * (.80 + .20 * ring) * (.86 + .24 * dent);
      vec3 lamp = vec3(1., .56, .22) * (.55 + .5 * w.x * -r), glass = vec3(.95, .95, .92) * (across > 0. ? 1. : .35) * (1. + 1.6 * swing);
      c = brass * (lamp * .9 + .10) + brass * sheen * (glass * 2.4 + vec3(1., .5, .2) * .9);
      float lip = smoothstep(.055, .0, abs(r - .64)) + smoothstep(.05, .0, abs(r - .95));
      c = mix(c, c * .45 + brass * (.3 + 2.6 * pow(max(dot(w, vec2(.75, .66)), 0.), 3.)), lip * .8);
      c += MOON_BLUE * .75 * smoothstep(.90, 1., r) * smoothstep(.1, .9, w.x);
    }
  }
  if (wall) {
    vec2 q = worldAt.xy - NORTH_AT.xy;
    float beyond = length(q) - NORTH_R;
    c *= mix(1., .62, cold) * (1. - .72 * machinery(worldAt.xy));
    c += mix(vec3(.20, .16, .11), vec3(.060, .095, .17), cold) * exp(-max(beyond, 0.) * 1.15) * .85;
  }
  /* Dusty air: what stands further in dissolves a little, amber by the lamps and blue under the moon. */
  float deep = smoothstep(-.55, -1.32, worldAt.z) * (iron ? .0 : 1.) * step(-1.4, worldAt.z);
  c = mix(c, mix(vec3(.105, .050, .020), vec3(.040, .070, .135), cold), deep * .26);
}`,shadeHelpers:w,key:{from:[.34,.85,-.4],colour:[3.35,3.35,3.4]},warmth:{keyNear:[1.34,.88,.52],keyFar:[.78,1,1.36],washNear:[2.15,1.42,.86],washFar:[1,1.2,1.66],turnsAt:[.5,8]},mist:{colour:[.1,.14,.2],amount:.35,along:[9.8,16],height:[-1.5,2.2],puffs:6},set:{light:.8,sky:1,bulbs:17,windows:3},field:{polish:.8,line:[.62,.4,.16],light:1.3,water:[.03,.06,.1],pools:{colour:[1,.52,.18],at:[[.1,0,2,1.7],[.1,2.4,2.4,1.2],[.2,4.6,2.2,1]]}},grade:{exposure:1.14,bloom:.1,saturation:1.1,vignette:[.42,.44,.58],shadows:[-.004,.002,.012],highlights:[1.02,1,.97]},ambience:function(c){let l=[function(e){let T=D(g,!1),W=D(_,!0),c=new t;c.setAttribute(`position`,new r([...T.position,...W.position],3)),c.setAttribute(`uv`,new r([...T.uv,...W.uv],2)),c.setAttribute(`side`,new r([...T.side,...W.side],1)),c.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);let u=t=>{let r=new U(c,new s({glslVersion:I,uniforms:{...e.light,mirrored:{value:t}},vertexShader:i,fragmentShader:E,side:2}));return r.frustumCulled=!1,r.renderOrder=2,r};e.build(u(0)),e.reflect(u(1));let l=[[`keyFar`,O.key],[`washFar`,O.wash]].map(([t,I])=>({now:e.light[t],least:I,usual:null})),n=0;return{update({beat:t,dt:I,shot:r}){e.light.tide.value=t;let T=+(r.at===`queue`);n=I>0?n+(T-n)*Math.min(1,I*3):T;for(let e of l)e.now.value.copy(e.usual??=e.now.value.clone()).multiplyScalar(1-n*(1-e.least))}}}(c),function(e){let t=new f(1.9,.32),{handAt:I,lightGone:r}=e.light,T=0,U=9;return{begin(){T=t.at=I.value=0,U=9},handle(e){e.type===`waveSoon`&&e.again&&(T-=u),e.type===`floorTurns`&&e.hour&&(T=k*Math.min(1,e.hour/12)+(e.hour>12?A:0),e.hour>12&&(U=0))},update({dt:e,beat:W,game:s}){U+=e,I.value=t.step(T,e)-(s?.level.floor?.backwards?Math.floor(W)*j:0),M.some(([e,t])=>U>=e&&U<t)&&r.value.setScalar(.72)}}}(c),o(c),R(c),function(e){let t=new W(9,3.6*T).rotateX(-Math.PI/2).translate(4.5,.003,1.8*T),r=new U(t,new s({glslVersion:I,uniforms:e.light,vertexShader:`out vec3 worldAt; void main() { worldAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:z,transparent:!0,depthWrite:!1,blending:5,blendSrc:208,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}));return e.build(r),{update(){}}}(c),function(e){let t=m(B.map(e=>new W(V[1]-V[0],3.6).translate((V[0]+V[1])/2,1.8-.14,e))),r=new U(t,new s({glslVersion:I,uniforms:e.light,vertexShader:`out vec3 worldAt; void main() { worldAt = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:H,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}));return e.build(r),{update({shot:e}){r.visible=e.at!==`queue`}}}(c),function(e){let t=new n,I=0;return{begin(){t=new n,I=0},handle(e){e.type===`floorSoon`?t.wake(P.great,2):e.type===`floorTurns`?(t.wake(P.great,e.hour===13?13:7),I=1):e.type===`blast`?t.wake(e.by===`triangle`?P.small:P.great,6):e.type===`lost`&&e.how!==`spent`&&t.wake(P.small,2)},update({dt:r,beat:U,tall:W,shot:s,hat:c}){if(c===`tower`)return;let u=e.puppet(`owl`);if(!u)return;I=Math.max(0,I-r*.3);let l=N[W&&s.at===`field`?`tall`:`wide`];u.place(l.x,l.y,l.z,l.yaw).size(1.12),t.perform(u,r,Math.sin(Math.floor(U/2)*2.4)*.8+I*1.6)&&e.effects.zed([l.x,l.y+.75,l.z/T])}}}(c),e(c,{x:7.35,y:-.14,z:-.72})];return{begin(e){for(let t of l)t.begin?.(e)},handle(e,t){for(let I of l)I.handle?.(e,t)},update(e){for(let t of l)t.update(e)}}},queue:{wide:{yaw:-84,pitch:[9,12],over:2.7},tall:{yaw:-88,pitch:[10,14],over:2.6},ground:e=>-Math.max(0,Math.floor((e-a.from)/a.run)+1)*a.rise}});export{G as default};