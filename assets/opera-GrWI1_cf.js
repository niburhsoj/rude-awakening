import{t as e}from"./world-DOc6skV4.js";import{t}from"./casserole-D5P_7Tfs.js";import{B as n,I as r,P as i,S as a,T,U as s,W as c,Y as l,at as u,dt as d,g as f,it as p,ot as m,rt as h,st as g,x,z}from"./render-C5gFhGLW.js";var y=[.3,2.7,5.1,7.5,9.9],b={y:.6,z:-1.22,size:1},_={upper:.28,lower:2.28},S={upper:1.02,lower:.72},C=class{hands=new h(2.6,.42);nod=new h(1.3,.5);deafFor=0;stage;which;constructor(e,t){this.stage=e,this.which=t}hear(e){this.deafFor=Math.max(this.deafFor,e)}update(e,t){let n=this.stage.puppet(`caryatid`,this.which);if(!n)return;this.deafFor-=e;let r=this.hands.step(+(this.deafFor>0),e),i=Math.sin(t*p/9+this.which*1.9),a=Math.max(0,i)**3;n.place(y[this.which],b.y,b.z,-Math.PI/2-(4-y[this.which])*.05).size(b.size);let T=g(S.upper,_.upper,r),s=g(S.lower,_.lower,r);for(let[e,t]of[[`L`,1],[`R`,-1]])n.j(`arm`+e).rx=t*T,n.j(`fore`+e).rx=t*s,n.j(`brow`+e).y=-r*.006+a*.004,n.j(`eye`+e).sy=1+r*.6;n.j(`head`).rz=this.nod.step(-a*.42-r*.22,e),n.j(`head`).rx=r*Math.sin(t*13)*.06+a*.1,n.j(`torso`).rz=-r*.08,n.j(`mouth`).sy=1+Math.max(0,Math.sin(t*p/9+this.which*1.9-1.1))**6*2.4+r}},w={x:10.2,from:7,to:24,foot:-.1,top:11},o=`
out vec3 worldAt; out vec2 cloth; out float fold;
void main() {
  worldAt = position; cloth = uv;
  float loose = 1. - uv.y * .6, across = position.z / ${.62.toFixed(2)};
  fold = sin(across * 6.2832 + .9 * sin(across * 1.7) + .5 * sin(uv.y * 5. + across));
  worldAt.x += fold * .17 * loose;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,E=`
