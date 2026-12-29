const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Glb-Bk3bYsSR.js","assets/Scene-QIKf2C7D.js","assets/index-DAyIi_NF.js","assets/index-DABdK-9X.css"])))=>i.map(i=>d[i]);
import{$,A,B as e,D as te,Dt as i,E as a,Et as o,F,G as t,H as n,I,J,L,M,O,P as ee,Q,R,T,Tn as v,U as r,V as ne,W as re,X as ie,Y,_t as b,an as x,ct as P,k,mn as w,nt as _,ot as E,u as ae,wt as D,z as oe}from"./Scene-QIKf2C7D.js";import{$ as m,Et as se,H,I as ce,J as le,M as ue,N,O as j,Ot as p,Q as c,S,T as s,Tt as u,U,V,W,Y as B,gt as g,jt as C,t as f,x as de}from"./index-DAyIi_NF.js";var z=C(p(),1),G={},K=de(),q=(e,t,n)=>{let r=V((n-e)/(t-e));return r*r*(3-2*r)},et=`
attribute vec4 seed; attribute float kind;
uniform float uT, uAlt, uNozzle, uGround, uTime, uBurn, uLeft;
varying vec2 vUv; varying vec4 vSeed; varying float vAlpha; varying vec3 vWorld; varying float vHeat; varying float vSoft;
void main() {
  vUv = position.xy; vSeed = seed;
  vec3 c = vec3(0.0); float size = 0.0; float a = 0.0; float heat = 0.0;
  float ang = seed.y * 6.28318;
  vec2 dir = vec2(cos(ang), sin(ang));
  if (kind < 0.5) {
    // Ignition cloud: blasted down onto the plate, then rolling outwards along the ground.
    float born = -0.24 + 0.95 * seed.x;
    float age = uT - born;
    if (age > 0.0) {
      float reach = mix(0.25, 3.7, seed.z) * (1.0 - exp(-age * 3.4));
      size = (0.16 + 0.95 * (1.0 - exp(-age * 2.1))) * mix(0.7, 1.25, seed.w);
      float lift = (1.0 - exp(-age * 1.5)) * mix(0.1, 1.15, seed.w * seed.w) * (1.2 - 0.25 * reach);
      // Less smoke towards the text column.
      c = vec3(dir.x * reach * (dir.x < 0.0 ? 0.66 : 1.0), uGround + size * 0.42 + max(lift, 0.0), dir.y * reach);
      c.xz += 0.05 * vec2(sin(uTime * 0.35 + seed.w * 40.0), cos(uTime * 0.3 + seed.x * 40.0));
      a = 0.74 * smoothstep(0.0, 0.07, age) * (1.0 - smoothstep(1.3, 2.8, age));
      heat = uBurn;
    }
  } else {
    // Trail: streams away below the nozzle and widens. After burnout it is left behind.
    float ph = fract(seed.x + uT * 1.9 + uTime * 0.16);
    float s = ph * ph * 0.35 + ph * 0.65;
    float down = 0.42 + s * 7.5;
    float w = 0.035 + 0.115 * pow(s * 7.5, 0.72);
    size = (0.085 + 0.205 * pow(s * 7.5, 0.74)) * mix(0.8, 1.25, seed.w);
    float y = uNozzle + uAlt - down;
    float under = max(0.0, uGround + size * 0.4 - y);
    y = max(y, uGround + size * 0.4);
    c = vec3(dir.x * (w * seed.z + under * 0.5), y - uLeft, dir.y * (w * seed.z + under * 0.5));
    a = 0.8 * smoothstep(0.0, 0.05, ph) * (1.0 - smoothstep(0.62, 1.0, ph)) * smoothstep(-0.16, 0.05, uT) * smoothstep(0.0, 0.5, uAlt + 0.35 - under * 0.12);
    heat = uBurn;
  }
  vAlpha = a;
  vec4 mv = viewMatrix * vec4(c, 1.0);
  mv.xy += position.xy * size;
  vWorld = c + (transpose(mat3(viewMatrix)) * vec3(position.xy * size, 0.0));
  vHeat = heat;
  vSoft = size;
  gl_Position = a <= 0.002 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,tt=`
