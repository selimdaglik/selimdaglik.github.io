const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Glb-DL_NcndG.js","assets/Scene-DEkosJpU.js","assets/index-EZ9BOSff.js","assets/index-CuyeO1DA.css"])))=>i.map(i=>d[i]);
import{$,A,B as e,D,Dt as i,E as a,En as o,F,G as t,H as n,I,J,L,M,O,Ot as ee,P as te,R as ne,T as re,Tt as h,U as r,V,W,X,Y,et as x,hn as S,k as ie,lt as C,on as w,rt as u,st as E,u as ae,vt as oe,z as se}from"./Scene-DEkosJpU.js";import{$ as ce,At as le,B as ue,Ft as g,G,I as k,J as c,K,L as p,Mt as N,O as P,Q,T,bt as f,j,kt as z,nt as B,q,rt as H,t as U,w as de}from"./index-EZ9BOSff.js";var v=g(N(),1),m={},R=de(),_=(e,t,n)=>{let r=G((n-e)/(t-e));return r*r*(3-2*r)},et=`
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
}`;function b({puffs:e}){let t=v.useRef(null),n=v.useMemo(()=>({uT:{value:-1},uAlt:{value:0},uNozzle:{value:I},uGround:{value:F},uTime:{value:0},uBurn:{value:0},uLeft:{value:0},uShow:{value:0},uFire:{value:new o},uLit:{value:1},uNoise:{value:Y}}),[]),r=v.useMemo(()=>{let e=(e,t,r={},i={})=>new S({vertexShader:e,fragmentShader:t,uniforms:{...n,...i},transparent:!0,depthWrite:!1,...r});return{smoke:e(et,tt),flame:e(d,nt,{blending:2,side:2},{uSize:{value:{x:.36,y:1.05}},uDrop:{value:0}}),glow:e(d,rt,{blending:2,side:2},{uSize:{value:{x:2.6,y:2.6}},uDrop:{value:.85}}),ground:e(it,at)}},[n]),a=v.useMemo(()=>{let t=new ee,n=new w(2,2);t.setIndex(n.index),t.setAttribute(`position`,n.getAttribute(`position`));let r=X,a=new Float32Array(e*4).map(()=>r());return t.setAttribute(`seed`,new i(a,4)),t.setAttribute(`kind`,new i(new Float32Array(e).map((e,t)=>t%5<2?0:1),1)),t.instanceCount=e,t},[e]),A=v.useMemo(()=>new w(1,1),[]),$=v.useMemo(()=>new oe(260,72).rotateX(-Math.PI/2),[]),J=v.useMemo(()=>L(),[]),M=v.useRef(0);return E(({clock:e})=>{let r=K.time,i=c(r),a=P(Math.max(0,i)),o=_(z.launch-.62,z.launch-.15,r),F=_(-.2,.03,i)*(1-_(T-.02,T+.35,i));n.uT.value=i,n.uAlt.value=a,n.uFire.value.set(0,I+a-.35,0),n.uTime.value=K.reduced?3:e.elapsedTime,n.uBurn.value=F,n.uLeft.value=Math.max(0,i-T)*24,n.uShow.value=o*(1-_(60,160,a));let A=j.act===`rocket`,$=A&&M.current<4;$&&M.current++,t.current&&(t.current.visible=A&&(o>0||$)),J.visible=a<60||$,J.traverse(e=>{let t=e.material;t&&(t.opacity=o,t.visible=o>.004||$)}),u.light&&A&&(u.light.distance=7,u.light.position.copy(ot).setY(I+a-.4),u.light.intensity=5*F*(1+.08*Math.sin(e.elapsedTime*37)))}),R.jsx(R.Fragment,{children:R.jsxs(`group`,{ref:t,children:[R.jsx(`mesh`,{geometry:$,material:r.ground,position:[0,F,0],renderOrder:-50}),R.jsx(`primitive`,{object:J}),R.jsx(`mesh`,{geometry:A,material:r.glow,frustumCulled:!1,renderOrder:4}),R.jsx(`mesh`,{geometry:A,material:r.flame,frustumCulled:!1,renderOrder:5}),R.jsx(`mesh`,{geometry:a,material:r.smoke,frustumCulled:!1,renderOrder:6})]})})}var ot=new o(0,0,.02),y=[`nose`,`payload`,`parachute`,`upper_tube`,`separation`,`avionics_bay`,`lower_tube`,`motor`],st={nose:V,payload:r,parachute:n,upper_tube:t,separation:W,avionics_bay:async()=>{let e=new h;for(let t of[a,re,O,D,ie])e.add(await t()),await $();return e},lower_tube:se,motor:e},ct=v.lazy(()=>U(()=>import(`./Glb-DL_NcndG.js`),__vite__mapDeps([0,1,2,3]))),Z={},s=[];async function lt(){for(let e of y)m[e]||(Z[e]??=await st[e]()),await $();!m.fins&&!s.length&&(s=[0,1,2,3].map(ne))}function l({id:e,children:t}){let n=m[e];if(n)return R.jsx(v.Suspense,{fallback:null,children:R.jsx(ct,{url:n})});let r=Z[e];return r?R.jsx(`primitive`,{object:r}):R.jsx(R.Fragment,{children:t})}function ut({puffs:e,mirror:t}){let n=C(e=>e.gl),r=C(e=>e.scene),i=C(e=>e.camera),a=C(e=>e.invalidate),o=v.useRef(!1),F=v.useRef(null),$=v.useRef({}),I=v.useMemo(()=>{let[e,t]=[new h,new h];for(let t of[`nose`,`upper_tube`,`lower_tube`,`motor`])Z[t]&&e.add(M(Z[t]));return e.add(...s.map(M)),t.scale.y=-1,t.add(e),{g:e,under:t}},[]);E(({size:e})=>{let n=p(`rocket`)&&o.current;F.current&&(F.current.visible=n);let r=ue();if(I.under.visible=n&&r&&t,!n)return;let i=r?0:K.time,a=F.current;if(a){let t=P(Math.max(0,c(i)));if(a.rotation.set(0,ce(le,i)-.7*(1-Math.exp(-Math.max(0,t-3)/400)),0),a.position.set(0,t,0),j.act===`finale`&&(a.position.set(...f),a.rotation.y=.5),j.act===`opening`){let{at:t,turn:n}=te(e.width/e.height<B).rocket;a.position.copy(t),a.quaternion.copy(n)}I.g.position.copy(a.position),I.g.quaternion.copy(a.quaternion)}for(let e of y){let t=$.current[e];t&&(t.position.y=H[e]*q(e,i))}let J=q(`fins`,i)*H.fins;s.forEach((e,t)=>{let n=Math.PI/4+t*Math.PI/2;e.position.set(Math.cos(n)*J,0,Math.sin(n)*J)});for(let e of[`altimeter`,`imu`,`gps`,`lora`,`base`])A[e].value.z=Q(e,i);let M=q(`nose`,i)>.001||q(`motor`,i)>.001;for(let e of[`payload`,`parachute`,`separation`,`avionics_bay`]){let t=$.current[e];t&&(t.visible=M||!L.current)}L.current=!0});let L=v.useRef(!1);return v.useEffect(()=>{let e=()=>{o.current=!0,k(`rocket`),a(),J().then(()=>a())};ae(`rocket`,I.g).then(()=>x(n,r,i)).then(e,e)},[n,r,i,a,I]),R.jsxs(R.Fragment,{children:[R.jsxs(`group`,{ref:F,children:[y.map(e=>R.jsx(`group`,{ref:t=>{$.current[e]=t},children:R.jsx(l,{id:e})},e)),R.jsx(l,{id:`fins`,children:s.map((e,t)=>R.jsx(`primitive`,{object:e},t))})]}),R.jsx(`primitive`,{object:I.under}),R.jsx(b,{puffs:e})]})}export{ut as default,lt as prepare};