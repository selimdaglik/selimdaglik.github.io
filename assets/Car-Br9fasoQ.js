import{$ as te,C,Cn as ie,En as ut,Jt as i,K as a,M as o,Q as s,S as c,Tn as l,Yt as u,Z,_,b as p,ct as m,d,et as A,f,ft as v,g,gt as b,h,it,j,l as T,m as e,mn as ne,mt as re,ot,p as ae,pt as oe,q as se,qt as w,sn,tt,u as ue,un as t,v as de,w as et,wn as E,wt as D,x as le,y}from"./Scene-QIKf2C7D.js";import{A as nt,H,I as rt,M as ee,N as at,O,Ot as n,P,St as M,V as st,_t as N,ft as ct,jt as r,lt,pt as dt,x as en}from"./index-DAyIi_NF.js";import{t as S}from"./marks-B8Y3vFrf.js";var F=r(n(),1),I=Math.PI/2,L=(e,t,n)=>new l(e,t,n),R={x:1,z:.222,r:.2},z={x:-.62,r:.245},B=L(1.285,.52,0),tn={uRay:{value:new ut(9,0,0,0)}},V=(e,t,n,r,i=36,o=8)=>e.add(new ie(new b(n,!1,`centripetal`),i,r,o),a(t)),k=(e,t,n,r,i)=>V(e,t,[n,n.clone().lerp(r,.5),r],i,4,12);function nn(e,t,n,r=.0042){for(let i=0;i<n;i++){let[o,s]=t((i+.5)/n);e.cyl(r,.0024,a(`blackPlastic`),T(o,p(o,s)+.0065,s),{seg:12,lines:!1,hull:!1})}}async function rn(){let e=new w(le(),function(){let e=se(new u({color:`#c9cbcc`,roughness:.46,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.35,transparent:!0,side:2})),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uRay=tn.uRay,n.vertexShader=n.vertexShader.replace(`varying vec3 vPlace;`,`varying vec3 vPlace; varying vec3 vLoc;`).replace(`vAxis = position.y;`,`vAxis = position.y; vLoc = position;`),n.fragmentShader=n.fragmentShader.replace(`varying vec3 vPlace;`,`varying vec3 vPlace; varying vec3 vLoc; uniform vec4 uRay; float keep = 1.0;
      // Glass is drawn in two passes, and in the pass for the inner faces they count as front faces.
      #ifdef FLIP_SIDED
        #define INSIDE gl_FrontFacing
      #else
        #define INSIDE (!gl_FrontFacing)
      #endif
      float hatchHalf(float t) { t = clamp(t, 0.0, 1.0); return 0.232 * pow(max(0.0, sin(3.14159265 * pow(t, 0.56))), 0.78) * (1.0 - 0.18 * t); }`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      {
        vec2 c = vec2((vLoc.x - ${d.x.toFixed(3)}) / ${d.rx.toFixed(3)}, 0.0);
        c.y = vLoc.z / (${d.rz.toFixed(3)} * (1.0 - 0.1 * clamp(c.x, -1.0, 1.0)));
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
      #include <dithering_fragment>`)},e.customProgramCacheKey=()=>`shell`,e}());e.name=`car_skin`,e.castShadow=!0,e.renderOrder=3,await s();let t=new Z,n=a(`white`);t.add(y((e,t)=>ae(e,t),.985,1.085,.004),n),t.add(y((e,t)=>g(e,t),-.004,.03,.0035,220),n),nn(t,e=>ae(e,1.045),22),nn(t,e=>g(e,.018),26);let r=(e,r,i)=>{t.add(A([[0,r+i*.34],[i*.4,r+i*.31],[i*.75,r+i*.2],[i*.95,r+i*.08],[i,r],[i*.97,r-i*.06],[0,r-i*.08]],56),n,T(e,0,0),!0),t.cyl(i*.94,.007,a(`greyBox`),T(e,r-i*.11,0),{seg:40,lines:!1,hull:!1})},i=p(.15,0);for(let e of[-1,1])t.box(.13,.05,.004,n,.15,i+.012,e*.1,{r:.0015}),t.box(.13,.004,.034,n,.15,p(.15,.112)+.004,e*.116,{r:.0015});t.box(.13,.004,.204,n,.15,i+.037,0,{r:.0015}),t.cyl(.026,.02,a(`anodised`),T(.15,i+.048,0),{seg:28,lines:!1,hull:!1}),r(.15,i+.07,.098);let o=p(1.165,0);t.cyl(.012,.05,a(`anodised`),T(1.165,o+.022,0),{seg:20,lines:!1,hull:!1}),r(1.165,o+.055,.066),V(t,`cord`,[L(1.155,o+.045,.012),L(1.11,p(1.11,0)+.02,.018),L(1.075,p(1.075,0)+.004,.014),L(1,.44,.03),L(.9,.36,.05)],.0036);let c=B,l=p(c.x,0);t.box(.07,.006,.09,a(`aluminium`),c.x,l+.012,0,{r:.0015});for(let e of[-1,1])t.box(.05,c.y-l-.05,.005,a(`aluminium`),c.x,(c.y-.05+l)/2+.008,e*.036,{r:.001});t.box(.062,.005,.082,a(`aluminium`),c.x,c.y-.046,0,{r:.001});let _=T(c.x,c.y,0);t.cyl(.043,.022,a(`steel`),_.clone().multiply(T(0,-.031,0)),{seg:48,bevel:.002});for(let e=0;e<24;e++)t.box(.006,.018,.0024,a(`steel`),.0445,-.031,0,{at:_.clone().multiply(T(0,0,0,0,e/24*Math.PI*2)),lines:!1});t.cyl(.0415,.036,a(`lens`),_,{seg:56,bevel:.001}),t.cyl(.043,.02,a(`steel`),_.clone().multiply(T(0,.028,0)),{seg:48,bevel:.004});let m=T(.86,p(.86,-.28)+.05,-.285,.5,.35,.28);t.box(.115,.082,.016,a(`blackPlastic`),0,0,0,{at:m,r:.004}),t.box(.1,.066,.001,a(`lens`),0,.002,-.0085,{at:m,lines:!1}),k(t,`anodised`,L(.86,p(.86,-.28)+.03,-.285),L(.84,p(.84,-.27)-.005,-.275),.005),await s();let v=t.build(`car_trim`,{shadow:!0,drawing:!1});await s();let b=new Z;b.add(de(.0055),a(`lidCarbon`),void 0,!1),b.add(y((e,t)=>g(e,t),-.022,-.001,.0075,200),a(`blackPlastic`));let h=b.build(`car_lid`,{shadow:!0,drawing:!1});return{shell:new D().add(e),trim:v,lid:h,skin:e}}function an(e,t,n,r,i){let o=[];for(let e=0;e<=12;e++){let r=I-e/12*Math.PI;o.push([t-n/2+n/2*Math.cos(r),n/2*Math.sin(r)])}e.add(A([[t-n*.95,n*.34],...o,[t-n*.95,-n*.34]],88),a(`rubber`),r,!0),e.add(A([[t-n*1.45,n*.3],[t-n*.86,n*.36],[t-n*.86,-n*.36],[t-n*1.45,-n*.3],[t-n*1.45,n*.3]],88),a(`anodised`),r),e.cyl(.02,n*1.5,a(`aluminium`),r,{seg:32});for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s=o+(a%4<2?.22:-.22),c=a%2?1:-1;V(e,`steel`,[L(.018*Math.cos(s),c*n*.6,.018*Math.sin(s)).applyMatrix4(r),L((t-n*1.4)*Math.cos(o),0,(t-n*1.4)*Math.sin(o)).applyMatrix4(r)],9e-4,1,4)}}var on=()=>{let e=new Z;return an(e,R.r,.045,T(0,0,0,I),24),e.build(`car_front_wheel`,{shadow:!0,drawing:!1})},ce=()=>{let e=new Z;an(e,z.r,.045,T(0,0,0,I),28),e.cyl(.075,.004,a(`aluminium`),T(0,0,.044,I),{seg:60,fine:!0});for(let t=0;t<44;t++)e.box(.005,.004,.0036,a(`aluminium`),.0765,0,0,{at:T(0,0,.044,I).multiply(T(0,0,0,0,t/44*Math.PI*2)),lines:!1});return e.build(`car_rear_wheel`,{shadow:!0,drawing:!1})};async function cn(){let e=new Z;e.add(c(),a(`tub`));let t=(t,n)=>{let r=C(t),i=[];for(let e=0;e<=24;e++){let t=Math.PI+e/24*Math.PI,n=Math.cos(t),a=Math.sin(t);i.push(new E(.95*h(r)*Math.sign(n)*Math.abs(n)**.85,.3-.17*Math.abs(a)**.85))}i.push(new E(.93*h(r),.32),new E(.6*h(r),n),new E(-.6*h(r),n),new E(-.93*h(r),.32)),e.plate(i,.006,a(`tub`),T(t,0,0,0,I))};t(1.16,.4),t(.17,.46),V(e,`tub`,[L(.84,.16,-.12),L(.4,.17,-.12),L(.24,.42,-.11)],.012),V(e,`tub`,[L(.84,.16,.12),L(.4,.17,.12),L(.24,.42,.11)],.012),e.box(.42,.012,.25,a(`cord`),.62,.172,0,{r:.004,fine:!0}),e.box(.012,.3,.24,a(`cord`),.3,.3,0,{r:.004,at:T(0,0,0),fine:!0}),e.box(.05,.03,.2,a(`aluminium`),.93,.26,0,{r:.004}),e.cyl(.026,.1,a(`blackPlastic`),T(.875,.265,.03,0,0,I),{seg:32}),e.box(.012,.09,.06,a(`aluminium`),.955,.3,0,{r:.002,fine:!0});for(let t of[-1,1])k(e,`steel`,L(.93,.26,t*.1),L(R.x-.07,.25,t*(R.z-.055)),.005),k(e,`anodised`,L(1.02,.17,t*.07),L(R.x,.2,t*(R.z-.05)),.009),k(e,`anodised`,L(1.02,.31,t*.08),L(R.x,.285,t*(R.z-.05)),.009),e.box(.036,.13,.016,a(`aluminium`),R.x,R.r+.005,t*(R.z-.045),{r:.003});e.box(.2,.1,.15,a(`blackPlastic`),0,.2,.1,{r:.006}),e.box(.12,.09,.1,a(`cellRed`),-.02,.2,-.13,{r:.004}),V(e,`ledRed`,[L(0,.255,.1),L(-.12,.3,.13),L(-.34,.26,.13),L(-.5,.27,.09)],.005),V(e,`cord`,[L(.02,.255,.08),L(-.12,.28,.11),L(-.34,.24,.115),L(-.5,.25,.085)],.005),V(e,`wireYellow`,[L(-.14,.4,.07),L(-.05,.43,.13),L(.08,.4,.17),L(.3,.33,.24),L(.7,.32,.28),L(1.05,.36,.12),L(1.24,.42,.02)],.003,60),V(e,`battery`,[L(-.16,.39,.06),L(-.22,.36,.13),L(-.05,.33,.17),L(.16,.46,.1),L(.15,.6,.03)],.003,40),V(e,`wireWhite`,[L(-.22,.39,.05),L(-.32,.41,.1),L(-.36,.3,.12),L(-.46,.24,.1)],.0036,40),V(e,`cord`,[L(-.12,.4,-.07),L(.02,.42,-.15),L(.4,.42,-.27),L(.8,.46,-.28)],.0032,50),await s();let n=new Z,[r,i]=[-.16,.345];n.box(.2,.004,.2,a(`aluminium`),r,i,0,{r:.001});for(let e of[-1,1])for(let t of[-1,1])k(n,`aluminium`,L(r+e*.09,.15,t*.085),L(r+e*.09,i,t*.085),.005),n.cyl(.0032,.014,a(`gold`),T(r+e*.045,i+.009,t*.05),{seg:10,lines:!1,hull:!1});n.box(.105,.0018,.115,a(`boardGreen`),r,i+.017,0,{fine:!0}),n.box(.075,.004,.08,a(`anodised`),r+.004,i+.0215,-.006,{lines:!1});for(let e=0;e<15;e++)n.box(.075,.022,.0017,a(`anodised`),r+.004,i+.034,-.0445+e*.0055,{lines:!1});n.box(.078,.01,.083,a(`blackPlastic`),r+.004,i+.05,-.006,{r:.002,lines:!0,fine:!0}),n.cyl(.032,.003,a(`chip`),T(r+.004,i+.0545,-.006),{seg:40,hull:!1}),n.cyl(.012,.004,a(`greyBox`),T(r+.004,i+.0562,-.006),{seg:24,hull:!1,lines:!1});for(let e=0;e<7;e++)n.box(.021,.0016,.009,a(`greyBox`),.021,0,0,{at:T(r+.004,i+.0563,-.006,0,e/7*Math.PI*2).multiply(T(0,0,0,.4)),lines:!1});for(let[e,t,o]of[[-.03,.016,`can`],[-.01,.014,`can`],[.008,.014,`can`],[.034,.02,`can`]])n.box(.018,.013,t,a(o),r-.052,i+.0245,e,{r:.001,lines:!1});for(let e=0;e<20;e++)n.box(.0016,.007,.0016,a(`gold`),r+.049,i+.022,-.045+e*.0045,{lines:!1});n.box(.0035,.0015,.0035,a(`greenLed`),r-.03,i+.0188,.049,{lines:!1}),n.box(.06,.026,.05,a(`blackPlastic`),r+.055,i+.016,0,{r:.003,lines:!1}),n.box(.085,.022,.034,a(`yellow`),r-.02,i+.014,.082,{r:.002,fine:!0}),await s();let o=new Z;for(let e of[-1,1]){let t=[new E(.2,-.02),new E(.2,.03),new E(.03,.04),new E(-.03,.028),new E(-.03,-.028),new E(.03,-.034)];o.plate(t,.006,a(`aluminium`),T(z.x,z.r,e*.058),{holes:[{x:0,y:0,r:.011},{x:.075,y:.002,r:.012},{x:.13,y:.004,r:.012}],bevel:6e-4})}o.cyl(.009,.15,a(`steel`),T(z.x,z.r,0,I),{seg:20,lines:!1,hull:!1}),o.box(.03,.14,.2,a(`aluminium`),z.x+.21,z.r+.01,0,{r:.003,fine:!0}),o.cyl(.03,.085,a(`steel`),T(z.x+.15,z.r+.052,.105,I),{seg:44}),o.cyl(.0305,.03,a(`chip`),T(z.x+.15,z.r+.052,.136,I),{seg:44,lines:!1}),o.cyl(.02,.03,a(`aluminium`),T(z.x+.15,z.r+.052,.055,I),{seg:32,lines:!1}),o.cyl(.014,.008,a(`steel`),T(z.x+.15,z.r+.052,.044,I),{seg:14,lines:!1,hull:!1});let l=[],[u,_,p,m]=[L(z.x,z.r,.044),L(z.x+.15,z.r+.052,.044),.079,.016],d=Math.atan2(_.y-u.y,_.x-u.x);for(let e=0;e<=16;e++){let t=d+I*1.05+e/16*Math.PI*.95;l.push(L(u.x+p*Math.cos(t),u.y+p*Math.sin(t),.044))}for(let e=0;e<=6;e++){let t=d-I+e/6*Math.PI;l.push(L(_.x+m*Math.cos(t),_.y+m*Math.sin(t),.044))}return o.add(new ie(new b(l,!0,`centripetal`),120,.0028,6,!0),a(`steel`)),{rest:e.build(`car_inside`,{shadow:!0,drawing:!1}),jetson:n.build(`car_computer`,{shadow:!0,drawing:!1}),drive:o.build(`car_drive`,{shadow:!0,drawing:!1})}}var ln={lidar:B.clone(),gnss:L(.15,e(C(.15))+.08,0),gnss2:L(1.165,e(C(1.165))+.06,0),jetson:L(-.16,.41,0),drive:L(-.47,.3,.1)},U={a:1.15,k:.2,b:.28},W={every:7.4,off:.5,pass:.62,x:.2,z:.24,top:.58},un=e=>U.a*Math.sin(U.k*e)+U.b*Math.sin(U.k*2.3*e+1),dn=e=>{let t=Math.floor(e/W.every);return{x:(t+.5)*W.every,side:t%2==0?1:-1}},G=e=>{let t=dn(e);return un(e)-t.side*W.pass*(.5+.5*Math.cos(2*Math.PI*(e-t.x)/W.every))},K=e=>(G(e+.02)-G(e-.02))/.04,q=e=>e.toFixed(4),er=`
uniform vec4 uPose;
float lane(float x) { return ${q(U.a)} * sin(${q(U.k)} * x) + ${q(U.b)} * sin(${q(U.k*2.3)} * x + 1.0); }
vec2 cell(float x) { float n = floor(x / ${q(W.every)}); return vec2((n + 0.5) * ${q(W.every)}, 1.0 - 2.0 * mod(n, 2.0)); }
float drive(float x) { vec2 c = cell(x); return lane(x) - c.y * ${q(W.pass)} * (0.5 + 0.5 * cos(6.28319 * (x - c.x) / ${q(W.every)})); }
vec2 toWorld(vec2 p) { return uPose.xy + vec2(uPose.z * p.x - uPose.w * p.y, uPose.w * p.x + uPose.z * p.y); }
vec2 toCar(vec2 w) { vec2 d = w - uPose.xy; return vec2(uPose.z * d.x + uPose.w * d.y, -uPose.w * d.x + uPose.z * d.y); }`;function J(){let e=[W.x*2+.16,W.top+.1,W.z*2+.16],t=.013,n=[];for(let r of[-1,1])for(let i of[0,1])for(let a of[-1,1])for(let o=0;o<3;o++){let s=e[o]*.3,c=[t,t,t];c[o]=s;let l=[r*e[0]/2,i*e[1]+.012,a*e[2]/2];l[o]-=(o===1?i?1:-1:o===0?r:a)*(s/2-t/2),n.push(new v(...c).translate(...l))}let r=new w(it(n),new i({color:`#ff4a50`,transparent:!0,opacity:0,toneMapped:!1}));return r.renderOrder=6,r.frustumCulled=!1,r}var tr=W.top+.12,nr=en(),Y=(e,t,n)=>{let r=st((n-e)/(t-e));return r*r*(3-2*r)},rr=e=>{let t=f.front+(f.back-f.front)*e,n=-_(e)-.004;return new l(t,p(t,n)+.006,n)},X=rr(.3),ir=rr(.86).sub(X).normalize(),ar=2.4,x={x:.1,z:.6,h:-.6},or;async function sr(){let e=await rn();await s();let t=await cn();await s(),or={body:e,inside:t,fw:on(),rw:ce()},await s()}function cr({mirror:e,points:t}){let n=m(e=>e.gl),r=m(e=>e.scene),i=m(e=>e.camera),a=m(e=>e.invalidate),s=F.useRef(3.7),c=F.useRef(!1),u=F.useMemo(()=>{let{body:e,inside:n,fw:r,rw:i}=or,a=t=>{let a=new D,o=t(e.lid);a.add(t(e.shell),t(e.trim),o,...[n.rest,n.jetson,n.drive].map(t));let s=[],c=[-1,1].map(e=>{let n=new D,i=t(r);return n.position.set(R.x,R.r,e*R.z),n.add(i),s.push(i),a.add(n),n}),l=t(i);return l.position.set(z.x,z.r,0),a.add(l),{root:a,lid:o,front:c,roll:s,rear:l}},s=a(e=>e.clone(!0)),c=a(o);c.root.traverse(e=>{e.name===`car_skin`&&(e.renderOrder=1)});let u=new D;u.scale.y=-1,u.add(c.root);let Z=function(e,t){let n={uPose:{value:new ut(0,0,1,0)},uOn:{value:0},uFind:{value:0},uPlan:{value:0},uSpin:{value:0},uPx:{value:2},uSide:{value:new l(-.4,-.1,0)}},r=e*t,i=new Float32Array(r*3);for(let n=0;n<e;n++)for(let r=0;r<t;r++){let a=-.52+.68*(1-(1-n/(e-1))**1.6);i.set([r/t*Math.PI*2+n%2*.002,a,Math.random()],(n*t+r)*3)}let a=new re;a.setAttribute(`position`,new oe(i,3));let o=new sn(a,new ne({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
      ${er}
      uniform float uOn, uFind, uSpin, uPx; uniform vec3 uSide; varying float vA; varying vec3 vC;
      float h1(float n) { return fract(sin(n * 91.17) * 43758.5453); }
      float hill(float x, float s) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i + s * 57.0), h1(i + 1.0 + s * 57.0), f); }
      void main() {
        float a = position.x, e = position.y;
        vec3 o = vec3(${B.x.toFixed(3)}, ${B.y.toFixed(3)}, 0.0);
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
          vec2 q = abs(w - vec2(b.x, lane(b.x) + b.y * ${q(W.off)})) - vec2(${q(W.x)}, ${q(W.z)});
          float db = p.y > ${q(W.top)} ? 9.0 : length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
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
      }`,fragmentShader:`varying float vA; varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5); float a = vA * (1.0 - smoothstep(0.36, 0.5, r)); if (a < 0.02) discard; gl_FragColor = vec4(vC, a); }`}));o.frustumCulled=!1,o.renderOrder=5;let s=[],c=[];for(let e=0;e<=120;e++)if(s.push(e/120,-1,0,e/120,1,0),e){let t=e*2;c.push(t-2,t,t-1,t-1,t,t+1)}let u=new re;u.setAttribute(`position`,new oe(new Float32Array(s),3)),u.setIndex(c);let Z=new w(u,new ne({transparent:!0,depthWrite:!1,side:2,uniforms:n,vertexShader:`
      ${er}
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
      }`,fragmentShader:`uniform float uPlan; varying vec2 vP; void main() { float e = fwidth(vP.y); float a = (1.0 - smoothstep(1.0 - 2.0 * e, 1.0, abs(vP.y))) * smoothstep(0.0, 0.04, vP.x) * (1.0 - smoothstep(0.55, 1.0, vP.x)) * uPlan; gl_FragColor = vec4(0.93, 0.94, 0.95, a * 0.95); }`}));return Z.frustumCulled=!1,Z.renderOrder=4,{cloud:o,plan:Z,uniforms:n}}(...t),_=[J(),J()],p=new D;return p.add(s.root,u,Z.cloud,Z.plan,..._),{real:s,image:c,under:u,view:Z,world:p,frames:_}},[t]);return F.useEffect(()=>{let e=()=>{c.current=!0,ee(`car`),a()};ue(`car`,u.image.root).then(()=>te(n,r,i)).then(e,e);let t=()=>O.act===`car`&&!H.reduced&&O.t.car>N.on[0];return nt.add(t),()=>void nt.delete(t)},[n,r,i,a,u]),F.useEffect(()=>{let e=e=>{let t=O.act===`car`&&c.current?O.t.car-ct.xray:-9;lt.forEach(([n,r],i)=>{let a=lt[i+1]?.[1]??2.02,o=Y(r-.1,r+.03,t)*(1-Y(a-.12,a-.02,t));S(`car-${n}`,ln[n],e,o),n===`gnss`&&S(`car-gnss2`,ln.gnss2,e,o)}),u.frames.forEach((n,r)=>S(`car-ob${r}`,lr.copy(n.position).setY(tr),e,t>0?n.material.opacity:0,0,0,`${Q[r].far.toFixed(1)} m`))};return et.add(e),()=>{et.delete(e)}},[u]),ot(({clock:t,size:r},i)=>{let a=at(`car`)&&c.current;if(u.world.visible=a,!a)return;let o=O.act===`finale`,l=rt()?.4:O.t.car,Z=P(M.in,l)*(1-P(M.out,l));tn.uRay.value.set(1.6-3.3*Z,+(Z>0),Z>0&&Z<1?Math.min(1,Math.sin(Math.PI*Z)*3):0,0);let _=Y(M.in[1]-.35,M.in[1]+.35,l)*(1-Y(M.out[0]-.35,M.out[0]+.25,l)),p=rt()?0:P(N.on,l);p>0&&!H.reduced&&(s.current+=Math.min(i,.05)*ar*p);let m=dt===`car`?0:(1-Y(-.9,.3,l))*-2.6,d=s.current+Math.max(0,l-N.drive[0])*2.2,A=Math.atan(K(d))*p,f=(Math.atan(K(d+1.6))-Math.atan(K(d)))*1.05*p,v=P(N.find,l)*p;for(let e of[u.real,u.image]){e.root.position.set(o?x.x:m,0,o?x.z:0),e.root.rotation.y=o?x.h:0,e.lid.quaternion.copy($.setFromAxisAngle(ir,_*2.45)),e.lid.position.copy(X).sub(ur.copy(X).applyQuaternion($)),e.front.forEach(e=>{e.rotation.y=-f});let t=-(m+d*p);e.roll.forEach(e=>{e.rotation.z=t/R.r%(Math.PI*2)}),e.rear.rotation.z=t/z.r%(Math.PI*2)}u.under.visible=e,tt.car=[o?9:m,_,Z,f].map(e=>e.toFixed(2)).join(),j.uCar.value.set(o?x.x:m,o?x.z:0,o?x.h:0,1),o||(j.uGrid.value=.75*p,j.uGridPose.value.set(d,G(d)*p,Math.cos(A),Math.sin(A)));let g=u.view.uniforms;g.uPose.value.set(d,G(d),Math.cos(A),Math.sin(A)),g.uOn.value=p,g.uFind.value=v,g.uPlan.value=P(N.plan,l)*p,function(e,t){let n=Math.atan(K(e)),r=Math.ceil((e+.9)/W.every-.5);for(let i=0;i<2;i++){let a=r+i,o=dn((a+.5)*W.every),s=o.x-e,c=un(o.x)+o.side*W.off-G(e),l=t[Math.abs(a)%2];l.x=Math.cos(n)*s+Math.sin(n)*c,l.z=-Math.sin(n)*s+Math.cos(n)*c,l.n=a}}(d,Q),u.frames.forEach((e,t)=>{let n=Q[t];n.far=Math.max(0,Math.hypot(n.x-B.x,n.z)-.2),e.position.set(n.x,0,n.z),e.rotation.y=A,e.material.opacity=v*(1-Y(7.6,9.6,n.x))*Y(.9,1.9,n.x),e.visible=e.material.opacity>.01}),g.uSpin.value=H.reduced?2.4:t.elapsedTime*5,r.width/r.height<.85?g.uSide.value.set(-.02,.2,1):g.uSide.value.set(-.42,-.08,0),g.uPx.value=2.3*n.getPixelRatio()*Math.min(1.15,Math.max(.85,r.height/900)),u.view.cloud.visible=u.view.plan.visible=p>.002},-2),nr.jsx(`primitive`,{object:u.world})}var Q=[{x:0,z:0,n:0,far:0},{x:0,z:0,n:0,far:0}],lr=new l,$=new t,ur=new l;export{cr as default,sr as prepare};