precision highp float;
${x}
${a}
in vec3 worldAt; in vec2 cloth; in float fold;
out vec4 result;
void main() {
  if (ink > .5) discard;
  vec3 n = normalize(cross(dFdx(worldAt), dFdy(worldAt)));
  if (dot(n, eye - worldAt) < 0.) n = -n;
  float gold = step(worldAt.y, .42) * step(.12, worldAt.y) + step(.55, worldAt.y) * step(worldAt.y, .6);
  Surface s;
  s.albedo = mix(vec3(.42, .018, .035), vec3(.75, .42, .10), gold);
  s.rough = mix(.75, .4, gold); s.metal = gold * .6; s.glow = s.lit = 0.; s.soft = .8 * (1. - gold); s.coat = 0.; s.ao = mix(.22, 1., smoothstep(.9, -.6, fold));
  result = finished(shade(s, worldAt, n, 1.), worldAt);
}`,D=[11.5,3,2.5],O=[10.5,11.5,-5.5],k=[6.4,6.2,5.8],A=`
in vec4 from, to, glow;
out vec2 at; out vec3 worldAt; flat out vec4 colour;
void main() {
  float along = position.y;
  vec3 axis = to.xyz - from.xyz, p = from.xyz + axis * along;
  vec3 side = normalize(cross(axis, cameraPosition - p));
  worldAt = p + side * position.x * mix(from.w, to.w, along);
  at = position.xy; colour = glow;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,j=`
precision highp float;
${x}
uniform float time;
in vec2 at; in vec3 worldAt; flat in vec4 colour;
out vec4 result;
float smoke(vec3 p) { return sin(p.x * 1.7 + p.y * .9 - time * .31 + 1.3 * sin(p.z * 1.1 + time * .17)) * sin(p.y * 1.3 - p.x * .6 + time * .23); }
void main() {
  if (ink > .5) discard;
  float round = max(0., 1. - at.x * at.x);
  float a = pow(round, 1.3) * mix(1., .3, smoothstep(.0, .95, at.y)) * smoothstep(1., .93, at.y);
  a *= .78 + .22 * smoke(worldAt) + .12 * smoke(worldAt * 2.7 + 4.);
  result = vec4(colour.rgb * colour.a * a, 0.);
}`,M=class{mesh;geometry=new n;from=new z(new Float32Array(16),4);to=new z(new Float32Array(16),4);glow=new z(new Float32Array(16),4);constructor(e){this.geometry.setAttribute(`position`,new i([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.geometry.setIndex([0,1,2,0,2,3]),this.geometry.setAttribute(`from`,this.from),this.geometry.setAttribute(`to`,this.to),this.geometry.setAttribute(`glow`,this.glow),this.mesh=new s(this.geometry,new l({glslVersion:r,uniforms:e,vertexShader:A,fragmentShader:j,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}shine(e,t){e.forEach(({to:e,radius:n,strength:r},i)=>{this.from.setXYZW(i,...t,.1),this.to.setXYZW(i,...e,n),this.glow.setXYZW(i,1,.93,.8,r)}),this.geometry.instanceCount=e.length,this.mesh.visible=e.length>0;for(let e of[this.from,this.to,this.glow])e.needsUpdate=!0}},N={x:6.9,y:.56,z:-1.5,size:.78},P={every:.34,times:3},F={x:5.35,y:.3,z:-.6,size:.9,leans:-.2},I={wide:.8,deep:.96},L=1.95,R={every:11,lasts:2.4,lift:.34},v=class{hole=function(){let e=new s(new c(I.wide,I.deep).rotateX(-Math.PI/2),new l({glslVersion:r,colorWrite:!1,depthFunc:1,vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`void main() { gl_FragDepth = 1.; }`}));return e.renderOrder=-1,e.visible=!1,e}();flaps=[new h(2.6,.34),new h(2.3,.3)];nerves=new h(7,.12);wasOpen=!1;nextKnock=0;stage;which;constructor(e,t){this.stage=e,this.which=t,e.build(this.hole)}update(e,t,n,r,i,a){let s=this.stage.puppet(`trapdoor`,this.which);if(!s)return;let{effects:c}=this.stage,l=i!==null;if(a>0&&!l&&t>this.nextKnock&&(this.nextKnock=t+1.5-a+s.rnd()*.5,this.nerves.kick(1.6+a*2.2),c.puff([n,.05,r+.5],2,.16,f,[0,.25,0])),l&&!this.wasOpen){for(let e of this.flaps)e.kick(16);c.puff([n-.3,.1,r+.5],7,.34,f,[-.5,.5,0]),c.puff([n+.3,.1,r+.5],7,.34,f,[.5,.5,0]),c.flash([n,.12,r+.5],.8,[1.6,.8,.3],.5)}else if(!l&&this.wasOpen){for(let e of this.flaps)e.kick(-9);c.later(.22,()=>{c.puff([n,.06,r+.5],6,.26,f,[0,.2,.1]),c.tremble(.025)})}this.wasOpen=l,s.place(n,.001,(r+.5)*T,0);let u=Math.abs(this.nerves.step(0,e)),d=l||a>0?0:m((t+this.which*4.3)%R.every,0,.5,R.lasts-.3,R.lasts),[p,h]=this.flaps.map((t,n)=>Math.max(0,t.step(l?L-n*.12:0,e)));s.j(`flapL`).rz=p+u*.5,s.j(`flapR`).rz=-(h+u*.8+d*R.lift);let g=Math.max(p,h)>.06;s.j(`well`).hidden=!g,this.hole.visible=g,this.hole.position.set(n,0,(r+.5)*T);let x=s.j(`peeping`);x.hidden=d<.2,x.x=.02,x.y=-.06+d*.06,x.ry=Math.sin(t*2.1)*.7,x.sy=Math.sin(t*1.3)>.96?.15:1}rest(){this.hole.visible=this.wasOpen=!1;let e=this.stage.puppet(`trapdoor`,this.which);e&&(e.place(0,0,0,0).hidden=!0)}},B={from:9.5,row:1.15,rise:.4},V=e({studio:`
vec3 studio(vec3 d, bool withKey) {
  float up = d.y;
  vec3 c = mix(vec3(.17, .035, .045), vec3(.035, .014, .035), smoothstep(-.1, .75, up));
  float tiers = smoothstep(-.05, .02, up) * smoothstep(.62, .5, up), belt = abs(fract(up * 6.2) - .5) * 2.;
  float hall = smoothstep(-.75, .1, max(-d.z, d.x));
  c += tiers * hall * mix(vec3(.30, .03, .04), vec3(.95, .55, .22), smoothstep(.45, .75, belt)) * .85;
  c += (bulbs(d, .10, .0, 34., 0.) + bulbs(d, .26, .0, 34., .01) + bulbs(d, .42, .0, 30., .02)) * .5 * hall;
  vec3 lustre = normalize(vec3(1., .62, 0.));
  c += vec3(1., .74, .4) * 5. * smoothstep(.93, .985, dot(d, lustre));
  c += vec3(1., .6, .3) * .8 * box(d, normalize(vec3(0., -.12, 1.)), vec2(1.1, .05), .05);
  if (withKey) c += vec3(1., .95, .88) * 11. * box(d, normalize(vec3(-.22, .9, .5)), vec2(.24, .24), .04);
  else c += vec3(1., .88, .78) * .5 * box(d, normalize(vec3(-.2, .8, .5)), vec2(.9, .7), .5);
  return c;
}`,key:{from:[-.22,.9,.5],colour:[3.05,2.98,2.95]},warmth:{keyNear:[1.04,1,.97],keyFar:[.66,.6,.78],washNear:[1.1,1,1.02],washFar:[.95,.86,1.2],turnsAt:[6.5,14.5]},mist:{colour:[.16,.07,.1],amount:.4,along:[9.8,16],height:[-.3,3.6],puffs:5},set:{light:1,sky:1.1,bulbs:14,windows:2.6},field:{polish:1.5,line:[.5,.32,.12],light:.7,water:[.05,.02,.04],pools:{colour:[1,.66,.34],at:[[1,4.95,1.5,.8],[3.6,4.95,1.5,.8],[6.2,4.95,1.5,.8],[8.9,.6,1.3,.7],[8.9,2.5,1.3,.7],[8.9,4.4,1.3,.7],[2.4,.1,1.7,.6],[5.6,.1,1.7,.6]]}},grade:{exposure:1.02,bloom:.06,saturation:1.1,vignette:[.42,.3,.38],shadows:[.004,-.002,.008],highlights:[1.03,1,.95]},ambience:function(e){let n=[t(e,{x:8.75,y:-.14,z:-.62}),function(e){return{update(){let t=e.puppet(`poster`)?.place(F.x,F.y,F.z,0);t&&(t.size(F.size),t.rx=F.leans)}}}(e),function(e){let t=Array.from({length:8},(t,n)=>new v(e,n)),n=-1/0;return{begin(){n=-1/0;for(let e of t)e.rest()},handle(e,t){e.type===`waveSoon`&&(e.flag||t.level.special===`trapdoors`)&&(n=t.time+e.seconds)},update({dt:e,game:r}){let i=r?.trapdoors??[];t.forEach((t,a)=>{let T=i[a];if(!r||!T){t.rest();return}let s=T.col+.5,c=r.zombies.find(e=>e.act===`rise`&&e.lane===T.lane&&Math.abs(e.x-s)<.3)??null,l=n-r.time;t.update(e,r.time,s,T.lane,c,l>-3?u(1-l/7):0)})}}}(e),function(e){let t=new M({...e.light});e.build(t.mesh);let{spot:n,spotColour:r}=e.light,{effects:i}=e,a=0,s=0,c=null,l=(e,t)=>{let n=Math.random()*3.2,r=n/O[1],a=()=>(Math.random()-.5)*.72*1.5;i.particles.add({shape:`glow`,colour:[1,.9,.7],x:e+(O[0]-e)*r+a(),y:n+.1,z:t+(O[2]-t)*r+a(),vx:a()*.1,vy:-.05-Math.random()*.06,vz:a()*.1,from:.012+Math.random()*.016,to:.02,life:2.4+Math.random()*1.6,gravity:0,drag:0,angle:0,spin:0,light:1,strength:.8,age:0})};return{update({dt:e,time:i,game:f}){if(r.value.set(...k),!f){let e=10.9+Math.sin(i*.43)*1.3,r=3+Math.sin(i*.61+1)*2.3;n.value.set(e,r,.95,.75),t.shine([{to:[e,.4,r],radius:.95,strength:.2}],[-6,9.5,5.5]);return}let{x:p,y:m,w:h}=n.value,g=[];h>0&&(g.push({to:[p,0,m],radius:.72,strength:.3*h}),(a-=e)<0&&(a=.16,l(p,m)));let x=f.nextSpotlight;if(x!==c&&(c=x,s=f.beat),x){let e=d((f.beat-s)/2.8),t=(1-e)*.7,n=[x.col+.5+Math.sin(i*5)*t,0,(x.lane+.5)*T+Math.cos(i*4.1)*t];g.push({to:n,radius:.16+e*.3,strength:.2*u((f.beat-s)*2)*(.75+.25*Math.sin(f.beat*Math.PI*2))})}t.shine(g,O)}}}(e),function(e){let t=new h(1.1,.75),n=new h(2.4,.55),r=new h(.9,.8),i=new h(1.8,.6),a=-1,s=0,c=0;return{begin(){a=-1,s=c=0},handle:e=>{e.type===`defeated`&&a<0?a=0:e.type===`blast`?s=e.by===`triangle`?0:1.6:e.type===`lost`&&e.how!==`spent`&&(c=1.4)},update({dt:l,time:u,game:d}){let f=e.puppet(`phantom`);if(!f)return;f.eyes.step(l),s-=l,c-=l,a>=0&&(a+=l)>P.every*P.times+.5&&(a=-1);let p=function(e){let t=e?.nextSpotlight??e?.spotlight;return t?{x:t.col+.5,z:(t.lane+.5)*T}:null}(d),h=p?p.x-N.x:Math.sin(u*.3)*3,x=p?p.z-N.z:4,z=a>=0,y=n.step(+(s>0),l),b=i.step(p&&!z&&s<=0&&c<=0?1:0,l);f.place(N.x+t.step(Math.max(-1,Math.min(1,h*.3))*.3,l),N.y-y*.75,N.z+.06,r.step(-Math.atan2(x,h),l)).size(N.size),f.j(`torso`).rz=-.16-b*.08+Math.sin(u*1.5)*.012;let _=z?Math.abs(Math.sin(Math.min(1,a/(P.every*P.times))*P.times*Math.PI)):0;f.j(`head`).rz=-.12+m(c,0,.3,1.1,1.4)*-.25,f.j(`head`).rx=c>0?Math.sin(u*9)*.12:Math.sin(u*.7)*.05,f.j(`armR`).rz=g(.1+_*.18,1.05,b),f.j(`armR`).ry=g(z?.55-_*.4:.1,.5,b),f.j(`armL`).rz=z?.3:.02,f.j(`armL`).ry=z?-.55+_*.4:-.12,f.j(`glasses`).rz=-b*.95,f.face(c>0?.85:b*.1,c>0?.85:b*.1,y>.2?.02:0,c>0?.3:-.12)}}}(e),function(e){let t=y.map((t,n)=>new C(e,n)),n=n=>t.forEach((t,r)=>e.effects.later(.04+r*.05,()=>t.hear(n)));return{handle(e){e.type===`blast`?n(e.by===`triangle`?.9:2.6):e.type===`frozen`||e.type===`pianoOff`?n(2.2):e.type===`attack`&&e.kind===`kazoo`&&t[Math.min(t.length-1,Math.floor(e.col/2.4))].hear(.35)},update({dt:e,time:n}){for(let r of t)r.update(e,n)}}}(e),function(e){let{effects:t}=e,n=1,r=0;return{handle(e){if(e.type===`blast`&&e.by!==`triangle`)for(let e=0;e<3;e++)t.later(.15+e*.2,()=>t.shards([D[0]+Math.random()-.5,D[1],D[2]+Math.random()-.5],[2,1.7,1.2],3,.7))},update({dt:e,game:i}){if((n-=e)<0){n=1.7*(.6+Math.random());let e=Math.floor(Math.random()*12),r=Math.floor(Math.random()*2);t.zed([9.3-e*1.2+.16,.85+r*1.15,-1.45/T])}if(!i&&(r-=e)<0){r=.22;let e=Math.random()*Math.PI*2;t.glitter([D[0]+Math.cos(e)*1.2,D[1]-.2,D[2]+Math.sin(e)],1,[2.4,2,1.4])}}}}(e),function(e){let{x:t,from:n,to:i,foot:a,top:T}=w,u=new c(i-n,T-a,420,8).rotateY(-Math.PI/2).translate(t,(T+a)/2,(n+i)/2),d=new s(u,new l({glslVersion:r,uniforms:{...e.light},vertexShader:o,fragmentShader:E,side:2}));return d.frustumCulled=!1,d.visible=!1,e.build(d),{update({shot:e}){d.visible=e.at===`queue`&&e.asleep===!0}}}(e)];return{begin(e){for(let t of n)t.begin?.(e)},handle(e,t){for(let r of n)r.handle?.(e,t)},update(e){for(let t of n)t.update(e)}}},props:[`caryatid`,`phantom`,`trapdoor`,`poster`],queue:{wide:{yaw:-80,pitch:[15,19],over:2.4},tall:{yaw:-86,pitch:[17,21],over:2.2},ground:e=>Math.max(0,Math.floor((e-B.from)/B.row))*B.rise}});export{V as default};