import{t}from"./casserole-D5P_7Tfs.js";import{n,t as e}from"./oversleeping-7g5-sC8J.js";import{I as r,T,U as a,W as o,Y as s,lt as c,ot as l,rt as u,st as d}from"./render-XTDUIy1n.js";import{t as f}from"./world-DOc6skV4.js";var p={wide:{x:10.66,y:1.36,z:-3.22,radius:1.5},tall:{x:11.3,y:1.27,z:-2.54,radius:1.2}},{seconds:m,in:h,held:g,out:_,peeps:v}=e,y={least:.05,breath:.035},b=()=>new a(new o(2,2),new s({glslVersion:r,transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`out vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`precision highp float; in vec2 at; uniform float strength; out vec4 result;
    void main() { float away = length(at), light = pow(max(0., 1. - away), 1.7); result = vec4(mix(vec3(.9, .2, .16), vec3(1.2, .55, .2), light) * light * strength, 0.); }`})),x={x:-1.2,y:0,z:3.62,yaw:-1.2},S={x:10.5,y:-.14,z:3},C=[{who:`bassdrum`,x:6.7,z:.7,yaw:-1.75,does:`asleep`,lean:-.1},{who:`cornet`,x:7.5,z:1.1,yaw:-2.05,does:`asleep`,lean:.2},{who:`tuba`,x:8.55,z:2.15,yaw:-2.2,does:`asleep`,lean:-.16},{who:`gramophone`,x:7.2,z:2.55,yaw:-1.9,does:`asleep`,lean:.1}],w={who:`sleeper`,x:11,z:1.15,yaw:-2.6,does:`peers`},i=f({setMotion:`
  if (tide > 0.) {
    vec3 a = worldAt.x < 2.3 ? vec3(-1.62, 1.55, -.95) : vec3(2.3, 1.72, -.93), b = worldAt.x < 2.3 ? vec3(2.3, 1.72, -.93) : vec3(6.35, 1.9, -.92);
    float along = clamp((worldAt.x - a.x) / (b.x - a.x), 0., 1.);
    vec3 line = mix(a, b, along) - vec3(0., .96 * along * (1. - along), 0.);
    float hangs = line.y - worldAt.y, flutter = sin(time * 13. + worldAt.x * 5.);
    if (abs(worldAt.z - line.z) < .02 && hangs > -.02 && hangs < .17) {
      worldAt.z += hangs * tide * (.75 + .3 * flutter);
      worldAt.y += hangs * tide * .35;
    }
    vec3 awning = worldAt - vec3(4.36, .5, -.75);
    if (abs(awning.x) < .95 && abs(awning.y) < .22 && abs(awning.z) < .25) worldAt.y += tide * max(0., awning.z + .2) * (.16 + .1 * flutter);
    vec3 cat = worldAt - vec3(6.2, .115, -.72);
    if (length(cat.xz) < .2 && cat.y > .004 && cat.y < .16) worldAt += tide * cat.y * vec3(-.1, .25 + .1 * sin(time * 21.), .3);
  }`,ambience:function(e){let r=function(t){let e=0,r=!1,a=null,o=new u(.55,.16),s=new u(.8,.12),{tide:f}=t.light;return{get breath(){return r?e:null},update({dt:u,shot:x,tall:S}){let C=x.at===`title`&&x.overslept===!0;if(a&&(a.visible=C),f.value=0,r=!1,!C){a&&(t.puppet(`sun`).place(0,0,0,-2.39).hidden=!0);return}let w=t.puppet(`sun`);if(!w)return;a||(a=b(),t.build(a)),r=!0;let i=e;e+=u/m;let E=e%1,D=c(E,0,h)*(1-c(E,g,_)),O=l(E,g,g+.07,_-.1,_+.06),k=n(Math.floor(e))?l(E,v,.1,.24,.36):0,{x:A,y:j,z:M,radius:N}=p[S?`tall`:`wide`],P=w.place(A,j+D*.05,M,-2.39);P.size(N),P.rz=.06+D*.035,P.rx=.13+D*.02,w.j(`face`).stretch(1+D*.022),w.j(`nose`).size(1+D*.07-O*.03),w.j(`mouth`).sy=d(1,.7,D)+O*.5,w.j(`mouth`).sz=1-O*.22;let F=O*Math.sin(E*m*41)*.018;w.eyes.look(-.5*k,.1,1),w.eyes.lid=0,w.eyes.step(u),w.face(.72+F,.72-k*.55+F,D*.03+k*.05,.1),w.j(`tail`).rx=o.step(D*.5-O*.35,u),w.j(`bobble`).rx=s.step(D*.6-O*.9,u),w.dress.glow=y.least+D*y.breath,f.value=O,Math.floor(e+1-g)>Math.floor(i+1-g)&&t.effects.zed([A-1,j+N*.7,(M+.4)/T]),a.position.set(A+.8,j-.5,M-.75),a.rotation.set(0,-2.39+Math.PI/2,0),a.scale.setScalar(N*3.1),a.material.uniforms.strength.value=.5+D*.16}}}(e),a=[t(e,{x:3.42,y:.48,z:-.95,size:.85}),function(t){let n=0;return{update({dt:e,tall:r,shot:T}){if(!r||T.at!==`field`){n=0;return}n=Math.min(1,n+e/.8);let a=t.puppet(`skyline`);a&&(a.place(S.x,S.y,S.z,-Math.PI/2),t.light.sharpTo.value.x=Math.max(t.light.sharpTo.value.x,13),a.j(`card`).rx=-.45-(1-c(n,0,1))*(Math.PI/2-.45))}}}(e),r,function(t){let n=0;return{update({dt:e,shot:r}){if(r.at!==`doorstep`){n=0;return}let T=t.puppet(`pint`)?.place(x.x,x.y,x.z,x.yaw);T&&(n+=e,T.size(1.15),T.rz=l(n,.9,1,1.05,1.5)*.05*Math.sin(n*26))}}}(e)];return{get breath(){return r.breath??null},update(t){for(let n of a)n.update(t)}}},props:[`skyline`],studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y;
  float back = smoothstep(-.6, .9, -d.z), right = smoothstep(.1, .95, d.x);
  vec3 zenith = vec3(.028, .05, .16), mid = vec3(.10, .13, .34);
  vec3 peach = mix(vec3(.46, .27, .34), vec3(1.45, .62, .34), back);
  vec3 sky = mix(peach, mid, smoothstep(.0, .42, up));
  sky = mix(sky, zenith, smoothstep(.25, .85, up));
  sky = mix(sky, vec3(.30, .46, .66) * (1. - .6 * smoothstep(.1, .7, up)), right * .75);
  vec3 ground = mix(vec3(.20, .105, .06), vec3(.10, .085, .11), right);
  vec3 c = mix(ground, sky, smoothstep(-.06, .05, up));
  c += vec3(1., .56, .24) * 5. * (box(d, normalize(vec3(-.35, .16, -1.)), vec2(.09, .11), .015) + box(d, normalize(vec3(.32, .2, -1.)), vec2(.07, .1), .015)
     + box(d, normalize(vec3(-1., .2, -.35)), vec2(.12, .12), .02));
  c += bulbs(d, .5, .06, 15., .0);
  c += vec3(.52, .72, 1.) * 3.2 * box(d, normalize(vec3(.95, .42, -.55)), vec2(.16, .55), .1);
  if (withKey) c += vec3(1., .80, .58) * 8.5 * box(d, normalize(vec3(-.42, .8, .62)), vec2(.42, .26), .07);
  else c += vec3(1., .8, .6) * .5 * box(d, normalize(vec3(-.3, .7, .7)), vec2(.9, .7), .5);
  return c;
}`,key:{from:[-.46,.84,.6],colour:[3.3,2.5,1.78]},warmth:{keyNear:[1.1,1,.9],keyFar:[.42,.56,.84],washNear:[1.08,1,.94],washFar:[.8,1.08,1.4],turnsAt:[5.2,10.6]},mist:{colour:[.17,.25,.37],amount:.7,along:[9.2,14.5],height:[-.3,3.4],puffs:18},set:{light:.31,sky:.62,bulbs:20,windows:5},field:{polish:2,line:[.3,.17,.1],light:.8,water:[.03,.16,.2],pools:{colour:[1,.62,.3],at:[[1.3,.1,1.5,1.2],[5.4,.1,1.5,1.1],[.3,2.6,2,.9],[3.2,5,1.6,.6],[6.6,5,1.5,.4]]}},grade:{exposure:1,bloom:.055,saturation:1.12,vignette:[.22,.21,.36],shadows:[-.006,-.002,.012],highlights:[1.03,1,.95]},asleep:{wide:{yaw:-10,pitch:[16,16],over:2},tall:{yaw:-70,pitch:[18,18],over:2}},title:{cast:[...C,{who:`sleeper`,x:10.8,z:-1.5,yaw:-2.5,does:`peers`},{who:`potty`,x:10.95,z:-3.3,yaw:-2.4,does:`peers`},{who:`pillow`,x:10.9,z:-2.35,yaw:-2.45,does:`peers`},w],wide:{yaw:-47,pitch:11,from:[6.5,0,.3],to:[9.1,2.1,2.5],fills:.97,at:[-.02,-.13]},tall:{yaw:-47,pitch:13,from:[6.6,0,.2],to:[9.2,1.9,2.6],fills:.96,at:[0,.13]},overslept:{cast:[...C,{...w,does:`asleep`,lean:.12}],wide:{yaw:-47,pitch:11,from:[6.5,0,.3],to:[9.1,2.1,2.5],fills:.97,at:[-.02,-.15]},tall:{yaw:-47,pitch:11,from:[6.6,0,.2],to:[9.2,1.9,2.6],fills:.9,at:[0,-.16]}}}});export{i as default};