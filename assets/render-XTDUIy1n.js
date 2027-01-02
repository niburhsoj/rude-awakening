const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./combpaper-B_udxzjn.js","./index-CwmjHh_1.js","./index-CSiaFDt3.css","./duvet-C5oz17ac.js","./harp-e3pF3xQG.js","./ida-D56D0AcY.js","./luggage-D9zsjq_P.js","./sousaphone-DS3d2nm8.js","./swanee-B1xr5WHH.js","./tambourine-yPaRq2nI.js","./trombone-C9a32BAo.js","./warden-C5R2iOsO.js","./glow-BwU-QXqQ.js","./casserole-D5P_7Tfs.js","./BufferGeometryUtils-BALJycRH.js","./hung-L93CKCk0.js","./world-DOc6skV4.js","./junction-G3k22dpQ.js","./morning-Bz6gG-ih.js","./sun-parts-Yz6Zx7eH.js","./opera-em1InXr2.js","./pier-AWKmyTys.js","./square-CkztRes-.js","./oversleeping-7g5-sC8J.js","./summit-BRWFoiA4.js","./tower-Cl9G-Is5.js","./works-CImkRs5C.js"])))=>i.map(i=>d[i]);
import{A as c,C as g,Ct as k,D as N,Et as i,F as a,I as o,L as s,M as e,N as l,P as u,R as d,St as f,T as p,Tt as m,_ as h,_t as t,a as _,b as v,c as y,d as b,f as x,gt as S,i as C,l as w,n as T,nt as E,o as D,p as O,r as n,s as A,st as j,tt as ee,ut as M,v as te,y as ne,yt as re,z as ie}from"./index-CwmjHh_1.js";var ae=Object.defineProperty,r=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ae(n,r,{get:e[r],enumerable:!0});return t&1||ae(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},P=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),F=(e,t,n)=>e+(t-e)*n,I=e=>{let t=P(e);return t*t*(3-2*t)},L=(e,t,n)=>I((e-t)/(n-t)),R=(e,t,n,r,i)=>L(e,t,n)*(1-L(e,r,i)),oe=e=>{let t=P(e)-1;return 1+t*t*(2.7*t+1.7)},se=Math.PI*2;function ce(e){let t=Math.floor(e*2**31)|1;return()=>(t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296)}var z=class{at;speed=0;fade;swing;pull;constructor(e,t,n=0){let r=e*se,i=Math.min(t,.999);this.pull=r*r,this.fade=i*r,this.swing=r*Math.sqrt(1-i*i),this.at=n}step(e,t){let n=this.at-e,r=this.speed,i=Math.exp(-this.fade*t),a=Math.cos(this.swing*t),o=Math.sin(this.swing*t)/this.swing;return this.at=e+i*(n*a+(r+this.fade*n)*o),this.speed=i*(r*a-(this.pull*n+this.fade*r)*o),this.at}kick(e){this.speed+=e}},le=class{lid=0;side=0;up=0;wait;blink=-1;glanceIn;goalSide=0;goalUp=0;rnd;constructor(e){this.rnd=e,this.wait=1+e()*3,this.glanceIn=e()*2}look(e,t,n){this.goalSide=e,this.goalUp=t,this.glanceIn=n}step(e,t=1){if(this.wait-=e,this.wait<0&&(this.blink=0,this.wait=this.rnd()<.18?.22:1.4+this.rnd()*3.4),this.blink>=0&&(this.blink+=e/t,this.lid=R(this.blink,0,.06,.09,.2),this.blink>.2&&(this.blink=-1,this.lid=0)),this.glanceIn-=e,this.glanceIn<0){let e=this.rnd()<.45;this.goalSide=e?0:(this.rnd()-.5)*.8,this.goalUp=e?0:(this.rnd()-.5)*.35,this.glanceIn=.5+this.rnd()*2.2}let n=1-Math.exp(-e*26);this.side+=(this.goalSide-this.side)*n,this.up+=(this.goalUp-this.up)*n}},ue=1e3,de=1001,fe=1002,pe=1003,me=1004,he=1005,ge=1006,_e=1007,ve=1008,ye=1009,be=1010,xe=1011,Se=1012,Ce=1013,we=1014,B=1015,Te=1016,Ee=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,V=1022,at=1023,H=1026,U=1027,ot=1028,st=1029,ct=1030,lt=1031,ut=1033,dt=33776,ft=33777,pt=33778,mt=33779,ht=35840,gt=35841,_t=35842,vt=35843,yt=36196,bt=37492,xt=37496,St=37488,Ct=37489,wt=37490,Tt=37491,Et=37808,en=37809,tn=37810,nn=37811,rn=37812,an=37813,on=37814,sn=37815,cn=37816,ln=37817,un=37818,dn=37819,fn=37820,pn=37821,mn=36492,hn=36494,gn=36495,_n=36283,vn=36284,yn=36285,bn=36286,xn=2300,Sn=2301,Cn=2302,wn=2303,Tn=2400,En=2401,er=2402,tr=3200,nr=`srgb`,rr=`srgb-linear`,ir=`linear`,ar=`srgb`,or=7680,sr=35044,cr=`300 es`,lr=2e3;function ur(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var dr={};function fr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mr(...e){let t=e.join(` `);t in dr||(dr[t]=!0,W(...e))}var hr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_r=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vr=1234567,yr=Math.PI/180,br=180/Math.PI;function xr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_r[e&255]+_r[e>>8&255]+_r[e>>16&255]+_r[e>>24&255]+`-`+_r[t&255]+_r[t>>8&255]+`-`+_r[t>>16&15|64]+_r[t>>24&255]+`-`+_r[n&63|128]+_r[n>>8&255]+`-`+_r[n>>16&255]+_r[n>>24&255]+_r[r&255]+_r[r>>8&255]+_r[r>>16&255]+_r[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function Sr(e,t){return(e%t+t)%t}function Cr(e,t,n){return(1-n)*e+n*t}function wr(e){return 2**Math.floor(Math.log2(e))}function Tr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Er(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ei(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ti={DEG2RAD:yr,RAD2DEG:br,generateUUID:xr,clamp:K,euclideanModulo:Sr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Cr,damp:function(e,t,n,r){return Cr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Sr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vr=e);let t=vr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*yr},radToDeg:function(e){return e*br},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:wr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ei,denormalize:Er},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ii.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ii.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ri.copy(this).projectOnVector(e),this.sub(ri)}reflect(e){return this.sub(ri.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ri=new J,ii=new ni,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ai.makeScale(e,t)),this}rotate(e){return mr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ai.makeRotation(-e)),this}translate(e,t){return mr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ai.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ai=new Y,oi=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),si=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ci=function(){let e={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=li(e.r),e.g=li(e.g),e.b=li(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ui(e.r),e.g=ui(e.g),e.b=ui(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ir:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rr]:{primaries:t,whitePoint:r,transfer:ir,toXYZ:oi,fromXYZ:si,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:r,transfer:ar,toXYZ:oi,fromXYZ:si,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}();function li(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ui(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var di,fi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{di===void 0&&(di=ur(`canvas`)),di.width=e.width,di.height=e.height;let t=di.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ur(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=li(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(li(t[e]/255)*255):t[e]=li(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pi=0,mi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pi++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hi(r[t].image)):e.push(hi(r[t]))}else e=hi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var gi=0,_i=new J,vi=class e extends gr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=de,i=de,a=ge,o=ve,s=at,c=ye,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=xr(),this.name=``,this.source=new mi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_i).x}get height(){return this.source.getSize(_i).y}get depth(){return this.source.getSize(_i).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ue:e.x-=Math.floor(e.x);break;case de:e.x=e.x<0?0:1;break;case fe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ue:e.y-=Math.floor(e.y);break;case de:e.y=e.y<0?0:1;break;case fe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null,vi.DEFAULT_MAPPING=300,vi.DEFAULT_ANISOTROPY=1;var yi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bi=class extends gr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yi(0,0,e,t),this.scissorTest=!1,this.viewport=new yi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xi=class extends bi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Si=class extends vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pe,this.minFilter=pe,this.wrapR=de,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ci=class extends vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pe,this.minFilter=pe,this.wrapR=de,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ti.setFromMatrixColumn(e,0).length(),i=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ea,e,ta)}lookAt(e,t,n){let r=this.elements;return ia.subVectors(e,t),ia.lengthSq()===0&&(ia.z=1),ia.normalize(),na.crossVectors(n,ia),na.lengthSq()===0&&(Math.abs(n.z)===1?ia.x+=1e-4:ia.z+=1e-4,ia.normalize(),na.crossVectors(n,ia)),na.normalize(),ra.crossVectors(ia,na),r[0]=na.x,r[4]=ra.x,r[8]=ia.x,r[1]=na.y,r[5]=ra.y,r[9]=ia.y,r[2]=na.z,r[6]=ra.z,r[10]=ia.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ti.set(r[0],r[1],r[2]).length(),o=Ti.set(r[4],r[5],r[6]).length(),s=Ti.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ei.copy(this);let c=1/a,l=1/o,u=1/s;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=l,Ei.elements[5]*=l,Ei.elements[6]*=l,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ti=new J,Ei=new wi,ea=new J(0,0,0),ta=new J(1,1,1),na=new J,ra=new J,ia=new J,aa=new wi,oa=new ni,sa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return aa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(aa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oa.setFromEuler(this),this.setFromQuaternion(oa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sa.DEFAULT_ORDER=`XYZ`;var ca=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},la=0,ua=new J,da=new ni,fa=new wi,pa=new J,ma=new J,ha=new J,ga=new ni,_a=new J(1,0,0),va=new J(0,1,0),ya=new J(0,0,1),ba={type:`added`},xa={type:`removed`},Sa={type:`childadded`,child:null},Ca={type:`childremoved`,child:null},wa=!0,Ta=!0,Ea=class e extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=xr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new sa,r=new ni,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wi},normalMatrix:{value:new Y}}),this.matrix=new wi,this.matrixWorld=new wi,this.matrixAutoUpdate=wa,this.matrixWorldAutoUpdate=Ta,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(_a,e)}rotateY(e){return this.rotateOnAxis(va,e)}rotateZ(e){return this.rotateOnAxis(ya,e)}translateOnAxis(e,t){return ua.copy(e).applyQuaternion(this.quaternion),this.position.add(ua.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_a,e)}translateY(e){return this.translateOnAxis(va,e)}translateZ(e){return this.translateOnAxis(ya,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(ma,pa,this.up):fa.lookAt(pa,ma,this.up),this.quaternion.setFromRotationMatrix(fa),r&&(fa.extractRotation(r.matrixWorld),da.setFromRotationMatrix(fa),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ba),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xa),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ba),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,ha),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,ga,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ta=e}};Ea.DEFAULT_UP=new J(0,1,0);var eo=class extends Ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},to={type:`move`},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(to)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new eo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ro={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},io={h:0,s:0,l:0},ao={h:0,s:0,l:0};function oo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ci.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ci.workingColorSpace){return this.r=e,this.g=t,this.b=n,ci.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ci.workingColorSpace){if(e=Sr(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oo(i,r,e+1/3),this.g=oo(i,r,e),this.b=oo(i,r,e-1/3)}return ci.colorSpaceToWorking(this,r),this}setStyle(e,t=nr){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let n=ro[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return ci.workingToColorSpace(so.copy(this),e),Math.round(K(so.r*255,0,255))*65536+Math.round(K(so.g*255,0,255))*256+Math.round(K(so.b*255,0,255))}getHexString(e=nr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ci.workingColorSpace){ci.workingToColorSpace(so.copy(this),t);let n=so.r,r=so.g,i=so.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ci.workingColorSpace){return ci.workingToColorSpace(so.copy(this),t),e.r=so.r,e.g=so.g,e.b=so.b,e}getStyle(e=nr){ci.workingToColorSpace(so.copy(this),e);let t=so.r,n=so.g,r=so.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(io),this.setHSL(io.h+e,io.s+t,io.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(io),e.getHSL(ao),io.s===0&&(io.h=ao.h),ao.s===0&&(ao.h=io.h);let n=Cr(io.h,ao.h,t),r=Cr(io.s,ao.s,t),i=Cr(io.l,ao.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},so=new X;X.NAMES=ro;var co=class extends Ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sa,this.environmentIntensity=1,this.environmentRotation=new sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lo=new J,uo=new J,fo=new J,po=new J,mo=new J,ho=new J,go=new J,_o=new J,vo=new J,yo=new J,bo=new yi,xo=new yi,So=new yi,Co=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lo.subVectors(e,t),r.cross(lo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lo.subVectors(r,t),uo.subVectors(n,t),fo.subVectors(e,t);let a=lo.dot(lo),o=lo.dot(uo),s=lo.dot(fo),c=uo.dot(uo),l=uo.dot(fo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,po)!==null&&po.x>=0&&po.y>=0&&po.x+po.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,po)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,po.x),s.addScaledVector(a,po.y),s.addScaledVector(o,po.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bo.setScalar(0),xo.setScalar(0),So.setScalar(0),bo.fromBufferAttribute(e,t),xo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bo,i.x),a.addScaledVector(xo,i.y),a.addScaledVector(So,i.z),a}static isFrontFacing(e,t,n,r){return lo.subVectors(n,t),uo.subVectors(e,t),lo.cross(uo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lo.subVectors(this.c,this.b),uo.subVectors(this.a,this.b),lo.cross(uo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;mo.subVectors(r,n),ho.subVectors(i,n),_o.subVectors(e,n);let s=mo.dot(_o),c=ho.dot(_o);if(s<=0&&c<=0)return t.copy(n);vo.subVectors(e,r);let l=mo.dot(vo),u=ho.dot(vo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(mo,a);yo.subVectors(e,i);let f=mo.dot(yo),p=ho.dot(yo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ho,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return go.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(go,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(mo,a).addScaledVector(ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wo=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Eo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Eo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Eo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Eo):Eo.fromBufferAttribute(r,t),Eo.applyMatrix4(e.matrixWorld),this.expandByPoint(Eo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Eo),Eo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ss),cs.subVectors(this.max,ss),ts.subVectors(e.a,ss),ns.subVectors(e.b,ss),rs.subVectors(e.c,ss),!fs(ds,ts,ns,rs,cs)))return!1;is.subVectors(ns,ts),as.subVectors(rs,ns),os.subVectors(ts,rs);let t=[0,-is.z,is.y,0,-as.z,as.y,0,-os.z,os.y,is.z,0,-is.x,as.z,0,-as.x,os.z,0,-os.x,-is.y,is.x,0,-as.y,as.x,0,-os.y,os.x,0];return fs(t,ts,ns,rs,cs)?(ls.crossVectors(is,as),t=[ls.x,ls.y,ls.z],fs(t,ts,ns,rs,cs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Eo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Eo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(To[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),To[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),To[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),To[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),To[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),To[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),To[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),To[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(To)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},To=[new J,new J,new J,new J,new J,new J,new J,new J],Eo=new J,es=new wo,ts=new J,ns=new J,rs=new J,is=new J,as=new J,os=new J,ss=new J,cs=new J,ls=new J,us=new J,ds=[1,0,0,0,1,0,0,0,1];function fs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){us.fromArray(e,a);let o=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),s=t.dot(us),c=n.dot(us),l=r.dot(us);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ps=new J,ms=new q,hs=0,gs=class extends gr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sr,this.updateRanges=[],this.gpuType=B,this.version=0,this._normalizationScale=e===void 0?void 0:Tr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ms.fromBufferAttribute(this,t),ms.applyMatrix3(e),this.setXY(t,ms.x,ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXYZ(t,ps.x,ps.y,ps.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix4(e),this.setXYZ(t,ps.x,ps.y,ps.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyNormalMatrix(e),this.setXYZ(t,ps.x,ps.y,ps.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.transformDirection(e),this.setXYZ(t,ps.x,ps.y,ps.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Er(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ei(e,this.array):Math.round(e*t)}},_s=class extends gs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vs=class extends gs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ys=class extends gs{constructor(e,t,n){super(new Float32Array(e),t,n)}},bs=new wo,xs=new J,Ss=new J,Cs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Ss)),this.expandByPoint(xs.copy(e.center).sub(Ss)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ws=0,Ts=new wi,Es=new Ea,ec=new J,tc=new wo,nc=new wo,rc=new J,ic=new J,ac=new J,oc=class e extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ws++}),this.uuid=xr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?vs:_s)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ts.makeRotationFromQuaternion(e),this.applyMatrix4(Ts),this}rotateX(e){return Ts.makeRotationX(e),this.applyMatrix4(Ts),this}rotateY(e){return Ts.makeRotationY(e),this.applyMatrix4(Ts),this}rotateZ(e){return Ts.makeRotationZ(e),this.applyMatrix4(Ts),this}translate(e,t,n){return Ts.makeTranslation(e,t,n),this.applyMatrix4(Ts),this}scale(e,t,n){return Ts.makeScale(e,t,n),this.applyMatrix4(Ts),this}lookAt(e){return Es.lookAt(e),Es.updateMatrix(),this.applyMatrix4(Es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ec).negate(),this.translate(ec.x,ec.y,ec.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ys(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tc.setFromBufferAttribute(n),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,tc.min),ac.addVectors(this.boundingBox.max,tc.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(ac)):(this.boundingBox.expandByPoint(tc.min),this.boundingBox.expandByPoint(tc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(tc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nc.setFromBufferAttribute(n),this.morphTargetsRelative?(ic.addVectors(tc.min,nc.min),ac.addVectors(tc.max,nc.max),tc.expandByPoint(ic),tc.expandByPoint(ac)):(tc.expandByPoint(nc.min),tc.expandByPoint(nc.max))}tc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rc.fromBufferAttribute(a,t),o&&(ec.fromBufferAttribute(e,t),rc.add(ec)),r=Math.max(r,n.distanceToSquared(rc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rc.fromBufferAttribute(e,t),rc.normalize(),e.setXYZ(t,rc.x,rc.y,rc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gs(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sc=new J,cc=new J,lc=new Y,uc=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sc.subVectors(n,t).cross(cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lc.getNormalMatrix(e),r=this.coplanarPoint(sc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dc=0,fc=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=xr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new uc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pc=new J,mc=new J,hc=new J,gc=new J,_c=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pc.copy(this.origin).addScaledVector(this.direction,t),pc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mc.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),gc.copy(this.origin).sub(mc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hc),o=gc.dot(this.direction),s=-gc.dot(hc),c=gc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mc).addScaledVector(hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;pc.subVectors(e.center,this.origin);let n=pc.dot(this.direction),r=pc.dot(pc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,N=O-te*A,P=k-ne*A,F=j-te*M,I=ee-ne*M,L=F*P-I*N,R=ie*I-ae*F,oe=N*ae-P*ie;if(r){if(L<0||R<0||oe<0)return null}else if((L<0||R<0||oe<0)&&(L>0||R>0||oe>0))return null;let se=L+R+oe;if(se===0)return null;let ce=re*(L*D+R*A+oe*M);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vc=class extends fc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yc=new wi,bc=new _c,xc=new Cs,Sc=new J,Cc=new J,wc=new J,Tc=new J,Ec=new J,el=new J,tl=new J,nl=new q,rl=new q,il=new q,al=new yi,ol=new yi,sl=new J,cl=new J,ll=class extends Ea{constructor(e=new oc,t=new vc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ol.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(al.fromBufferAttribute(a[e],t),o?ol.addScaledVector(al,r):ol.addScaledVector(al.sub(n),r))}n.add(ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(i),bc.copy(e.ray).recast(e.near),xc.containsPoint(bc.origin)===!1&&(bc.intersectSphere(xc,Sc)===null||bc.origin.distanceToSquared(Sc)>(e.far-e.near)**2)||(yc.copy(i).invert(),bc.copy(e.ray).applyMatrix4(yc),(n.boundingBox===null||bc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ul(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ul(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ul(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ul(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ul(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cc),e.getVertexAttribute(`position`,c,wc),e.getVertexAttribute(`position`,l,Tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cl.copy(s),cl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cl);return c<n.near||c>n.far?null:{distance:c,point:cl.clone(),object:e}}(e,t,n,r,Cc,wc,Tc,sl);if(u){let t=new J;Co.getBarycoord(sl,Cc,wc,Tc,t),i&&(e.getVertexAttribute(`uv`,s,nl),e.getVertexAttribute(`uv`,c,rl),e.getVertexAttribute(`uv`,l,il),u.uv=new q().addScaledVector(nl,t.x).addScaledVector(rl,t.y).addScaledVector(il,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nl),e.getVertexAttribute(`uv1`,c,rl),e.getVertexAttribute(`uv1`,l,il),u.uv1=new q().addScaledVector(nl,t.x).addScaledVector(rl,t.y).addScaledVector(il,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ec),e.getVertexAttribute(`normal`,c,el),e.getVertexAttribute(`normal`,l,tl),u.normal=new J().addScaledVector(Ec,t.x).addScaledVector(el,t.y).addScaledVector(tl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};Co.getNormal(Cc,wc,Tc,n.normal),u.face=n,u.barycoord=t}return u}var dl=class extends vi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pe,l=pe,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fl=class extends gs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pl=new Cs,ml=new q(.5,.5),hl=new J,gl=class{constructor(e=new uc,t=new uc,n=new uc,r=new uc,i=new uc,a=new uc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pl)}intersectsSprite(e){return pl.center.set(0,0,0),pl.radius=.7071067811865476+ml.distanceTo(e.center),pl.applyMatrix4(e.matrixWorld),this.intersectsSphere(pl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_l=new wi,vl=class e{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gl),n[e].setFromProjectionMatrix(_l,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yl=class extends vi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends vi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends vi{constructor(e,t,n=we,r,i,a,o=pe,s=pe,c,l=H,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=we,n=301,r,i,a=pe,o=pe,s,c=H){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wl=class e extends oc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ys(c,3)),this.setAttribute(`normal`,new ys(l,3)),this.setAttribute(`uv`,new ys(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tl=class e extends oc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ys(u,3)),this.setAttribute(`normal`,new ys(d,3)),this.setAttribute(`uv`,new ys(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends oc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ys(i,3)),this.setAttribute(`normal`,new ys(i.slice(),3)),this.setAttribute(`uv`,new ys(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},eu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new wi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tu=class extends eu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nu=class extends tu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ru(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var iu=new J,au=new J,ou=new ru,su=new ru,cu=new ru,lu=class extends eu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(au.subVectors(n[0],n[1]).add(n[0]),s=au);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(iu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=iu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ou.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),su.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),cu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ou.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),su.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),cu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ou.calc(o),su.calc(o),cu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function du(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function fu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var pu=class extends eu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fu(e,n.x,r.x,i.x,a.x),fu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends eu{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fu(e,n.x,r.x,i.x,a.x),fu(e,n.y,r.y,i.y,a.y),fu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends eu{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends eu{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends eu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(du(e,n.x,r.x,i.x),du(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends eu{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(du(e,n.x,r.x,i.x),du(e,n.y,r.y,i.y),du(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends eu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(uu(a,o.x,s.x,c.x,l.x),uu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:nu,CatmullRomCurve3:lu,CubicBezierCurve:pu,CubicBezierCurve3:mu,EllipseCurve:tu,LineCurve:hu,LineCurve3:gu,QuadraticBezierCurve:_u,QuadraticBezierCurve3:vu,SplineCurve:yu}),xu=class e extends El{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends oc{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ys(a,3)),this.setAttribute(`uv`,new ys(o,2)),this.setAttribute(`normal`,new ys(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Cu=class e extends oc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ys(p,3)),this.setAttribute(`normal`,new ys(m,3)),this.setAttribute(`uv`,new ys(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wu=class e extends oc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ys(p,3)),this.setAttribute(`normal`,new ys(m,3)),this.setAttribute(`uv`,new ys(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tu=class e extends oc{constructor(e=new vu(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ys(u,3)),this.setAttribute(`normal`,new ys(d,3)),this.setAttribute(`uv`,new ys(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new bu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Eu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(td(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(td(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ed(e){let t={};for(let n=0;n<e.length;n++){let r=Eu(e[n]);for(let e in r)t[e]=r[e]}return t}function td(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ci.workingColorSpace}var rd={clone:Eu,merge:ed},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,od=class extends fc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sd=class extends od{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cd=class extends fc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ld=class extends fc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ud(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pd=class extends fd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tn,endingEnd:Tn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case En:i=e,o=2*t-n;break;case er:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case En:a=e,s=2*n-t;break;case er:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},md=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gd=class extends fd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=yd(n,t,g,y,r);i[p]=_d(x,o,_,b,m)}return i}};function _d(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_d(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ud(t,this.TimeBufferType),this.values=ud(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ud(e.times,Array),values:ud(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dd(e.settings)&&(n.settings={inTangents:ud(e.settings.inTangents,Array),outTangents:ud(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xn:t=this.InterpolantFactoryMethodDiscrete;break;case Sn:t=this.InterpolantFactoryMethodLinear;break;case Cn:t=this.InterpolantFactoryMethodSmooth;break;case wn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return Sn;case this.InterpolantFactoryMethodSmooth:return Cn;case this.InterpolantFactoryMethodBezier:return wn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dd(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dd(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bd.prototype.ValueTypeName=``,bd.prototype.TimeBufferType=Float32Array,bd.prototype.ValueBufferType=Float32Array,bd.prototype.DefaultInterpolation=Sn;var Cd=class extends bd{constructor(e,t,n){super(e,t,n)}};Cd.prototype.ValueTypeName=`bool`,Cd.prototype.ValueBufferType=Array,Cd.prototype.DefaultInterpolation=xn,Cd.prototype.InterpolantFactoryMethodLinear=void 0,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}};wd.prototype.ValueTypeName=`color`;var Td=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}};Td.prototype.ValueTypeName=`number`;var Ed=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ni.slerpFlat(i,0,a,c-o,a,c,s);return i}},ef=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}};ef.prototype.ValueTypeName=`quaternion`,ef.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends bd{constructor(e,t,n){super(e,t,n)}};tf.prototype.ValueTypeName=`string`,tf.prototype.ValueBufferType=Array,tf.prototype.DefaultInterpolation=xn,tf.prototype.InterpolantFactoryMethodLinear=void 0,tf.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends bd{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`vector`;var rf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(af(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!af(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function af(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var of=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},sf=class{constructor(e){this.manager=e===void 0?of:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cf=new WeakMap,lf=class extends sf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=rf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cf.get(a);e===void 0&&(e=[],cf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ur(`img`);function s(){l(),t&&t(this);let n=cf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),rf.remove(`image:${e}`);let n=cf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uf=class extends sf{constructor(e){super(e)}load(e,t,n,r){let i=new vi,a=new lf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},df=new J,ff=new ni,pf=new J,mf=class extends Ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wi,this.projectionMatrix=new wi,this.projectionMatrixInverse=new wi,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hf=new J,gf=new q,_f=new q,vf=class extends mf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hf.x,hf.y).multiplyScalar(-e/hf.z),hf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hf.x,hf.y).multiplyScalar(-e/hf.z)}getViewSize(e,t){return this.getViewBounds(e,gf,_f),t.subVectors(_f,gf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends mf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bf=class extends oc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xf=-90,Sf=1,Cf=class extends Ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vf(xf,Sf,e,t);r.layers=this.layers,this.add(r);let i=new vf(xf,Sf,e,t);i.layers=this.layers,this.add(i);let a=new vf(xf,Sf,e,t);a.layers=this.layers,this.add(a);let o=new vf(xf,Sf,e,t);o.layers=this.layers,this.add(o);let s=new vf(xf,Sf,e,t);s.layers=this.layers,this.add(s);let c=new vf(xf,Sf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wf=class extends vf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ef=`[^\\[\\]\\.:\\/]`,ep=`((?:WC+[\\/:])*)`.replace(`WC`,Ef),tp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ef),np=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ef),rp=RegExp(`^`+ep+`([^\\[\\]:\\/]+)?`+tp+np+`$`),ip=[`material`,`materials`,`bones`,`map`],ap=[`__proto__`,`constructor`,`prototype`],op=class{constructor(e,t,n){let r=n||sp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tf,``)}static parseTrackName(e){let t=rp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ip.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ap.includes(r)||ap.includes(n.objectIndex)||ap.includes(i)||ap.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sp.Composite=op,sp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sp.prototype.GetterByBindingType=[sp.prototype._getValue_direct,sp.prototype._getValue_array,sp.prototype._getValue_arrayElement,sp.prototype._getValue_toArray],sp.prototype.SetterByBindingTypeAndVersioning=[[sp.prototype._setValue_direct,sp.prototype._setValue_direct_setNeedsUpdate,sp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sp.prototype._setValue_array,sp.prototype._setValue_array_setNeedsUpdate,sp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sp.prototype._setValue_arrayElement,sp.prototype._setValue_arrayElement_setNeedsUpdate,sp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sp.prototype._setValue_fromArray,sp.prototype._setValue_fromArray_setNeedsUpdate,sp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cp=new wi,lp=class{constructor(e,t,n=0,r=1/0){this.ray=new _c(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(e,t=!0,n=[]){return dp(e,this,n,t),n.sort(up),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dp(e[r],this,n,t);return n.sort(up),n}};function up(e,t){return e.distance-t.distance}function dp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dp(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var fp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),pp=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=K(e,-65504,65504),fp.floatView[0]=e;let t=fp.uint32View[0],n=t>>23&511;return fp.baseTable[n]+((t&8388607)>>fp.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return fp.uint32View[0]=fp.mantissaTable[fp.offsetTable[t]+(e&1023)]+fp.exponentTable[t],fp.floatView[0]}(e)}};function mp(e,t,n,r){let i=function(e){switch(e){case ye:case be:return{byteLength:1,components:1};case Se:case xe:case Te:return{byteLength:2,components:1};case Ee:case et:return{byteLength:2,components:4};case we:case Ce:case B:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case it:return e*t;case ot:case st:return e*t/i.components*i.byteLength;case ct:case lt:return e*t*2/i.components*i.byteLength;case V:return e*t*3/i.components*i.byteLength;case at:case ut:return e*t*4/i.components*i.byteLength;case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gt:case vt:return Math.max(e,16)*Math.max(t,8)/4;case ht:case _t:return Math.max(e,8)*Math.max(t,8)/2;case yt:case bt:case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xt:case wt:case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case on:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mn:case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yn:case bn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_p=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wl(5,5,5),i=new od({name:`CubemapFromEquirect`,uniforms:Eu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ll(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ge),new Cf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cf(1,10,null),this._boxMesh=new ll(new wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yp(e,t,n){return new _p(e,{minFilter:ve,generateMipmaps:t,type:Te,colorSpace:rr,depthBuffer:n})}function bp(e,t,n){return new od({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xp(e){return bp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sp(e){return bp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cp=256,wp=256,Tp=512,Ep=class{constructor(e){this._cubeMapGenerator=new vp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(wr(6/i),16),Cp),o=Math.min(2*a,wp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yp(a,!1,!1),n.texture.minFilter=ge);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wr(n),wp),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},em={basic:{uniforms:ed([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:ed([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:ed([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:ed([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:ed([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:ed([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:ed([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:ed([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:ed([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:ed([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:ed([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:ed([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:ed([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};em.physical={uniforms:ed([em.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var tm={r:0,b:0,g:0},nm=new wi,rm=new Y;rm.set(-1,0,0,0,1,0,0,0,1);function im(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(tm,nd(e)),n.buffers.color.setClear(tm.r,tm.g,tm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ll(new wl(1,1,1),new od({name:`BackgroundCubeMaterial`,uniforms:Eu(em.backgroundCube.uniforms),vertexShader:em.backgroundCube.vertexShader,fragmentShader:em.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rm),l.material.toneMapped=ci.getTransfer(i.colorSpace)!==ar,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ll(new Cu(2,2),new od({name:`BackgroundMaterial`,uniforms:Eu(em.background.uniforms),vertexShader:em.background.vertexShader,fragmentShader:em.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ci.getTransfer(i.colorSpace)!==ar,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function am(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function om(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new uc,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lm=256,um=3,dm=20,fm=256,pm=16,mm=3,hm=new J,gm=new X,_m=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gm));let h=new Cf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,wr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yp(e,!1,!1),n=Math.log2(e)-um;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=bp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _m(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _m(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _p(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ym(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vs:_s)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cm(e,t,n){let r=new WeakMap,i=new yi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Si(h,p,m,u);g.type=B,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Em(e,t,n,r,i,a){let o=new xi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new oc;u.setAttribute(`position`,new ys([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ys([0,2,0,0,2,0],2));let d=new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ll(u,d),p=new yf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xi(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}),c=new xi(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=U,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ci.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eh=new vi,th=new xl(1,1),nh=new Sl(1),rh=new Si,ih=new Ci,ah=new yl,oh=[],sh=[],ch=new Float32Array(16),lh=new Float32Array(9),uh=new Float32Array(4);function dh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=oh[i];if(a===void 0&&(a=new Float32Array(i),oh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ph(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mh(e,t){let n=sh[t];n===void 0&&(n=new Int32Array(t),sh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2fv(this.addr,t),ph(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fh(n,t))return;e.uniform3fv(this.addr,t),ph(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4fv(this.addr,t),ph(n,t)}}function yh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;uh.set(r),e.uniformMatrix2fv(this.addr,!1,uh),ph(n,r)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;lh.set(r),e.uniformMatrix3fv(this.addr,!1,lh),ph(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;ch.set(r),e.uniformMatrix4fv(this.addr,!1,ch),ph(n,r)}}function Sh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2iv(this.addr,t),ph(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3iv(this.addr,t),ph(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4iv(this.addr,t),ph(n,t)}}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2uiv(this.addr,t),ph(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3uiv(this.addr,t),ph(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4uiv(this.addr,t),ph(n,t)}}function rg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?rg(th):eh,n.setTexture2D(t||a,i)}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ih,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?rg(nh):ah,n.setTextureCube(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rh,i)}function cg(e,t){e.uniform1fv(this.addr,t)}function lg(e,t){let n=dh(t,this.size,2);e.uniform2fv(this.addr,n)}function ug(e,t){let n=dh(t,this.size,3);e.uniform3fv(this.addr,n)}function dg(e,t){let n=dh(t,this.size,4);e.uniform4fv(this.addr,n)}function fg(e,t){let n=dh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pg(e,t){let n=dh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mg(e,t){let n=dh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hg(e,t){e.uniform1iv(this.addr,t)}function gg(e,t){e.uniform2iv(this.addr,t)}function _g(e,t){e.uniform3iv(this.addr,t)}function vg(e,t){e.uniform4iv(this.addr,t)}function yg(e,t){e.uniform1uiv(this.addr,t)}function bg(e,t){e.uniform2uiv(this.addr,t)}function xg(e,t){e.uniform3uiv(this.addr,t)}function Sg(e,t){e.uniform4uiv(this.addr,t)}function Cg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i),o;fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?rg(th):eh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ih,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i),o;fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?rg(nh):ah;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rh,a[e])}var e_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return yh;case 35675:return bh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return sg}}(t.type)}},t_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return cg;case 35664:return lg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return hg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return bg;case 36295:return xg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}(t.type)}},n_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r_=/(\w+)(\])?(\[|\.)?/g;function i_(e,t){e.seq.push(t),e.map[t.id]=t}function a_(e,t,n){let r=e.name,i=r.length;for(r_.lastIndex=0;;){let a=r_.exec(r),o=r_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i_(n,l===void 0?new e_(s,e,t):new t_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n_(s),i_(n,e)),n=e}}}var o_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c_=37297,l_=0,u_=new Y;function d_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p_=new J;function m_(e){return e!==``}function h_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function v_(e){return e.replace(__,y_)}function y_(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v_(n)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x_(e){return e.replace(b_,S_)}function S_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T_={302:`ENVMAP_MODE_REFRACTION`},E_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m_).join(`
`)).length>0&&(g+=`
`)):(h=[C_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m_).join(`
`),g=[C_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f_[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){ci._getMatrix(u_,ci.workingColorSpace,e);let t=`mat3( ${u_.elements.map(e=>e.toFixed(4))} )`;switch(ci.getTransfer(e)){case ir:return[t,`LinearTransferOETF`];case ar:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ci.getLuminanceCoefficients(p_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p_.x.toFixed(4)}, ${p_.y.toFixed(4)}, ${p_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m_).join(`
`)),o=v_(o),o=h_(o,n),o=g_(o,n),s=v_(s),s=h_(s,n),s=g_(s,n),o=x_(o),s=x_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s_(i,i.VERTEX_SHADER,v),x=s_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d_(i,b,`vertex`),n=d_(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t1=0,n1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r1(e),t.set(e,n)),n}},r1=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};function i1(e,t,n,r,i,a){let o=new ca,s=new n1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=em[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,N=!!i.aoMap,P=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,R=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,z=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=z&&!!i.clearcoatMap,_e=z&&!!i.clearcoatNormalMap,ve=z&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=me&&!!i.transmissionMap,et=me&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,V=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let H=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,U={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ci.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?H.length-1:null,envMapSize:ae?H[0].width:null,aoMap:N,lightMap:P,bumpMap:F,normalMap:I,displacementMap:L,emissiveMap:R,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:B,specularIntensityMap:Te,transmission:me,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ci.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&ci.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:V&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(V&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=em[t];n=rd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o1),r.length>1&&r.sort(t||s1),i.length>1&&i.sort(t||s1)}}}function l1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c1,e.set(t,[i])):n>=r.length?(i=new c1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var d1=0;function f1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p1(e){let t=new u1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new wi,o=new wi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m1(e){let t=new p1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m1(e),t.set(n,[a])):r>=i.length?(a=new m1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],y1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],b1=new wi,x1=new J,S1=new J;function C1(e,t,n){let r=new gl,i=new q,a=new q,o=new yi,s=new cd,c=new ld,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new od({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:g1,fragmentShader:_1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new oc;m.setAttribute(`position`,new gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ll(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xi(i.x,i.y,{format:ct,type:Te,minFilter:ge,magFilter:ge,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xl(i.x,i.y,B),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=H,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pe,d.map.depthTexture.magFilter=pe}else l.isPointLight?(d.map=new _p(i.x),d.map.depthTexture=new Sl(i.x,we)):(d.map=new xi(i.x,i.y),d.map.depthTexture=new xl(i.x,i.y,we)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=H,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ge,d.map.depthTexture.magFilter=ge):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pe,d.map.depthTexture.magFilter=pe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x1.setFromMatrixPosition(l.matrixWorld),e.position.copy(x1),S1.copy(e.position),S1.add(v1[t]),e.up.copy(y1[t]),e.lookAt(S1),e.updateMatrixWorld(),n.makeTranslation(-x1.x,-x1.y,-x1.z),b1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xi(i.x,i.y,{format:ct,type:Te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w1(e,t){let n=new function(){let t=!1,n=new yi,r=null,i=new yi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new yi().fromArray(ne),ae=new yi().fromArray(re);function N(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),F(e.CULL_FACE),oe(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function z(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),z(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:z,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ur(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ir:ci.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ci.getPrimaries(ci.workingColorSpace),r=o.colorSpace===``?null:ci.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===U,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[ue]:e.REPEAT,[de]:e.CLAMP_TO_EDGE,[fe]:e.MIRRORED_REPEAT},re={[pe]:e.NEAREST,[me]:e.NEAREST_MIPMAP_NEAREST,[he]:e.NEAREST_MIPMAP_LINEAR,[ge]:e.LINEAR,[_e]:e.LINEAR_MIPMAP_NEAREST,[ve]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&mr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pe,s=s!==1003&&s!==1006&&a.mipmaps.length>0?me:pe),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function P(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ci.getPrimaries(ci.workingColorSpace),r=o.colorSpace===``?null:ci.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=le(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===U,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=P(n.start,r.width,4),c=P(t.start,r.width,4);n.start<=i+1&&a===c&&P(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=mp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=mp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;z(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);z(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function R(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)z(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)R(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?R(i.__webglFramebuffer[0],t,0):R(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),L(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),L(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function z(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ci.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&z(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),L(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(z(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(se.length=0,se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=I,this.useMultisampledRTT=z,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function E1(e,t){return{convert:function(n,r=``){let i,a=ci.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new od({vertexShader:e0,fragmentShader:t0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ll(new Cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r0=class extends gr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new n0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new vf;T.viewport=new yi;let E=new vf;E.viewport=new yi;let D=[T,E],O=new wf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?U:H,a=_.stencil?tt:we);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xi(d.textureWidth,d.textureHeight,{format:at,type:ye,depthTexture:new xl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xi(f.framebufferWidth,f.framebufferHeight,{format:at,type:ye,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=br*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new hp;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vf,o.layers.enable(n),o.viewport=new yi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},i0=new wi,a0=new Y;a0.set(-1,0,0,0,1,0,0,0,1);function o0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l0=null,u0=class{constructor(e={}){let{canvas:t=function(){let e=ur(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ye}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ut,lt,st]),g=new Set([ye,we,Se,tt,Ee,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=nr;let j=0,ee=0,M=null,te=-1,ne=null,re=new yi,ie=new yi,ae=null,N=new X(0),P=0,F=t.width,I=t.height,L=1,R=null,oe=null,se=new yi(0,0,F,I),ce=new yi(0,0,F,I),z=!1,le=new gl,ue=new vl,fe=!1,pe=!1,me=new wi,he=new J,_e=new yi,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ce(){return M===null?L:1}let B=n;function nt(e,n){return t.getContext(e,n)}let rt,it,V,at,H,U,ot,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),B===null){let t=`webgl2`;if((B=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),G(`WebGLRenderer: `+e.message),e}function en(){rt=new ym(B),rt.init(),wt=new E1(B,rt),it=new sm(B,rt,e,wt),V=new w1(B,rt),it.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),at=new Sm(B),H=new a1,U=new T1(B,rt,V,H,it,wt,at),ot=new vm(T),dt=new gp(B),Tt=new am(B,dt),ft=new bm(B,dt,at,Tt),pt=new wm(B,ft,dt,Tt,at),xt=new Cm(B,it,U),vt=new cm(H),mt=new i1(T,ot,rt,it,Tt,vt),ht=new o0(T,H),gt=new l1,_t=new h1(rt),bt=new im(T,ot,V,pt,p,s),yt=new C1(T,pt,it),Et=new s0(B,at,it,V),St=new om(B,rt,at),Ct=new xm(B,rt,at),at.programs=mt.programs,T.capabilities=it,T.extensions=rt,T.properties=H,T.renderLists=gt,T.shadowMap=yt,T.state=V,T.info=at}m!==1009&&(w=new Em(m,t.width,t.height,o,r,i));let tn=new r0(T,B);function nn(e){e.preventDefault(),fr(`WebGLRenderer: Context Lost.`),E=!0}function rn(){fr(`WebGLRenderer: Context Restored.`),E=!1;let e=at.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),at.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function an(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),H.remove(e)}(t)}function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,r),e.side=0,e.needsUpdate=!0,vn(e,t,r),e.side=2):vn(e,t,r)}this.xr=tn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){tn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(re.copy(se).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.scissor(ie.copy(ce).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(e){V.setScissorTest(z=e)},this.setOpaqueSort=function(e){R=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),U.dispose(),H.dispose(),ot.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,ln),tn.removeEventListener(`sessionend`,un),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ci.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==ne)){let t=e===ne&&r.id===te;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=vn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):vn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,he.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(l0===null&&(l0=new dl(c0,16,16,ct,Te),l0.name=`DFG_LUT`,l0.minFilter=ge,l0.magFilter=ge,l0.wrapS=de,l0.wrapT=de,l0.generateMipmaps=!1,l0.needsUpdate=!0),l0)),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o_.upload(B,yn(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o_.upload(B,yn(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=dt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=vt.init(this.clippingPlanes,pe))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new hp;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&V.viewport(re.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xi(1,1,{generateMipmaps:!0,type:e?Te:ye,minFilter:ve,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ci.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(N),(P=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&vt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(N,P),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function vn(e,t,n){t.isScene!==!0&&(t=be);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),bn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function xn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,ln),tn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(me,lr,t.reversedDepth),pe=this.localClippingEnabled,fe=vt.init(this.clippingPlanes,pe),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(R,oe),(xe=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),fe===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);xe&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),xe&&bt.render(e),pn(b,e,t)}M!==null&&ee===0&&(U.updateMultisampleRenderTarget(M),U.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),fe===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,V.viewport(re),V.scissor(ie),V.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(se).multiplyScalar(L).round(),ie.copy(ce).multiplyScalar(L).round(),ae=z;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(re),V.scissor(ie),V.setScissorTest(ae),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=xn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=xn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,V.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ci._getDrawingBufferColorSpace(e),t.unpackColorSpace=ci._getUnpackColorSpace()}},$=1.2,d0=e=>({value:new J(...e)}),f0=[{x:2.3,z:4.1,speed:-2.4,height:.017},{x:-4.7,z:1.7,speed:2.8,height:.011},{x:3.6,z:-7.5,speed:3.3,height:.006}],p0=f0.map(({x:e,z:t,speed:n,height:r})=>`p.y += ${r} * sin(p.x * ${e} + p.z * ${t} + tide * ${n});`).join(`
`),m0=`
out vec2 at;
void main() { at = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`,h0=`
precision highp float;
in vec2 at;
out vec4 colour;
uniform mat3 face;
uniform float rough;
uniform int mode;
uniform samplerCube source;

float box(vec3 d, vec3 at, vec2 size, float soft) {
  vec3 side = normalize(cross(vec3(0., 1., 0.), at)), up = cross(at, side);
  float front = dot(d, at);
  vec2 p = abs(vec2(dot(d, side), dot(d, up)) / max(front, 1e-3)) - size;
  float e = length(max(p, 0.)) + min(max(p.x, p.y), 0.);
  return front > 0. ? 1. - smoothstep(-soft, soft, e) : 0.;
}
vec3 bulbs(vec3 d, float height, float sag, float count, float turn) {
  float a = atan(d.z, d.x) / 6.28318 + turn;
  float k = fract(a * count) - .5, n = floor(a * count);
  float y = height + sag * cos(a * 6.28318 * 4.);
  vec2 q = vec2(k / count * 6.28318 * sqrt(max(1. - y * y, .05)), d.y - y);
  float warm = fract(sin(n * 12.98) * 43758.5);
  return mix(vec3(1., .55, .22), vec3(1., .74, .42), warm) * smoothstep(.05, .028, length(q)) * 15.;
}
STUDIO
vec3 toWorld(vec3 v, vec3 n) {
  vec3 t = normalize(cross(abs(n.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), n));
  return t * v.x + cross(n, t) * v.y + n * v.z;
}
void main() {
  vec3 n = normalize(face * vec3(at, 1.));
  if (mode == 0) { colour = vec4(studio(n, true), 1.); return; }
  const int COUNT = 256;
  vec3 sum = vec3(0.);
  float weight = 0.;
  for (int i = 0; i < COUNT; i++) {
    float u = (float(i) + .5) / float(COUNT), a = float(i) * 2.399963;
    if (mode == 1) {
      float r = sqrt(u);
      sum += min(studio(toWorld(vec3(r * cos(a), r * sin(a), sqrt(1. - u)), n), false), vec3(6.));
      weight += 1.;
    } else {
      float a2 = pow(rough, 4.);
      float c = sqrt((1. - u) / (1. + (a2 - 1.) * u)), s = sqrt(1. - c * c);
      vec3 h = toWorld(vec3(s * cos(a), s * sin(a), c), n);
      vec3 l = reflect(-n, h);
      float nl = dot(n, l);
      if (nl <= 0.) continue;
      sum += textureLod(source, l, rough * 4.5).rgb * nl;
      weight += nl;
    }
  }
  colour = vec4(sum / max(weight, 1e-3), 1.);
}`,g0=[[0,0,-1,0,-1,0,1,0,0],[0,0,1,0,-1,0,-1,0,0],[1,0,0,0,0,1,0,1,0],[1,0,0,0,0,-1,0,-1,0],[1,0,0,0,-1,0,0,0,1],[-1,0,0,0,-1,0,0,0,-1]];async function _0(e,t,n){let r={type:Te,format:at,magFilter:ge,depthBuffer:!1},i=new _p(256,{...r,minFilter:ve,generateMipmaps:!0}),a=new _p(256,{...r,minFilter:ve,generateMipmaps:!1});a.texture.mipmaps=Array.from({length:9},()=>({}));let o=new _p(24,{...r,minFilter:ge,generateMipmaps:!1}),s=new sd({glslVersion:cr,vertexShader:`in vec3 position;${m0}`,fragmentShader:h0.replace(`STUDIO`,t),depthTest:!1,depthWrite:!1,uniforms:{face:{value:new Y},rough:{value:0},mode:{value:0},source:{value:null}}}),c=new oc().setAttribute(`position`,new ys([-1,-1,0,3,-1,0,-1,3,0],3)),l=new ll(c,s);l.frustumCulled=!1;let u=new co().add(l),d=new mf,f=()=>s.dispose();n.addEventListener(`abort`,f,{once:!0});try{await e.compileAsync(u,d)}finally{n.removeEventListener(`abort`,f)}n.throwIfAborted();let p=(t,n,r=0)=>{s.uniforms.mode.value=n,g0.forEach((n,i)=>{s.uniforms.face.value.set(n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]),e.setRenderTarget(t,i,r),e.render(u,d)})};p(i,0),s.uniforms.source.value=i.texture,p(o,1),p(a,0);for(let e=1;e<9;e++)s.uniforms.rough.value=Math.min(1,e/6),p(a,2,e);return e.setRenderTarget(null),c.dispose(),s.dispose(),i.dispose(),{gloss:a.texture,wash:o.texture,dispose(){a.dispose(),o.dispose()}}}var v0=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,y0=`
uniform samplerCube gloss, wash;
uniform vec3 keyDirection, keyColour, eye;
uniform vec3 keyNear, keyFar, washNear, washFar;
uniform vec2 turnsCold;
uniform highp sampler2DShadow shadowMap;
uniform mat4 shadowMatrix;
uniform float shadowTexel, focus, ink;
/** Whatever is further than this from the middle of the stage hangs in the sky: neither its mist nor the reach of the lens are meant for it. */
uniform float beyond;
uniform vec3 sharpFrom, sharpTo;
uniform vec4 mistColour;
uniform vec4 mistReach;
uniform vec4 spot;
uniform vec3 spotColour;
uniform sampler2D caustics;
uniform float tide, reflectedLight;
/** The share of the usual light that is gone: only the last evening uses it. */
uniform vec3 lightGone;
/** Lit windows that run past behind the field and round its far end: how bright, how far they have run, the x where the line turns, and how far apart they are. */
uniform vec4 passing;
/** Along the line, the first and the last of them; 0..1, how much they blur into one because they run so fast; and how quickly their light fades on its way to us. */
uniform vec4 passingSpan;
/** Of them that make a carriage. */
const float CARRIAGE_OF = 9.;
uniform vec3 passingColour;
/** Lanterns that hang over the edge of the stage and swell with the music: x, z, how far they reach, how brightly they burn. */
uniform vec4 burners[3];
uniform vec3 burnerColour;
uniform float aglow;
/** Daylight thrown over the stage by a mirror: where that hangs, x and z, and which way it shines, as cosine and sine from straight down the lanes. */
uniform vec4 shafts[2];
/** Half as wide as a shaft is, and how bright: 0 where there is none. */
uniform vec2 shaftSize;
uniform vec3 shaftColour;
/** Where somebody carries a dark about with him: x and z, and how dark it is. */
uniform vec3 darks[2];
/** The morning: the x it has come down to, how much of it there is, and how much of the stage has it. */
uniform vec3 morning;
/** 0..1: in the dark one sees nothing but eyes. */
uniform float eyesShine;
/** How far what can be struck of a world's set has gone: its own motion says which. */
uniform vec4 struck;

float speckle(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }

float shadowTap(vec3 s, float turn, float i) {
  float r = sqrt((i + .5) / 7.) * 3.4 * shadowTexel, a = turn + i * 2.399963;
  return texture(shadowMap, vec3(s.xy + r * vec2(cos(a), sin(a)), s.z - .0012));
}
float keyShadow(vec3 p, vec3 n) {
  vec3 s = (shadowMatrix * vec4(p + n * .025, 1.)).xyz * .5 + .5;
  if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.;
  float turn = speckle(gl_FragCoord.xy) * 6.28318;
  return (shadowTap(s, turn, 0.) + shadowTap(s, turn, 1.) + shadowTap(s, turn, 2.) + shadowTap(s, turn, 3.) + shadowTap(s, turn, 4.) + shadowTap(s, turn, 5.) + shadowTap(s, turn, 6.)) / 7.;
}
/** What a sky over the sea gives to whatever faces that way: a low sun at the far end, peach above it, and blue. */
vec3 morningSky(vec3 r, float rough) {
  float up = clamp(r.y, -1., 1.), sun = clamp(dot(r, normalize(${v0(n.sky.at)})), 0., 1.);
  vec3 c = mix(${v0(n.sky.low)}, ${v0(n.sky.high)}, smoothstep(-.05, .75, up));
  c = mix(c, ${v0(n.sky.below)}, smoothstep(.0, -.35, up));
  return c + ${v0(n.sky.sun)} * mix(7., 1.2, rough) * pow(sun, mix(60., 4., rough));
}
vec3 mirrorOf(vec3 r, float rough) {
  vec3 c = textureLod(gloss, r, rough * 6.).rgb * (1. - lightGone);
  return morning.z > 0. ? mix(c, morningSky(r, rough) * .8, morning.z) : c;
}
/** It comes along the floor first, then climbs the walls, and into the corners last. */
float morningAt(vec3 p) { return morning.y <= 0. ? 0. : morning.y * smoothstep(-.30, .30, p.x - max(p.y, 0.) * .55 - max(-p.z, 0.) * .35 - morning.x); }
/** Gold runs before it. */
vec3 morningEdge(vec3 p) { if (morning.y <= 0.) return vec3(0.); float d = (p.x - max(p.y, 0.) * .55 - max(-p.z, 0.) * .35 - morning.x + .22) / .42; return ${v0(n.edge)} * morning.y * exp(-d * d); }
/** How far beside the middle of a shaft; far away behind the mirror. */
float besideShaft(vec4 shaft, vec3 p) { vec2 d = p.xz - shaft.xy; return abs(d.y * shaft.z + d.x * shaft.w) + step(0., d.x) * 99.; }
/** 0..1, as far around him as the rules say: WARDEN.shades. */
float darknessAt(vec3 p) {
  if (darks[0].z <= 0.) return 0.;
  const vec2 REACH = vec2(${e.shades.toFixed(1)}, ${(e.shades*1.2).toFixed(1)});
  float a = smoothstep(1.05, .93, length((p.xz - darks[0].xy) / REACH)) * darks[0].z, b = smoothstep(1.05, .93, length((p.xz - darks[1].xy) / REACH)) * darks[1].z;
  return max(a, b);
}
float inShaft(vec3 p, float soft) {
  if (shaftSize.y <= 0.) return 0.;
  return (1. - darknessAt(p)) * smoothstep(shaftSize.x + soft, shaftSize.x - soft, min(besideShaft(shafts[0], p), besideShaft(shafts[1], p))) * shaftSize.y;
}
/** Towards the mirror whose light is nearest. */
vec3 towardsMirror(vec3 p) { vec4 s = besideShaft(shafts[0], p) < besideShaft(shafts[1], p) ? shafts[0] : shafts[1]; return normalize(vec3(s.z, .42, -s.w)); }

/** The band's side is warm, the far end cold. */
float coldness(vec3 p) { return smoothstep(turnsCold.x, turnsCold.y, p.x); }
vec3 spotAt(vec3 p) { float d = length(p.xz - spot.xy) / max(spot.z, .01); return spotColour * spot.w * smoothstep(1.05, .72, d); }
vec3 keyAt(vec3 p) { return mix(keyColour * mix(keyNear, keyFar, coldness(p)) * (1. - lightGone) * (1. - .62 * darknessAt(p)), ${v0(n.key)}, morningAt(p)) + morningEdge(p) + spotAt(p); }
float windowsLit(float s, float soft) {
  float across = abs(fract((s - passing.y) / passing.w) - .5);
  float gap = abs(fract((s - passing.y) / (passing.w * CARRIAGE_OF) + .5) - .5) * CARRIAGE_OF;
  return mix(smoothstep(.33 + soft, .33 - soft, across), .72, passingSpan.z) * smoothstep(.1 - soft, .9 + soft * 2., gap) * smoothstep(passingSpan.x - .2, passingSpan.x + .5, s) * smoothstep(passingSpan.y + .2, passingSpan.y - .5, s);
}
/** What of their light arrives on whatever faces n: stripes near the line, a glow further in. */
vec3 passingAt(vec3 p, vec3 n) {
  if (passing.x <= 0.) return vec3(0.);
  float back = max(p.z + 1.6, .05), end = max(passing.z + .76 - p.x, .05);
  /* It is all gone where a trace would be left, and there nothing is worked out. */
  float a = 0., b = 0.;
  if (back * passingSpan.w < 2.6) a = windowsLit(p.x + back * .24, .05 + back * .2 * passingSpan.w) * (exp(-back * passingSpan.w) * 1.08 - .08) * (.2 + clamp(dot(n, vec3(-.1, .45, -.89)), 0., 1.));
  if (end * passingSpan.w < 2.6) b = windowsLit(p.z + passing.z + 2.215 - end * .24, .05 + end * .2 * passingSpan.w) * (exp(-end * passingSpan.w) * 1.08 - .08) * (.2 + clamp(dot(n, vec3(.89, .45, .1)), 0., 1.));
  return passingColour * passing.x * (a + b) * (1. - lightGone);
}
vec3 burnersAt(vec3 p, vec3 n) {
  if (aglow <= 0.) return vec3(0.);
  float all = 0.;
  for (int i = 0; i < 3; i++) {
    vec3 to = vec3(burners[i].x, 2.4, burners[i].y) - p;
    float far = dot(to, to);
    all += burners[i].w * clamp(.35 + .65 * dot(n, to) * inversesqrt(far), 0., 1.) / (1. + far / (burners[i].z * burners[i].z));
  }
  return burnerColour * all * (1. - lightGone);
}
vec3 washAt(vec3 p) { return mix(mix(washNear, washFar, coldness(p)) * (1. - lightGone), ${v0(n.wash)}, morningAt(p)); }

/** Mist over the far end, and how sharp the lens is here, in alpha. */
vec4 finished(vec3 c, vec3 p) {
  if (ink > .5) return vec4(0., 0., 0., 1.);
  if (reflectedLight > 0.) {
    vec2 q = p.xz * .33 + p.y * vec2(.23, -.28);
    float a = texture(caustics, q + vec2(.041, .02) * tide).b;
    float b = texture(caustics, q.yx * 1.23 - vec2(.023, .034) * tide).b;
    c += (c + .12) * vec3(.17, .8, .84) * a * b * reflectedLight;
  }
  if (distance(p, vec3(4.5, 0., 3.)) > beyond) return vec4(c, .96);
  float veil = smoothstep(mistReach.x, mistReach.y, p.x + .5 * sin(p.z * 1.3)) * smoothstep(mistReach.z, mistReach.w, p.y) * mistColour.a;
  c = mix(c, mistColour.rgb, veil);
  vec3 off = max(max(sharpFrom - p, p - sharpTo), 0.);
  return vec4(c, 1. - focus * clamp((length(off) - .1) / 5.5, 0., 1.));
}`,b0=`
/** lit: how much of the mirror's light is on it. */
struct Surface { vec3 albedo; float rough, metal, coat, glow, soft, ao, lit; };
float fresnel(float c) { float f = 1. - c; float f2 = f * f; return f2 * f2 * f; }

vec3 shade(Surface s, vec3 p, vec3 n, float shadow) {
  float made = s.rough;
  vec3 v = normalize(eye - p);
  n = normalize(n);
  float busy = min(length(fwidth(n)) * .7, .6);
  s.rough = min(1., s.rough + busy);
  float nv = clamp(dot(n, v), .02, 1.), nl = dot(n, keyDirection);
  vec3 r = reflect(-v, n);
  float skin = smoothstep(.55, .85, s.soft), fuzz = (1. - step(.55, s.soft)) * s.soft * 2.;
  vec3 open = mix(vec3(s.ao), vec3(1.), (1. - s.ao) * s.ao * s.albedo * 1.4);

  float wrap = mix(.08, .42, max(skin, fuzz * .8));
  float lambert = clamp((nl + wrap) / (1. + wrap), 0., 1.);
  float turnEdge = clamp(1. - abs(nl + .05) * 2.6, 0., 1.);
  vec3 key = keyAt(p) * mix(shadow, 1., .06), around = texture(wash, n).rgb * washAt(p);
  vec3 lit = key * (lambert * lambert * (3. - 2. * lambert)) * mix(vec3(1.), open, .55);
  lit += key * skin * turnEdge * vec3(.30, .09, .10);
  lit += around * open * .86;
  lit += burnersAt(p, n) * open;
  vec3 fromBehind = passingAt(p, n);
  lit += fromBehind * open;
  /* Whoever a shaft touches has an edge of gold, all of them at once, and keeps their colours: their own half of the light is nearly white. */
  float sunlit = shaftSize.y > 0. ? max(s.lit, .4 * inShaft(p, .1)) * shaftSize.y : 0., facing = 0.;
  if (sunlit > 0.) {
    facing = dot(n, towardsMirror(p));
    lit += mix(shaftColour, vec3(1., .94, .86) * shaftColour.r, .6) * sunlit * (.09 + .50 * clamp(facing, 0., 1.)) * open;
  }
  vec3 c = s.albedo * (1. - s.metal) * lit * .5;

  /* Wool and skin: dark at the feet, a cold edge from behind, so that a crowd is many people. */
  float matt = min(1., s.soft * 2.5) * (1. - s.coat);
  c *= mix(1., mix(.46, 1.04, smoothstep(.0, .78, p.y)), matt);
  c += vec3(.30, .52, 1.) * matt * pow(1. - nv, 2.6) * clamp(.25 + dot(n, vec3(.60, .52, -.60)), 0., 1.) * (.35 + .65 * s.ao) * .75;

  float skim = pow(1. - nv, 2.4);
  c += shaftColour * sunlit * pow(1. - nv, 1.5) * smoothstep(-.35, .55, facing) * (.24 + .34 * s.albedo) * s.ao;
  /* Whoever stands before lit windows has an edge of their light. */
  c += fromBehind * (.10 + .5 * s.albedo) * skim * clamp(.35 + dot(n, vec3(.1, .5, -.7)), 0., 1.) * s.ao;
  c += (s.albedo * .8 + .10) * fuzz * skim * (around * 1.5 + key * .16 * clamp(nl + .5, 0., 1.)) * s.ao;

  float seen = clamp(pow(nv + s.ao, 1. + 3. * (1. - s.rough)) - 1. + s.ao, 0., 1.);
  vec3 f0 = mix(vec3(.04), s.albedo, s.metal);
  vec3 f = f0 + (max(vec3(1. - s.rough), f0) - f0) * fresnel(nv);
  c += mirrorOf(normalize(mix(r, n, s.rough * s.rough)), s.rough) * f * mix(seen, s.ao, .3) * mix(1., .45, (1. - s.metal) * s.rough) * (1. - fuzz * .8);

  vec3 h = normalize(v + keyDirection);
  float nh = clamp(dot(n, h), 0., 1.), a = max(s.rough * s.rough, .02), a2 = a * a;
  float d = a2 / (3.14159 * pow(nh * nh * (a2 - 1.) + 1., 2.));
  c += key * f * min(d, 12.) * .05 * clamp(nl, 0., 1.) * (1. - fuzz);

  if (s.coat > 0.) {
    float coat = s.coat * (.045 + .955 * fresnel(nv) * .8);
    c = c * (1. - coat) + mirrorOf(r, .06 + busy) * coat * mix(seen, 1., .25) * mix(.55 + .45 * shadow, 1., .4);
  }
  /* Only what is made as eyes are is as smooth as this and lacquered all over: EYE_WHITE in art/kit/finish.py. */
  if (eyesShine > 0.) c += s.albedo * eyesShine * (1. - morningAt(p)) * step(.99, s.coat) * step(.2, made) * step(made, .27);
  return c + s.albedo * s.glow * 3.2;
}`,x0=`vec3 toLinear(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }`,S0=`
uniform highp sampler2D puppets;
uniform float reach;
in vec4 COLOUR, SURFACE, EXTRA;
vec4 header(int i) { return texelFetch(puppets, ivec2(i, gl_InstanceID), 0); }
vec3 place(out vec3 normalOut) {
  int at = 6 + int(EXTRA.w * 255. + .5) * 3;
  vec4 a = texelFetch(puppets, ivec2(at, gl_InstanceID), 0), b = texelFetch(puppets, ivec2(at + 1, gl_InstanceID), 0), c = texelFetch(puppets, ivec2(at + 2, gl_InstanceID), 0);
  vec3 p = position * reach;
  if (EXTRA.z > 0.) {
    float d = (EXTRA.z - header(0).w) / .075;
    p += normal * header(1).w * exp(-d * d);
  }
  vec4 q = vec4(p, 1.);
  normalOut = vec3(dot(cross(b.xyz, c.xyz), normal), dot(cross(c.xyz, a.xyz), normal), dot(cross(a.xyz, b.xyz), normal));
  normalOut *= dot(cross(a.xyz, b.xyz), c.xyz) < 0. ? -1. : 1.;
  return vec3(dot(a, q), dot(b, q), dot(c, q));
}`,C0=class{x=0;y=0;z=0;rx=0;ry=0;rz=0;sx=1;sy=1;sz=1;hidden=!1;loose=null;reset(e){this.x=this.y=this.z=this.rx=this.ry=this.rz=0,this.sx=this.sy=this.sz=1,this.hidden=e,this.loose=null}size(e){this.sx=this.sy=this.sz=e}stretch(e){this.sy=e,this.sx=this.sz=1/Math.sqrt(e)}},w0=new C0,T0=class{rig;joints;world;constructor(e){this.rig=e,this.joints=e.names.map(()=>new C0),this.world=new Float64Array(e.names.length*12),this.rest()}rest(){this.joints.forEach((e,t)=>e.reset(this.rig.hiddenAtRest[t]))}joint(e){let t=this.rig.index.get(e);return t===void 0?w0:this.joints[t]}worldOf(e){let t=this.rig.index.get(e);return t===void 0?null:this.world.subarray(t*12,t*12+12)}point(e,t,n,r){let i=this.rig.index.get(e),a=this.world,o=i*12,s=this.rig.pivots[i],c=t-s[0],l=n-s[1],u=r-s[2];return[a[o]*c+a[o+1]*l+a[o+2]*u+a[o+3],a[o+4]*c+a[o+5]*l+a[o+6]*u+a[o+7],a[o+8]*c+a[o+9]*l+a[o+10]*u+a[o+11]]}solve(){let{parents:e,pivots:t}=this.rig,n=this.world;for(let r=0;r<this.joints.length;r++){let i=this.joints[r],a=r*12,o=e[r],s=t[r];if(i.loose){n.set(i.loose,a);continue}let{rx:c,ry:l,rz:u}=i,d=c===0?1:Math.cos(c),f=c===0?0:Math.sin(c),p=l===0?1:Math.cos(l),m=l===0?0:Math.sin(l),h=u===0?1:Math.cos(u),g=u===0?0:Math.sin(u),_=+!i.hidden,v=i.sx*_,y=i.sy*_,b=i.sz*_,x=p*h*v,S=(-p*g*d+m*f)*y,C=(p*g*f+m*d)*b,w=g*v,T=h*d*y,E=-h*f*b,D=-m*h*v,O=(m*g*d+p*f)*y,k=(-m*g*f+p*d)*b,A=s[0]+i.x,j=s[1]+i.y,ee=s[2]+i.z;if(o<0){n[a]=x,n[a+1]=S,n[a+2]=C,n[a+3]=A,n[a+4]=w,n[a+5]=T,n[a+6]=E,n[a+7]=j,n[a+8]=D,n[a+9]=O,n[a+10]=k,n[a+11]=ee;continue}let M=t[o],te=o*12;A-=M[0],j-=M[1],ee-=M[2];for(let e=0;e<3;e++){let t=n[te+e*4],r=n[te+e*4+1],i=n[te+e*4+2],o=n[te+e*4+3],s=a+e*4;n[s]=t*x+r*w+i*D,n[s+1]=t*S+r*T+i*O,n[s+2]=t*C+r*E+i*k,n[s+3]=t*A+r*j+i*ee+o}}}write(e,t){let n=this.world;for(let r=0;r<this.joints.length;r++){let i=this.rig.pivots[r],a=r*12;for(let r=0;r<12;r+=4){let o=n[a+r],s=n[a+r+1],c=n[a+r+2];e[t+a+r]=o,e[t+a+r+1]=s,e[t+a+r+2]=c,e[t+a+r+3]=n[a+r+3]-o*i[0]-s*i[1]-c*i[2]}}}},E0=7,ev=`
${S0}
out vec3 worldAt, worldNormal, restAt;
flat out float strength;
void main() {
  worldAt = place(worldNormal);
  strength = COLOUR.a;
  restAt = position * reach;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,tv=`
precision highp float;
${y0}
uniform float time;
in vec3 worldAt, worldNormal, restAt;
flat in float strength;
out vec4 result;
void main() {
  if (ink > .5) discard;
  vec3 v = normalize(eye - worldAt), n = normalize(worldNormal);
  bool inside = dot(n, v) < 0.;
  if (inside) n = -n;
  float nv = clamp(dot(n, v), 0., 1.), rim = pow(1. - nv, 2.6);
  vec3 q = restAt * 3.2;
  float swirl = sin(q.x * 1.7 + time * .5 + 1.6 * sin(q.y * 1.3 - time * .37)) + sin(q.z * 2.1 - time * .43 + 1.4 * sin(q.x * 1.9 + time * .29));
  float thick = 1.25 - restAt.y * .55 + swirl * .16;
  vec3 colour = .5 + .5 * cos(6.28318 * thick * (.45 + .55 * nv) * vec3(1.55, 1.9, 2.35) + vec3(0., .5, 1.1));
  colour = mix(vec3(dot(colour, vec3(.33))), colour, 1.35);
  float seen = strength + (.95 - strength) * rim;
  vec3 light = mirrorOf(reflect(-v, n), .04) * (.06 + .84 * rim) * .9;
  light += colour * (texture(wash, n).rgb * washAt(worldAt) * .9 + keyAt(worldAt) * .16) * seen;
  if (inside) light *= .45;
  float cover = inside ? 0. : strength * .4 + .3 * rim;
  result = vec4(finished(light, worldAt).rgb, cover);
}`,nv=()=>new X(1,1,1),rv=`
${S0}
uniform float mirrored, inFront;
out vec3 worldAt, worldNormal, restAt, restNormal;
centroid out vec4 colour4, surface4;
out vec2 cloth2;
out float open;
flat out vec4 dyeA, dyeB, mood;
flat out ivec2 stuff;
flat out float lit;
void main() {
  vec3 p = place(worldNormal);
  worldAt = p; restAt = position * reach; restNormal = normal;
  colour4 = COLOUR; surface4 = SURFACE; cloth2 = uv * 16.; open = EXTRA.x;
  int style = int(EXTRA.y * 255. + .5), dye = style % 8, print = (style / 8) % 8;
  vec4 h0 = header(0), h1 = header(1), h2 = header(2), h3 = header(3), h4 = header(4);
  if (print == 1 && h4.w > .995) print = 3;
  lit = fract(h4.w);
  stuff = ivec2(print, style / 64);
  dyeA = vec4(dye == 0 ? vec3(1.) : dye == 1 ? h0.xyz : dye == 2 ? h2.xyz : dye == 3 ? h3.xyz : h4.xyz, h2.w);
  dyeB = vec4(h1.xyz, h3.w);
  mood = header(5);
  if (mirrored > .5) p.y = -p.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  gl_Position.z = mix(gl_Position.z, gl_Position.z * .05 - gl_Position.w * .95, inFront);
}`,iv=`
precision highp float;
precision highp int;
${y0}
${b0}
${x0}

uniform sampler2D weave;
/** wide: how much x, or u, changes from one pixel to the next: taken before any branch, or the chip has to follow them all. */
float band(float x, float width, float wide) { float w = wide + 1e-4; float d = abs(fract(x) - .5); return smoothstep(width * .5 + w, width * .5 - w, d); }
float dots(vec2 u, float r, vec2 wide) { vec2 q = fract(u) - .5; float w = wide.x + wide.y; return smoothstep(r + w, r - w, length(q)); }
vec3 printed(vec3 base, vec2 u, vec3 second, int print) {
  vec2 wide = fwidth(u);
  if (print == 0) return base;
  if (print == 1) return mix(base, second, band(u.x, .42, wide.x));
  if (print == 2) { float a = band(u.x, .5, wide.x), b = band(u.y, .5, wide.y); return mix(mix(base, base * .35 + vec3(.02, .03, .09), .5 * (a + b)), vec3(.9, .82, .6), max(band(u.x + .5, .07, wide.x), band(u.y + .5, .07, wide.y)) * .7); }
  if (print == 3) return mix(base, second, max(dots(u, .27, wide), dots(u + .5, .27, wide)));
  if (print == 4) return mix(base, vec3(.16, .25, .45), max(band(u.x, .2, wide.x), band(u.x + .3, .07, wide.x)));
  if (print == 5) {
    vec2 q = fract(u * .8 + vec2(0., .5 * mod(floor(u.x * .8), 2.))) - .5;
    float a = atan(q.y, q.x), w = wide.x + .02, r = length(q);
    return mix(base, second, smoothstep(w, -w, r - .2 - .08 * cos(a * 5.)) * (1. - .6 * smoothstep(.1, .06, r)));
  }
  return mix(base, second, band(u.y * .25, .34, wide.y * .25));
}
/** Wool and flannel take light in their relief; the finer the picture gets, the smoother the cloth. */
vec3 woven(vec3 n, vec3 p, vec3 rest, vec3 restNormal, int relief, inout vec3 albedo, inout float ao) {
  if (relief == 0) return n;
  vec3 a = abs(restNormal);
  vec2 at = a.y > max(a.x, a.z) * 1.3 ? rest.xz : a.x > a.z ? rest.zy : rest.xy;
  vec3 tile = texture(weave, at * (relief == 1 ? 3.6 : 4.5)).rgb;
  float height = relief == 1 ? tile.r : relief == 2 ? tile.g : tile.b;
  float deep = relief == 1 ? .012 : .0035;
  vec3 dx = dFdx(p), dy = dFdy(p);
  vec3 r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1);
  vec3 slope = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2) * deep;
  albedo *= relief == 1 ? .62 + .5 * height : .86 + .2 * height;
  ao *= relief == 1 ? .6 + .4 * height : 1.;
  return normalize(max(abs(det), 1e-9) * n - slope);
}
in vec3 worldAt, worldNormal, restAt, restNormal;
centroid in vec4 colour4, surface4;
in vec2 cloth2;
in float open;
flat in vec4 dyeA, dyeB, mood;
flat in ivec2 stuff;
flat in float lit;
out vec4 result;
vec3 dressed() {
  vec3 c = printed(toLinear(colour4.rgb) * dyeA.rgb, cloth2, dyeB.rgb, stuff.x);
  float light = max(c.r, max(c.g, c.b));
  return mix(c, mood.rgb * (.12 + light), mood.a * (1. - surface4.y * .7));
}`,av=`
${iv}
void main() {
  Surface s;
  s.albedo = dressed();
  s.rough = surface4.x; s.metal = surface4.y; s.glow = surface4.z + dyeB.w; s.soft = surface4.w; s.coat = colour4.a; s.ao = open; s.lit = lit;
  vec3 n = normalize(worldNormal + vec3(0., 1e-5, 0.));
  float shadow = keyShadow(worldAt, n);
  n = woven(n, worldAt, restAt, restNormal, stuff.y, s.albedo, s.ao);
  vec3 c = shade(s, worldAt, n, shadow);
  c = mix(c, vec3(1.5, 1.25, 1.) * (.35 + s.albedo), dyeA.w * .55);
  result = finished(c, worldAt);
}`,ov=`
${iv}
void main() {
  if (worldAt.y < 0.) discard;
  vec3 n = normalize(worldNormal), v = normalize(vec3(eye.x, -eye.y, eye.z) - worldAt);
  vec3 albedo = dressed();
  vec3 c = albedo * (keyAt(worldAt) * clamp(dot(n, keyDirection), 0., 1.) + texture(wash, n).rgb * washAt(worldAt) * open) * .5 * (1. - surface4.y);
  c += mirrorOf(reflect(-v, n), max(surface4.x, .3)) * mix(vec3(.05), albedo, surface4.y) * open + albedo * (surface4.z + dyeB.w) * 3.;
  result = vec4(c, clamp(worldAt.y * .25, 0., .5) + .5);
}`,sv=`
${S0}
void main() { vec3 n; gl_Position = projectionMatrix * viewMatrix * vec4(place(n), 1.); }`,cv={POSITION:`position`,NORMAL:`normal`,COLOR_0:`COLOUR`,_SURFACE:`SURFACE`,_EXTRA:`EXTRA`,TEXCOORD_0:`uv`},lv=e=>Object.entries(e.attributes).map(([e,t])=>[cv[e],new gs(t.array,t.width,t.normalized)]),uv=.8,dv={close:0,field:1,busy:2,crowded:3},fv=class{rig;facts;castsShadow=!0;picture;shadow;mirror;lumps;tall;shape;count=0;capacity=0;data=new Float32Array;width;puppets={value:null};levels;soap=null;constructor(e,t){var n;let r={...e,levels:e.levels.reduce((e,t)=>{let n=e.at(-1);return[...e,n&&t.length>n.length*uv?n:t]},[])};this.facts=r.extras,this.rig=(n=r.extras.bones,{names:n.map(e=>e.name),parents:n.map(e=>e.parent),pivots:n.map(e=>e.pivot),hiddenAtRest:n.map(e=>e.hidden),index:new Map(n.map((e,t)=>[e.name,t]))});let i=r.extras.reach;this.width=6+this.rig.names.length*3,this.lumps=function(e,t,n){let r=e.attributes.POSITION,i=e.attributes._EXTRA,a=t.names.map(()=>[9,9,9]),o=t.names.map(()=>[-9,-9,-9]);for(let e=0;e<r.array.length/r.width;e++){let t=i.array[e*i.width+3];for(let i=0;i<3;i++){let s=r.array[e*r.width+i]/32767*n;a[t][i]=Math.min(a[t][i],s),o[t][i]=Math.max(o[t][i],s)}}return t.names.map((e,n)=>{let r=[0,1,2].map(e=>Math.max(0,o[n][e]-a[n][e])/2),i=[...r].sort((e,t)=>e-t),s=[0,1,2].map(e=>(o[n][e]+a[n][e])/2-t.pivots[n][e]);return{centre:i[2]>0?s:[0,0,0],half:r,radius:Math.max(.02,(i[0]*2+i[1])/3)}})}(r,this.rig,i),this.tall=Math.max(...this.lumps.map(({centre:e,half:t},n)=>this.rig.hiddenAtRest[n]||!t[1]?0:this.rig.pivots[n][1]+e[1]+t[1])),this.shape=function(e,t){let n=e.attributes.POSITION,r=e.attributes._EXTRA,i=n.array.length/n.width,a=new Float32Array(i*3),o=new Uint8Array(i);for(let e=0;e<i;e++){o[e]=r.array[e*r.width+3];for(let r=0;r<3;r++)a[e*3+r]=n.array[e*n.width+r]/32767*t}return{points:a,bones:o,triangles:e.levels[dv.crowded]}}(r,i),this.grow(16);let a=lv(r),o=e=>{let t=new bf;for(let[e,n]of a)t.setAttribute(e,n);return t.setIndex(new gs(e,1)),t.instanceCount=0,t},{solid:s,soap:c}=function(e){let t=e.attributes._EXTRA,n=e=>(t.array[e*t.width+1]>>3)%8===E0,r=(e,t)=>{let r=[];for(let i=0;i<e.length;i+=3)n(e[i])===t&&r.push(e[i],e[i+1],e[i+2]);return e instanceof Uint32Array?new Uint32Array(r):new Uint16Array(r)},i=e.levels.map(e=>r(e,!0));return i[0].length?{solid:e.levels.map(e=>r(e,!1)),soap:i}:{solid:e.levels,soap:null}}(r);this.levels=s.map(o);let l={puppets:this.puppets,reach:{value:i},inFront:{value:+!!r.extras.inFront}},u={...t,...l,mirrored:{value:0}},d=(e,t)=>{let n=new ll(e,new od({glslVersion:cr,...t}));return n.frustumCulled=!1,n.visible=!1,n},f=this.levels[this.levels.length-1];if(this.picture=d(this.levels[1],{uniforms:u,vertexShader:rv,fragmentShader:av}),c){let e=c.map(o),t=new ll(e[1],(e=>new od({glslVersion:cr,uniforms:e,vertexShader:ev,fragmentShader:tv,side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}))(u));t.frustumCulled=!1,t.renderOrder=3,this.picture.add(t),this.soap={mesh:t,levels:e}}this.shadow=d(f,{uniforms:l,vertexShader:sv,fragmentShader:`void main() {}`,side:2,colorWrite:!1}),this.mirror=d(f,{uniforms:{...u,mirrored:{value:1}},vertexShader:rv,fragmentShader:ov,side:1})}grow(e){let t=new Float32Array(this.width*4*e);t.set(this.data),this.data=t,this.capacity=e,this.puppets.value?.dispose(),this.puppets.value=new dl(t,this.width,e,at,B)}show(e){this.picture.geometry=this.levels[dv[e]],this.soap&&(this.soap.mesh.geometry=this.soap.levels[dv[e]])}costAt(e){let t=this.facts.unshadowed===!0?0:this.castsShadow?2:1;return(this.levels[dv[e]].index.count+t*this.levels.at(-1).index.count)/3}clear(){this.count=0}add(e,t){this.count>=this.capacity&&this.grow(this.capacity*2);let n=this.data,r=this.count++*this.width*4,i=(e,t,i)=>{let a=r+e*4;n[a]=t.r,n[a+1]=t.g,n[a+2]=t.b,n[a+3]=i};i(0,t.cloth,t.lumpAt),i(1,t.stripe,t.lump),i(2,t.skin,t.flash),i(3,t.trim,t.glow),i(4,t.cap,+!!t.spotted+Math.min(.99,t.lit)),i(5,t.tint,t.tinted),e.write(n,r+24)}upload(){for(let e of[...this.levels,...this.soap?.levels??[]])e.instanceCount=this.count;let e=this.facts.unshadowed===!0;this.picture.visible=this.count>0,this.mirror.visible=this.count>0&&!e,this.shadow.visible=this.mirror.visible&&this.castsShadow,this.count>0&&(this.puppets.value.needsUpdate=!0)}dispose(){for(let e of[...this.levels,...this.soap?.levels??[]])e.dispose();(this.soap?.mesh.material)?.dispose();for(let e of[this.picture,this.shadow,this.mirror])e.material.dispose();this.puppets.value?.dispose()}},pv=1.28,mv=.42,hv=class{crowd;pose;dress={cloth:nv(),stripe:nv(),skin:nv(),trim:nv(),cap:nv(),spotted:!1,flash:0,lumpAt:0,lump:0,glow:0,tint:nv(),tinted:0,lit:0};rnd;eyes;clock;lifted=0;rising=0;weariness={left:0,right:0,lift:0,worry:0};on=null;x=0;y=0;z=0;constructor(e,t){this.crowd=e,this.pose=new T0(e.rig),this.rnd=ce(t),this.clock=this.rnd()*20,this.eyes=new le(this.rnd)}j(e){return this.pose.joint(e)}has(e){return this.pose.rig.index.has(e)}stand(e){this.pose.rest();let t=this.j(`root`);return t.x=this.x,t.y=this.y,t.z=this.z,t.ry=e,t}face(e,t=e,n=0,r=0,i=``,a=this.eyes){let{lid:o,side:s,up:c}=a,{left:l,right:u,lift:d,worry:f}=this.weariness;e+=l,t+=u,n+=d,r+=f;for(let[a,l]of[[`L`+i,e],[`R`+i,t]]){this.j(`lid`+a).rz=-Math.max(l,o)*1.25;let e=this.j(`pupil`+a);e.ry=s,e.rz=c;let t=this.j(`brow`+a);t.y=n,t.rx=r*(a[0]===`R`?1:-1)}}jolt(e){this.rising=Math.max(this.rising,e)}airborne(e){return this.rising-=e*9,this.lifted=Math.max(0,this.lifted+this.rising*e),this.lifted===0&&(this.rising=0),this.lifted}submit(){this.crowd.add(this.pose,this.dress)}},gv=e=>e===`tall`?0:Math.PI/2,_v={half:.4,high:.6},vv=.035,yv=1.75,bv={half:.27,high:.24},xv=1.05,Sv=.56,Cv=.85,wv={from:[.62,.5],until:.35,above:.95},Tv={seconds:.85,up:3.6,aside:1.5,falls:9},Ev=class extends hv{fit=null;down=0;thrown=-1;stirred=0;heave=new z(3.2,.2);ear=new z(3.6,.16);slips=new z(2.6,.35);settles=new z(4,.24,1);get gone(){return this.thrown>Tv.seconds||this.thrown<0&&this.down<=0}follow(e,t,n,r,i,a){this.clock+=e;let o=i>0?a-i:0;if(o>this.stirred&&(this.heave.kick(4),this.ear.kick(o===1?5:2)),this.stirred=o,this.thrown<0){let t=this.down<1&&r>=1;this.down=r>0?r:Math.max(0,this.down-e*5),t&&this.settles.kick(-3)}else this.thrown+=e;!this.fit&&this.down>0&&(this.fit=function(e,t){let{crowd:n,pose:r}=e,{points:i,bones:a}=n.shape,{index:o,hiddenAtRest:s,pivots:c}=r.rig,l=r.world,u=[...o].filter(([e])=>e.startsWith(`eye`)&&!r.joint(e).hidden).map(([,e])=>{let{half:t,centre:r}=n.lumps[e],i=e*12+4;return l[i]*r[0]+l[i+1]*r[1]+l[i+2]*r[2]+l[i+3]-Math.hypot(l[i],l[i+1],l[i+2])*t[1]*.9}),d=P(Math.min(...u)-e.y,bv.high,xv),f=Math.cos(t),p=Math.sin(t),m=[1/0,1/0],h=[-1/0,-1/0];for(let t=0;t<a.length;t++){let n=a[t],r=n*12,o=c[n];if(s[n])continue;let[u,g,_]=[0,1,2].map(e=>i[t*3+e]-o[e]),v=e=>l[r+e]*u+l[r+e+1]*g+l[r+e+2]*_+l[r+e+3];if(v(4)-e.y>d)continue;let y=v(0)-e.x,b=v(8)-e.z;for(let[e,t]of[y*f-b*p,y*p+b*f].entries())m[e]=Math.min(m[e],t),h[e]=Math.max(h[e],t)}return m[0]>h[0]?{high:d,half:[bv.half,bv.half],middle:[0,0]}:{high:d,half:[0,1].map(e=>Math.max(bv.half,(h[e]-m[e])/2+vv)).map(e=>e>Cv?e:Math.min(e,Sv)),middle:[0,1].map(e=>(m[e]+h[e])/2)}}(t,n)),this.fit&&this.lie(e,t,n,this.fit)}throwOff(){this.thrown<0&&(this.thrown=0)}lie(e,t,n,{high:r,half:i,middle:a}){let o=Math.cos(n),s=Math.sin(n),c=Math.sin(this.clock*1.5),l=Math.max(0,this.thrown),u=this.stand(n),d=I(this.down/wv.until),f=1-L(this.down,wv.until,1),p=P(this.settles.step(1,e),.8,1.15),m=this.heave.step(0,e);u.x=t.x+a[0]*o+a[1]*s,u.z=t.z-a[0]*s+a[1]*o,u.y=t.y+f*F(wv.from[1],wv.above,d),u.x+=(1-d)*wv.from[0],u.size(F(.2,1,d));let h=1+f*.12+m*.02,g=this.j(`blanket`);g.sx=i[0]/_v.half*h*(1+c*.012),g.sz=i[1]/_v.half*h*(1+c*.012),g.sy=r/_v.high*F(p*(1+c*.02),.42,f)*(1-this.slips.step(this.stirred>=2?.2:0,e)),g.rx=m*.05+Math.sin(this.clock*9)*.05*f,this.thrown>=0&&(u.y+=Tv.up*l-Tv.falls*l*l/2+.25,u.x-=Tv.aside*l*.4,u.z-=Tv.aside*l,u.rx=-l*5,g.sy*=.55,u.size(1-L(l,Tv.seconds*.6,Tv.seconds)));let _=this.ear.step(+(this.stirred>=1),e),v=this.stirred>=1?R(this.clock*.9%1,0,.06,.1,.2)*.5:0;for(let[e,t,n]of[[`L`,-1,_],[`R`,1,0]]){let a=this.j(`ear`+e);a.hidden=n<.1,a.rz=F(1.7,-.05,P(n,0,1.2))+v*n,a.ry=-t*.45;let o=oe(P(.55+n*.45))*yv;a.sx=o*_v.half/i[0],a.sy=o*_v.high/r,a.sz=o*_v.half/i[1]}this.pose.solve()}},ey=[``,`1`,`2`],ty={wide:-1.42,tall:-2.86},ny={first:.7,every:3.6,aside:2.7,back:3.3},ry=5.2,iy={out:.55,over:1.3},ay=class{held=0;since=9;isLeanedOn=!1;music=0;weight=new z(1.9,.24);get goesOn(){return 1-this.held}beat(e){return this.isLeanedOn?this.music:this.music=e}mind(e,t){this.since+=t,e!==this.isLeanedOn&&(this.isLeanedOn=e,this.since=0,e&&this.weight.kick(2.2)),this.held=e?Math.min(1,this.held+t*5):Math.max(0,this.held-t*3),this.weight.step(+!!e,t)}behave(e,t,n){let{held:r,since:i}=this,a=this.isLeanedOn?0:R(i,0,iy.out,iy.out+.1,iy.over);if(a>0&&(t.sy*=1+R(i,0,.12,.16,.34)*.1-a*.1,t.rz+=a*-.05,e.face(a*.8,a*.8,.01,.3)),r<.01)return;t.ry=F(t.ry,ty[n],r);let o=i%ry,s=R(o,4.7,4.9,4.98,5.180000000000001),c=Math.sin(i*31)*.005*R(o,3.4,4.2,4.6,4.8);t.rx=F(t.rx,(n===`wide`?.085:.05)*this.weight.at+c,r),t.rz=F(t.rz,(n===`wide`?.02:.09)*this.weight.at,r),t.sy*=1+(.035-s*.06)*r;let l=(i-ny.first)%ny.every,u=i<ny.first||l>ny.aside&&l<ny.back;if(e.eyes.look(n===`wide`?u?.62:-.12:u?-.55:0,u?.16:.2,.1),e.eyes.lid=u?0:e.eyes.lid,r>.4)for(let t of ey)e.face(s*.3,s*.3,.026+L(i,0,.3)*.01,.42,t)}},oy=.05,sy=.42,cy=.1,ly=1.16,uy=(e,t)=>L(e,0,oy)*(1-L(sy-t,0,sy));function dy(e,t,n,r){let i=uy(n,r),a=i*t*.5;e.x+=Math.cos(e.ry)*a,e.z-=Math.sin(e.ry)*a,e.y+=i*.05+R(n,oy,.12,.14,.26)*.12,e.rx*=1-i,e.rz=F(e.rz,Math.PI/2,i),e.sx*=F(1,cy,i),e.sy*=F(1,ly,i),e.sz*=F(1,ly,i)}var fy=7.5,py=class{bone;name;at;v;w;q;size;centre;radius;matrix=new Float64Array(12);wait;bounces=0;sunk=0;age=0;upright=null;constructor(e,t,n,r,i,a=0){this.bone=e.rig.index.get(n),this.name=n;let{centre:o,radius:s}=t.lumps[this.bone];this.centre=o;let c=e.world.subarray(this.bone*12,this.bone*12+12),l=e=>Math.hypot(c[e],c[e+4],c[e+8])||1;this.size=[l(0),l(1),l(2)],this.radius=s*this.size[1],this.q=function(e,t){let n=(n,r)=>e[n*4+r]/t[r],r=n(0,0)+n(1,1)+n(2,2);if(r>0){let e=Math.sqrt(r+1)*2;return my([(n(2,1)-n(1,2))/e,(n(0,2)-n(2,0))/e,(n(1,0)-n(0,1))/e,e/4])}if(n(0,0)>n(1,1)&&n(0,0)>n(2,2)){let e=Math.sqrt(1+n(0,0)-n(1,1)-n(2,2))*2;return my([e/4,(n(0,1)+n(1,0))/e,(n(0,2)+n(2,0))/e,(n(2,1)-n(1,2))/e])}if(n(1,1)>n(2,2)){let e=Math.sqrt(1+n(1,1)-n(0,0)-n(2,2))*2;return my([(n(0,1)+n(1,0))/e,e/4,(n(1,2)+n(2,1))/e,(n(0,2)-n(2,0))/e])}let i=Math.sqrt(1+n(2,2)-n(0,0)-n(1,1))*2;return my([(n(0,2)+n(2,0))/i,(n(1,2)+n(2,1))/i,i/4,(n(1,0)-n(0,1))/i])}(c,this.size),this.at=[c[0]*o[0]+c[1]*o[1]+c[2]*o[2]+c[3],c[4]*o[0]+c[5]*o[1]+c[6]*o[2]+c[7],c[8]*o[0]+c[9]*o[1]+c[10]*o[2]+c[11]],this.v=[...r],this.w=[...i],this.wait=a,this.write(),e.joints[this.bone].loose=this.matrix}step(e){if(this.wait>0)return this.wait-=e,!1;let{at:t,v:n,w:r}=this;n[1]-=fy*e;for(let r=0;r<3;r++)t[r]+=n[r]*e;let i=!1,a=this.radius-this.sunk;if(t[1]<a){t[1]=a,n[1]<-.7?(i=!0,this.bounces++,n[1]*=-.46,r[0]=F(r[0],n[2]/this.radius,.6),r[2]=F(r[2],-n[0]/this.radius,.6)):n[1]=0;let o=Math.exp(-e*5);n[0]*=o,n[2]*=o,r[0]*=o,r[1]*=o,r[2]*=o}return this.q=function(e,t,n){let[r,i,a,o]=e,s=t[0]*n/2,c=t[1]*n/2,l=t[2]*n/2;return my([r+s*o+c*a-l*i,i+c*o+l*r-s*a,a+l*o+s*i-c*r,o-s*r-c*i-l*a])}(this.q,r,e),this.upright!==null&&(this.q=function(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1;return my(e.map((e,i)=>F(e,t[i]*r,n)))}(this.q,[0,Math.sin(this.upright/2),0,Math.cos(this.upright/2)],1-Math.exp(-e*9))),this.write(),i}write(){let[e,t,n,r]=this.q,i=this.matrix,[a,o,s]=this.size;i[0]=(1-2*(t*t+n*n))*a,i[1]=2*(e*t-n*r)*o,i[2]=2*(e*n+t*r)*s,i[4]=2*(e*t+n*r)*a,i[5]=(1-2*(e*e+n*n))*o,i[6]=2*(t*n-e*r)*s,i[8]=2*(e*n-t*r)*a,i[9]=2*(t*n+e*r)*o,i[10]=(1-2*(e*e+t*t))*s;for(let e=0;e<3;e++)i[e*4+3]=this.at[e]-i[e*4]*this.centre[0]-i[e*4+1]*this.centre[1]-i[e*4+2]*this.centre[2]}};function my(e){let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]}var hy=(e,t)=>I(L(e,t,t+1.1))*.9,gy=44,_y=56,vy=255,yy=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],by=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],xy=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Sy=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Cy=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},wy=new WeakMap;function Ty(e){let{crowd:t,pose:n}=e;wy.has(t)||wy.set(t,new Ey(t,-.9).top(.5,/^$/));let r=wy.get(t);return r?n.point(t.rig.names[r.bone],...r.at):[e.x,e.y+1,e.z]}var Ey=class{part=new Uint8Array(2464).fill(vy);near=new Float32Array(2464).fill(-1/0);towards;right;up;left=1/0;low=1/0;cell=0;wide=0;crowd;high=0;constructor(e,t,n=.62){this.crowd=e,this.towards=[-Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)],this.right=Cy(by([0,1,0],this.towards)),this.up=by(this.towards,this.right),this.look()}look(){let{points:e,bones:t,triangles:n}=this.crowd.shape,{hiddenAtRest:r}=this.crowd.rig,i=t.length,a=new Float32Array(i),o=new Float32Array(i),s=new Float32Array(i),c=-1/0,l=-1/0;for(let n=0;n<i;n++){let i=[e[n*3],e[n*3+1],e[n*3+2]];a[n]=yy(i,this.right),o[n]=yy(i,this.up),s[n]=yy(i,this.towards),r[t[n]]||(this.left=Math.min(this.left,a[n]),c=Math.max(c,a[n]),this.low=Math.min(this.low,o[n]),l=Math.max(l,o[n]))}this.cell=Math.max((c-this.left)/43,(l-this.low)/55),this.wide=(c-this.left)/this.cell,this.high=(l-this.low)/this.cell;for(let e=0;e<n.length;e+=3){let[i,c,l]=[n[e],n[e+1],n[e+2]];r[t[i]]||this.fill(t[i],[i,c,l].map(e=>[(a[e]-this.left)/this.cell,(o[e]-this.low)/this.cell,s[e]]))}}fill(e,[t,n,r]){let i=(n[0]-t[0])*(r[1]-t[1])-(r[0]-t[0])*(n[1]-t[1]);if(Math.abs(i)<1e-9)return;let a=Math.max(0,Math.ceil(Math.min(t[0],n[0],r[0]))),o=Math.min(43,Math.floor(Math.max(t[0],n[0],r[0]))),s=Math.max(0,Math.ceil(Math.min(t[1],n[1],r[1]))),c=Math.min(55,Math.floor(Math.max(t[1],n[1],r[1])));for(let l=s;l<=c;l++)for(let s=a;s<=o;s++){let a=((s-t[0])*(r[1]-t[1])-(r[0]-t[0])*(l-t[1]))/i,o=((n[0]-t[0])*(l-t[1])-(s-t[0])*(n[1]-t[1]))/i;if(a<0||o<0||a+o>1)continue;let c=t[2]+a*(n[2]-t[2])+o*(r[2]-t[2]);c>this.near[l*gy+s]&&(this.near[l*gy+s]=c,this.part[l*gy+s]=e)}}get size(){return Math.sqrt(this.part.reduce((e,t)=>e+(t===vy?0:1),0))*this.cell}place(e,t){return Sy(Sy(Sy([0,0,0],this.right,this.left+e*this.cell),this.up,this.low+t*this.cell),this.towards,this.near[t*gy+e])}boneAt(e,t){return e<0||t<0||e>=gy||t>=_y?vy:this.part[t*gy+e]}find(e,t,n,r){let i=Math.max(1,Math.round(n/this.cell)),a=this.crowd.rig.names.map(e=>t.test(e)),o=null,s=1/0;for(let t=1;t<this.high;t++)for(let c=1;c<this.wide;c++){let l=this.boneAt(c,t);if(l===vy||a[l])continue;let u=0;for(let e=-i;e<=i;e+=i/2||1)for(let r=-i;r<=i;r+=i/2||1){let i=Math.round(c+r),o=Math.round(t+e),s=this.boneAt(i,o);u+=s===l?Math.min(1,Math.max(0,Math.abs(this.near[o*gy+i]-this.near[t*gy+c])/n-.6)):s!==vy&&a[s]&&this.near[o*gy+i]>this.near[t*gy+c]?1.6:1}let d=this.place(c,t),f=r.reduce((e,t)=>e+Math.max(0,1-Math.hypot(...xy(d,t))/(n*2.3)),0),p=u/25*1.5+Math.hypot((c/this.wide-e[0])*.9,t/this.high-e[1])*1.6+f*2;p<s&&(s=p,o=d)}return o}lie(e,t,n,r){let[i,a]=this.cellOf(e),o=this.boneAt(i,a),s=this.awayFrom(i,a,o),c=Cy(xy(this.right,Sy([0,0,0],s,yy(this.right,s)))),l=by(c,s),u=Cy(Sy(Sy([0,0,0],c,Math.cos(t)),l,-Math.sin(t))),d=t=>this.boneAt(...this.cellOf(Sy(e,u,t*r)))!==o,f=t=>{let[i,a]=this.cellOf(Sy(e,u,t*r));if(d(t))return .7;let o=xy(this.place(i,a),Sy(e,u,t*n));return Math.min(1.1,Math.max(-.35,Math.atan2(-yy(o,s),Math.max(.02,yy(o,u)*t))))};return{bone:o,at:e,x:u,y:s,z:by(u,s),bendA:f(1),bendB:f(-1),overA:d(1),overB:d(-1)}}cellOf(e){return[Math.round((yy(e,this.right)-this.left)/this.cell),Math.round((yy(e,this.up)-this.low)/this.cell)]}awayFrom(e,t,n){let r=(r,i)=>xy(this.boneAt(e+r,t+i)===n?this.place(e+r,t+i):this.place(e,t),this.boneAt(e-r,t-i)===n?this.place(e-r,t-i):this.place(e,t)),i=by(r(2,0),r(0,2));return Math.hypot(...i)<1e-6?this.towards:Cy(i)}top(e,t){for(let n of[0,1,-1,2,-2,3,-3,5,-5,8,-8]){let r=Math.round(e*this.wide)+n;for(let e=55;e>=0;e--){let n=this.boneAt(r,e);if(n!==vy){if(t.test(this.crowd.rig.names[n]))break;return{bone:n,at:this.place(r,e),x:Cy([this.right[0],0,this.right[2]]),y:[0,1,0],z:by(Cy([this.right[0],0,this.right[2]]),[0,1,0]),bendA:0,bendB:0,overA:!1,overB:!1}}}}return null}},e2=/^(eye|pupil|lid|bag|brow|leg|foot|mouth|jaw|glint|gleam)/,t2=[{stage:1,tilt:.5,spot:[.6,.7]},{stage:2,tilt:-.3,spot:[.35,.35]}],n2={tilt:-1.05,over:.02,wait:.16},r2=[{stage:2,tilt:-.2,spot:[.78,.5]},{stage:3,tilt:.5,spot:[.45,.2]}],i2=.2,a2=.058,o2=.15,s2=.11,c2=.82,l2=.1,u2=new WeakMap;function d2(e,t,n){let r=u2.get(e);if(r)return r;let i=new Ey(e,t),a=[],o=[],s=n.bare?RegExp(`${e2.source}|${n.bare.source}`):e2,c=P(i.size/c2,.62,1.15),l=(e,t,n,r)=>{let l=i.find(n,s,s2*c,o);l&&(o.push(l),a.push({kind:e,stage:t,size:c,wait:0,over:0,lie:i.lie(l,r,a2*c,o2*c)}))};t2.forEach(({stage:e,spot:t,tilt:r},i)=>l(`strip`,e,n.plasters?.[i]??t,r));let u=a[0];u&&a.push({...u,stage:3,wait:n2.wait,over:n2.over,lie:i.lie(u.lie.at,n2.tilt,a2*c,o2*c)}),r2.forEach(({stage:e,spot:t,tilt:r},i)=>l(`bite`,e,n.bites?.[i]??t,r));let d=i.top(n.flag??i2,s);return d&&a.push({kind:`flag`,stage:3,size:1,wait:.42,over:0,lie:d}),u2.set(e,a),a}var f2={strip:[`strip`,`stripA`,`stripB`],bite:[`bite`,`biteA`,`biteB`],flag:[`flag`,`flag1`]},p2=class extends hv{age=0;plan;matrix=new Float64Array(12);constructor(e,t,n){super(e,t),this.plan=n}follow(e,t){this.age+=e,this.clock+=e;let{kind:n,lie:r,wait:i,size:a,over:o}=this.plan,s=this.age-i;this.pose.rest();for(let[e,t]of Object.entries(f2))if(e!==n||s<0)for(let e of t)this.j(e).hidden=!0;s>=0&&this.settle(n,r,s);let c=1-P(s/l2);this.stickTo(t,r,a*(n===`flag`?oe(s/.3):1+c*1.1),o*a+(n===`flag`?0:c*.3)),this.pose.solve()}settle(e,{bendA:t,bendB:n,overA:r,overB:i},a){if(e===`flag`){let e=Math.sin(a*6.5)*R(a%3.4,0,.3,1.5,2)+Math.sin(a*1.9)*.15;this.j(`flag`).rz=e*.34,this.j(`flag1`).ry=-e*.5+Math.sin(a*9)*.1,this.j(`flag1`).rz=-e*.2;return}e===`bite`&&(this.j(`biteA`).hidden=r,this.j(`biteB`).hidden=i);let o=P((a-l2*.6)/.12);this.j(e+`A`).rz=-t*o,this.j(e+`B`).rz=n*o}stickTo(e,{bone:t,at:n,x:r,y:i,z:a},o,s){let c=e.pose.world,l=t*12,u=e.pose.rig.pivots[t],d=this.matrix,f=[0,1,2].map(e=>n[e]+i[e]*s-u[e]);for(let e=0;e<12;e+=4){let[t,n,s]=[c[l+e],c[l+e+1],c[l+e+2]];d[e]=(t*r[0]+n*r[1]+s*r[2])*o,d[e+1]=(t*i[0]+n*i[1]+s*i[2])*o,d[e+2]=(t*a[0]+n*a[1]+s*a[2])*o,d[e+3]=t*f[0]+n*f[1]+s*f[2]+c[l+e+3]}this.pose.joints[0].loose=d}get spot(){return[this.matrix[3],this.matrix[7],this.matrix[11]/$]}},m2=class{stage=0;patches=[];stagger=new z(1.15,.12);wincing=9;untilStagger=1.5;side;patient;yaw;spots;constructor(e,t,n){this.patient=e,this.yaw=t,this.spots=n,this.side=e.rnd()<.5?-1:1}step(e,t,n,r){this.wincing+=e,t!==this.stage&&(t<this.stage?this.patches.length=0:r&&(this.wincing=0,this.stagger.kick(this.side*1.1)),n&&this.patchUp(n,t,r),this.stage=n?t:0),this.untilStagger-=e*(t>1?t-1:0),this.untilStagger<0&&(this.untilStagger=3.4+this.patient.rnd()*3,this.stagger.kick((this.patient.rnd()<.5?-1:1)*(.35+.25*t))),this.stagger.step(0,e)}patchUp(e,t,n){let r=this.patches.reduce((e,{plan:t})=>Math.max(e,t.stage),0);for(let i of d2(this.patient.crowd,this.yaw,this.spots)){if(i.stage<=r||i.stage>t)continue;let a=new p2(e,this.patient.rnd(),i);n||(a.age=9),this.patches.push(a)}}weary(){let{stage:e}=this,t=R(this.wincing,0,.04,.2,.34),n=R(this.wincing,.3,.42,.7,1.1),r=[0,0,.02,.04][e],i=[0,.04,.14,.34][e],[a,o]=this.side>0?[r+i,r]:[r,r+i];return{left:a+t-n*.5,right:o+t-n*.5,lift:e*.017+n*.025-t*.02,worry:e*.15+n*.15}}slump(e,t){let{stage:n}=this;if(!n)return;let r=[0,.015,.045,.1][n];e.rx+=this.side*[0,.02,.055,.1][n]+this.stagger.at+Math.sin(t*1.7)*.012*n,e.rz-=[0,.01,.04,.09][n]-Math.sin(t*1.2+1)*.008*n,e.sy*=1-r+Math.sin(t*(1.4+n))*.006*n,e.sx*=1+r*.5,e.sz*=1+r*.5}follow(e){for(let t of this.patches)t.follow(e,this.patient)}submit(){for(let e of this.patches)e.submit()}puff(e,t){e.later(l2,()=>{for(let n of this.patches)n.plan.stage===t&&n.plan.kind===`strip`&&e.later(n.plan.wait,()=>e.puff(n.spot,3,.16,[1.1,1,.9],[0,.5,.2]))})}},h2=e=>({...e,plays:!0}),g2=1.32,_2={rest:-2.34,play:-2.02},v2=.2,y2=[1,1,1],b2=.82,x2={lean:.2,tint:[.4,.42,.6],tinted:.45},S2=1.5,C2={down:.35,up:.95,done:1.35,wave:.05};function w2({turn:{rest:e,tall:t}}){return(e+(t?.rest??e-1.15)+Math.PI/2)/2}var T2=class extends hv{acting;memory;turning=new z(2.6,.62);shake=new z(5.5,.16);squash=new z(4.2,.2,1);scale=1;standInFor=null;leaving=null;playerOf=()=>void 0;understudy=null;running=!1;after=9;strain=0;landed=!1;bowing=-1;flatFor=1/0;pieces=[];wounds;manners=new ay;seen=!1;bed=null;wasTucked=!1;covering=0;bedding=()=>null;dressings=()=>null;constructor(e,t,n){super(e,n),this.acting=t,this.memory=t.memory(),this.turning.at=t.turn.rest,this.wounds=t.wounds===`own`?null:new m2(this,w2(t),t.wounds??{})}mouth(){let[e,t,n,r]=this.acting.mouth,i=this.pose.point(this.has(e)?e:`root`,t,n,r);return[i[0],i[1],i[2]/$]}get gone(){return this.leaving!==null&&this.leaving.since>(this.leaving.how===`broken`?2.4:this.farewell?.seconds??1.3)}get farewell(){return this.leaving?.how===`spent`?this.acting.farewell:void 0}play(e){this.after=0,this.acting.on?.play?.(this,this.memory,e)}launch(e,t){this.acting.on?.launched?.(this,this.memory,e,t)}swallow(e){this.acting.on?.swallowed?.(this,this.memory,e)}bite(e){this.strain=1,this.shake.kick(2),this.squash.kick(-1.4),this.acting.on?.bitten?.(this,this.memory,e)}wound(e,t){this.shake.kick(2.6),this.squash.kick(-2.4),this.wounds?.puff(t,e),this.acting.on?.wounded?.(this,this.memory,e,t)}poke(){this.squash.kick(-3.2),this.shake.kick(1.5),this.eyes.look((this.rnd()-.5)*.6,.3,.7),this.acting.on?.poked?.(this,this.memory)}bow(){this.bowing=0}flatten(){this.flatFor=0}leave(e){if(this.leaving={how:e,since:0},e!==`broken`)return;let t=()=>this.rnd()-.5;this.pose.rig.parents.forEach((e,n)=>{e<0||this.pose.rig.parents[e]>=0&&this.rnd()<.5||this.pose.joints[n].hidden||this.pieces.push(new py(this.pose,this.crowd,this.pose.rig.names[n],[t()*3,1.6+this.rnd()*1.6,t()*3],[t()*12,t()*8,t()*12]))})}update(e,t,n,r,i){this.manners.mind((n?.leanedOnBy??null)!==null,e);let a=e*this.manners.goesOn;this.clock+=a,this.after+=e,this.eyes.step(e),this.shake.step(0,e),this.squash.step(1,e),this.strain=Math.max(0,this.strain-e*1.1),n&&(this.x=n.x,this.z=n.z*$+(this.acting.flat?0:.06)),this.leaving?this.exit(e,i):this.stay(e,a,t,n,this.manners.beat(r),i),this.pose.solve();let o=this.understudy;this.running=!!(o&&n&&t&&o.acting.standIn?.(o,o.memory,this,t.time,i)===`running`),this.wounds?.follow(e),this.makeBed(e,n?.tucked??0)}submit(){if(!this.leaving&&this.understudy){let{crowd:e,pose:t,dress:n}=this.understudy;if(e.add(t,n),this.running)return}super.submit(),this.wounds?.submit(),this.bed?.submit()}makeBed(e,t){let n=t>0?1:this.covering,r=n>0&&!this.bed?this.bedding():null;r&&(this.bed=new Ev(r,this.rnd())),this.wasTucked&&t===0&&this.bed?.throwOff(),this.wasTucked=t>0,this.covering=0,this.bed?.follow(e,this,this.j(`root`).ry,n,t,c.taps),this.bed?.gone&&(this.bed=null)}stay(e,t,n,r,i,a){let o=n?.time??0,s=r?.act??`idle`,l=r?Math.max(0,o-r.since):this.clock,u=r&&Number.isFinite(r.until)?P(l/Math.max(.05,r.until-r.since)):0,d=r!==null&&o<r.silencedUntil,f=s===`enter`&&!this.acting.flat?P(l/v2):1;f>=1&&!this.landed&&(this.landed=!0,s===`enter`&&this.squash.kick(-6));let p=r&&n?.terrain[r.lane]===`water`?function(e,t,n){let r=0;for(let i of f0)r+=i.height*Math.sin(e*i.x+t*i.z+n*i.speed);return r}(this.x,r.z*$,o)+(r.kind===`pedalo`?0:.12):0;this.y=p+(1-f*f)*1.4+this.airborne(e);let m=s===`windup`||s===`attack`||s===`recover`,{rest:h,play:g,tall:_=this.acting.flat?{rest:this.acting.turn.rest-1.15,play:this.acting.turn.rest-1.15}:_2}=this.acting.turn,v=r?Math.min(3,Math.floor((1-r.hp/r.maxHp)*4)):0;this.wounds?.step(e,v,this.dressings(),this.seen),this.weariness=this.wounds?.weary()??this.weariness,this.seen=r!==null;let y=this.turning.step(n?.floor?.isStill?gv(a):a===`tall`?m?_.play:_.rest:m?g:h,e),b=this.stand(y);b.rx=this.shake.at*.5,this.dress.lump=0,this.dress.tint.setRGB(...this.standInFor??y2),this.dress.tinted=this.standInFor?b2:0,this.acting.perform(this,this.memory,{game:n,defender:r,dt:t,clock:this.clock,beat:i,act:s,since:l,done:u,draw:s===`windup`?I(u*1.15):0,after:this.after,strain:this.strain,hushed:d,view:a,playerOf:this.playerOf,hurt:v,grown:r?.grown??!1,full:s===`digesting`||(r?.swallowed??null)!==null}),this.acting.flat||this.wounds?.slump(b,this.clock),this.manners.behave(this,b,a),this.on?.does===`asleep`&&this.sleep(b,this.on);let x=r!==null&&o<r.asleepUntil;x&&this.sleep(b,{yaw:b.ry,lean:x2.lean}),r&&r.tucked>0?this.lieStill(b,c.taps-r.tucked):this.covering>0&&(this.eyes.look(0,.3,.1),this.face(-.5,-.5,.03,.4));let S=P(this.squash.at,.7,1.3),C=this.size*(r?.grown?1.2:1),w=1/Math.sqrt(S);b.sx*=C*w,b.sy*=C*S,b.sz*=C*w,x&&(this.dress.tint.setRGB(...x2.tint),this.dress.tinted=x2.tinted),d&&(this.dress.tint.setRGB(.34,.36,.46),this.dress.tinted=.7,this.face(.75)),this.takeBow(e,r),this.lieFlat(e,b)}lieFlat(e,t){this.flatFor>=S2||(this.flatFor+=e,this.flatFor>=S2?(this.squash.kick(8),this.shake.kick(3)):(this.face(-.25),dy(t,this.crowd.tall*this.size,this.flatFor,S2-this.flatFor)))}lieStill(e,t){let n=Math.sin(this.clock*1.5);e.rx=t>0?Math.sin(this.clock*5)*.02:0,e.rz=-.03,e.sy*=1+n*.018,t>=2?(this.eyes.look(0,.25,.1),this.face(-.15,.85,.03,-.1)):this.face(1,1,t*.025,.15)}sleep(e,{yaw:t,lean:n=0}){let r=this.clock*.32%1,i=I(r/.86)*(1-I((r-.86)/.06)),a=Math.sin(this.clock*1.5);e.ry=t,e.rx=n*(.55+.6*i),e.rz=-.05-.1*i,e.sy*=1+a*.022,this.face(r>.88&&r<.95?.35:1,1,-.01,.15)}takeBow(e,t){if(this.bowing<0)return;this.bowing+=e;let n=this.bowing-(t?.col??0)*C2.wave,r=this.j(`root`),i=R(n,0,C2.down,C2.up,C2.done);r.rz-=i*.5,r.sy*=1-i*.12,n>C2.done&&(this.bowing=-1)}exit(e,t){let{how:n}=this.leaving,r=this.leaving.since+=e;if(n===`broken`){for(let t of this.pieces)t.sunk=hy(r,1.1),t.step(e);this.j(`root`).size(1);return}let i=this.stand(this.turning.at);if(n===`flattened`)i.sy=.1,i.sx=i.sz=1.25,i.y=-L(r,.7,1.2)*.15;else if(n===`stolen`)i.y=r*r*5,i.rx=Math.sin(r*9)*.2,this.face(-.5);else if(n===`hooked`)i.x-=L(r,.12,.6)*9,i.rz=L(r,0,.15)*.5,this.face(-.6);else if(this.farewell){let n=1.1*this.scale*(this.acting.size??1)*(1-L(r,this.farewell.seconds-.16,this.farewell.seconds));this.farewell.perform(this,this.memory,{dt:e,since:r,view:t}),i.sx*=n,i.sy*=n,i.sz*=n}else i.size(Math.max(0,1.12-oe(r*3.4)*1.12))}get size(){let e=g2*this.scale*(this.acting.size??1);return this.acting.flat?e:e*(e=>e<=pv?1:(pv+(e-pv)*mv)/e)(this.crowd.tall*e)}get tallness(){return g2*this.scale*(this.acting.size??1)}get height(){return this.crowd.facts.height*this.tallness}get footprint(){return this.leaving?0:this.acting.footprint*this.scale*g2*.9}},E2=1/45,e4=[.5,.44,.46],t4=class{flying=[];particles;constructor(e){this.particles=e}add(e){this.flying.push({...e,age:0,due:0})}clear(){this.flying=[]}step(e){let t=[];for(let n of this.flying){n.age+=e;let r=Math.exp(-n.drag*e);for(n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.gravity*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.due-=e;n.due<=0;n.due+=E2)this.trail(n);(n.age>=n.life||n.y<0)&&t.push(n)}if(t.length!==0){this.flying=this.flying.filter(e=>!t.includes(e));for(let e of t)e.ends?.(e.x,e.y,e.z)}}trail({x:e,y:t,z:n,size:r,colour:i,smokes:a,age:o,life:s}){let c=1-o/s,l={vx:0,vy:0,vz:0,angle:e*9,spin:0,age:0,drag:0};this.particles.add({...l,shape:`glow`,colour:i,x:e,y:t,z:n,from:r*(.5+c),to:r*.2,life:.22,gravity:0,light:1,strength:.9}),a&&this.particles.add({...l,shape:`puff`,colour:e4,x:e,y:t,z:n,from:r*.3,to:r*.9,life:.6,gravity:-.3,light:0,strength:.4*c})}},n4=640,r4={puff:0,spark:1,glow:2,halo:3,drop:4,paper:5,shard:6,dome:7},i4=`
in vec4 place, look, tone;
out vec2 at; out vec3 worldAt; flat out vec4 colour; flat out vec2 kind;
void main() {
  at = position.xy; colour = tone; kind = look.yz; worldAt = place.xyz;
  float c = cos(place.w), s = sin(place.w);
  vec2 p = mat2(c, s, -s, c) * (position.xy * (look.y > 4.5 ? vec2(1., .6 + .4 * sin(place.w * 3.)) : vec2(1.)));
  vec4 q = viewMatrix * vec4(place.xyz, 1.);
  if (look.y > 6.5) { p = position.xy; q.z += look.x; }
  q.xy += p * look.x;
  gl_Position = projectionMatrix * q;
}`,a4=`
precision highp float;
${y0}
in vec2 at; in vec3 worldAt; flat in vec4 colour; flat in vec2 kind;
out vec4 result;
void main() {
  if (ink > .5) discard;
  float r = length(at), a = 0.;
  vec3 c = colour.rgb;
  int shape = int(kind.x + .5);
  if (shape == 0) {
    float lumps = .07 * sin(atan(at.y, at.x) * 5. + worldAt.x * 9.) + .04 * sin(atan(at.y, at.x) * 9. + worldAt.z * 7.);
    a = smoothstep(.95, .3, r + lumps) * .9;
    vec3 n = normalize(vec3(at, sqrt(max(0., 1.1 - r * r))));
    c *= (keyAt(worldAt) * (.35 + .65 * clamp(dot(n, normalize(vec3(-.4, .75, .5))), 0., 1.)) + washAt(worldAt) * .5) * .42;
  }
  else if (shape == 1) { vec2 q = abs(at); a = clamp(.055 / (q.x * q.y * 9. + .03) - .35, 0., 1.4) * smoothstep(1., .5, r); }
  else if (shape == 2) a = pow(clamp(1. - r, 0., 1.), 2.2);
  else if (shape == 3) a = smoothstep(.16, 0., abs(r - .82)) + .12 * smoothstep(.85, .2, r);
  else if (shape == 4) { a = smoothstep(.95, .75, length(at * vec2(1.5, 1.))); c *= .7 + .9 * smoothstep(.5, 0., length(at - vec2(-.2, .3))); }
  else if (shape == 7) a = smoothstep(1., .94, r) * pow(r, 10.) * smoothstep(-.04, .12, at.y);
  else if (shape == 5) { a = step(max(abs(at.x) * 1.4, abs(at.y)), .8); c *= .5 + .6 * abs(sin(kind.y * 30. + at.x)); }
  else { a = step(abs(at.x) * 1.7 + abs(at.y), .9); c *= .5 + .8 * step(0., at.x); }
  a *= colour.a;
  result = vec4(c * a, a * (1. - kind.y));
}`,o4=class{mesh;geometry=new bf;place=new fl(new Float32Array(n4*4),4);look=new fl(new Float32Array(n4*4),4);tone=new fl(new Float32Array(n4*4),4);alive=[];constructor(e){this.geometry.setAttribute(`position`,new ys([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),this.geometry.setIndex([0,1,2,0,2,3]),this.geometry.setAttribute(`place`,this.place),this.geometry.setAttribute(`look`,this.look),this.geometry.setAttribute(`tone`,this.tone),this.mesh=new ll(this.geometry,new od({glslVersion:cr,uniforms:e,vertexShader:i4,fragmentShader:a4,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}add(e){this.alive.length<n4&&this.alive.push(e)}clear(){this.alive.length=0}step(e){for(let t=this.alive.length-1;t>=0;t--){let n=this.alive[t];if(n.age+=e,n.age>=n.life){this.alive[t]=this.alive[this.alive.length-1],this.alive.pop();continue}let r=Math.exp(-n.drag*e);n.vy-=n.gravity*e,n.vx*=r,n.vy*=r,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<.02&&n.gravity>0&&(n.y=.02,n.vy*=-.3,n.vx*=.6,n.vz*=.6),n.angle+=n.spin*e}}upload(){this.alive.forEach((e,t)=>{let n=e.age/e.life,r=1-(1-n)**3;this.place.setXYZW(t,e.x,e.y,e.z,e.angle),this.look.setXYZW(t,e.from+(e.to-e.from)*r,r4[e.shape],e.light,0),this.tone.setXYZW(t,e.colour[0],e.colour[1],e.colour[2],e.strength*Math.min(1,n*14)*(1-n*n))}),this.geometry.instanceCount=this.alive.length,this.mesh.visible=this.alive.length>0;for(let e of[this.place,this.look,this.tone])e.needsUpdate=!0}},s4=[{from:30,remarks:1,rest:2.5},{from:20,remarks:2,rest:.5},{from:0,remarks:7,rest:0}],c4=96,l4=.72,u4=17,d4=1.05,f4=.055,p4=.75,m4=1.4,h4=1.7,g4=class{group=new eo;pool;waiting=[];painted=new Map;run;count=0;crowd=0;sinceRemark=1/0;constructor(e){let t=new Cu(1,1);this.pool=Array.from({length:8},()=>{let n=new ll(t,new od({glslVersion:cr,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},strength:{value:1},ink:e.ink},blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,vertexShader:`out vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`precision highp float; in vec2 at; uniform sampler2D map; uniform float strength, ink; out vec4 result; void main() { if (ink > .5) discard; vec4 c = texture(map, at); result = vec4(c.rgb * c.rgb * 1.15, c.a) * strength; }`}));return n.visible=!1,n.renderOrder=5,this.group.add(n),{mesh:n,said:null,age:0,seconds:0,tilt:0,wide:1}}),this.run=this.pool.pop()}say(e){let{remarks:t,rest:n}=s4.find(({from:e})=>this.crowd>=e);if(e.isRemark&&(this.sinceRemark<n||this.pool.filter(e=>e.said?.isRemark).length>=t))return;if(!e.isRemark&&t===1)for(let e of this.pool)e.said?.isRemark&&(e.said=null);if(e.clears>0)for(let t of this.pool)t.said&&!t.said.clears&&v4(t.said,e)&&(t.said=null);else if(this.isHushed(e)){this.waiting.push({said:e,since:0});return}let r=this.pool.find(t=>e.voice!==void 0&&t.said?.voice===e.voice)??this.pool.find(e=>!e.said)??this.pool.reduce((e,t)=>(t.said.clears?-1:t.age)>(e.said.clears?-1:e.age)?t:e);this.put(r,e)}tally(e,t){let n=this.run.said!==null;n&&e<this.count||(this.count=e,this.put(this.run,{text:`${e}`,at:n?this.run.said.at:t,size:.55+Math.min(10,e)*.055,seconds:h4,clears:0}),this.run.tilt=e%2?.07:-.07)}strike(e,t){this.put(this.run,{...t,text:e,clears:0}),this.run.tilt=e.length%2?.05:-.05}isHushed(e){return this.pool.some(t=>t.said&&t.said.clears>0&&t.age<t.seconds*p4&&v4(e,t.said))}put(e,t){let{map:n,wide:r}=this.paint(t.text);e.said=t,e.age=0,e.wide=r,e.seconds=Math.max(t.seconds,d4+t.text.length*f4),e.tilt=Math.sin(t.at[0]*7.7+t.at[2]*3.1)*.1,e.mesh.material.uniforms.map.value=n}step(e,t){for(let t=this.waiting.length-1;t>=0;t--){let n=this.waiting[t];n.since+=e,this.isHushed(n.said)&&n.since<m4||(this.waiting.splice(t,1),n.since<m4&&this.say(n.said))}this.sinceRemark=this.pool.some(e=>e.said?.isRemark)?0:this.sinceRemark+e;for(let n of[...this.pool,this.run])n.said&&(n.age+=e)>=n.seconds&&(n.said=null),n.mesh.visible=n.said!==null,n.said&&this.hang(n,n.said,t)}hang({mesh:e,age:t,seconds:n,tilt:r,wide:i},a,{camera:o,tile:s,left:c,right:l,low:u,high:d}){let f=Math.max(a.size,u4/s)/l4*156/c4,p=f*i;e.position.set(a.at[0],a.at[1]+t*.3,a.at[2]);let{x:m,y:h}=_4.copy(e.position).project(o),g=-_4.copy(e.position).applyMatrix4(o.matrixWorldInverse).z,_=o.projectionMatrix.elements[0]/g,v=o.projectionMatrix.elements[5]/g,y=Math.min(1,(l-c)*.96/(p*_)),b=p*y*_/2,x=f*y*v/2,[S,C]=a.isOverhead?[(c+l)/2,d]:[m,h],w=P(S,c+b,Math.max(c+b,l-b)),T=P(C,u+x,Math.max(u+x,d-x));e.quaternion.copy(o.quaternion),e.translateX((w-m)/_),e.translateY((T-h)/v),e.rotateZ(r*y);let E=y*oe(Math.min(1,t*7));e.scale.set(p*E,f*E,1),e.material.uniforms.strength.value=Math.min(1,(n-t)*5)}clear(){this.waiting.length=0;for(let e of[...this.pool,this.run])e.said=null,e.mesh.visible=!1}paint(e){let t=this.painted.get(e);if(t)return t;let n=document.createElement(`canvas`),r=n.getContext(`2d`),i=`${c4}px Ultra, Bitter, serif`;r.font=i,n.width=Math.ceil(r.measureText(e).width)+60,n.height=156,r.font=i,r.textAlign=`center`,r.textBaseline=`middle`,r.lineJoin=`round`,r.lineWidth=c4*.24,r.strokeStyle=`#2a1430`,r.strokeText(e,n.width/2,n.height/2),r.fillStyle=`#fff0cf`,r.fillText(e,n.width/2,n.height/2);let a=new bl(n);a.premultiplyAlpha=!0;let o={map:a,wide:n.width/n.height};return this.painted.set(e,o),o}},_4=new J,v4=(e,t)=>Math.hypot(e.at[0]-t.at[0],e.at[2]-t.at[2])<t.clears,y4=[1.5,.95,.45],b4=[.5,.8,1.4],x4=[2.2,1.45,.35],S4=[1,.93,.8],C4=.72,w4=1.5,T4=[[.9,.12,.1],[.12,.45,.8],[1,.65,.12],[.15,.6,.4],[.7,.25,.8],[1,.9,.75]],E4=class{particles;words;bits;shake=0;glare=0;hush=0;calm=!1;tongueTied=!1;sinceGlare=9;hushed=0;hushDepth=1;frozen=0;turnsTake=0;rings=[];scorches=[];comets;waiting=[];constructor(e,t){this.particles=new o4(e),this.comets=new t4(this.particles),this.words=new g4(e),this.bits=t}puff(e,t=5,n=.3,r=S4,i=[0,.5,0]){this.many(t,e,n*.35,e=>({shape:`puff`,colour:r,v:[i[0]+e()*.9,i[1]+e()*.4,i[2]+e()*.9],from:n*.35,to:n*(1+e()*.5),life:.7+e()*.5,gravity:-.25,drag:2.2,spin:e()*2,light:0,strength:.75}))}sparks(e,t=6,n=y4,r=2){this.many(t,e,.06,e=>({shape:`spark`,colour:n,v:[e()*r*2,r*.6+e()*r,e()*r*2],from:.13,to:.02,life:.38+e()*.3,gravity:3.5,drag:1.5,spin:e()*12,light:.9,strength:1}))}flash(e,t=.5,n=y4,r=.22){this.many(1,e,0,()=>({shape:`glow`,colour:n,v:[0,0,0],from:t,to:t*1.3,life:r,gravity:0,drag:0,spin:0,light:1,strength:.9}))}ring(e,t,n=y4,r=.5){this.rings.push({at:e,radius:t,colour:n,life:r,age:0})}trail(e,t,n=.12){this.many(1,e,.05,e=>({shape:`glow`,colour:t,v:[e()*.2,e()*.2,e()*.2],from:n,to:n*.2,life:.32,gravity:0,drag:1,spin:0,light:1,strength:.55}))}glitter(e,t=8,n=x4){this.many(t,e,.16,e=>({shape:`spark`,colour:n,v:[e()*1.4,.9+e()*1.2,e()*1.4],from:.15,to:.03,life:.5+e()*.4,gravity:1.2,drag:2,spin:e()*6,light:1,strength:1}))}splash(e,t=12,n=1){this.many(t,e,.14*n,e=>({shape:`drop`,colour:[.55,.85,1],v:[e()*2.4*n,2.2*n+e()*1.4,e()*2.4*n],from:.075*n,to:.03,life:.55+e()*.3,gravity:7,drag:.4,spin:0,light:.25,strength:.9})),this.ring(e,.55*n,[.6,.9,1.1],.6)}drip(e,t){this.many(1,e,0,()=>({shape:`drop`,colour:[.9,1.1,1.2],v:[0,0,0],from:.05,to:.05,life:Math.sqrt((e[1]-t)*2/7),gravity:7,drag:0,spin:0,light:.3,strength:1}))}shards(e,t,n=9,r=2.4){this.many(n,e,.2,e=>({shape:`shard`,colour:t,v:[e()*r*1.6,r+e()*r*.6,e()*r*1.6],from:.1+e()*.05,to:.05,life:.8+e()*.3,gravity:7.5,drag:.3,spin:e()*24,light:0,strength:1}))}confetti(e,t=40){let n=0;this.many(t,e,.3,e=>({shape:`paper`,colour:T4[n++%T4.length],v:[e()*5,3.4+e()*3,e()*5],from:.07,to:.06,life:2.6+e(),gravity:2.2,drag:1.9,spin:e()*14,light:0,strength:1}))}feathers(e,t,n=1){this.bits.throw(`feather`,e,t,[.2*n,1.1*n,.2*n],1.6*n)}zed(e){this.bits.throw(`zed`,e,1,[.1,.5,0],.2)}say(e,t,n=.24,r=.9){this.tongueTied||this.words.say({text:e,at:[t[0],t[1],t[2]*$],size:n*C4,seconds:r,clears:0,isRemark:!0})}tell(e,t,n=.24,r=.9){this.tongueTied||this.whisper(e,t,n,r)}whisper(e,t,n=.24,r=.9){this.words.say({text:e,at:[t[0],t[1],t[2]*$],size:n*C4,seconds:r,clears:0})}take(e,t,n,r,i,a=!1){this.words.say({text:t,at:[n[0],n[1],n[2]*$],size:r*C4,seconds:i,clears:0,voice:e,isRemark:a})}holdTongues(e){this.tongueTied=e,e&&this.words.clear()}takeNext(e,t,n,r,i,a){let o=Math.max(e,this.turnsTake);this.turnsTake=o+a,this.later(o,()=>this.take(t,n,r,i,a))}silence(){this.tongueTied=!0,this.words.clear(),this.waiting=[]}shout(e,t,n,r,i=1.1){this.words.say({text:e,at:[t[0],t[1],t[2]*$],size:n*C4,seconds:i,clears:Math.max(1.6,r)})}strike(e,t,n,r,i){this.words.strike(e,{at:[t[0],t[1],t[2]*$],size:n,seconds:r,isOverhead:i})}tally(e,t){this.words.tally(e,[t[0],t[1],t[2]*$])}later(e,t){this.waiting.push({in:e,what:t})}dazzle(e){this.sinceGlare<w4||(this.sinceGlare=0,this.glare=Math.max(this.glare,e*(this.calm?.15:.8)))}stillness(e,t=1){this.hushed=Math.max(this.hushed,e),this.hushDepth=t}wave(e,t,n=y4,r=.6,i=.8){this.many(1,e,0,()=>({shape:`dome`,colour:n,v:[0,0,0],from:t*.12,to:t,life:r,gravity:0,drag:0,spin:0,light:1,strength:i}))}fireball(e,t){this.many(3,e,t*.1,()=>({shape:`glow`,colour:[3.4,1.2,.25],v:[0,.4,0],from:t*1.1,to:t*2.1,life:.45,gravity:0,drag:0,spin:0,light:1,strength:.9})),this.many(18,e,t*.22,e=>({shape:`puff`,colour:[.62,.46,.42],v:[e()*t*5,.7+e()*1.4+t,e()*t*5],from:t*.3,to:t*(.75+e()*.3),life:1.3+e()*.7,gravity:-.5,drag:2.3,spin:e()*1.5,light:0,strength:.85})),this.many(14,e,t*.16,e=>({shape:`puff`,colour:[7,1.7+e()*1.6,.16],v:[e()*t*6,.8+e()*2+t,e()*t*6],from:t*.28,to:t*.55,life:.5+e()*.36,gravity:-.5,drag:3,spin:e()*3,light:.1,strength:1}))}embers(e,t,n){for(let r=0;r<t;r++){let i=(r+Math.random()*.7)/t*Math.PI*2,a=n*(.55+Math.random()*.6);this.comets.add({x:e[0],y:e[1],z:e[2]*$,vx:Math.cos(i)*a,vy:n*(.7+Math.random()*.7),vz:Math.sin(i)*a,gravity:9,drag:.5,life:1.6,colour:[3.4,1.3,.3],size:.17,smokes:!0})}}rocket(e,t,n,r=1,i=.45){let[a,o,s]=[0,1,2].map(n=>(t[n]-e[n])*(n===2?$:1)/i);this.comets.add({x:e[0],y:e[1],z:e[2]*$,vx:a,vy:o,vz:s,gravity:0,drag:0,life:i,colour:[2.4,1.7,.8],size:.16,smokes:!1,ends:()=>this.burst(t,n,r)})}burst(e,t,n=1){this.flash(e,.9*n,t,.22);for(let[r,i,a,o,s]of[[30,5.2,t,`glow`,.3],[22,5,t,`spark`,.5],[16,2.6,x4,`spark`,.42]])this.many(r,e,.02,e=>{let t=e()*2,r=e()*Math.PI*2,c=Math.sqrt(1-t*t),l=i*n*(.92+e()*.16);return{shape:o,colour:a,v:[Math.cos(r)*c*l,t*l,Math.sin(r)*c*l],from:s*n,to:.06,life:1.2+e()*.5,gravity:1.2,drag:2.6,spin:0,light:1,strength:1}})}gust(e,t,n=S4,r=14){this.many(r,e,.1,e=>({shape:`puff`,colour:n,v:[t*2.4*(.75+e()*.5),.15+e()*.5,e()*1.3],from:.12,to:.5+e()*.2,life:.62+e()*.3,gravity:-.15,drag:2.3,spin:e()*5,light:.1,strength:.55}))}crumble(e,t,n=[1,1.06,1.2]){this.many(1,e,.05,e=>({shape:`puff`,colour:n,v:[e()*.3,-.6,e()*.3],from:t,to:t*.7,life:.75,gravity:3.2,drag:.2,spin:e()*4,light:0,strength:.95}))}freeze(e){this.frozen=Math.max(this.frozen,e)}pass(e){let t=Math.min(this.frozen,e);return this.frozen-=t,e-t}scorch(e,t,n=6){this.scorches.push({at:e,radius:t,life:n,age:0})}tremble(e){this.shake=Math.max(this.shake,e)}many(e,t,n,r){let i=()=>Math.random()-.5;for(let a=0;a<e;a++){let{v:e,...a}=r(i),o=this.calm&&(a.shape===`glow`||a.shape===`dome`)?a.strength*.3:a.strength;this.particles.add({...a,strength:o,x:t[0]+i()*n*2,y:t[1]+i()*n*2,z:t[2]*$+i()*n*2,vx:e[0],vy:e[1],vz:e[2],angle:i()*6,age:0})}}step(e,t){this.comets.step(e),this.sinceGlare+=e,this.glare*=Math.exp(-e*6),this.hushed=Math.max(0,this.hushed-e),this.turnsTake=Math.max(0,this.turnsTake-e),this.hush+=((this.hushed>0?this.hushDepth:0)-this.hush)*Math.min(1,e*(this.hushed>0?14:2.5));for(let t=this.scorches.length-1;t>=0;t--)(this.scorches[t].age+=e)>this.scorches[t].life&&this.scorches.splice(t,1);this.particles.step(e),this.words.step(e,t),this.bits.step(e,Math.atan2(t.camera.matrixWorld.elements[8],t.camera.matrixWorld.elements[10])),this.shake*=Math.exp(-e*7);let n=this.waiting.filter(t=>(t.in-=e)<=0);this.waiting=this.waiting.filter(e=>e.in>0);for(let{what:e}of n)e();for(let t=this.rings.length-1;t>=0;t--)(this.rings[t].age+=e)>this.rings[t].life&&this.rings.splice(t,1)}mark(e){for(let{at:t,radius:n,life:r,age:i}of this.scorches)e.add(`shade`,t[0],t[2]*$,n,n*$,[.02,.012,.012],.7*Math.min(1,i*12)*(1-(i/r)**2));for(let{at:t,radius:n,colour:r,life:i,age:a}of this.rings){let o=a/i,s=n*(.25+.85*(1-(1-o)**3));e.add(`ring`,t[0],t[2]*$,s,s*$,r,(1-o)*.8)}}clear(){this.tongueTied=!1,this.particles.clear(),this.words.clear(),this.bits.clear(),this.rings.length=0,this.scorches.length=0,this.comets.clear(),this.glare=this.hush=this.hushed=0,this.waiting=[],this.frozen=0,this.shake=0}},e3=[[2.6,.5,.35],[.5,1.2,2.6],[2.4,1.7,.4],[.5,2.2,1],[2,.6,2.2]],t3=.95,n3={opens:1.15,wide:1.6,closes:1.95,shut:2.25},r3={up:.5,lands:2.4},i3=2.65,a3=2.4,o3=3.1,s3=4.4,c3={dims:.25,dark:.7,sinks:.75,seconds:1.9},l3=[.1,.1,.17],u3=class{bones=[];me;cap;t=0;saidZ=!1;quickly;constructor(e,t,n,r){this.me=e,this.quickly=r;let i=()=>e.rnd()-.5,a=(n,r,a,o)=>{let s=e.pose.rig.index.get(n);s===void 0||e.pose.joints[s].loose||e.pose.joints[s].hidden||this.bones.push(new py(e.pose,e.crowd,n,[a[0]+t*(1.6+i()),a[1]+t*(1.4+i()),a[2]+i()*t*2.4],o,r*(1-t)))};this.cap=!r&&e.has(`cap`)&&e.has(`head`)?new d3(e):null;for(let e of n)e&&e!==`cap`&&a(e,0,[.3+i()*.6,2.4,i()],[i()*3,i()*4,i()*6]);a(`armL`,.08,[-.5,1.5,-.7],[i()*6,0,4]),a(`armR`,.16,[-.4,1.7,.8],[i()*6,0,5]),a(`head`,.26,[-.45,1.9,.3],[i()*2,0,6]),a(`torso`,.36,[.3,1.1,0],[.4,0,-3]),t===0&&e.leavesSlippers&&(e.j(`footL`).hidden=e.j(`footR`).hidden=!0),a(`footL`,.5,[-.4,1.3,-.3],[0,1,3]),a(`footR`,.6,[-.3,1.5,.5],[0,-1,4]),a(`legL`,.54,[.3,1.1,-.5],[2,0,-3]),a(`legR`,.66,[.2,1.2,.5],[-2,0,3])}get seconds(){return this.quickly?c3.seconds:s3}step(e,t,n){if(this.quickly){this.goQuickly(e);return}let r=this.t+=e,{me:i}=this,a=t===`tall`?Math.PI+.1:-Math.PI+.88;for(let t of this.bones){let i=t.name===`head`;t.sunk=i?hy(r,o3):hy(r,a3),i&&r>t3&&(t.upright=a),t.step(e)&&t.bounces===1&&n?.puff([t.at[0],.05,t.at[2]/$],1,.16)}let o=R(r,n3.opens,n3.wide,n3.closes,n3.shut),s=this.cap?.step(e,r,a)??0;i.j(`jaw`).rz=-.13-o*.72,i.eyes.look(0,0,1);let c=r<t3?-.45:L(r,n3.opens,n3.wide);i.face(c,c,r<t3?.03:o*.03,o*.25),s>0&&n?.puff([this.head[0],this.head[1]+.3,this.head[2]/$],2,.14),!this.saidZ&&r>i3&&(this.saidZ=!0,n?.zed([this.head[0]-.1,.95,this.head[2]/$]))}goQuickly(e){let t=this.t+=e,{me:n}=this;for(let n of this.bones)n.sunk=hy(t,c3.sinks),n.step(e);n.dress.tint.setRGB(...l3),n.dress.tinted=L(t,c3.dims,c3.dark)*.86,n.face(L(t,.15,.4))}get head(){let e=this.me.pose.worldOf(`head`);return e?[e[3],e[7],e[11]]:[this.me.x,0,this.me.z]}},d3=class{me;matrix=new Float64Array(12);from;size;was;swing;squash=0;down=!1;constructor(e){this.me=e;let t=e.j(`cap`),n=e.pose.worldOf(`cap`),r=e.pose.worldOf(`head`);this.was=!t.hidden,this.from=this.was?[n[3],n[7],n[11]]:this.over(r),this.size=Math.hypot(r[1],r[5],r[9])||1,this.swing=e.rnd()*6}over(e){let{rig:t}=this.me.pose,n=t.pivots[t.index.get(`cap`)],r=t.pivots[t.index.get(`head`)],[i,a,o]=[n[0]-r[0],n[1]-r[1],n[2]-r[2]];return[0,4,8].map(t=>e[t]*i+e[t+1]*a+e[t+2]*o+e[t+3])}step(e,t,n){let r=this.me.j(`cap`);if(this.squash*=Math.exp(-e*9),this.down)return r.y=-.075,r.sy=1-this.squash*Math.cos(t*40)*.4,0;r.hidden=!this.was&&t<r3.up;let[i,a,o]=this.over(this.me.pose.worldOf(`head`)),s=I(t/r3.up),c=P((t-r3.up)/(r3.lands-r3.up)),l=Math.sin(t*4.2+this.swing)*.22*Math.sin(c*Math.PI),u=this.from[1]+1.15,d=F(this.from[0],i,I(c))+l,f=c>0?F(u,a,c**1.35):F(this.from[1],u,1-(1-s)**2),p=F(this.from[2],o,I(c));return this.lean(d,f,p,n,l*1.6+(1-c)*Math.sin(t*3)*.3),r.loose=this.matrix,this.me.j(`cap1`).rz=.5*(1-c)+l,this.me.j(`cap2`).rz=.4*(1-c)+l*2,c<1?0:(this.down=!0,this.squash=1,r.loose=null,1)}lean(e,t,n,r,i){let a=Math.cos(r),o=Math.sin(r),s=Math.cos(i),c=Math.sin(i),l=this.size;this.matrix.set([a*s*l,-a*c*l,o*l,e,c*l,s*l,0,t,-o*s*l,o*c*l,a*l,n])}},f3=.37,p3=1.08,m3=.45,h3=.4,g3=1.1,_3={wide:-Math.PI/2,tall:-Math.PI},v3=.5,y3={seconds:.7,high:.7};function b3({floor:e},{x:t,z:n},r){let i=_3[r];return e?i+v3*Math.sin(Math.atan2(-(n-e.middle.z),t-e.middle.x)-i):i}var x3=class extends hv{age=0;left=-1;yaw=0;rock=new z(3.4,.17);give=new z(4.4,.2,1);sitter=null;flung=9;get footprint(){return this.left<0?.26:0}get gone(){return this.left>h3}leave(){this.left=Math.max(this.left,0)}update(e,t,n,r,i){this.age+=e,this.flung+=e,this.left>=0&&(this.left+=e),this.age>=m3&&this.age-e<m3&&(this.give.kick(-3),this.rock.kick(1.6),i.puff([this.x,.04,this.z/$],3,.16)),t&&this.follow(t,n,r);let a=Math.min(1,this.age/m3),o=L(Math.max(0,this.left),0,h3),s=this.stand(this.yaw),c=this.rock.step(0,e),l=Math.min(1,this.flung/y3.seconds);s.y=(1-a*a)*g3+Math.sin(l*Math.PI)*y3.high,s.ry+=I(l)*Math.PI*2,s.rx=c*.3,s.rz=c*.2,s.size(p3*oe(this.age*4)*(1-o)),s.sy*=this.give.step(1,e),this.j(`paper`).hidden=t===null||t.reservedFor===null||t.sitter!==null,this.pose.solve()}follow(e,t,n){this.x=e.x,this.z=e.z*$,this.yaw=b3(t,e,n),e.sitter!==this.sitter&&(this.give.kick(e.sitter===null?2:-4.5),this.rock.kick(e.sitter===null?3:1.8)),this.sitter=e.sitter,e.sitter===null&&t.pianos.some(({state:t,lane:n,x:r})=>t===`rolling`&&n===Math.floor(e.z)&&Math.abs(r-e.x)<.7)&&this.flung>y3.seconds&&(this.flung=0,this.rock.kick(6))}},S3={stride:.62,swing:.42,roll:1,reach:1,lean:0,nodsOff:!0};function C3(e,t,n={}){let r={...S3,...n},{dt:i,clock:a,act:o,since:s,done:c}=t,l=o===`float`||o===`submerge`?0:t.walking*(1-Math.min(1,t.afloat)),u=o===`bite`,d=t.stride/r.stride*se,f=Math.sin(d),p=e.j(`root`),m=e.j(`torso`),h=e.j(`head`);p.y+=Math.abs(Math.cos(d))*.022*l,p.rx=f*.085*l*r.roll*e.gait,e.nodOff-=i;let g=r.nodsOff&&e.nodOff<1.7?R(1.7-e.nodOff,0,1.15,1.25,1.4):0;e.nodOff<0&&(e.nodOff=(t.drowsy?1.8:4)+e.rnd()*7,e.eyes.look(0,.25,.8));let _=e.recoil.step(0,i);e.wobble.step(0,i);let v=u?R(t.bite,.05,.3,.42,.55):0,y=u?R(t.bite,.42,.5,.6,.95):0;m.rz=-.05-r.lean-_*.16-(u?.17+y*.2:0)+Math.sin(d*2)*.025*l+v*.08,m.rx=-f*.07*l*r.roll,m.ry=f*.13*l,m.sy=1+Math.sin(a*1.7)*.012-y*.04,h.rz=e.headLag.step(-.02-m.rz*.5-g*.5,i)+.34+v*.3-y*.24,h.rx=e.headSide.step(-f*.17*l+Math.sin(a*.6)*.06,i),h.ry=Math.sin(a*.43+e.gait*9)*.16-m.ry*.5+(t.view===`wide`?.34:0);let b=Math.max(0,Math.sin(a*7.3)*Math.sin(a*1.1))*.1;e.j(`jaw`).rz=-.3-b-v*.42-g*.2-Math.abs(_)*.25+y*.1;let x=t.drowsy?.3:0;e.face(x+g*.6-Math.abs(_)*.5-(u?.1:0),x+g*.6-Math.abs(_)*.35-(u?.1:0),Math.abs(_)*.03,t.drowsy?.15:0);for(let[t,n]of[`L`,`R`].entries()){let o=t?1:-1,s=e.j(`arm`+n),c=e.j(`leg`+n),f=t?d:d+Math.PI;s.rz=e.armLag[t].step(Math.sin(d+t*2.4)*.1*l-m.rz*.75+(u?-.1+v*.25:0)-g*.3-(1-r.reach)*1.25,i),s.ry=-o*(.04-(u?.1:0))+Math.sin(a*.9+t)*.03,e.j(`fore`+n).rz=.06+Math.sin(d+t*2.4-.7)*.07*l+(u?.11:0),e.j(`hand`+n).rz=Math.sin(d+t*2.4-1.5)*.22*l-.05+y*.5-s.rz*.3,c.rz=Math.sin(f)*r.swing*l,c.y=Math.max(0,Math.cos(f))*.05*l,e.j(`foot`+n).rz=-c.rz*.55+Math.max(0,Math.cos(f+.5))*.28*l}t.afloat>0&&w3(e,t),T3(e,t,d,l),function(e,t,n,r,i){let{clock:a,beat:o}=t,s=e.j(`root`),c=e.j(`torso`),l=e.j(`head`),u=e.j(`armL`),d=e.j(`armR`),f=e=>{u.rz=e,d.rz=e};switch(i){case`dance`:{let e=Math.sin(o*Math.PI);s.y+=Math.abs(e)*.09,c.rx+=e*.16,f(.55+e*.35),l.rx-=e*.15;break}case`waltz`:{if(t.paired)break;let n=Math.sin(o*Math.PI);s.ry+=se*I(r),s.y+=Math.abs(n)*.06,s.rx+=n*.1,u.rz=.25,d.rz=-.15,u.ry=-.5,d.ry=.35,e.j(`foreR`).rz=.7,l.rx-=n*.18,e.face(.75,.75,.02,.1);break}case`parade`:{let e=Math.sin(o*Math.PI);s.y+=Math.abs(e)*.07,c.rx+=e*.13,u.rz=-.35+Math.max(0,e)*.9,d.rz=-.35+Math.max(0,-e)*.9,l.rx-=e*.13;break}case`gaze`:{let t=Math.sin(a*2.6+e.gait*9);f(-.95+t*.06),c.rx+=t*.07,l.rx+=t*.16,l.rz+=.3,l.ry*=.4,e.j(`jaw`).rz=-.5,e.face(-.35,-.35,.03,.25);break}case`alight`:f(-.95+Math.sin(a*9)*.25),c.rz-=.12,e.face(-.3,-.3,.02,.1);break;case`seated`:case`sleep`:{let t=Math.sin(a*1.5),r=I(n*2.2);for(let t of[`L`,`R`])e.j(`leg`+t).rz=1.42*r,e.j(`leg`+t).y=0,e.j(`foot`+t).rz=-.25;c.rz=.1*r+t*.02,c.sy=1+t*.025,f(-1.05),l.rz-=(.45+t*.05)*r,l.rx+=(e.gait>1?.3:-.3)*r,e.j(`jaw`).rz=-.18-Math.max(0,t)*.3;let i=e.isUneasy?R(a*.31%1,.1,.2,.75,.85):0;l.rz+=i*.35,e.face(1-i*1.15,1);break}case`slumber`:case`sitUp`:case`getOff`:case`toss`:{let o=i===`toss`?1-.55*R(r,.05,.2,.6,.85):i===`slumber`?I(n*1.8):1-(i===`sitUp`?L(r,.12,.5):L(n,.1,.6)),p=Math.sin(a*1.5);o>0&&(s.ry=F(s.ry,t.view===`wide`?-Math.PI+.3:e.gait>1?-Math.PI/2-.25:-Math.PI*1.5+.25,o)),s.rx*=1-o,s.rz=o*Math.PI/2,s.x+=Math.cos(s.ry)*o*.5,s.z-=Math.sin(s.ry)*o*.5,s.y+=o*.2,c.rz=F(c.rz,.02,o),c.sx=1+p*.04*o,l.rz=F(l.rz,-.06,o),l.ry=F(l.ry,e.gait>1?.5:-.4,o);for(let t of[`L`,`R`])e.j(`leg`+t).rz*=1-o,e.j(`foot`+t).rz=F(e.j(`foot`+t).rz,.12,o);if(i===`slumber`){let t=e.truth?.turnsTo?Math.sin(a*9):0;s.rx+=t*.12,f(-.95+Math.max(0,t)*.3),e.j(`jaw`).rz=-.12-Math.max(0,p)*.5,e.face(1.05,1.05)}else if(i===`toss`){let t=L(r,.15,.32),n=L(r,.36,.44);d.rz=F(F(-.95,1.7,t),.1,n),u.rz=-.95,e.face(.8,.55,0,-.2)}else if(i===`sitUp`){let t=L(r,.5,.65);f(F(-.6,.9+Math.sin(n*24)*.3,t)),e.j(`jaw`).rz=-.7*t,e.face(-.6,-.6,-.02,-.5*t)}else d.rz=F(-.6,1.1+Math.sin(n*9)*.3,1-o),u.rz=-.9,e.face(-.15,-.15,.02,.5);break}case`cry`:{let t=Math.abs(Math.sin(n*6));s.y+=t*.05,f(1.1+Math.sin(n*20)*.25),l.rz+=.3,e.j(`jaw`).rz=-.75-t*.15,e.face(.7,.7,0,.6);break}case`gasp`:{let t=R(r,0,.3,.75,1);s.y+=t*.13,f(1.15*t),l.rz+=.15*t,e.j(`jaw`).rz=-.7*t,e.face(-.7,-.7,.045,.3);break}case`storm`:{let t=Math.sin(n*21+e.gait*9);c.rz-=.26,d.rz=1.15+t*.35,u.rz=.55-t*.25,e.j(`jaw`).rz=-.45-Math.max(0,t)*.25,e.face(-.4,-.4,-.03,-.6);break}case`lifted`:{let i=[1.8,.42,.6];if(n>=.24&&n-t.dt<.24){let n=[e.x,e.y-.34,e.z/$];t.effects?.bits.throw(`croon`,n,1,[0,.19,0],0),t.effects?.wave(n,.48,i,.35)}let a=e.truth.until-t.time;a<=.2&&a+t.dt>.2&&t.effects?.ring([e.x,0,e.z/$],.53,i,.34);let o=R(r,.04,.19,.87,.98),s=R(r,.14,.35,.8,.92),u=Math.sin(n*17)*o;c.rz+=.16*o,l.rz-=.74*s,e.j(`jaw`).rz-=.33*s;for(let[t,r]of[[`L`,-1],[`R`,1]])e.j(`leg`+t).rz=.38*o+r*u,e.j(`leg`+t).rx=-r*.26*o,e.j(`foot`+t).rz=-.42*o-r*Math.cos(n*17)*.45*o,e.j(`arm`+t).ry-=r*o*.72,e.j(`arm`+t).rz+=.48*o-r*u*.26;e.face(-.5,-.5,.04*o,.32);break}case`bounce`:s.rz=Math.sin(r*Math.PI)*-.25,f(1.1);for(let t of[`L`,`R`])e.j(`leg`+t).rz=.9*Math.sin(r*Math.PI);e.face(-.6);break;case`tantrum`:s.x+=Math.sin(n*60)*.02,s.y+=Math.abs(Math.sin(n*16))*.08,u.rz=1+Math.sin(n*26)*.6,d.rz=1-Math.sin(n*26)*.6,e.j(`jaw`).rz=-.7,e.face(-.6,-.6,-.02,-.5);break;case`shush`:d.rz=.35*I(r*3),e.j(`foreR`).rz=1.5*I(r*3),c.rz-=.12*I(r*3);break;case`rise`:case`emerge`:f(1.2-r*1.2),l.ry+=Math.sin(n*7)*.15;break;case`float`:s.rz=-1.15+Math.sin(a*1.2)*.06,s.y+=.35+Math.sin(a*1.7)*.05,f(-.8),e.face(1),e.j(`jaw`).rz=-.25-.3*(.5+.5*Math.sin(a*1.7));break;case`fall`:f(1.3+Math.sin(n*24)*.4),e.face(-.6);break;case`descend`:case`ascend`:s.rx=Math.sin(a*1.8)*.12;for(let t of[`L`,`R`])e.j(`leg`+t).rz=.35+Math.sin(a*2.3+(t===`L`?0:1))*.2;break;case`grab`:c.rz-=.35*I(r*4),f(-.3+Math.sin(n*20)*.06);break;case`throw`:case`smash`:{let e=I(r*1.5)*(1-L(r,.82,.92));f(-.1+e*2.3),c.rz+=e*.3-L(r,.82,.92)*.3;break}case`summon`:d.rz=1.2+Math.sin(n*12)*.35,l.rx+=Math.sin(n*6)*.1;break;case`nod`:l.rz-=.6,c.rz-=.1,f(-1.1),e.face(1);break;case`listen`:l.rx+=.28,c.rz+=.06,f(-.9+Math.sin(o*Math.PI)*.05),e.face(.3);break;case`watch`:l.ry=t.watching,c.ry+=t.watching*.25,f(-.75),e.j(`jaw`).rz=-.55,e.face(-.45,-.45,.03);break;case`alone`:{let t=R(n,.2,.45,.75,.95)-R(n,.95,1.2,1.45,1.65);l.ry+=t*.95,c.ry+=t*.3,f(-.5),e.face(-.35,-.35,.02,.3)}}}(e,t,s,c,o),m.ry+=t.heeding*.25,h.ry+=t.heeding*.75}function w3(e,{clock:t,afloat:n,walking:r}){let i=e.j(`root`),a=t*1.9,o=Math.min(1,n);i.y+=Math.sin(a)*.045*o,i.rx+=Math.sin(a*.7+1)*.09*o,i.rz+=Math.cos(a)*.06*o;for(let[n,i]of[[`L`,0],[`R`,Math.PI]]){let a=t*5.2+i;e.j(`arm`+n).rz+=(.12+Math.sin(a)*.34*r)*o,e.j(`arm`+n).ry+=Math.cos(a)*.22*r*o,e.j(`hand`+n).rz+=Math.cos(a)*.4*r*o}}function T3(e,{dt:t},n,r){let i=e.j(`head`),a=i.rx+e.j(`root`).rx,o=(i.rz-.3)*.6;e.j(`cap`).rx=e.capSide[0].step(-a*.5,t)*.4,e.j(`cap1`).rx=e.capSide[0].at-a,e.j(`cap1`).rz=e.capLag[0].step(-o*.9+Math.sin(n*2)*.1*r,t),e.j(`cap2`).rx=e.capSide[1].step(-a*1.3,t),e.j(`cap2`).rz=e.capLag[1].step(-o+Math.sin(n*2-.8)*.16*r,t);let s=e.j(`teddy`);s.rz=-e.j(`torso`).rz-e.j(`armR`).rz+Math.sin(n-1)*.3*r,s.rx=Math.sin(n*.5)*.2}var E3=[.95,.3,.5],e6=1.5,t6=.56,n6=1.25,r6=.82,i6={by:.42,beats:16},a6=.2,o6={finds:1.5,looks:1.75,over:3.1},s6={stares:.5,over:1.7},c6=class{held=0;steps=null;with=null;left=9;bereft=!1;glowsIn=0;dance(e,t,n,r,i,a,o){let s=t&&n&&t.dancesWith!==null?n.zombies.find(({uid:e})=>e===t.dancesWith):void 0;if(t&&n&&s){this.with!==s.uid&&(this.with=s.uid,this.glowsIn=.6),this.left=0,this.steps=function(e,t,n,r,i,a){let o=t.x<n.x||t.x===n.x&&t.uid<n.uid,s=o?-1:1,c=(i===`tall`?Math.PI/2:0)+Math.sin(a/i6.beats*se)*i6.by,l=Math.sin(a*Math.PI/2),u=s*(e.girth+(r?.girth??e.girth))*n6/2+l*.05,d=(r?.height??e.height)-e.height;return{x:(t.x+n.x)/2+Math.cos(c)*u,z:(t.z+n.z)/2*$+Math.sin(c)*u,yaw:-(o?c+r6:Math.PI+c-r6),sway:-s*l,lift:d>a6?d*.86:0,inner:o?-1:1}}(e,t,s,e.neighbourOf(s.uid),r,i);let c=1-L(Math.abs(t.x-s.x),t6,.8600000000000001);this.held+=(c-this.held)*Math.min(1,a*5),this.open(e,(1-this.held)*L(n.time-t.since,0,.4)*(1-L(Math.abs(t.x-s.x),e6,1.9)),t.x<s.x),this.glow(t,s,o,a)}else this.with!==null&&(this.bereft=!!n&&!n.zombies.some(({uid:e})=>e===this.with)),this.with=null,this.left+=a,this.held=Math.min(this.held,this.bereft?1-L(this.left,o6.finds,o6.looks):1-L(this.left,0,.28)),this.left<4&&this.steps&&this.afterwards(e);this.held>.002&&this.steps&&this.embrace(e,this.steps,i,this.held)}embrace(e,t,n,r){let i=e.j(`root`),a=e.j(`torso`),o=e.j(`head`),s=this.with===null,{inner:c}=t,l=Math.sin(e.clock*1.3),u=t.lift>0&&!s,d=s?Math.sin(n*Math.PI/2):t.sway;s||(i.x=F(i.x,t.x,r),i.z=F(i.z,t.z,r),i.y=F(i.y,t.lift+Math.abs(d)*.012,r),i.ry+=Math.atan2(Math.sin(t.yaw-i.ry),Math.cos(t.yaw-i.ry))*r),i.rx=F(i.rx,d*.075+c*.06,r),i.rz=F(i.rz,0,r);for(let[e,t]of[[`rz`,-.06+l*.012],[`rx`,d*.03],[`ry`,0],[`y`,0]])a[e]=F(a[e],t,r);for(let[e,t]of[[`rx`,c*.27+d*.05],[`rz`,.2+l*.02],[`ry`,-c*.1]])o[e]=F(o[e],t,r);e.j(`jaw`).rz=F(e.j(`jaw`).rz,-.2-Math.max(0,l)*.1,r);for(let[t,i]of[[`L`,-1],[`R`,1]]){let a=Math.max(0,-d*i),o=e.j(`leg`+t),s=e.j(`foot`+t),[f,p,m]=[e.j(`arm`+t),e.j(`fore`+t),e.j(`hand`+t)],h=i===c;f.rx=F(f.rx,0,r),f.rz=F(f.rz,h?.05:-.38+l*.02,r),f.ry=F(f.ry,-c*(h?1.17:.42),r),p.rz=F(p.rz,h?-.1:.5,r),p.ry=F(p.ry,c*(h?.7:-.75),r),m.rz=F(m.rz,h?-.2-l6(e.clock,c):.1,r),m.ry=F(m.ry,h?c*.5:0,r),o.rz=F(o.rz,u?-.1+Math.sin(n*Math.PI/2-.9+i*.4)*.28:0,r),o.rx=F(o.rx,u?0:-d*.06,r),o.y=F(o.y,u?0:a*.035,r),s.rz=F(s.rz,u?-.45:a*-.12,r)}r>.5&&e.face(1,1,.022+Math.max(0,l)*.006,.22)}open(e,t,n){if(t<.01)return;let r=e.j(`root`),i=n?-.35:-Math.PI+.35;r.ry+=Math.atan2(Math.sin(i-r.ry),Math.cos(i-r.ry))*t;for(let[n,r]of[[`L`,1],[`R`,-1]])e.j(`arm`+n).rz=F(e.j(`arm`+n).rz,.3+Math.sin(e.clock*6+r)*.06,t),e.j(`arm`+n).ry=F(e.j(`arm`+n).ry,r*.5,t),e.j(`hand`+n).rz=F(e.j(`hand`+n).rz,.3,t);e.j(`head`).rz+=.1*t,t>.4&&(e.eyes.look(0,.1,.2),e.face(-.22,-.22,.03,.25))}afterwards(e){let t=e.j(`head`),n=this.left;if(this.bereft){let r=R(n,o6.finds,o6.looks,o6.over-.4,o6.over);if(r<=0)return;t.ry+=Math.sin((n-o6.finds)*5.5)*.55*r,t.rz-=L(n,o6.looks+.5,o6.over-.4)*.25*r;for(let t of[`L`,`R`])e.j(`arm`+t).rz=F(e.j(`arm`+t).rz,-.75,r);r>.3&&(e.eyes.look(Math.sin((n-o6.finds)*5.5)*.4,.1,.1),e.face(-.3,-.3,.03,.45));return}let r=1-L(n,s6.stares,s6.stares+.2),i=R(n,s6.stares,s6.stares+.2,s6.over-.3,s6.over),a=this.steps.inner;t.ry+=a*i*.5,t.rz-=i*.16;for(let t of[`L`,`R`])e.j(`arm`+t).rz=F(e.j(`arm`+t).rz,-.95,i);r>.4?(e.eyes.look(0,.15,.1),e.face(-.5,-.5,.035,.1)):i>.4&&(e.eyes.look(a*.45,-.1,.1),e.face(.2,.2,.01,.35))}glow(e,t,n,r){e.uid>t.uid||!n||this.held<.6||(this.glowsIn-=r,this.glowsIn>0||(this.glowsIn=1.5,n.ring([(e.x+t.x)/2,0,(e.z+t.z)/2],.55,E3,1.7)))}},l6=(e,t)=>t>0?Math.abs(Math.sin(e*7))*.3*I(P(Math.sin(e*.8)*4-2.6)):0,u6=[{arms:[[.1,1.3,0,.2],[.1,1.3,0,.2]],legs:[0,1.35],torso:{back:.1},head:{up:.2},props:[{part:`pole`,on:`root`,at:[.13,.72,0],isLoose:!0}]},{arms:[[0,1.5,0,0],[0,1.5,0,0]],legs:[0,0],torso:{aside:.1},head:{up:.2,aside:.1},isHatless:!0,props:[{part:`pot`,on:`root`,at:[0,.2,0]},{part:`potLid`,on:`head`,at:[-.02,.46,0],isLoose:!0}],hidesBrows:!0},{arms:[[-.5,.1,.5,.1],[-.1,.2,.5,.1]],legs:[1.35,1.35],torso:{back:.05},head:{up:.12},rises:.13,isHatless:!0,props:[{part:`toadstool`,on:`root`,at:[-.02,0,0]},{part:`beard`,on:`head`,at:[.05,.06,0]},{part:`cone`,on:`head`,at:[0,.36,0]},{part:`rod`,on:`handR`}]},{arms:[[1,1.25,.9,.3],[1,1.25,.9,.3]],legs:[-1.15,0],torso:{back:-.06},head:{up:.3,aside:-.18},rises:.05,isHatless:!0,props:[{part:`tutu`,on:`root`,at:[0,.4,0]},{part:`wreath`,on:`head`,at:[0,.44,0]}]},{arms:[[.75,1.35,.2,0],[.75,1.35,.2,0]],legs:[0,0],head:{up:.15},rises:.07,isHatless:!0,props:[{part:`standFeet`,on:`root`,at:[0,0,0]},{part:`bowler`,on:`handL`,at:[.02,.06,-.05],isLoose:!0},{part:`topper`,on:`handR`,at:[.02,.06,.05],isLoose:!0},{part:`boater`,on:`head`,at:[-.02,.46,0],isLoose:!0},{part:`gamp`,on:`root`,at:[.04,.62,.34]}],hidesBrows:!0},{arms:[[-1.2,.3,1.2,0],[.95,.95,.5,-.8]],legs:[0,0],torso:{back:-.1,aside:-.12},head:{up:.3,turned:.3},props:[{part:`tray`,on:`handR`,at:[.03,.1,.14],isLoose:!0},{part:`bowTie`,on:`head`,at:[0,.02,0]}]},{arms:[[.02,1.5,0,-1.2],[.02,1.5,0,-1.2]],legs:[.05,-.05],torso:{aside:.05},head:{up:-.12,aside:.32},jaw:-.5,isHatless:!0,props:[{part:`broomstick`,on:`root`,at:[-.01,.64,0]},{part:`strawHat`,on:`head`,at:[-.03,.42,0]},{part:`crow`,on:`root`,at:[0,.66,-.56]}],hidesBrows:!0},{arms:[[-.1,-.2,1.3,0],[.25,.5,0,0]],legs:[-1.2,0],torso:{back:-.32},head:{up:.4},rises:.04,props:[{part:`wingL`,on:`root`,at:[-.02,.5,0]},{part:`wingR`,on:`root`,at:[-.02,.5,0]},{part:`bow`,on:`handR`,at:[.08,.02,.03]}]},{arms:[[.9,.9,.4,.5],[.9,.9,.4,.5]],legs:[0,0],torso:{back:.1},head:{up:.5},jaw:-.6,rises:.1,isHatless:!0,props:[{part:`basin`,on:`root`,at:[0,0,0]},{part:`shell`,on:`head`,at:[-.05,.7,0]},{part:`jets`,on:`head`,at:[-.05,.76,0]}]},{arms:[[-.75,.55,1.6,0],[.5,.25,0,.2]],legs:[.12,-.12],torso:{back:.08},head:{up:.22},rises:.33,props:[{part:`pedestal`,on:`root`,at:[0,0,0]},{part:`pigeon`,on:`handR`,at:[.05,.02,0]}]}],d6=u6.length-1,f6={wide:-Math.PI/2-.32,tall:-Math.PI+.22},p6=.09,m6={fast:41,far:.05};function h6(e,{since:t,clock:n,view:r},i,a,o){let{arms:s,legs:c,torso:l={},head:u={},jaw:d=-.12,rises:f=0,isHatless:p,hidesBrows:m}=u6[i]??u6[0],h=I(t/p6),g=e.j(`root`),_=e.j(`torso`),v=e.j(`head`),y=Math.min(.4,(e.truth?.pace??0)*.16),b=Math.sin(n*m6.fast)*m6.far*a**3;g.ry=F(g.ry,f6[r],h),g.rx=b,g.rz=y,g.y+=f*h,Object.assign(_,{rz:F(_.rz,l.back??0,h)-a**2*.16,rx:F(_.rx,l.aside??0,h)+b,ry:F(_.ry,l.turned??0,h),sy:1}),Object.assign(v,{rz:F(v.rz,u.up??0,h)-a**2*.35,rx:F(v.rx,u.aside??0,h),ry:F(v.ry,u.turned??0,h)}),e.j(`jaw`).rz=F(e.j(`jaw`).rz,d-a**2*.3,h);for(let[t,n]of[`L`,`R`].entries()){let[r,i,o,l]=s[t],u=e.j(`arm`+n),d=e.j(`fore`+n),f=e.j(`leg`+n);Object.assign(u,{rx:0,rz:F(u.rz,r-a**2*.3,h),ry:F(u.ry,t?-i:i,h)}),Object.assign(d,{rx:0,ry:0,rz:F(d.rz,o,h)}),Object.assign(e.j(`hand`+n),{rx:0,ry:0,rz:F(e.j(`hand`+n).rz,l,h)}),Object.assign(f,{y:0,rz:F(f.rz,c[t],h)}),e.j(`foot`+n).rz=0}if(i===8&&(e.j(`clock`).hidden=!0),m&&(e.j(`browL`).hidden=e.j(`browR`).hidden=!0),p)for(let t of e.headgear)e.j(t).hidden=!0;if(o)return e.face(.55,.55,0,0);e.eyes.look(.45,.35,.1),e.face(-.2+a*1.05,-.2+a*1.05,.035*(1-a),.3*a)}var g6={armsUp:1.75,bumps:.07};function _6(e,{clock:t,since:n}){let r=e.j(`root`),i=e.truth?.x??0,a=i-Math.floor(i),o=Math.max(0,Math.sin(Math.min(1,a*3)*Math.PI))*g6.bumps,s=I(n/.16);r.ry=r.rx=0,r.rz=Math.PI/2+o*.8,r.x-=-.5,r.y+=.2+o;for(let n of[`L`,`R`])Object.assign(e.j(`arm`+n),{rz:F(-.95,g6.armsUp+Math.sin(t*9+(n===`L`?0:2))*.12,s),ry:0}),e.j(`fore`+n).rz=0,Object.assign(e.j(`leg`+n),{rz:n===`L`?.34*s:0,y:0}),e.j(`foot`+n).rz=.1;e.j(`torso`).rz=0,e.j(`head`).rz=-.1+o*3,e.j(`jaw`).rz=-.45,e.face(1.05,1.05)}var v6=e=>new X().setStyle(e),y6=e=>e.map(([e,t])=>[v6(e),v6(t)]),b6={cloth:y6([[`#5f82b8`,`#dbe7f5`],[`#cde6da`,`#4f917f`],[`#6a589a`,`#ddd3ee`],[`#f1ddca`,`#a85f4d`],[`#4d5d7c`,`#d3dbe8`],[`#a0566c`,`#f0dbdf`],[`#4b8272`,`#d6eadf`],[`#e8e2c4`,`#857a3c`],[`#8a5a44`,`#efdcc8`]]),skin:[`#cbe2cf`,`#c2dfda`,`#d3cdea`,`#d4e2d0`,`#c6d6e8`,`#ddd3e2`].map(v6),trim:[`#fff3da`,`#f4d4cc`,`#e8f0ff`].map(v6),cap:[`#b8443f`,`#3f6fa8`,`#4d8a5c`,`#c98a35`,`#7d549b`,`#3f8f94`,`#a8506f`,`#7a5a42`].map(v6)},x6=(e={})=>({cloth:e.cloth?y6(e.cloth):b6.cloth,skin:e.skin?.map(v6)??b6.skin,trim:e.trim?.map(v6)??b6.trim,cap:e.cap?.map(v6)??b6.cap}),S6=class extends hv{carry(e,t){let n=e.pose.worldOf(`handR`),r=this.stand(e.j(`root`).ry);r.x=n[3]+n[0]*.085,r.y=n[7]+n[4]*.085,r.z=n[11]+n[8]*.085,r.rz=.26*Math.sin(e.walked*se/.62-1),r.size(L(t,.05,.92)),this.pose.solve(),this.submit()}},C6=.55,w6=1,T6={seconds:7.5},E6=1.15,eb=1.05,tb=.62,nb={least:.3,most:2.4},rb=2.6,ib=class extends hv{open(e,t){let n=e.pose.worldOf(`handL`)??e.pose.worldOf(`root`),r=oe(L(t,C6,w6)),i=e.scale*(1+.03*Math.sin(t*5));if(r<=.02)return;let a=this.stand(e.j(`root`).ry);a.x=e.j(`root`).x,a.y=n[7],a.z=e.j(`root`).z,a.rx=-.14*Math.sin(t*1.7),a.sx=a.sz=i*F(.25,1,P(r,0,1.2)),a.sy=i*F(.5,1,r);for(let[e,n]of[[`L`,-1],[`R`,1]])this.j(`sleeve`+e).rx=n*(.25+.35*Math.sin(t*6+n));this.pose.solve(),this.submit()}},ab=e=>({...e,sleepwalks:!0}),ob=1.14,sb=.3,cb=.85,lb=.37,ub=.3,db=.1,fb=.42,pb=[[1,.97,.9],[.62,.74,1],[1,.66,.52],[.6,.86,.7],[.8,.64,.92]],mb=.47,hb=[.42,.78,1.25],gb=[.62,.52,.86],_b=[.62,.66,.62],vb=[.16,.19,.34],yb=.1,bb={turn:.61,there:.15,holds:.5,over:.95},xb=[`parade`,`walk`],Sb=[`seated`,`toSeat`,`parade`,`slumber`,`sitUp`,`cry`,`toss`,`flock`,`bolt`,`runUp`,`penned`,`boss`,`offended`,`creep`,`pose`,`peep`,`stone`,`dragged`],Cb={wide:-Math.PI/2,tall:-Math.PI},wb=[`flock`,`bolt`,`runUp`,`penned`,`boss`,`offended`],Tb=.13,Eb=.12,e8=.5,t8=class extends hv{acting;memory;recoil=new z(3.1,.24);headLag=new z(2,.2);headSide=new z(1.5,.16);wobble=new z(4.5,.13);capLag=[new z(1.9,.15),new z(1.6,.12)];capSide=[new z(1.7,.14),new z(1.4,.1)];armLag=[new z(1.8,.22),new z(2.1,.2)];turning=new z(1.6,.7);gait;walked;nodOff;scale=1;standInFor=null;end=null;truth=null;ring=null;washing=()=>null;parachute=()=>null;opened=null;basket=null;haste=0;wearing=!0;neighbourOf=()=>void 0;playerOf=()=>void 0;called={since:1/0,turn:0};plunge=new z(1.1,.3);slowDance=new c6;shielding=0;chime=null;inWater=!1;heading=-1;bearing=-Math.PI;across=0;elbows={file:0,crowd:0};abreast=0;uneven=0;squeezed=0;armless=!1;blown=0;seen=!1;stray=1;faced=!1;into=null;from=[0,0,0];goodNight=null;held=0;wasSquashed=!1;settling=new z(3.6,.45);squash=new z(5.5,.22,1);dropped=[];worn;bodySize;constructor(e,t,n){super(e,n),this.acting=t,this.memory=t.memory?.();let r=x6(t.wears),i=e=>e[Math.floor(this.rnd()*e.length)],[a,o]=i(r.cloth);Object.assign(this.dress,{cloth:a,stripe:o,skin:i(r.skin),trim:i(r.trim),cap:i(r.cap),spotted:this.rnd()<(t.spotted??.35)}),this.worn=t.oneOf?i(t.oneOf):null,this.bodySize=ob*(t.size??1)*(.96+this.rnd()*.08),this.gait=.85+this.rnd()*.3,this.walked=this.rnd()*2,this.nodOff=2+this.rnd()*6}get gone(){return this.end!==null&&this.end.since>(this.end.how===`overboard`?T6.seconds:this.into?.34:this.goodNight?this.goodNight.seconds:this.isNapping?this.acting.naps+1.2:1.6)}get isNapping(){return this.end?.how===`asleep`&&this.acting.naps!==void 0}get leavesSlippers(){return this.has(`footL`)&&this.has(`footR`)&&!this.inWater&&!this.acting.barefoot}pats=0;statue={pose:0,tired:0};hums=0;isUnseen=!1;isQuiet=!1;isInCoat=!1;bringsDark=!0;isUneasy=!1;get headgear(){return[`cap`,`crest`,`curls`,this.acting.armour?.part??``,...this.acting.oneOf??[]]}get tallness(){return this.bodySize*this.scale}get height(){return this.crowd.facts.height*this.bodySize*this.scale}get headroom(){let{points:e}=this.crowd.shape,t=this.bodySize*this.scale,n=0;for(let r=0;r<e.length;r+=3)e[r+1]*t>cb&&(n=Math.max(n,Math.hypot(e[r],e[r+2])));return n*t}get girth(){return this.crowd.facts.girth*this.bodySize*this.scale}get swims(){return this.inWater&&!(this.acting.staysDry===`inArmour`?this.wearing:this.acting.staysDry)}get footprint(){return this.end?0:(this.acting.footprint??.3)*this.scale}hit(e){this.crack(),this.dress.flash=.8,this.held=.05*Math.min(1.6,e),this.squash.kick(-3.4*e),this.recoil.kick(3.4*e),this.headLag.kick(6*e),this.headSide.kick((this.rnd()-.5)*7*e);for(let t of this.armLag)t.kick(5*e);this.nodOff=Math.max(this.nodOff,2),this.acting.armour&&this.wearing&&this.wobble.kick(4.5*e)}poke(){this.hit(.6),this.dress.flash=0,this.eyes.look(0,.3,.8)}hearGlass(e,t,n){this.chime={struck:e,arrives:e+t,effects:n}}waitForGlass(e,t){return!this.chime||e!==this.chime.struck?!1:(this.chime.drop=t,!0)}crack(){if(!this.chime)return;let{drop:e,effects:t}=this.chime;this.chime=null;let n=[this.x,this.y+this.height*.78,this.z/$];t.sparks(n,6,[.51,1.7,2.5],1.4),this.wobble.kick(8),e?.()}loseArmour(e,t,n){let r=this.acting.armour;if(!this.wearing)return;if(this.wearing=!1,this.hit(1.5),r&&r.goes!==`ownWay`&&this.has(r.part)){let e=()=>this.rnd()-.5;this.dropped.push(new py(this.pose,this.crowd,r.part,[1.1+e(),3.8,.9+e()],[5,9+e()*6,-11]))}r?.goes===`burst`?(t.feathers([n[0],1.2,n[2]],22,1.7),t.puff([n[0],1.2,n[2]],4,.35)):r?.goes!==`ownWay`&&t.sparks([n[0],1.1,n[2]],8);let i=r?.says??(r?.goes===`burst`?`POOF`:e===`newspaper`?`RRRIP`:`CLANG`);i&&t.say(i,[n[0],1.7,n[2]],.26)}loseArm(){!this.armless&&this.has(`armL`)&&(this.armless=!0,this.dropped.push(new py(this.pose,this.crowd,`armL`,[.5,1.9,-.4],[2,1,-5])))}regrowArm(){if(!this.armless)return;this.armless=!1;let e=this.dropped.findIndex(e=>e.name===`armL`);e>=0&&this.dropped.splice(e,1),this.j(`armL`).loose=null}hearBell(e){Object.assign(this.called,{since:0,turn:-e*this.heading*bb.turn})}get startsToYawn(){return this.goodNight!==null&&!this.goodNight.quickly&&this.end.since<.8}finish(e,t=null,n=!1){this.crack(),this.end||(this.end={how:e,since:0},this.from=[this.x,this.y,this.z],this.into=t,(e===`pieces`||e===`blast`||e===`piano`||e===`avalanche`||e===`asleep`&&!this.isNapping)&&this.fallApart(e===`pieces`||e===`asleep`?0:1,n))}fallApart(e,t){this.goodNight=new u3(this,e,[...this.acting.loose??[],this.acting.armour?.goes===`ownWay`?``:this.acting.armour?.part??``,this.worn??`cap`],t)}update(e,t,n,r,i,a=null){let o=t?.time??0,s=n!==null&&o<n.frozenUntil,c=n!==null&&o<n.drowsyUntil;this.chime&&(o>=this.chime.arrives||s||!n||n.ride||n.y>0||n.act===`lifted`||n.act===`sail`)&&this.crack();let l=Math.min(this.held,e),u=s?0:e-l;this.held-=l,this.clock+=u,this.eyes.step(u,1.8),this.dress.flash=Math.max(0,this.dress.flash-e*7);let d=n?.act===`stone`,[f,p,m]=d?_b:s?hb:this.isQuiet?vb:c||!this.elbows.crowd?gb:pb[Math.floor((n?.look??0)*97)%pb.length];this.dress.tint.setRGB(f,p,m),this.dress.tinted+=((d?.9:s?.78:this.isQuiet?.62:c?.3:fb*this.elbows.crowd)-this.dress.tinted)*Math.min(1,e*9);for(let t of this.dropped)t.age+=e,t.sunk=hy(t.age,1.7),t.step(e);n&&(this.truth=n,this.follow(n)),this.end&&(this.end.since+=e),this.goodNight?this.goodNight.step(e,i,a):this.stay(u,t,n,r,i,c,a),this.pose.solve(),this.ring?.update(e,this)}submit(){if(super.submit(),this.haste&&!this.end&&this.basket?.carry(this,this.haste),this.end?.how!==`overboard`)return;let e=this.parachute();e&&(this.opened??=new ib(e,this.rnd())),this.opened?.open(this,this.end.since)}follow(e){let t=this.x-this.uneven;this.seen&&!e.ride&&(this.walked+=Math.min(.3,e.act===`parade`||wb.includes(e.act)?Math.hypot(e.x-t,e.z-this.across):Math.abs(e.x-t))/this.scale),Math.hypot(e.x-t,e.z-this.across)>.001&&(this.bearing=Math.atan2(-(e.z-this.across),e.x-t));let n=this.seen&&e.act===`slumber`?Tb:1;this.across=e.z,this.seen&&!e.ride&&(e.act===`walk`||e.act===`detour`||e.act===`getOff`||e.act===`alight`)&&e.pace>0&&e.blown===0&&e.x!==t&&(this.heading=e.x>t?1:-1),this.spread(e),this.blown+=(e.blown-this.blown)*Eb,this.seen=!0,this.inWater=e.inWater,this.x=t+(e.x-t)*n+this.uneven,this.y=e.act===`tunnel`?-1.6:e.act===`rise`?e.y*1.5:e.y;let r=e.act===`walk`||e.act===`dance`||e.act===`float`?1:.55;this.stray+=Sb.includes(e.act)?-this.stray*.12:(r-this.stray)*.04,this.z+=((e.z+(e.look*7.3%1-.5)*sb*this.stray*(1-Math.abs(this.abreast)/lb*.5)+this.abreast)*$-this.z)*n,e.armour===null&&!this.chime?.drop&&(this.wearing=!1)}spread({look:e,act:t}){let{file:n,crowd:r}=this.elbows,i=this.seen?.06:1;this.abreast+=(n*lb*r-this.abreast)*i,this.uneven+=(t===`bite`?-this.uneven:(e*3.7%1-.5)*ub*r-this.uneven)*i}stay(e,t,n,r,i,a,o){let s=t?.time??0,c=n?.act??`walk`,l=n?Math.max(0,s-n.since):this.clock,u=n&&s<n.homewardUntil&&c===`walk`,d=n!==null&&(u||n.turned||(c===`emerge`?n.x<1:this.heading>0)),f=Math.max(0,this.plunge.step(+!!this.swims,e)),p=i===`tall`?d?-.5:-Math.PI+.1:d?-.75:-Math.PI+.88,m=c===`gaze`&&t?.floor?.isStill===!0?gv(i):t?.chairs&&n?this.partyFacing(t,n,i,p):c===`penned`?Cb[i]:wb.includes(c)?this.bearing:null,h=m===null?p:this.turning.at+(e=>Math.atan2(Math.sin(e),Math.cos(e)))(m-this.turning.at);this.faced||(this.faced=!0,this.turning.at=h);let g=this.pose.joints.map(e=>e.loose),_=this.stand(this.turning.step(h,e||1e-4));g.forEach((e,t)=>{this.pose.joints[t].loose=e}),this.called.since+=e;let{since:v,turn:y}=this.called,b={dt:e,clock:this.clock,beat:r,time:s,act:c,since:l,done:n&&Number.isFinite(n.until)?P(l/Math.max(.05,n.until-n.since)):0,walking:n?+(n.pace>0):0,stride:this.walked,bite:c===`bite`?l*2%1:0,drowsy:a,view:i,paired:(n?.dancesWith??null)!==null,roams:wb.includes(c),breath:t?.breath??null,armour:n?.armour??null,afloat:f,effects:o,watching:c===`watch`?this.towardsShow(t):0,heeding:y*R(v,0,bb.there,bb.holds,bb.over)};if(C3(this,b,this.acting.gait),this.blown&&this.leanWith(P(this.blown/e8,-1.3,1.3)),_.y-=f*mb*this.bodySize*this.scale,this.acting.oneOf)for(let e of this.acting.oneOf)e&&(this.j(e).hidden=e!==this.worn);if(this.showArmour(n),this.acting.perform?.(this,this.memory,b),c===`pose`||c===`stone`?h6(this,b,this.statue.pose,this.statue.tired,c===`stone`):c===`dragged`&&_6(this,b),this.isInCoat)for(let e of[`legL`,`legR`,`footL`,`footR`,...this.headgear])this.j(e).hidden=!0;if(this.haste=P(this.haste+(u?6:-5)*e),this.haste&&n){if(!this.basket&&this.has(`handR`)&&n.look<.55){let e=this.washing();e&&(this.basket=new S6(e,n.look))}{let e=this,t=this.haste,n=!!this.basket,r=Math.sin(b.stride*se/.62)*b.walking;e.j(`torso`).rz-=.15*t,e.j(`head`).rz+=.13*t,e.j(`head`).ry-=(b.view===`wide`?.63:.2)*t,e.j(`jaw`).rz-=.21*t,e.has(`teddy`)&&e.j(`teddy`).size(1-t),e.eyes.look(0,.31,.16);for(let i of[`L`,`R`]){let a=n&&i===`R`,o=e.j(`arm`+i),s=e.j(`fore`+i),c=e.j(`hand`+i);a||(o.sx=s.sx=1+.36*t,c.ry+=(i===`L`?-1:1)*.5*t),o.rz=F(o.rz,a?.04+.14*r:1.18+.08*r,t),o.ry=F(o.ry,(i===`L`?1:-1)*(a?.35:1.05),t),s.rz=F(s.rz,a?.33:.18,t),c.rz=F(c.rz,a?-.18:.75,t)}}}this.hums>0&&function(e,t,n,r){let i=Math.sin(n*Math.PI/2+(r-.5)*.5),a=.5+.5*Math.sin(n*Math.PI+r*5),o=e.j(`root`),s=e.j(`head`);o.rx+=.075*i*t,o.sy*=1+.02*Math.sin(n*Math.PI)*t,e.j(`torso`).rx+=.05*i*t,s.rx+=.13*i*t,s.rz=F(s.rz,.16,t),e.j(`jaw`).rz=F(e.j(`jaw`).rz,-.1-.22*a,t);for(let n of[`armL`,`armR`])e.j(n).rz=F(e.j(n).rz,-.16+.1*i,t);e.face(F(-.35,.62,t),F(-.35,.62,t),.04*t,F(.25,.16,t))}(this,this.hums,r,n?.look??0),this.slowDance.dance(this,n,t,i,r,e,o),this.pats>0&&function(e,t){let n=Math.abs(Math.sin(e.clock*7.5)),r=e.j(`armL`),i=e.j(`root`);i.ry=F(i.ry,-Math.PI+.2,t),r.rz=F(r.rz,-.3+n*.5,t),r.ry=F(r.ry,-.22,t),e.j(`foreL`).rz=F(e.j(`foreL`).rz,-.1,t),e.j(`handL`).rz=F(e.j(`handL`).rz,.25-n*.5,t),e.j(`armR`).rz=F(e.j(`armR`).rz,-1.05,t),e.j(`torso`).rz-=t*.3,e.j(`head`).rz-=t*.1,e.j(`head`).rx+=t*.24,e.eyes.look(.15,-.2,.1)}(this,this.pats);let x=n&&n.dazzledUntil>s;x&&e>0&&!this.shielding&&!n.isLit&&o?.say(`SORRY`,[this.x,this.y+this.height+.15,this.z/$],.26),this.shielding=P(this.shielding+e*(x?6:-4)),this.shielding&&function(e,t){let n=e.j(`head`);n.rz=F(n.rz,.24,t),n.y*=1-t,n.ry*=1-t,n.rx*=1-t,e.j(`torso`).rz+=.16*t,e.j(`jaw`).rz-=.16*t,e.face(1.36*t,1.36*t,.018*t,.35*t);let{pivots:r,index:i,parents:a}=e.pose.rig,o=t=>a.some((n,r)=>n===t&&!e.pose.joints[r].hidden),s=e.j(`armL`).loose?`L`:o(i.get(`handR`))?`R`:o(i.get(`handL`))?`L`:null;for(let[n,a]of[[`L`,-1],[`R`,1]]){let o=i.get(`arm`+n),c=i.get(`fore`+n),l=i.get(`eye`+n);if(o===void 0||c===void 0||l===void 0||n===s)continue;let u=e.j(`arm`+n),d=e.j(`fore`+n),f=e.j(`hand`+n),p=r[o],m=r[c],h=(r[l][1]-p[1])/Math.hypot(m[0]-p[0],m[1]-p[1]),g=Math.atan2(p[1]-m[1],m[0]-p[0]);u.size(F(1,h*.68,t)),u.ry=F(u.ry,-.56*a,t),u.rz=F(u.rz,.71+g,t),u.rx*=1-t,d.ry=F(d.ry,.49*a,t),d.rz=F(d.rz,.41-g,t),d.rx*=1-t,f.ry=F(f.ry,.7*a,t),f.rz=F(f.rz,.44,t),f.rx*=1-t}}(this,I(this.shielding)),this.on?.does===`peers`&&this.peer(_,this.on.yaw),this.on?.does===`asleep`&&this.doze(_,this.on.lean??0),this.squeezed+=(this.elbows.crowd*db-this.squeezed)*Math.min(1,e*4);let S=this.bodySize*this.scale*(1-this.squeezed),C=P(this.squash.step(1,e),.78,1.2),w=1/Math.sqrt(C);_.sx*=S*w,_.sy*=S*C,_.sz*=S*w,_.y+=this.airborne(e),this.lieFlat(_,c===`squashed`,l,n?n.until-s:0),c===`seated`||c===`sleep`?_.y+=this.settling.step((c===`sleep`?yb:f3)-this.hips*S,e):this.settling.at=0,this.into?this.vanish(_):this.isNapping?_.y-=hy(this.end.since,this.acting.naps):this.end?.how===`overboard`?function(e,t,n){let r=e.j(`root`),i=L(n,C6,w6),a=Math.max(0,n-w6),o=Math.sin(n*1.7+e.gait*9),s=e.truth?.look??.5,c=F(nb.least,nb.most,s),l=rb*(s*5.3%1);r.x+=E6*(1-Math.exp(-n*1.6))+c*a+.1*o*i,r.y+=(eb+l)*Math.sin(Math.min(n/w6,1)*Math.PI/2)-tb*a,r.rx+=.16*o*i,r.ry+=(t.view===`tall`?.25:-.35)*i;let u=n<C6?Math.sin(n*34)*.9:.22*Math.sin(n*2.3),d=n>1.5;e.j(`legL`).rz=u,e.j(`legR`).rz=-u;for(let[t,r]of[[`L`,1],[`R`,-1]]){let a=t===`R`&&d,o=e.j(`arm`+t);o.rz=F(o.rz,a?1.75:2.45,i),o.ry=F(o.ry,r*(a?-.75:.25),i),o.rx=a?.42*Math.sin(n*7.5):0,e.j(`fore`+t).rz=.1*i}e.j(`head`).rz+=R(n,.25000000000000006,.45000000000000007,w6,1.3)*-.6+.12*i,e.j(`jaw`).rz-=.3*R(n,.3,.5,w6,1.6),e.face(n<w6?-.5:.1,n<w6?-.5:.1,.05,.25)}(this,b,this.end.since):this.end&&this.slipAway(_)}lieFlat(e,t,n,r){if(this.wasSquashed&&!t&&this.squash.kick(9),this.wasSquashed=t,!t)return;let i=uy(n,r);this.j(`head`).rz*=1-i,this.j(`torso`).rz*=1-i;for(let[e,t]of[[`L`,-1],[`R`,1]]){let n=this.j(`arm`+e);n.rz*=1-i,n.ry=-t*1.1*i,this.j(`leg`+e).rz*=1-i,this.j(`leg`+e).rx=-t*.22*i}this.eyes.look(Math.sin(n*1.7)*.3,.1,.2),this.face(-.1*i,.1*i,.02*i,.2*i),dy(e,this.height,n,r)}leanWith(e){this.j(`torso`).rz-=e*.42,this.j(`head`).rz-=e*.2;for(let t of[`L`,`R`])this.j(`arm`+t).rz+=e>0?e*.3:-e*.75}get hips(){return this.pose.rig.pivots[this.pose.rig.index.get(`legL`)??0][1]}partyFacing(e,t,n,r){if(xb.includes(t.act))return this.bearing;if(t.act===`seated`)return b3(e,t,n);let i=t.act===`toSeat`?e.chairs?.chairs.find(e=>e.uid===t.target):null;return i?Math.atan2(-(i.z-t.z),i.x-t.x):r}doze(e,t){let n=this.clock*.29%1,r=I(n/.88)*(1-I((n-.88)/.06)),i=Math.sin(this.clock*1.4);e.rx=t*(.6+r),this.j(`torso`).rz-=.1+r*.1,this.j(`head`).rz-=.5+r*.16,this.j(`head`).ry*=.3;for(let e of[`L`,`R`])this.j(`arm`+e).rz=-1.15+i*.03;this.j(`jaw`).rz=-.2-Math.max(0,i)*.25,this.face(n>.9&&n<.96?.5:1,1,-.005,.1)}peer(e,t){let n=this.clock*.13%1,r=L(n,.06,.16)*(1-L(n,.86,.9));e.ry=t,e.y-=.62*(1-r),e.rz=-.06,this.j(`head`).ry=Math.sin(this.clock*.7)*.3;for(let e of[`L`,`R`])this.j(`arm`+e).rz=.12,this.j(`fore`+e).rz=0,this.j(`hand`+e).rz=-.45;this.face(-.22)}towardsShow(e){let t=[...e?.rollers??[]].sort((e,t)=>t.streak-e.streak)[0];if(!t)return 0;let n=Math.atan2(-(t.z*$-this.z),t.x-this.x)-this.turning.at;return P(Math.atan2(Math.sin(n),Math.cos(n)),-1.35,1.35)}showArmour(e){let t=this.acting.armour;if(!t||this.dropped.some(e=>e.name===t.part))return;this.j(t.part).hidden=!this.wearing,t.dents&&(this.j(t.dents).hidden=!(e?.armour&&e.armour.hp<e.armour.maxHp*(t.dentsBelow??.6)));let n=this.wobble.at;this.j(t.part).rz+=n*.3,this.j(t.part).rx+=n*.14,t.goes===`burst`&&this.j(t.part).stretch(1-n*.28)}vanish(e){let t=P(this.end.since/.32),n=t*t,[r,i,a]=this.into();e.x=this.from[0]+(r-this.from[0])*n,e.y=this.from[1]+(i-.25-this.from[1])*Math.sqrt(t),e.z=this.from[2]+(a*$-this.from[2])*n,e.rz+=n*1.5;let o=1-n*.93;e.sx*=o,e.sz*=o,e.sy*=(1+Math.sin(t*Math.PI)*.5)*(1-n*.9),this.face(-.6,-.6,.04)}slipAway(e){let t=this.end.since;e.y-=t*t*1.4,e.rz-=L(t,0,1)*.4}},n8=e=>new X().setStyle(e),r8={8:{colour:n8(`#b9573a`),part:`case4`},7:{colour:n8(`#bf7a40`),part:`case1`},6:{colour:n8(`#9a4340`),part:`valiseR`}},i8=.5,a8=.72,o8={size:.74,back:.2},s8={wide:.62,tall:.16},c8={high:.5,from:.56,up:.2,down:-.16,to:-.46},l8=[`sock0`,`sock1`,`sock2`],u8={sinks:1.3,gone:2.3},d8=class extends hv{footprint=.44;truth;from;age=0;hasLanded=!1;burstFor=-1;pieces=[];rock=new z(2.6,.17);lid=new z(3.2,.16);squash=new z(5,.2,1);side;full;constructor(e,t,n,r,i=!1){super(e,t.uid*.377%1),this.truth=t,this.from=r,this.side=this.rnd()-.5,this.dress.cloth=(r8[n]??r8[7]).colour,this.x=t.col+.5,this.z=(t.lane+.5-(i?o8.back:0))*$,this.full=i?o8.size:1,r||(this.hasLanded=!0,this.age=9)}static partOf(e){return r8[e]?.part??`case1`}get gone(){return this.burstFor>u8.gone}hit(e){this.rock.kick(3.2),this.lid.kick(4),this.squash.kick(-1.6),this.dress.flash=.5,this.rnd()<.4&&e.bits.throw(`sock`,[this.x+.1,.7,this.z/$],1,[.7,2.2,.3],1.2)}tread(){this.squash.kick(-2.6),this.lid.kick(2.4),this.rock.kick(-1.4)}burst(e){if(this.burstFor>=0)return;this.burstFor=0;let t=[this.x,.4,this.z/$];this.pieces.push(new py(this.pose,this.crowd,`lid`,[1.5,2.6,.3],[1,1,-6]),new py(this.pose,this.crowd,`shut`,[-.7,2.1,.5],[-1,2,4]),new py(this.pose,this.crowd,`slipper`,[.2,3.4,1.1],[6,3,8]));for(let e of l8)this.j(e).hidden=!0;e.bits.throw(`sock`,t,8,[.1,3,0],3.4),e.puff(t,6,.36),e.say(`SOCKS.`,[this.x,1.15,this.z/$],.28)}under({x:e,y:t,lane:n,act:r}){if(!this.hasLanded||this.burstFor>=0||n!==this.truth.lane||t>.2||r===`tunnel`||r===`float`)return 0;let i=e-this.x;return c8.high*R(-i,-c8.from,-c8.up,-c8.down,-c8.to)}update(e,t,n){if(this.age+=e,this.dress.flash=Math.max(0,this.dress.flash-e*6),this.burstFor>=0){this.burstFor+=e;for(let t of this.pieces)t.sunk=L(this.burstFor,u8.sinks,u8.gone)*.8,t.step(e);this.pose.solve();return}let r=P(this.age/i8),i=1-this.truth.hp/this.truth.maxHp,[a,o,s]=this.from??[this.x,0,this.z],c=this.stand(s8[t]+this.side*.3);r>=1&&!this.hasLanded&&(this.hasLanded=!0,this.squash.kick(-7),this.rock.kick(3*Math.sign(this.side)),this.lid.kick(7),n.puff([this.x,.05,this.z/$],7,.34),n.tremble(.05),n.say(`THUMP`,[this.x-.1,1.05,this.z/$],.28,.7));let l=this.rock.step(0,e),u=Math.max(0,this.lid.step(0,e)),d=P(this.squash.step(1,e),.75,1.18),f=F(a8,this.full,I(r));c.x=F(a,this.x,r),c.z=F(s,this.z,r),c.y=r<1?F(o,0,r*r)+Math.sin(r*Math.PI)*.35:0,c.rz=(1-r)*4.2-l*.1,c.rx=(1-r)*this.side*3+this.side*.1+l*.03,c.sy=f*d,c.sx=c.sz=f/Math.sqrt(d),this.j(`lid`).rz=-(.1+i*.34+u*.16),this.j(`slipper`).rx=Math.sin(this.clock)*.02+l*.2,this.j(`slipper`).rz=u*.3,l8.forEach((e,t)=>{let n=this.j(e);n.hidden=!this.hasLanded||i<t*.33-.01,n.rz=-u*.2,n.rx=l*.15}),this.pose.solve()}submit(){super.submit()}mark(e){this.hasLanded&&this.burstFor<0&&e.shade(this.x,0,this.z,this.footprint)}},f8=new URL(`accordion-E3OgtDec.glb`,import.meta.url).href,p8=new URL(`alphorn-DXLoIGKL.glb`,import.meta.url).href,m8=new URL(`amp-cv56jWGH.glb`,import.meta.url).href,h8=new URL(`bagpipes-G_7uh08q.glb`,import.meta.url).href,g8=new URL(`banjo-Cn9qmMzw.glb`,import.meta.url).href,_8=new URL(`banjolele-5u25x0TF.glb`,import.meta.url).href,v8=new URL(`bassdrum-Citiek0B.glb`,import.meta.url).href,y8=new URL(`bather-DlbfLG2C.glb`,import.meta.url).href,b8=new URL(`bedsled-VKJ3u0eJ.glb`,import.meta.url).href,x8=new URL(`bignan-Dr1h4SaL.glb`,import.meta.url).href,S8=new URL(`blanket-BJd5jbKY.glb`,import.meta.url).href,C8=new URL(`bolster-BkZDLhkU.glb`,import.meta.url).href,w8=new URL(`bouncer-B59oyrai.glb`,import.meta.url).href,T8=new URL(`bugle-D0h4AUxq.glb`,import.meta.url).href,E8=new URL(`buried-DytV-5Af.glb`,import.meta.url).href,ex=new URL(`cannon--6UAbKZS.glb`,import.meta.url).href,tx=new URL(`caryatid-t6Lh6fGG.glb`,import.meta.url).href,nx=new URL(`casserole-CwxPALo1.glb`,import.meta.url).href,rx=new URL(`chair-mV7dqTow.glb`,import.meta.url).href,ix=new URL(`chord-CEOpNRKb.glb`,import.meta.url).href,ax=new URL(`combpaper-BNsbZJ9z.glb`,import.meta.url).href,ox=new URL(`commuter-Bv-i4Cs4.glb`,import.meta.url).href,sx=new URL(`conga-Wh9HFNjN.glb`,import.meta.url).href,cx=new URL(`cornet-B1hUyM2n.glb`,import.meta.url).href,lx=new URL(`cowbell-Cjx_QMVS.glb`,import.meta.url).href,ux=new URL(`crook-CsK3jhyH.glb`,import.meta.url).href,dx=new URL(`crossword-C4CUaqd5.glb`,import.meta.url).href,fx=new URL(`crumb-B1bc3_8w.glb`,import.meta.url).href,px=new URL(`cymbals-DM4_LhQQ.glb`,import.meta.url).href,mx=new URL(`dinnerbell-E6v3p370.glb`,import.meta.url).href,hx=new URL(`doublebass-DLcZrcZi.glb`,import.meta.url).href,gx=new URL(`duet-Blz8LNJZ.glb`,import.meta.url).href,_x=new URL(`duvet-BSyu3sXj.glb`,import.meta.url).href,vx=new URL(`earplugs-DI65TLq6.glb`,import.meta.url).href,yx=new URL(`egg-DxXyIdl3.glb`,import.meta.url).href,bx=new URL(`feather-BOJ1LJ7N.glb`,import.meta.url).href,xx=new URL(`flag-DtuhheSp.glb`,import.meta.url).href,Sx=new URL(`floorpiano-CmIT7hsP.glb`,import.meta.url).href,Cx=new URL(`flute-Cl4qh_qg.glb`,import.meta.url).href,wx=new URL(`gondola-prKWSBOe.glb`,import.meta.url).href,Tx=new URL(`gong-BpjGUQPv.glb`,import.meta.url).href,Ex=new URL(`goose-DsgqY9yW.glb`,import.meta.url).href,e5=new URL(`gramophone-A-wSHWup.glb`,import.meta.url).href,t5=new URL(`greatcoat-BkcRCDJQ.glb`,import.meta.url).href,n5=new URL(`harp-W-wPxdeL.glb`,import.meta.url).href,r5=new URL(`hats-CY6FiTr1.glb`,import.meta.url).href,i5=new URL(`headboard-hh-cj-WW.glb`,import.meta.url).href,a5=new URL(`heavysleeper-B79ugTho.glb`,import.meta.url).href,o5=new URL(`high-jEaEVRwl.glb`,import.meta.url).href,s5=new URL(`ida-Y0lp1kua.glb`,import.meta.url).href,c5=new URL(`inspector-K2pnE_6X.glb`,import.meta.url).href,l5=new URL(`jogger-1a6CV_ot.glb`,import.meta.url).href,u5=new URL(`kazoo-CJ4ORv9g.glb`,import.meta.url).href,d5=new URL(`lantern-DFq07xjv.glb`,import.meta.url).href,f5=new URL(`librarian-DNJnUk2P.glb`,import.meta.url).href,p5=new URL(`loud-CAuALEe6.glb`,import.meta.url).href,m5=new URL(`luggage-BQ4Z7eTI.glb`,import.meta.url).href,h5=new URL(`lullaby-Dwbw9mGG.glb`,import.meta.url).href,g5=new URL(`mallet-KH0AC3CN.glb`,import.meta.url).href,_5=new URL(`matron-CuQFE57_.glb`,import.meta.url).href,v5=new URL(`milkman-DL4Wv2Ut.glb`,import.meta.url).href,y5=new URL(`mirror-oPAa0i33.glb`,import.meta.url).href,b5=new URL(`moon-eoYTTaY5.glb`,import.meta.url).href,x5=new URL(`musicbox-pfLRKx4t.glb`,import.meta.url).href,S5=new URL(`neighbour-BRDkXLEr.glb`,import.meta.url).href,C5=new URL(`nightengine-CG6PumZ0.glb`,import.meta.url).href,w5=new URL(`nipper-CRxdZwJj.glb`,import.meta.url).href,T5=new URL(`note-XOY_KfSp.glb`,import.meta.url).href,E5=new URL(`oldflats-DdE3TkHF.glb`,import.meta.url).href,e7=new URL(`organ-U3dRkhpR.glb`,import.meta.url).href,t7=new URL(`overdue-B-NdYmzG.glb`,import.meta.url).href,n7=new URL(`oversleeper-CY0r_up3.glb`,import.meta.url).href,r7=new URL(`owl-BCf6uDdy.glb`,import.meta.url).href,i7=new URL(`panpipes-zWF47Q9u.glb`,import.meta.url).href,a7=new URL(`paper-FBjh9Ik7.glb`,import.meta.url).href,o7=new URL(`parachute-DDtmzxZN.glb`,import.meta.url).href,s7=new URL(`pedalo-gGsqE6Xa.glb`,import.meta.url).href,c7=new URL(`pen-BdtwWQ6K.glb`,import.meta.url).href,l7=new URL(`phantom-NXtmqSqk.glb`,import.meta.url).href,u7=new URL(`piano-DV6t8_ra.glb`,import.meta.url).href,d7=new URL(`piccolo-CvZMnFtq.glb`,import.meta.url).href,f7=new URL(`pick-CeoQzteN.glb`,import.meta.url).href,p7=new URL(`pigeon-J1RAX5iZ.glb`,import.meta.url).href,m7=new URL(`pillow-BbGx5Bw4.glb`,import.meta.url).href,h7=new URL(`pillowfighter-W_izKUiu.glb`,import.meta.url).href,g7=new URL(`pint-ByL90CbI.glb`,import.meta.url).href,_7=new URL(`pluck-8kcI8QT8.glb`,import.meta.url).href,v7=new URL(`pointlever-BYqGuunT.glb`,import.meta.url).href,y7=new URL(`poster-CyLwLEvG.glb`,import.meta.url).href,b7=new URL(`postman-Cho2Wemr.glb`,import.meta.url).href,x7=new URL(`potty-DwiQ-Rcp.glb`,import.meta.url).href,S7=new URL(`ring-CYEXJTac.glb`,import.meta.url).href,C7=new URL(`saxophone-B1bFA38A.glb`,import.meta.url).href,w7=new URL(`secondfiddle-lIAqIe8u.glb`,import.meta.url).href,T7=new URL(`sheep-DsWdlQM7.glb`,import.meta.url).href,E7=new URL(`skyline-B2GRE6if.glb`,import.meta.url).href,e9=new URL(`sleeper-CfgdI32S.glb`,import.meta.url).href,t9=new URL(`slipper-C1zfzi5U.glb`,import.meta.url).href,n9=new URL(`snoozer-QXe5egF9.glb`,import.meta.url).href,r9=new URL(`snorer-CGcTu17E.glb`,import.meta.url).href,i9=new URL(`snowbank-qvFQvIYM.glb`,import.meta.url).href,a9=new URL(`sock-C-089y80.glb`,import.meta.url).href,o9=new URL(`sousaphone-CdUuvM9B.glb`,import.meta.url).href,s9=new URL(`statuary-DJFABmS1.glb`,import.meta.url).href,c9=new URL(`stool-BWnV99AC.glb`,import.meta.url).href,l9=new URL(`stork-DUVGrbk4.glb`,import.meta.url).href,u9=new URL(`suitcase-Be4-ErL_.glb`,import.meta.url).href,d9=new URL(`sun-ClNBurF_.glb`,import.meta.url).href,f9=new URL(`swanee-CqvIOT6O.glb`,import.meta.url).href,p9=new URL(`tambourine-DLU9ct2I.glb`,import.meta.url).href,m9=new URL(`theremin-CAAANp_N.glb`,import.meta.url).href,h9=new URL(`thundersheet-BPDk3GdI.glb`,import.meta.url).href,g9=new URL(`timpani-BOi2cBzT.glb`,import.meta.url).href,_9=new URL(`toast-dwn3qBce.glb`,import.meta.url).href,v9=new URL(`toot-DfUNLtzk.glb`,import.meta.url).href,y9=new URL(`toothfairy-D2aBbumh.glb`,import.meta.url).href,b9=new URL(`trapdoor-CZMr4DKm.glb`,import.meta.url).href,x9=new URL(`triangle-ge5uUN8O.glb`,import.meta.url).href,S9=new URL(`trombone-BfraJmYe.glb`,import.meta.url).href,C9=new URL(`tuba-nkxDAu6J.glb`,import.meta.url).href,w9=new URL(`tuckers-By1dnYH7.glb`,import.meta.url).href,T9=new URL(`ukulele-RKSkaZIf.glb`,import.meta.url).href,E9=new URL(`umbrella-B1j4XS2s.glb`,import.meta.url).href,eS=new URL(`waitingdog-p2EXqMvj.glb`,import.meta.url).href,tS=new URL(`warden-D4NmZhRG.glb`,import.meta.url).href,nS=new URL(`washing-uG8NJUu5.glb`,import.meta.url).href,rS=new URL(`wineglasses-BSUajWTH.glb`,import.meta.url).href,iS=new URL(`wound-8EWVmXQ6.glb`,import.meta.url).href,aS=new URL(`zed-CFR7IBmc.glb`,import.meta.url).href,oS=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),sS={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function lS(e,t){let n=new DataView(e).getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),i=20+n+8,a=new Map,o=n=>{let o=a.get(n);if(o)return o;let s=r.bufferViews[n],c=s.extensions?.EXT_meshopt_compression,l;if(c){if(!t)throw Error(`This file is packed and needs a decoder`);let n=new Uint8Array(c.count*c.byteStride);t(n,c.count,c.byteStride,new Uint8Array(e,i+c.byteOffset,c.byteLength),c.mode),l=n.buffer}else{let t=i+(s.byteOffset??0);l=e.slice(t,t+s.byteLength)}return a.set(n,l),l},s=e=>{let t=r.accessors[e],n=cS[t.type];return{array:new sS[t.componentType](o(t.bufferView),0,t.count*n),width:n,normalized:t.normalized??!1}},c=r.nodes[0],{primitives:l}=r.meshes[c.mesh];return{name:c.name,extras:c.extras??{},attributes:Object.fromEntries(Object.entries(l[0].attributes).map(([e,t])=>[e,s(t)])),levels:l.map(e=>s(e.indices).array)}}var uS={cymbals:{as:`gramophone`,colour:[1,.75,.25]},triangle:{as:`cornet`,colour:[.75,.8,.9],size:.62},musicbox:{as:`gramophone`,colour:[1,.45,.7],size:.9},duet:{as:`cornet`,colour:[1,.45,.1],size:1.12},kazoo:{as:`cornet`,colour:[.2,.85,.4],size:.66},ukulele:{as:`gramophone`,colour:[.95,.6,.2],size:.8},accordion:{as:`bassdrum`,colour:[.75,.1,.15],size:.95},flute:{as:`cornet`,colour:[.65,.85,1],size:.85},theremin:{as:`gramophone`,colour:[.4,.25,.9]},gong:{as:`bassdrum`,colour:[1,.7,.2],size:1.08},cannon:{as:`tuba`,colour:[.16,.17,.2]},pedalo:{as:`bassdrum`,colour:[.2,.8,.9],size:.55},panpipes:{as:`cornet`,colour:[.75,.6,.25],size:1.15},floorpiano:{as:`gramophone`,colour:[.9,.9,.95],size:.45},bagpipes:{as:`tuba`,colour:[.15,.5,.28],size:.92},amp:{as:`gramophone`,colour:[.2,.2,.24],size:1.05},trombone:{as:`cornet`,colour:[1,.8,.15],size:1.2},doublebass:{as:`bassdrum`,colour:[.55,.25,.1],size:1.25},timpani:{as:`bassdrum`,colour:[.85,.42,.22]},banjo:{as:`gramophone`,colour:[.9,.8,.6],size:.95},organ:{as:`tuba`,colour:[.5,.32,.16],size:1.15},alphorn:{as:`tuba`,colour:[.75,.5,.25],size:1.2},combpaper:{as:`kazoo`,colour:[.75,.55,.32],size:1.05},bugle:{as:`cornet`,colour:[.95,.7,.2],size:.85},flag:{as:`sleeper`,colour:[.95,.95,1],size:1.04},bouncer:{as:`pillow`,colour:[.45,.65,.95]},crossword:{as:`pillow`,colour:[.8,.76,.62],size:.98},headboard:{as:`potty`,colour:[.5,.28,.14],size:1.06},jogger:{as:`potty`,colour:[.2,.8,.65]},conga:{as:`sleeper`,colour:[1,.5,.15],size:1.05},librarian:{as:`potty`,colour:[.42,.3,.5],size:.98},bather:{as:`potty`,colour:[.3,.6,.9]},snorer:{as:`pillow`,colour:[.65,.85,1]},toothfairy:{as:`potty`,colour:[1,.7,.85],size:.92},neighbour:{as:`potty`,colour:[.6,.45,.25]},bedsled:{as:`pillow`,colour:[.7,.2,.2],size:1.4},pillowfighter:{as:`pillow`,colour:[.95,.6,.75]},bignan:{as:`potty`,colour:[.55,.35,.65],size:1.65},nipper:{as:`sleeper`,colour:[1,.85,.35],size:.62},ida:{as:`potty`,colour:[.45,.12,.3],size:2.3},warden:{as:`inspector`,colour:[.12,.13,.17],size:1.05},matron:{as:`librarian`,colour:[.85,.92,1],size:1.12},tuckers:{as:`sleeper`,colour:[.85,.9,1],size:1.03}},dS=hS(Object.assign({"../../../assets/models/accordion.glb":f8,"../../../assets/models/alphorn.glb":p8,"../../../assets/models/amp.glb":m8,"../../../assets/models/bagpipes.glb":h8,"../../../assets/models/banjo.glb":g8,"../../../assets/models/banjolele.glb":_8,"../../../assets/models/bassdrum.glb":v8,"../../../assets/models/bather.glb":y8,"../../../assets/models/bedsled.glb":b8,"../../../assets/models/bignan.glb":x8,"../../../assets/models/blanket.glb":S8,"../../../assets/models/bolster.glb":C8,"../../../assets/models/bouncer.glb":w8,"../../../assets/models/bugle.glb":T8,"../../../assets/models/buried.glb":E8,"../../../assets/models/cannon.glb":ex,"../../../assets/models/caryatid.glb":tx,"../../../assets/models/casserole.glb":nx,"../../../assets/models/chair.glb":rx,"../../../assets/models/chord.glb":ix,"../../../assets/models/combpaper.glb":ax,"../../../assets/models/commuter.glb":ox,"../../../assets/models/conga.glb":sx,"../../../assets/models/cornet.glb":cx,"../../../assets/models/cowbell.glb":lx,"../../../assets/models/crook.glb":ux,"../../../assets/models/crossword.glb":dx,"../../../assets/models/crumb.glb":fx,"../../../assets/models/cymbals.glb":px,"../../../assets/models/dinnerbell.glb":mx,"../../../assets/models/doublebass.glb":hx,"../../../assets/models/duet.glb":gx,"../../../assets/models/duvet.glb":_x,"../../../assets/models/earplugs.glb":vx,"../../../assets/models/egg.glb":yx,"../../../assets/models/feather.glb":bx,"../../../assets/models/flag.glb":xx,"../../../assets/models/floorpiano.glb":Sx,"../../../assets/models/flute.glb":Cx,"../../../assets/models/gondola.glb":wx,"../../../assets/models/gong.glb":Tx,"../../../assets/models/goose.glb":Ex,"../../../assets/models/gramophone.glb":e5,"../../../assets/models/greatcoat.glb":t5,"../../../assets/models/harp.glb":n5,"../../../assets/models/hats.glb":r5,"../../../assets/models/headboard.glb":i5,"../../../assets/models/heavysleeper.glb":a5,"../../../assets/models/high.glb":o5,"../../../assets/models/ida.glb":s5,"../../../assets/models/inspector.glb":c5,"../../../assets/models/jogger.glb":l5,"../../../assets/models/kazoo.glb":u5,"../../../assets/models/lantern.glb":d5,"../../../assets/models/librarian.glb":f5,"../../../assets/models/loud.glb":p5,"../../../assets/models/luggage.glb":m5,"../../../assets/models/lullaby.glb":h5,"../../../assets/models/mallet.glb":g5,"../../../assets/models/matron.glb":_5,"../../../assets/models/milkman.glb":v5,"../../../assets/models/mirror.glb":y5,"../../../assets/models/moon.glb":b5,"../../../assets/models/musicbox.glb":x5,"../../../assets/models/neighbour.glb":S5,"../../../assets/models/nightengine.glb":C5,"../../../assets/models/nipper.glb":w5,"../../../assets/models/note.glb":T5,"../../../assets/models/oldflats.glb":E5,"../../../assets/models/organ.glb":e7,"../../../assets/models/overdue.glb":t7,"../../../assets/models/oversleeper.glb":n7,"../../../assets/models/owl.glb":r7,"../../../assets/models/panpipes.glb":i7,"../../../assets/models/paper.glb":a7,"../../../assets/models/parachute.glb":o7,"../../../assets/models/pedalo.glb":s7,"../../../assets/models/pen.glb":c7,"../../../assets/models/phantom.glb":l7,"../../../assets/models/piano.glb":u7,"../../../assets/models/piccolo.glb":d7,"../../../assets/models/pick.glb":f7,"../../../assets/models/pigeon.glb":p7,"../../../assets/models/pillow.glb":m7,"../../../assets/models/pillowfighter.glb":h7,"../../../assets/models/pint.glb":g7,"../../../assets/models/pluck.glb":_7,"../../../assets/models/pointlever.glb":v7,"../../../assets/models/poster.glb":y7,"../../../assets/models/postman.glb":b7,"../../../assets/models/potty.glb":x7,"../../../assets/models/ring.glb":S7,"../../../assets/models/saxophone.glb":C7,"../../../assets/models/secondfiddle.glb":w7,"../../../assets/models/sheep.glb":T7,"../../../assets/models/skyline.glb":E7,"../../../assets/models/sleeper.glb":e9,"../../../assets/models/slipper.glb":t9,"../../../assets/models/snoozer.glb":n9,"../../../assets/models/snorer.glb":r9,"../../../assets/models/snowbank.glb":i9,"../../../assets/models/sock.glb":a9,"../../../assets/models/sousaphone.glb":o9,"../../../assets/models/statuary.glb":s9,"../../../assets/models/stool.glb":c9,"../../../assets/models/stork.glb":l9,"../../../assets/models/suitcase.glb":u9,"../../../assets/models/sun.glb":d9,"../../../assets/models/swanee.glb":f9,"../../../assets/models/tambourine.glb":p9,"../../../assets/models/theremin.glb":m9,"../../../assets/models/thundersheet.glb":h9,"../../../assets/models/timpani.glb":g9,"../../../assets/models/toast.glb":_9,"../../../assets/models/toot.glb":v9,"../../../assets/models/toothfairy.glb":y9,"../../../assets/models/trapdoor.glb":b9,"../../../assets/models/triangle.glb":x9,"../../../assets/models/trombone.glb":S9,"../../../assets/models/tuba.glb":C9,"../../../assets/models/tuckers.glb":w9,"../../../assets/models/ukulele.glb":T9,"../../../assets/models/umbrella.glb":E9,"../../../assets/models/waitingdog.glb":eS,"../../../assets/models/warden.glb":tS,"../../../assets/models/washing.glb":nS,"../../../assets/models/wineglasses.glb":rS,"../../../assets/models/wound.glb":iS,"../../../assets/models/zed.glb":aS})),fS=hS(Object.assign({"../cast/accordion.ts":()=>N(()=>import(`./accordion-DBeXTLod.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/alphorn.ts":()=>N(()=>import(`./alphorn-Qm3oBybq.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/amp.ts":()=>N(()=>import(`./amp-Cj_Npwk2.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bagpipes.ts":()=>N(()=>import(`./bagpipes-Bd7-tclX.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/banjo.ts":()=>N(()=>import(`./banjo-BzrIcATw.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bassdrum.ts":()=>N(()=>import(`./bassdrum-BAbHGZF7.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bather.ts":()=>N(()=>import(`./bather-Db9IksaT.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bedsled.ts":()=>N(()=>import(`./bedsled-DaUo3rM6.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bignan.ts":()=>N(()=>import(`./bignan-BDOlnPit.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bouncer.ts":()=>N(()=>import(`./bouncer-Cg65ECT_.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/bugle.ts":()=>N(()=>import(`./bugle-y6fAsjcN.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/cannon.ts":()=>N(()=>import(`./cannon-c8X6rGCG.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/combpaper.ts":()=>N(()=>import(`./combpaper-B_udxzjn.js`).then(e=>()=>e.default),__vite__mapDeps([0,1,2]),import.meta.url),"../cast/commuter.ts":()=>N(()=>import(`./commuter-Ccuj9EBJ.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/conga.ts":()=>N(()=>import(`./conga-OvuXpvGO.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/cornet.ts":()=>N(()=>import(`./cornet-C_92dKbb.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/crossword.ts":()=>N(()=>import(`./crossword-BnKeGP86.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/cymbals.ts":()=>N(()=>import(`./cymbals-wYN_SM2d.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/dinnerbell.ts":()=>N(()=>import(`./dinnerbell-oOd95LB3.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/doublebass.ts":()=>N(()=>import(`./doublebass-1HunIP72.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/duet.ts":()=>N(()=>import(`./duet-Dw42N2qW.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/duvet.ts":()=>N(()=>import(`./duvet-C5oz17ac.js`).then(e=>()=>e.default),__vite__mapDeps([3,1,2]),import.meta.url),"../cast/earplugs.ts":()=>N(()=>import(`./earplugs-DdPaLZWe.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/flag.ts":()=>N(()=>import(`./flag-Dnz9Fzj7.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/floorpiano.ts":()=>N(()=>import(`./floorpiano-ldrlM61p.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/flute.ts":()=>N(()=>import(`./flute-DxEHJHyT.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/gong.ts":()=>N(()=>import(`./gong-DctG8a_O.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/goose.ts":()=>N(()=>import(`./goose-C8847Iqo.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/gramophone.ts":()=>N(()=>import(`./gramophone-DgJ4FqqV.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/harp.ts":()=>N(()=>import(`./harp-e3pF3xQG.js`).then(e=>()=>e.default),__vite__mapDeps([4,1,2]),import.meta.url),"../cast/headboard.ts":()=>N(()=>import(`./headboard-BHw7mglV.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/heavysleeper.ts":()=>N(()=>import(`./heavysleeper-CEqs_qAk.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/ida.ts":()=>N(()=>import(`./ida-D56D0AcY.js`).then(e=>()=>e.default),__vite__mapDeps([5,1,2]),import.meta.url),"../cast/inspector.ts":()=>N(()=>import(`./inspector-2MQO2IbX.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/jogger.ts":()=>N(()=>import(`./jogger-_gMhTcVK.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/kazoo.ts":()=>N(()=>import(`./kazoo-DeTYD3tP.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/librarian.ts":()=>N(()=>import(`./librarian-B8THfyj4.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/luggage.ts":()=>N(()=>import(`./luggage-D9zsjq_P.js`).then(e=>()=>e.default),__vite__mapDeps([6,1,2]),import.meta.url),"../cast/matron.ts":()=>N(()=>import(`./matron-BvgOaCPF.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/milkman.ts":()=>N(()=>import(`./milkman-Ddf8w2C7.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/musicbox.ts":()=>N(()=>import(`./musicbox-BMQsLx2o.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/neighbour.ts":()=>N(()=>import(`./neighbour-BZlPNRIV.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/nipper.ts":()=>N(()=>import(`./nipper-07weHijJ.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/organ.ts":()=>N(()=>import(`./organ-D3vshs-E.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/panpipes.ts":()=>N(()=>import(`./panpipes-C7ujWsVL.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/pedalo.ts":()=>N(()=>import(`./pedalo-c0Md4jl_.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/piccolo.ts":()=>N(()=>import(`./piccolo-DWqd2cME.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/pillow.ts":()=>N(()=>import(`./pillow-r4kHTaRL.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/pillowfighter.ts":()=>N(()=>import(`./pillowfighter-CtupclBI.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/postman.ts":()=>N(()=>import(`./postman-PKi6a5sO.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/potty.ts":()=>N(()=>import(`./potty-BbXjQD97.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/saxophone.ts":()=>N(()=>import(`./saxophone-Dif4Nh3b.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/secondfiddle.ts":()=>N(()=>import(`./secondfiddle-D1jB5REl.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/sheep.ts":()=>N(()=>import(`./sheep-Cw9HKQLh.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/sleeper.ts":()=>N(()=>import(`./sleeper-IeXK2baq.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/snoozer.ts":()=>N(()=>import(`./snoozer-C8GI7vnG.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/snorer.ts":()=>N(()=>import(`./snorer-DquV_ayV.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/sousaphone.ts":()=>N(()=>import(`./sousaphone-DS3d2nm8.js`).then(e=>()=>e.default),__vite__mapDeps([7,1,2]),import.meta.url),"../cast/swanee.ts":()=>N(()=>import(`./swanee-B1xr5WHH.js`).then(e=>()=>e.default),__vite__mapDeps([8,1,2]),import.meta.url),"../cast/tambourine.ts":()=>N(()=>import(`./tambourine-yPaRq2nI.js`).then(e=>()=>e.default),__vite__mapDeps([9,1,2]),import.meta.url),"../cast/theremin.ts":()=>N(()=>import(`./theremin-DlhFBr4W.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/thundersheet.ts":()=>N(()=>import(`./thundersheet-DWmp9NdW.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/timpani.ts":()=>N(()=>import(`./timpani-CW8KbW5q.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/toothfairy.ts":()=>N(()=>import(`./toothfairy-BJwNFqbw.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/triangle.ts":()=>N(()=>import(`./triangle-D5iIdED-.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/trombone.ts":()=>N(()=>import(`./trombone-C9a32BAo.js`).then(e=>()=>e.default),__vite__mapDeps([10,1,2]),import.meta.url),"../cast/tuba.ts":()=>N(()=>import(`./tuba-CLGuBetN.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/tuckers.ts":()=>N(()=>import(`./tuckers--RORqjK9.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/ukulele.ts":()=>N(()=>import(`./ukulele-Dlqwxspz.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/umbrella.ts":()=>N(()=>import(`./umbrella-CcuDaDFF.js`).then(e=>()=>e.default),[],import.meta.url),"../cast/warden.ts":()=>N(()=>import(`./warden-C5R2iOsO.js`).then(e=>()=>e.default),__vite__mapDeps([11,1,2]),import.meta.url),"../cast/wineglasses.ts":()=>N(()=>import(`./wineglasses-BJn47yyf.js`).then(e=>()=>e.default),[],import.meta.url)})),pS=e=>[...e].flatMap(e=>dS.get(e)??[]),mS=async(e,t)=>{let n=fS.get(e);return n&&m(n,t)};function hS(e){return new Map(Object.entries(e).map(([e,t])=>[/([\w-]+)\.\w+$/.exec(e)[1],t]))}var gS=class{crowds=new Map;joined=()=>{};left=()=>{};actings=new Map;loading=new Map;light;constructor(e){this.light=e}model(e){return this.crowds.get(e)??null}async load(e){await oS.ready,await Promise.all([...new Set([...e].map(e=>this.hasOwn(e)?e:uS[e]?.as??e))].map(e=>this.fetch(e)))}wish(e){return O(`model ${e}`,()=>this.load([e]))}hasOwn(e){return dS.has(e)&&(fS.has(e)||!(e in uS))}fetch(e){let t=dS.get(e);if(!t)return Promise.resolve();let n=this.loading.get(e);if(n)return n.arriving;let r=new AbortController,{signal:a}=r,o=Promise.all([i(t,{owner:a}),mS(e,a)]).then(([t,n])=>{a.throwIfAborted(),n&&this.actings.set(e,n);let r=new fv(lS(t,oS.decodeGltfBuffer),this.light);this.crowds.set(e,r),this.joined(e,r)});return this.loading.set(e,{arriving:o,call:r}),o.catch(()=>{this.loading.get(e)?.call===r&&this.loading.delete(e)}),o}keepOnly(e){for(let[t,{call:n}]of this.loading)e.has(t)||(this.loading.delete(t),n.abort());for(let[t,n]of this.crowds)e.has(t)||(this.crowds.delete(t),this.left(n),n.dispose())}isPlayedBy(e,t){return this.partOf(e)?.model===t}partOf(e){let t=this.crowds.get(e),n=this.actings.get(e);if(t&&n)return{model:t,acting:n,size:1,colour:null};let r=this.hasOwn(e)?void 0:uS[e],i=r&&this.crowds.get(r.as),a=r&&this.actings.get(r.as);return i&&a?{model:i,acting:a,size:r.size??1,colour:r.colour}:(this.wish(e),null)}player(e,t){let n=this.partOf(e);if(!n||!(`plays`in n.acting))return null;let r=this.dressed(new T2(n.model,n.acting,t),n);return r.dressings=()=>this.model(`wound`),r.bedding=()=>this.model(`blanket`),r}neighbour(e,t){let n=this.partOf(e);if(!n||!(`sleepwalks`in n.acting))return null;let r=this.dressed(new t8(n.model,n.acting,t),n);return r.washing=()=>this.model(`washing`),r.parachute=()=>this.model(`parachute`),r}dressed(e,{size:t,colour:n}){return e.scale=t,e.standInFor=n,n&&e instanceof T2?(e.dress.tint.setRGB(...n),e.dress.tinted=.82):n&&(e.dress.cloth=e.dress.cloth.clone().setRGB(...n),e.dress.cap=e.dress.cloth),e}},_S=12,vS=new WeakMap,yS=1.3,bS=1.55,xS=new J(1,0,0),SS=.35,CS=1e-6,wS={x:4.5,lane:2.5},TS=ti.degToRad,ES={first:!1,last:!1},eC=.72,tC={first:-1.7,apart:1.55,half:2.05},nC={everybody:e=>rC([17,24],[.6,0,.4],[12.4,6.7,e-.4]),him:e=>rC([17,24],[9.6,.9,.4],[12.4,6.7,e-.4]),houses:(e,t)=>({wide:{yaw:-12,pitch:[25,25],from:[-2.1,0,-.7],to:[13.7,5.7,e-.5]},tall:{yaw:-8,pitch:[24,24],from:[tC.first+t*tC.apart-tC.half,0,-.8],to:[tC.first+t*tC.apart+tC.half,3.6,.8]}}),sea:e=>({wide:{yaw:-24,pitch:[19,19],from:[-1.9,0,-.6],to:[13.8,5.8,e-1]},tall:{yaw:-74,pitch:[21,21],from:[.6,0,-.4],to:[12,6.6,e-.8]}}),choir:e=>({wide:{yaw:-76,pitch:[13,13],from:[3.2,.2,.7],to:[12.4,6.6,e-.7]},tall:{yaw:-90,pitch:[17,17],from:[2.2,.2,.3],to:[12.4,6.8,e-.3]}}),aloft:e=>({wide:{yaw:-40,pitch:[16,16],from:[-2.7,-.3,-.9],to:[10.4,8.7,e+1]},tall:{yaw:-84,pitch:[18,18],from:[-2.5,0,-.5],to:[14,11,e+.35]}})},rC=(e,t,n)=>({wide:{yaw:-70,pitch:[e[0],e[0]],from:t,to:n},tall:{yaw:-90,pitch:[e[1],e[1]],from:t,to:n}});function iC(e,t,n,r,i,a,o,s=ES,c=0,l=0){let u=n*$,d=s.first?eC*$:0,f=s.last?eC*$:0;switch(e.at){case`field`:return t===`wide`?{yaw:0,pitch:[41,48],likes:47,distance:40,from:[-2.36,0,.1-d],to:o?[10.7,1.6,u+.06+f]:[Math.max(9.55,l),bS+c,u+.06+f],above:.8}:{yaw:-90,pitch:[44,62],likes:50,distance:46,from:[-1.25,0,-.03-d],to:o?[10.4,2.7,u+.03+f]:[9.7,yS+c,u+.03+f],above:.3};case`queue`:return i?{...i,distance:34,from:[9.3,0,t===`wide`?.2:-.1],to:[13.4,i.over,u],above:.5}:t===`wide`?{yaw:14,pitch:[27,33],distance:34,from:[9.2,0,.2],to:[13.7,1.6,u-.2],above:.6}:{yaw:-78,pitch:[32,42],distance:34,from:[9.4,0,-.1],to:[13.4,1.6,u+.1],above:.5};case`title`:{if(!a)return iC({at:`field`},t,n,r,i,a,o);let{yaw:s,pitch:c,from:l,to:u,fills:d,at:f}=(e.overslept?a.overslept??a:a)[t];return{yaw:s,pitch:[c,c],distance:22,from:l,to:u,above:.5,fills:d,aside:f}}case`bedtime`:return{yaw:-14,pitch:[21,21],distance:22,from:[-3.05,.25,u/2-.5],to:[-.75,2.05,u/2+.75],above:.5};case`doorstep`:return{yaw:-20,pitch:[24,24],distance:20,from:[-2.5,0,u/2-.35],to:[-.75,1.55,u/2+1.05],above:.5};case`entrance`:return t===`wide`?{yaw:-16,pitch:[17,17],distance:30,from:[7.7,.7,.6],to:[11.3,3.6,u-1.4],above:.5}:{yaw:-84,pitch:[16,16],distance:30,from:[8.4,.3,.5],to:[9.6,3.7,u-.5],above:.5};case`farewell`:return t===`wide`?{yaw:-30,pitch:[20,20],distance:30,from:[6.6,.2,1.7],to:[8.7,3.8,u-1.6],above:.5}:{yaw:-88,pitch:[24,24],distance:32,from:[6.4,.3,.85],to:[9,3.7,u-.85],above:.5};case`sunrise`:return{...nC[e.sees??`everybody`](u,e.house??0)[t],distance:32,above:.5};case`goodnight`:case`breakfast`:return t===`wide`?{yaw:0,pitch:[25,27],distance:26,from:[-.55,0,.9],to:[10.2,3.6,6.7],above:.5}:{yaw:0,pitch:[33,37],distance:30,from:[1.55,0,.6],to:[7.45,3,10.4],above:.5};case`portrait`:return{yaw:0,pitch:[15,15],distance:12,from:[wS.x-r*.52,0,wS.lane*$],to:[wS.x+r*.52,r*1.06,wS.lane*$],above:.5}}}var aC=wS,oC=class{camera=new vf;view=`wide`;tremble=new q;air=0;lean=0;frame={width:1,height:1,dpr:1,free:{x:0,y:0,width:1,height:1}};shot={at:`title`};lanes=5;huge=!1;beside=ES;queue;asleep;title;showsTo=0;breath=0;subject=1.4;now={yaw:0,pitch:TS(40),distance:46,x:4.5,y:0,z:3,scale:.01};start={...this.now};goal={...this.now};gliding=1;seconds=1;centre=new q;ray=new lp;point=new J;resize(e){let t=e.height>e.width?`tall`:`wide`,n=t!==this.view||this.frame.width<2;this.frame=e,this.view=t,this.head(n?0:.35)}expect(e,t,n=ES){(e!==this.lanes||t!==this.huge||n.first!==this.beside.first||n.last!==this.beside.last)&&(this.lanes=e,this.huge=t,this.beside=n,this.head(0))}allow(e){Math.abs(e-this.air)<.004||(this.air=e,this.shot.at===`field`&&(this.gliding>=1?this.head(0):this.goal=this.fit(this.framing)))}compose(e){this.queue=e.queue,this.asleep=e.asleep,this.showsTo!==(e.showsTo??0)&&(this.showsTo=e.showsTo??0,this.head(0)),this.title=e.title??this.title,(this.shot.at===`queue`||this.shot.at===`title`)&&this.head(0)}show(e,t,n=this.subject){this.shot=e,this.subject=n,this.head(t)}get at(){return this.shot}get isGliding(){return this.gliding<1}get laneCount(){return this.lanes}get facing(){let{elements:e}=this.camera.matrixWorld;return Math.atan2(-e[10],e[8])}travel(e,t,n){let r=this.fit(e),i=this.fit(t),a={...r};for(let e of Object.keys(i))a[e]+=(i[e]-r[e])*n;this.now=this.goal=a,this.gliding=1}closeUp(e,t,n,r){let i=(t+.5)*$;this.now=this.goal=this.fit({yaw:this.view===`wide`?0:-90,pitch:this.view===`wide`?[43,43]:[55,55],distance:30,from:[e-(this.view===`wide`?n/2:0),0,i-(this.view===`wide`?0:n/2)],to:[e+(this.view===`wide`?n/2:0),r,i+(this.view===`wide`?0:n/2)],above:.5}),this.gliding=1}room=null;makeRoom(e){let{free:t}=this.frame,n=1-Math.exp(-e*3.2);if(this.shot.at!==`breakfast`){this.room=null;return}if(!this.room){this.room={...t};return}let r=this.room,i=(e,t)=>Math.abs(t-e)<.5?t:e+(t-e)*n;this.room={x:i(r.x,t.x),y:i(r.y,t.y),width:i(r.width,t.width),height:i(r.height,t.height)}}jump(){this.room=null}get free(){return this.shot.at===`breakfast`&&this.room?this.room:this.shot.at===`farewell`||this.shot.at===`sunrise`?{x:0,y:0,width:this.frame.width,height:this.frame.height}:this.frame.free}get gaze(){return((this.shot.at===`queue`&&this.shot.asleep?this.asleep:void 0)??this.queue)?.[this.view]}get framing(){return iC(this.shot,this.view,this.lanes,this.subject,this.gaze,this.title,this.huge,this.beside,this.air,this.showsTo)}head(e){this.goal=this.fit(this.framing),this.start={...this.now},this.seconds=e,this.gliding=e>0?0:1,e<=0&&(this.now={...this.goal})}glide(e){if(this.makeRoom(e),this.breath+=e,this.gliding<1){this.gliding=Math.min(1,this.gliding+e/this.seconds);let t=this.gliding,n=t<.5?4*t**3:1-(2-2*t)**3/2;for(let e of Object.keys(this.goal))this.now[e]=this.start[e]+(this.goal[e]-this.start[e])*n}let{free:t,frame:{width:n,height:r}}=this,i=1-Math.exp(-e*(this.shot.at===`farewell`?.9:14)),a=t.x+t.width/2-n/2,o=t.y+t.height/2-r/2;this.gliding>=1||e===0?this.centre.set(a,o):this.centre.set(this.centre.x+(a-this.centre.x)*i,this.centre.y+(o-this.centre.y)*i),this.apply()}apply(){let{camera:e}=this,{width:t,height:n}=this.frame,r={...this.now};this.shot.at===`title`&&!this.shot.morning&&(r.yaw+=Math.sin(this.breath*.21)*.028,r.pitch+=Math.sin(this.breath*.16+1)*.008,r.scale*=1+Math.sin(this.breath*.13+2)*.018);let i=new J(r.x,r.y,r.z);e.position.copy(i).addScaledVector(sC(r),r.distance),e.up.set(0,1,0),e.lookAt(i),this.lean&&this.leanOver(),e.near=r.distance*.25,e.far=r.distance*3+20,e.fov=ti.radToDeg(2*Math.atan(n*r.scale/2/r.distance)),e.aspect=t/n,e.setViewOffset(t,n,-this.centre.x+this.tremble.x,-this.centre.y+this.tremble.y,t,n),e.updateMatrixWorld()}leanOver(){let{camera:e,lean:t}=this,n=new J(4.5,0,this.lanes*$/2),r=new ni().setFromAxisAngle(xS,-t);e.position.sub(n).applyQuaternion(r).add(n),e.quaternion.premultiply(r),e.rotateZ(t*(this.view===`wide`?.35:0))}fit(e){let{free:t}=this,n=e.likes??e.pitch[0],r=[];for(let n=e.pitch[0];n<=e.pitch[1];n++)r.push(cC(e,TS(n),t));let i=Math.min(...r.map(e=>e.scale))*1.01;return r.filter(e=>e.scale<=i).sort((e,t)=>Math.abs(e.pitch-TS(n))-Math.abs(t.pitch-TS(n)))[0]}get sight(){let{free:e,frame:{width:t,height:n}}=this,r=e=>e/t*2-1,i=e=>1-e/n*2;return{camera:this.camera,tile:this.tile,left:r(e.x),right:r(e.x+e.width),low:i(e.y+e.height),high:i(e.y)}}screenOf(e,t,n){return this.point.set(e,t,n*$).project(this.camera),{x:(this.point.x+1)/2*this.frame.width,y:(1-this.point.y)/2*this.frame.height}}floorAt(e,t){let n=this.groundAt(e,t);return!n||n.x<-.35||n.x>9+SS||n.z<-.35||n.z>this.lanes+SS?null:this.onField(n)}nearestFloorTo(e,t){let n=this.groundAt(e,t);return n&&this.onField(n)}onField({x:e,z:t}){let n=(e,t)=>Math.min(t-CS,Math.max(0,e));return{x:n(e,9),z:n(t,this.lanes)}}groundAt(e,t){let{width:n,height:r}=this.frame;this.ray.setFromCamera(new q(e/n*2-1,1-t/r*2),this.camera);let{origin:i,direction:a}=this.ray.ray;if(a.y>=0)return null;let o=-i.y/a.y;return{x:i.x+a.x*o,z:(i.z+a.z*o)/$}}get tile(){return 1/this.now.scale}},sC=({yaw:e,pitch:t})=>new J(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t));function cC(e,t,n){let r=TS(e.yaw),i=sC({yaw:r,pitch:t}),a=new J(Math.cos(r),0,-Math.sin(r)),o=i.clone().cross(a),s=[0,1,2,3,4,5,6,7].map(t=>new J(t&1?e.to[0]:e.from[0],t&2?e.to[1]:e.from[1],t&4?e.to[2]:e.from[2])),c=new J().addVectors(s[0],s[7]).multiplyScalar(.5),l=1;for(let t=0;t<6;t++){let t=1/0,r=-1/0,u=1/0,d=-1/0;for(let n of s){let s=n.clone().sub(c),l=e.distance/(e.distance-s.dot(i)),f=s.dot(a)*l,p=s.dot(o)*l;t=Math.min(t,f),r=Math.max(r,f),u=Math.min(u,p),d=Math.max(d,p)}l=Math.max((r-t)/n.width,(d-u)/n.height)/(e.fills??1);let f=n.height*l-(d-u);c.addScaledVector(a,(t+r)/2).addScaledVector(o,(u+d)/2+f*(e.above-.5))}return e.aside&&c.addScaledVector(a,-e.aside[0]*n.width*l).addScaledVector(o,-e.aside[1]*n.height*l),{yaw:r,pitch:t,distance:e.distance,x:c.x,y:c.y,z:c.z,scale:l}}var lC={feather:{life:3.6,leaves:.8,size:1,gravity:1,drag:2.6,bounce:0,rest:.015,tumble:9,flutter:.5},slipper:{life:4.5,leaves:.5,size:1,gravity:6,drag:.3,bounce:.42,rest:.05,tumble:13,flutter:0},sock:{life:3,leaves:.5,size:1.15,gravity:5,drag:.8,bounce:.2,rest:.04,tumble:11,flutter:.15,oneOf:[`sock0`,`sock1`,`sock2`]},zed:{life:2.2,leaves:.8,size:1.15,gravity:-.12,drag:.5,bounce:0,rest:0,tumble:.5,flutter:.25,faces:!0},toot:{life:.5,leaves:.3,size:.5,gravity:5,drag:1.5,bounce:.5,rest:.03,tumble:20,flutter:0},letter:{life:3.4,leaves:.6,size:1.35,gravity:3.2,drag:1.5,bounce:0,rest:.02,tumble:9,flutter:.7,model:`paper`,oneOf:[`square0`,`square1`,`square2`,`square3`,`square4`,`square4`,`square5`],flat:!0},score:{life:4.2,leaves:.6,size:1.3,gravity:2,drag:1.7,bounce:0,rest:.02,tumble:6,flutter:1.1,model:`paper`,oneOf:[`score0`,`score1`],flat:!0},croon:{life:2.6,leaves:1,size:1,gravity:-.2,drag:.75,bounce:0,rest:0,tumble:.35,flutter:.6,model:`toot`,tint:[.16,.2,1.05]},pardon:{life:1.9,leaves:.5,size:1.15,gravity:-.35,drag:.9,bounce:0,rest:0,tumble:.4,flutter:.5,model:`toot`,tint:[.55,.25,1.1]}},uC=90,dC=class extends hv{age=0;manner;shows;v;spin;angle;constructor(e,t,n,r,i){let a=lC[t];super(e.model(a.model??t),n),this.manner=a,this.shows=a.oneOf?a.oneOf[Math.floor(this.rnd()*a.oneOf.length)]:null,a.tint&&(this.dress.tint.setRGB(...a.tint),this.dress.tinted=.9),[this.x,this.y]=r,this.z=r[2]*$,this.v=i;let o=()=>(this.rnd()-.5)*this.manner.tumble;this.spin=[o(),o(),o()],this.angle=[o(),o(),o()]}step(e,t){let{v:n,manner:r}=this;this.age+=e,n[1]-=r.gravity*e;let i=Math.exp(-e*r.drag),a=r.flutter*Math.sin(this.age*5+this.clock);for(let e=0;e<3;e++)n[e]*=i;if(this.x+=(n[0]+a)*e,this.y+=n[1]*e,this.z+=(n[2]+a*.4)*e,this.y<r.rest){this.y=r.rest,n[1]=n[1]<-.6?n[1]*-r.bounce:0,n[0]*=.5,n[2]*=.5;for(let e=0;e<3;e++)this.spin[e]*=.45}for(let t=0;t<3;t++)this.angle[t]+=this.spin[t]*e;r.flat&&this.y<=r.rest&&this.lieDown(e);let o=this.stand(this.angle[1]+(r.faces?t:0)),s=this.crowd.rig.pivots[0];o.x-=s[0],o.y-=s[1],o.rx=this.angle[0],o.rz=this.angle[2],o.size(r.size*oe(P(this.age*10))*(1-I((this.age-r.life+r.leaves)/r.leaves))),this.shows&&(this.j(this.shows).hidden=!1),this.pose.solve()}lieDown(e){let t=1-Math.exp(-e*9),n=Math.PI/2+Math.round((this.angle[0]-Math.PI/2)/Math.PI)*Math.PI;this.angle[0]+=(n-this.angle[0])*t,this.angle[2]*=1-t,this.spin.fill(0)}},fC=class{alive=[];rnd=ce(.318);cast;constructor(e){this.cast=e}throw(e,t,n,r,i){let{model:a=e}=lC[e];if(!this.cast.model(a))return;let o=()=>this.rnd()-.5;for(let a=0;a<n&&this.alive.length<uC;a++)this.alive.push(new dC(this.cast,e,this.rnd(),[t[0]+o()*.14,t[1]+o()*.14,t[2]+o()*.12],[r[0]+o()*i,r[1]+o()*i,r[2]+o()*i]))}step(e,t){for(let n=this.alive.length-1;n>=0;n--)this.alive[n].step(e,t),this.alive[n].age>this.alive[n].manner.life&&this.alive.splice(n,1)}submit(){for(let e of this.alive)e.submit()}clear(){this.alive.length=0}},pC=224,mC=40,hC={shade:0,ring:1,target:2,hole:3,trapdoor:4,stripe:5,dial:6,foam:7,danger:8,slab:9,arrow:10,lead:11,eye:12,cast:13,pane:14,slipper:15,eyes:16,breath:17,sleepy:18,window:19,shutters:20},gC=`
in vec4 place; in vec4 size; in vec4 tone;
out vec2 at; out vec3 worldAt; flat out vec4 colour; flat out vec2 kind;
void main() {
  at = position.xz; colour = tone; kind = size.zw;
  worldAt = vec3(place.x + position.x * size.x, .004 + place.w * .0004, place.z + position.z * size.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.);
}`,_C=`
precision highp float;
${y0}
in vec2 at; in vec3 worldAt; flat in vec4 colour; flat in vec2 kind;
out vec4 result;
float box(vec2 p, vec2 half_) { vec2 q = abs(p) - half_; return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }
float line(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float edge(float d, float w) { return smoothstep(w, -w, d); }
void main() {
  if (ink > .5) discard;
  float r = length(at), w = fwidth(r) + .002, a = 0.;
  vec3 c = colour.rgb;
  int shape = int(kind.x + .5);
  if (shape == 0) { float k = clamp(1. - r, 0., 1.); a = k * k * (3. - 2. * k) * colour.a; }
  else if (shape == 1) a = edge(abs(r - .86) - .1, w) * colour.a + edge(r - .8, .5) * .18 * colour.a;
  else if (shape == 2) a = (edge(abs(r - .85) - .05, w) + edge(abs(r - .45) - .05, w) + edge(r - .12, w)) * colour.a;
  else if (shape == 3) {
    float jag = .82 + .06 * sin(atan(at.y, at.x) * 9.) + .05 * sin(atan(at.y, at.x) * 23. + 1.);
    a = edge(r - jag, w);
    c = mix(vec3(.012, .008, .016), vec3(.34, .19, .10), smoothstep(jag - .16, jag, r) * (.4 + .6 * step(0., -at.y)));
  } else if (shape == 4) {
    vec2 q = abs(at);
    float box = max(q.x, q.y);
    a = edge(box - .9, w);
    float plank = abs(fract(at.x * 3.) - .5), frame = smoothstep(.76, .8, box), split = edge(q.x - .025, w);
    c = mix(vec3(.13, .07, .045) * (.8 + .5 * smoothstep(.02, .08, plank)), vec3(.42, .28, .12), frame) * (1. - .9 * split);
    c *= keyAt(worldAt) * .22 + .12;
  } else if (shape == 5) a = edge(abs(at.x) - .9, .1) * (.35 + .65 * step(.5, fract((at.y * kind.y + at.x * .6)))) * colour.a;
  else if (shape == 7) {
    vec3 bubbles = texture(caustics, worldAt.xz * .71 + vec2(.08, -.05) * tide).rgb;
    float crest = r + (bubbles.x - .5) * .22;
    float wake = edge(abs(crest - .68) - .055, w) + .65 * edge(abs(crest - .85) - .023, w);
    a = min(1., wake * (.58 + bubbles.z) + edge(abs(r - .73) - .18, w) * bubbles.z) * colour.a;
  }
  else if (shape == 8) {
    vec2 q = (1. - abs(at)) * vec2(kind.y, 1.);
    float inside = min(q.x, q.y), v = fwidth(inside) + .002;
    float hatch = smoothstep(.0, .12, abs(fract((worldAt.x + worldAt.z) * .9 - tide * .7) - .5) - .22);
    a = edge(-inside, v) * (edge(inside - .1, v) + .55 * hatch * (.45 + .55 * edge(inside - .5, .4))) * colour.a;
  }
  else if (shape == 9) {
    float s = sin(kind.y), k = cos(kind.y);
    vec2 q = abs(mat2(k, -s, s, k) * at * 1.42) - .84;
    float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .14, v = fwidth(d) + .002;
    a = edge(d, v) * colour.a;
    c *= 1. + 1.1 * edge(abs(d + .06) - .03, v);
  }
  else if (shape == 10) {
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at;
    float along = abs(p.x + abs(p.y) * .8 - .42), inside = edge(along - .17, .03) * edge(abs(p.y) - .62, .03);
    a = max(inside, .75 * edge(along - .27, .04) * edge(abs(p.y) - .72, .04)) * colour.a;
    c = mix(vec3(.02, .03, .05), c, inside);
  }
  else if (shape == 11) {
    /* From somebody to where he is going: from one end of the square to the other. */
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at, q = abs(p);
    float shaft = box(p + vec2(.38, 0.), vec2(.54, .19)), head = max(q.y * .76 + p.x * .65 - .62, -p.x), d = min(shaft, head), v = fwidth(d) + .002, inside = edge(d, v);
    a = max(inside, .7 * edge(d - .07, v + .02)) * colour.a;
    c = mix(vec3(.02, .03, .05), c, inside);
  }
  else if (shape == 12) {
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at;
    float lid = length(vec2(p.x, abs(p.y) + .62)) - 1.08, iris = length(p) - .3, v = fwidth(lid) + .002;
    float inside = edge(lid, v);
    a = max(inside, .8 * edge(lid - .1, v + .02)) * colour.a;
    c = mix(vec3(.02, .03, .05), mix(c, vec3(.03, .02, .06), edge(iris, v)), inside);
  }
  else if (shape == 13) {
    /* The long shadow of somebody who stands in a low light: from the middle outwards. */
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at;
    a = smoothstep(.34 + .10 * p.x, .10, abs(p.y)) * smoothstep(-.10, .08, p.x) * smoothstep(1., .25, p.x) * colour.a;
  }
  else if (shape == 14) {
    /* Moonlight through a window that is not there, cold on a warm floor. */
    vec2 q = abs(at), v = fwidth(at) + .004;
    float frame = smoothstep(1., 1. - v.x * 2., q.x) * smoothstep(1., 1. - v.y * 2., q.y), bars = smoothstep(.045, .045 + v.x * 2., q.x) * smoothstep(.055, .055 + v.y * 2., q.y), lead = smoothstep(.0, .10, 1. - max(q.x, q.y));
    result = vec4(c * frame * bars * (.55 + .45 * lead) * colour.a, .35 * frame * bars * colour.a);
    return;
  }
  else if (shape == 15) {
    float sole = length((at + vec2(.38, 0.)) * vec2(1.7, 1.15)), heel = length((at - vec2(.58, 0.)) * vec2(2.6, 1.6)), v = fwidth(at.x) * 2. + .02;
    a = max(edge(sole - 1., v), edge(heel - 1., v)) * colour.a;
  }
  else if (shape == 16) {
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at;
    float ball_ = length(vec2((abs(p.x) - .52) / .44, p.y)), v = fwidth(ball_) + .01, white = edge(ball_ - .86, v);
    a = max(white, .85 * edge(ball_ - 1.06, v + .02)) * colour.a;
    c = mix(vec3(.01, .01, .03), c, white * (1. - .92 * edge(length(vec2((abs(p.x) - .47) / .15, p.y / .34)) - 1., v)));
  }
  else if (shape == 17) {
    /* As far as somebody can blow: hatched like everything one should keep out of, and what is left of the time runs out of its edge. */
    float left = step(kind.y, fract(atan(at.x, -at.y) / 6.28318 + 1.));
    float hatch = smoothstep(.0, .12, abs(fract((worldAt.x + worldAt.z) * 1.3) - .5) - .22);
    a = (edge(abs(r - .94) - .045, w) * mix(.3, 1., 1. - left) + edge(r - .94, .02) * (.10 + .34 * hatch)) * colour.a;
  }
  else if (shape == 18) {
    /* How sleepy somebody is: a round window that fills up behind a Z. A phone held upright adds two. A warm colour is a warning, and seen before anything has filled up. */
    float isTall = step(1.5, kind.y), full = kind.y - 2. * isTall, v = w * 1.5;
    vec2 p = mix(at, vec2(at.y, -at.x), isTall);
    float z = min(min(line(p, vec2(-.30, -.36), vec2(.30, -.36)), line(p, vec2(.30, -.36), vec2(-.30, .36))), line(p, vec2(-.30, .36), vec2(.30, .36))) - .11;
    float level = edge(.80 - 1.60 * full - p.y, v) * edge(r - .80, v);
    float warns = step(c.b, c.r);
    vec3 sign_ = mix(vec3(1.7, 1.6, 1.4), c, warns), fill = c * mix(1., .28, warns);
    c = mix(mix(vec3(.02, .03, .09), fill, level), sign_, max(edge(abs(r - .88) - .07, v), edge(z, v)));
    a = max(edge(r - .95, v), 0.) * colour.a;
  }
  else if (shape == 19 || shape == 20) {
    /* A window, upright on the floor: open upon the night, or with its shutters closed. */
    float s = sin(kind.y), k = cos(kind.y);
    vec2 p = mat2(k, -s, s, k) * at, q = abs(p);
    float v = fwidth(p.x) + fwidth(p.y), pane = box(p + vec2(0., .06), vec2(.40, .50)), sill = box(p - vec2(0., .62), vec2(.62, .06));
    vec3 paint = c, inside;
    float leaf = 1.;
    if (shape == 19) {
      float stars = min(min(length(p - vec2(-.22, -.36)), length(p - vec2(-.05, -.12))), min(length(p - vec2(.24, .10)), length(p - vec2(-.24, .16)))) - .028;
      float moon = max(length(p - vec2(.13, -.30)) - .13, .12 - length(p - vec2(.20, -.34)));
      inside = mix(mix(vec3(.015, .03, .16), vec3(.07, .16, .50), smoothstep(-.5, .5, p.y)), vec3(1.6, 1.5, 1.1), max(edge(moon, v), edge(stars, v)));
      float across = (q.x - .74) / .20, high = .56 + .10 * across;
      leaf = max(abs(q.x - .74) - .20, abs(p.y + .06) - high);
      float glass = min(edge(leaf + .055, v), edge(.03 - abs(p.y + .06), v));
      paint = mix(paint, vec3(.16, .34, .55), glass * step(.53, q.x) * step(p.y, .52));
    } else {
      float slat = fract((p.y + .56) * 7.);
      inside = mix(vec3(.055, .10, .085), vec3(.17, .27, .23), smoothstep(.0, .7, slat)) * (1. - .85 * edge(q.x - .018, v));
      inside = mix(inside, vec3(.45, .30, .14), edge(box(p + vec2(0., .06), vec2(.24, .045)), v));
    }
    float frame = min(min(pane - .10, sill), leaf);
    a = max(edge(frame, v), .7 * edge(frame - .05, v + .02)) * colour.a;
    c = mix(vec3(.02, .02, .04), mix(paint, inside, edge(pane, v)), edge(frame, v));
  }
  else { float turn = fract(atan(at.x, -at.y) / 6.28318 + 1.); a = edge(abs(r - .8) - .12, w) * (turn < kind.y ? 1. : .22) * colour.a; }
  result = vec4(c * a, a);
}`,vC=class{mesh;geometry=new bf;place=new fl(new Float32Array(896),4);size=new fl(new Float32Array(896),4);tone=new fl(new Float32Array(896),4);count=0;constructor(e,t=!1){this.geometry.setAttribute(`position`,new ys([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),this.geometry.setIndex([0,2,1,0,3,2]),this.geometry.setAttribute(`place`,this.place),this.geometry.setAttribute(`size`,this.size),this.geometry.setAttribute(`tone`,this.tone),this.mesh=new ll(this.geometry,new od({glslVersion:cr,uniforms:e,vertexShader:gC,fragmentShader:_C,transparent:!0,depthWrite:!1,depthTest:!t,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?mC:1}clear(){this.count=0}add(e,t,n,r,i,a,o=1,s=0){if(this.count>=pC)return;let c=this.count++;this.place.setXYZW(c,t,0,n,c),this.size.setXYZW(c,r,i,hC[e],s),this.tone.setXYZW(c,a[0],a[1],a[2],o)}shade(e,t,n,r){if(r<=0||t<-.2)return;let i=Math.max(0,t);this.add(`shade`,e,n,r*(1.45+i*.6),r*(1.16+i*.6),[.035,.012,.02],.85*Math.max(.12,1-i*.8))}upload(){this.geometry.instanceCount=this.count,this.mesh.visible=this.count>0;for(let e of[this.place,this.size,this.tone])e.needsUpdate=!0}},yC=6,bC=8,xC=`
uniform float lanes;
out vec3 worldAt; out vec2 light2;
void main() { worldAt = vec3(position.x, 0., position.z * lanes * ${$}); light2 = uv; gl_Position = projectionMatrix * viewMatrix * vec4(worldAt, 1.); }`,SC=`
uniform vec4 hand;
uniform vec3 handColour;
vec3 selection(vec2 tile) {
  vec2 cell = floor(tile);
  float inLane = 1. - step(.5, abs(cell.y - hand.x)), inCol = 1. - step(.5, abs(cell.x - hand.y));
  vec2 e = abs(fract(tile) - .5);
  float frame = smoothstep(.40, .47, max(e.x, e.y)) * inLane * inCol;
  return handColour * hand.w * (.045 * max(inLane, inCol) + .12 * inLane * inCol + .55 * frame);
}`,CC=`
${y0}
${b0}
${x0}
uniform sampler2D ground, detail, mirror, lightmap;
uniform vec2 screen;
uniform float polish, bakedLight;
uniform vec3 lineColour, poolColour;
uniform vec4 pools[${bC}];
in vec3 worldAt; in vec2 light2;
/** A dented old mirror throws streaks, and its light is brightest along its edges; the edge itself is where the rules have it. */
vec3 shaftsAt(vec3 p) {
  if (shaftSize.y <= 0.) return vec3(0.);
  float all = 0.;
  for (int i = 0; i < 2; i++) {
    vec2 d = p.xz - shafts[i].xy;
    float off = d.y * shafts[i].z + d.x * shafts[i].w, along = length(d), inside = smoothstep(shaftSize.x + .012, shaftSize.x - .012, abs(off)) * step(d.x, 0.);
    if (inside <= 0.) continue;
    float streaks = textureLod(caustics, vec2(off * .42 + float(i) * .31, along * .035 + tide * .012), 0.).g;
    all += inside * (.62 + .55 * streaks + .55 * smoothstep(.13, .0, shaftSize.x - abs(off)));
  }
  return shaftColour * all * shaftSize.y * (1. - darknessAt(p));
}
vec3 floorLight(float shadow) {
  vec3 glow = texture(lightmap, light2).rgb;
  vec3 light = keyAt(worldAt) * clamp(keyDirection.y, 0., 1.) * mix(.2, 1., shadow) * .88 + glow * glow * 6. * bakedLight * washAt(worldAt) + burnersAt(worldAt, vec3(0., 1., 0.)) + shaftsAt(worldAt) + morningAt(worldAt) * ${v0(n.floor)} * mix(.55, 1., shadow);
  for (int i = 0; i < ${bC}; i++) { vec2 to = (worldAt.xz - pools[i].xy) / max(pools[i].z, .01); light += poolColour * (1. - lightGone) * pools[i].w * exp(-dot(to, to) * 1.6) * mix(.6, 1., shadow); }
  return light;
}
/** The room upside down over the boards: c is what they look like without it. */
vec3 polished(vec3 c, vec2 tilt, float shine, float shadow) {
  vec3 n = normalize(vec3(tilt.x * .04, 1., tilt.y * .04)), v = normalize(eye - worldAt);
  vec2 at = gl_FragCoord.xy / screen;
  vec4 wide = textureLod(mirror, at, 2.5);
  float near = clamp(wide.a / max(min(wide.a * 2., 1.), .05) * 2. - 1., 0., 1.);
  vec2 wobble = tilt * vec2(.012, .02) * (.15 + near * 1.6);
  float level = clamp(1.1 + near * 5., 0., 4.);
  vec4 m = textureLod(mirror, at + wobble, level) * .5 + textureLod(mirror, at + wobble + vec2(0., .006 * near), level + .6) * .5;
  vec3 beyond = mirrorOf(reflect(-v, n), .3) * .4;
  vec3 seen = m.rgb + beyond * (1. - clamp(m.a * 2., 0., 1.));
  float f = clamp(shine * (.10 + .95 * fresnel(clamp(dot(n, v), 0., 1.))), 0., .85);
  return c * (1. - f) + seen * f * mix(.75 + .25 * shadow, 1., .5);
}`,wC=`
precision highp float;
${CC}
uniform float lanes, time;
uniform vec3 waterColour;
uniform float laneKind[${yC}];
uniform bool openWater;
${SC}
out vec4 result;

float ripple(vec2 p) { return sin(p.x * 5.1 + time * 1.3 + sin(p.y * 3.3 - time)) + sin(p.y * 6.7 - time * 1.7 + sin(p.x * 2.9 + time * .8)) + .6 * sin((p.x + p.y) * 11. + time * 2.3); }

void main() {
  vec2 tile = vec2(worldAt.x, worldAt.z / ${$});
  vec2 cell = floor(tile);
  float kind = laneKind[int(clamp(cell.y, 0., 5.))];
  bool water = kind > .5 && kind < 1.5;
  if (water && openWater) discard;
  vec3 albedo = toLinear(texture(ground, tile * .5).rgb);
  vec3 d = texture(detail, tile * .5).rgb;
  vec2 tilt = (d.xy - .5) * 2.;
  float shine = polish * d.z;
  if (water) {
    float e = .05;
    float h = ripple(worldAt.xz);
    tilt = vec2(ripple(worldAt.xz + vec2(e, 0.)) - h, ripple(worldAt.xz + vec2(0., e)) - h) * 2.2;
    albedo = waterColour * (.75 + .1 * h);
    shine = 3.4;
  }

  vec2 q = abs(fract(tile + .5) - .5) * vec2(1., ${$});
  float edge = min(q.x, q.y), w = fwidth(edge);
  float line = smoothstep(.0075 + w, .0075 - w * .5, edge) * (water ? .25 : 1.);

  float shadow = keyShadow(worldAt, vec3(0., 1., 0.));
  vec3 light = floorLight(shadow);
  if (kind > 1.5) albedo *= .32;
  vec3 c = polished(albedo * light * .5, tilt, shine, shadow);
  c = mix(c, lineColour * light * .42, line * .75);

  if (hand.w > 0.) c += selection(tile);
  result = finished(c, worldAt);
}`,TC={floor:0,water:1,closed:2},EC=class{mesh;uniforms;constructor(e,t){let n=new oc;n.setAttribute(`position`,new ys([0,0,0,9,0,0,9,0,1,0,0,1],3)),n.setAttribute(`uv`,new ys([0,0,1,0,1,1,0,1],2)),n.setIndex([0,2,1,0,3,2]),this.uniforms={...e,mirror:{value:t},ground:{value:null},detail:{value:null},lightmap:{value:null},screen:{value:new q(1,1)},polish:{value:1},lanes:{value:5},bakedLight:{value:1},lineColour:{value:new J},poolColour:{value:new J},pools:{value:Array.from({length:bC},()=>new yi)},waterColour:{value:new J},laneKind:{value:Array(yC).fill(0)},hand:{value:new yi},handColour:{value:new J},openWater:{value:!1}},this.mesh=new ll(n,new od({glslVersion:cr,vertexShader:xC,fragmentShader:wC,uniforms:this.uniforms})),this.mesh.frustumCulled=!1}dress(e,t){let n=this.uniforms;this.mesh.visible=!e.field.isOwn,n.openWater.value=!!e.backdrop,n.ground.value=t.ground,n.detail.value=t.detail,n.lightmap.value=t.light,n.polish.value=e.field.polish,n.bakedLight.value=e.field.light,n.lineColour.value.set(...e.field.line),n.waterColour.value.set(...e.field.water);let{pools:r}=e.field;r&&n.poolColour.value.set(...r.colour),n.pools.value.forEach((e,t)=>{let[n,i,a,o]=r?.at[t]??[0,0,1,0];e.set(n,i*$,a,o)})}lay(e){this.uniforms.lanes.value=e.length,this.uniforms.laneKind.value=Array.from({length:yC},(t,n)=>TC[e[n]??`floor`])}resize(e,t){this.uniforms.screen.value.set(e,t)}light(e,t,n,r){this.uniforms.hand.value.set(e,t,0,n),this.uniforms.handColour.value.set(...r?[1.25,1.05,.7]:[1.3,.22,.12])}},ew=24,tw=class{mesh;geometry=new bf;seeds=new fl(new Float32Array(96),4);constructor(e){let t=this.geometry;t.setAttribute(`position`,new ys([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`seed`,this.seeds),this.mesh=new ll(t,new od({glslVersion:cr,transparent:!0,depthWrite:!1,uniforms:{time:e.time,mistColour:e.mistColour,ink:e.ink},blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`in vec4 seed; uniform float time; out vec2 at; out float turn, height;
        void main() {
          at = position.xy; turn = seed.x * 7.;
          vec3 c = seed.xyz;
          c.x += sin(time * .42 + seed.z * 2.) * .4 - .25; c.z += cos(time * .21 + seed.x * 3.) * .5;
          vec4 q = viewMatrix * vec4(c, 1.);
          q.xy += position.xy * vec2(1.7, .72) * seed.w;
          height = c.y + position.y * .72 * seed.w * viewMatrix[1].y + .14;
          gl_Position = projectionMatrix * q;
        }`,fragmentShader:`precision highp float; in vec2 at; in float turn, height; uniform float time, ink; uniform vec4 mistColour; out vec4 result;
        void main() {
          float w = .16 * sin(at.x * 3. + turn + time * .42) + .1 * sin(at.x * 6.1 - turn * 2. - time * .63);
          float r = clamp(1. - length(at * vec2(1., 1.15) + vec2(0., w)), 0., 1.);
          float a = r * r * (3. - 2. * r) * .5 * mistColour.a * smoothstep(.0, .5, height) * (1. - ink);
          result = vec4(mistColour.rgb * 1.7 * a, a);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}roll(e,t){let n=t*$+1.4,r=e.mist.along[0]+1.1,i=(e,t)=>e*t%1;for(let e=0;e<ew;e++)this.seeds.setXYZW(e,r+i(e,.618)*3.2,.25+i(e,.37)*.45,-.7+n*i(e,.7548),.8+i(e,.57)*.9);this.seeds.needsUpdate=!0,this.geometry.instanceCount=Math.min(ew,e.mist.puffs),this.mesh.visible=e.mist.puffs>0}};async function nw(e,t,n,r){let i=new co;for(let e of n)e.traverse(e=>{if(!(e instanceof ll))return;let t=new ll(e.geometry,e.material);t.frustumCulled=!1,i.add(t)});await e.compileAsync(i,t),r.throwIfAborted();let a=new xi(2,2,{type:Te});try{e.setRenderTarget(a),e.render(i,t)}finally{e.setRenderTarget(null),a.dispose()}}var rw=`precision highp float; in vec2 uv; out vec4 result; uniform sampler2D source; uniform vec2 texel;`,iw=`${rw}
void main() {
  vec4 a = texture(source, uv + texel * vec2(-.5, -.5)), b = texture(source, uv + texel * vec2(.5, -.5)), c = texture(source, uv + texel * vec2(-.5, .5)), d = texture(source, uv + texel * vec2(.5, .5));
  result = vec4(min((a.rgb + b.rgb + c.rgb + d.rgb) * .25, 40.), max(max(a.a, b.a), max(c.a, d.a)));
}`,aw=`${rw}
uniform float reach, aspect;
void main() {
  vec4 here = texture(source, uv);
  float mine = 1. - here.a;
  vec3 sum = here.rgb; float weight = 1.;
  if (mine > .02) {
    for (int i = 1; i < 40; i++) {
      float r = sqrt(float(i) / 40.), a = float(i) * 2.399963;
      vec4 s = textureLod(source, uv + reach * mine * r * vec2(cos(a) / aspect, sin(a)), 0.);
      float w = smoothstep(r * mine * .55, r * mine * .8, 1. - s.a);
      w *= 1. + min(max(s.r, max(s.g, s.b)), 12.) * .22;
      sum += s.rgb * w; weight += w;
    }
  }
  result = vec4(sum / weight, here.a);
}`,ow=`${rw}
uniform float threshold;
vec3 tap(vec2 o) {
  vec3 c = min(texture(source, uv + o * texel).rgb, 30.);
  float l = max(c.r, max(c.g, c.b));
  return threshold > 0. ? c * smoothstep(threshold, threshold * 2.6, l) : c;
}
void main() {
  vec3 c = tap(vec2(0.)) * .25;
  c += (tap(vec2(-1.)) + tap(vec2(1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., -1.))) * .125;
  c += (tap(vec2(-2., 0.)) + tap(vec2(2., 0.)) + tap(vec2(0., 2.)) + tap(vec2(0., -2.))) * .0625;
  result = vec4(c, 1.);
}`,sw=`${rw}
uniform float weight;
void main() {
  vec3 c = texture(source, uv).rgb * .25;
  c += (texture(source, uv + texel * vec2(-1., 0.)).rgb + texture(source, uv + texel * vec2(1., 0.)).rgb + texture(source, uv + texel * vec2(0., 1.)).rgb + texture(source, uv + texel * vec2(0., -1.)).rgb) * .125;
  c += (texture(source, uv + texel).rgb + texture(source, uv - texel).rgb + texture(source, uv + texel * vec2(1., -1.)).rgb + texture(source, uv + texel * vec2(-1., 1.)).rgb) * .0625;
  result = vec4(c * weight, 1.);
}`,cw=`${rw}
uniform sampler2D soft, bloom;
uniform float exposure, bloomAmount, grain, aspect, defocused, saturation, cutOut, glare, hush, aside;
uniform vec3 vignette, shadows, highlights;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
/* A filmic curve: toe, straight middle, long shoulder. */
vec3 curve(vec3 x) {
  const float P = 1., a = 1.06, m = .25, l = .34, c = 1.4, b = 0.;
  float l0 = ((P - m) * l) / a, S0 = m + l0, S1 = m + a * l0, C2 = (a * P) / (P - S1), CP = -C2 / P;
  vec3 w0 = 1. - smoothstep(0., m, x), w2 = step(m + l0, x), w1 = 1. - w0 - w2;
  vec3 T = m * pow(max(x / m, 1e-5), vec3(c)) + b, S = P - (P - S1) * exp(CP * (x - S0)), L = m + a * (x - m);
  return T * w0 + L * w1 + S * w2;
}
void main() {
  vec4 sharp = texture(source, uv);
  vec3 c = cutOut > .5 ? sharp.rgb / max(sharp.a, .01) : sharp.rgb;
  if (defocused > .5) c = mix(c, texture(soft, uv).rgb, smoothstep(.02, .16, 1. - sharp.a));
  c += texture(bloom, uv).rgb * bloomAmount;
  c *= exposure;
  c = mix(c, dot(c, vec3(.2126, .7152, .0722)) * vec3(.62, .84, 1.4), hush * .62);
  c = c * (1. + glare * 2.2) + glare * vec3(.42, .26, .12);
  vec2 q = (uv - vec2(.5, .47)) * vec2(min(aspect, 1.9), max(1., 1. / aspect)) * vec2(.62, .9);
  c *= mix(vec3(1.), vignette, smoothstep(.22, .95, length(q)));
  c = mix(c, c / (1. + 4. * c) * vec3(.62, .56, .85), aside * (1. - smoothstep(.30, .62, uv.x)) * (1. - smoothstep(.70, .98, uv.y)));
  float peak = max(c.r, max(c.g, c.b));
  vec3 perChannel = curve(c), byPeak = c / max(peak, 1e-4) * curve(vec3(peak));
  c = mix(perChannel, byPeak, .42);
  float y = dot(c, vec3(.2126, .7152, .0722));
  c = mix(vec3(y), c, saturation);
  c += shadows * (1. - smoothstep(0., .35, y));
  c = mix(c, c * highlights, smoothstep(.4, 1., y));
  c = clamp(c, 0., 1.);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  c += (hash(gl_FragCoord.xy) - .5) * grain;
  result = cutOut > .5 ? vec4(c, sharp.a) : vec4(c, 1.);
}`,lw={exposure:1.15,bloom:0,saturation:1.1,vignette:[1,1,1],shadows:[0,0,0],highlights:[1,1,1]},uw=class{grade=lw;houseLights=1;aside=0;soft=!0;glare=0;hush=0;negative;half;softHalf;glow;scene=new co;camera=new mf;quad;halve=dw(iw);defocus=dw(aw,{reach:{value:.02},aspect:{value:1}});down=dw(ow,{threshold:{value:0}});up=dw(sw,{weight:{value:1}});print=dw(cw,{soft:{value:null},bloom:{value:null},exposure:{value:1},bloomAmount:{value:0},grain:{value:.018},aspect:{value:1},defocused:{value:1},saturation:{value:1},cutOut:{value:0},glare:{value:0},hush:{value:0},aside:{value:0},vignette:{value:new J},shadows:{value:new J},highlights:{value:new J}});constructor(e){let t={type:Te,format:at,minFilter:ge,magFilter:ge,depthBuffer:!1};this.negative=new xi(4,4,{...t,depthBuffer:!0,samples:e,resolveDepthBuffer:!1}),this.half=new xi(4,4,t),this.softHalf=new xi(4,4,t),this.glow=Array.from({length:5},()=>new xi(4,4,t)),this.quad=new ll(new oc().setAttribute(`position`,new ys([-1,-1,0,3,-1,0,-1,3,0],3)),this.halve),this.quad.frustumCulled=!1,this.scene.add(this.quad)}resize(e,t){this.negative.setSize(e,t);let n=Math.ceil(e/2),r=Math.ceil(t/2);this.half.setSize(n,r),this.softHalf.setSize(n,r),this.glow.forEach((e,t)=>e.setSize(Math.max(2,n>>t+1),Math.max(2,r>>t+1)))}async prepare(e){let t=new co;for(let e of[this.halve,this.defocus,this.down,this.up,this.print])t.add(new ll(this.quad.geometry,e));await e.compileAsync(t,this.camera)}develop(e){let{width:t,height:n}=this.negative;this.run(e,this.halve,this.negative.texture,this.half),this.soft&&this.run(e,this.defocus,this.half.texture,this.softHalf,{aspect:t/n,reach:.021});let r=this.half.texture;this.glow.forEach((t,n)=>{this.run(e,this.down,r,t,{threshold:n===0?1.1:0}),r=t.texture}),this.up.blending=5,this.up.blendSrc=this.up.blendDst=201;for(let t=this.glow.length-1;t>0;t--)this.run(e,this.up,this.glow[t].texture,this.glow[t-1],{weight:.95});let i=this.houseLights,{exposure:a,vignette:o}=this.grade;this.expose(e,null,i<1?{...this.grade,exposure:a*i,vignette:[o[0]*i,o[1]*i,o[2]*i]}:this.grade,this.soft)}cutOut(e,t){this.expose(e,t,lw,!1,!0)}expose(e,t,n,r,i=!1){let{width:a,height:o}=this.negative,s=this.print.uniforms;for(let e of[`vignette`,`shadows`,`highlights`])s[e].value.set(...n[e]);this.run(e,this.print,this.negative.texture,t,{soft:this.softHalf.texture,bloom:this.glow[0].texture,exposure:n.exposure,bloomAmount:n.bloom,saturation:n.saturation,aspect:a/o,defocused:+!!r,cutOut:+!!i,grain:i?0:.018,glare:i?0:this.glare,aside:i?0:this.aside,hush:i?0:this.hush})}dispose(){this.quad.geometry.dispose();for(let e of[this.halve,this.defocus,this.down,this.up,this.print])e.dispose();for(let e of[this.negative,this.half,this.softHalf,...this.glow])e.dispose()}run(e,t,n,r,i={}){let a=t.uniforms;a.source.value=n;let o=n.image;a.texel.value.set(1/o.width,1/o.height);for(let[e,t]of Object.entries(i))a[e].value=t;this.quad.material=t,e.setRenderTarget(r),t!==this.up&&e.clear(!0,!1,!1),e.render(this.scene,this.camera)}};function dw(e,t={}){return new sd({glslVersion:cr,vertexShader:`in vec3 position; out vec2 uv; void main() { uv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},texel:{value:new q},...t}})}var fw=26,pw=new oc().setAttribute(`position`,new ys([-1,-1,0,3,-1,0,-1,3,0],3)),mw=class{mesh;moment=new xi(640,640,{type:Te,samples:4});plate=new xi(640,640,{type:Te,depthBuffer:!1});adds=new od({glslVersion:cr,uniforms:{shot:{value:this.moment.texture},share:{value:0}},depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201,vertexShader:`out vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`precision highp float; in vec2 at; uniform sampler2D shot; uniform float share; out vec4 result; void main() { vec4 c = texture(shot, at); result = vec4(c.rgb, clamp(c.a * 1.5, 0., 1.)) * share; }`});constructor(){let e=new oc;e.setAttribute(`position`,new ys(new Float32Array(12),3)),e.setAttribute(`uv`,new ys([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),this.mesh=new ll(e,new od({glslVersion:cr,uniforms:{plate:{value:this.plate.texture}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`out vec2 at; void main() { at = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`precision highp float; in vec2 at; uniform sampler2D plate; out vec4 result; void main() { result = texture(plate, at); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=5}take(e,t,n,r,{crowds:i,from:a,to:o,pose:s}){let{crop:c,low:l,high:u,depth:d}=function(e,t,n){let r=new q(9,9),i=new q(-9,-9);for(let a=0;a<8;a++){let o=new J(a&1?n.x:t.x,a&2?n.y:t.y,a&4?n.z:t.z).project(e);r.min(o),i.max(o)}let a=i.x-r.x,o=i.y-r.y,s=t.clone().add(n).multiplyScalar(.5).project(e).z;return{crop:new wi().set(2/a,0,0,-(i.x+r.x)/a,0,2/o,0,-(i.y+r.y)/o,0,0,1,0,0,0,0,1),low:r,high:i,depth:s}}(r,a,o),f=r.clone();f.projectionMatrix.premultiply(c),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),t.eye.value.setFromMatrixPosition(r.matrixWorld);let p=new co,m=new co().add(new ll(pw,this.adds));m.children[0].frustumCulled=!1;for(let{picture:e}of i)p.add(e);e.setClearColor(0,0),e.setRenderTarget(this.plate),e.clear();for(let t=0;t<fw;t++){for(let e of i)e.clear();s(t/25);for(let e of i)e.upload();e.setRenderTarget(this.moment),e.clear(),e.render(p,f),this.adds.uniforms.share.value=(t===25?35:1)/60,e.setRenderTarget(this.plate),e.render(m,f)}for(let e of i)e.clear(),n.add(e.picture);e.setRenderTarget(null);let h=this.mesh.geometry.getAttribute(`position`);[[l.x,l.y],[u.x,l.y],[u.x,u.y],[l.x,u.y]].forEach(([e,t],n)=>{let i=new J(e,t,d).unproject(r);h.setXYZ(n,i.x,i.y,i.z)}),h.needsUpdate=!0,this.mesh.visible=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.adds.dispose(),this.moment.dispose(),this.plate.dispose()}};function hw(e){let t=new ll(new oc().setAttribute(`position`,new ys([],3)),new vc({transparent:!0}));return t.frustumCulled=!1,t.renderOrder=1/0,t.onAfterRender=t=>{let n=t.getContext();t.getRenderTarget()&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[e===`colour`?n.COLOR_ATTACHMENT0:n.DEPTH_ATTACHMENT])},t}var gw=1536,_w=.25,vw=-2,yw=new X(9,9,9),bw=new wi,xw=({set:e,things:t})=>[e,t].flatMap(e=>e?.mirror??[]),Sw=({things:e})=>e?.shadow?[e.shadow]:[],Cw=class{renderer;light={gloss:{value:null},wash:{value:null},keyDirection:d0([0,1,0]),keyColour:d0([1,1,1]),keyNear:d0([1,1,1]),keyFar:d0([1,1,1]),washNear:d0([1,1,1]),washFar:d0([1,1,1]),turnsCold:{value:new q(6,11)},shadowMap:{value:null},shadowMatrix:{value:new wi},shadowTexel:{value:1/1536},eye:d0([0,0,0]),focus:{value:1},ink:{value:0},beyond:{value:1e6},sharpFrom:d0([-1.6,0,-.6]),sharpTo:d0([10.3,2.8,6.6]),mistColour:{value:new yi},mistReach:{value:new yi(9,14,3.4,-.3)},spot:{value:new yi},spotColour:d0([5,4.6,3.8]),weave:{value:null},time:{value:0},tide:{value:0},stirred:{value:0},handAt:{value:0},caustics:{value:null},reflectedLight:{value:0},lightGone:d0([0,0,0]),passing:{value:new yi(0,0,11,1)},passingSpan:{value:new yi(0,0,0,.36)},passingColour:d0([1,1,1]),aglow:{value:0},burners:{value:Array.from({length:3},()=>new yi(0,0,1,0))},burnerColour:d0([1,1,1]),sways:{value:0},shafts:{value:Array.from({length:2},()=>new yi(1e3,0,1,0))},shaftSize:{value:new q(.5,0)},shaftColour:d0([1,1,1]),darks:{value:Array.from({length:2},()=>new J(1e3,0,0))},morning:d0([1e3,0,0]),eyesShine:{value:0},struck:{value:new yi},glad:{value:Array.from({length:5},()=>0)},himself:d0([0,0,0])};film=new uw(4);surface;marks;overhead;stage=new co;mist;below=new co;shadows=new co;sun=new yf(-7.6,7.6,6.4,-6.4,1,44);shadowTarget;mirrorTarget;crowds=new Set;cold=new Set;blur=null;current=null;lanes=5;asking=2;mirrored=new wi;mirrorIsFresh=!1;aimed=new J;isStill=!1;keptFor=``;drawCalls=0;triangles=0;constructor(e){this.renderer=new u0({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1}),this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=rr;let t=new xl(gw,gw);t.compareFunction=515,t.minFilter=t.magFilter=ge,this.shadowTarget=new xi(gw,gw,{depthTexture:t,format:ot}),this.mirrorTarget=new xi(4,4,{type:Te,generateMipmaps:!0,minFilter:ve}),this.light.shadowMap.value=t,this.light.shadowTexel.value=1/gw,this.surface=new EC(this.light,this.mirrorTarget.texture),this.marks=new vC(this.light),this.overhead=new vC(this.light,!0),this.mist=new tw(this.light),this.surface.mesh.renderOrder=vw,this.stage.add(this.surface.mesh,this.marks.mesh,this.overhead.mesh,this.mist.mesh,hw(`depth`)),this.below.add(hw(`depth`)),this.shadows.add(hw(`colour`))}join(e){this.crowds.add(e),this.cold.add(e),this.stage.add(e.picture),this.shadows.add(e.shadow),this.below.add(e.mirror)}leave(e){this.crowds.delete(e),this.cold.delete(e);for(let t of[e.picture,e.shadow,e.mirror])t.removeFromParent()}async prepare(e,t){let{renderer:n}=this;n.initRenderTarget(this.shadowTarget),n.initRenderTarget(this.mirrorTarget),this.light.weave.value&&n.initTexture(this.light.weave.value);for(let r of e.textures)this.current&&this.current!==e&&await new Promise(requestAnimationFrame),t.throwIfAborted(),n.initTexture(r);e.studio=await _0(n,e.world.look.studio,t),t.throwIfAborted();let r=[e.picture];r.push(...xw(e),...Sw(e)),this.current&&this.current!==e||(this.light.gloss.value=e.studio.gloss,this.light.wash.value=e.studio.wash,r.push(this.stage,this.below,this.shadows),await this.film.prepare(n),t.throwIfAborted()),await nw(n,this.sun,r,t)}async warmCast(e){if(!this.cold.size)return;let t=[...this.cold];await nw(this.renderer,this.sun,t.flatMap(e=>[e.picture,e.shadow,e.mirror]),e);for(let e of t)this.cold.delete(e)}dress(e){if(this.current&&this.current!==e){this.current.picture.removeFromParent();for(let e of[...xw(this.current),...Sw(this.current)])e.removeFromParent();this.current.dispose()}this.current=e;let{world:t}=e;this.stage.add(e.picture);for(let t of xw(e))this.below.add(t);for(let t of Sw(e))this.shadows.add(t);this.light.caustics.value=t.pictures.stones,this.light.reflectedLight.value=this.light.stirred.value=this.light.handAt.value=this.light.aglow.value=this.light.sways.value=0,this.light.beyond.value=1e6,this.light.spotColour.value.set(5,4.6,3.8),this.light.passing.value.x=this.light.shaftSize.value.y=this.light.eyesShine.value=0,this.light.morning.value.set(1e3,0,0),this.light.struck.value.set(0,0,0,0);for(let e of this.light.darks.value)e.z=0;this.surface.dress(t.look,{ground:t.pictures.ground,detail:t.pictures.detail,light:t.pictures.floorLight}),this.film.grade=t.look.grade,this.aimLight()}aimLight(){if(!this.current?.studio)return;let{world:e,studio:t}=this.current;(function(e,t,n,r){let i=(t,n)=>e[t].value.set(...n);e.gloss.value=n.gloss,e.wash.value=n.wash,e.keyDirection.value.set(...t.key.from).normalize(),i(`keyColour`,t.key.colour);for(let e of[`keyNear`,`keyFar`,`washNear`,`washFar`])i(e,t.warmth[e]);e.turnsCold.value.set(...t.warmth.turnsAt),e.mistColour.value.set(...t.mist.colour,t.mist.amount),e.mistReach.value.set(...t.mist.along,t.mist.height[1],t.mist.height[0]),e.sharpTo.value.z=r*$+.6})(this.light,e.look,t,this.lanes),this.mist.roll(e.look,this.lanes),this.aimShadows()}aimShadows(){this.aimed.copy(this.light.keyDirection.value);let e=new J(4.5,0,this.lanes/2*$);this.sun.position.copy(e).addScaledVector(this.light.keyDirection.value,20),this.sun.lookAt(e),this.sun.updateMatrixWorld(),this.light.shadowMatrix.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse)}lay(e){this.surface.lay(e),e.length!==this.lanes&&(this.lanes=e.length,this.aimLight())}expose(e,t){this.blur||(this.blur=new mw,this.stage.add(this.blur.mesh)),this.blur.take(this.renderer,this.light,this.stage,e,t)}get hasBlur(){return this.blur!==null}forget(){this.blur?.mesh.removeFromParent(),this.blur?.dispose(),this.blur=null}darken(e){this.light.lightGone.value.set(1-e.on.x,1-e.on.y,1-e.on.z),this.current?.set?.darken(e)}resize(e,t,n){let r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.renderer.setPixelRatio(1),this.renderer.setSize(r,i,!1),this.film.resize(r,i),this.surface.resize(r,i),this.mirrorIsFresh=!1,this.mirrorTarget.setSize(Math.ceil(r*_w),Math.ceil(i*_w))}draw(e){let{renderer:t}=this;t.info.reset();for(let e of this.crowds)e.upload();this.marks.upload(),this.overhead.upload(),this.light.eye.value.setFromMatrixPosition(e.matrixWorld),this.aimed.equals(this.light.keyDirection.value)||this.aimShadows(),t.setClearColor(0,0);let n=this.isStill?`${this.crowds.size} ${[...this.crowds].reduce((e,{count:t})=>e+t,0)} ${this.mirrorTarget.width} ${e.projectionMatrix.elements[0]}`:``;n&&n===this.keptFor||(this.pass(this.shadows,this.sun,this.shadowTarget),this.reflect(e)),this.keptFor=n,this.pass(this.stage,e,this.film.negative),this.film.develop(t),this.drawCalls=t.info.render.calls,this.triangles=t.info.render.triangles}reflect(e){let t=bw.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);this.mirrorIsFresh&&t.equals(this.mirrored)?this.mirrorIsFresh=!1:(this.pass(this.below,e,this.mirrorTarget),this.mirrored.copy(t),this.mirrorIsFresh=!0)}timed(e){this.finish();let t=performance.now();this.finish();let n=performance.now();return this.asking=Math.min(this.asking,n-t),this.draw(e),this.finish(),Math.max(0,performance.now()-n-this.asking)/1e3}finish(){let e=this.renderer.getContext();this.renderer.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}pass(e,t,n){this.renderer.setRenderTarget(n),this.renderer.clear(),this.renderer.render(e,t)}async cutOut(e,t,n){let r=new uw(4),i=new xi(n,n,{depthBuffer:!1});r.resize(n,n);let{focus:a,mistColour:o,eye:s,spot:c,keyFar:l}=this.light,u={focus:a.value,mist:o.value.w,spot:c.value.w,far:l.value.clone(),at:s.value.clone()};a.value=o.value.w=c.value.w=0,s.value.setFromMatrixPosition(t.matrixWorld),e.upload(),this.pass(this.shadows,this.sun,this.shadowTarget);let d=new co;d.add(e.picture),this.renderer.setClearColor(0,0),this.pass(d,t,r.negative),this.stage.add(e.picture),r.cutOut(this.renderer,i),a.value=u.focus,o.value.w=u.mist,c.value.w=u.spot,s.value.copy(u.at);let f=new Uint8Array(n*n*4);try{await this.renderer.readRenderTargetPixelsAsync(i,0,0,n,n,f)}finally{r.dispose(),i.dispose()}return f}silhouettes(){this.light.ink.value=1,this.stage.background=yw,this.film.soft=!1,this.film.grade={exposure:1,bloom:0,saturation:1,vignette:[1,1,1],shadows:[0,0,0],highlights:[1,1,1]};for(let e of[this.surface.mesh,this.mist.mesh,this.current?.set?.picture])e&&(e.visible=!1)}release(){this.mirrorIsFresh=!1,this.keptFor=``,this.forget(),this.film.dispose(),this.current?.dispose(),this.light.weave.value?.dispose(),this.shadowTarget.dispose(),this.mirrorTarget.dispose();for(let e of this.crowds)e.dispose();this.stage.traverse(e=>{if(e instanceof ll){e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}})}dispose(){this.release(),this.renderer.dispose()}},ww=.65/60,Tw=1.35,Ew=[2,1.75,1.5,1.25,1],eT=4e6,tT=1,nT=4,rT=.06,iT=.3,aT=e=>e<=ww,oT=e=>aT(e*Tw);function sT(e,t,n,r){let i=e*t,a=Math.min(n,Math.max(1,Math.sqrt(eT/i)));if(!r)return a;let o=e=>oT(r.fixed+r.pixel*i*e**2);return o(a)?a:Ew.find(e=>e<a&&o(e))??Math.min(1,a)}var cT=new URL(`accordion.a46c002e6947-8W89yqIG.webp`,import.meta.url).href,lT=new URL(`alphorn.6dfade08baea-DWPvtagx.webp`,import.meta.url).href,uT=new URL(`amp.6d80af4ca1c6-Dh6o6KTL.webp`,import.meta.url).href,dT=new URL(`bagpipes.c2a3cbcea516-CLW5zwFc.webp`,import.meta.url).href,fT=new URL(`banjo.7a510f4f2aac-Ckibb36d.webp`,import.meta.url).href,pT=new URL(`bassdrum.3cf624a3b3df-vZwZ22TN.webp`,import.meta.url).href,mT=new URL(`bather.1a88065f8ca4-CrmPo2x0.webp`,import.meta.url).href,hT=new URL(`bedsled.90dae408cbbb-odFQSpAf.webp`,import.meta.url).href,gT=new URL(`bignan.3bbc0524dc2c-ChLvqX_h.webp`,import.meta.url).href,_T=new URL(`bouncer.a9836dbd4f7e-xzMID--Z.webp`,import.meta.url).href,vT=new URL(`bugle.4ee10bb0116e-uARI18ff.webp`,import.meta.url).href,yT=new URL(`cannon.7a1cb4e6aebd-5v7ybS2G.webp`,import.meta.url).href,bT=new URL(`combpaper.5b1fa3b8e708-DSA--kqg.webp`,import.meta.url).href,xT=new URL(`commuter.14882295a778-D0Cr5DDi.webp`,import.meta.url).href,ST=new URL(`conga.c20e607968a9-BBRI2kdN.webp`,import.meta.url).href,CT=new URL(`cornet.6aa334e9bd61-B9b8qkhr.webp`,import.meta.url).href,wT=new URL(`crossword.9e0ed74aa226-DO9qB7-J.webp`,import.meta.url).href,TT=new URL(`cymbals.0a707acc1874-B9lteYQJ.webp`,import.meta.url).href,ET=new URL(`dinnerbell.f6fd19d3b15c-Cgy-XKr2.webp`,import.meta.url).href,eE=new URL(`doublebass.7a99c4b95eb8-CB5G8pej.webp`,import.meta.url).href,tE=new URL(`duet.94f44ce07cd2-BPS52-_6.webp`,import.meta.url).href,nE=new URL(`duvet.4cb9d9fe0961-DqeMu2nO.webp`,import.meta.url).href,rE=new URL(`earplugs.72bd56adc149-Ri0q1NqS.webp`,import.meta.url).href,iE=new URL(`flag.895f86774f36-CufCyAg2.webp`,import.meta.url).href,aE=new URL(`floorpiano.e1f75619a065-kE9IRXOD.webp`,import.meta.url).href,oE=new URL(`flute.2e22ce9e0be7-BrJMuZLz.webp`,import.meta.url).href,sE=new URL(`gong.27496cc245cd-Omf3LhN9.webp`,import.meta.url).href,cE=new URL(`goose.2a8d88e4d01e-CzxaindP.webp`,import.meta.url).href,lE=new URL(`gramophone.ab34984a9067-DrBsYOyw.webp`,import.meta.url).href,uE=new URL(`harp.0c9df877a786-BrF3LCH7.webp`,import.meta.url).href,dE=new URL(`headboard.387069ce141c-Cz5c-4YD.webp`,import.meta.url).href,fE=new URL(`heavysleeper.6d7b65736989-QyklKlAI.webp`,import.meta.url).href,pE=new URL(`ida.10a4b9e849b3-DgRMcZPk.webp`,import.meta.url).href,mE=new URL(`inspector.53e7e1309b6a-DA0Da89d.webp`,import.meta.url).href,hE=new URL(`jogger.4fb49f07aeb3-H6Qd2HcU.webp`,import.meta.url).href,gE=new URL(`kazoo.ab7f7fa9b37f-CnvhY9-4.webp`,import.meta.url).href,_E=new URL(`librarian.8fec2f0c2795-Ob2HiVWW.webp`,import.meta.url).href,vE=new URL(`luggage.fdb7ca626351-BtRKwwnX.webp`,import.meta.url).href,yE=new URL(`matron.fdf6bd0e4a4f-DgkrMyFF.webp`,import.meta.url).href,bE=new URL(`musicbox.89d6545f17e9-BcSba3NA.webp`,import.meta.url).href,xE=new URL(`neighbour.604a31d8bd62-De5kbGkY.webp`,import.meta.url).href,SE=new URL(`nipper.ac662df3c614-CZSoL9xf.webp`,import.meta.url).href,CE=new URL(`organ.0627c17c4b8c-BzvaizwX.webp`,import.meta.url).href,wE=new URL(`panpipes.be808719264f-FvOM97Kx.webp`,import.meta.url).href,TE=new URL(`pedalo.9b027046cc47-Epv_XlQI.webp`,import.meta.url).href,EE=new URL(`piccolo.22be1686a126-BqldutuH.webp`,import.meta.url).href,eD=new URL(`pillow.1ea845e0bf75-CpLcMdYo.webp`,import.meta.url).href,tD=new URL(`pillowfighter.871f5783f94d-5yVuM5pf.webp`,import.meta.url).href,nD=new URL(`postman.9e4c97ef48c4-CyCAsSUW.webp`,import.meta.url).href,rD=new URL(`potty.d83868587bca-qz0vqdQ-.webp`,import.meta.url).href,iD=new URL(`saxophone.1475634ac2e7-BKAy2WS3.webp`,import.meta.url).href,aD=new URL(`secondfiddle.aa107c53d896-LM_5zq-r.webp`,import.meta.url).href,oD=new URL(`sheep.c8f818d95f75-jS7IpGab.webp`,import.meta.url).href,sD=new URL(`sleeper.0244458ceab0-BigxuGfn.webp`,import.meta.url).href,cD=new URL(`snoozer.ef859765d133-CWz0MGfo.webp`,import.meta.url).href,lD=new URL(`snorer.ce625aa07a17-DIR3N5NC.webp`,import.meta.url).href,uD=new URL(`sousaphone.b9bd33f83350-BpG5UAOG.webp`,import.meta.url).href,dD=new URL(`sun.06c2119b8c36-DjTe5mEM.webp`,import.meta.url).href,fD=new URL(`swanee.213123ac2e6f-DC_WaEOa.webp`,import.meta.url).href,pD=new URL(`tambourine.fe5088429d31-ClJwbzbJ.webp`,import.meta.url).href,mD=new URL(`theremin.2cb044b10632-CG7k-YQn.webp`,import.meta.url).href,hD=new URL(`thundersheet.c4cd51e5790c-DSmAHOhe.webp`,import.meta.url).href,gD=new URL(`timpani.284e3ce9507e-DOQs-xYf.webp`,import.meta.url).href,_D=new URL(`toothfairy.80463721bff2-BIc6aJ9a.webp`,import.meta.url).href,vD=new URL(`triangle.fbede0ce6632-DeBlKOWZ.webp`,import.meta.url).href,yD=new URL(`trombone.0b83953d5ba6-BqqlxEiS.webp`,import.meta.url).href,bD=new URL(`tuba.5f113003d9c2-DsjmKGwc.webp`,import.meta.url).href,xD=new URL(`tuckers.ec0665526ffd-u-V5vc17.webp`,import.meta.url).href,SD=new URL(`ukulele.4999725ca608-C2y13u6Q.webp`,import.meta.url).href,CD=new URL(`umbrella.8d1ccecd4de9-DZM0zOK-.webp`,import.meta.url).href,wD=new URL(`warden.bcb68637e42b-B_FslDAV.webp`,import.meta.url).href,TD=new URL(`wineglasses.fd29995ef8e8-BCws2aQL.webp`,import.meta.url).href,ED=new Map(Object.entries(Object.assign({"../../assets/portraits/accordion.a46c002e6947.webp":cT,"../../assets/portraits/alphorn.6dfade08baea.webp":lT,"../../assets/portraits/amp.6d80af4ca1c6.webp":uT,"../../assets/portraits/bagpipes.c2a3cbcea516.webp":dT,"../../assets/portraits/banjo.7a510f4f2aac.webp":fT,"../../assets/portraits/bassdrum.3cf624a3b3df.webp":pT,"../../assets/portraits/bather.1a88065f8ca4.webp":mT,"../../assets/portraits/bedsled.90dae408cbbb.webp":hT,"../../assets/portraits/bignan.3bbc0524dc2c.webp":gT,"../../assets/portraits/bouncer.a9836dbd4f7e.webp":_T,"../../assets/portraits/bugle.4ee10bb0116e.webp":vT,"../../assets/portraits/cannon.7a1cb4e6aebd.webp":yT,"../../assets/portraits/combpaper.5b1fa3b8e708.webp":bT,"../../assets/portraits/commuter.14882295a778.webp":xT,"../../assets/portraits/conga.c20e607968a9.webp":ST,"../../assets/portraits/cornet.6aa334e9bd61.webp":CT,"../../assets/portraits/crossword.9e0ed74aa226.webp":wT,"../../assets/portraits/cymbals.0a707acc1874.webp":TT,"../../assets/portraits/dinnerbell.f6fd19d3b15c.webp":ET,"../../assets/portraits/doublebass.7a99c4b95eb8.webp":eE,"../../assets/portraits/duet.94f44ce07cd2.webp":tE,"../../assets/portraits/duvet.4cb9d9fe0961.webp":nE,"../../assets/portraits/earplugs.72bd56adc149.webp":rE,"../../assets/portraits/flag.895f86774f36.webp":iE,"../../assets/portraits/floorpiano.e1f75619a065.webp":aE,"../../assets/portraits/flute.2e22ce9e0be7.webp":oE,"../../assets/portraits/gong.27496cc245cd.webp":sE,"../../assets/portraits/goose.2a8d88e4d01e.webp":cE,"../../assets/portraits/gramophone.ab34984a9067.webp":lE,"../../assets/portraits/harp.0c9df877a786.webp":uE,"../../assets/portraits/headboard.387069ce141c.webp":dE,"../../assets/portraits/heavysleeper.6d7b65736989.webp":fE,"../../assets/portraits/ida.10a4b9e849b3.webp":pE,"../../assets/portraits/inspector.53e7e1309b6a.webp":mE,"../../assets/portraits/jogger.4fb49f07aeb3.webp":hE,"../../assets/portraits/kazoo.ab7f7fa9b37f.webp":gE,"../../assets/portraits/librarian.8fec2f0c2795.webp":_E,"../../assets/portraits/luggage.fdb7ca626351.webp":vE,"../../assets/portraits/matron.fdf6bd0e4a4f.webp":yE,"../../assets/portraits/musicbox.89d6545f17e9.webp":bE,"../../assets/portraits/neighbour.604a31d8bd62.webp":xE,"../../assets/portraits/nipper.ac662df3c614.webp":SE,"../../assets/portraits/organ.0627c17c4b8c.webp":CE,"../../assets/portraits/panpipes.be808719264f.webp":wE,"../../assets/portraits/pedalo.9b027046cc47.webp":TE,"../../assets/portraits/piccolo.22be1686a126.webp":EE,"../../assets/portraits/pillow.1ea845e0bf75.webp":eD,"../../assets/portraits/pillowfighter.871f5783f94d.webp":tD,"../../assets/portraits/postman.9e4c97ef48c4.webp":nD,"../../assets/portraits/potty.d83868587bca.webp":rD,"../../assets/portraits/saxophone.1475634ac2e7.webp":iD,"../../assets/portraits/secondfiddle.aa107c53d896.webp":aD,"../../assets/portraits/sheep.c8f818d95f75.webp":oD,"../../assets/portraits/sleeper.0244458ceab0.webp":sD,"../../assets/portraits/snoozer.ef859765d133.webp":cD,"../../assets/portraits/snorer.ce625aa07a17.webp":lD,"../../assets/portraits/sousaphone.b9bd33f83350.webp":uD,"../../assets/portraits/sun.06c2119b8c36.webp":dD,"../../assets/portraits/swanee.213123ac2e6f.webp":fD,"../../assets/portraits/tambourine.fe5088429d31.webp":pD,"../../assets/portraits/theremin.2cb044b10632.webp":mD,"../../assets/portraits/thundersheet.c4cd51e5790c.webp":hD,"../../assets/portraits/timpani.284e3ce9507e.webp":gD,"../../assets/portraits/toothfairy.80463721bff2.webp":_D,"../../assets/portraits/triangle.fbede0ce6632.webp":vD,"../../assets/portraits/trombone.0b83953d5ba6.webp":yD,"../../assets/portraits/tuba.5f113003d9c2.webp":bD,"../../assets/portraits/tuckers.ec0665526ffd.webp":xD,"../../assets/portraits/ukulele.4999725ca608.webp":SD,"../../assets/portraits/umbrella.8d1ccecd4de9.webp":CD,"../../assets/portraits/warden.bcb68637e42b.webp":wD,"../../assets/portraits/wineglasses.fd29995ef8e8.webp":TD})).map(([e,t])=>[e.split(`/`).pop().split(`.`)[0],t])),eO=e=>[...e].flatMap(e=>ED.get(e)??[]),tO=class{ready=new Map;expect(e){for(let t of e)ED.has(t)&&O(`face ${t}`,()=>this.draw(t))}draw(e){let t=this.ready.get(e);if(t)return t;let n=this.load(e);return this.ready.set(e,n),n.catch(()=>this.ready.delete(e)),n}async load(e){let t=ED.get(e);if(!t)throw Error(`No portrait of ${e}`);let n=new Image;n.src=URL.createObjectURL(new Blob([await i(t)],{type:`image/webp`}));try{await n.decode()}catch(e){throw URL.revokeObjectURL(n.src),e}return n.src}dispose(){for(let e of this.ready.values())e.then(URL.revokeObjectURL,()=>{});this.ready.clear()}},nO=new URL(`field-colour-Dt-NMT4A.webp`,import.meta.url).href,rO=new URL(`field-detail-Bbkrl4A-.webp`,import.meta.url).href,iO=new URL(`field-light-2_gaSc7d.webp`,import.meta.url).href,aO=new URL(`set-light-BeSCm4eB.webp`,import.meta.url).href,oO=new URL(`set-NGD1F8jU.glb`,import.meta.url).href,sO=new URL(`sky-B0jWhyYN.webp`,import.meta.url).href,cO=new URL(`stones-CptRaFJE.webp`,import.meta.url).href,lO=new URL(`country-C0WL8fZ9.webp`,import.meta.url).href,uO=new URL(`field-colour-D2vnidI_.webp`,import.meta.url).href,dO=new URL(`field-detail-Bzu62bE2.webp`,import.meta.url).href,fO=new URL(`field-light-6SeN-tRK.webp`,import.meta.url).href,pO=new URL(`set-light-BH7Hlm79.webp`,import.meta.url).href,mO=new URL(`set-DYBIMNUi.glb`,import.meta.url).href,hO=new URL(`sky-DKB12qf4.webp`,import.meta.url).href,gO=new URL(`stones-BBAhaYVW.webp`,import.meta.url).href,_O=new URL(`terminus-light-DJCUXqTw.webp`,import.meta.url).href,vO=new URL(`terminus-BHlXh0Jl.glb`,import.meta.url).href,yO=new URL(`field-light-ke3fG0Ei.webp`,import.meta.url).href,bO=new URL(`set-light-CHreQU8l.webp`,import.meta.url).href,xO=new URL(`sky-CY68BXqt.webp`,import.meta.url).href,SO=new URL(`things-light-BRfDgube.webp`,import.meta.url).href,CO=new URL(`things-DXdRh-Hk.glb`,import.meta.url).href,wO=new URL(`field-colour-BzFqiyj4.webp`,import.meta.url).href,TO=new URL(`field-detail-CZqNQBld.webp`,import.meta.url).href,EO=new URL(`field-light-B_-S3fJN.webp`,import.meta.url).href,ek=new URL(`set-light-Qv3MbB8M.webp`,import.meta.url).href,tk=new URL(`set-BjhhVsOc.glb`,import.meta.url).href,nk=new URL(`sky-uZZKRWj_.webp`,import.meta.url).href,rk=new URL(`stones-C0AKwxhK.webp`,import.meta.url).href,ik=new URL(`field-colour-Cw604CJZ.webp`,import.meta.url).href,ak=new URL(`field-detail-BxN6ERXu.webp`,import.meta.url).href,ok=new URL(`field-light-BsV4DgVz.webp`,import.meta.url).href,sk=new URL(`set-light-BFLQLZUd.webp`,import.meta.url).href,ck=new URL(`set-DnZQ0lWR.glb`,import.meta.url).href,lk=new URL(`sky-DcocZs9f.webp`,import.meta.url).href,uk=new URL(`stones-CVny2oxe.webp`,import.meta.url).href,dk=new URL(`field-colour-CAOCHh_j.webp`,import.meta.url).href,fk=new URL(`field-detail-CMRpqxAv.webp`,import.meta.url).href,pk=new URL(`field-light-BS9t1_nZ.webp`,import.meta.url).href,mk=new URL(`set-light-AMJp8-vj.webp`,import.meta.url).href,hk=new URL(`set-yK5rebz_.glb`,import.meta.url).href,gk=new URL(`sky-D5hv-pnG.webp`,import.meta.url).href,_k=new URL(`stones-CrYWGoeI.webp`,import.meta.url).href,vk=new URL(`field-colour-BFy9tXIE.webp`,import.meta.url).href,yk=new URL(`field-detail-DXZlE52H.webp`,import.meta.url).href,bk=new URL(`field-light-iWxl7giL.webp`,import.meta.url).href,xk=new URL(`set-light-D6zmQipP.webp`,import.meta.url).href,Sk=new URL(`set-DAERc71E.glb`,import.meta.url).href,Ck=new URL(`sky-C_Db61jx.webp`,import.meta.url).href,wk=new URL(`stones-BkbGJrpy.webp`,import.meta.url).href,Tk=new URL(`field-colour-toj5WRVz.webp`,import.meta.url).href,Ek=new URL(`field-detail-DilYjqFX.webp`,import.meta.url).href,eA=new URL(`field-light-fyNVxQcf.webp`,import.meta.url).href,tA=new URL(`set-light-C6BpRz56.webp`,import.meta.url).href,nA=new URL(`set-DMZhYVZi.glb`,import.meta.url).href,rA=new URL(`sky-AkuIsiKi.webp`,import.meta.url).href,iA=new URL(`stones-Bm_sz4DW.webp`,import.meta.url).href,aA=new URL(`field-colour-CSGy18Pb.webp`,import.meta.url).href,oA=new URL(`field-detail-BdZ5WyT2.webp`,import.meta.url).href,sA=new URL(`field-light-Cjin8ROV.webp`,import.meta.url).href,cA=new URL(`set-light-C2GmgwUX.webp`,import.meta.url).href,lA=new URL(`set-KstpyHmX.glb`,import.meta.url).href,uA=new URL(`sky-Dj0h4NA-.webp`,import.meta.url).href,dA=new URL(`stones-CeNk5OjD.webp`,import.meta.url).href,fA=new URL(`weave-DL8SzJxI.webp`,import.meta.url).href,pA=Object.assign({"./glow.ts":()=>N(()=>import(`./glow-BwU-QXqQ.js`).then(e=>()=>e.default),__vite__mapDeps([12,13,1,2,14,15,16]),import.meta.url),"./junction.ts":()=>N(()=>import(`./junction-G3k22dpQ.js`).then(e=>()=>e.default),__vite__mapDeps([17,1,2,13,16]),import.meta.url),"./morning.ts":()=>N(()=>import(`./morning-Bz6gG-ih.js`).then(e=>()=>e.default),__vite__mapDeps([18,1,2,19,16]),import.meta.url),"./opera.ts":()=>N(()=>import(`./opera-em1InXr2.js`).then(e=>()=>e.default),__vite__mapDeps([20,16,13]),import.meta.url),"./pier.ts":()=>N(()=>import(`./pier-AWKmyTys.js`).then(e=>()=>e.default),__vite__mapDeps([21,13,16,14]),import.meta.url),"./square.ts":()=>N(()=>import(`./square-CkztRes-.js`).then(e=>()=>e.default),__vite__mapDeps([22,13,23,16]),import.meta.url),"./summit.ts":()=>N(()=>import(`./summit-BRWFoiA4.js`).then(e=>()=>e.default),__vite__mapDeps([24,13,1,2,16]),import.meta.url),"./tower.ts":()=>N(()=>import(`./tower-Cl9G-Is5.js`).then(e=>()=>e.default),__vite__mapDeps([25,13,14,16]),import.meta.url),"./works.ts":()=>N(()=>import(`./works-CImkRs5C.js`).then(e=>()=>e.default),__vite__mapDeps([26,13,15,1,2,19,16]),import.meta.url)}),mA=Object.assign({"../../../assets/scenes/glow/field-colour.webp":nO,"../../../assets/scenes/glow/field-detail.webp":rO,"../../../assets/scenes/glow/field-light.webp":iO,"../../../assets/scenes/glow/set-light.webp":aO,"../../../assets/scenes/glow/set.glb":oO,"../../../assets/scenes/glow/sky.webp":sO,"../../../assets/scenes/glow/stones.webp":cO,"../../../assets/scenes/junction/country.webp":lO,"../../../assets/scenes/junction/field-colour.webp":uO,"../../../assets/scenes/junction/field-detail.webp":dO,"../../../assets/scenes/junction/field-light.webp":fO,"../../../assets/scenes/junction/set-light.webp":pO,"../../../assets/scenes/junction/set.glb":mO,"../../../assets/scenes/junction/sky.webp":hO,"../../../assets/scenes/junction/stones.webp":gO,"../../../assets/scenes/junction/terminus-light.webp":_O,"../../../assets/scenes/junction/terminus.glb":vO,"../../../assets/scenes/morning/field-light.webp":yO,"../../../assets/scenes/morning/set-light.webp":bO,"../../../assets/scenes/morning/sky.webp":xO,"../../../assets/scenes/morning/things-light.webp":SO,"../../../assets/scenes/morning/things.glb":CO,"../../../assets/scenes/opera/field-colour.webp":wO,"../../../assets/scenes/opera/field-detail.webp":TO,"../../../assets/scenes/opera/field-light.webp":EO,"../../../assets/scenes/opera/set-light.webp":ek,"../../../assets/scenes/opera/set.glb":tk,"../../../assets/scenes/opera/sky.webp":nk,"../../../assets/scenes/opera/stones.webp":rk,"../../../assets/scenes/pier/field-colour.webp":ik,"../../../assets/scenes/pier/field-detail.webp":ak,"../../../assets/scenes/pier/field-light.webp":ok,"../../../assets/scenes/pier/set-light.webp":sk,"../../../assets/scenes/pier/set.glb":ck,"../../../assets/scenes/pier/sky.webp":lk,"../../../assets/scenes/pier/stones.webp":uk,"../../../assets/scenes/square/field-colour.webp":dk,"../../../assets/scenes/square/field-detail.webp":fk,"../../../assets/scenes/square/field-light.webp":pk,"../../../assets/scenes/square/set-light.webp":mk,"../../../assets/scenes/square/set.glb":hk,"../../../assets/scenes/square/sky.webp":gk,"../../../assets/scenes/square/stones.webp":_k,"../../../assets/scenes/summit/field-colour.webp":vk,"../../../assets/scenes/summit/field-detail.webp":yk,"../../../assets/scenes/summit/field-light.webp":bk,"../../../assets/scenes/summit/set-light.webp":xk,"../../../assets/scenes/summit/set.glb":Sk,"../../../assets/scenes/summit/sky.webp":Ck,"../../../assets/scenes/summit/stones.webp":wk,"../../../assets/scenes/tower/field-colour.webp":Tk,"../../../assets/scenes/tower/field-detail.webp":Ek,"../../../assets/scenes/tower/field-light.webp":eA,"../../../assets/scenes/tower/set-light.webp":tA,"../../../assets/scenes/tower/set.glb":nA,"../../../assets/scenes/tower/sky.webp":rA,"../../../assets/scenes/tower/stones.webp":iA,"../../../assets/scenes/works/field-colour.webp":aA,"../../../assets/scenes/works/field-detail.webp":oA,"../../../assets/scenes/works/field-light.webp":sA,"../../../assets/scenes/works/set-light.webp":cA,"../../../assets/scenes/works/set.glb":lA,"../../../assets/scenes/works/sky.webp":uA,"../../../assets/scenes/works/stones.webp":dA}),hA={ground:`field-colour`,detail:`field-detail`,floorLight:`field-light`,light:`set-light`,sky:`sky`,stones:`stones`},gA=`square`,_A={model:`things.glb`,light:`things-light.webp`},vA=(e,t)=>mA[`../../../assets/scenes/${e}/${t}`],yA=(e,t)=>{let n=vA(e,t)??vA(gA,t);if(!n)throw Error(`There is no assets/scenes/${gA}/${t}`);return n},bA=fA,xA=Object.keys(hA),SA=(e,t)=>m(pA[`./${e}.ts`]??pA[`./${gA}.ts`],t),CA=e=>[...[`set.glb`,...xA.map(e=>`${hA[e]}.webp`)].map(t=>yA(e,t)),...Object.values(_A).flatMap(t=>vA(e,t)??[])];async function wA(e,t){let[n,r,a,o]=await Promise.all([SA(e,t),i(yA(e,`set.glb`),{owner:t}),TA(e,t),Promise.all(xA.map(n=>EA(yA(e,`${hA[n]}.webp`),t))),oS.ready]);return{id:e,look:n,set:lS(r,oS.decodeGltfBuffer),things:a,pictures:Object.fromEntries(xA.map((e,t)=>[e,o[t]]))}}async function TA(e,t){let n=vA(e,_A.model),r=vA(e,_A.light);if(!n||!r)return null;let[a,o]=await Promise.all([i(n,{owner:t}),EA(r,t),oS.ready]);return{model:lS(a,oS.decodeGltfBuffer),light:o}}async function EA(e,t){let n=URL.createObjectURL(new Blob([await i(e,{owner:t})],{type:`image/webp`})),r=await new uf().loadAsync(n).finally(()=>URL.revokeObjectURL(n));return r.wrapS=r.wrapT=ue,r.anisotropy=8,r.flipY=!1,r}var ej=class extends hv{place(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.stand(r)}},tj=.2,nj=.13,rj=1,ij=({setMotion:e=``,setHelpers:t=``})=>`
in vec4 COLOUR, SURFACE, EXTRA;
uniform float mirrored, reach, time, tide, stirred;
uniform vec4 passing, struck;
out vec3 worldAt, worldNormal; out vec2 light2; out vec4 colour4, surface4;
in float TURN;
flat out int pattern;
flat out float turn;
${t}
void main() {
  turn = TURN;
  worldAt = position * reach; worldNormal = normal; light2 = uv; colour4 = COLOUR; surface4 = SURFACE;
  pattern = int(EXTRA.y * 255. + .5) / 8;
  ${e}
  vec3 p = worldAt;
  if (mirrored > .5) p.y = -p.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,aj=`
uniform sampler2D lightmap;
uniform vec4 setLight;
vec3 bakedAt(vec2 at) { vec3 c = texture(lightmap, at).rgb; return c * c * 6.; }
/** Bulbs are brighter than windows: glow above .85 is a bulb. */
uniform float lampsOut;
flat in float turn;
float glowing(float glow) { return glow * (glow > .85 ? setLight.z : setLight.w) * (lampsOut > 0. ? smoothstep(lampsOut - .012, lampsOut, turn) : 1.); }`,oj=({setShade:e=``,setHelpers:t=``,shadeHelpers:n=``})=>`
precision highp float;
precision highp int;
${y0}
${b0}
${x0}
${aj}
uniform sampler2D stones;
uniform float time;
${e&&t}
${n}
in vec3 worldAt, worldNormal; in vec2 light2; in vec4 colour4, surface4;
flat in int pattern;
out vec4 result;
void main() {
  /* Slivers are sampled beside themselves: normals cancel out there, and finishes go below nothing. */
  vec3 n = normalize(worldNormal + vec3(0., 1e-3, 0.)), v = normalize(eye - worldAt);
  vec4 paint = clamp(colour4, 0., 1.), made = clamp(surface4, 0., 1.);
  vec3 albedo = toLinear(paint.rgb);
  float rough = made.x, coat = paint.a, open = 1.;
  if (pattern == 7) {
    vec4 s = texture(stones, worldAt.xz * .42);
    albedo *= .35 + s.b * 1.1; n = normalize(n + vec3(s.x - .5, 0., s.y - .5) * 1.5); open = s.b; coat *= s.b;
  } else if (pattern == 6) albedo *= .55 + .9 * texture(stones, worldAt.xz * .42).b;
  vec3 lit = bakedAt(light2) * (1. - lightGone);
  vec3 c = albedo * (1. - made.y) * lit * setLight.x;
  vec3 r = reflect(-v, n);
  float nv = clamp(dot(n, v), .02, 1.), seen = clamp(dot(lit, vec3(.47)), .12, 1.) * open;
  vec3 f0 = mix(vec3(.04), albedo, made.y);
  c += mirrorOf(r, rough) * (f0 + (1. - rough) * fresnel(nv)) * seen;
  if (coat > 0.) {
    float shine = coat * (.045 + .7 * fresnel(nv));
    c = c * (1. - shine) + mirrorOf(r, .12) * shine * seen;
  }
  float blur = 0.;
  ${e}
  /* In the morning everything here is seen as it is: painted, by daylight from the far end. */
  float day = morningAt(worldAt);
  if (day > 0.) c = mix(c, albedo * (washAt(worldAt) * (.30 + .14 * n.y) + keyAt(worldAt) * .42 * clamp(dot(n, keyDirection) + .12, 0., 1.)) * (.62 + .38 * min(dot(bakedAt(light2), vec3(.5)), 1.)), day);
  result = finished(c + albedo * glowing(made.z), worldAt);
  result.a = max(0., result.a - blur);
}`,sj=`
precision highp float;
${x0}
${aj}
in vec3 worldAt; in vec2 light2; in vec4 colour4, surface4;
out vec4 result;
void main() {
  if (worldAt.y < .01) discard;
  result = vec4(toLinear(colour4.rgb) * (bakedAt(light2) * .5 + glowing(surface4.z) * (surface4.z > .85 ? .45 : .11)), clamp(worldAt.y * .25, 0., .5) + .5);
}`;function cj(e,t,n){let r=lv(e),i=ij(t),[a,o]=e.levels.map(e=>{let t=new oc;for(let[e,n]of r)t.setAttribute(e,n);return t.setIndex(new gs(e,1))}),s=(e,t)=>{let n=new ll(e,new od({glslVersion:cr,vertexShader:i,...t}));return n.frustumCulled=!1,n},c=s(a,{uniforms:n,fragmentShader:oj(t)});return c.renderOrder=rj,{seen:c,plain:o,mirror:s(o,{uniforms:{...n,mirrored:{value:1}},fragmentShader:sj,side:1})}}function lj(e,t,n,r,i){let{set:a}=t;return cj(e,t,{...n,lampsOut:{value:0},reach:{value:e.extras.reach},lightmap:{value:r},stones:n.caustics,mirrored:{value:0},setLight:{value:new yi(a.light,a.sky,a.bulbs,a.windows)},...i})}var uj=`out vec3 worldAt; out vec2 light2; void main() { worldAt = position; light2 = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }`,dj=`
precision highp float;
${y0}
${x0}
uniform sampler2D painting;
uniform vec4 setLight;
uniform vec3 heaven;
in vec3 worldAt; in vec2 light2;
out vec4 result;
void main() { result = vec4(finished(toLinear(texture(painting, light2).rgb) * setLight.y * heaven, worldAt).rgb, .35); }`,fj=`uniform float reach; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position * reach, 1.); }`,pj=class{night={lampsOut:{value:0},heaven:{value:new J(1,1,1)}};reach;picture=new eo;mirror;shadow;things;constructor(e,t,n,r,i){let{set:a}=t;this.reach=e.extras.reach;let o={...n,...this.night,reach:{value:e.extras.reach},lightmap:{value:r.light},stones:{value:r.stones},mirrored:{value:0},setLight:{value:new yi(a.light,a.sky,a.bulbs,a.windows)},painting:{value:r.sky}},s=(e,t)=>{let n=new ll(e,new od({glslVersion:cr,uniforms:o,...t}));return n.frustumCulled=!1,n},{seen:c,mirror:l,plain:u}=cj(e,t,o),d=r.sky?t.backdrop?s(t.backdrop.geometry(),{uniforms:{...i,...o},vertexShader:t.backdrop.vertexShader,fragmentShader:t.backdrop.fragmentShader}):s(function(){let e=[[-14,2],[-12,-2.2],[-7,-4],[4,-4.3],[14,-4.2],[17.6,-2.6],[18.8,0],[18.8,10],[18.8,20]],t=[],n=[],r=[];e.forEach(([e,i],a)=>{t.push(e,-.3,i,e,5,i,e,14,i);let o=Math.min(1,a/7);if(n.push(o,1,o,mj,o,mj),a>0)for(let e of[0,1]){let t=a*3-3+e,n=t+3;r.push(t,n,t+1,t+1,n,n+1)}});let i=new oc;return i.setAttribute(`position`,new ys(t,3)),i.setAttribute(`uv`,new ys(n,2)),i.setIndex(r)}(),{vertexShader:uj,fragmentShader:dj,side:2}):null;this.mirror=l,this.shadow=d?null:s(u,{vertexShader:fj,fragmentShader:`void main() {}`,side:2,colorWrite:!1}),this.things=[c,this.mirror],this.picture.add(c),d&&(d.renderOrder=2,this.things.push(d),this.picture.add(d)),this.shadow&&this.things.push(this.shadow)}darken({out:e,sky:t}){this.night.lampsOut.value=e,this.night.heaven.value.copy(t);let{geometry:n}=this.things[0];if(e<=0||n.hasAttribute(`TURN`))return;let r=function(e,t,n,r){let i=new Float32Array(e.count),a=new Map,o=new Int32Array(e.count).map((e,t)=>t),s=t=>[e.getX(t)*n,e.getY(t)*n,e.getZ(t)*n],c=e=>{for(;o[e]!==e;)e=o[e]=o[o[e]];return e},l=[];for(let n=0;n<e.count;n++)t.getZ(n)>tj&&l.push(n);for(let e of l){let t=s(e).map(e=>Math.floor(e/nj));for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let s=a.get(`${t[0]+n},${t[1]+r},${t[2]+i}`)?.[0];s!==void 0&&(o[c(e)]=c(s))}let n=t.join();a.get(n)?.push(e)??a.set(n,[e])}for(let e of l){let t=c(e),[n,,a]=s(t),o=Math.abs(Math.sin(t*12.9898)*43758.5453)%1;i[e]=r(n,a)?.93+o*.06:.02+o*.88}return new gs(i,1)}(n.getAttribute(`position`),n.getAttribute(`SURFACE`),this.reach,(e,t)=>e<-1.6&&t>.4);n.setAttribute(`TURN`,r),this.mirror.geometry.setAttribute(`TURN`,r)}dispose(){for(let{geometry:e,material:t}of this.things)e.dispose(),t.dispose()}},mj=.012,hj=class{world;picture=new eo;extras=[];props;life;set;things;textures;studio=null;built=[];constructor(e,t,n,r){this.world=e,this.textures=[...Object.values(e.pictures),...e.things?[e.things.light]:[]],this.props=new Set(e.look.props),this.set=e.set&&new pj(e.set,e.look,t.light,e.pictures,t.surface.uniforms),this.things=e.things&&new pj(e.things.model,e.look,t.light,{light:e.things.light,sky:null,stones:e.pictures.stones},t.surface.uniforms);for(let e of[this.set,this.things])e&&this.picture.add(e.picture);this.life=e.look.ambience?.(function(e,t,n,r,i,a,o,s){let c=new Map;return{effects:n,light:r,floor:i,build:o,reflect:s,puppet(n,r=0){let i=`${n} ${r}`,o=c.get(i),s=e.model(n);return o||t(n),!o&&s&&(o=new ej(s,.37+c.size*.13),c.set(i,o),a(o)),o??null}}}(n,e=>(this.props.add(e),n.wish(e)),r,t.light,t.surface.uniforms,e=>this.extras.push(e),(e,...t)=>{this.built.push(e),this.picture.add(e),this.textures.push(...t)},e=>{this.built.push(e),this.set?.mirror.add(e)}))}dispose(){this.studio?.dispose(),this.studio=null,this.set?.dispose(),this.things?.dispose();for(let e of this.textures)e.dispose();for(let e of this.built){e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}}},gj=[`piano`,`note`,`toot`,`crumb`,`flag`,`sleeper`],_j=[`feather`,`zed`,`slipper`,`wound`,`paper`,`stool`,`casserole`],vj={harp:[`pluck`],thundersheet:[`washing`],musicbox:[`lullaby`],flute:[`high`],amp:[`loud`],timpani:[`mallet`],banjo:[`pick`,`banjolele`],organ:[`chord`],alphorn:[`cowbell`],piccolo:[`high`]},yj={cast:gj,trimmings:_j},bj=({cast:e,trimmings:t})=>[...new Set([...e,...t])];function xj(e,t){let n=a(e,t),r=u(e),i=[...gj,...n,...n.flatMap(e=>vj[e]??[]),...r],o=[..._j];return e.world===`pier`&&i.push(`ring`),e.trapdoors&&i.push(`trapdoor`),e.snowbanks&&i.push(`snowbank`),(r.includes(`pillowfighter`)||r.includes(`ida`))&&i.push(`bolster`),r.includes(`librarian`)&&o.push(`overdue`),r.includes(`matron`)&&o.push(`blanket`),e.chairs&&i.push(`chair`),e.trial&&i.push(`alphorn`,`pen`),e.footsteps&&i.push(`statuary`,`greatcoat`,`oldflats`,`crook`,`lantern`),r.includes(`luggage`)&&o.push(`suitcase`,`sock`),e.sun&&i.push(`oversleeper`),e.reward&&o.push(e.reward),{cast:i,trimmings:o}}var Sj=e=>e.title?.cast.map(({who:e})=>e)??[];async function Cj(e,t){let n=await SA(e.world),r=[...new Set([...bj(xj(e,t)),...n.props??[],...Sj(n)])];return await Promise.all(r.map(e=>mS(e))),{models:r,urls:[...pS(r),...CA(e.world),...eO(r)]}}var wj=class{engine;cast;effects;portraits;next;evening=yj;expected=yj;context=new AbortController;constructor(e,t,n,r){this.engine=e,this.cast=t,this.effects=n,this.portraits=r}async enter(e,t,n=[]){return this.evening=t?xj(t,n):yj,this.expected=yj,this.bring(e,this.evening)}async expect(e,t){this.expected=xj(e,t),await this.bring(e.world,this.expected)}play(e,t){this.evening=xj(e,t),this.expected=yj}endEvening(){this.evening=yj}turnBack(){this.evening=this.expected=yj,this.next?.cancel.abort(),this.next=void 0}tidy(e){let t=[this.engine.current,this.next?.scene].flatMap(e=>[...e?.props??[]]);this.cast.keepOnly(new Set([...bj(this.evening),...bj(this.expected),...t,...e]))}async bring(e,t){let{signal:n}=this.context;this.portraits.expect(bj(t));for(let e of t.trimmings)this.cast.wish(e);let[r]=await Promise.all([this.prepare(e),this.cast.load(t.cast)]);return n.throwIfAborted(),await this.engine.warmCast(n),r}prepare(e){if(this.engine.current?.world.id===e)return Promise.resolve(this.engine.current);if(this.next?.id===e)return this.next.ready;this.next?.cancel.abort();let t=new AbortController,n=this.build(e,t.signal);return this.next={id:e,ready:n,cancel:t},n.catch(()=>{this.next?.ready===n&&(this.next=void 0)}),n}async build(e,t){let n=await wA(e,t);t.throwIfAborted();let r=new hj(n,this.engine,this.cast,this.effects);this.next?.cancel.signal===t&&(this.next.scene=r),t.addEventListener(`abort`,()=>r.dispose(),{once:!0});for(let e of r.props)this.cast.wish(e);try{return await Promise.all([this.engine.prepare(r,t),this.cast.load(Sj(n.look))]),r}catch(e){throw t.aborted||r.dispose(),e}}show(e){e!==this.engine.current&&(this.next=void 0,this.engine.dress(e))}release(){this.context.abort(),this.next?.cancel.abort(),this.next=void 0}async restore(){this.context=new AbortController;let{current:e}=this.engine;e&&(await this.engine.prepare(e,this.context.signal),this.engine.dress(e))}},Tj=60,Ej=3,eM=60/52,tM=1.08,nM=6,rM=30,iM=80,aM=class{ratio;best;isAsking=!1;hasJust=null;quickest=1/0;other=null;wait=5;untilClimb=5;worst=1;frames=0;spent=0;longest=0;constructor(e,t=e){this.best=e,this.ratio=t}get wantsTiming(){return this.isAsking&&this.frames%(Tj/Ej)===1}time(e){this.quickest=Math.min(this.quickest,e)}watch(e){if(e<=0||e>=nM||(this.spent+=e,this.longest=Math.max(this.longest,e),++this.frames<Tj))return!1;let t=(this.spent-this.longest)/59,n=t>eM,r=n&&t>this.worst*tM,{ratio:i}=this;this.frames=this.spent=this.longest=0,this.worst=n?Math.max(this.worst,t):1,this.untilClimb--,this.isAsking&&this.answer(n);let a=this.ratio!==i;return this.isAsking=a||r||this.untilClimb<=0&&(n||this.ratio<this.best),this.quickest=1/0,a}answer(e){let{ratio:t,quickest:n,other:r,hasJust:i}=this;if(this.hasJust=null,e&&!aT(n)||i===`climbed`&&!oT(n)){let e=Ew.find(e=>e<t);e&&this.move(e,i===`fallen`?this.wait:Math.max(iM,this.wait*2));return}if(this.untilClimb>0)return;let a=Math.min(this.best,Ew.findLast(e=>e>t)??this.best),o=r?Math.max(0,(n-r.seconds)/(t**2-r.ratio**2)):0;if(a>t&&oT(n+o*(a**2-t**2)))return this.move(a,this.wait);this.untilClimb=Math.max(rM,this.wait),r&&r.ratio>t&&(this.other=null)}move(e,t){this.other={ratio:this.ratio,seconds:this.quickest},this.hasJust=e>this.ratio?`climbed`:`fallen`,this.ratio=e,this.wait=this.untilClimb=t}},oM=new J(1,1,1),sM=new J(.27,.35,.68),cM=new J(.4,.5,.9),lM=new J(1.16,.8,.74),uM=new J(3.1,1.75,1.35),dM={from:6,until:34.4},fM={from:5,until:33},pM={after:1.5,takes:13},mM=new J(.085,.1,.17),hM=new J(.02,.02,.03),gM={out:0,on:oM,sky:oM},_M=[2.1,.55,.2],vM=[.35,.95,1.5],yM=[2.2,.85,.15],bM=[2.2,1.5,.4],xM=[1.1,1,1.4],SM=[.8,.68,.48],CM=[.6,1.3,2.1],wM=.86,TM=1.5,EM=.47*1.42,eN=.3,tN={wide:-Math.PI/2,tall:0},nN={wide:0,tall:Math.PI/2},rN=-Math.PI/2;function iN(e,{carriage:t,zombies:n,time:r},i,a,o){if(!t||t.isAtTerminus)return;let s=t.wouldWake(i,a),c=t.loudness(i)/wM,l=!t.isInTunnel;e.add(`ring`,a.col+.5,(a.lane+.5)*$,c,c*$,s.length>0?_M:vM,l?.75+.15*Math.sin(r*9):.2),i===`cymbals`&&e.add(`danger`,a.col+.5,(a.lane+.5)*$,TM,TM*$,_M,.5,1);for(let t of n)s.includes(t.uid)&&e.add(`eye`,t.x,t.z*$,.4,.4*$,bM,1,tN[o])}function aN(e,t,{carriage:n,time:r},i,a){let{lane:o,col:s,isOpen:c}=n.window,l=s+.5,u=(o+.5)*$,d=c&&i,f=d?.5+.5*Math.sin(r*5):0,[p,m,h]=SM,g=1+1.4*f;if(e.add(c?`window`:`shutters`,l,u,EM,EM*$,[p*g,m*g,h*g],1,nN[a]),d)for(let e of[0,.5])t.add(`arrow`,l,(o+.95-(r*.6+e)%1*.7)*$,.2,.2*$,CM,.55+.45*f,rN)}var oN=({carriage:e},{lane:t,col:n})=>e.window.lane===t&&e.window.col===n,sN=new J(.3,.34,.6),cN=new J(.08,.08,.14),lN=[2.1,.95,.2],uN=[.4,1.3,2.2],dN=[.95,.9,.8],fN=.3,pN=1.44,mN=Math.PI;function hN(e,t,{breath:n,zombies:r,lanes:i,time:a,whereWillBe:o}){if(!n)return;let{next:s,wind:c,washing:l}=n,u=l?.coming?null:l?.lane??null,d=n.isAnnounced&&s!==null&&n.phase!==`silence`;if(u!==null&&e.add(`slab`,ie/2,(u+.5)*$,ie/2*pN,.5*$*pN,dN,d||c!==0?.26:.1),d){let i=s.phase===`out`?lN:uN,c=.65+.35*Math.sin(a*9),l=s.at+s.seconds-a;for(let{uid:a,x:u,z:d,lane:f}of r){if(u>9.6||!n.takes(a,s.phase))continue;t.add(`arrow`,u,d*$,.3,.3*$,i,c,s.phase===`out`?mN:0);let r=o(a,l);r&&r.x<9.6&&e.add(`ring`,Math.max(0,r.x),(f+.5)*$,fN,fN*$,i,.7)}}if(d)for(let e=0;e<i;e++)(e!==u||s.phase===`in`&&n.isLast)&&t.add(`arrow`,ie-.35,(e+.5)*$,.42,.42*$,s.phase===`out`?lN:uN,.5+.4*Math.sin(a*9),s.phase===`out`?mN:0)}var gN=[.35,.95,1.5],_N=[2.6,.22,.12],vN=[2.1,.5,.2],yN=[.5,2.4,.7],bN=.86;function xN(e,t,{trial:n,zombies:r,time:i,lanes:a,status:s}){if(!n||s!==`playing`)return;let{dog:c,baskets:l}=n,u=r.filter(({act:e})=>e===`runUp`),d=.5+.5*Math.sin(i*7),{from:f}=g.brink,p=a*$/2;e.add(`danger`,f/2,p,f/2,p,vN,u.length?.55+.35*d:.16,p/f);for(let{x:e,z:n,since:r,until:a}of u)t.add(`dial`,e,n*$,.42,.42*$,vN,1,Math.min(1,(i-r)/(a-r)));let{lying:m,standing:h,moving:_,atMost:v}=g.shy,y=(c.isLying?m:h+Math.min(v,c.pace)*_)/bN,b=c.pace>g.fright.pace;e.add(`ring`,c.x,c.z*$,y,y*$,b?_N:gN,b?.42:.2),i<c.barksAt&&e.add(`dial`,c.x,c.z*$,.5,.5*$,gN,.35,1-(c.barksAt-i)/g.bark.every);for(let{x:e,y:r,z:a}of l)if(!(r>.3||n.isOver))for(let n of[0,1/3,2/3]){let r=(i*.4+n)%1;t.add(`arrow`,e-o.length-1.05+r*1.35,a*$,.34,.34*$,yN,.95*Math.sin(r*Math.PI),0)}}var SN=[2,1.25,.16],CN=[2.6,.16,.08],wN=[1.1,1,.85],TN={crossword:[.12,.85,2.8],snoozer:[2.2,.3,2]},EN={feet:.02,chair:.12},eP={lead:.75,ring:.3},tP=[.62,.98],nP=.3,rP={apart:.55,runs:.7,size:.24},iP=e=>e&&TN[e.kind],aP=({chairs:e,isFull:t},n)=>!t&&!iP(n)&&e.some(({taker:e})=>e===n.uid)?SN:null;function oP(e,t,{chairs:n,zombies:r,status:i,time:a}){if(!n||n.isFull||i===`lost`)return;let o=e=>r.find(t=>t.uid===e),s=({x:t,z:n},r,i,a=1,o=e)=>o.add(`ring`,t,n*$,r,r*$,i,a),c=(n,r,i)=>{let a=r.x-n.x,o=(r.z-n.z)*$,s=Math.hypot(a,o),c=(s-EN.feet-EN.chair)/2,l=(EN.feet+c)/s;if(!(c<.15))for(let[r,s]of[[e,1],[t,eP.lead]])r.add(`lead`,n.x+a*l,n.z*$+o*l,c,c,i,s,Math.atan2(o,a))},l=(e,n,r)=>{let i=n.x-e.x,o=(n.z-e.z)*$,s=Math.hypot(i,o),c=Math.atan2(o,i);for(let n=rP.apart+a*rP.runs%rP.apart;n<s-.3;n+=rP.apart)t.add(`arrow`,e.x+i*n/s,e.z*$+o*n/s,rP.size,rP.size,r,.95,c)};for(let e of n.chairs){let r=o(e.taker),i=o(e.reservedFor),a=e.isUneasy,u=iP(r??i)??(a?TN.snoozer:void 0);(e.sitter===null||a)&&(s(e,.46,u??(r?SN:wN),r||u?1:.3),(r||u)&&s(e,.46,u??SN,eP.ring,t),r?c(r,e,u??SN):i&&i.uid===n.newcomer&&l(i,e,u))}for(let t of r){if(t.act===`seated`)continue;let r=iP(t);if(r&&s(t,t.uid===n.newcomer?.72:.4,r),t.act===`storm`)for(let n of tP)e.add(`arrow`,t.x-n,t.z*$,nP,nP,CN,1,Math.PI)}}var sP=[2.2,1.35,.3],cP=[.55,1,1.75],lP=[.02,.012,.02],uP={long:1.7,dark:.62},dP={x:8.38,wide:.56,deep:.42},fP=({from:e,to:t})=>Math.atan2((t.z-e.z)*$,t.x-e.x),pP=({from:e,to:t},{x:n,z:r})=>Math.abs((r-e.z)*(t.x-e.x)-(n-e.x)*(t.z-e.z)),mP=(e,t)=>e.reduce((e,n)=>pP(n,t)<pP(e,t)?n:e);function hP(e,{daylight:t,defenders:n,zombies:r,sun:i,comingBy:a,time:o}){if(t&&o>=t.cloudedUntil){for(let{goal:n,arrivesAt:r}of t.shafts)o<r&&e.add(`ring`,n.x,n.z*$,.5,.5*$,sP,.55+.35*Math.sin(o*9));for(let i of[...n.filter(({inSpotlight:e})=>e),...r.filter(({isLit:e})=>e)])e.add(`cast`,i.x,i.z*$,uP.long,uP.long,lP,uP.dark,fP(mP(t.shafts,i)))}if(i?.eye&&o<i.eye.opensAt&&e.add(`danger`,4.5,(i.eye.lane+.5)*$,4.5,$/2,sP,.4+.3*Math.sin(o*8),7),!C(i))for(let t of a??[])e.add(`pane`,dP.x,(t+.5)*$,dP.wide,dP.deep*$,cP,.8+.2*Math.sin(o*5))}var gP=[2.1,1.05,.16],_P=1,vP=.8,yP=(e,t)=>e.to===`round`?e.lane===0?-d:t+d:e.to+.5;function bP(e,t,n,r,i){let[a,o]=t,s=n[0]-a,c=n[1]-o,l=Math.hypot(s,c),u=Math.atan2(c,s);for(let t=r*vP%_P;t<l;t+=_P)e.add(`arrow`,a+s*t/l,(o+c*t/l)*$,.2,.2*$,gP,i,u)}var xP=[.5,1.2,2.2];function SP(e,{journey:t,zombies:n,time:r}){if(!t?.bend.isAnnounced)return;let i=1-Math.min(1,(t.bend.at-r)/M.warning);for(let{uid:r,x:a,z:o}of n)a<9.6&&t.throws(r)&&e.add(`arrow`,a,o*$,.3,.3*$,xP,.4+.6*i,t.bend.way*Math.PI/2)}function CP(e,{points:t,lanes:n},r){t?.sets.forEach((i,a)=>{if((t.coming??t).over!==a)return;let{lane:o,col:c}=i,l=yP(i,n),u=c+.5;bP(e,[s,o+.5],[c+1,o+.5],r,.4),i.to===`round`?bP(e,[u,l],[s,l],r,.55):bP(e,[c,l],[0,l],r,.4)})}var wP=1.7,TP=.1,EP=[1,1.5,2.3],eF=[2.6,2.1,.9],tF=[.7,1.3,2.4],nF=[.22,.55,1.5],rF=[2.4,.8,.3],iF=[2.6,.32,.18],aF=.96,oF=5,sF={wide:{x:0,z:-.55},tall:{x:.55,z:0}},cF={wide:0,tall:Math.PI/2},lF={wide:{x:0,z:.34,more:0},tall:{x:-.34,z:0,more:2}},uF=class{prints=[];begin(){this.prints=[]}handle(e,{time:t}){e.type===`footstep`&&this.prints.push({x:e.x,z:e.z+(e.isLeft?-.1:TP),at:t,isLeft:e.isLeft}),e.type===`footstepsRound`&&this.begin()}mark(e,t,n,r){let{footsteps:i,time:a,zombies:o,status:s}=n;if(i&&s===`playing`){this.prints=this.prints.filter(({at:e})=>a-e<wP);for(let{x:t,z:n,at:r}of this.prints)e.add(`slipper`,t,n*$,.17,.1,EP,(1-(a-r)/wP)**.7);for(let e of o){let n=i.statues.find(({uid:t})=>t===e.uid);e.kind===`warden`&&!i.isLightsUp&&(mF(t,e,e.act===`inhale`?1:.7,e.act===`inhale`?iF:tF,r),e.act===`inhale`&&fF(t,e,a)),!n||e.y>0||(e.act===`pose`&&dF(t,e,n.tired,r),n.ringsIn!==null&&!i.isLightsUp&&t.add(`dial`,e.x,e.z*$,.5+.04*Math.sin(a*12),.5*$,rF,1,1-n.ringsIn/te.alarm.after),e.act!==`creep`&&e.act!==`peep`||pF(e,a)||mF(t,e,.25+.75*Math.min(1,n.unseen/oF),eF,r))}}}};function dF(e,{x:t,z:n,kind:r},i,a){let{x:o,z:s,more:c}=lF[a];e.add(`sleepy`,t+o,n*$+s,.32,.32,r===`snoozer`?rF:nF,1,i+c)}function fF(e,{x:t,z:n,since:r,until:i},a){let o=te.warden.blows/aF;e.add(`breath`,t,n*$,o,o,iF,1,Math.min(1,(a-r)/(i-r)))}var pF=({look:e},t)=>(t*.55+e*7)%1<.05;function mF(e,{x:t,z:n},r,i,a){let o=sF[a],s=.05+.11*r,c=.2+.03*r;e.add(`eyes`,t+o.x,n*$+o.z,a===`wide`?c:s,a===`wide`?s:c,i,1,cF[a])}var hF=new J(.13,.17,.36),gF=new J(.06,.07,.13),_F=({footsteps:e,status:t})=>e!==null&&!e.isLightsUp&&t===`playing`,vF=({act:e})=>e===`creep`||e===`peep`,yF=[.95,.55,.14],bF=[1.9,1.2,.3],xF=[1.5,.5,.2],SF=[.16,.5,.44],CF=.47*1.42,wF=(e,t,n)=>e.lane===t&&Math.floor(e.x)===n&&e.y<=.1,TF=[2.2,1.35,.3],EF=class{strength=0;lane=0;col=0;ghost=null;update(e,{hand:t,beat:n,paused:r,game:i},a,o,s,c){let l=t?.over??null,u=t?.holding!==`card`||t.allowed;this.strength=r?0:this.strength+(+!!l-this.strength)*Math.min(1,e*16);let d=l&&(i?.placeOf(l.lane,l.col)??{x:l.col+.5,z:l.lane+.5});if(l&&(this.lane=l.lane,this.col=l.col),a.light(this.lane,this.col,this.strength<.01?0:this.strength,u),!d||!t){this.ghost=null;return}if(t.holding===`aim`&&s.add(`target`,d.x,d.z*$,1.3,1.4,[1.5,.6,.25],.8),t.holding===`light`&&s.add(`ring`,d.x,d.z*$,.5,.5*$,TF,.8),t.holding!==`card`)return;if(this.ghost?.kind!==t.kind||!o.isPlayedBy(t.kind,this.ghost.who.crowd)){let e=o.player(t.kind,.5);this.ghost=e&&{kind:t.kind,who:e}}let f=this.ghost?.who;f&&(f.x=d.x,f.z=d.z*$,f.update(e,null,null,n,c),f.dress.tint.setRGB(...u?[1.15,1.05,.85]:[1,.25,.18]),f.dress.tinted=u?.5:.8,f.dress.glow=.12,f.submit(),s.shade(f.x,0,f.z,.3))}},{rises:eI,village:tI,more:nI,theTwo:rI,everybody:iI,home:aI}=t,oI=[{from:0,sees:`him`,glides:1},{from:2.1,sees:`everybody`,glides:3.6},{from:tI-.9,sees:`houses`,glides:3},{from:nI-.5,sees:`sea`,glides:4},{from:rI-.7,sees:`choir`,glides:4.2},{from:iI-.7,sees:`aloft`,glides:4}],sI={cornet:0,accordion:tI,tuba:tI,sousaphone:tI,triangle:tI+1,musicbox:tI+2,kazoo:tI+2,gramophone:tI+3,bassdrum:nI,doublebass:nI,trombone:nI,flute:nI,panpipes:nI+1,duet:nI+2,combpaper:nI+2},cI=[[eI+.5,1],[eI+2,3],[rI,5]],lI={every:2,windup:.55,over:.5},uI=.55,dI=[2.2,1.6,.5],fI=[`♪`,`♫`],pI=({sun:e,time:t})=>e?.scene===`rises`?f((t-e.since)*re.works.bpm/60):null,mI=class{troupe;effects;soloist=null;strokes=new Map;nextNote=0;hasBurst=0;constructor(e,t){this.troupe=e,this.effects=t}begin(){this.soloist=null,this.strokes.clear(),this.hasBurst=this.nextNote=0,this.troupe.plays=null}handle(e){e.type===`morning`&&(this.soloist=e.cornet)}update(e,t,n){let r=pI(t);if(r===null)return;this.soloist??=t.defenders.find(({kind:e})=>e===`cornet`)?.uid??null,this.troupe.plays=e=>this.acts(e,r,t.time);for(let e of t.defenders){let t=Math.floor(this.beatOf(e,r)/lI.every);this.isHeard(e,r)&&(this.strokes.get(e.uid)??t)!==t&&this.troupe.playerOf(e.uid)?.play(this.effects),this.strokes.set(e.uid,t)}let i=t.status===`playing`?cI.findLast(([e])=>r>=e)?.[1]??0:0;for(let{uid:n,lane:a,x:o}of t.zombies){let s=this.troupe.neighbourOf(n),c=Math.abs(a-(t.lanes-1)/2)*2<i&&r<aI+.9;s&&(s.hums=Math.max(0,Math.min(1,s.hums+(c?e*.9*(.4+o/12):-e))))}this.fillTheAir(e,t,r),this.burst(r,t.lanes,n)}isHeard({kind:e,uid:t},n){return n>=aI+.1?!1:n>=rI-.05&&n<iI-.05?t===this.soloist:n>=(sI[e]??iI)}beatOf=({lane:e,col:t},n)=>n*4+e%2+t%3*.06;acts(e,t,n){let r={...e,silencedUntil:-1,act:`idle`,since:0,until:1/0};if(!this.isHeard(e,t))return r;let i=60/re.works.bpm,a=this.beatOf(e,t)%lI.every,o=lI.every-a;return o<lI.windup?{...r,act:`windup`,since:n-(lI.windup-o)*i,until:n+o*i}:a<lI.over?{...r,act:`recover`,since:n-a*i,until:n+(lI.over-a)*i}:r}fillTheAir(e,{zombies:t},n){if((this.nextNote-=e)>0||n>aI+.5)return;this.nextNote=uI*(n>iI?.5:1);let r=t.map(({uid:e})=>this.troupe.neighbourOf(e)).filter(e=>e&&e.hums>.8),i=r[Math.floor(Math.random()*r.length)];i&&this.effects.whisper(fI[Math.floor(Math.random()*2)],[i.x,i.y+i.height+.1,i.z/$],.38,1.6)}burst(e,t,n){let r=e>=aI?2:+(e>=iI);if(!(r<=this.hasBurst)&&(this.hasBurst=r,!(e-(r===2?aI:iI)>.5))){for(let e of[1.5,4.5,7.5])this.effects.confetti([e,.8,t/2],r===1?26:18);this.troupe.startle([4.5,0,t/2],2.2),r===1&&n?.triumph()}}gladden(e,t=1){e.jolt(2.6),this.effects.glitter([e.x,e.y+t*.8,e.z/$],7),this.effects.whisper(fI[1],[e.x,e.y+t+.15,e.z/$],.34,1.1),this.effects.ring([e.x,.05,e.z/$],.55,dI,.5)}},hI=`party`,gI=.25,_I={wide:{z:-.35,y:1.1},tall:{x:8.2,y:1.2}},vI={grumble:0,talk:1,alarm:2},yI=class{view=`wide`;until=0;urgency=vI.grumble;speaker=-1;effects;constructor(e){this.effects=e}begin(){this.until=0}say(e,t,n,{time:r},i,a){if(r<this.until&&t!==this.speaker&&i<=this.urgency)return;this.speaker=t,this.until=r+a,this.urgency=i;let{wide:o,tall:s}=_I;this.effects.take(hI,e,this.view===`wide`?[n.x,o.y,o.z]:[s.x,s.y,n.z],gI,a)}},bI=[2,.2,1.05],xI=[1.9,.38,.16],SI=.07,CI=11.4,wI=class{coming=[];nextFlake=0;handle(e){e.type===`avalancheSoon`?this.coming.push({what:`snow`,lane:e.lane,lanes:1,fromX:j.fromX,seconds:e.seconds,age:0}):e.type===`stompSoon`||e.type===`armSoon`?this.coming.push({what:`stomp`,lane:e.lane,lanes:e.lanes,fromX:e.col,seconds:e.seconds,age:0}):e.type===`avalanche`&&(this.coming=this.coming.filter(e=>e.what!==`snow`))}clear(){this.coming=[]}step(e,t){for(let t of this.coming)t.age+=e;if(this.coming=this.coming.filter(e=>e.age<e.seconds+.1),this.nextFlake-=e,!(this.nextFlake>0)){this.nextFlake=SI;for(let{what:e,lane:n,fromX:r,seconds:i,age:a}of this.coming)e===`snow`&&(t.crumble([r+Math.random()*(9.6-r),2.2+Math.random(),n+Math.random()],.06+.1*a/i),a>i*.5&&t.tremble(.012*a/i))}}mark(e){for(let{what:t,lane:n,lanes:r,fromX:i,seconds:a,age:o}of this.coming){let s=o/a,c=((t===`snow`?CI:9)-i)/2,l=r*$/2,u=i+c,d=(n+r/2)*$,f=.5+.5*Math.sin(o*(5+s*s*14));if(e.add(`danger`,u,d,c,l,t===`snow`?bI:xI,(t===`snow`?.55:.34)+.3*s+.15*f,c/l),t===`stomp`)for(let t=0;t<r;t++)e.add(`shade`,u,(n+t+.5)*$,.5+s*1.5,.4+s*.55,[.03,.01,.02],.35+s*.6)}}},TI={toot:{model:`toot`,size:1.2,trail:[1.5,.4,.18]},lullaby:{model:`lullaby`,size:1.15,trail:b4,glow:.12},high:{model:`high`,size:1.2,trail:[.7,1.2,1.5],glow:.15},loud:{model:`loud`,size:1.1,trail:[2.6,1.1,.2],glow:.15},mallet:{model:`mallet`,size:1.15,trail:[1.4,.5,.3],tumbles:!0,glow:.1},pick:{model:`pick`,size:1.2,trail:[1.3,.7,.3],tumbles:!0,glow:.2},banjo:{model:`banjolele`,size:1.15,trail:y4,tumbles:!0,glow:.1},chord:{model:`chord`,size:1.35,trail:[1.4,.35,.6],glow:.15},pillow:{model:`bolster`,size:1.15,trail:[1.4,.7,.5],tumbles:!0,glow:.08},alphorn:{model:`cowbell`,size:1.7,trail:[1.6,.9,.35],glow:.1},pluck:{model:`pluck`,size:.95,trail:[1.5,.8,1.1],glow:.12}},EI=e=>TI[e].trail,eL=class e extends hv{kind;age=0;look;static of(t,n,r){let i=t.model(TI[n].model);return i&&new e(i,n,r)}constructor(e,t,n){super(e,n),e.castsShadow=!1,this.kind=t,this.look=TI[t],this.dress.glow=this.look.glow??.5}update(e,t,n,r){let i=Math.floor(this.age*34);this.age+=e,this.x=t.x,this.y=t.y,this.z=t.z*$;let a=this.stand(n===`tall`?-1.5:-.35),o=P(this.age/.1);a.y-=this.crowd.rig.pivots[0][1],a.rz=this.look.tumbles?-this.age*7:-.28+Math.sin(this.age*22)*.16,a.sx=o*1.18*this.look.size,a.sy=a.sz=o*.98*this.look.size,this.pose.solve(),Math.floor(this.age*34)>i&&r.trail([this.x-.12,this.y,t.z],this.look.trail,.15*this.look.size)}mark(e,t){e.lob&&t.add(`target`,e.lob.x1,this.z,.24,.28,this.look.trail,.45)}},tL={cymbals:{word:`CRASH!`,size:.7,shake:.16,hop:1.9},cannon:{word:`BOOOM!`,size:1.15,shake:.26,hop:2.6,ownFire:!0},alphorn:{word:`PAAARP!`,size:.85,shake:.2,hop:0},triangle:{word:`TING!`,size:.42,shake:.05,hop:0},avalanche:{word:`FWUMP!`,size:.95,shake:.3,hop:0}},nL=[`DO YOU MIND!`,`WELL REALLY!`,`I WAS ASLEEP!`,`EXCUSE ME!`],rL=[`mmf…`,`five more…`,`not now, Mum`,`mnyam`],iL=.4,aL=[2.1,.7,.3],oL=.2,sL=.28;function cL(e,{zombies:t}){return e.type===`boss`?t.filter(({kind:e})=>e===`ida`).slice(0,1).map(({uid:e})=>e):e.type===`brokenUp`?[e.zombie,e.other]:`zombie`in e&&e.zombie!==null?[e.zombie]:[]}var lL=[`ONE`,`TWO`,`THREE`,`FOUR`,`FIVE`,`SIX`,`SEVEN`,`EIGHT`,`NINE`,`TEN`,`ELEVEN`,`TWELVE`],uL=`footsteps`,dL=`warden`,fL=[`…BOTHER.`,`…OH.`,`…WHERE?`],pL=2.6,mL=1.6,hL=2.2,gL=class{troupe;effects;lastSeen=new Map;nextYawn=0;lastPlayed=-1;nextSorry=0;nextGiggle=0;early=[];warnings=new wI;party;constructor(e,t){this.troupe=e,this.effects=t,this.party=new yI(t)}begin(){this.warnings.clear(),this.party.begin(),this.lastSeen.clear(),this.nextYawn=this.nextSorry=this.nextGiggle=0,this.early=[]}tick(e,t){this.party.view=t,this.early.length&&this.tellNewcomers();for(let{uid:t,x:n,y:r,z:i}of e.pickups)this.lastSeen.set(t,this.troupe.noteAt(t)??[n,r,i]);if(e.chairs?.music===`playing`?this.playAlong(e):e.chairs?.music===`silent`&&!e.chairs.isFull&&e.status===`playing`&&this.effects.stillness(oL,sL),(e.floor?.isStill||e.journey&&e.time<e.journey.since+M.amazed||e.breath?.phase===`silence`)&&this.effects.stillness(oL),!(e.time<this.nextYawn)){this.nextYawn=e.time+.9;for(let t of e.zombies)(e.time<t.drowsyUntil||t.act===`nod`||t.act===`seated`||t.act===`sleep`||t.act===`slumber`&&Math.floor(e.time/.9+t.look*9)%5==0)&&this.effects.zed([t.x,t.y+1.5,t.z]);for(let t of e.defenders)(e.time<t.asleepUntil||t.tucked>0)&&this.effects.zed([t.x,1.35,t.z])}}playAlong(e){let t=Math.floor(e.beat);if(t===this.lastPlayed)return;this.lastPlayed=t;let n=e.defenders[t%e.defenders.length];n&&this.troupe.playerOf(n.uid)?.play(this.effects)}handle(e,t){if(e.type===`armourOff`&&this.troupe.neighbourOf(e.zombie)?.waitForGlass(t.time,()=>this.handle(e,t)))return;this.warnings.handle(e);let n=cL(e,t).map(e=>({uid:e,before:this.troupe.neighbourOf(e)}));this.troupe.leftBehind.handle(e,this.troupe),this.common(e,t);for(let{uid:r,before:i}of n){let n=i??this.troupe.neighbourOf(r);n?n.acting.on?.(n,n.memory,e,this.effects):t.zombies.some(e=>e.uid===r)&&this.early.push({uid:r,event:e})}}tellNewcomers(){this.early=this.early.filter(({uid:e,event:t})=>{let n=this.troupe.neighbourOf(e);return n?.acting.on?.(n,n.memory,t,this.effects),!n})}common(e,t){let{troupe:n,effects:r}=this;switch(e.type){case`placed`:{let{x:n,z:i}=t.placeOf(e.lane,e.col);r.puff([n,.06,i+.2],6,.26,S4,[0,.15,.2]);break}case`hooked`:{let{x:i,z:a}=t.placeOf(e.lane,e.col);n.sendOff(e.defender,`hooked`),r.tell(`YOINK`,[i,1.2,a],.3);break}case`attack`:n.playerOf(e.defender)?.play(r);break;case`rings`:{let i=n.playerOf(e.defender);if(!i)break;let a=i.x,o=(e.lane+.5)*$;r.particles.add({shape:`halo`,colour:[.45,2.1,3],x:a,y:1,z:o,vx:16,vy:0,vz:0,from:.26,to:.76,life:(10.5-a)/16,age:0,gravity:0,drag:0,angle:0,spin:0,light:.78,strength:1.5});for(let i of e.cracked){let e=n.neighbourOf(i);e&&e.hearGlass(t.time,P((e.x-a)/16,0,.6),r)}break}case`launch`:n.playerNear(e.x,e.z)?.launch(e.kind,r);break;case`hit`:this.hit(e);break;case`fizzle`:r.puff([e.x,.4,e.z],3,.18,e.against===`snow`?[1,1,1.1]:S4);break;case`armourOff`:n.neighbourOf(e.zombie)?.loseArmour(e.armour,r,[e.x,0,e.z]);break;case`dozed`:n.neighbourOf(e.zombie)?.regrowArm();break;case`laneChange`:e.by!==void 0&&n.neighbourOf(e.zombie)?.hearBell(e.to>e.from?1:-1);break;case`departs`:this.noticeTheTrain(t);break;case`arrivesSoon`:r.strike(`NEXT STOP: BED?`,[4.5,1.6,t.lanes/2],.5,2,!1);break;case`arrives`:this.changeTrains(e,t);break;case`floorTurns`:e.hour&&this.countStroke(e.hour,t);break;case`armLost`:n.neighbourOf(e.zombie)?.loseArm();break;case`defeated`:this.defeated(e,t.level.special===`boss`);break;case`left`:case`overboard`:t.footsteps||n.finish(e.zombie,e.type);break;case`swallowed`:{let t=n.playerOf(e.defender)??null;t?.swallow(r),n.finish(e.zombie,`swallowed`,t);break}case`bite`:case`scuffle`:e.type===`bite`?n.playerOf(e.defender)?.bite(r):n.neighbourOf(e.other)?.hit(.7);break;case`wounded`:n.playerOf(e.defender)?.wound(e.stage,r);break;case`lost`:{if(e.kind===`combpaper`&&e.how===`spent`)break;let{x:i,z:a}=t.placeOf(e.lane,e.col),o=[i,.5,a],s=n.sendOff(e.defender,e.how);if(e.how===`spent`){r.puff(o,5,.3);break}if(e.how===`stolen`)break;r.shards(o,s?.standInFor??s?.acting.colour??y4,12),r.puff(o,6,.36),e.how===`smashed`&&(r.ring(o,1.1,y4,.5),r.tremble(.14)),r.say(e.how===`flattened`?`SPLAT`:e.how===`smashed`?`BONG`:`CRUNCH`,[o[0],1.3,o[2]],e.how===`smashed`?.42:.28);break}case`blast`:{let{word:t,size:i,shake:a,hop:o,ownFire:s}=tL[e.by],c=[e.x,.5,e.z];r.ring(c,e.radius,[2,1.3,.6],.6),r.ring(c,e.radius*.65,[1.6,.8,.5],.45),r.sparks(c,e.by===`triangle`?10:26,y4,e.radius*1.3),s||(r.flash(c,e.radius*1.5,y4,.3),r.puff(c,Math.round(6+e.radius*4),.5+e.radius*.1)),r.shout(t,[e.x,1.9+i*.5,e.z-.3],i,e.radius),r.tremble(a),r.freeze(.03+e.radius*.02),n.startle(c,o||e.radius*.7);break}case`frozen`:r.shout(`BONG`,[4.5,1.9,t.lanes/2-.4],1.1,9,1.4),r.ring([4.5,0,t.lanes/2],5,b4,.9),r.tremble(.12),n.startle([4.5,0,t.lanes/2],1.5);break;case`turned`:{let t=n.neighbourOf(e.zombie);t&&r.glitter([t.x,1.2,t.z/$],10,[1.2,.5,1.8]);break}case`shoved`:case`stunned`:{let t=n.neighbourOf(e.zombie);t?.hit(1.8),t&&r.sparks([t.x,1.3,t.z/$],6,x4);break}case`silenced`:{let t=n.playerOf(e.defender);t&&r.tell(`SHHH!`,[t.x,1.4,t.z/$],.3);break}case`bounce`:{let t=n.neighbourOf(e.zombie);t&&r.say(e.blocked?`BONK`:`BOING`,[t.x,1.6,t.z/$],.3);break}case`tantrum`:{let t=n.neighbourOf(e.zombie);t&&r.say(`ONE CLUE AWAY!`,[t.x,1.8,t.z/$],.22,1.4);break}case`grown`:{let t=n.playerOf(e.defender);t&&r.glitter([t.x,.9,t.z/$],12);break}case`spawn`:if(e.via===`trapdoor`||e.via===`conga`||e.via===`clock`||e.via===`ida`){let n=t.zombies.find(t=>t.uid===e.zombie);n&&r.puff([n.x,.1,n.z],6,.34)}break;case`noteBorn`:if(e.source===`pocket`){let n=t.pickups.find(t=>t.uid===e.pickup);n&&r.glitter([n.x,.6,n.z],7)}break;case`noteTaken`:case`noteGone`:{let t=this.lastSeen.get(e.pickup);t&&e.type===`noteTaken`&&(r.glitter([t[0],t[1]+.3,t[2]],9),r.flash([t[0],t[1]+.3,t[2]],.5,x4)),this.lastSeen.delete(e.pickup);break}case`pianoOff`:n.pianoOf(e.lane)?.wake(),r.shout(`RUNAWAY PIANO!`,[3,1.7,e.lane+.5],.4,1.6,1.4),r.tremble(.14);break;case`pianoHit`:n.pianoOf(e.lane)?.crash(),r.tremble(.08);break;case`ricochet`:r.ring([e.x,0,e.z],.7,y4,.3),e.zombie!==null&&e.streak>1&&r.tally(e.streak,[e.x,2,P(e.z,1,t.lanes-1)]),r.tremble(.03*Math.min(4,e.streak));break;case`musicStops`:for(let e of t.zombies)e.act===`gasp`&&r.say(`!`,[e.x,1.75,e.z],.34,.6);break;case`musicPlays`:r.tremble(.05);for(let{x:e,z:n}of t.defenders)r.glitter([e,1.2,n],4);break;case`sits`:r.puff([e.x,.1,e.z],5,.22),r.glitter([e.x,1,e.z],6),r.zed([e.x,1.35,e.z]);break;case`noise`:e.by===`baby`&&r.say(`WAAAH!`,[e.x,1.7,e.z],.36,.8),e.isHeard?r.ring([e.x,.05,e.z],e.loudness,e.woken.length>0?aL:b4,.55):r.say(`(nothing)`,[e.x,1.7,e.z],.22,.8),r.tremble(Math.min(.1,.02*e.woken.length));break;case`wakes`:r.say(nL[e.zombie%nL.length],[e.x,1.8,e.z],.22,1.1);break;case`dropsOff`:n.neighbourOf(e.zombie)?.regrowArm(),r.puff([e.x,.1,e.z],4,.22),r.zed([e.x,.9,e.z]);break;case`stirs`:{let t=n.neighbourOf(e.zombie);t&&r.say(rL[e.zombie%rL.length],[t.x,1.3,t.z/$],.2,1.4);break}case`tickets`:{let t=n.neighbourOf(e.zombie);t&&r.say(`tickets, please`,[t.x,1.9,t.z/$],.22,1.6);break}case`thrownOut`:this.flyOut(e);break;case`tosses`:{let t=n.neighbourOf(e.zombie),i=e.seconds*iL;t&&(r.say(`BRRRING!`,[t.x,1.5,t.z/$],.3,i),r.later(i,()=>r.bits.throw(`slipper`,[t.x,1,t.z/$],1,[(e.col+.5-t.x)*1.6,3,(e.lane-.4-t.z/$)*1.6],.1))),r.later(i+.35,()=>this.flyOut(e));break}case`nextCarriage`:for(let t of e.band)r.later(Math.random()*.35,()=>n.sendOff(t,`hooked`));r.shout(`YOINK!`,[4,1.9,t.lanes/2],.7,5,1.1);break;case`allOff`:for(let e of[2,4.5,7])r.confetti([e,.8,t.lanes/2],22);r.later(.8,()=>r.say(`OH! MY STOP!`,[4.5,2,2.5],.4,1.8));break;case`barks`:r.say(`PARP!`,[e.x,1.5,e.z],.36,.5),r.puff([e.x,.5,e.z],5,.3);for(let t of e.zombies)n.neighbourOf(t)?.jolt(2.6);break;case`scattered`:r.say(`BAAA!`,[e.x+.6,1.4,e.z],.34,.7),t.trial&&r.later(1.5,()=>{let{dog:e}=t.trial;e.pace<1&&r.say(`…parp`,[e.x,1.1,e.z],.2,.8)});for(let t of e.zombies)n.neighbourOf(t)?.jolt(1.6);break;case`penned`:r.glitter([e.x,.6,e.z],5),n.neighbourOf(e.zombie)?.jolt(1.3);break;case`turnedBack`:r.puff([e.x,.1,e.z],3,.18);break;case`unimpressed`:r.say(`HM.`,[e.x,1.1,e.z],.24,1);break;case`takesCharge`:{let t=n.neighbourOf(e.zombie);t&&r.tell(`HONK!`,[t.x,1.6,t.z/$],.28,.7);break}case`toldOff`:r.later(.85,()=>r.say(`WELL!`,[e.x,1.6,e.z],.3,.9));break;case`nodsOff`:{let t=n.playerOf(e.defender);t&&r.later(.5,()=>r.zed([t.x,1.4,t.z/$]));break}case`wakesUp`:{let t=n.playerOf(e.defender);t?.poke(),t&&r.say(`!`,[t.x,1.6,t.z/$],.4,.6);break}case`snoringStops`:r.holdTongues(!0);break;case`sorry`:{let i=n.neighbourOf(e.zombie);i&&t.time>this.nextSorry&&(this.nextSorry=t.time+hL,r.say(`SORRY`,[i.x,i.y+i.height+.15,i.z/$],.26));break}case`followsLight`:{let t=n.neighbourOf(e.zombie);t&&r.tell(`PUT THAT LIGHT OUT!`,[t.x,1.9,t.z/$],.24,1.2);break}case`mirrorTurns`:r.ring([e.x,0,e.lane+.5],e.seconds>0?.7:1,x4,.45),e.seconds===0&&r.glitter([e.x,.3,e.lane+.5],6);break;case`stepsIn`:{n.stepsIn(e);let{x:i,z:a}=t.placeOf(e.lane,e.col);r.later(ee.runs*.8,()=>{r.puff([i,.42,a],8,.44,S4),r.shout(`TA-DAA!`,[i,2.08,a],.27,1.6,.74)});break}case`reveille`:{let t=n.playerOf(e.defender);t&&r.shout(`TA-TA-RAAA!`,[t.x+1,1.9,t.z/$],.5,2.4,1.2);break}case`tuckedIn`:{let t=n.playerOf(e.defender);t&&(r.tell(`NIGHT NIGHT`,[t.x,1.6,t.z/$],.26,1.2),r.zed([t.x,1.4,t.z/$]));break}case`nudged`:{let t=n.playerOf(e.defender);t?.poke(),t&&e.left>0&&r.tell(`MMH`+`?`.repeat(3-e.left),[t.x,1.5,t.z/$],.26,.6);break}case`setOff`:{let n=t.zombies.find(t=>t.uid===e.zombie);n&&r.say(`EXCUSE US`,[n.x+.5,1.8,n.z],.26,1.4);break}case`tuckedUp`:r.tell(`THERE NOW`,[9,1.8,e.lane+.5],.34,1.4),r.puff([9.6,.8,t.lanes/2],14,.7);break;case`sunHears`:r.sparks([10.3,.7,e.lane+.5],3,x4);break;case`sunLulled`:r.tell(`ZZZ`,[10,1.6,t.lanes/2],.6,1.6),r.tell(`OH NO`,[2,1.7,e.lane+.5],.26,1.6);break;case`eyeSoon`:r.tell(`?`,[10,1.8,e.lane+.5],.5,e.seconds);break;case`arm`:{let t=e.lane+e.lanes/2;r.shout(`PAT PAT`,[5,1.8,t],.8,3),r.ring([5,0,t],3.2,b4,.6),r.tremble(.2);for(let t of e.players){let e=n.playerOf(t);e&&(e.flatten(),r.puff([e.x,.1,e.z/$],3,.22))}break}case`button`:r.tell(`CLICK`,[10,1.4,t.lanes/2],.5,1.4);break;case`morning`:if(e.scene===`note`){let t=n.playerOf(e.cornet);t&&(t.play(r),r.ring([t.x,.8,t.z/$],1.1,[.5,.3,.08],1.4),r.glitter([t.x,1.3,t.z/$],16))}e.scene===`asks`&&r.tell(p.sun.asks,[9.2,.9,t.lanes/2],.46,S.question);break;case`breath`:e.isLast||r.holdTongues(!1);break;case`crumbCounts`:e.count<e.of&&(n.finish(e.zombie,`left`),r.tally(e.count,[-1.7,2.1,t.lanes/2-.3]));break;case`thwarted`:{let n=t.zombies.find(t=>t.uid===e.zombie);n&&this.party.say(`OH.`,n.uid,n,t,vI.talk,.8);break}case`pushedOff`:r.puff([e.x,.1,e.lane+.5],6,.3),r.zed([e.x,1.5,e.lane+.5]);break;case`pianoBack`:r.puff([-.7,.1,e.lane+.5],6,.3),r.glitter([-.7,1.1,e.lane+.5],8);break;case`giggles`:t.time>this.nextGiggle&&(this.nextGiggle=t.time+pL,r.take(uL,`HEE HEE`,[e.x,1.5,e.z],.3,.9));break;case`caught`:e.crept>mL&&r.puff([e.x+.2,.06,e.z],4,.24,S4,[.3,.1,0]);break;case`tagged`:r.say(`GOT YOU!`,[.6,1.7,e.lane+.5],.32,1.1);break;case`givesUp`:r.puff([e.x,.1,e.z],4,.22),r.zed([e.x,.9,e.z]);break;case`comesApart`:r.say(`AHEM.`,[e.x,1.9,e.z],.3,.9),r.puff([e.x,.6,e.z],9,.4);break;case`clockRings`:r.take(uL,`RRRING!`,[e.x,1.5,e.z],.36,1.2),r.ring([e.x,.1,e.z],te.alarm.reaches,y4,.7);break;case`footstepsRound`:{let e=t.zombies.find(({kind:e})=>e===`warden`);e&&r.take(dL,`PHEEEP!`,[e.x,2,e.z],.36,1.4);break}case`drawsBreath`:r.take(dL,`PUT THAT LIGHT…`,[e.x,2.1,e.z],.3,e.seconds);break;case`blowsInVain`:r.later(te.warden.dawns,()=>r.take(dL,fL[ne(e.x,fL.length)],[e.x,2.1,e.z],.3,1.2));break;case`lampOut`:e.by===`warden`&&(r.take(dL,`…OUT!`,[e.x,2,e.z],.5,1.3),r.puff([e.x,.6,e.z],6,.3));break;case`lightsUp`:if(e.isLast)for(let e of[2,4.5,7])r.confetti([e,.8,t.lanes/2],18);break;case`alarm`:this.party.say(`RRRING!`,e.zombie,e,t,vI.alarm,1.2),r.ring([e.x,.6,e.z],.9,y4,.4);break;case`chairsFull`:r.later(.3,()=>{for(let n of e.isLast?[2,4.5,7]:[5.5])r.confetti([n,.8,t.lanes/2],e.isLast?30:18)});break;case`alone`:{let t=n.neighbourOf(e.zombie);t&&r.later(1.2,()=>r.say(`...oh`,[t.x,1.9,t.z/$],.26,1.1));break}case`won`:if(t.level.special!==`boss`)for(let e of[2,4.5,7])r.confetti([e,.8,t.lanes/2],26)}}flyOut({lane:e,col:t}){let{effects:n}=this,r=[t+.5,1.2,e-.1];n.puff(r,5,.3),n.takeNext(.7,`field`,`clang`,r,.24,.8),n.takeNext(1.5,`field`,`moo`,r,.22,1.1)}noticeTheTrain({lanes:e}){let{effects:t}=this,n=[4.5,1.6,e/2];t.strike(`PHEEEEP!`,n,.72,M.jerk-.15,!1),t.later(M.jerk,()=>{t.strike(`WE'RE MOVING?`,n,.74,M.amazed-M.jerk,!1);for(let n=0;n<e;n++)t.puff([9.2,.1,n+.5],6,.4)})}changeTrains({zombies:e},{lanes:t}){let{effects:n,troupe:r}=this;n.tremble(.12),n.strike(`ALL CHANGE!`,[4.5,1.6,t/2],.92,2.4,!1),e.forEach((e,t)=>{t%3||n.later(.7+t*.06,()=>{let t=r.neighbourOf(e);t&&n.say(`oh`,[t.x,1.9,t.z/$],.24,.9)})})}countStroke(e,t){let n=lL[e-1],r=[4.5,1.6,t.lanes/2];n?this.effects.strike(n,r,e===lL.length?.72:.6,.9,!0):(this.effects.strike(`THIRTEEN?`,r,.92,2.6,!1),this.effects.tremble(.2))}hit(e){let t=e.on===`body`,n=e.shotKind??`toot`,r=[e.x-.12,e.y||.65,e.z];this.troupe.neighbourOf(e.zombie)?.hit(t?1:.55),e.shotKind!==null&&(this.effects.flash(r,.55,EI(n),.13),this.effects.wave(r,.42,EI(n),.2,.7),this.effects.sparks(r,6,EI(n),2.1),n===`toot`&&this.effects.bits.throw(`toot`,r,2,[-1,1.6,.3],2.6))}defeated({zombie:e,kind:t,how:n,x:r,z:i},a){a&&n===`asleep`&&t!==`ida`?this.troupe.spare(e):(this.troupe.finish(e,n),n===`sunk`?this.effects.splash([r,0,i]):(n===`blast`||n===`piano`)&&this.effects.puff([r,.5,i],4,.35))}},_L=.12,vL=.4,yL=.45,bL={act:`idle`,since:0,lasts:1/0},xL=class{acted=0;cues=null;entered=1/0;act(e,t,n,r,i,a){if(this.entered+=r,n?this.follow(e,n,a):this.cues=null,e.gone)return this.entered=0,!1;let{hp:o}=E[t],{act:s,since:c,lasts:l}=this.doing(n),u={uid:0,kind:t,lane:aC.lane-.5,col:aC.x-.5,x:aC.x,z:aC.lane,hp:o,maxHp:o,act:s,since:-c,until:l-c,silencedUntil:-1,inSpotlight:!1,grown:!1,swallowed:s===`digesting`?`sleeper`:null,reads:null,host:null,strings:0,leanedOnBy:null,sheepCounted:0,asleepUntil:0,tucked:0,isUnderstudy:!1};return e.update(r,null,u,i,`wide`),!0}follow(e,{at:t,cues:n},r){(n!==this.cues||t<this.acted)&&(this.cues=n,this.acted=Math.min(t,0)-1e-6);for(let i of n)i.at>this.acted&&i.at<=t&&SL(e,i,r);this.acted=t}doing(e){if(this.entered<yL)return{act:`enter`,since:this.entered,lasts:yL};if(!e)return bL;let{at:t,cues:n}=e,r=n.find(e=>e.does===`hold`&&t>=e.at&&t<e.at+e.seconds);if(r?.does===`hold`)return{act:r.act,since:t-r.at,lasts:r.seconds};let i=n.filter(e=>e.does===`play`),a=i.findIndex(e=>e.at>t),o=i[a<0?i.length-1:a-1],s=i[a];if(s?.does===`play`){let e=s.at-(o?o.at+_L:-1/0),n=Math.min(s.draw??0,e);if(n>0&&t>s.at-n)return{act:`windup`,since:t-s.at+n,lasts:n}}let c=o?t-o.at:1/0;return c<_L?{act:`attack`,since:c,lasts:_L}:c<.52?{act:`recover`,since:c-_L,lasts:vL}:{act:`idle`,since:t,lasts:1/0}}};function SL(e,t,n){if(!e.leaving)switch(t.does){case`play`:return e.acting.on?.play?e.play(n):e.poke();case`poke`:return e.poke();case`swallow`:return e.swallow(n);case`throw`:return e.launch(`banjo`,n);case`farewell`:return e.leave(`spent`);case`bow`:return e.bow()}}var CL=e=>e in E,wL=1.15,TL=.8,EL=class{cast;title=[];overslept=[];waiting=[];alone=null;nextSnore=1;solo=new xL;snored=0;ground=()=>0;constructor(e){this.cast=e}get company(){return[...this.title,...this.alone?[this.alone]:[]].map(({who:e})=>e)}pose(e){if(this.ground=e.queue?.ground??(()=>0),!e.title)return;let t=({cast:e})=>e.map(e=>({who:e.who,x:e.x,z:e.z,on:e,actor:null}));this.title=t(e.title),this.overslept=t(e.title.overslept??e.title)}await(e,t,n){let r=e=>9.75+e%3*wL+(e>>1)%2*.3;this.waiting=e.map((e,i)=>({who:e,...n?{on:{who:e,x:0,z:0,yaw:0,does:`asleep`,lean:(i%2?-1:1)*(.07+i%3*.03)}}:{},x:r(i),y:this.ground(r(i)),z:(.45+i*2%5+i%3*.12)*$*t/5,actor:null}))}empty(){this.waiting=[],this.alone=null}present(e){return this.alone={who:e,x:aC.x,z:aC.lane*$,actor:null},{ida:3.8,bignan:2.4,bedsled:2,organ:1.9,doublebass:1.8,alphorn:2.5}[e]??2.02}on({at:e,...t}){return e===`title`?`morning`in t&&t.morning?[]:`overslept`in t&&t.overslept?this.overslept:this.title:e===`queue`?this.waiting:e===`portrait`&&this.alone?[this.alone]:[]}update(e,t,n,r,i,a=null){let{at:o}=r;this.snore(e,r,i),this.on(r).forEach((r,s)=>{let{who:c}=r;r.actor??=CL(c)?this.cast.player(c,.13+s*.17):this.cast.neighbour(c,.07+s*.619%.9),r.actor&&(this.cast.isPlayedBy(c,r.actor.crowd)?(r.actor.on=r.on??null,r.actor.x=r.x,r.actor.y=r.y??0,r.actor.z=r.z,o===`portrait`&&CL(c)&&`play`in r.actor?this.solo.act(r.actor,c,a,e,t,i)||(r.actor=null):r.actor.update(e,null,null,t,o===`portrait`||o===`title`?`wide`:n)):r.actor=null)})}snore(e,t,n){if(this.nextSnore-=e,this.nextSnore>0)return;this.nextSnore=TL;let r=this.on(t).filter(({on:e})=>e?.does===`asleep`),i=r[this.snored++%r.length];i&&n.zed([i.x,1.75,i.z/$])}submit(e,t){for(let{actor:n}of this.on(t))n&&(n.submit(),e.shade(n.x,n.y,n.z,n.footprint))}},eR=-Math.PI/2,tR=Math.PI/2,nR={from:-1.02,to:7.98,middle:3,half:.47,top:.6,bench:.36},rR=nR.middle-nR.half-.34,iR=(e,t,n)=>({who:e,look:t,x:(e=>7.42-.79*e)(n),z:rR}),aR={albert:iR(`sleeper`,.07,0),colonel:iR(`crossword`,.42,1),gerald:iR(`pillow`,.3,2),enid:iR(`potty`,.61,3),jean:iR(`duvet`,.2,4),ron:iR(`duvet`,.8,5),gordon:iR(`heavysleeper`,.5,6),percy:iR(`postman`,.35,7),nan:iR(`bignan`,.55,8),monty:iR(`goose`,.4,9),eric:iR(`earplugs`,.25,10),malcolm:{who:`milkman`,look:.3,x:-1.3,z:2.4}},oR={x:-2.2,z:1.3},sR={x:-1.15,z:1.45},cR=1.35,lR={wide:{malcolm:{x:.75,z:2.1},eric:{x:1.25,z:cR,up:.34},monty:{x:1.8,z:2.1},nan:{x:2.4,z:cR,up:.34},percy:{x:2.95,z:2.1},gordon:{x:3.5,z:cR,up:.34},ron:{x:4.05,z:2.1},jean:{x:4.8,z:2.1},enid:{x:5.3,z:cR,up:.34},colonel:{x:5.85,z:2.1},gerald:{x:6.4,z:cR,up:.34},albert:{x:6.95,z:2.1}},tall:{malcolm:{x:.95,z:1.85},eric:{x:1.9,z:.95},percy:{x:2.9,z:1.85},jean:{x:3.9,z:1},colonel:{x:4.9,z:1.85},gerald:{x:5.9,z:1},monty:{x:.95,z:4.75},gordon:{x:1.9,z:5.65},ron:{x:2.9,z:4.8},nan:{x:6,z:5.55},enid:{x:4.9,z:4.8},albert:{x:3.9,z:5.7}}},uR={x:9.28,z:nR.middle},dR=[{who:`cornet`,x:6.9,z:3.94},{who:`tuba`,x:5.35,z:3.96},{who:`bassdrum`,x:3.9,z:3.92},{who:`gramophone`,x:2.62,z:3.84},{who:`accordion`,x:1.1,z:3.78}],fR={x:3.26,z:nR.middle+nR.half-.16},pR={up:.36,x:nR.from-.24,z:nR.middle+nR.half-.12},mR=(e,t,n,{up:r=0,out:i=0,fore:a=0,forth:o=0,hand:s=0})=>{let c=e.j(`arm`+t),l=e.j(`fore`+t),u=e.j(`hand`+t);c.rz=F(c.rz,r,n),c.ry=F(c.ry,i,n),l.rz=F(l.rz,a,n),l.ry=F(l.ry,o,n),u.rz=F(u.rz,s,n)},hR={albert(e,t,n){e.j(`head`).rx+=.16*n,e.j(`torso`).rz-=.1*R(t,.1,.6,1.8,2.6),mR(e,`L`,n*.8,{up:-.2,out:.5,fore:.7,hand:.2})},colonel(e,t){let n=R(t,.1,.35,1.9,2.15),r=Math.floor((t-.3)/.27),i=Math.sin(t*23)*.5+.5;e.j(`paper`).y-=.1*n,e.j(`paper`).rz+=.08*n,mR(e,`R`,n,{up:-.12+i*.1,out:.55-P(r,0,5)*.1,fore:.7,forth:.5,hand:-.3+i*.2}),e.j(`head`).rz=F(e.j(`head`).rz,-.06,n),e.eyes.look(F(0,.28-r*.1,n),F(.05,-.22,n),.1),mR(e,`R`,L(t,2.2,2.5),{up:.02,out:.75,fore:.35,hand:.1})},gerald(e,t,n){let r=R(t,1.3,1.6,2.6,3);e.j(`head`).ry+=.12*Math.sin(t*7)*R(t,.1,.3,1,1.3),mR(e,`R`,n*(1-r),{up:-.1+Math.sin(t*11)*.07,out:.15,fore:1.1,hand:-.2}),mR(e,`L`,r,{up:.32+Math.sin(t*5)*.03,out:-.5,fore:.15,hand:-.25})},enid(e,t){let n=R(t,.1,.4,1.5,1.9),r=Math.max(0,Math.sin(t*9)),i=R(t,1.9,2.15,2.9,3.2);mR(e,`L`,n,{up:.95-r*.1,out:-.25,fore:1,forth:-.6,hand:-.3}),e.j(`pot`).rx+=r*n*.05,mR(e,`R`,i,{up:-.38,out:-.35,fore:.25,hand:-.1}),e.j(`torso`).rz-=i*.14,e.j(`head`).ry*=1-i*.5},ron(e,t,n){mR(e,`L`,n,{up:-.05+Math.sin(t*17)*.02,out:1,fore:.05,hand:.15}),e.j(`torso`).rx+=.16*n,e.j(`head`).rx-=.06*n},jean(e,t){let n=R(t,.3,.6,.8,1.2)+R(t,1.5,1.8,2,2.4),r=R(t,.1,.3,2.6,3);for(let t of[`L`,`R`])mR(e,t,r,{up:-.42+n*.14,out:t===`L`?-.3:.3,fore:.5+n*.7,hand:-.2});e.j(`torso`).rz+=n*.14,e.j(`torso`).rx-=n*.1},percy(e,t){let n=R(t,0,.3,1,1.2),r=R(t,1.2,1.45,2.8,3.1);mR(e,`R`,n,{up:.16,out:.1,fore:1.1,forth:.5,hand:-.4}),mR(e,`L`,r,{up:-.22+Math.max(0,Math.sin(t*8))*.07,out:-.55,fore:.1,hand:-.15}),e.j(`head`).rz=F(e.j(`head`).rz,-.08,n)-r*.12,e.j(`head`).ry+=r*.35-n*.2,n>.5&&e.eyes.look(-.1,-.25,.1),r>.3&&e.eyes.look(.25,-.2,.1),e.j(`cap`).y+=R(t,1.15,1.25,1.3,1.5)*.06},nan(e,t,n){let r=R(t,.4,.7,2.4,2.9);mR(e,`R`,r,{up:.12+Math.sin(t*13)*.09,out:-.75,fore:.35+Math.cos(t*13)*.1,hand:.1}),e.j(`torso`).rx+=r*.08,e.j(`torso`).rz-=n*.08},eric(e,t){let n=R(t,.05,.15,1.5,1.9),r=L(t,1.9,2.2);for(let[t,r]of[[`L`,-1],[`R`,1]])mR(e,t,n,{up:.55,out:-r*.9,fore:.3,hand:.3});e.j(`jaw`).rz-=n*.5,e.j(`torso`).sy*=1+n*.06,e.j(`head`).rz+=n*.16,e.eyes.look(r*.4*Math.sin(t*4),.1,.1)},malcolm(e,t){let n=R(t,0,.4,1.1,1.4),r=R(t,1.2,1.5,1.95,2.1),i=R(t,2.05,2.3,2.7,3.1);mR(e,`R`,n,{up:.5,out:.1,fore:.6,hand:.35}),mR(e,`R`,r,{up:.35,out:.1,fore:1.5,forth:.55,hand:1}),e.j(`head`).rz+=r*.32+n*.1,mR(e,`L`,i,{up:-.35,out:.3,fore:.35,hand:-.2}),e.j(`torso`).rz-=i*.24}},gR=-.42,_R={up:.9,bites:1.15,down:1.9,chews:5.2,all:7.4},vR=3,yR=new X().setStyle(`#f7d2bd`),bR=e=>Math.atan2(Math.sin(e),Math.cos(e)),xR=1.1,SR=.72,CR=.62,wR={albert:`albert`,colonel:`gerald`,gerald:`colonel`,enid:`jean`,ron:`jean`,jean:`ron`,percy:`nan`,nan:`monty`,eric:`malcolm`,malcolm:`eric`},TR=new Set([`colonel`,`percy`,`gordon`,`malcolm`]),ER=class{name;seat;me;toast;turning=new z(2.1,.42);nod=new z(2.6,.4);rise=new z(1.9,.5);eaten;sinceBite;constructor(e,t,n){let r=this.seat=aR[e];this.name=e,t.dress.skin=t.dress.skin.clone().lerp(yR,.55),this.me=t;let i=n.model(`toast`);this.toast=i&&new ej(i,r.look),this.eaten=Math.floor(r.look*7)%vR,this.sinceBite=r.look*13.7%_R.all}towards({x:e,z:t},n){return P(bR(Math.atan2(-(t-this.me.z),e-this.me.x)-n),-1.25,1.25)}update(e){let{me:t,seat:n}=this,r=e.isTaken?0:e.dt,i=I(e.posed),a=lR[e.view][this.name],o=this.placeAt(e);t.x=F(o.x,a.x,i),t.z=F(o.z,a.z,i),t.y=0,t.update(r,null,null,0,`wide`),e.isTaken&&t.eyes.step(e.dt*.7);let s=t.j(`root`).sy,c=t.j(`root`).sx;t.pose.rest();let l=t.j(`root`),u=F(eR+(e.view===`tall`?this.name===`malcolm`?bR(e.us-eR)*.6:P(bR(e.us-eR)*.8,-.72,SR):0)+(n.look-.5)*.16,e.us,Math.max(i,e.hush*.35));l.x=t.x,l.z=t.z,l.ry=u,l.sx=l.sz=c,l.sy=s,this.sit(s,i,a.up??0),this.shuffle(Math.sin(Math.PI*i)*Math.min(1,Math.hypot(a.x-o.x,a.z-o.z)*2)),a.z>nR.middle&&(l.y+=Math.sin(Math.PI*i)*xR);let d=e.speaker?this.heeds(e):0,f=bR(e.us-u),p=e.speaker?this.glance(e,u,f):0,m=Math.max(e.hush,i),h=this.turning.step(F(F(Math.sin(t.clock*.31+n.look*9)*.3,p,d),P(f,-1.3,1.3),m),r),g=t.j(`head`),_=t.j(`torso`);_.ry=h*.28,g.ry=h*.8;let v=1-Math.max(m,d*.5),y=this.eat(r,v);_.rz=.02+Math.sin(t.clock*1.5)*.008-y.lean*.1,_.sy=1+Math.sin(t.clock*1.5)*.01,g.rz=this.nod.step(.14-y.lean*.12+m*.06,r),g.rx=Math.sin(t.clock*.47+n.look*5)*.05,t.j(`jaw`).rz=.07-y.opens*.34-y.chews*(.05+.05*Math.sin(t.clock*9)),this.hold(e,y.lifts*v,i);for(let e of[`bagL`,`bagR`])t.j(e).hidden=!0;d>.3&&t.eyes.look(P(p*.3,-.35,.35),.04,.1),m>.4&&t.eyes.look(0,.12,.1),t.face(gR+y.chews*.06,gR+y.chews*.06,.028+e.hush*.015,-.3-e.hush*.15),this.remark(e),this.dress(e)}placeAt({moment:{scene:e,at:t}}){if(this.name!==`malcolm`)return this.seat;let n=e===`morning`?0:e===`table`?L(t,A+.35,A+1.3):1,r=e===`photograph`?1:e===`shhh`?L(t,b.clinks,b.turns+.1):0;return{x:F(F(this.seat.x,oR.x,n),sR.x,r),z:F(F(this.seat.z,oR.z,n),sR.z,r)}}shuffle(e){let{me:t}=this,n=Math.sin(t.clock*15);t.j(`root`).rx+=n*.09*e,t.j(`root`).y+=Math.abs(n)*.04*e,t.j(`legL`).rz+=n*.35*e,t.j(`legR`).rz-=n*.35*e}remark(e){let{me:t}=this;if(e.name===this.name){let n=ez(e.said,y.shown),r=n*Math.max(0,Math.sin(e.said*19)*Math.sin(e.said*5.3+1));t.j(`jaw`).rz-=r*.3,t.j(`head`).rz+=r*.03,hR[this.name]?.(t,e.said,n)}else e.name===`eric`&&this.name!==`gordon`?function(e,t,n){let r=R(t,.12,.22,1.3,1.9)*n;r<=0||(e.j(`head`).rx+=r*.22,e.j(`torso`).rz+=r*.08,e.face(r*1.1-.3,r*.9-.3,0,.3*r))}(t,e.said,P(1.2-Math.abs(t.x-aR.eric.x)*.28)):e.name===`nan`&&this.name===`monty`?this.isWiped(e.said):e.name===`gerald`&&this.name===`colonel`&&(t.j(`paper`).y-=.24*R(e.said,.1,.5,y.shown-.5,y.shown))}isWiped(e){let{me:t}=this,n=R(e,.55,.8,2.3,2.8);t.j(`neck0`).rz-=R(e,0,.2,.4,.7)*.5,t.j(`neck1`).rx+=n*.3,t.j(`head`).rx-=n*(.35+Math.sin(e*13)*.12),t.face(n*1.2-.35,n*.9-.35,0,.3*n)}glance(e,t,n){let r=e.name===this.name?aR[wR[this.name]??this.name]:e.speaker,i=r===this.seat?0:this.towards(r,t);return P(P(n,-.5,.5)*.5+i*.5,-.62,CR)}dress(e){let{me:t}=this;switch(this.name){case`jean`:for(let e of[`jean`,`fringe`,`perm`,`gown`])t.j(e).hidden=!1;t.j(`ron`).hidden=t.j(`cap`).hidden=!0;break;case`monty`:for(let e of[`downAL`,`downAR`,`downB`,`downCL`,`downCR`,`tail`,`hair`])t.j(e).hidden=!1;break;case`percy`:t.j(`bicycle`).hidden=t.j(`post`).hidden=!0,t.j(`fourteen`).hidden=e.posed>.5;break;case`colonel`:t.j(`paper`).hidden=e.posed>.5;break;case`gordon`:t.face(1,1,0,.1),t.j(`head`).rz=.5+Math.sin(t.clock*1.3)*.05,t.j(`head`).ry=0,t.j(`jaw`).rz=-.3-Math.max(0,Math.sin(t.clock*1.3))*.25;break;case`nan`:t.j(`clock`).hidden=!0}}sit(e,t,n){let{me:r}=this,i=r.j(`root`),a=this.name!==`malcolm`,o=r.pose.rig.pivots[r.pose.rig.index.get(`legL`)??0][1]*e,s=a?1-t:0;i.y=this.rise.step((nR.bench-o)*s+n*t,1/60);for(let e of[`L`,`R`])r.j(`leg`+e).rz=1.35*s,r.j(`leg`+e).ry=(e===`L`?-1:1)*-.1*s,r.j(`foot`+e).rz=-.2*s}heeds({speaker:e,said:t}){let n=Math.abs(e.x-this.me.x),r=.12+n*.09;return R(t,r,r+.35,1.9+this.seat.look,2.6+this.seat.look)*P(1.35-n*.26)}eat(e,t){t>.6&&(this.sinceBite+=e),this.sinceBite>_R.all&&(this.sinceBite=0,this.eaten=(this.eaten+1)%vR);let n=this.sinceBite,r=R(n,0,_R.up,_R.bites+.1,_R.down);return{lifts:r,opens:R(n,.55,_R.up,_R.bites-.06,_R.bites),lean:r,chews:R(n,_R.bites,_R.bites+.2,_R.chews-.4,_R.chews)*t}}hold(e,t,n){let{me:r}=this,i=e.hush*(1-n),a=r.j(`armR`),o=r.j(`foreR`),s=r.j(`handR`),c=Math.max(t,i);a.rz=F(F(-.62,-.34,c),-1.25,n),a.ry=F(F(-.05,.1,c),0,n),o.rz=F(F(.62,1.55,c),.1,n),o.ry=F(F(.35,.95,c),0,n),s.rz=F(F(.1,.25,c),0,n),r.j(`armL`).rz=F(-.66,-1.25,n),r.j(`armL`).ry=.06*(1-n),r.j(`foreL`).rz=F(.6,.1,n),r.j(`foreL`).ry=-.5*(1-n),r.j(`handL`).rz=F(-.05,0,n)}settle(e){this.me.pose.solve();let{toast:t}=this;if(!t)return;let n=t.place(0,0,0,0),r=this.me.pose.worldOf(`handR`);n.hidden=e.hush>.5||e.posed>.1||TR.has(this.name);let i=(this.eaten+ +(this.sinceBite>_R.bites))%vR;for(let e=0;e<vR;e++)t.j(`slice${e}`).hidden=e!==i;let[a,o,s]=[.085,.02,0],c=Float64Array.from(r);for(let e of[0,4,8])c[e+3]+=r[e]*a+r[e+1]*o+r[e+2]*s;n.loose=c,n.hidden&&(n.loose=new Float64Array(12)),t.pose.solve()}submit(){this.me.submit(),this.toast?.submit()}},ez=(e,t)=>L(e,0,.25)*(1-L(e,t-.4,t)),tz=class e{me;constructor(e){this.me=e}static from(t){let n=t.neighbour(`sheep`,.5);return n&&new e(n)}update(e){let{me:t}=this;t.x=fR.x,t.z=fR.z,t.update(e,null,null,0,`wide`);let n=t.j(`root`),{sx:r,sy:i,sz:a}=n,o=R(t.clock*.09%1,.5,.56,.84,.9),s=Math.sin(t.clock*8)*(1-o);t.pose.rest(),Object.assign(n,{x:t.x,y:-.27,z:t.z-.18*(1-o),ry:eR+.18,sx:r,sy:i,sz:a}),t.j(`n6`).hidden=!1;for(let e of[`foreL`,`foreR`])t.j(e).rz=1.2;t.j(`head`).rz=-.12+o*.3+s*.03,t.j(`head`).rx=Math.sin(t.clock*.7)*.1,t.j(`earL`).rx=-s*.1,t.j(`earR`).rx=s*.1,t.face(-.2+(1-o)*.5),t.pose.solve()}},nz=3.2,rz=1.5,iz=class{puff=new z(3,.4);turn=new z(1.5,.7);sink=new z(.9,.85,1);lift=new z(3.5,.6);awake=0;peeking=0;time=0;nextSnore=2;wake(e,t){this.awake=Math.max(this.awake,e),this.puff.kick(t)}peek(e){this.peeking=rz,this.puff.kick(e)}perform(e,t,n){this.time+=t,this.awake=Math.max(0,this.awake-t),this.peeking=Math.max(0,this.peeking-t),e.eyes.step(t);let{time:r,awake:i,peeking:a}=this,o=this.sink.step(i>0?0:1,t),s=Math.max(0,this.puff.step(0,t)),c=Math.max(R(r*.13%1,.62,.64,.72,.75)*L(o,.8,1),P(this.lift.step(a>0?1.15:0,t),0,1.15)),l=Math.sin(r*1.35)*.5+.5,u=e.j(`body`),d=e.j(`head`);u.stretch(1+l*.025*o-o*.06+Math.min(.16,s*.5)),u.rz=-.05*o,d.rz=-o*.24+l*.03+c*.12,d.rx=o*.16,d.ry=this.turn.step(i>0?n:0,t);for(let[t,n]of[[`wingL`,-1],[`wingR`,1]])e.j(t).rx=n*(.04+P(s)*.9);let f=F(.12,1,o);return e.face(f,f*(1-c*.8),-.01*i,i>0?-.35:.1),o<.9||a>0||(this.nextSnore-=t)>0?!1:(this.nextSnore=nz,!0)}},az={square:{part:`cosy`,tall:.24},opera:{part:`helmet`,tall:.22},pier:{part:`sailor`,tall:.25},summit:{part:`beanie`,tall:.27},tower:{part:`owl`,tall:.43},junction:{part:`cosy`,tall:.24},glow:{part:`cosy`,tall:.24},works:{part:`cosy`,tall:.24}},oz=.7,sz=e=>Math.atan2(Math.sin(e),Math.cos(e)),cz=class extends hv{world;nod=new z(2.6,.5);side=new z(2.4,.5);topNod=new z(2.3,.11);topSide=new z(2,.1);hop=new z(3.2,.3);sleep=new iz;round=new z(1.1,.75);age;constructor(e,t,n){super(e,.51),this.world=t,this.age=n?0:9}get tall(){return az[this.world].tall}jump(e){this.hop.kick(e),this.topSide.kick(e*2),this.sleep.peek(e)}startle(){this.sleep.peek(4)}update(e,t,n,r,i){this.age+=e;let a=this.nod.step(n,e)-n,o=this.side.step(r,e)-r,s=this.topNod.step(n,e)-n,c=this.topSide.step(r,e)-r;this.pose.rest(),this.j(`root`).loose=t;let{part:l}=az[this.world],u=this.j(l),d=oe(this.age*2.6);u.hidden=!1,u.rz=a*.3,u.rx=o*.3,u.y=Math.max(0,this.hop.step(0,e))*.5+(1-d)*oz,u.stretch(1+Math.max(-.25,Math.min(0,this.hop.at)));let f=this.trail(e,s,c,i);return this.pose.solve(),f}trail(e,t,n,r){let i=e=>this.j(e);switch(this.world){case`square`:case`junction`:case`glow`:case`works`:i(`cosyTop`).rz=t*1.5,i(`cosyTop`).rx=n*1.7;break;case`opera`:i(`horn`).rx=.34+n*2.4+t*.9,i(`horn`).rz=t*1.3;break;case`pier`:i(`duck`).rx=n*1.2,i(`duck`).rz=t*1.4,i(`duck`).y=Math.abs(t)*.05;break;case`tower`:{let a=this.sleep.perform(this,e,0),{round:o}=this,s=o.at+sz(r-o.at);return Math.abs(o.at)>Math.PI&&(o.at=sz(o.at)),i(`body`).ry=this.age<e*2?o.at=r:o.step(s,e),i(`body`).rz+=t*.55,i(`body`).rx=n*.6,i(`head`).rz+=t*.5,i(`head`).rx+=n*.5,a}case`summit`:i(`bobble`).rz=t*1.4,i(`bobble`).rx=n*1.6;for(let[e,r]of[[`L`,1],[`R`,.8]])i(`string`+e).rz=t*2*r,i(`string`+e).rx=n*1.8*r}return!1}},lz=1.02,uz={x:nR.from+.16,y:nR.top+.004,z:nR.middle+nR.half-.08,size:1.3},dz=new J(uz.x,uz.y+.165*uz.size,uz.z),fz=new J(.55,-.8,-.1).normalize(),pz={up:new J(Math.sin(27*Math.PI/180),Math.cos(27*Math.PI/180),0),long:.27},mz={wide:[{x:1.6,z:6.3},{x:5.1,z:5.35}],tall:[{x:-1.5,z:4.9},{x:-1.4,z:1.2}]},hz={presses:.9,turns:1.7},gz=3.1,_z=.34,vz=.75,yz=class extends hv{egg;head=new z(2.4,.42);arm=new z(3.2,.5);turning=new z(1.8,.5);hairs=[new z(2.4,.16),new z(2.1,.14)];hat=null;since=0;constructor(e,t){super(e,.37);let n=t.model(`egg`);this.egg=n&&new ej(n,.4)}wear(e,t){e&&t&&this.hat?.world!==e&&(this.hat=new cz(t,e,!1))}update(e){let{dt:t,moment:{scene:n,at:r},view:i}=e;e.isTaken||(this.clock+=t,this.since+=t),this.eyes.step(t),e.isTaken||(n===`photograph`?this.run(r,i,e.us,t):this.breakfasts(e),this.finish(t,e.us),n===`shhh`&&this.dunk(R(r,b.dips-.3,b.dips,b.dips+.3,b.dips+.55)),this.serve(e))}breakfasts({dt:e,us:t,hush:n,moment:{scene:r,at:i},speaker:a,said:o}){this.x=pR.x,this.z=pR.z,this.y=pR.up;let s=r===`shhh`||r===`table`&&i>A?r===`shhh`?1:L(i,A,A+.6):0,c=r===`shhh`?R(i,b.dips-.5,b.dips,b.dips+.35,b.dips+.7):0,l=r===`shhh`?R(i,b.dips+.55,b.dips+.95,b.clinks-.3,b.clinks):0,u=r===`shhh`?L(i,b.clinks,b.clinks+.12):0,d=Math.sin(this.clock*se/1.5),f=a?R(o,.2,.6,2.4,3):0,p=this.turning.step(F(-.62+Math.sin(this.clock*.5)*.15,F(-.4,t,Math.max(u*.3,n)),s),e||1e-4),m=this.stand(p);m.rz=-s*.06*(1-u)-c*.14,m.sy=1+u*.05*(1-n);let h=this.j(`head`);h.rz=this.head.step(.16-s*.26*(1-u)-c*.14+l*.32+f*.05,e),h.rx=l*.16+Math.sin(this.clock*.8)*.04;let g=this.arm.step(F(F(.1-d*.22,.28,s),F(.42,.62,l),Math.max(c,l)),e);this.j(`armR`).rz=g,this.j(`armR`).ry=F(0,.12+c*.12+l*.35,s),this.j(`foreR`).rz=F(F(.6+d*.2,.9,s),F(.12,.15,l),Math.max(c,l)),this.j(`foreR`).ry=l*1.2,this.j(`handR`).rz=F(F(-d*.3,.2,s),F(-2.2,.3,l),Math.max(c,l)),this.j(`armL`).rz=F(-.55,.25,s*(1-l))+u*.5*(1-n),this.j(`armL`).ry=-s*.2,this.j(`foreL`).rz=F(.7,1.2,s),this.j(`mouth`).sy=1+l*.4+u*.9*(1-n)+s*.4,this.j(`toast`).hidden=!1,this.j(`breadstick0`).hidden=!0,s>.5&&u<.5&&this.eyes.look(0,-.24,.1),u>.5&&this.eyes.look(n>.5?0:-.35,.1,.1);let _=+(l>.8);this.face(F(.1,-.35,s)*(1-_)+_-u*.2,void 0,.01+s*.03+u*.02,.25+s*.3)}exposure(e,t){let n=n=>{this.stage(w.flashes-_z*(1-n),e,t),super.submit(),this.hat?.submit()};n(0);let r=new J(this.x,0,this.z);n(1);let i=new J(this.x,0,this.z),a=new J(vz,0,vz);return{crowds:this.crowds,from:r.clone().min(i).sub(a).setY(-.15),to:r.max(i).add(a).setY(2.1),pose:n}}stage(e,t,n){this.run(e,t,n,1),this.finish(1/30,n)}run(e,t,n,r){let i=Math.min(e,w.flashes),[a,o]=mz[t],s=R(i,w.sets-.2,w.sets,hz.presses,hz.turns),c=P((i-w.runs)/(w.flashes+.35-w.runs)),l=c*c*(.35+.65*c);this.x=F(a.x,o.x,l),this.z=F(a.z,o.z,l);let u=this.runs(c,i),d=n+Math.PI,f=Math.atan2(-(o.z-a.z),o.x-a.x),p=this.stand(this.turning.step(F(d,f,L(i,hz.turns,w.runs)),r||1e-4));this.y=p.y=Math.abs(u)*.1*L(c,0,.1),p.rz=-.22*L(c,0,.15)+s*.05,this.j(`head`).rz=.2+L(c,0,.1)*.12,this.j(`armR`).rz=F(-.9,.75,s)+u*.9,this.j(`foreR`).rz=.5,this.j(`armL`).rz=F(-.9,.3,s)-u*.9,this.j(`foreL`).rz=.9,this.j(`legL`).rz=+u,this.j(`legR`).rz=+-u,this.j(`mouth`).sy=1.5,this.j(`toast`).hidden=!1,this.j(`breadstick0`).hidden=!0,this.face(-.5,-.5,.04,.4)}runs(e,t){return e>0?Math.sin((t-w.runs)*gz*se):0}finish(e,t){let n=this.j(`root`),r=this.j(`head`);n.sx=n.sz=lz,n.sy*=lz,this.hairs.forEach((t,i)=>{let a=this.j(i?`hairR`:`hairL`);a.rx=t.step((n.rz+r.rx)*(i?1.4:1),e),a.rz=t.at*.6}),this.pose.solve(),this.hat?.update(e,this.pose.worldOf(`head`).slice(),n.rz+r.rz,n.rx+r.rx,t-n.ry)}dunk(e){if(e<=0)return;let t=this.pose.worldOf(`toast`),{up:n,long:r}=pz,i=new J(0,0,1),a=fz.clone().cross(i).normalize(),o=a.clone().cross(fz),s=new wi().makeBasis(fz,a,o).multiply(new wi().makeBasis(n,n.clone().cross(i),i.clone()).transpose()),c=dz.clone().addScaledVector(fz,-r*lz),l=s.elements,u=[l[0]*lz,l[4]*lz,l[8]*lz,c.x,l[1]*lz,l[5]*lz,l[9]*lz,c.y,l[2]*lz,l[6]*lz,l[10]*lz,c.z],d=this.pose.worldOf(`handR`),f=Float64Array.from(d);for(let[n,r]of[[3,c.x-t[3]],[7,c.y-t[7]],[11,c.z-t[11]]])f[n]+=r*e;this.j(`toast`).loose=Float64Array.from(t,(t,n)=>F(t,u[n],e)),this.j(`handR`).loose=f,this.pose.solve()}serve({moment:{scene:e,at:t}}){let{egg:n}=this;if(!n)return;let r=n.place(uz.x,uz.y,uz.z,-.5),i=e===`table`?t-A:e===`shhh`?9:-1;r.hidden=i<0,r.size(uz.size),n.j(`egg`).y=(1-oe(i*3))*.35;let a=n.j(`spoon`),o=e===`shhh`?L(t,b.clinks-.28,b.clinks):0,s=e===`shhh`?R(t,b.clinks,b.clinks+.02,b.clinks+.1,b.clinks+.6):0;a.x=.15,a.z=.06,a.y=.11*(1-o**2),a.rz=1-o+s*Math.sin(t*90)*.06,n.pose.solve()}submit(){super.submit(),this.hat?.submit(),this.egg?.submit()}get crowds(){return[this.crowd,...this.hat?[this.hat.crowd]:[]]}},bz={cornet:{forward:-.98,aside:.12,up:.2,turn:.1,dream(e,t){e.j(`bell`).size(1+t*.03);for(let n of[`L`,`R`])e.j(`cheek`+n).size(.9+Math.max(0,t)*.5)}},tuba:{forward:-1.02,aside:-.1,up:.16,turn:-.12,dream(e,t){e.j(`belly`).size(1+t*.04)}},bassdrum:{forward:.52,aside:.1,up:.18,turn:Math.PI+.38,dream(e,t){e.j(`moustacheL`).rx=-t*.12,e.j(`moustacheR`).rx=t*.12}},gramophone:{forward:-.55,aside:.1,up:.3,turn:-.2,dream(e,t,n){e.j(`horn`).rz=-.95+t*.05,e.j(`neck`).rz=-.5,e.j(`record`).ry=-n*.7}},accordion:{forward:-.5,aside:0,up:.3,turn:.5}},xz=class e{at;me;constructor(e,t){this.at=e,this.me=t}static from(t,n,r){let i=t.player(n.who,.11+r*.137%.87);return i&&new e(n,i)}update(e){let{me:t,at:n}=this,r=bz[n.who];t.x=n.x,t.z=n.z,t.update(e,null,null,0,`wide`);let i=t.j(`root`),a=Math.sin(t.clock*1.25),o=R(t.clock*.083%1,.9,.91,.915,.95);i.x=n.x,i.z=n.z,i.y=r.up,i.ry=tR+r.turn,i.rz=F(r.forward,r.forward*.8,o)+a*.012,i.rx=r.aside,i.sy*=1+a*.02,t.face(1,1,-.01,.12),r.dream?.(t,a,t.clock),t.pose.solve()}},Sz={sharpFrom:-4.4,wide:{yaw:-47,pitch:[11,11],distance:22,from:[6.5,0,.3],to:[9.1,2.1,2.5],above:.5,fills:.56,aside:[-.04,-.22]},tall:{yaw:-47,pitch:[13,13],distance:22,from:[6.6,0,.2],to:[9.2,1.9,2.6],above:.5,fills:.86,aside:[0,-.16]}},Cz={sharpFrom:-4.4,wide:{yaw:0,pitch:[19,19],distance:22,from:[-1.75,0,2],to:[10.5,3.45,4.2],above:.5,fills:.99},tall:{yaw:-90,pitch:[25,25],distance:15,from:[-1.3,0,.85],to:[10.6,2.4,5],above:.5,fills:.98}},wz=.72,Tz=(e,t=2.7)=>({sharpFrom:1.5,wide:{yaw:-6,pitch:[17,17],distance:15,from:[e-t/2,.2,2],to:[e+t/2,1.75,4],above:.45,fills:.8},tall:{yaw:-20,pitch:[18,18],distance:13,from:[e-wz,.15,1.9],to:[e+wz,1.8,3.3],above:.5,fills:.98}}),Ez={sharpFrom:-4.4,wide:{yaw:-14,pitch:[12,12],distance:22,from:[.15,0,1.2],to:[10.4,3.7,5.5],above:.5,fills:.98},tall:{yaw:-86,pitch:[25,25],distance:22,from:[-1.5,0,-.65],to:[10.2,3.3,6.2],above:.86,fills:.99}},{albert:eB,colonel:tB,gerald:nB,enid:rB,jean:iB,ron:aB,percy:oB,nan:sB,monty:cB,eric:lB,malcolm:uB}=aR,dB=(...e)=>e.reduce((e,{x:t})=>e+t,0)/e.length,fB={sharpFrom:1.2,wide:{yaw:-4,pitch:[16,16],distance:17,from:[6.5,.3,2],to:[10.5,3.05,4],above:.4,fills:.94},tall:{yaw:-78,pitch:[17,17],distance:14,from:[6.6,.3,1.75],to:[9.4,3.1,4.1],above:.55,fills:.98}},pB={sharpFrom:2,wide:{...Tz(pR.x+.5,2.1).wide,yaw:12,pitch:[15,15]},tall:{yaw:12,pitch:[15,15],distance:13,from:[pR.x-.75,.1,2.6],to:[pR.x+1.42,1.75,3.6],above:.5,fills:.99}},mB=[{...fB,tall:Tz(eB.x+.3).tall},fB,Tz(dB(tB,nB)),{...Tz(dB(tB,nB)-.1),tall:{...Tz(nB.x-.05).tall,yaw:-28}},Tz(rB.x),Tz(dB(iB,aB)),Tz(dB(iB,aB)-.1),Tz(oB.x),Tz(dB(sB,cB)),Tz(lB.x+.5),Tz(uB.x+.5),pB],hB=[{scene:`morning`,at:0,takes:0,look:Sz},{scene:`table`,at:-.3,takes:4.2,look:Cz},...mB.map((e,t)=>({scene:`table`,at:(e=>y.first+e*y.every)(t)+.25,takes:t===0?1.7:1.5,look:e})),{scene:`shhh`,at:b.turns,takes:b.turns-b.clinks,look:Cz},{scene:`photograph`,at:w.runs,takes:w.runs,look:Ez}],gB=new Map,_B=0;for(let{scene:e,seconds:t}of _)gB.set(e,_B),_B+=t;var vB=({scene:e,at:t})=>gB.get(e)+t,yB=[`albert`,`ida`,`colonel`,`gerald`,`enid`,`ron`,`jean`,`percy`,`nan`,`eric`,`malcolm`,`crumb`],bB=e=>e===`ida`?uR:e===`crumb`?pR:aR[e],xB=Object.keys(aR),SB=3.2,CB=[`sheep`,`moon`],wB={from:.2,until:1.7},TB=class{moment=x(0);cast;diners=[];sleepers=[];ida=null;maestro=null;sheep=null;exposedFor=null;isLaid=!1;constructor(e){this.cast=e}get company(){return[...Object.values(aR).map(({who:e})=>e),...dR.map(({who:e})=>e),`ida`,`crumb`,`toast`,`egg`,`sheep`]}open(){return this.close(),this.isLaid=!0,this.moment=x(0),Promise.all(this.company.map(e=>this.cast.wish(e)))}close(){this.diners=xB.map(()=>null),this.sleepers=dR.map(()=>null),this.ida=this.maestro=this.sheep=null,this.exposedFor=null,this.isLaid=!1}hang(){let e=this.open();return this.serve(D+60),e}serve(e){this.moment=x(e)}lookAt(e,t){return function(e,t,n){if(n&&t===`wide`){let{[t]:n,sharpFrom:r}=e.scene===`morning`?Sz:e.scene===`photograph`?Ez:Cz;return{from:n,to:n,k:1,sharpFrom:r}}let r=vB(e),i=hB.findIndex(e=>vB(e)>r),a=i<0?hB.length-1:i,o=hB[a],s=hB[Math.max(0,a-1)],c=P((r-vB(o))/Math.max(.01,o.takes)+1),l=n?Math.round(c):I(c);return{from:s.look[t],to:o.look[t],k:l,sharpFrom:F(s.look.sharpFrom,o.look.sharpFrom,l)}}(this.moment,e,t)}update(e,t,n,r){let i=this.now(e,t,n);xB.forEach((e,t)=>{let n=aR[e],r=this.diners[t]?null:this.cast.neighbour(n.who,n.look);r&&(this.diners[t]=new ER(e,r,this.cast)),this.diners[t]?.update(i),this.diners[t]?.settle(i)}),dR.forEach((t,n)=>{(this.sleepers[n]??=xz.from(this.cast,t,n))?.update(this.isTaken?e*.35:e)}),this.sheep??=tz.from(this.cast),this.sheep?.update(this.isTaken?0:e),this.presides(i);let a=this.cast.model(`crumb`);a&&(this.maestro??=new yz(a,this.cast)),this.maestro?.wear(r,this.cast.model(`hats`)),r&&this.cast.wish(`hats`),this.maestro?.update(i)}now(e,t,n){let{scene:r,at:i}=this.moment,a=i-y.first,o=Math.floor(a/y.every),s=r===`table`&&a>=0&&o<yB.length;return{dt:e,moment:this.moment,view:t,us:n,speaker:s?bB(yB[o]):null,name:s?yB[o]:null,said:s?a-o*y.every:0,hush:r===`shhh`?R(i,b.turns-.25,b.turns+.25,b.over,b.over+.8):0,posed:r===`photograph`?L(i,wB.from,wB.until):0,isTaken:this.isTaken}}presides({dt:e,view:t,name:n,said:r,us:i,hush:a,posed:o,isTaken:s}){this.ida??=this.cast.neighbour(`ida`,.5);let{ida:c}=this;if(!c)return;c.x=uR.x,c.update(s?0:e,null,null,0,t),c.dress.glow=0;for(let e of[`bagL`,`bagR`,`flame`,`card`,`curtSL`,`curtSR`,`curtFL`,`curtFR`])c.j(e).hidden=!0;t===`wide`&&(c.j(`root`).ry=-Math.PI+.52,c.j(`torso`).ry=.42,c.j(`head`).ry=.5);let l=n===`ida`?r:0,u=R(l,1,1.35,2.9,3.3),d=Math.max(a,o,u),f=c.j(`root`),p=Math.atan2(Math.sin(i-f.ry),Math.cos(i-f.ry))-c.j(`torso`).ry;c.j(`head`).ry=F(c.j(`head`).ry,p,d),c.j(`head`).rx+=u*.05,c.j(`jaw`).rz=.04-R(l,.15,.25,.85,1)*Math.max(0,Math.sin(l*17))*.2,d>.4&&c.eyes.look(0,.1,.1),c.face(-.38+u*.25,-.38-u*.2,.03+u*.02,-.05),s&&c.eyes.step(e*.7),c.pose.solve()}blurFor(e,t,n,r){return!this.maestro||!this.isTaken||t&&this.exposedFor===e?null:(this.exposedFor=e,this.maestro.exposure(n,r))}needsNoFace(e){if(CB.includes(e)||dR.some(t=>t.who===e))return!0;let t=this.watched,n=[...Object.values(aR),{who:`ida`,...uR}].filter(t=>t.who===e);return t!==null&&n.length>0&&n.every(({x:e})=>Math.abs(e-t.x)>SB)}get isNear(){return this.watched!==null}get watched(){let{scene:e,at:t}=this.moment,n=Math.floor((t-y.first)/y.every);return e===`shhh`?pR:e===`table`&&n>=0?bB(yB[Math.min(n,yB.length-1)]):null}get isTaken(){return this.moment.scene===`photograph`&&this.moment.at>=w.flashes}submit(e){this.maestro&&!this.isTaken&&(this.maestro.submit(),e.shade(this.maestro.x,0,this.maestro.z,.34));for(let t of this.diners)t&&(t.submit(),e.shade(t.me.x,0,t.me.z,.36));for(let t of this.sleepers)t&&(t.me.submit(),e.shade(t.me.x,0,t.me.z,t.me.footprint));this.sheep&&(this.sheep.me.submit(),e.shade(this.sheep.me.x,0,this.sheep.me.z,.3)),this.ida&&(this.ida.submit(),e.shade(this.ida.x,0,this.ida.z,1.5))}},EB={bather:`stands`,bedsled:`stands`,headboard:`stands`,bouncer:`stands`,nipper:`sits`},eV=new Set([`sleeper`,`flag`,`pillow`,`bouncer`,`potty`,`crossword`,`headboard`,`jogger`,`conga`,`librarian`,`bather`,`neighbour`,`bedsled`,`pillowfighter`,`bignan`,`nipper`]),tV=[[`bignan`,`organ`],[`headboard`,`doublebass`],[`bather`,`timpani`],[`jogger`,`gong`],[`flag`,`cymbals`],[`bouncer`,`cannon`],[`conga`,`bagpipes`],[`librarian`,`trombone`],[`potty`,`tuba`],[`crossword`,`theremin`],[`pillowfighter`,`bassdrum`],[`neighbour`,`amp`],[`sleeper`,`cornet`],[`pillow`,`accordion`],[`nipper`,`gramophone`],[`musicbox`,`panpipes`],[`duet`,`banjo`],[`flute`,`ukulele`],[`kazoo`,`triangle`]],nV={from:3,until:16},rV={from:19,until:31},iV={wide:{middle:4.5,aRow:5,couple:2.16,shoulder:.9,first:2.75,deep:1.16,crumb:{x:9.75,z:6.3}},tall:{middle:4.5,aRow:3,couple:1.95,shoulder:.88,first:2.8,deep:1.08,crumb:{x:6.75,z:10.2}}};function aV(e){let t=iV[e],n=[],r=0,i=0,a=tV.flat().filter(e=>eV.has(e)).length,o=tV.length*2-a;tV.forEach((e,s)=>{let c=Math.floor(s/t.aRow),l=Math.min(t.aRow,tV.length-c*t.aRow),u=t.middle+(s%t.aRow-(l-1)/2)*t.couple+(c%2?.22:-.22);e.forEach((e,s)=>n.push({who:e,x:u+(s-.5)*t.shoulder,y:0,z:t.first+c*t.deep+(s?.1:0),towards:s?-1:1,manner:EB[e]??(eV.has(e)?`sits`:`stands`),dropsAt:(e=>eV.has(e)?nV.from+(nV.until-nV.from)*(r++*7%a)/a:rV.from+(rV.until-rV.from)*(i++*5%o)/o)(e)}))});let s=e===`wide`?4.2:2.2;return n.push({who:`bedsled`,x:e===`wide`?.15:t.middle,y:0,z:e===`wide`?1.35:-1.1,towards:0,manner:`stands`,dropsAt:4},{who:`snorer`,x:t.middle+s,y:1.25,z:1.1,towards:0,manner:`hangs`,dropsAt:0},{who:`toothfairy`,x:t.middle-s+.3,y:1.7,z:.7,towards:0,manner:`hangs`,dropsAt:9}),{ida:{x:t.middle,z:1},crumb:t.crumb,seats:n}}var oV=-Math.PI/2,sV={ida:32.6,crumb:34.8},cV=.9,lV=.55,uV=7,dV=class{bars=0;cast;guests=[];ida=null;plan=aV(`wide`);view=null;wanted=0;sung=!1;nextSnore=1;constructor(e){this.cast=e}get crumbAt(){return this.plan.crumb}open(){return this.close(),this.bars=this.wanted=0,this.sung=!1,Promise.all([...this.plan.seats.map(({who:e})=>e),`ida`,`crumb`].map(e=>this.cast.wish(e)))}close(){this.view=null,this.guests=[],this.ida=null}hear(e,t){this.wanted=Math.max(this.wanted,e),this.sung||=t}get isOver(){return this.sung&&this.bars>=this.wanted}update(e,t,n,r){this.bars=Math.min(this.wanted,this.bars+e*uV),n!==this.view&&this.seat(n),this.guests.forEach((n,r)=>{let{seat:i}=n;n.actor??=i.who in E?this.cast.player(i.who,.11+r*.137%.87):this.cast.neighbour(i.who,.07+r*.619%.9),n.actor&&this.act(n.actor,i,e,t,r)}),this.bed(e,t,r),this.snore(e,r)}seat(e){this.view=e,this.plan=aV(e),this.guests=this.plan.seats.map(e=>({seat:e,actor:null}))}act(e,t,n,r,i){e.x=t.x,e.y=t.y,e.z=t.z,e.update(n,null,null,r,`wide`);let a=e.j(`root`),o=this.bars-t.dropsAt,s=L(o,0,cV),c=R(o,-.8,-.5,-.15,.1),l=L(o,-5,0)*(1-s),u=R(o,-1.7,-1.62,-1.5,-1.2),d=Math.sin(e.clock*1.35),f=Math.sin(r*Math.PI/2+i%3*.3)*(1-s);a.x=t.x+t.towards*s*.05,a.z=t.z,a.y=t.y+(t.manner===`hangs`?Math.sin(e.clock*.9)*.07:0),a.ry=oV+Math.sin(i*2.4)*.16,a.rz=0,a.rx=-t.towards*s*.25+f*.05+l*Math.sin(e.clock*.8)*.05,t.manner===`hangs`&&(a.rx=Math.sin(e.clock*.7)*.08),t.manner===`sits`&&this.sit(e,s);let p=e.j(`head`);p.rx=-t.towards*s*.42-f*.06,p.ry=-t.towards*s*.12+(1-s)*Math.sin(e.clock*.4)*.2,p.rz=.2+c*.3+u*.15-s*.28-l*.15+d*.02,e.j(`jaw`).rz=-.1-c*.8-s*(.12+.1*Math.max(0,d)),a.sy*=1+d*.012+c*.05-s*.03,e.eyes.look(0,.1,.4),s>.5&&(e.eyes.lid=0);let m=F(l*.55+c*.6-u*.8,1,s);e.face(m,m,c*.02+u*.03,.14*s),e.pose.solve()}sit(e,t){let n=e.j(`root`),r=e.crowd.rig.pivots[e.crowd.rig.index.get(`legL`)??0][1]*n.sy;n.y-=r*.82;for(let[n,r]of[[`L`,-1],[`R`,1]]){let i=e.j(`leg`+n),a=e.j(`arm`+n);i.rz=1.42,i.ry=-r*.14,i.y=0,e.j(`foot`+n).rz=.12,a.rz=-.72-t*.22,a.ry=r*.28,e.j(`fore`+n).rz=.2,e.j(`hand`+n).rz=-.2}e.j(`torso`).rz=.04-t*.06,e.j(`torso`).rx=0,e.j(`torso`).ry=0}bed(e,t,n){this.ida??=this.cast.neighbour(`ida`,.5);let{ida:r}=this;if(!r)return;this.bars>sV.ida&&!r.end&&r.finish(`asleep`),r.update(e,null,null,t,`tall`,n);let i=r.j(`root`);i.x=r.x=this.plan.ida.x,i.z=r.z=this.plan.ida.z,i.ry=oV,r.dress.glow*=F(.5,0,L(this.bars,8,sV.ida+1.2)),r.pose.solve()}snore(e,t){if((this.nextSnore-=e)>0)return;this.nextSnore=lV;let n=this.guests.filter(({seat:e})=>this.bars>e.dropsAt+1),r=n[Math.floor(Math.random()*n.length)];r&&t.zed([r.seat.x,r.seat.y+1.35,r.seat.z/$])}submit(e){for(let{actor:t}of this.guests)t&&(t.submit(),e.shade(t.x,t.y,t.z,P(t.footprint*1.1,.2,.6)));this.ida&&(this.ida.submit(),e.shade(this.ida.x,0,this.ida.z,1.5))}},fV={lid:.75,arrives:1.5,shush:1.65,tucks:2.35,z:3.7},pV={x:-1.32,aside:.42},mV=.3,hV={x:.55,aside:1.05,most:.34},gV=class{t=0;who;truth;from;middle;room;conductor;piano;constructor(e,t,n,r,i){this.who=e,this.truth={...t,act:`walk`,since:0,until:1/0,pace:.5,y:0,armour:t.armour,drowsyUntil:-1,frozenUntil:-1,target:null},this.from={x:t.x,z:t.z},this.middle=n/2,this.room=Math.min(hV.most,Math.max(0,e.headroom-mV)),this.conductor=r,this.piano=i}reached(e,t){return this.t>=e&&this.t-t<e}update(e,t,n,r){this.t+=e;let{t:i,truth:a,from:o,middle:s}=this,c=L(i,0,fV.arrives);a.x=F(o.x,pV.x+this.room*hV.x,c),a.z=F(o.z,s+pV.aside+this.room*hV.aside,c),this.who.nodOff=1/0,a.pace=c<1?.5:0,i>fV.tucks?this.act(`grab`,fV.tucks,1.1):i>fV.shush&&this.act(`shush`,fV.shush,.5),this.reached(fV.lid,e)&&this.piano&&(this.piano.hush(),r.say(`clunk`,[-.9,1.5,this.piano.z/1.2],.2)),this.reached(fV.shush+.2,e)&&r.say(`Shhh.`,[pV.x+.2,2.15,s],.24,1.1),this.reached(fV.shush+.35,e)&&this.conductor?.tuckIn(),this.t>fV.z&&this.reached(fV.z+Math.floor((i-fV.z)/1.4)*1.4,e)&&r.zed([-1.95,1.75,s]),this.who.update(e,null,a,t,n===`tall`?`wide`:n,r)}act(e,t,n){this.truth.act=e,this.truth.since=Math.max(-n,t-this.t),this.truth.until=this.truth.since+n}submit(e){this.who.submit(),e.shade(this.who.x,this.who.y,this.who.z,this.who.footprint)}},_V=4,vV={waits:.6,leaps:1,says:1.35,tucks:1.7,lands:1.8,comes:2.2,sorry:2.35,there:3.1,settles:3.7,z:4.6},yV={from:-.95,to:-3.05,high:1.42,away:-4.6,behind:.3},bV={x:-1.42,aside:.5},xV=class{t=0;sixth;doris;from;middle;conductor;number;constructor(e,t,n,r,i,a){this.number=String(a);let o={...t,act:`walk`,since:0,until:1/0,pace:1,y:0,blown:0,drowsyUntil:-1,frozenUntil:-1,target:null};this.sixth={who:e,truth:{...o}},this.doris=t.number===_V||!i?this.sixth:{who:i,truth:{...o,number:_V}},this.from={x:t.x,z:t.z},this.middle=n/2,this.conductor=r}reached(e,t){return this.t>=e&&this.t-t<e}update(e,t,n,r){this.t+=e;let{t:i,middle:a,sixth:o,doris:s}=this;i===e&&r.words.clear(),(i<vV.comes||s!==o)&&this.leap(o.truth),i>=vV.comes&&this.arrive(s.truth),this.reached(vV.says,e)&&r.say(this.number,[-1.98,2.25,a],.62,1.1),this.reached(vV.tucks,e)&&this.conductor?.tuckIn(),this.reached(vV.sorry,e)&&r.say(`SORRY.`,[-1.1,1.2,a+.4],.2,.8),i>vV.z&&this.reached(vV.z+Math.floor((i-vV.z)/1.4)*1.4,e)&&r.zed([-1.95,1.75,a]);for(let{who:i,truth:a}of this.onStage)i.update(e,null,a,t,n===`tall`?`wide`:n,r)}get onStage(){return this.t<vV.comes?[this.sixth]:this.sixth===this.doris?[this.doris]:[this.sixth,this.doris]}leap(e){let{t,from:n,middle:r}=this,i=P(t/vV.waits),a=P((t-vV.leaps)/(vV.lands-vV.leaps)),o=Math.max(0,t-vV.lands);e.x=n.x+(yV.from-n.x)*i+(yV.to-yV.from)*a+(yV.away-yV.to)*Math.min(1,o*.8),e.z=n.z+(r-yV.behind-n.z)*L(t,0,vV.waits),e.pace=+(i<1||a>0),e.y=4*yV.high*a*(1-a);let s=a>0&&a<1;e.act=s?`hop`:`walk`,e.since=s?vV.leaps-t:0,e.until=s?vV.lands-t:1/0}arrive(e){let{t,middle:n}=this,r=L(t,vV.comes,vV.there),i=this.doris===this.sixth?yV.to:.35;e.x=i+(bV.x-i)*r,e.y=0,e.z=n+bV.aside+.35*Math.sin(r*Math.PI),e.pace=+(r<1),e.act=t<vV.settles?`walk`:`nod`,e.since=t<vV.settles?0:vV.settles-t,e.until=1/0}submit(e){for(let{who:t}of this.onStage)t.submit(),e.shade(t.x,t.y,t.z,t.footprint)}},SV={z:2.5*$,radius:2.7,strength:.07},CV=new J(.5,.56,.8),wV=new J(.33,.4,.7),TV=new J(.72,.78,.95),EV=new J(1,1,1),eH={apart:.28,lean:.13},tH=class{t=0;listeners=[];bedAt;constructor(e){this.bedAt=e}join(e){let t=e.truth;if(!t)return;let n=this.listeners.length;this.listeners.push({who:e,nodsAt:k.othersNod+n*eH.apart,lean:(n%2?-1:1)*eH.lean,truth:{...t,act:`listen`,since:0,until:1/0,pace:0,y:0,drowsyUntil:-1,frozenUntil:-1,target:null}})}update(e,t,n,r){this.t+=e;for(let{who:i,truth:a,nodsAt:o,lean:s}of this.listeners)this.t<k.music+.3+i.gait*.3&&i.eyes.look(.5,.3,.3),this.t>=o&&!i.on&&(i.on={who:a.kind,x:i.x,z:i.z,yaw:0,does:`asleep`,lean:s},r.zed([i.x,1.8,i.z/$])),i.update(e,null,a,t,n,r)}submit(e){for(let{who:t}of this.listeners)t.submit(),e.shade(t.x,t.y,t.z,t.footprint)}get light(){let e=L(this.t,k.music,k.remembers+.5),t=L(this.t,k.dark,k.dark+.8);return{out:0,on:EV.clone().lerp(CV,e).lerp(wV,t),sky:EV.clone().lerp(TV,e)}}get spot(){let e=L(this.t,k.remembers-.5,k.sways+.5);return new yi(this.bedAt,SV.z,SV.radius,SV.strength*e*F(1,.3,L(this.t,k.dark,k.dark+.4)))}},nH=1.25,rH=class extends hv{footprint=0;swing=new z(1.6,.08);nods=new z(1.9,.1);yaw=0;update(e,t,n,r){this.clock+=e,this.swing.kick((n-this.yaw)*6),this.yaw=n,this.x=t[3],this.y=t[7],this.z=t[11];let i=this.stand(n),a=1+Math.sin(this.clock*23)*.05+Math.sin(this.clock*37)*.04;i.rx=this.swing.step(0,e)*.3+Math.sin(this.clock*1.7)*.04,i.rz=this.nods.step(0,e)*.3,i.size(nH),this.j(`flame`).hidden=r<.08,this.j(`flame`).stretch(.55+.45*r*a),this.j(`cold`).hidden=r>=.08,this.dress.glow=.1*r,this.pose.solve()}},iH={x:-1.98,top:.3},aH=1.02,oH=[`breadstick0`,`breadstick1`,`breadstick2`,`breadstick3`,`toast`,`pencil`],sH={square:`breadstick0`,opera:`breadstick1`,pier:`breadstick2`,summit:`breadstick3`,tower:`toast`,junction:`toast`,glow:`toast`,works:`toast`},cH=[1.25,.85,.42],lH={poked:1.1,ready:2.2,duck:2.6,wince:.7,thanks:2.1,welcome:1.7,triumph:5.2,curtsy:3.4,nibble:3.2,freeze:1/0,upbeat:.75,fright:1.1,counts:1.5,watch:1.9,listen:1/0,bed:1/0},uH=[`nibble`,`poked`,`wince`,`welcome`,`thanks`,`ready`,`freeze`,`upbeat`,`fright`,`counts`,`watch`,`duck`,`curtsy`,`listen`,`triumph`,`bed`],dH=14,fH=.55,pH=.38,mH={zombies:3,seconds:2.5},hH=class extends hv{footprint=.3;turning=new z(1.3,.6);lean=new z(1.8,.4);crouch=new z(2.6,.4);right=new z(3.4,.5);left=new z(2.6,.5);hairs=[new z(2.4,.16),new z(2.1,.14)];busyWith=null;since=0;fervour=0;drowsiness=0;forgetsNone=!1;heavy=new z(.7,.7);fallen=[];greeted=!1;hungryIn=14;isSilent=!1;shaken=!1;seen=!1;baton=`breadstick0`;hat=null;wearsCap=0;lantern=null;flame=null;prize=null;isPresented=!1;constructor(e){super(e,.37)}guestOf=null;join(e){this.guestOf=e}wear(e,t){this.prize!==e&&(this.prize=e,this.isPresented=this.seen,this.hat=null),e&&t&&(this.hat??=new cz(t,e,this.isPresented))}hold(e,t){this.flame=t?e:null,e===null?this.lantern=null:t&&(this.lantern??=new rH(t,.3))}begin(e,t){this.busyWith=null,this.fallen.length=0,this.greeted=!1,this.isSilent=!1,this.forgetsNone=!!t?.trial,this.drowsiness=this.heavy.at=this.forgetsNone&&t?.crumbCounts?t.crumbCounts.sheep/t.crumbCounts.of:0,this.wearsCap=0,this.baton=t?.level.special===`boss`?`pencil`:sH[e]}take(e){this.busyWith&&uH.indexOf(this.busyWith)>uH.indexOf(e)||(this.busyWith=e,this.since=0)}handle(e,t){switch(e.type){case`spawn`:this.greeted||(this.greeted=!0,this.take(`welcome`));break;case`departs`:case`arrives`:this.take(`fright`);break;case`floorTurns`:e.hour===12?this.take(`watch`):e.hour===13&&this.take(`fright`);break;case`waveSoon`:e.again?this.take(`watch`):(e.flag||e.final)&&this.take(`ready`);break;case`wave`:this.fervour=e.flag||e.final?1:Math.max(this.fervour,.55);break;case`lost`:this.take(`wince`);break;case`pianoOff`:this.take(`duck`),this.hat?.startle();break;case`blast`:case`floorTurns`:this.hat?.startle();break;case`boss`:this.take(`curtsy`);break;case`musicStops`:this.isSilent=!0,this.take(`freeze`);break;case`musicSoon`:this.take(`upbeat`);break;case`musicPlays`:this.isSilent=!1,this.busyWith=null,this.fervour=1;break;case`defeated`:for(this.fallen.push(t);this.fallen[0]<t-mH.seconds;)this.fallen.shift();this.fallen.length>=mH.zombies&&(this.fallen.length=0,this.take(`thanks`));break;case`crumbCounts`:this.drowsiness=e.count/e.of,this.take(`counts`);break;case`won`:this.take(`triumph`)}}listen(){this.take(`listen`)}triumph(){this.take(`triumph`)}tuckIn(){this.take(`bed`)}poke(){this.take(`poked`),this.crouch.kick(-3);for(let e of this.hairs)e.kick(7);this.hat?.jump(5),this.shaken=!0}nodOver(e,t,n,r,i){let a=this.clock%5.5,o=t<.95?R(a,0,.1,.7-t*.4,1.3):0,s=t*(1-o);if(_H(e,.85*t,{turn:F(e.turn,n,.45),lean:.06+.26*s,crouch:.05+.15*s,head:.1-.62*s+.25*o,tilt:Math.sin(this.clock*.85+.6)*.3*t,right:.1-.95*s,rightOut:0,fore:.25,hand:-.5*s,left:-.9*s,leftFore:.25,leftOut:0,lids:F(.35,1.02,s)-.5*o,brow:.05*o,worry:.4,mouth:1+.5*s}),t>pH&&Math.floor(this.clock/1.1)!==Math.floor((this.clock-i)/1.1)){let[e,t,n]=this.crown.at;r.zed([e,t+.1,n/$])}}shedCrumbs(e){let t=[this.x,this.y+.95,this.z/$];e.shards(t,cH,18,1.9),e.puff(t,3,.14,cH)}get crown(){let e=this.pose.worldOf(`head`),t=(.42+(this.hat?.tall??0))*aH;return{at:[e[3],e[7]+t,e[11]],tall:e[7]+t-this.y}}update(e,t,n,r,i,a,o){this.clock+=e,this.eyes.step(e);let s=this.since;this.since+=e,this.busyWith&&this.since>lH[this.busyWith]&&(this.busyWith=null),this.isSilent&&(this.busyWith??=`freeze`),this.fervour=Math.max(i,this.fervour-e*.06),this.forgetsNone||(this.drowsiness=Math.max(0,this.drowsiness-e/dH));let c=this.forgetsNone&&this.busyWith!==`bed`?this.heavy.step(this.drowsiness,e):0;this.shaken&&(this.shaken=!1,this.shedCrumbs(a)),(this.hungryIn-=e)<0&&(this.hungryIn=24+this.rnd()*20,this.baton!==`pencil`&&this.take(`nibble`));let l=r===`tall`,u=this.guestOf?Math.PI+.5:l?-1.3:-.62,d=this.guestOf?Math.PI+1.35:l?Math.PI+.5:-1.35,f=n/4-Math.floor(n/4),p=Math.floor(f*4),m=f*4-p,h=(.55+this.fervour*.75)*(1-.8*c),g=Math.sin(m*se),_=[0,.55,-.7,.1][p]*h,v={turn:u+Math.sin(n*Math.PI/4)*.12,lean:g*.05*h,crouch:Math.max(0,-g)*.05*h,head:.16+g*.09*h,tilt:_*.22,right:.3-g*.75*h,rightOut:-_*.8,fore:.45-Math.sin(m*se-.7)*.55*h,hand:-Math.sin(m*se-1.3)*.6,left:.1+Math.sin(n*Math.PI/2)*.35*h,leftFore:.5+Math.sin(n*Math.PI/2-.6)*.3,leftOut:0,lids:.25+.25*Math.sin(n*Math.PI/4),brow:.008+Math.max(0,g)*.02*h,worry:.1,mouth:1+.35*Math.max(0,g)};v.lids=F(v.lids,.8,this.drowsiness),v.head-=this.drowsiness*.16,c>.01&&this.nodOver(v,c,d,a,e),this.flame!==null&&Object.assign(v,{left:.95+g*.04,leftFore:.35,leftOut:-.15}),this.busyWith&&gH[this.busyWith](v,this.since,{audience:d,clock:this.clock,beat:n,drowsiness:this.drowsiness}),this.busyWith===`nibble`&&s<1.1&&this.since>=1.1&&a.puff([iH.x+.2,1.1,t/2+.15],3,.09,[1.1,.85,.5]);let{guestOf:y}=this;this.x=y?.x??iH.x,this.y=y?0:iH.top,this.z=y?.z??t*1.2/2;let b=this.stand(this.turning.step(v.turn,e||1e-4)),x=this.crouch.step(v.crouch,e);b.rz=-this.lean.step(v.lean,e),b.rx=Math.sin(this.clock*.85)*.24*c,b.sx=b.sz=aH*(1+x*.3),b.sy=aH*(1-x);let S=this.j(`head`);S.rz=v.head,S.rx=v.tilt;let C=this.right.step(v.right,e),w=this.left.step(v.left,e);this.pull(`R`,C,v.rightOut,v.fore,v.hand),this.pull(`L`,w,v.leftOut,v.leftFore,0),this.hairs.forEach((t,n)=>{let r=this.j(n?`hairR`:`hairL`);r.rx=t.step((b.rz+S.rx)*(n?1.4:1),e),r.rz=t.at*.6-x*.5}),this.j(`mouth`).sy=v.mouth,this.face(v.lids,v.lids*.96,v.brow,v.worry);let T=this.busyWith===`bed`,E=y?`pencil`:this.baton;for(let e of oH)this.j(e).hidden=e!==E||T;if(this.wearsCap=P(this.wearsCap+(c>fH?3:-3)*e),this.j(`nightcap`).hidden=T?this.since<.5:this.wearsCap===0,this.j(`nightcap`).y=T?(1-oe((this.since-.5)*3))*.5:(1-oe(this.wearsCap))*.5,this.hat&&this.topOff(this.hat.tall),this.j(`quilt`).hidden=!T||this.since<1,this.j(`quilt`).sy=oe((this.since-1)*2.4),this.pose.solve(),this.hat?.update(e,this.pose.worldOf(`head`).slice(),b.rz+S.rz,b.rx+S.rx,o-b.ry)){let[e,t,n]=this.crown.at;a.zed([e,t+.12,n/$])}this.lantern&&this.flame!==null&&this.lantern.update(e,this.pose.worldOf(`handL`),b.ry,this.flame),this.seen=!0}topOff(e){let t=this.j(`nightcap`);t.y+=e,t.x=-.02,t.rx=-.16,t.size(.78)}submit(){super.submit(),this.hat?.submit(),this.busyWith!==`bed`&&this.lantern?.submit()}pull(e,t,n,r,i){this.j(`arm`+e).rz=t,this.j(`arm`+e).ry=n,this.j(`fore`+e).rz=r,this.j(`hand`+e).rz=i}},gH={ready(e,t){let n=R(t,0,.15,2,2.2),r=t<1?Math.abs(Math.sin(t*3*Math.PI)):0,i=L(t,1,1.35);_H(e,n,{right:F(-.35+r*.5,1.45,i),fore:F(.2+r*.5,.5,i),left:F(-.2,1.45,i),leftFore:.5,rightOut:0,lean:-.1*i,head:.1+i*.25,lids:-.5,brow:.035,worry:0,crouch:-.06*i,mouth:.6})},duck(e,t){let n=R(t,0,.12,2.1,2.6),r=R(t,1.2,1.4,1.9,2.1);_H(e,n,{crouch:.42-r*.16,head:.1-.4*(1-r),right:1.5,fore:1.6,rightOut:-.5,left:1.5,leftFore:1.6,leftOut:.5,lids:1-r*1.4,brow:.03,worry:.5,tilt:Math.sin(t*40)*.03*(1-r),mouth:.4})},poked(e,t,{audience:n}){_H(e,R(t,0,.08,.75,1.1),{turn:F(e.turn,n,.8),right:1.2,rightOut:-.6,fore:.5,left:.9,leftFore:1.3,leftOut:.3,lean:-.12,head:.32,tilt:Math.sin(t*24)*.06,lids:-.6,brow:.045,worry:.3,crouch:-.05,mouth:1.7})},wince(e,t){_H(e,R(t,0,.08,.4,.7),{head:-.12,tilt:.3,lids:.85,brow:-.01,worry:.5,left:.9,leftFore:1.4,crouch:.1,mouth:.3})},thanks(e,t,{audience:n}){let r=R(t,0,.3,1.7,2.1),i=R(t,.4,.8,1.2,1.6);_H(e,r,{turn:n,lean:i*.75,head:.2-i*.25,right:-.7,rightOut:-.7,fore:.2,left:-.1,leftFore:1.5,leftOut:.4,lids:.55+i*.4,brow:.02,worry:.3,crouch:0,mouth:1.4})},welcome(e,t){_H(e,R(t,0,.2,1.4,1.7),{turn:e.turn+.3,left:1.35,leftFore:.5+Math.sin(t*16)*.45,leftOut:Math.sin(t*16-.5)*.3,lids:-.35,brow:.03,worry:0,head:.3,crouch:-.04,mouth:1.6})},triumph(e,t,{audience:n}){let r=R(t,0,.35,.5,.7),i=R(t,.55,.65,1.35,1.7),a=L(t,1.5,1.9),o=Math.max(0,Math.sin((t-1.9)*2.3))*L(t,1.8,2);_H(e,1,{turn:F(e.turn,n,a),right:r*1.7-i*.9-o*.8+a*.3*(1-o),fore:.3+r,left:r*1.7-i*.9+a*(.9-o*1.3),leftFore:.5+a*.5,rightOut:-.4*a,leftOut:.4*a,lean:o*.8-i*.1,head:.25-o*.2,crouch:-r*.1,lids:i*.9+o*.7-.2,brow:.03,worry:.25,tilt:0,mouth:1.6})},curtsy(e,t){let n=R(t,0,.25,.9,1.2),r=R(t,1.1,1.7,2.5,3);_H(e,R(t,0,.2,3,3.4),{lean:r*.6-n*.15,crouch:r*.24,head:.35*n-r*.2+.1,right:-.9,rightOut:-.7,fore:.1,left:F(.2,-.6,r),leftFore:1.4*r,lids:-.6*n+r*.8,brow:.045*n,worry:.3,tilt:0,mouth:1+n*1.6})},listen(e,t){_H(e,L(t,0,.5),{lean:-.02,crouch:0,head:.2,tilt:.14+Math.sin(t*1.6)*.05,right:-.8,rightOut:0,fore:.15,hand:0,left:-.05,leftFore:1.55,leftOut:.45,lids:L(t,3,5)*.8,brow:.03,worry:.4,mouth:.8})},freeze(e,t){_H(e,1,{lean:-.06,crouch:-.05*R(t,0,.06,.1,.3),head:.1,tilt:.05*Math.sin(t*2.3),right:1.05,rightOut:-.15,fore:.5,hand:0,left:.85,leftFore:.9,leftOut:.2,lids:-.45,brow:.05,worry:.2+L(t,1,2.5)*.5,mouth:1.3})},upbeat(e,t){let n=L(t,0,.4),r=L(t,.5,.75);_H(e,1,{crouch:n*.14*(1-r),lean:.1*r,right:.5+n*1.2-r*1.9,fore:.5+n*.3,rightOut:0,hand:0,left:.5+n-r*1.4,leftFore:.6,lids:-.2,brow:.04,tilt:0,worry:0,head:.1+n*.2-r*.2,mouth:1.2})},watch(e,t,{audience:n}){let r=R(t,.1,.35,1.1,1.35),i=R(t,1.1,1.35,1.75,1.9),a=r*Math.max(0,Math.sin(t*15))*.16;_H(e,R(t,0,.12,1.75,1.9),{turn:F(e.turn,n,.6),left:.35+r*.2,leftFore:1.5,leftOut:.55,right:-.2+a+i*1,rightOut:.3*r,fore:1.1-i*.5,hand:0,head:-.05-r*.25+i*.3,tilt:r*.16,lids:r*.2-i*.5,brow:.02+i*.04,worry:.5,lean:r*.1,crouch:0,mouth:1+i*.5})},fright(e,t){let n=Math.sin(t*46)*.05;_H(e,R(t,0,.08,.9,1.1),{crouch:.24,lean:-.18,right:1.1+n,fore:1.1,rightOut:.3,hand:0,left:1-n,leftFore:1.2,leftOut:-.2,lids:-.6,brow:.06,worry:.9,head:0,tilt:.1,mouth:1.9})},counts(e,t,{audience:n,drowsiness:r}){let i=R(t,.05,.25,.6,.95),a=R(t,.7,1,1.1,1.35)*r;_H(e,R(t,0,.1,1.2,1.5),{turn:F(e.turn,n,.35),right:.25+i*.55,rightOut:.35-t*.6,fore:.3-i*.1,hand:Math.sin(t*16)*.12*i,left:-.7,leftFore:.3,leftOut:0,head:.12-a*.55,tilt:-.1+a*.2,lean:a*.12,crouch:r*.05,lids:F(-.35,.75,r)+a*.3,brow:.045*(1-a),worry:.35,mouth:.8+i*.9})},nibble(e,t,{audience:n}){let r=R(t,.3,.8,1.3,1.7),i=R(t,1.3,1.5,2.7,3);_H(e,R(t,0,.3,2.8,3.2),{turn:F(e.turn,n,.5),right:-.1+r*.55,fore:.4+r*1.5,rightOut:.55*r,hand:r*.7,head:.12-r*.1,lids:r*.5,left:-.3,tilt:i*Math.sin(t*5)*.14,brow:i*.03,worry:i*.3,mouth:1+i*Math.sin(t*19)*.7,lean:0,crouch:0})},bed(e,t,{audience:n,clock:r}){let i=L(t,.9,1.8),a=Math.sin(r*1.5);_H(e,L(t,0,.3),{turn:F(e.turn,n,.6),right:-1.1,rightOut:0,fore:.2,hand:0,left:-1.1,leftFore:.2,leftOut:0,lean:.05*i,head:.2-i*.45+a*.03,tilt:i*.22,lids:F(-.5,1,i),brow:.03*(1-i),worry:.3,crouch:i*.12-a*.01,mouth:.7+i*(.6+a*.5)})}};function _H(e,t,n){let r=P(t);for(let[t,i]of Object.entries(n))e[t]=F(e[t],i,r)}var vH=.75,yH=2,bH=[`walk`,`bite`,`gaze`,`listen`,`alone`,`watch`,`alight`],xH=[0,-1,1],SH={file:0,crowd:0},CH=e=>e.kind!==`sheep`&&bH.includes(e.act)&&e.y<=.05&&e.partner===null&&e.dancesWith===null&&!e.ride&&!l[e.kind].huge,wH=(e,t)=>e.lane===t.lane?P(1-Math.abs(e.x-t.x)/vH):0,TH=class{files=new Map;elbows=new Map;clear(){this.files.clear(),this.elbows.clear()}of(e){return this.elbows.get(e)??SH}update(e){let t=e.filter(CH),n=new Set(t.map(({uid:e})=>e));this.elbows.clear();for(let e of this.files.keys())n.has(e)||this.files.delete(e);for(let e of t){let n=I(t.reduce((t,n)=>n===e?t:t+wH(e,n),0)/yH);n>0&&this.elbows.set(e.uid,{file:this.fileOf(e,t),crowd:n})}}fileOf(e,t){let n=this.files.get(e.uid);if(n?.lane===e.lane)return n.file;let r=n=>t.reduce((t,r)=>r!==e&&this.files.get(r.uid)?.file===n?t+wH(e,r):t,0),i=xH.reduce((e,t)=>r(t)<r(e)-1e-6?t:e);return this.files.set(e.uid,{lane:e.lane,file:i}),i}},EH=1.1,eU=1.5,tU=.7,nU=1.3,rU=class extends hv{age=-.75;leaving=-1;whom;at;constructor(e,t){super(e,.43),this.whom=t,this.at=Ty(t)}get gone(){return this.leaving>tU}update(e,t,n){this.age+=e,!t||this.whom.leaving?this.leaving=Math.max(0,this.leaving)+e:this.at=Ty(this.whom);let r=I(this.age/EH),i=Math.sin(this.age*5.5)*(1-r),a=Math.max(0,this.leaving)/tU,o=this.stand(n===`tall`?-Math.PI/2:0);o.x=this.at[0]+i*.28+a*a*.9,o.y=this.at[1]+.1+(1-r)*eU+a*.7,o.z=this.at[2]+i*.1+(n===`wide`?.08:0),o.rx=F(-1.1,-.42,r)+i*.6+a*3,o.rz=i*.7+.06+Math.sin(this.age*2.3)*.03+a*2,o.size(nU*(1+R(this.age,1.05,EH,1.1600000000000001,1.35)*.15)*(1-L(a,.6,1))),o.hidden=this.age<0,this.pose.solve()}},iU=6.5,aU={left:.19,neat:.105},oU={from:.9,to:1.15},sU=1.35,cU=class extends hv{put(e,t,n,r,i){let a=this.stand(r),o=this.crowd.rig.pivots[0];a.x=e,a.y=t+o[1]*sU,a.z=n,a.rz=i,a.size(sU),this.pose.solve()}},lU=class{age=0;pair;x;z;yaw;constructor(e,t){this.pair=[new cU(e,.3),new cU(e,.6)],this.x=t.x,this.z=t.z,this.yaw=t.j(`root`).ry}get gone(){return this.age>7.1}hurry(){this.age=Math.max(this.age,iU)}update(e){this.age+=e;let t=L(this.age,oU.from,oU.to),n=L(this.age,iU,7.1)*.2;this.pair.forEach((e,r)=>{let i=r?1:-1,a=i*(aU.left+(aU.neat-aU.left)*t),o=i*-.32*(1-t),s=r?.1*(1-t):0,c=R(this.age,oU.from+r*.06,oU.from+.08+r*.06,oU.to-.05,oU.to),l=Math.cos(this.yaw),u=Math.sin(this.yaw);e.put(this.x+l*s+u*a,c*.07-n,this.z-u*s+l*a,this.yaw+o,c*.25)})}submit(){for(let e of this.pair)e.submit()}},uU=-.34,dU={from:1.02,to:.22},fU=.42,pU=9,mU=class extends hv{footprint=.24;high=0;speed=0;spin=0;angle=0;wasWaiting=!0;seat=new z(4.5,.16,1);rock=new z(3,.16);lane;constructor(e,t){super(e,.2+t*.13),this.lane=t}patFrom(e,t){return t.state===`waiting`||e.lane!==this.lane||e.turned||e.act!==`walk`?0:R(-(e.x-uU),-dU.from,-dU.from+.2,-dU.to-.1,-dU.to)}update(e,t,n,r){let i=Math.floor(this.clock/fU);this.clock+=e,t.state!==`waiting`&&this.wasWaiting&&(this.speed=4.6,this.spin=15,this.rock.kick(5)),this.wasWaiting=t.state===`waiting`,this.speed-=pU*e,this.high=Math.max(0,this.high+this.speed*e),this.high===0&&this.speed<0&&(this.speed<-2&&(this.seat.kick(this.speed*1.4),this.rock.kick(3),r.puff([uU,.05,this.lane+.5],4,.2)),this.speed=this.speed<-2?-this.speed*.25:0,this.spin*=.4),this.angle+=this.spin*e,this.high===0&&(this.spin*=Math.exp(-e*1.5)),n>.8&&Math.floor(this.clock/.42)>i&&(this.seat.kick(-3.4),r.puff([uU,.55,this.lane+.5],2,.13)),this.x=uU,this.y=this.high,this.z=(this.lane+.5)*$;let a=this.stand(this.lane*1.3),o=this.rock.step(0,e);a.rx=o*.4+this.high*.5,a.rz=o*.25;let s=this.j(`seat`);s.ry=this.angle,s.sy=P(this.seat.step(1,e),.55,1.4),this.pose.solve()}},hU=9,gU=class{cast;effects;slippers=[];slips=[];stools=new Map;cases=[];fallen=new Map;climbing=new Map;patting=new Map;constructor(e,t){this.cast=e,this.effects=t}clear(){this.slippers=[],this.slips=[],this.cases=[],this.fallen.clear(),this.climbing.clear(),this.stools.clear(),this.patting.clear()}handle(e,t){if(e.type===`defeated`&&e.how===`pieces`){let n=t.neighbourOf(e.zombie),r=this.cast.model(`slipper`);if(!n?.leavesSlippers||!r)return;this.slippers.push(new lU(r,n)),this.slippers.length>hU&&this.slippers[this.slippers.length-hU-1].hurry()}else if(e.type===`silenced`){let n=t.playerOf(e.defender),r=this.cast.model(`overdue`);n&&r&&!this.slips.some(e=>e.whom===n&&!e.gone)&&this.slips.push(new rU(r,n))}else if(e.type===`caseDropped`){let n=t.neighbourOf(e.zombie)?.pose.worldOf(d8.partOf(e.left));this.fallen.set(e.suitcase,{cases:e.left,from:n?[n[3],n[7],n[11]]:[e.col+1,.6,(e.lane+.5)*$]})}else e.type===`caseHit`?this.caseOf(e.suitcase)?.hit(this.effects):e.type===`caseBurst`&&this.caseOf(e.suitcase)?.burst(this.effects)}caseOf(e){return this.cases.find(t=>t.truth.uid===e)}climbs(e,t){let n=this.cases.find(t=>t.under(e)>0),r=n?.under(e)??0,i=this.climbing.get(e.uid)??0;return r>0?this.climbing.set(e.uid,r):this.climbing.delete(e.uid),r>0!=i>0&&(t.headLag.kick(-7),t.headSide.kick(4),t.jolt(r>0?.9:.5)),r>.3&&i<=.3&&n.tread(),r}pats(e){return this.patting.get(e.uid)??0}update(e,t,n,r){for(let t of this.slippers)t.update(e);this.slippers=this.slippers.filter(e=>!e.gone);let i=this.cast.model(`suitcase`);for(let e of t.suitcases){if(!i||this.caseOf(e.uid))continue;let{cases:n,from:r}=this.fallen.get(e.uid)??{cases:7,from:null};this.cases.push(new d8(i,e,n,r,t.points?.sets.some(({lane:t,col:n})=>n===e.col&&t===e.lane+1))),this.fallen.delete(e.uid)}for(let t of this.cases)t.update(e,r,this.effects);this.cases=this.cases.filter(e=>!e.gone);let a=new Set(t.defenders.filter(e=>t.time<e.silencedUntil).map(e=>n.playerOf(e.uid)));for(let t of this.slips)t.update(e,a.has(t.whom),r);this.slips=this.slips.filter(e=>!e.gone),this.patting=new Map;for(let n of t.pianos){let r=this.cast.model(`stool`);r&&!this.stools.has(n.lane)&&this.stools.set(n.lane,new mU(r,n.lane));let i=this.stools.get(n.lane);if(!i)continue;let a=0;for(let e of t.zombies){let t=i.patFrom(e,n);t>0&&this.patting.set(e.uid,t),a=Math.max(a,t)}i.update(e,n,a,this.effects)}}submit(e){for(let e of[...this.slippers,...this.slips,...this.cases])e.submit();for(let t of this.cases)t.mark(e);for(let t of this.stools.values())t.submit(),e.shade(t.x,t.y,t.z,t.footprint)}},_U=class{here=new Map;leaving=[];cast;uneasy=[];constructor(e){this.cast=e}clear(){this.here.clear(),this.leaving=[],this.uneasy=[]}update(e,t,n,r){let i=t.chairs&&this.cast.model(`chair`);if(!i)return;let a=t.chairs?.chairs??[];this.uneasy=a.flatMap(e=>e.isUneasy&&e.sitter!==null?e.sitter:[]);for(let[e,t]of this.here)a.some(t=>t.uid===e)||(t.leave(),this.here.delete(e),this.leaving.push(t));for(let o of a){let a=this.here.get(o.uid)??new x3(i,o.uid*.137%1);this.here.set(o.uid,a),a.update(e,o,t,n,r)}for(let i of this.leaving)i.update(e,null,t,n,r);this.leaving=this.leaving.filter(e=>!e.gone)}submit(e){for(let t of[...this.here.values(),...this.leaving])t.submit(),e.shade(t.x,t.y,t.z,t.footprint)}},vU={white:new X(`#fff2d8`),black:new X(`#2d2338`),any:new X(`#b8322f`)},yU=1.48,bU=class extends hv{footprint=1;squash=new z(3.6,.2,1);gate=new z(2.4,.28);rocks=new z(1.1,.25);wasUp=!0;inside=0;update(e,{x:t,y:n,z:r,wool:i,inside:a},o,s){if(this.clock+=e,this.x=t,this.y=n,this.z=r*$,this.dress.cloth=vU[i??`any`],a>this.inside&&(this.squash.kick(-1.8),this.rocks.kick(a%2?.5:-.5)),this.wasUp&&n<.02){this.squash.kick(-4);for(let e of[-1,1])s.puff([t+e*.8,.05,r],6,.4)}this.inside=a,this.wasUp=n>=.02;let c=this.stand(0),l=P(this.squash.step(1,e),.7,1.3),u=P(n);c.sy=l,c.rx=this.rocks.step(0,e)*.12+Math.sin(this.clock*1.3)*.035*u,c.rz=Math.sin(this.clock*1.7+1)*.03*u,this.j(`gate`).rz=this.gate.step(o||n>.5?0:yU,e),this.pose.solve()}},xU=class{here=new Map;cast;constructor(e){this.cast=e}clear(){this.here.clear()}get all(){return this.here.values()}update(e,{trial:t},n){let r=t&&this.cast.model(`pen`);if(!t||!r)return;let{baskets:i,isOver:a}=t;for(let e of this.here.keys())i.some(t=>t.uid===e)||this.here.delete(e);for(let t of i){let i=this.here.get(t.uid)??new bU(r,t.uid*.37%1);this.here.set(t.uid,i),i.update(e,t,a,n)}}submit(e){for(let t of this.here.values())t.submit(),e.shade(t.x,t.y,t.z,t.footprint)}},SU={ahead:.5,high:.26},CU=11.6,wU=class extends hv{footprint=0;update({x:e,z:t}){this.x=e+SU.ahead,this.y=SU.high,this.z=t*$,this.stand(0),this.j(`pole`).sx=Math.max(.01,CU-this.x-.6),this.pose.solve()}},TU=.86,EU=[[`trilby`,[-.03,.43,0],1.24],[`disguise`,[.29,.27,0],1]],eW={from:.16,down:.5,lies:1.7,gone:2.3},tW=class extends hv{footprint=.42;sway=new z(1.5,.12);fallenFor=0;age=0;stood=null;get gone(){return this.fallenFor>eW.gone}static lift(e){return TU*e.tallness*.43000000000000016}wear(e,t,n){this.clock+=e,n&&this.age===0&&this.sway.kick(3),this.age=n?this.age+e:0;let r=t.pose.worldOf(`root`),i=this.sway.step(0,e),a=Math.sin(this.clock*2.1)*.02;this.x=r[3],this.z=r[11],this.pose.rest();let o=this.j(`root`).loose=r.slice();o[7]=0,this.j(`coat`).rx=i*.06+a,this.j(`below`).rx=Math.sin(this.clock*1.3)*.05,this.j(`below`).z=Math.sin(this.clock*.9)*.02;for(let e of[`L`,`R`]){let n=t.j(`arm`+e),r=this.j(`sleeve`+e);r.rz=n.rz,r.ry=P(n.ry,-1.1,1.1)*.8}for(let[e,n,r]of EU)this.putOn(t,e,n,r);this.stood=[`root`,...EU.map(([e])=>e)].map(e=>this.j(e).loose),this.pose.solve()}putOn(e,t,[n,r,i],a){let o=e.pose.worldOf(`head`),s=this.j(t).loose=o.slice();for(let e=0;e<3;e++){s[e*4+3]+=o[e*4]*n+o[e*4+1]*r+o[e*4+2]*i;for(let t=0;t<3;t++)s[e*4+t]*=a}}fall(e){if(!this.stood)return;this.fallenFor+=e;let t=this.fallenFor,n=L(t,eW.from,eW.down),r=L(t,eW.lies,eW.gone)*.4,i=1+n*.25,[a,...o]=this.stood;this.j(`root`).loose=a.map((e,t)=>t%4==1?e*(1-n*.84):t%4==3?e-(t===7?r:0):e*i),EU.forEach(([e],t)=>{this.j(e).loose=o[t].map((e,i)=>i===7?F(e,.1+t*.12,n)-r:e)});for(let e of[`below`,`shoeL`,`shoeR`])this.j(e).hidden=!0;this.pose.solve()}},nW=.24,rW={wide:.78,tall:.14},iW=[`wave`,`house`],aW=class extends hv{footprint=.42;rocks=new z(1.7,.1);hidden=0;update(e,{lane:t,col:n},r,i){let a=r.zombies.filter(e=>e.act===`peep`&&e.lane===t).length;a!==this.hidden&&this.rocks.kick(a>this.hidden?1.6:-2.2),this.hidden=a,this.x=n+nW,this.z=(t+.5)*$;let o=this.stand(rW[i]);o.rz=this.rocks.step(0,e)*.09,o.size(1.06),this.j(iW[t%4==1?0:1]).hidden=!1,this.pose.solve()}},oW=({footsteps:e})=>(e?.rule.flats??[]).map(e=>({...e,uid:e.lane})),sW=.16,cW={from:.55,far:.035,fast:47},lW=.55,uW=.09,dW=class extends hv{footprint=0;which=-1;age=0;next=0;update(e,t,n,r,i){this.clock+=e,this.age=n===this.which?this.age+e:0,this.which=n,this.x=t.x,this.z=t.z,this.pose.rest();let a=oe(P(this.age/sW+.35)),o=u6[n];for(let e of o?.props??[])this.fix(t,e,a,r);this.pose.solve(),this.next-=e,this.next<0&&this.age>.3&&(this.next=this.live(n,i))}fix(e,{part:t,on:n,at:r=[0,0,0],isLoose:i},a,o){let s=e.pose.worldOf(`root`),c=e.pose.worldOf(n),[l,u,d]=r;if(!c)return;let f=i&&o>cW.from?Math.sin(this.clock*cW.fast)*cW.far*(o-cW.from)/(1-cW.from):0,p=this.j(t).loose=new Float64Array(12);for(let e=0;e<3;e++){let t=s[e*4],r=s[e*4+1],i=s[e*4+2];p[e*4]=t*a,p[e*4+1]=(r+f*i)*a,p[e*4+2]=(i-f*r)*a;let o=n===`root`?e===1?0:s[e*4+3]:c[e*4+3];p[e*4+3]=o+t*l+r*u+i*d}}live(e,t){let n=(e,t,n,r)=>{let i=this.pose.worldOf(e);return[0,1,2].map(e=>i[e*4]*t+i[e*4+1]*n+i[e*4+2]*r+i[e*4+3])};if(e===1){let[e,r,i]=n(`pot`,.02,.62,.86);return t.puff([e,r,i/$],1,.22,[1,1,1.05],[0,.8,0]),lW}if(e!==8)return .5;let r=this.rnd()*Math.PI*2,[i,a,o]=n(`jets`,Math.cos(r)*.36,.3,Math.sin(r)*.36);return t.drip([i,a,o/$],.28),uW}},fW=class extends hv{footprint=.5;rock=new z(3.2,.2);lid=new z(5,.25);awakeFor=-1;speed=0;rolled=0;untilNextSheet=.12;wake(){this.awakeFor=0,this.rock.kick(-7),this.lid.kick(9)}hush(){this.lid.at=.55,this.lid.kick(-5),this.rock.kick(.8)}sheds(e){return this.awakeFor<0||(this.untilNextSheet-=e)>0?!1:(this.untilNextSheet=.1+this.rnd()*.1,!0)}crash(){this.rock.kick(2.6),this.lid.kick(-8)}update(e,t,n){this.clock+=e,this.eyes.step(e);let r=this.awakeFor>=0;r&&(this.awakeFor+=e);let i=r?t.x-this.x:0;e>0&&(this.speed+=(i/e-this.speed)*Math.min(1,e*12)),this.rolled+=i,this.x=t.x,this.z=(t.lane+.5)*$;let a=n===`tall`?-Math.PI+.12:-.72,o=n===`tall`?-.12:-.6,s=this.stand(a+(o-a)*(r?L(this.awakeFor,0,.3):0)),c=r?0:Math.sin(this.clock*1.5),l=P(this.speed/5);s.y=l*Math.abs(Math.sin(this.rolled*9))*.035;let u=this.rock.step(r?l*.16:0,e),d=this.j(`case`);d.rz=u*.3+l*Math.sin(this.rolled*9)*.03,d.rx=l*Math.sin(this.rolled*5.3)*.05,d.sy=1+c*.012;let f=l*(.5+.5*Math.sin(this.clock*21));this.j(`lid`).rz=Math.max(0,this.lid.step(r?.42+f*.2:.03+Math.max(0,c)*.05,e)),this.j(`lid`).y=Math.max(0,this.lid.at)*.03;for(let e=0;e<4;e++)this.j(`wheel`+e).rz=-this.rolled/.042*.35;if(this.j(`candleL`).rz=u*.5,this.j(`candleR`).rz=u*.6,this.j(`sheets`).y=l*.03*Math.abs(Math.sin(this.rolled*7)),this.j(`sheets`).rz=l*.3,this.j(`sheets`).hidden=this.awakeFor>.4,r){let e=I(this.awakeFor/.1);this.eyes.look(0,.02,1),this.face(-.35*e,-.35*e,.03)}else this.eyes.lid=0,this.face(1,1,-.012+c*.006,.35);this.pose.solve()}},pW=2.2,mW={waits:.12,seconds:.38,high:.55},hW={wide:{along:.13,across:.9},tall:{along:.04,across:.15}},gW=class extends hv{age=0;lying=-1;hopped=0;update(e,t,n,r,i){this.age+=e,this.clock+=e,this.x=t.x,this.y=t.y,this.z=t.z*$,t.landed&&(this.lying=this.lying<0?0:this.lying+e),(this.hopped>0||i&&this.lying>mW.waits)&&(this.hopped=Math.min(1,this.hopped+e/mW.seconds));let a=L(this.hopped,0,1),o=hW[r];this.x+=(Math.floor(t.x)+o.along-t.x)*a,this.z+=(Math.floor(t.z)+o.across-t.z)*$*a,this.y+=Math.sin(this.hopped*Math.PI)*mW.high;let s=t.expires-n,c=t.landed&&s<pW,l=this.lying<0?1:1-Math.exp(-this.lying*6)*Math.cos(this.lying*20)*.36,u=this.lying<0?0:Math.max(0,Math.sin(this.lying*2.4))*.05,d=this.stand((r===`tall`?-1.6:-.1)+Math.sin(this.clock*1.3)*.45);d.y+=.02+u,d.rz=Math.sin(this.clock*2.1)*.14,d.size((t.value<25?.92:1.18)*oe(this.age*4)*(c?.6+.4*Math.min(1,s/pW):1)),d.sy*=l,this.dress.glow=.22+Math.max(0,Math.sin(this.clock*(c?14:3)))*.22,this.pose.solve()}},_W=[[`#f2c230`,`#f7efe0`],[`#e8504a`,`#f7efe0`],[`#3f9fc4`,`#f7efe0`],[`#f08fb0`,`#f7efe0`],[`#5fae6a`,`#f7efe0`]].map(e=>e.map(e=>new X().setStyle(e))),vW=[`duck`,`duck`,`swan`,``],yW=.3,bW=1.5,xW=class extends hv{head=new z(1.7,.16);figurehead;heading=0;size=1;alone=0;constructor(...e){super(...e);let[t,n]=_W[Math.floor(this.rnd()*_W.length)];Object.assign(this.dress,{cloth:t,trim:n}),this.figurehead=vW[Math.floor(this.rnd()*vW.length)]}update(e,t){this.clock+=e,t.end?this.drift(e):this.hug(e,t);for(let e of[`duck`,`swan`])this.j(e).hidden=e!==this.figurehead;this.pose.solve()}hug(e,t){let n=t.j(`root`),r=this.stand(n.ry);[r.x,r.y,r.z,r.rx,r.rz]=[n.x,n.y,n.z,n.rx,n.rz],this.size=n.sy,r.size(this.size),r.sx=r.sz=this.size*Math.max(1,t.footprint/yW),this.heading=n.ry,this.x=n.x,this.z=n.z,this.nod(this.head.step(-n.rz*1.6-t.recoil.at*.3,e))}drift(e){let t=this.alone+=e,n=this.stand(this.heading+t*t*5);n.y=-.47*this.size+Math.sin(this.clock*3)*.03+oe(P(t*3))*.04,n.x+=Math.sin(t*9)*.12*t,n.size(this.size*(1-L(t,.5,bW))),this.nod(this.head.step(-.5*L(t,.4,1),e))}nod(e){this.j(`duck`).rz=e,this.j(`swan`).rz=e}},SW=.41,CW=.52,wW=class extends hv{footprint=.34;angle=0;update(e,t){this.clock+=e,this.eyes.step(e),this.angle+=Math.hypot(t.vx,t.vz)*e/SW,this.x=t.x,this.z=t.z*$;let n=this.stand(-Math.PI/2+.3-Math.atan2(t.vz,t.vx)*.6),r=Math.cos(this.angle),i=Math.sin(this.angle);n.rx=this.angle,n.y=SW-CW*r+Math.abs(Math.sin(this.angle))*.03,n.x-=Math.cos(n.ry-Math.PI/2)*CW*i*-1,n.z+=Math.sin(n.ry-Math.PI/2)*CW*i*-1;for(let e of[`legL`,`legR`,`hat`,`armL`,`armR`])this.j(e).size(0);this.face(-.5),this.pose.solve()}},TW=16e4,EW=125,eG=.42,tG=.45,nG=(e,t,n)=>e+(t-e)*Math.min(1,n*12),rG=2,iG=.86,aG={eaten:`broken`,smashed:`broken`,flattened:`flattened`,stolen:`stolen`,spent:`spent`,avalanche:`broken`},oG=class{players=new Map;neighbours=new Map;pianos=new Map;notes=new Map;gold=new Map;drums=new Map;scenery=new Map;props=new Map;coats=new Map;droppedCoats=[];hooks=new Map;leaving=[];leftBehind;chairs;pens;sheepdog=null;elbowRoom=new TH;tune=0;cast;effects;rnd=ce(.77);borrowed=-1;stopped=!1;plays=null;listeners=[];constructor(e,t){this.cast=e,this.effects=t,this.leftBehind=new gU(e,t),this.chairs=new _U(e),this.pens=new xU(e)}lanes=5;clear(){for(let e of[this.players,this.neighbours,this.pianos,this.notes,this.gold,this.drums,this.scenery,this.props,this.coats,this.hooks])e.clear();this.droppedCoats.length=0,this.leaving.length=0,this.leftBehind.clear(),this.chairs.clear(),this.pens.clear(),this.sheepdog=null,this.elbowRoom.clear(),this.borrowed=-1,this.stopped=!1,this.listeners=[],this.rnd=ce(.77)}recast(e){for(let t of e?.defenders??[])this.keepIfRight(this.players,t.uid,t.kind);for(let t of e?.zombies??[])this.keepIfRight(this.neighbours,t.uid,t.kind)}keepIfRight(e,t,n){let r=e.get(t);r&&!this.cast.isPlayedBy(n,r.crowd)&&e.delete(t)}costAt(e){let t=0,n=[...this.players.values()].flatMap(({understudy:e})=>e??[]);for(let r of[this.players.values(),n,this.neighbours.values(),this.leaving,this.pens.all,this.sheepdog?[this.sheepdog]:[]])for(let{crowd:n}of r)t+=n.costAt(e);return t}seeOff(){let e=this.costAt(`crowded`)-TW;for(let t=0;e>0&&t<this.leaving.length;){let n=this.leaving[t];`end`in n&&n.isNapping?t++:(e-=n.crowd.costAt(`crowded`),this.leaving.splice(t,1))}}detail(e){let t=e=>this.costAt(e)<=TW;return e>=EW&&t(`field`)?`field`:t(`busy`)?`busy`:`crowded`}update(e,t,n,r){this.lanes=t.lanes,t.chairs&&t.chairs.music!==`playing`||(this.tune=n),this.chairs.update(e,t,r,this.effects),this.pens.update(e,t,this.effects),this.leadDog(e,t,n,r),this.follow(this.players,t.defenders,e=>this.newPlayer(e.kind),(n,i)=>{n.dress.lit=nG(n.dress.lit,+!!i.inSpotlight,e),i.isUnderstudy&&(n.understudy??=this.newPlayer(`combpaper`)),n.update(e,t,this.stopped?{...i,act:`idle`,since:0,until:1/0}:this.plays?.(i)??i,this.tune,r)}),this.elbowRoom.update(t.zombies),this.follow(this.neighbours,this.borrowed<0?t.zombies:t.zombies.filter(e=>e.uid!==this.borrowed),e=>this.newNeighbour(e),(i,a)=>{i.swims&&(i.ring??=this.make(`ring`,xW)),i.pats=this.leftBehind.pats(a),i.elbows=this.elbowRoom.of(a.uid),i.dress.lit=nG(i.dress.lit,a.isLit?a.dazzledUntil>t.time?1:tG:0,e),i.isUneasy=this.chairs.uneasy.includes(a.uid),t.footsteps&&this.catchOut(i,a,t.footsteps);let o=this.leftBehind.climbs(a,i);i.update(e,t,i.isInCoat?{...a,y:tW.lift(i)}:o>0?{...a,y:a.y+o}:a,n,r,this.effects),t.chairs&&(i.isQuiet=a.act===`seated`&&!i.isUneasy);let s=t.chairs&&aP(t.chairs,a);s&&(i.dress.tint.setRGB(...s),i.dress.tinted=eG)}),t.footsteps&&this.dressUp(e,t,r),this.follow(this.notes,this.stopped?[]:t.shots,e=>eL.of(this.cast,e.kind,this.rnd()),(t,n)=>t.update(e,n,r,this.effects));for(let e of t.shots)this.notes.get(e.uid)?.kind!==e.kind&&this.notes.delete(e.uid);this.follow(this.gold,t.pickups,()=>this.make(`note`,gW),(n,i)=>n.update(e,i,t.time,r,this.isTaken(t,i))),this.follow(this.drums,t.rollers,()=>this.make(`bassdrum`,wW),(t,n)=>t.update(e,n));let i=t.pianos.filter(e=>e.state!==`gone`).map(e=>({...e,uid:e.lane}));this.follow(this.pianos,i,()=>this.make(`piano`,fW),(t,n)=>{t.update(e,n,r),t.sheds(e)&&this.effects.bits.throw(`score`,[t.x-.15,1.45,n.lane+.5],1,[-1.4,2.2,0],2.4)}),this.leftBehind.update(e,t,this,r);for(let i=this.leaving.length-1;i>=0;i--){let a=this.leaving[i];`end`in a?a.update(e,t,null,n,r,this.effects):a.update(e,t,null,n,r),a.gone&&this.leaving.splice(i,1)}this.seeOff()}leadDog(e,t,n,r){if(!t.trial)return;this.sheepdog&&this.cast.isPlayedBy(`alphorn`,this.sheepdog.crowd)||(this.sheepdog=this.newPlayer(`alphorn`));let i=this.sheepdog;i&&(i.x=t.trial.dog.x,i.z=t.trial.dog.z*$,i.update(e,t,null,n,r))}catchOut(e,t,{statues:n}){let r=n.find(({uid:e})=>e===t.uid);e.statue=r?{pose:r.pose,tired:r.tired}:{pose:d6,tired:0},e.isInCoat=n.some(({carries:e})=>e===t.uid),e.scale=e.isInCoat?iG:1,e.isUnseen=vF(t)||(r?.carries??null)!==null,e.isQuiet=t.act===`slumber`||t.act===`dragged`,e.bringsDark=!1}dressUp(e,t,n){let r=t.zombies.filter(({uid:e,act:t})=>(t===`pose`||t===`stone`)&&!this.isWithACoat(e));this.follow(this.props,r,()=>this.make(`statuary`,dW),(t,{uid:n})=>{let r=this.neighbours.get(n);r&&t.update(e,r,r.statue.pose,r.statue.tired,this.effects)});let i=t.zombies.filter(({uid:e})=>this.neighbours.get(e)?.isInCoat);for(let[e,t]of this.coats)i.some(t=>t.uid===e)||(this.coats.delete(e),this.droppedCoats.push(t));this.follow(this.coats,i,()=>this.make(`greatcoat`,tW),(t,{uid:n,act:r})=>t.wear(e,this.neighbours.get(n),r===`pose`));for(let t of this.droppedCoats)t.fall(e);for(let e=this.droppedCoats.length-1;e>=0;e--)this.droppedCoats[e].gone&&this.droppedCoats.splice(e,1);this.follow(this.scenery,oW(t),()=>this.make(`oldflats`,aW),(r,i)=>r.update(e,i,t,n)),this.follow(this.hooks,(e=>e.filter(t=>t.act===`dragged`&&!e.some(e=>e.act===`dragged`&&e.lane===t.lane&&e.x>t.x)).map(e=>({...e,uid:e.lane})))(t.zombies),()=>this.make(`crook`,wU),(e,t)=>e.update(t))}isWithACoat(e){let t=this.neighbours.get(e);return!t||t.isInCoat||t.isUnseen}isTaken({defenders:e},{x:t,z:n}){return e.some(e=>e.col===Math.floor(t)&&e.lane===Math.floor(n))}noteAt(e){let t=this.gold.get(e);return t?[t.x,t.y,t.z/$]:null}newNeighbour({kind:e,look:t}){let n=this.cast.neighbour(e,t);return n?(n.neighbourOf=e=>this.neighbours.get(e),n.playerOf=e=>this.players.get(e),n):null}newPlayer(e){let t=this.cast.player(e,this.rnd());return t&&(t.playerOf=e=>this.players.get(e)),t}make(e,t){let n=this.cast.model(e);return n&&new t(n,this.rnd())}follow(e,t,n,r){let i=new Set;for(let a of t){i.add(a.uid);let t=e.get(a.uid)??null;!t&&(t=n(a))&&e.set(a.uid,t),t&&r(t,a)}for(let t of e.keys())i.has(t)||e.delete(t)}playerNear(e,t){return[...this.players.values()].filter(n=>Math.abs(n.z/1.2-t)<.5&&Math.abs(n.x-e)<.6).sort((t,n)=>Math.abs(t.x-e)-Math.abs(n.x-e))[0]}playerOf(e){return this.players.get(e)}stepsIn({defender:e,as:t,kind:n}){let r=this.players.get(e),i=this.newPlayer(n);r&&i&&(i.understudy=r,this.players.set(t,i),this.players.delete(e))}neighbourOf(e){return this.neighbours.get(e)}pianoOf(e){return this.pianos.get(e)}sendOff(e,t){let n=this.players.get(e);return n?(n.leave(t===`hooked`?`hooked`:aG[t]),this.players.delete(e),this.leaving.push(n),n):null}finish(e,t,n=null){let r=this.neighbours.get(e);return r?(r.finish(t,n&&(()=>n.mouth()),this.leaving.filter(e=>e instanceof t8&&e.startsToYawn).length>=rG),this.neighbours.delete(e),this.leaving.push(r),r):null}startle(e,t){for(let n of[...this.players.values(),...this.neighbours.values()])this.effects.later(Math.hypot(n.x-e[0],n.z/$-e[2])*.035,()=>n.jolt(t*(.8+n.rnd()*.4)))}borrow(e){let t=this.neighbours.get(e)??null;return this.neighbours.delete(e),this.borrowed=e,t}spare(e){let t=this.neighbours.get(e);this.neighbours.delete(e),t&&this.listeners.push(t)}takeListeners(){return this.listeners.splice(0)}get bedAt(){return this.leaving.find(e=>`end`in e&&e.isNapping)?.x??8}stop(){this.stopped=!0;for(let e of this.notes.values())this.effects.bits.throw(`toot`,[e.x,e.y,e.z/$],1,[.4,.3,0],.5);for(let e of this.players.values())e.eyes.look(.35,.25,4)}bow(){this.sheepdog?.bow();for(let e of this.players.values())e.bow()}submit(e){this.pens.submit(e),this.sheepdog&&(this.sheepdog.submit(),e.shade(this.sheepdog.x,0,this.sheepdog.z,.3));for(let t of[...this.players.values(),...[...this.neighbours.values()].filter(({isUnseen:e})=>!e),...this.leaving,...this.pianos.values(),...this.drums.values(),...this.scenery.values(),...this.props.values(),...this.droppedCoats,...this.hooks.values(),...[...this.coats].flatMap(([e,t])=>this.neighbours.get(e)?.isUnseen?[]:t)])t.submit(),`ring`in t&&t.ring?.submit(),e.shade(t.x,t.y,t.z,t.footprint);this.leftBehind.submit(e);for(let t of this.notes.values())t.submit(),e.shade(t.x,t.y,t.z,.1);for(let t of this.gold.values())t.submit(),e.add(`ring`,t.x,t.z,.3,.3,[1.6,1,.25],.3*Math.max(0,1-t.y))}seats(e){this.chairs.submit(e)}label(e){for(let t of[...this.players.values(),...this.neighbours.values()]){let n=t.standInFor;n&&e.add(`ring`,t.x,t.z,.4,.44,n,.8)}}landings(e,t){for(let n of e.shots)this.notes.get(n.uid)?.mark(n,t)}},sG=32,cG=4,lG=.95,uG=1.35,dG=14,fG=.85,pG=.1,mG=1,hG={close:`field`,field:`busy`,busy:`crowded`,crowded:`crowded`},gG=215,_G=20,vG=4,yG=5,bG=.66,xG=1.32,SG=[5,4.6,3.8],CG=[5.6,4,2.1],wG={sees:`everybody`,house:0,glides:0},TG={sees:`him`,house:0,glides:S.sitsUp*4*60/re.works.bpm*.7},EG=class{engine;cast;lens=new oC;canvas=document.createElement(`canvas`);effects;troupe;responses;tableau;aubade;portraitist;hand=new EF;quality=new aM(2);cost=null;hasChanged=!0;frameNow=null;game=null;get placeNow(){return this.engine.current?.world.id}get worldNow(){let e=this.placeNow;return e===`morning`?`square`:e}get life(){return this.engine.current?.life}loading;conductor=null;hat=null;bedtime=null;farewell=null;reducedMotion=!1;lastSleep;breakfast;served=0;seenFrom=``;silence=0;time=0;lastGameTime=0;depth=0;footprints=new uF;rate=1;lost;wanted={at:`title`};interrupted;constructor(e){this.canvas.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`,e.append(this.canvas),this.engine=new Cw(this.canvas),this.cast=new gS(this.engine.light),this.effects=new E4(this.engine.light,new fC(this.cast)),this.troupe=new oG(this.cast,this.effects),this.responses=new gL(this.troupe,this.effects),this.tableau=new EL(this.cast),this.aubade=new mI(this.troupe,this.effects),this.lastSleep=new dV(this.cast),this.breakfast=new TB(this.cast),this.portraitist=new tO,this.loading=new wj(this.engine,this.cast,this.effects,this.portraitist),this.engine.stage.add(this.effects.particles.mesh,this.effects.words.group),this.cast.joined=(e,t)=>{this.engine.join(t),this.troupe.recast(this.game),this.hasChanged=!0},this.cast.left=e=>this.engine.leave(e),this.canvas.addEventListener(`webglcontextlost`,this.onLost)}async open(e=`square`){await Promise.all([(async()=>{this.engine.light.weave.value??=await this.unlessLost(()=>EA(bA))})(),...e===`morning`?[this.setWorld(e),this.breakfast.hang()]:[this.setWorld(e,h[0],[`cornet`])]]),this.engine.renderer.initTexture(this.engine.light.weave.value),this.wanted={at:`title`,morning:e===`morning`},this.lens.show(this.wanted,0),this.findHeadroom()}findHeadroom(){let{frameNow:e,engine:t}=this;e&&!this.lost&&(this.cost=function(e,t,n,r){let i=()=>performance.now()/1e3,a=i()+iT,o=e*t,s=(e,t)=>{let n=i();return r(e,t),i()-n},c=e=>{r(e,1);let t=s(e,tT);return t>rT?t:Math.max(0,s(e,nT)-t)/3},l=1/0,u=1/0,d;do{l=Math.min(l,c(1)),u=Math.min(u,n>1?c(n):l);let e=n>1?Math.max(0,u-l)/(o*(n**2-1)):0;d={pixel:e,fixed:Math.max(0,l-e*o)}}while(i()<a&&l<rT&&sT(e,t,n,d)<n);return d}(e.width,e.height,this.quality.best,(n,r)=>{t.resize(e.width,e.height,n);for(let e=0;e<r;e++)this.draw(0,{game:null,hand:null,beat:0,reducedMotion:!0,paused:!0,delay:1});t.finish()}),this.quality=new aM(this.quality.best,sT(e.width,e.height,e.dpr,this.cost)),this.resize(e))}onLost=e=>{e.preventDefault(),this.loading.release(),this.engine.release();let t=new Promise(e=>this.canvas.addEventListener(`webglcontextrestored`,()=>e(),{once:!0})).then(()=>this.loading.restore()).then(()=>{this.lost=void 0,this.frameNow&&this.resize(this.frameNow)},e=>{if(this.lost!==t)return this.lost;throw e});this.lost=t,this.interrupted?.(t)};async unlessLost(e){for(;;){await this.lost;try{return await e()}catch(e){if(!this.lost)throw e}}}resize(e){let{width:t,height:n,dpr:r}=e,i=sT(t,n,r,null);i!==this.quality.best&&(this.quality=new aM(i,Math.max(sT(t,n,r,this.cost),Math.min(i,this.quality.ratio)))),this.frameNow=e,this.hasChanged=!0,this.lens.resize(e),this.lost||this.engine.resize(e.width,e.height,this.quality.ratio)}async setWorld(e,t,n,r){if(this.placeNow===e&&!t)return;r?.addEventListener(`abort`,()=>{this.loading.turnBack(),this.tidy()},{once:!0});let i=await this.unlessLost(()=>this.loading.enter(e,t,n));r?.aborted||this.placeNow===e||(this.loading.show(i),this.hasChanged=!0,this.lens.compose(i.world.look),this.tableau.pose(i.world.look))}expect(e,t){return this.loading.expect(e,t)}async filesFor(e,t){return(await Cj(e,t)).urls}tidy(){this.loading.tidy([...this.tableau.company,...this.breakfast.isLaid?this.breakfast.company:[],...this.hat?[`hats`]:[]])}begin(e,t,n=!1){e&&(this.quality=new aM(this.quality.best,this.quality.ratio)),this.hasChanged=!0,this.game=e,this.troupe.clear(),this.effects.clear(),this.responses.begin(),this.aubade.begin(),this.footprints.begin(),this.life?.begin?.(n);let r=function(e,t){if(!e)return re[t].terrain;let{openLanes:n}=e.level;return e.terrain.map((e,t)=>n&&!n.includes(t)?`closed`:e)}(e,this.worldNow??`square`);this.tableau.empty(),this.tableau.await(t,r.length,n),this.lastGameTime=e?.time??0,this.worldNow&&this.conductor?.begin(this.worldNow,e),this.engine.lay(r),this.bedtime=this.farewell=null;let i=e?.points?.sets.filter(({to:e})=>e===`round`)??[];this.lens.expect(r.length,e?.level.special===`boss`||e?.sun!=null,{first:i.some(({lane:e})=>e===0),last:i.some(({lane:e})=>e>0)}),e&&this.loading.play(e.level,e.cards.map(({kind:e})=>e)),this.tidy()}frame(e,t=.9){return this.hasChanged=!0,this.wanted=e,e.at===`title`?this.goHome(e.morning===!0):e.at!==`breakfast`&&this.clearTheTable(),e.at===`goodnight`?this.gather(e,t,this.lastSleep):e.at===`breakfast`?this.gather(e,t,this.breakfast):(this.lens.show(e,t,e.at===`portrait`?this.tableau.present(e.who):void 0),e.at===`portrait`?this.cast.wish(e.who):new Promise(e=>setTimeout(e,t*1e3,!0)))}goHome(e){this.game&&(this.game=null,this.life?.begin?.(!1)),this.troupe.clear(),this.effects.clear(),this.tableau.empty(),this.lastSleep.close(),e?this.breakfast.isTaken||this.breakfast.hang():this.clearTheTable(),this.bedtime=this.farewell=null,this.loading.endEvening(),this.tidy()}clearTheTable(){this.breakfast.close(),this.engine.isStill=!1,this.engine.forget()}async gather(e,t,n){return this.silence=0,this.worldNow&&this.conductor?.begin(this.worldNow,null),await Promise.race([n.open(),new Promise(e=>setTimeout(e,vG*1e3))]),this.wanted===e&&this.lens.show(e,t),this.wanted===e}lull(e,t){this.lastSleep.hear(e,t)}serve(e){e-this.served>mG&&this.lens.jump(),this.served=e,this.breakfast.serve(e)}sayGoodnight(e,t){let{lastSleep:n,conductor:r,engine:i}=this,a=n.bars;n.update(e,t,this.lens.view,this.effects),n.submit(i.marks),n.isOver&&(this.silence+=e),r?.join(n.crumbAt),a<sV.crumb&&n.bars>=sV.crumb&&r?.tuckIn(),i.darken(function(e,t){let n=L(e,fM.from,fM.until),r=L(t,pM.after,pM.after+pM.takes),i=(e,t)=>oM.clone().lerp(e,n).lerp(t,r);return{out:F(0,1.02,Math.min(1,Math.max(0,(e-dM.from)/(dM.until-dM.from)))),on:i(sM,lM),sky:i(cM,uM)}}(n.bars,this.silence))}sitAtTable(e){let{breakfast:t,engine:n,lens:r}=this;if(r.at.at===`breakfast`){let{from:e,to:i,k:a,sharpFrom:o}=t.lookAt(r.view,this.reducedMotion);r.travel(e,i,a),n.light.sharpFrom.value.z=o}n.light.sharpFrom.value.z<-3&&n.light.sharpTo.value.set(_G,_G,_G),t.update(e,r.view,r.facing,this.hat),n.isStill=t.isTaken;let i=[...r.camera.matrixWorld.elements,...r.camera.projectionMatrix.elements].map(e=>e.toFixed(3)).join(),a=i===this.seenFrom?t.blurFor(i,n.hasBlur,r.view,r.facing):null;this.seenFrom=i,a&&n.expose(r.camera,a),t.submit(n.marks),n.darken(gM)}handle=e=>{this.game&&(this.responses.handle(e,this.game),this.footprints.handle(e,this.game),this.life?.handle?.(e,this.game),e.type===`won`&&this.game.level.special===`boss`?this.sayFarewell():this.conductor?.handle(e,this.game.time),e.type===`nextCarriage`&&(this.depth=1),e.type===`gameLost`&&this.putToBed(e,this.game),e.type===`boss`&&e.phase===1&&this.welcomeIda(),this.aubade.handle(e))};putToBed({zombie:e,lane:t},n){let r=this.troupe.borrow(e),i=n.zombies.find(t=>t.uid===e),a=n.pianos.filter(e=>e.state===`waiting`).sort((e,n)=>Math.abs(e.lane-t)-Math.abs(n.lane-t))[0];r&&i?.kind===`sheep`?this.bedtime=new xV(r,i,n.lanes,this.conductor,this.cast.neighbour(`sheep`,.5),n.crumbCounts?.of??6):r&&i?this.bedtime=new gV(r,i,n.lanes,this.conductor,a&&this.troupe.pianoOf(a.lane)):this.conductor?.tuckIn(),this.lens.show({at:`bedtime`},1.3)}sayFarewell(){let{troupe:e}=this;this.farewell=new tH(e.bedAt);for(let t of e.takeListeners())this.farewell.join(t);this.effects.silence(),e.stop(),this.conductor?.listen(),this.reducedMotion||this.lens.show({at:`farewell`},k.sways+1.5)}watchTheSun({sun:e,time:t,status:n}){if(!e||!C(e)||e.scene===`out`||n!==`playing`)return;let{sees:r,house:i,glides:a}=e.scene===`rises`?function(e,t){let n=t?oI.at(-1):oI.findLast(({from:t})=>e>=t)??oI[0],r=n.sees===`houses`?Math.max(0,Math.floor(e-tI+.35)):0;return{sees:n.sees,house:r,glides:r>0?1.7:n.glides}}(f((t-e.since)*re.works.bpm/60),this.reducedMotion):e.scene===`note`?wG:TG,{at:o}=this.lens;(o.at!==`sunrise`||(o.sees??`everybody`)!==r||(o.house??0)!==i&&this.lens.view===`tall`)&&this.lens.show({at:`sunrise`,sees:r,house:i},o.at===`sunrise`&&!this.reducedMotion?a:0)}welcomeIda(){this.lens.at.at===`field`&&(this.lens.show({at:`entrance`},.55),this.effects.later(T.entrance-.7,()=>{this.lens.at.at===`entrance`&&this.lens.show({at:`field`},.7)}))}get breath(){return this.life?.breath??null}get stirring(){return this.hasChanged||this.lens.isGliding}draw(e,t){if(!this.frameNow||!this.worldNow||this.lost)return;t.game?.status===`playing`&&!t.paused&&this.quality.watch(t.delay)&&this.engine.resize(this.frameNow.width,this.frameNow.height,this.quality.ratio),this.hasChanged=!1;let{engine:n,lens:r,effects:i,game:a}=this,{at:o}=r.at,s=this.isAtTable?this.breakfast.isTaken?`busy`:this.breakfast.isNear&&r.tile*this.quality.ratio>gG?`close`:`field`:o===`title`||o===`portrait`?`close`:this.troupe.detail(r.tile*this.quality.ratio);this.time+=e,this.reducedMotion=t.reducedMotion,n.light.time.value=this.time,n.light.sharpTo.value.x=o===`queue`?12.8:o===`title`?11.6:10.3,n.light.sharpTo.value.y=2.8,n.light.sharpFrom.value.z=o===`title`?-3.6:-.6,n.light.sharpTo.value.z=o===`goodnight`?11:r.laneCount*$+.6;let c=t.paused?0:i.pass(Math.min(pG,e*this.paceOf(a,e))),l=a!==null&&(o===`field`||o===`bedtime`||o===`entrance`||o===`farewell`||o===`sunrise`);n.marks.clear(),n.overhead.clear();for(let[e,t]of this.cast.crowds)t.clear(),t.show(this.isAtTable&&this.breakfast.needsNoFace(e)?hG[s]:s);if(i.words.crowd=a?a.defenders.length+a.zombies.length:0,a&&(l||o===`queue`)&&(this.aubade.update(c,a,this.conductor),this.troupe.update(c,a,t.beat,r.view),this.responses.tick(a,r.view),this.responses.warnings.step(c,i),this.responses.warnings.mark(n.marks),function(e,t,n){for(let{lane:n,col:r}of t.holes){let i=t.placeOf(n,r);e.add(`hole`,i.x,i.z*$,.5,.56,[0,0,0])}t.level.special===`drumroll`&&e.add(`stripe`,3,t.lanes*$/2,.05,t.lanes*$/2,[1.4,.5,.2],.8,t.lanes*1.5),t.nextSpotlight&&e.add(`ring`,t.nextSpotlight.col+.5,(t.nextSpotlight.lane+.5)*$,.56,.6,[1.6,1.4,.9],.35+.25*Math.sin(n*9));for(let n of t.zombies)n.inWater&&n.y<=.05&&n.x>.25&&n.x<8.82&&n.act!==`tunnel`&&e.add(`foam`,n.x,n.z*$,.62,.55,[.86,1.4,1.35],.77);for(let n of t.defenders)n.kind===`pedalo`&&e.add(`foam`,n.x,n.z*$,.69,.61,[.86,1.4,1.35],.78),(n.act===`arming`||n.act===`charging`||n.act===`digesting`)&&Number.isFinite(n.until)&&e.add(`dial`,n.x,n.z*$,.47,.53,[1.1,.9,.55],.5,(t.time-n.since)/(n.until-n.since))}(n.marks,a,this.time),function(e,t,n){let{floor:r}=n;if(!r)return;let{rim:i,angle:a,turns:o,isAnnounced:s,beatsLeft:c,struck:l}=r,u=r.after(i[0],o),d=s&&c>0&&l===0,f=1-n.beat%1;for(let o of i){let{lane:i,col:c}=o,{x:l,z:p}=n.placeOf(i,c);if(i===u.lane&&c===u.col&&e.add(`slab`,l,p*$,CF,CF*$,yF,s?.6:.32,a),!d)continue;let m=n.zombies.some(e=>wF(e,i,c));t.add(`slab`,l,p*$,CF,CF*$,m?xF:SF,m?.42+.2*f:.3+.12*f);let h=r.after(o,1);t.add(`arrow`,l,p*$,.52,.52*$,bF,.8+.2*f,Math.atan2(h.lane-i,h.col-c))}}(n.marks,n.overhead,a),CP(n.overhead,a,this.time),hN(n.marks,n.overhead,a),hP(n.marks,a),SP(n.overhead,a),xN(n.marks,n.overhead,a),oP(n.marks,n.overhead,a),this.footprints.mark(n.marks,n.overhead,a,r.view),function(e,t,n,r,i){if(n.carriage){aN(e,t,n,n.carriage.beltWaitsSince!==null,i);for(let{x:r,z:i,turnsTo:a}of n.zombies){if(!a)continue;let o={x:a.col+.5,z:a.lane+.5},s=Math.atan2(o.z-i,o.x-r),c=1-Math.max(0,a.at-n.time)/v.stirs;e.add(`slab`,o.x,o.z*$,EM*.8,EM*.8*$,xM,.15+.25*c),t.add(`arrow`,(r+o.x)/2,(i+o.z)/2*$,.26,.26*$,xM,.4+.5*c,s)}r?.holding===`card`&&(`canPlace`in n&&function(e,t,n,r){let i=n.cards.findIndex(e=>e.kind===r),a=Array.from({length:n.lanes*9},(e,t)=>({lane:t%n.lanes,col:Math.floor(t/n.lanes)})).filter(e=>n.canPlace(i,e.lane,e.col)===null).map(e=>({...e,wakes:n.carriage.wouldWake(r,e).length})),o=Math.min(...a.map(({wakes:e})=>e)),[s,c,l]=o>0?[t,yM,.6]:[e,vM,.32];for(let{lane:e,col:t,wakes:n}of a)n===o&&s.add(`slab`,t+.5,(e+.5)*$,eN,eN*$,c,l)}(e,t,n,r.kind),r.over&&r.allowed&&!oN(n,r.over)&&iN(t,n,r.kind,r.over,i))}}(n.marks,n.overhead,a,t.hand,r.view),this.troupe.landings(a,n.marks),this.troupe.label(n.marks),this.troupe.submit(n.marks),this.troupe.seats(n.marks),this.bedtime?.update(c,t.beat,r.view,i),this.bedtime?.submit(n.marks),this.farewell?.update(c,t.beat,r.view,i),this.farewell?.submit(n.marks)),a&&this.watchTheSun(a),this.light(a),this.hand.update(e,t,n.surface,this.cast,n.marks,r.view),this.tableau.update(e,t.beat,r.view,r.at,i,t.solo??null),this.tableau.submit(n.marks,r.at),o===`goodnight`?this.sayGoodnight(e,t.beat):this.isAtTable?this.sitAtTable(e):(n.darken(this.farewell?.light??this.tunnel(a,e)),this.conductor?.join(null)),o!==`portrait`){this.life?.update({dt:t.paused?0:e,time:this.time,beat:t.beat,game:a,tall:r.view===`tall`,shot:r.at,lens:r.camera,breakfast:this.isAtTable?this.breakfast.moment:null,hat:t.hat??null});for(let e of n.current.extras)e.pose.solve(),e.submit();this.hat=t.hat??null,this.isAtTable||this.conduct(t.paused?0:e,t.beat)}i.calm=t.reducedMotion,i.step(c,r.sight),i.mark(n.marks),i.bits.submit(),i.particles.upload();let u=t.reducedMotion?0:i.shake*r.tile;r.tremble.set(Math.sin(this.time*71)*u,Math.cos(this.time*83)*u),n.film.glare=i.glare,n.film.hush=i.hush,this.life?.grade&&(n.film.grade=this.life.grade),n.film.aside+=((o===`title`&&r.view===`wide`?this.isAtTable?.5:.82:0)-n.film.aside)*Math.min(1,e*4),r.lean=o===`field`&&!t.reducedMotion?this.life?.lean??0:0,r.allow(this.life?.air??0),r.glide(e),t.game?.status===`playing`&&!t.paused&&this.quality.wantsTiming?this.quality.time(n.timed(r.camera)):n.draw(r.camera)}tunnel(e,t){var n,r;if(e?.footsteps)return this.depth+=(+!!_F(e)-this.depth)*Math.min(1,t*yG),(n=this.depth)<.01?gM:{out:.85*n,on:gM.on.clone().lerp(hF,n),sky:gM.sky.clone().lerp(gF,n)};let i=C(e?.sun??null),a=i||e?.carriage?.isInTunnel?1:0;return this.depth+=(a-this.depth)*Math.min(1,t*(a?7:3)),this.engine.light.eyesShine.value=i?this.depth*fG:0,i?(e=>({out:.82*e,on:oM.clone().lerp(mM,e),sky:oM.clone().lerp(hM,e)}))(this.depth):(r=this.depth)<.01?gM:{out:.75*r,on:gM.on.clone().lerp(sN,r),sky:gM.sky.clone().lerp(cN,r)}}conduct(e,t){let n=this.cast.model(`crumb`);if(!n||!this.worldNow)return;this.conductor||(this.conductor=new hH(n),this.conductor.begin(this.worldNow,this.game));let r=this.cast.model(`hats`);this.hat&&!r&&this.cast.wish(`hats`),this.conductor.wear(this.hat,r),this.conductor.hold(this.game?.footsteps?this.game.footsteps.isLightsUp?1:this.game.footsteps.lamp.flame:null,this.cast.model(`lantern`));let i=this.lens.at.at===`bedtime`?`wide`:this.lens.view;this.conductor.update(e,this.lens.laneCount,t,i,this.game?.danger??0,this.effects,this.lens.facing),this.conductor.submit()}paceOf(e,t){if(!e||t<=0)return 1;let n=e.time-this.lastGameTime;this.lastGameTime=e.time;let r=e.status===`playing`?Math.min(3,n/t):1;return this.rate+=(r-this.rate)*Math.min(1,t*8),this.rate}get isAtTable(){let{at:e}=this.lens;return this.placeNow===`morning`&&(e.at===`breakfast`||e.at===`title`&&e.morning===!0)}light(e){let t=this.engine.light.spot.value,n=e?.spotlight,r=this.lens.at.at===`portrait`;if(this.engine.film.houseLights=r?.62:1,this.engine.light.spotColour.value.fromArray(e?.footsteps&&!r?CG:SG),this.farewell)t.copy(this.farewell.spot);else if(e?.footsteps&&!r){let{x:n,z:r,reach:i,flame:a}=e.footsteps.lamp;t.set(n,r*$,i*xG,_F(e)?bG*a:0)}else r?t.set(aC.x,aC.lane*$,1.25,.95):t.set(n?t.x+(n.col+.5-t.x)*.18:t.x,n?t.y+((n.lane+.5)*$-t.y)*.18:t.y,.72,+!!n)}poke(e){let t=this.troupe.playerOf(e)??this.troupe.neighbourOf(e);t&&(C(this.game?.sun??null)?(this.aubade.gladden(t),`play`in t&&t.play(this.effects)):t.poke())}touch(e,t){return C(this.game?.sun??null)?this.life?.touch?.((n,r,i)=>{let a=this.lens.screenOf(n,r,i/1.2);return Math.hypot(a.x-e,a.y-t)/this.lens.tile})??null:null}pokeCrumb(){this.conductor?.poke()}crumb(){let{conductor:e,lens:t,frameNow:n}=this;if(!e||!n||t.at.at===`portrait`||t.at.at===`title`)return null;let{at:r,tall:i}=e.crown,a=t.screenOf(r[0],r[1],r[2]/$),o=t.screenOf(r[0],r[1]-i,r[2]/$);return a.x<0||a.x>n.width||a.y<0||a.y>n.height?null:{...a,size:o.y-a.y}}bow(){this.troupe.bow(),this.farewell?(this.conductor?.triumph(),this.lens.at.at===`farewell`&&this.lens.show({at:`field`},1.8)):function(e,t){for(let n=0;n<9;n++){let r=1.2+n*.382%1*7.2,i=1.9+n*.618%1*1.5;e.later(.15+n*.38,()=>e.rocket([r+.6-n%3*.5,.2,-.6],[r,i,-.5+n%4*t*.06],e3[n%e3.length],.4))}}(this.effects,this.troupe.lanes)}cellAt(e,t){let n=this.lens.floorAt(e,t);return n&&(this.game?.tileUnder(n.x,n.z)??{lane:Math.floor(n.z),col:Math.floor(n.x)})}deckAt(e,t){return this.lens.nearestFloorTo(e,t)}isWashingAt(e,t){let n=this.life?.washing;if(!n)return!1;let[[r,i,a],[o,s,c]]=n,l=this.lens.screenOf(r,i,a/$),u=this.lens.screenOf(o,s,c/$),d=(e,t,n)=>e>Math.min(t,n)-cG&&e<Math.max(t,n)+cG;return d(e,l.x,u.x)&&d(t,l.y,u.y)}bodyAt(e,t){let{game:n,troupe:r,lens:i}=this,{camera:{position:a}}=i,o=this.cellAt(e,t)?1:uG,s=[...(n?.defenders??[]).map(e=>({one:e,who:r.playerOf(e.uid)})),...(n?.zombies??[]).map(e=>({one:e,who:r.neighbourOf(e.uid)}))].flatMap(({one:n,who:r})=>{if(!r)return[];let s=i.screenOf(r.x,r.y,r.z/$),c=i.screenOf(r.x,r.y+r.height,r.z/$),l=(s.y-t)/(s.y-c.y);return l<o&&Math.abs(e-F(s.x,c.x,l))<((e,t)=>t<0||t>=1?0:function(e){let t=vS.get(e);if(t)return t;let{points:n}=e.shape,r=e.facts.height,i=Array.from({length:_S},()=>0);for(let e=0;e<n.length;e+=3){let t=Math.max(0,Math.min(11,Math.floor(n[e+1]/r*_S)));i[t]=Math.max(i[t],Math.hypot(n[e],n[e+2]))}let a=i.map(t=>Math.min(t,e.facts.girth));return vS.set(e,a),a}(e)[Math.floor(t*_S)])(r.crowd,Math.min(l,lG))*r.tallness*i.tile?[{one:n,away:Math.hypot(r.x-a.x,r.y-a.y,r.z-a.z)}]:[]}).toSorted((e,t)=>e.away-t.away)[0];return s?{x:s.one.x,z:s.one.lane+.5}:null}mirrorAt(e,t){let{lens:n}=this,r=this.life?.mirrorAt?.((r,i,a)=>{let o=n.screenOf(r,i,a/$);return Math.hypot(o.x-e,o.y-t)/n.tile});return r&&r.missedBy*n.tile<dG?r.which:null}pickupAt(e,t){let n=null,r=Math.max(sG,this.lens.tile*.45);for(let{uid:i}of this.game?.pickups??[]){let a=this.noteAt(i);if(!a)continue;let o=Math.hypot(a.x-e,a.y-t);o<r&&(r=o,n=i)}return n}noteAt(e){let t=this.troupe.noteAt(e);return t&&this.lens.screenOf(t[0],t[1]+.28,t[2])}screenOf(e,t,n){return this.lens.screenOf(e,t,n)}portrait(e){return this.portraitist.draw(e)}dispose(){this.canvas.removeEventListener(`webglcontextlost`,this.onLost),this.loading.release(),this.portraitist.dispose(),this.engine.dispose(),this.canvas.remove()}},eK=r({createPicture:()=>tK});function tK(e){return new EG(e)}export{q as $,X as A,bf as B,x0 as C,oc as D,gs as E,B as F,at as G,ge as H,cr as I,ue as J,ct as K,Te as L,dl as M,pp as N,bl as O,ys as P,Tu as Q,xu as R,b0 as S,$ as T,ll as U,Su as V,Cu as W,wu as X,od as Y,yu as Z,y4 as _,vO as a,P as at,py as b,CC as c,tK as createPicture,oe as ct,oS as d,I as dt,J as et,d8 as f,S4 as g,x4 as h,EA as i,se as it,Tl as j,lu as k,SC as l,L as lt,b4 as m,iz as n,le as nt,_O as o,R as ot,ab as p,ot as q,lj as r,z as rt,lO as s,F as st,eK as t,yi as tt,lS as u,ce as ut,h2 as v,p0 as w,y0 as x,Ty as y,fl as z};