import{$,C,Dn as rt,En as M,Jt as i,K as a,M as o,Q as s,S as c,Tn as l,Tt as u,Xt as d,Yt as x,Z,_,_t as D,at as S,b,cn as v,d as k,dn as e,et as ee,f,g,h,hn as te,ht as ne,j,l as T,lt as E,m as t,mt as re,nt,p as ae,pt as oe,q as se,st,tt as O,u as le,v as ue,w as de,wn as et,x as tt,y}from"./Scene-DEkosJpU.js";import{B as ie,Et as A,Ft as n,G as it,I as at,K,L as ot,Mt as r,P as ce,R,_t as ct,gt as lt,j as P,pt as ut,w as dt,xt as F}from"./index-EZ9BOSff.js";import{t as I}from"./marks-DNs8ZX2V.js";var L=n(r(),1),N=Math.PI/2,z=(e,t,n)=>new M(e,t,n),B={x:1,z:.222,r:.2},V={x:-.62,r:.245},H=z(1.285,.52,0),en={uRay:{value:new rt(9,0,0,0)}},U=(e,t,n,r,i=36,o=8)=>e.add(new et(new D(n,!1,`centripetal`),i,r,o),a(t)),W=(e,t,n,r,i)=>U(e,t,[n,n.clone().lerp(r,.5),r],i,4,12);function tn(e,t,n,r=.0042){for(let i=0;i<n;i++){let[o,s]=t((i+.5)/n);e.cyl(r,.0024,a(`blackPlastic`),T(o,b(o,s)+.0065,s),{seg:12,lines:!1,hull:!1})}}async function nn(){let e=new i(s(tt(),!0),function(){let e=se(new d({color:`#c9cbcc`,roughness:.46,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.35,transparent:!0})),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uRay=en.uRay,n.vertexShader=n.vertexShader.replace(`varying vec3 vPlace;`,`varying vec3 vPlace; varying vec3 vLoc; varying float vInner; attribute float inner;`).replace(`vAxis = position.y;`,`vAxis = position.y; vLoc = position; vInner = inner;`),n.fragmentShader=n.fragmentShader.replace(`varying vec3 vPlace;`,`varying vec3 vPlace; varying vec3 vLoc; varying float vInner; uniform vec4 uRay; float keep = 1.0;
      // The inner faces come first in the geometry, so the outer glass is always painted over them.
      #define INSIDE (vInner > 0.5)
      float hatchHalf(float t) { t = clamp(t, 0.0, 1.0); return 0.232 * pow(max(0.0, sin(3.14159265 * pow(t, 0.56))), 0.78) * (1.0 - 0.18 * t); }`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      {
        vec2 c = vec2((vLoc.x - ${k.x.toFixed(3)}) / ${k.rx.toFixed(3)}, 0.0);
        c.y = vLoc.z / (${k.rz.toFixed(3)} * (1.0 - 0.1 * clamp(c.x, -1.0, 1.0)));
        float cut = 1.0;
        #define HOLE(v) { float q_ = (v); cut = min(cut, smoothstep(1.0, 1.0 + fwidth(q_) * 1.5, q_)); }
        if (vLoc.y > 0.36) HOLE(dot(c, c))
        float t = (${f.front.toFixed(3)} - vLoc.x) / ${(f.front-f.back).toFixed(3)};
        if (vLoc.y > 0.3 && t > 0.0 && t < 1.0 && abs(vLoc.z) < hatchHalf(t)) discard;
        vec2 w = vec2(vLoc.x - 1.03, vLoc.y - 0.372) * mat2(0.94, 0.34, -0.34, 0.94) / vec2(0.115, 0.058);
        HOLE(dot(w, w))
        keep = cut;
        if (keep < 0.01) discard;
      }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        // Dark side window.
        vec2 w = vec2(vLoc.x - 0.2, vLoc.y - 0.415) * mat2(0.995, 0.1, -0.1, 0.995) / vec2(0.185, 0.082);
        float d = dot(w, w) + 0.35 * w.x * w.y * w.y;
        float e = fwidth(d) * 1.2;
        diffuseColor.rgb = mix(vec3(0.006, 0.007, 0.008), diffuseColor.rgb, smoothstep(1.0 - e, 1.0 + e, d));
        // Panel gap between the upper and the lower half.
        // The inside of the shell is bare carbon.
        if (INSIDE) diffuseColor.rgb = vec3(0.020, 0.021, 0.022);
        float gap = abs(vLoc.y - 0.292) + step(1.425, vLoc.x);
        diffuseColor.rgb *= 1.0 - 0.72 * (1.0 - smoothstep(0.0009, 0.0009 + fwidth(vLoc.y) * 1.3, gap));
      }`).replace(`#include <dithering_fragment>`,`
      {
        // Inside, only a trace of light arrives.
        if (INSIDE) gl_FragColor.rgb *= 0.16;
        float soft = 0.02;
        float glass = smoothstep(uRay.x - soft, uRay.x + soft, vLoc.x) * uRay.y;
        vec3 nn = normalize(vNormal);
        float face = abs(dot(nn, normalize(vViewPosition)));
        float edge = pow(1.0 - face, 2.6);
        float rib = 1.0 - smoothstep(0.0, fwidth(vLoc.x) * 1.3, abs(fract(vLoc.x / 0.2 + 0.5) - 0.5) * 0.2);
        float seam = 1.0 - smoothstep(0.0, fwidth(vLoc.y) * 1.3, abs(vLoc.y - 0.292));
        vec3 clear_ = vec3(0.72, 0.76, 0.80) * (0.18 + 0.9 * edge) + gl_FragColor.rgb * 0.10;
        float a = 0.05 + 0.75 * edge + 0.2 * rib + 0.26 * seam;
        if (INSIDE) a *= 0.35;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, clear_, glass);
        gl_FragColor.a = mix(gl_FragColor.a, a, glass);
        // The passing edge glows for a moment.
        float line = (1.0 - smoothstep(0.0, 0.012, abs(vLoc.x - uRay.x))) * uRay.z;
        gl_FragColor = mix(gl_FragColor, vec4(1.0, 0.98, 0.95, 1.0), line);
        gl_FragColor.a *= keep;
      }
      #include <dithering_fragment>`)},e.customProgramCacheKey=()=>`shell`,e}());e.name=`car_skin`,e.geometry.computeBoundingSphere(),e.castShadow=!0,e.renderOrder=3,await $();let t=new Z,n=a(`white`);t.add(y((e,t)=>ae(e,t),.985,1.085,.004),n),t.add(y((e,t)=>g(e,t),-.004,.03,.0035,220),n),tn(t,e=>ae(e,1.045),22),tn(t,e=>g(e,.018),26);let r=(e,r,i)=>{t.add(O([[0,r+i*.34],[i*.4,r+i*.31],[i*.75,r+i*.2],[i*.95,r+i*.08],[i,r],[i*.97,r-i*.06],[0,r-i*.08]],56),n,T(e,0,0),!0),t.cyl(i*.94,.007,a(`greyBox`),T(e,r-i*.11,0),{seg:40,lines:!1,hull:!1})},o=b(.15,0);for(let e of[-1,1])t.box(.13,.05,.004,n,.15,o+.012,e*.1,{r:.0015}),t.box(.13,.004,.034,n,.15,b(.15,.112)+.004,e*.116,{r:.0015});t.box(.13,.004,.204,n,.15,o+.037,0,{r:.0015}),t.cyl(.026,.02,a(`anodised`),T(.15,o+.048,0),{seg:28,lines:!1,hull:!1}),r(.15,o+.07,.098);let c=b(1.165,0);t.cyl(.012,.05,a(`anodised`),T(1.165,c+.022,0),{seg:20,lines:!1,hull:!1}),r(1.165,c+.055,.066),U(t,`cord`,[z(1.155,c+.045,.012),z(1.11,b(1.11,0)+.02,.018),z(1.075,b(1.075,0)+.004,.014),z(1,.44,.03),z(.9,.36,.05)],.0036);let l=H,x=b(l.x,0);t.box(.07,.006,.09,a(`aluminium`),l.x,x+.012,0,{r:.0015});for(let e of[-1,1])t.box(.05,l.y-x-.05,.005,a(`aluminium`),l.x,(l.y-.05+x)/2+.008,e*.036,{r:.001});t.box(.062,.005,.082,a(`aluminium`),l.x,l.y-.046,0,{r:.001});let _=T(l.x,l.y,0);t.cyl(.043,.022,a(`steel`),_.clone().multiply(T(0,-.031,0)),{seg:48,bevel:.002});for(let e=0;e<24;e++)t.box(.006,.018,.0024,a(`steel`),.0445,-.031,0,{at:_.clone().multiply(T(0,0,0,0,e/24*Math.PI*2)),lines:!1});t.cyl(.0415,.036,a(`lens`),_,{seg:56,bevel:.001}),t.cyl(.043,.02,a(`steel`),_.clone().multiply(T(0,.028,0)),{seg:48,bevel:.004});let D=T(.86,b(.86,-.28)+.05,-.285,.5,.35,.28);t.box(.115,.082,.016,a(`blackPlastic`),0,0,0,{at:D,r:.004}),t.box(.1,.066,.001,a(`lens`),0,.002,-.0085,{at:D,lines:!1}),W(t,`anodised`,z(.86,b(.86,-.28)+.03,-.285),z(.84,b(.84,-.27)-.005,-.275),.005),await $();let S=t.build(`car_trim`,{shadow:!0,drawing:!1});await $();let v=new Z;v.add(ue(.0055),a(`lidCarbon`),void 0,!1),v.add(y((e,t)=>g(e,t),-.022,-.001,.0075,200),a(`blackPlastic`));let ee=v.build(`car_lid`,{shadow:!0,drawing:!1});return{shell:new u().add(e),trim:S,lid:ee,skin:e}}function rn(e,t,n,r,i){let o=[];for(let e=0;e<=12;e++){let r=N-e/12*Math.PI;o.push([t-n/2+n/2*Math.cos(r),n/2*Math.sin(r)])}e.add(O([[t-n*.95,n*.34],...o,[t-n*.95,-n*.34]],88),a(`rubber`),r,!0),e.add(O([[t-n*1.45,n*.3],[t-n*.86,n*.36],[t-n*.86,-n*.36],[t-n*1.45,-n*.3],[t-n*1.45,n*.3]],88),a(`anodised`),r),e.cyl(.02,n*1.5,a(`aluminium`),r,{seg:32});for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s=o+(a%4<2?.22:-.22),c=a%2?1:-1;U(e,`steel`,[z(.018*Math.cos(s),c*n*.6,.018*Math.sin(s)).applyMatrix4(r),z((t-n*1.4)*Math.cos(o),0,(t-n*1.4)*Math.sin(o)).applyMatrix4(r)],9e-4,1,4)}}var an=()=>{let e=new Z;return rn(e,B.r,.045,T(0,0,0,N),24),e.build(`car_front_wheel`,{shadow:!0,drawing:!1})},on=()=>{let e=new Z;rn(e,V.r,.045,T(0,0,0,N),28),e.cyl(.075,.004,a(`aluminium`),T(0,0,.044,N),{seg:60,fine:!0});for(let t=0;t<44;t++)e.box(.005,.004,.0036,a(`aluminium`),.0765,0,0,{at:T(0,0,.044,N).multiply(T(0,0,0,0,t/44*Math.PI*2)),lines:!1});return e.build(`car_rear_wheel`,{shadow:!0,drawing:!1})};async function sn(){let e=new Z;e.add(c(),a(`tub`));let t=(t,n)=>{let r=C(t),i=[];for(let e=0;e<=24;e++){let t=Math.PI+e/24*Math.PI,n=Math.cos(t),a=Math.sin(t);i.push(new l(.95*h(r)*Math.sign(n)*Math.abs(n)**.85,.3-.17*Math.abs(a)**.85))}i.push(new l(.93*h(r),.32),new l(.6*h(r),n),new l(-.6*h(r),n),new l(-.93*h(r),.32)),e.plate(i,.006,a(`tub`),T(t,0,0,0,N))};t(1.16,.4),t(.17,.46),U(e,`tub`,[z(.84,.16,-.12),z(.4,.17,-.12),z(.24,.42,-.11)],.012),U(e,`tub`,[z(.84,.16,.12),z(.4,.17,.12),z(.24,.42,.11)],.012),e.box(.42,.012,.25,a(`cord`),.62,.172,0,{r:.004,fine:!0}),e.box(.012,.3,.24,a(`cord`),.3,.3,0,{r:.004,at:T(0,0,0),fine:!0}),e.box(.05,.03,.2,a(`aluminium`),.93,.26,0,{r:.004}),e.cyl(.026,.1,a(`blackPlastic`),T(.875,.265,.03,0,0,N),{seg:32}),e.box(.012,.09,.06,a(`aluminium`),.955,.3,0,{r:.002,fine:!0});for(let t of[-1,1])W(e,`steel`,z(.93,.26,t*.1),z(B.x-.07,.25,t*(B.z-.055)),.005),W(e,`anodised`,z(1.02,.17,t*.07),z(B.x,.2,t*(B.z-.05)),.009),W(e,`anodised`,z(1.02,.31,t*.08),z(B.x,.285,t*(B.z-.05)),.009),e.box(.036,.13,.016,a(`aluminium`),B.x,B.r+.005,t*(B.z-.045),{r:.003});e.box(.2,.1,.15,a(`blackPlastic`),0,.2,.1,{r:.006}),e.box(.12,.09,.1,a(`cellRed`),-.02,.2,-.13,{r:.004}),U(e,`ledRed`,[z(0,.255,.1),z(-.12,.3,.13),z(-.34,.26,.13),z(-.5,.27,.09)],.005),U(e,`cord`,[z(.02,.255,.08),z(-.12,.28,.11),z(-.34,.24,.115),z(-.5,.25,.085)],.005),U(e,`wireYellow`,[z(-.14,.4,.07),z(-.05,.43,.13),z(.08,.4,.17),z(.3,.33,.24),z(.7,.32,.28),z(1.05,.36,.12),z(1.24,.42,.02)],.003,60),U(e,`battery`,[z(-.16,.39,.06),z(-.22,.36,.13),z(-.05,.33,.17),z(.16,.46,.1),z(.15,.6,.03)],.003,40),U(e,`wireWhite`,[z(-.22,.39,.05),z(-.32,.41,.1),z(-.36,.3,.12),z(-.46,.24,.1)],.0036,40),U(e,`cord`,[z(-.12,.4,-.07),z(.02,.42,-.15),z(.4,.42,-.27),z(.8,.46,-.28)],.0032,50),await $();let n=new Z,[r,i]=[-.16,.345];n.box(.2,.004,.2,a(`aluminium`),r,i,0,{r:.001});for(let e of[-1,1])for(let t of[-1,1])W(n,`aluminium`,z(r+e*.09,.15,t*.085),z(r+e*.09,i,t*.085),.005),n.cyl(.0032,.014,a(`gold`),T(r+e*.045,i+.009,t*.05),{seg:10,lines:!1,hull:!1});n.box(.105,.0018,.115,a(`boardGreen`),r,i+.017,0,{fine:!0}),n.box(.075,.004,.08,a(`anodised`),r+.004,i+.0215,-.006,{lines:!1});for(let e=0;e<15;e++)n.box(.075,.022,.0017,a(`anodised`),r+.004,i+.034,-.0445+e*.0055,{lines:!1});n.box(.078,.01,.083,a(`blackPlastic`),r+.004,i+.05,-.006,{r:.002,lines:!0,fine:!0}),n.cyl(.032,.003,a(`chip`),T(r+.004,i+.0545,-.006),{seg:40,hull:!1}),n.cyl(.012,.004,a(`greyBox`),T(r+.004,i+.0562,-.006),{seg:24,hull:!1,lines:!1});for(let e=0;e<7;e++)n.box(.021,.0016,.009,a(`greyBox`),.021,0,0,{at:T(r+.004,i+.0563,-.006,0,e/7*Math.PI*2).multiply(T(0,0,0,.4)),lines:!1});for(let[e,t,o]of[[-.03,.016,`can`],[-.01,.014,`can`],[.008,.014,`can`],[.034,.02,`can`]])n.box(.018,.013,t,a(o),r-.052,i+.0245,e,{r:.001,lines:!1});for(let e=0;e<20;e++)n.box(.0016,.007,.0016,a(`gold`),r+.049,i+.022,-.045+e*.0045,{lines:!1});n.box(.0035,.0015,.0035,a(`greenLed`),r-.03,i+.0188,.049,{lines:!1}),n.box(.06,.026,.05,a(`blackPlastic`),r+.055,i+.016,0,{r:.003,lines:!1}),n.box(.085,.022,.034,a(`yellow`),r-.02,i+.014,.082,{r:.002,fine:!0}),await $();let o=new Z;for(let e of[-1,1]){let t=[new l(.2,-.02),new l(.2,.03),new l(.03,.04),new l(-.03,.028),new l(-.03,-.028),new l(.03,-.034)];o.plate(t,.006,a(`aluminium`),T(V.x,V.r,e*.058),{holes:[{x:0,y:0,r:.011},{x:.075,y:.002,r:.012},{x:.13,y:.004,r:.012}],bevel:6e-4})}o.cyl(.009,.15,a(`steel`),T(V.x,V.r,0,N),{seg:20,lines:!1,hull:!1}),o.box(.03,.14,.2,a(`aluminium`),V.x+.21,V.r+.01,0,{r:.003,fine:!0}),o.cyl(.03,.085,a(`steel`),T(V.x+.15,V.r+.052,.105,N),{seg:44}),o.cyl(.0305,.03,a(`chip`),T(V.x+.15,V.r+.052,.136,N),{seg:44,lines:!1}),o.cyl(.02,.03,a(`aluminium`),T(V.x+.15,V.r+.052,.055,N),{seg:32,lines:!1}),o.cyl(.014,.008,a(`steel`),T(V.x+.15,V.r+.052,.044,N),{seg:14,lines:!1,hull:!1});let s=[],[u,d,x,_]=[z(V.x,V.r,.044),z(V.x+.15,V.r+.052,.044),.079,.016],S=Math.atan2(d.y-u.y,d.x-u.x);for(let e=0;e<=16;e++){let t=S+N*1.05+e/16*Math.PI*.95;s.push(z(u.x+x*Math.cos(t),u.y+x*Math.sin(t),.044))}for(let e=0;e<=6;e++){let t=S-N+e/6*Math.PI;s.push(z(d.x+_*Math.cos(t),d.y+_*Math.sin(t),.044))}return o.add(new et(new D(s,!0,`centripetal`),120,.0028,6,!0),a(`steel`)),{rest:e.build(`car_inside`,{shadow:!0,drawing:!1}),jetson:n.build(`car_computer`,{shadow:!0,drawing:!1}),drive:o.build(`car_drive`,{shadow:!0,drawing:!1})}}var cn={lidar:H.clone(),gnss:z(.15,t(C(.15))+.08,0),gnss2:z(1.165,t(C(1.165))+.06,0),jetson:z(-.16,.41,0),drive:z(-.47,.3,.1)},G={a:1.15,k:.2,b:.28},w={every:7.4,off:.5,pass:.62,x:.2,z:.24,top:.58},ln=e=>G.a*Math.sin(G.k*e)+G.b*Math.sin(G.k*2.3*e+1),un=e=>{let t=Math.floor(e/w.every);return{x:(t+.5)*w.every,side:t%2==0?1:-1}},q=e=>{let t=un(e);return ln(e)-t.side*w.pass*(.5+.5*Math.cos(2*Math.PI*(e-t.x)/w.every))},J=e=>(q(e+.02)-q(e-.02))/.04,Y=e=>e.toFixed(4),dn=`
uniform vec4 uPose;
float lane(float x) { return ${Y(G.a)} * sin(${Y(G.k)} * x) + ${Y(G.b)} * sin(${Y(G.k*2.3)} * x + 1.0); }
vec2 cell(float x) { float n = floor(x / ${Y(w.every)}); return vec2((n + 0.5) * ${Y(w.every)}, 1.0 - 2.0 * mod(n, 2.0)); }
float drive(float x) { vec2 c = cell(x); return lane(x) - c.y * ${Y(w.pass)} * (0.5 + 0.5 * cos(6.28319 * (x - c.x) / ${Y(w.every)})); }
vec2 toWorld(vec2 p) { return uPose.xy + vec2(uPose.z * p.x - uPose.w * p.y, uPose.w * p.x + uPose.z * p.y); }
vec2 toCar(vec2 w) { vec2 d = w - uPose.xy; return vec2(uPose.z * d.x + uPose.w * d.y, -uPose.w * d.x + uPose.z * d.y); }`;function er(){let e=[w.x*2+.16,w.top+.1,w.z*2+.16],t=.013,n=[];for(let r of[-1,1])for(let i of[0,1])for(let a of[-1,1])for(let o=0;o<3;o++){let s=e[o]*.3,c=[t,t,t];c[o]=s;let l=[r*e[0]/2,i*e[1]+.012,a*e[2]/2];l[o]-=(o===1?i?1:-1:o===0?r:a)*(s/2-t/2),n.push(new oe(...c).translate(...l))}let r=new i(S(n),new x({color:`#ff4a50`,transparent:!0,opacity:0,toneMapped:!1}));return r.renderOrder=6,r.frustumCulled=!1,r}var tr=w.top+.12,nr=dt(),X=(e,t,n)=>{let r=it((n-e)/(t-e));return r*r*(3-2*r)},rr=e=>{let t=f.front+(f.back-f.front)*e,n=-_(e)-.004;return new M(t,b(t,n)+.006,n)},p=rr(.3),ir=rr(.86).sub(p).normalize(),ar=2.4,Q={x:.1,z:.6,h:-.6},or;async function sr(){let e=await nn();await $();let t=await sn();await $(),or={body:e,inside:t,fw:an(),rw:on()},await $()}function cr({mirror:e,points:t}){let n=E(e=>e.gl),r=E(e=>e.scene),a=E(e=>e.camera),s=E(e=>e.invalidate),c=L.useRef(3.7),l=L.useRef(!1),d=L.useMemo(()=>{let{body:e,inside:n,fw:r,rw:a}=or,s=t=>{let i=new u,o=t(e.lid);i.add(t(e.shell),t(e.trim),o,...[n.rest,n.jetson,n.drive].map(t));let s=[],c=[-1,1].map(e=>{let n=new u,a=t(r);return n.position.set(B.x,B.r,e*B.z),n.add(a),s.push(a),i.add(n),n}),l=t(a);return l.position.set(V.x,V.r,0),i.add(l),{root:i,lid:o,front:c,roll:s,rear:l}},c=s(e=>e.clone(!0)),l=s(o);l.root.traverse(e=>{e.name===`car_skin`&&(e.renderOrder=1)});let d=new u;d.scale.y=-1,d.add(l.root);let x=function(e,t){let n={uPose:{value:new rt(0,0,1,0)},uOn:{value:0},uFind:{value:0},uPlan:{value:0},uSpin:{value:0},uPx:{value:2},uSide:{value:new M(-.4,-.1,0)}},r=e*t,a=new Float32Array(r*3);for(let n=0;n<e;n++)for(let r=0;r<t;r++){let i=-.52+.68*(1-(1-n/(e-1))**1.6);a.set([r/t*Math.PI*2+n%2*.002,i,Math.random()],(n*t+r)*3)}let o=new ne;o.setAttribute(`position`,new re(a,3));let s=new v(o,new te({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
      ${dn}
      uniform float uOn, uFind, uSpin, uPx; uniform vec3 uSide; varying float vA; varying vec3 vC;
      float h1(float n) { return fract(sin(n * 91.17) * 43758.5453); }
      float hill(float x, float s) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i + s * 57.0), h1(i + 1.0 + s * 57.0), f); }
      void main() {
        float a = position.x, e = position.y;
        vec3 o = vec3(${H.x.toFixed(3)}, ${H.y.toFixed(3)}, 0.0);
        vec3 d = vec3(cos(e) * cos(a), sin(e), cos(e) * sin(a));
        float t = 0.35, kind = 0.0, top = 0.0;
        float ground = d.y < -0.004 ? -o.y / d.y : 60.0;
        bool hit = false;
        for (int i = 0; i < 40; i++) {
          vec3 p = o + d * t;
          if (t >= ground || t > 15.0) break;
          vec2 w = toWorld(p.xz);
          float off = w.y - lane(w.x);
          float s = off > 0.0 ? 1.0 : 2.0;
          float wall = 2.35 + 0.5 * hill(w.x * 0.9, s) + 0.16 * hill(w.x * 5.0, s + 4.0);
          float dw = wall - abs(off);
          float cx = (floor(w.x / 3.2) + 0.5) * 3.2;
          float dc = length(vec2(w.x - cx, abs(w.y - lane(cx)) - 1.35)) - 0.13 * clamp(1.0 - p.y / 0.5, 0.0, 1.0);
          if (p.y > 0.46) dc = 9.0;
          if (dw < 0.03) { top = 0.35 + 1.5 * hill(w.x * 1.3, s + 9.0); if (p.y < top) { hit = true; kind = 1.0; } break; }
          vec2 b = cell(w.x);
          vec2 q = abs(w - vec2(b.x, lane(b.x) + b.y * ${Y(w.off)})) - vec2(${Y(w.x)}, ${Y(w.z)});
          float db = p.y > ${Y(w.top)} ? 9.0 : length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
          if (dc < 0.02) { hit = true; kind = 1.0; break; }
          if (db < 0.02) { hit = true; kind = 2.0; break; }
          t += max(0.03, min(min(dw, dc), db) * 0.8);
        }
        vec3 p = o + d * t;
        if (!hit) { p = o + d * ground; t = ground; kind = 0.0; if (ground > 13.0) t = 99.0; }
        // The car does not see itself.
        if (kind < 0.5 && p.x < 1.6 && p.x > -1.75 && abs(p.z) < 0.55) t = 99.0;
        float near = 1.0 - smoothstep(7.0, 13.5, t);
        float sweep = fract((a - uSpin) / 6.28318);
        float fresh = pow(sweep, 5.0);
        vA = near * step(t, uOn * 14.0) * (kind < 0.5 ? 0.42 : 0.88) * (0.62 + 0.75 * fresh);
        vec3 edge = mix(vec3(0.60, 0.66, 0.74), vec3(1.0), clamp(p.y / 1.1, 0.0, 1.0));
        // Red only once the software has found it.
        vC = kind > 1.5 ? mix(edge, vec3(1.0, 0.26, 0.28), uFind) : (kind > 0.5 ? edge : vec3(0.70, 0.76, 0.84));
        p.xz += (position.z - 0.5) * 0.012;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        // Fewer dots behind the text.
        vec4 at = projectionMatrix * mv;
        float side = (uSide.z < 0.5 ? at.x : at.y) / at.w;
        vA *= 0.1 + 0.9 * smoothstep(uSide.x, uSide.y, side);
        gl_Position = vA < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
        gl_PointSize = uPx * clamp(9.0 / -mv.z, 0.55, 1.7) * (kind > 0.5 ? 1.12 : 1.0);
      }`,fragmentShader:`varying float vA; varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5); float a = vA * (1.0 - smoothstep(0.36, 0.5, r)); if (a < 0.02) discard; gl_FragColor = vec4(vC, a); }`}));s.frustumCulled=!1,s.renderOrder=5;let c=[],l=[];for(let e=0;e<=120;e++)if(c.push(e/120,-1,0,e/120,1,0),e){let t=e*2;l.push(t-2,t,t-1,t-1,t,t+1)}let u=new ne;u.setAttribute(`position`,new re(new Float32Array(c),3)),u.setIndex(l);let d=new i(u,new te({transparent:!0,depthWrite:!1,side:2,uniforms:n,vertexShader:`
      ${dn}
      uniform float uPlan; varying vec2 vP;
      void main() {
        float s = 1.75 + position.x * 8.5 * uPlan;
        float x = uPose.x + s * uPose.z;
        float dx = 0.05;
        vec2 t = normalize(vec2(dx, drive(x + dx) - drive(x)));
        vec2 w = vec2(x, drive(x)) + vec2(-t.y, t.x) * position.y * 0.055;
        vec2 p = toCar(w);
        vP = vec2(position.x, position.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(p.x, 0.006, p.y, 1.0);
      }`,fragmentShader:`uniform float uPlan; varying vec2 vP; void main() { float e = fwidth(vP.y); float a = (1.0 - smoothstep(1.0 - 2.0 * e, 1.0, abs(vP.y))) * smoothstep(0.0, 0.04, vP.x) * (1.0 - smoothstep(0.55, 1.0, vP.x)) * uPlan; gl_FragColor = vec4(0.93, 0.94, 0.95, a * 0.95); }`}));return d.frustumCulled=!1,d.renderOrder=4,{cloud:s,plan:d,uniforms:n}}(...t),Z=[er(),er()],_=new u;return _.add(c.root,d,x.cloud,x.plan,...Z),{real:c,image:l,under:d,view:x,world:_,frames:Z}},[t]);return L.useEffect(()=>{let e=()=>{l.current=!0,at(`car`),s()};le(`car`,d.image.root).then(()=>ee(n,r,a)).then(e,e);let t=()=>P.act===`car`&&!K.reduced&&P.t.car>F.on[0];return ce.add(t),()=>void ce.delete(t)},[n,r,a,s,d]),L.useEffect(()=>{let e=e=>{let t=P.act===`car`&&l.current?P.t.car-lt.xray:-9;ut.forEach(([n,r],i)=>{let a=ut[i+1]?.[1]??2.02,o=X(r-.1,r+.03,t)*(1-X(a-.12,a-.02,t));I(`car-${n}`,cn[n],e,o),n===`gnss`&&I(`car-gnss2`,cn.gnss2,e,o)}),d.frames.forEach((n,r)=>I(`car-ob${r}`,lr.copy(n.position).setY(tr),e,t>0?n.material.opacity:0,0,0,`${m[r].far.toFixed(1)} m`))};return de.add(e),()=>{de.delete(e)}},[d]),st(({clock:t,size:r},i)=>{let a=ot(`car`)&&l.current;if(d.world.visible=a,!a)return;let o=P.act===`finale`,s=ie()?.4:P.t.car,u=R(A.in,s)*(1-R(A.out,s));en.uRay.value.set(1.6-3.3*u,+(u>0),u>0&&u<1?Math.min(1,Math.sin(Math.PI*u)*3):0,0);let x=X(A.in[1]-.35,A.in[1]+.35,s)*(1-X(A.out[0]-.35,A.out[0]+.25,s)),Z=ie()?0:R(F.on,s);Z>0&&!K.reduced&&(c.current+=Math.min(i,.05)*ar*Z);let _=ct===`car`?0:(1-X(-.9,.3,s))*-2.6,D=c.current+Math.max(0,s-F.drive[0])*2.2,S=Math.atan(J(D))*Z,b=(Math.atan(J(D+1.6))-Math.atan(J(D)))*1.05*Z,v=R(F.find,s)*Z;for(let e of[d.real,d.image]){e.root.position.set(o?Q.x:_,0,o?Q.z:0),e.root.rotation.y=o?Q.h:0,e.lid.quaternion.copy(ur.setFromAxisAngle(ir,x*2.45)),e.lid.position.copy(p).sub(dr.copy(p).applyQuaternion(ur)),e.front.forEach(e=>{e.rotation.y=-b});let t=-(_+D*Z);e.roll.forEach(e=>{e.rotation.z=t/B.r%(Math.PI*2)}),e.rear.rotation.z=t/V.r%(Math.PI*2)}d.under.visible=e,nt.car=[o?9:_,x,u,b].map(e=>e.toFixed(2)).join(),j.uCar.value.set(o?Q.x:_,o?Q.z:0,o?Q.h:0,1),o||(j.uGrid.value=.75*Z,j.uGridPose.value.set(D,q(D)*Z,Math.cos(S),Math.sin(S)));let k=d.view.uniforms;k.uPose.value.set(D,q(D),Math.cos(S),Math.sin(S)),k.uOn.value=Z,k.uFind.value=v,k.uPlan.value=R(F.plan,s)*Z,function(e,t){let n=Math.atan(J(e)),r=Math.ceil((e+.9)/w.every-.5);for(let i=0;i<2;i++){let a=r+i,o=un((a+.5)*w.every),s=o.x-e,c=ln(o.x)+o.side*w.off-q(e),l=t[Math.abs(a)%2];l.x=Math.cos(n)*s+Math.sin(n)*c,l.z=-Math.sin(n)*s+Math.cos(n)*c,l.n=a}}(D,m),d.frames.forEach((e,t)=>{let n=m[t];n.far=Math.max(0,Math.hypot(n.x-H.x,n.z)-.2),e.position.set(n.x,0,n.z),e.rotation.y=S,e.material.opacity=v*(1-X(7.6,9.6,n.x))*X(.9,1.9,n.x),e.visible=e.material.opacity>.01}),k.uSpin.value=K.reduced?2.4:t.elapsedTime*5,r.width/r.height<.85?k.uSide.value.set(-.02,.2,1):k.uSide.value.set(-.42,-.08,0),k.uPx.value=2.3*n.getPixelRatio()*Math.min(1.15,Math.max(.85,r.height/900)),d.view.cloud.visible=d.view.plan.visible=Z>.002},-2),nr.jsx(`primitive`,{object:d.world})}var m=[{x:0,z:0,n:0,far:0},{x:0,z:0,n:0,far:0}],lr=new M,ur=new e,dr=new M;export{cr as default,sr as prepare};