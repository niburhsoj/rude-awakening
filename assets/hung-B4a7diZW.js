import{et as e}from"./render-C5gFhGLW.js";var t=e=>`vec${e.length}(${e.map(e=>e.toFixed(3)).join(`, `)})`,n=(e,n)=>`
uniform float sways;
vec3 toUs() { return vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); }
vec3 toTheRight() { return vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); }
vec3 upwards() { return vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); }
/** 1 from behind the band; 1 at the look at who is waiting. */
float looksAlong() { vec3 b = toUs(); return smoothstep(-.4, -.8, b.x / length(b.xz)); }
float looksLevel() { return looksAlong() * smoothstep(.58, .42, toUs().y); }
vec3 anchor() { return mix(mix(${t(e.wide)}, ${t(e.tall)}, looksAlong()), ${t(e.queue)}, looksLevel()); }
vec3 faceAt() { return mix(mix(${t(n.wide)}, ${t(n.tall)}, looksAlong()), ${t(n.queue)}, looksLevel()); }
vec2 levelled(vec2 at) {
  float a = sways * mix(-.35, 1., looksAlong()), c = cos(a), s = sin(a);
  return vec2(c * at.x - s * at.y, s * at.x + c * at.y) + vec2(0., sways * 5. * (1. - looksAlong()));
}
/** How much larger something has to be to look the same so much further away. */
float further(vec3 p, float deep) { return 1. + deep / length(p - cameraPosition); }
vec3 hung(vec2 at, float deep, out float larger) {
  at = levelled(at);
  vec3 p = anchor() + toTheRight() * at.x + upwards() * at.y;
  larger = further(p, deep);
  return cameraPosition + (p - cameraPosition) * larger;
}`,r=new e,i=new e,a=new e;function o(e,t,n,o,s,c){let l=e.matrixWorld;r.setFromMatrixColumn(l,0),i.setFromMatrixColumn(l,1),a.setFromMatrixPosition(l),c.set(...t).addScaledVector(r,n).addScaledVector(i,o);let u=1+s/Math.max(1,c.distanceTo(a));return c.sub(a).multiplyScalar(u).add(a),u}export{n,o as t};