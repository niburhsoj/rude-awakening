import{t}from"./casserole-D5P_7Tfs.js";import{t as e}from"./world-DOc6skV4.js";import{C as n,T as r,W as i,X as a,l,w as s,x as c}from"./render-C5gFhGLW.js";import{t as o}from"./BufferGeometryUtils-DbR6d1dP.js";var u={geometry(){let t=new i(9,2*r,90,24).rotateX(-Math.PI/2).translate(4.5,-.04,3*r),e=new i(100,100).rotateX(-Math.PI/2).translate(4.5,-.24,3*r),n=new a(1,10,7).scale(.069,.044,.045),l=Array.from({length:10},(t,e)=>n.clone().translate(e,.1,3*r));return o([t,e,...l])},vertexShader:`
uniform float tide;
out vec3 worldAt;
out vec3 corkNormal;
flat out int channel;
void main() {
  vec3 p = position;
  channel = p.y > 0. ? 2 : p.y > -.1 ? 1 : 0;
  corkNormal = normal;
  if (channel == 2) p.y -= .12;
  if (channel > 0) {
    ${s}
  }
  worldAt = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:`
precision highp float;
precision highp int;
${c}
${n}
${l}
uniform sampler2D painting, mirror, stones;
uniform vec2 screen;
uniform vec3 waterColour;
uniform float time;
in vec3 worldAt, corkNormal;
flat in int channel;
out vec4 result;

float gull(vec2 p, float phase) {
  float x = abs(p.x), beat = sin(8. * time + phase);
  float flap = max(0., sin(1.2 * time + phase));
  float wing = p.y - x * (.77 + beat * flap * .6 - x * 2.6);
  return (1. - smoothstep(.19, .24, x)) * (1. - smoothstep(.005, .024, abs(wing)));
}

vec3 sunrise(vec2 p) {
  float r = length(p - vec2(0., .035 + .18 * smoothstep(0., 100., tide)));
  vec3 sky = toLinear(texture(painting, vec2(.48 + .043 * p.x, clamp(1. - p.y * .31, .006, .99))).rgb);
  sky *= vec3(1.65, 1.23, 1.12);
  sky += vec3(1., .57, .23) * (1.1 * exp(-r * 1.7) + 6. * (1. - smoothstep(.49, .505, r)));
  vec2 flock = p - vec2(mod(time * .54 + 9., 19.) - 10., .66 + .13 * sin(time * .84));
  float birds = gull(flock, 0.) + gull((flock - vec2(-.46, .17)) * 1.3, 1.5) + gull((flock - vec2(-.81, -.09)) * 1.6, 2.8);
  return mix(sky, vec3(.16, .052, .078), birds * .95);
}

void main() {
  vec2 p = worldAt.xz;
  if (channel == 2) {
    vec3 n = normalize(corkNormal);
    vec3 red = mix(vec3(.84, .085, .034), vec3(1., .9, .69), smoothstep(.29, .36, abs(n.x)));
    result = vec4(red * (.44 + max(0., dot(n, keyDirection)) * 1.5), 1.);
    return;
  }
  vec2 right = vec2(viewMatrix[0][0], viewMatrix[2][0]);
  vec2 away = vec2(right.y, -right.x);
  float tall = smoothstep(.1, .95, right.y);
  float queue = smoothstep(.01, .18, right.y);
  vec2 sun = mix(vec2(5.9 + queue * 9.35, -1.59), vec2(mix(14.9, 11.25, smoothstep(0., 3., tide)), 3.9), tall);
  vec2 sky = vec2(dot(p - sun, right), dot(p - sun, away) * viewMatrix[1][2]);
  if (channel == 0 && sky.y > 0.) {
    result = vec4(sunrise(sky), .88);
    return;
  }

  vec2 uv = p * vec2(.19, .31);
  vec3 a = texture(stones, uv + time * vec2(.027, -.045)).rgb;
  vec3 b = texture(stones, uv.yx * 1.52 - time * vec2(.044, -.018) + a.xy * .07).grb;
  vec2 slope = (a.xy - .5) + (b.xy - .5) * .65;
  vec3 c = waterColour * (.85 + slope.y * .37 + slope.x * .18 + worldAt.y * 2.);
  c += vec3(.12, .52, .45) * (a.z + b.z) * .32;
  vec2 at = gl_FragCoord.xy / screen;
  vec4 seen = textureLod(mirror, at + slope * vec2(.032, .052), .4);
  float mask = clamp(seen.a * 1.7, 0., 1.);
  c = mix(c, seen.rgb * .7, mask * .52);
  float trail = exp(-abs(sky.x + dot(slope, right) * 3.) * 1.6);
  float glint = smoothstep(.28, .42, dot(slope, away));
  vec3 sunlit = vec3(1., .52, .28) * (trail * (.3 + 4.4 * glint) + .2 * glint);
  if (channel == 1) {
    vec2 tile = vec2(p.x, p.y / ${r});
    vec2 q = abs(fract(tile + .5) - .5) * vec2(1., 1.2);
    float wall = min(min(p.x, 9. - p.x), 1.2 - abs(p.y - 3.6));
    float shadow = keyShadow(worldAt, vec3(0., 1., 0.));
    c = (c + sunlit * .27) * (.57 + .43 * shadow);
    c *= .69 + .31 * smoothstep(.0, .2, wall);
    c *= .83 + .17 * mod(floor(tile.x) + floor(tile.y), 2.);
    c += vec3(.65, 1., .87) * (1. - smoothstep(.01, .08, wall)) * (.6 + slope.x);
    float edge = min(q.x, q.y);
    float w = max(.002, fwidth(edge) * .56);
    c *= .57 + .43 * smoothstep(.01, .05, edge);
    c = mix(c, vec3(1., .76, .44) * (.58 + .36 * shadow), .85 * (1. - smoothstep(.013 - w, .013 + w, edge)));
    c += selection(tile);
    result = vec4(c, 1.);
  } else {
    float haze = smoothstep(-1.36, .1, sky.y);
    float glitter = smoothstep(.1, .37, slope.x + .45 * slope.y);
    c = mix(c, vec3(.71, .23, .26), haze * .7) + sunlit;
    c += vec3(1., .7, .34) * haze * exp(-abs(sky.x * 1.9 + slope.x)) * (.26 + 5. * glitter);
    result = vec4(c, .96);
  }
}`},d=e({studio:`
vec3 studio(vec3 d, bool withKey) {
  float back = smoothstep(-.4, 1., -d.z), up = d.y;
  vec3 c = mix(mix(vec3(.64, .41, .44), vec3(1.9, .65, .38), back), vec3(.25, .45, .83), smoothstep(0., .6, up));
  c = mix(vec3(.025, .32, .37), c, smoothstep(-.06, .04, up));
  c += vec3(1., .7, .4) * 9. * box(d, normalize(vec3(.35, .12, -1.)), vec2(.1, .1), .03);
  if (withKey) c += vec3(1., .86, .68) * 8. * box(d, normalize(vec3(-.68, .8, .38)), vec2(.5, .3), .1);
  else c += vec3(1., .85, .7) * .5 * box(d, normalize(vec3(-.3, .7, .7)), vec2(.9, .7), .5);
  return c;
}`,backdrop:u,setMotion:`
    if (pattern == 8) {
      worldAt.z += 14. * smoothstep(.0, 6., tide);
      worldAt.y += .012 * sin(time * 2.7 + worldAt.z * .65);
    }
    if (pattern == 9) {
      float hop = max(0., sin(time * 6.)) * max(0., sin(time * 1.2));
      worldAt.y += .16 * hop;
    }`,ambience(e){let{light:n}=e,r=t(e,{x:3.34,y:-.03,z:-.72});return{update(t){n.tide.value=t.game?.time??-t.time,n.reflectedLight.value=.48,r.update(t)}}},queue:{wide:{yaw:-17,pitch:[31,34],over:2.36},tall:{yaw:-81,pitch:[32,39],over:2.1}},key:{from:[-.68,.8,.38],colour:[3.7,2.5,1.6]},warmth:{keyNear:[1,1,1],keyFar:[.85,.8,.95],washNear:[1,1,1],washFar:[.95,1.05,1.15],turnsAt:[6,11]},mist:{colour:[.88,.48,.42],amount:.35,along:[10.5,16],height:[-.3,3.6],puffs:5},set:{light:.5,sky:1.5,bulbs:9,windows:2.4},field:{polish:.8,line:[.24,.14,.09],light:1.1,water:[.014,.37,.39]},grade:{exposure:.94,bloom:.085,saturation:1.14,vignette:[.41,.36,.51],shadows:[.005,.004,.019],highlights:[1.04,1,.95]}});export{d as default};