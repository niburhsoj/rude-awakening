import{l as e,r as t,u as n}from"./index-B-p97MAE.js";import{T,at as f,dt as d,it as m,lt as s,ot as c,rt as l,st as u}from"./render-C5gFhGLW.js";import{a,i,n as p,o,r}from"./sun-parts-CVmurNpJ.js";import{t as g}from"./world-DOc6skV4.js";var _=9,v=.32,y=class{sun;tilt=new l(.7,.5);turn=new l(.9,.6);blush=new l(.6,.9,.4);constructor(e){this.sun=e}stand({x:e,y:t,z:n,yaw:T,radius:d,back:l=0,shy:g=1},y){let{sun:x}=this,{clock:S}=x,C=S%_,w=g*c(C,3,3.5,5.6,6.2),h=c(C,5,5.2,5.5,5.7),E=Math.sin(S*1.1);x.clock+=y,b(x),x.place(0,0,0,0),a(x),r(x,`head`,[e,t+E*.02*d,n],T+this.turn.step(w*.28,y),l-w*.1,this.tilt.step(.06+w*.12,y),d*(1+E*.006)),x.j(`cap`).hidden=!0,x.j(`clock`).hidden=!1,x.j(`clock`).rx=Math.sin(S*m)*.015,x.j(`minute`).rx=-m/60*Math.floor(1+S/4),o(x,g>0?`Smile`:`Beam`,u(1,.8,w),u(1.05,.7,w)),x.eyes.look(u(0,u(.36,-.1,h),w),u(-.04,-.14,w),9),x.eyes.step(y);let D=f(x.eyes.lid);i(x,Math.max(D,u(.12,.4,w)),Math.max(D,u(.12,.4-h*.3,w)),.12+w*.14,.55),x.j(`browL`).y=x.j(`browR`).y=.06+w*.05+s(C,6,6.4)*(1-s(C,7,8))*.05,p(x,this.blush.step(.45+w*.55,y)),x.dress.glow=v}};function b({crowd:e}){e.show(`close`),e.castsShadow=!1}var x={table:{wide:{x:7.3,y:2.66,z:-4,yaw:-1.75,size:.64},tall:{x:17.2,y:4.6,z:-.5,yaw:-3,size:1}},photo:{wide:{x:6.7,y:2.5,z:-3,yaw:-1.8,size:.5},tall:{x:15,y:3.6,z:1.6,yaw:-3.05,size:1.25}},title:{wide:{x:6.7,y:2.78,z:-3,yaw:-1.8,size:.5},tall:{x:15,y:2.75,z:1.9,yaw:-3.05,size:.85}}},S={x:10.66,y:1.36,z:-3.3,yaw:-2.39,size:1.2},C={table:{wide:{x:.9,y:2.95,z:-4.1,yaw:-1.35,size:.26},tall:{x:17.6,y:6.2,z:4.3,yaw:-3,size:.5}},photo:{wide:{x:1.6,y:2.7,z:-3.5,yaw:-1.6,size:.22},tall:{x:15,y:3.9,z:5.6,yaw:-3,size:.42}},title:{wide:{x:1.6,y:2.7,z:-3.5,yaw:-1.6,size:.22},tall:{x:15,y:2.5,z:5,yaw:-3,size:.28}}},w=(e,t,n)=>({x:u(e.x,t.x,n),y:u(e.y,t.y,n),z:u(e.z,t.z,n),yaw:u(e.yaw,t.yaw,n),size:u(e.size,t.size,n)}),h=[[-3.45,1.75],[-1.62,1.6],[.3,1.95],[2.3,1.85],[4.36,1.75],[6.35,1.95],[8.2,1.65]],E={above:5.2,below:-2.6,tilt:.32},D=e=>e?.scene===`morning`?f((e.at-n.from)/(n.until-n.from)):1,O=e=>u(E.above,E.below,1-(1-e)**1.35),k=`
  float edge_ = mix(${E.above.toFixed(2)}, ${E.below.toFixed(2)}, 1. - pow(1. - stirred, 1.35)) + ${E.tilt.toFixed(2)} * (worldAt.x - 4.5);
  float sunup = stirred >= 1. ? 1. : smoothstep(-.10, .22, worldAt.y - edge_);
  if (sunup < 1.) {
    float sunny = smoothstep(.72, 1.25, lit.r / max(lit.b, .02));
    c *= mix(vec3(1.), mix(vec3(.62, .70, .92), vec3(.15, .20, .36), sunny), 1. - sunup);
    c += albedo * sunny * vec3(6., 2.6, .6) * sunup * (1. - sunup);
  }`,A=[[7.3,-.3],[6,.1],[4.75,-.25],[3.5,.05],[2.2,-.3],[.95,0],[-.35,-.28]],j=`
  if (pattern == 16) {
    float hangs = clamp(1.95 - worldAt.y, 0., .6);
    worldAt.z += hangs * (.10 + .20 * sin(time * 1.3 + worldAt.x * 2.1) + .05 * sin(time * 3.7 + worldAt.x * 5.));
    worldAt.y += hangs * .03 * sin(time * 1.3 + worldAt.x * 2.1);
  }
  if (pattern >= 8 && pattern < ${8+A.length}) {
    const vec2 stand[${A.length}] = vec2[](${A.map(([e,t])=>`vec2(${e.toFixed(2)}, ${t.toFixed(2)})`).join(`, `)});
    vec2 on = stand[pattern - 8], away = worldAt.xz - on;
    float c = cos(struck.x), s = sin(struck.x);
    mat2 turned = mat2(c, -s, s, c);
    worldAt.xz = on + turned * away;
    worldAt.x += (4.6 - on.x) * struck.z;
    worldNormal.xz = turned * worldNormal.xz;
    worldAt.y += struck.y;
  }
  if (pattern >= 20 && pattern < 26) {
    float who = float(pattern - 20), turn = time * (.50 + .07 * who) + who * 2.1, wide = 1.5 + .35 * who;
    vec3 middle = vec3(1.2 + who * 1.9, 2.75 + .22 * mod(who * 2., 3.), -2.3), way = vec3(cos(turn), .22 * cos(turn * 2. + who), -.55 * sin(turn) - .2);
    vec3 at = worldAt - vec3(who, 9., 0.);
    float beats = sin(time * 17. + who * 3.) * smoothstep(-.3, .5, sin(time * 1.1 + who * 4.));
    at.y += abs(at.z) * (.35 + .75 * beats);
    vec3 ahead = normalize(way), aside = normalize(cross(ahead, vec3(0., 1., 0.)));
    worldAt = middle + vec3(sin(turn) * wide, .35 * sin(turn * 2. + who), .55 * cos(turn) * wide * .5) + ahead * at.x + aside * at.z + vec3(0., 1., 0.) * at.y;
  }`,M=`
  bool isPane = made.z > .2 && made.z < .86, isBulb = made.z >= .86;
  if (isPane) {
    vec3 sky = mirrorOf(r, .1);
    albedo = vec3(0.);
    c = vec3(.035, .05, .075) + sky * (.22 + .6 * fresnel(nv)) + vec3(.10, .055, .025) * lit;
  }
  if (isBulb) { c = mix(vec3(.62, .50, .34), vec3(.9), .3) * lit * .3 + mirrorOf(r, .2) * .25; albedo = vec3(0.); }
  if (pattern == 7) {
    vec2 stone = worldAt.xz * 26.;
    float chance = fract(sin(dot(floor(stone), vec2(127.1, 311.7))) * 43758.5453), at = length(fract(stone) - .5);
    float winks = pow(max(0., sin(time * (.9 + chance) + chance * 640.)), 14.);
    c += mirrorOf(r, .22) * .20 * open;
    c += vec3(3.4, 3.1, 2.5) * step(.968, chance) * winks * smoothstep(.34, .05, at) * open;
  }
  ${k}`,N=g({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y, sunwards = smoothstep(-.3, 1., dot(normalize(vec2(d.x, d.z)), vec2(.88, .46)));
  vec3 low = mix(vec3(.74, .86, .98), vec3(1.55, 1.24, .86), sunwards);
  vec3 sky = mix(low, vec3(.44, .64, .98), smoothstep(.0, .62, up));
  vec3 ground = mix(vec3(.42, .35, .28), vec3(.60, .46, .30), sunwards);
  vec3 street = vec3(.86, .66, .50);
  sky = mix(sky, street, smoothstep(.30, .22, up) * smoothstep(.15, .5, -d.z) * .75);
  vec3 c = mix(ground, sky, smoothstep(-.06, .05, up));
  c += vec3(1.2, 1.2, 1.25) * box(d, normalize(vec3(-.5, .75, .6)), vec2(.55, .20), .16);
  if (withKey) c += vec3(1., .86, .62) * 13. * box(d, normalize(vec3(.80, .50, .42)), vec2(.15, .15), .05);
  return c;
}`,setMotion:j,setShade:M,shadeHelpers:`uniform float stirred;`,ambience:function(t){let n=0,f=function(t,n){let f=0,m=0,c=null;return{update({dt:l,tall:a,time:i,shot:p,breakfast:o}){let r=a?`tall`:`wide`,g=n(),_=o?.scene===`photograph`?s(o.at,0,e.runs):0,v=e=>p.at===`title`?e.title[r]:w(e.table[r],e.photo[r],_),b=t.puppet(`oversleeper`),E=t.puppet(`moon`);if(b){let e=d(g),{x:t,y:n,z:T,yaw:f,size:m}=w(S,v(x),e);(c??=new y(b)).stand({x:t,y:n+Math.sin(e*Math.PI)*.7,z:T,yaw:f,radius:m,shy:0},l)}if(E){let{x:e,y:t,z:n,yaw:T,size:f}=v(C),d=E.place(e,t,n,T);d.size(f),d.rz=Math.sin(i*.5)*.03,E.face(1),E.dress.tint.setRGB(.62,.8,1.05),E.dress.tinted=u(.35,.72,g),E.dress.glow=.16}if(g>.3&&(f-=l)<0){f=.42;let[e,n]=h[m=(m+3)%h.length];t.effects.puff([e+Math.sin(i*9)*.5,n,-1.35/T],1,.26,[.9,.93,.97],[.12,.34,0])}}}}(t,()=>n);return{update(T){n=D(T.breakfast),function(e,t){let n=4.5+(.7-O(t))/E.tilt;e.stirred.value=t,e.turnsCold.value.set(n-.7,n+.7);let T=d(t);e.washFar.value.set(u(.4,.8,T),u(.5,.85,T),u(.8,1,T))}(t.light,n),function(t,n,T){let f=T?.scene===`photograph`?s(T.at,0,e.runs):0;t.struck.value.set(n?-1.1:0,n?0:f*.5,n?0:f*.2,0)}(t.light,T.tall,T.breakfast),f.update(T)}}},props:[`oversleeper`,`moon`],key:{from:[.8,.5,.42],colour:[...t.key]},warmth:{keyNear:[1,1,1],keyFar:[0,0,0],washNear:[1,1,1],washFar:[1,1,1],turnsAt:[30,40]},mist:{colour:[1,.96,.88],amount:0,along:[10,15],height:[-.3,3.4],puffs:0},set:{light:.5,sky:1,bulbs:0,windows:0},field:{polish:1.1,line:[.42,.27,.16],light:1,water:[.03,.16,.2]},title:{cast:[],wide:{yaw:-14,pitch:12,from:[.15,0,1.2],to:[10.4,3.7,5.5],fills:1.24,at:[-.08,-.1]},tall:{yaw:-86,pitch:25,from:[-1.5,0,-.65],to:[10.2,3.3,6.2],fills:.84,at:[0,-.13]}},grade:{...t.grade,vignette:[.93,.92,.95]}});export{N as default};