uniform sampler2D uNoise; uniform float uTime, uGround, uLit; uniform vec3 uFire;
varying vec2 vUv; varying vec4 vSeed; varying float vAlpha; varying vec3 vWorld; varying float vHeat; varying float vSoft;
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float sp = (vSeed.z - 0.5) * 0.22 * uTime;
  float cs = cos(sp + vSeed.y * 6.283), sn = sin(sp + vSeed.y * 6.283);
  vec2 q = mat2(cs, sn, -sn, cs) * vUv;
  vec2 n = texture2D(uNoise, q * 0.21 + vSeed.xy * 3.0 + vec2(0.0, uTime * 0.006)).rg;
  vec2 n2 = texture2D(uNoise, q * 0.55 + vSeed.zw * 5.0).rg;
  float body = n.r * 0.68 + n2.g * 0.42;
  float dens = smoothstep(0.12, 0.62, (1.0 - r) * 1.12 + (body - 0.55) * 1.05) * (1.0 - smoothstep(0.82, 1.0, r));
  float a = dens * vAlpha * smoothstep(uGround - 0.02, uGround + 0.05 + 0.2 * vSoft, vWorld.y);
  if (a < 0.004) discard;
  // A rounded normal, roughened by the noise, gives each puff a lit and a shaded side.
  vec3 nrm = normalize(vec3(vUv + (n - 0.5) * 1.5 + (n2 - 0.5) * 0.7, sqrt(max(0.05, 1.0 - r * r))));
  float key = clamp(dot(nrm, normalize(vec3(-0.5, 0.75, 0.42))) * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(vec3(0.115, 0.122, 0.135), vec3(0.60, 0.615, 0.635), key * key * (0.62 + 0.5 * body)) * uLit;
  vec3 toFire = uFire - vWorld;
  float d2 = dot(toFire, toFire);
  vec3 fl = normalize((viewMatrix * vec4(toFire, 0.0)).xyz);
  float glow = vHeat * (0.35 + 0.65 * clamp(dot(nrm, fl) * 0.6 + 0.4, 0.0, 1.0)) / (0.22 + d2 * 2.4);
  col += vec3(1.0, 0.60, 0.30) * min(glow, 1.5) * 0.42;
  gl_FragColor = vec4(min(col, vec3(1.0, 0.95, 0.88)), a);
}`,d=`
uniform float uAlt, uNozzle, uBurn, uDrop; uniform vec2 uSize; varying vec2 vUv;
void main() {
  vUv = vec2(position.x, 0.5 - position.y);
  vec3 c = vec3(0.0, uNozzle + uAlt, 0.0);
  vec3 side = normalize(vec3(cameraPosition.z, 0.0, -cameraPosition.x));
  vec3 p = c + side * position.x * uSize.x + vec3(0.0, (position.y - 0.5) * uSize.y * mix(0.35, 1.0, uBurn) + uDrop, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,nt=`
uniform sampler2D uNoise; uniform float uTime, uBurn; varying vec2 vUv;
void main() {
  float y = vUv.y;
  float n = texture2D(uNoise, vec2(vUv.x * 0.35 + 0.3, y * 0.42 - uTime * 1.7)).r - 0.5;
  float n2 = texture2D(uNoise, vec2(vUv.x * 0.9, y * 0.9 - uTime * 2.9)).g - 0.5;
  float w = (0.17 + 0.34 * smoothstep(0.0, 0.4, y)) * (1.0 - 0.55 * smoothstep(0.35, 1.0, y));
  float x = abs(vUv.x) * 2.0 / (w * (1.0 + n * 0.55 * y)) ;
  float len = 1.0 - smoothstep(0.42 + n * 0.5, 0.98, y);
  float outer = exp(-x * x * 1.9) * len;
  float core = exp(-x * x * 7.0) * (1.0 - smoothstep(0.22 + n2 * 0.25, 0.66, y));
  float shock = 1.0 + 0.35 * cos(y * 46.0) * exp(-y * 6.0);
  vec3 col = vec3(1.0, 0.50, 0.19) * outer * 0.85 + vec3(1.0, 0.93, 0.80) * core * 1.35 * shock;
  gl_FragColor = vec4(col * uBurn * smoothstep(0.0, 0.015, y), 1.0);
}`,rt=`
uniform float uBurn, uTime; varying vec2 vUv;
void main() {
  float r = length(vec2(vUv.x, vUv.y - 0.5)) * 2.0;
  float f = 0.94 + 0.06 * sin(uTime * 41.0) * sin(uTime * 27.0);
  gl_FragColor = vec4(vec3(1.0, 0.56, 0.26) * pow(max(0.0, 1.0 - r), 2.6) * 0.42 * uBurn * f, 1.0);
}`,it=`varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,at=`
uniform sampler2D uNoise; uniform float uBurn, uAlt, uNozzle, uGround, uShow; varying vec3 vW;
void main() {
  float r = length(vW.xz);
  float n = texture2D(uNoise, vW.xz * 0.11).r * 0.6 + texture2D(uNoise, vW.xz * 0.9).g * 0.4;
  float cam = distance(cameraPosition, vW);
  vec3 col = vec3(0.098, 0.100, 0.104) * (0.72 + 0.62 * n);
  col *= 1.0 - 0.62 * exp(-r * r * 2.6);
  float h = uNozzle + uAlt - 0.3 - uGround;
  col += vec3(1.0, 0.58, 0.28) * uBurn * 0.30 / (0.35 + h * h + r * r * 0.9) * (0.6 + 0.8 * n);
  col = mix(vec3(0.150, 0.163, 0.182), col, exp(-cam * 0.038));
  gl_FragColor = vec4(col, uShow);
}`;function y({puffs:e}){let t=z.useRef(null),n=z.useMemo(()=>({uT:{value:-1},uAlt:{value:0},uNozzle:{value:I},uGround:{value:F},uTime:{value:0},uBurn:{value:0},uLeft:{value:0},uShow:{value:0},uFire:{value:new v},uLit:{value:1},uNoise:{value:Y}}),[]),r=z.useMemo(()=>{let e=(e,t,r={},i={})=>new w({vertexShader:e,fragmentShader:t,uniforms:{...n,...i},transparent:!0,depthWrite:!1,...r});return{smoke:e(et,tt),flame:e(d,nt,{blending:2,side:2},{uSize:{value:{x:.36,y:1.05}},uDrop:{value:0}}),glow:e(d,rt,{blending:2,side:2},{uSize:{value:{x:2.6,y:2.6}},uDrop:{value:.85}}),ground:e(it,at)}},[n]),a=z.useMemo(()=>{let t=new i,n=new x(2,2);t.setIndex(n.index),t.setAttribute(`position`,n.getAttribute(`position`));let r=ie,a=new Float32Array(e*4).map(()=>r());return t.setAttribute(`seed`,new o(a,4)),t.setAttribute(`kind`,new o(new Float32Array(e).map((e,t)=>t%5<2?0:1),1)),t.instanceCount=e,t},[e]),A=z.useMemo(()=>new x(1,1),[]),$=z.useMemo(()=>new b(260,72).rotateX(-Math.PI/2),[]),J=z.useMemo(()=>L(),[]),M=z.useRef(0);return E(({clock:e})=>{let r=H.time,i=W(r),a=s(Math.max(0,i)),o=q(u.launch-.62,u.launch-.15,r),F=q(-.2,.03,i)*(1-q(S-.02,S+.35,i));n.uT.value=i,n.uAlt.value=a,n.uFire.value.set(0,I+a-.35,0),n.uTime.value=H.reduced?3:e.elapsedTime,n.uBurn.value=F,n.uLeft.value=Math.max(0,i-S)*24,n.uShow.value=o*(1-q(60,160,a));let A=j.act===`rocket`,$=A&&M.current<4;$&&M.current++,t.current&&(t.current.visible=A&&(o>0||$)),J.visible=a<60||$,J.traverse(e=>{let t=e.material;t&&(t.opacity=o,t.visible=o>.004||$)}),_.light&&A&&(_.light.distance=7,_.light.position.copy(ot).setY(I+a-.4),_.light.intensity=5*F*(1+.08*Math.sin(e.elapsedTime*37)))}),K.jsx(K.Fragment,{children:K.jsxs(`group`,{ref:t,children:[K.jsx(`mesh`,{geometry:$,material:r.ground,position:[0,F,0],renderOrder:-50}),K.jsx(`primitive`,{object:J}),K.jsx(`mesh`,{geometry:A,material:r.glow,frustumCulled:!1,renderOrder:4}),K.jsx(`mesh`,{geometry:A,material:r.flame,frustumCulled:!1,renderOrder:5}),K.jsx(`mesh`,{geometry:a,material:r.smoke,frustumCulled:!1,renderOrder:6})]})})}var ot=new v(0,0,.02),X=[`nose`,`payload`,`parachute`,`upper_tube`,`separation`,`avionics_bay`,`lower_tube`,`motor`],st={nose:ne,payload:r,parachute:n,upper_tube:t,separation:re,avionics_bay:async()=>{let e=new D;for(let t of[a,T,O,te,k])e.add(await t()),await Q();return e},lower_tube:oe,motor:e},ct=z.lazy(()=>f(()=>import(`./Glb-Bk3bYsSR.js`),__vite__mapDeps([0,1,2,3]))),Z={},h=[];async function lt(){for(let e of X)G[e]||(Z[e]??=await st[e]()),await Q();!G.fins&&!h.length&&(h=[0,1,2,3].map(R))}function l({id:e,children:t}){let n=G[e];if(n)return K.jsx(z.Suspense,{fallback:null,children:K.jsx(ct,{url:n})});let r=Z[e];return r?K.jsx(`primitive`,{object:r}):K.jsx(K.Fragment,{children:t})}function ut({puffs:e,mirror:t}){let n=P(e=>e.gl),r=P(e=>e.scene),i=P(e=>e.camera),a=P(e=>e.invalidate),o=z.useRef(!1),F=z.useRef(null),I=z.useRef({}),L=z.useMemo(()=>{let[e,t]=[new D,new D];for(let t of[`nose`,`upper_tube`,`lower_tube`,`motor`])Z[t]&&e.add(M(Z[t]));return e.add(...h.map(M)),t.scale.y=-1,t.add(e),{g:e,under:t}},[]);E(({size:e})=>{let n=N(`rocket`)&&o.current;F.current&&(F.current.visible=n);let r=ce();if(L.under.visible=n&&r&&t,!n)return;let i=r?0:H.time,a=F.current;if(a){let t=s(Math.max(0,W(i)));if(a.rotation.set(0,B(se,i)-.7*(1-Math.exp(-Math.max(0,t-3)/400)),0),a.position.set(0,t,0),j.act===`finale`&&(a.position.set(...g),a.rotation.y=.5),j.act===`opening`){let{at:t,turn:n}=ee(e.width/e.height<c).rocket;a.position.copy(t),a.quaternion.copy(n)}L.g.position.copy(a.position),L.g.quaternion.copy(a.quaternion)}for(let e of X){let t=I.current[e];t&&(t.position.y=m[e]*U(e,i))}let $=U(`fins`,i)*m.fins;h.forEach((e,t)=>{let n=Math.PI/4+t*Math.PI/2;e.position.set(Math.cos(n)*$,0,Math.sin(n)*$)});for(let e of[`altimeter`,`imu`,`gps`,`lora`,`base`])A[e].value.z=le(e,i);let J=U(`nose`,i)>.001||U(`motor`,i)>.001;for(let e of[`payload`,`parachute`,`separation`,`avionics_bay`]){let t=I.current[e];t&&(t.visible=J||!O.current)}O.current=!0});let O=z.useRef(!1);return z.useEffect(()=>{let e=()=>{o.current=!0,ue(`rocket`),a(),J().then(()=>a())};ae(`rocket`,L.g).then(()=>$(n,r,i)).then(e,e)},[n,r,i,a,L]),K.jsxs(K.Fragment,{children:[K.jsxs(`group`,{ref:F,children:[X.map(e=>K.jsx(`group`,{ref:t=>{I.current[e]=t},children:K.jsx(l,{id:e})},e)),K.jsx(l,{id:`fins`,children:h.map((e,t)=>K.jsx(`primitive`,{object:e},t))})]}),K.jsx(`primitive`,{object:L.under}),K.jsx(y,{puffs:e})]})}export{ut as default,lt as prepare};