/* 생태 여권 — 3D 섬 (동물의 숲 느낌: 둥근 지평선 + 툰 셰이딩 + 걸어다니는 탐험대원) */
(function(){
const T=THREE;const W={};
const BEND=(()=>{try{return ['bd','hl','dz','gc','a51'].includes(localStorage.getItem('nnneco_region'))?0.0012:0.0042}catch(e){return 0.0042}})();
const POSTS=['ink','crayon','night'];
const STY=(()=>{try{const m=location.search.match(/sticker|flat|classic|felt|paper|ink|crayon|toy|night/);if(m)return m[0]==='classic'||m[0]==='felt'||m[0]==='paper'?'':m[0];return localStorage.getItem('nnneco_style')||'flat'}catch(e){return'flat'}})();W.STY=STY;const FLATB=STY==='flat'||POSTS.includes(STY);
const PAPER=(()=>{try{return /paper/.test(location.search)||localStorage.getItem('nnneco_style')==='paper'}catch(e){return false}})();W.PAPER=PAPER;
const FELT=(()=>{try{return /felt/.test(location.search)||localStorage.getItem('nnneco_style')==='felt'}catch(e){return false}})();W.FELT=FELT;
const FELT_V='varying vec3 vFP;\n',FELT_F='varying vec3 vFP;\nfloat fh(vec3 p){p=fract(p*.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat fn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(fh(i),fh(i+vec3(1,0,0)),f.x),mix(fh(i+vec3(0,1,0)),fh(i+vec3(1,1,0)),f.x),f.y),mix(mix(fh(i+vec3(0,0,1)),fh(i+vec3(1,0,1)),f.x),mix(fh(i+vec3(0,1,1)),fh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
/* ---------- 재질 ---------- */
const grad=(()=>{const d=new Uint8Array(FLATB?[236,255]:PAPER?[118,170,214,244]:FELT?[110,140,168,190,206,218,226,232]:[100,160,205,228]);const t=new T.DataTexture(d,d.length,1,T.LuminanceFormat);t.minFilter=t.magFilter=FELT||PAPER?T.LinearFilter:T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t})();
function bend(m,rim){m.onBeforeCompile=sh=>{const lit=(sh.fragmentShader.includes('#define TOON')||sh.fragmentShader.includes('normal_pars_fragment'))&&sh.fragmentShader.includes('dithering_fragment');const PP=PAPER&&lit;sh.vertexShader=((FELT||PP)&&lit?FELT_V:'')+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n'+((FELT||PP)&&lit?'vec4 fpw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nfpw=instanceMatrix*fpw;\n#endif\nvFP=(modelMatrix*fpw).xyz;\n':'')+'mvPosition.y-=mvPosition.z*mvPosition.z*'+BEND.toFixed(5)+';\ngl_Position=projectionMatrix*mvPosition;');if(FLATB&&lit){sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float lk=dot(gl_FragColor.rgb,vec3(.33))/max(dot(diffuseColor.rgb,vec3(.33)),.02);vec3 c=diffuseColor.rgb*(lk>.72?1.0:.74)*vec3(1.02,1.0,.96);c=mix(c,vec3(1.0,.96,.9),.04);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.22);gl_FragColor.rgb=c;}')}
    if(STY==='toy'&&lit){sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n#ifndef FLAT_SHADED\n{vec3 n=normalize(vNormal),v=normalize(vViewPosition);vec3 L=normalize(vec3(.35,.85,.45));float sp=pow(max(dot(reflect(-L,n),v),0.),24.);float fr=pow(1.-max(dot(n,v),0.),3.);vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.25);c+=vec3(1.)*sp*.6+vec3(.9,.95,1.)*fr*.18;gl_FragColor.rgb=c;}\n#endif\n')}
    if(PP){sh.fragmentShader=FELT_F+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{vec3 q=vFP;\n#ifndef USE_COLOR\nvec3 wn=normalize(cross(dFdx(vFP),dFdy(vFP)));float fv=fract(sin(dot(floor(wn*5.0+.5),vec3(12.9898,78.233,37.719)))*43758.5453);gl_FragColor.rgb*=0.9+fv*0.16;\n#endif\nfloat g=fn(q*34.0)*.6+fn(vec3(q.x*140.0,q.y*9.0,q.z*140.0))*.4;float bl=fn(q*1.3);vec3 c=gl_FragColor.rgb;c*=0.95+g*0.09+(bl-.5)*.05;c=mix(c,vec3(1.0,.97,.9),.06);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.06);gl_FragColor.rgb=c;}')}
    if(FELT&&lit){sh.fragmentShader=FELT_F+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{vec3 q=vFP;\n#ifdef USE_COLOR\nfloat fib=fn(q*9.0)*.5+fn(q*26.0)*.3+fn(vec3(q.x*60.0,q.y*8.0,q.z*60.0))*.2;float blot=fn(q*.55)*.6+fn(q*2.1)*.4;vec3 c=gl_FragColor.rgb;c*=0.86+fib*0.2+(blot-.5)*0.22;\n#else\nfloat fib=fn(q*18.0)*.5+fn(q*55.0)*.5;vec3 c=gl_FragColor.rgb;c*=0.87+fib*0.24;\n#ifndef FLAT_SHADED\nfloat fz=1.0-max(dot(normalize(vNormal),normalize(vViewPosition)),0.0);c=mix(c,c*1.12+vec3(.03),smoothstep(.45,1.,fz)*(.35+fib*.7));\n#endif\n#endif\nfloat l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.18);gl_FragColor.rgb=c;}')}if(rim)sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nfloat rimK=1.0-max(dot(normalize(vNormal),normalize(vViewPosition)),0.0);gl_FragColor.rgb+=vec3(1.0,0.96,0.88)*pow(rimK,2.6)*0.32;')};m.customProgramCacheKey=()=>(rim?'bendrim':'bend')+(FELT?'f':'')+(PAPER?'p':'')+STY;return m}
let RIM=false;
const MC={};const GLOWM=new Set();
function mat(col,o){o=o||{};const k=(RIM&&!o.vc?'R':'')+col+'|'+(o.op||1)+'|'+(o.em||'')+'|'+(o.vc?1:0)+'|'+(o.side||0)+'|'+(o.own?Math.random():'');if(MC[k])return MC[k];
  const p={color:new T.Color(col),gradientMap:grad};if(PAPER&&!o.vc&&!o.smooth)p.flatShading=true;if(o.op<1){p.transparent=true;p.opacity=o.op;p.depthWrite=o.op>.6}if(o.em){p.emissive=new T.Color(o.em)}if(o.vc){p.vertexColors=true}if(o.side)p.side=T.DoubleSide;
  const m=bend(new T.MeshToonMaterial(p),RIM&&!o.vc&&!(o.op<1)&&!PAPER&&STY!=='flat');if(PAPER)m.extensions={derivatives:true};if(!o.em)m.emissive=new T.Color(0);m.userData.base=o.em?null:1;MC[k]=m;return m}
const GC={};function geo(k,f){return GC[k]||(GC[k]=f())}
const sphG=()=>geo('s',()=>PAPER?new T.IcosahedronGeometry(1,1):new T.SphereGeometry(1,20,14));
function S(col,x,y,z,sx,sy,sz,o){const m=new T.Mesh(sphG(),mat(col,o));m.position.set(x,y,z);m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);m.castShadow=!(o&&o.noShadow);m.receiveShadow=true;return m}
function Cy(col,rt,rb,h,x,y,z,o,seg){const g=geo('c'+rt+'_'+rb+'_'+h+'_'+(seg||14),()=>new T.CylinderGeometry(rt,rb,h,PAPER?Math.min(seg||14,7):seg||14));const m=new T.Mesh(g,mat(col,o));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;return m}
function Co(col,r,h,x,y,z,o,seg){const g=geo('k'+r+'_'+h+'_'+(seg||12),()=>new T.ConeGeometry(r,h,PAPER?Math.min(seg||12,6):seg||12));const m=new T.Mesh(g,mat(col,o));m.position.set(x,y,z);m.castShadow=true;return m}
const UP=new T.Vector3(0,1,0);
function seg(col,a,b,r,o){a=new T.Vector3(...a);b=new T.Vector3(...b);const d=b.clone().sub(a);const L=d.length();const m=new T.Mesh(geo('seg',()=>new T.CylinderGeometry(1,1,1,8)),mat(col,o));m.scale.set(r,L,r);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(UP,d.normalize());m.castShadow=true;return m}
function tube(col,pts,r,o){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const m=new T.Mesh(new T.TubeGeometry(c,16,r,8,false),mat(col,o));m.castShadow=true;return m}
function G(...a){const g=new T.Group();a.forEach(x=>x&&g.add(x));return g}
function eye(x,y,z,r,dir){const e=G(S('#1e1712',0,0,0,r,r*1.15,r*.7),S('#ffffff',r*.35,r*.45,r*.55,r*.32,r*.32,r*.2,{noShadow:1}));e.position.set(x,y,z);if(dir)e.rotation.y=dir;return e}
/* ---------- 생물 모델 ---------- */
const BUILD={};
function legs6(g,col,xs,ys,zs,len,r){const L=[];[[zs[0],.5],[zs[1],0],[zs[2],-.6]].forEach(([z,ang])=>{for(const sd of[-1,1]){const p=G();p.position.set(sd*xs,ys,z);const kx=sd*len*.55,kz=Math.sin(ang)*len*.4;p.add(seg(col,[0,0,0],[kx,len*.25,kz],r));p.add(seg(col,[kx,len*.25,kz],[kx*1.7,-ys+.01,kz*1.9],r*.8));p.userData.sd=sd;g.add(p);L.push(p)}});return L}
function insectAnim(g,L){g.userData.anim=(t,s)=>{const w=s.walk?Math.sin(t*16):Math.sin(t*2)*.15;L.forEach((p,i)=>p.rotation.y=((i%2)?w:-w)*.35*((i>>1)%2?1:-1))}}
BUILD.beetleM=()=>{const g=G();const B='#6b3519',D='#3a1b0c';
  g.add(S(B,0,.22,-.12,.27,.17,.38));g.add(S('#2a140a',0,.385,-.12,.008,.012,.36));g.add(S('#ffffff',.1,.34,-.16,.05,.015,.17,{op:.45,noShadow:1}));
  g.add(S(D,0,.21,.22,.21,.15,.15));g.add(S('#2a140a',0,.15,.38,.11,.08,.09));
  g.add(Co(D,.05,.2,0,.34,.33,0,8));g.children[g.children.length-1].rotation.x=1.1;
  g.add(tube(D,[[0,.15,.42],[0,.2,.56],[0,.33,.68],[0,.52,.72]],.035));g.add(tube(D,[[0,.52,.72],[-.06,.62,.7]],.022));g.add(tube(D,[[0,.52,.72],[.06,.62,.7]],.022));
  g.add(eye(.08,.17,.44,.025));g.add(eye(-.08,.17,.44,.025));
  const L=legs6(g,D,.16,.13,[.24,.04,-.18],.34,.018);insectAnim(g,L);g.scale.setScalar(.95);return g};
BUILD.beetleF=()=>{const g=G();const B='#4a2a18',D='#2c170c';g.add(S(B,0,.2,-.1,.25,.16,.34));g.add(S('#1e0f07',0,.355,-.1,.008,.012,.32));g.add(S(D,0,.19,.2,.19,.13,.13));g.add(S(D,0,.14,.34,.1,.07,.08));g.add(Co(D,.025,.06,0,.2,.42,0,6));
  g.add(eye(.07,.15,.39,.022));g.add(eye(-.07,.15,.39,.022));const L=legs6(g,D,.15,.12,[.22,.04,-.16],.3,.017);insectAnim(g,L);g.scale.setScalar(.82);return g};
BUILD.stagM=()=>{const g=G();const B='#2f2017',D='#1c130d';g.add(S(B,0,.16,-.12,.25,.12,.36));g.add(S('#130c08',0,.275,-.12,.008,.01,.34));g.add(S('#ffffff',.09,.25,-.14,.05,.012,.16,{op:.35,noShadow:1}));
  g.add(S(D,0,.16,.22,.22,.1,.13));g.add(S(D,0,.14,.38,.2,.08,.11));
  for(const sd of[-1,1]){g.add(tube(D,[[sd*.08,.15,.45],[sd*.13,.17,.6],[sd*.1,.18,.74],[sd*.02,.18,.8]],.03));g.add(Co(D,.02,.07,sd*.1,.17,.66,0,6))}
  g.add(eye(.17,.16,.42,.025));g.add(eye(-.17,.16,.42,.025));const L=legs6(g,D,.15,.1,[.22,.02,-.18],.34,.017);insectAnim(g,L);g.scale.setScalar(.92);return g};
BUILD.stagF=()=>{const g=G();const B='#2a1c14',D='#18100b';g.add(S(B,0,.15,-.1,.23,.12,.32));g.add(S(D,0,.15,.19,.19,.1,.12));g.add(S(D,0,.13,.32,.15,.07,.09));
  for(const sd of[-1,1])g.add(tube(D,[[sd*.06,.13,.38],[sd*.07,.13,.45],[sd*.02,.13,.48]],.022));g.add(eye(.13,.15,.36,.022));g.add(eye(-.13,.15,.36,.022));const L=legs6(g,D,.14,.1,[.2,.02,-.16],.3,.016);insectAnim(g,L);g.scale.setScalar(.75);return g};
function grub(col,head,n,R,r0,r1){const g=G();const segs=G();for(let i=0;i<n;i++){const a=-.55*Math.PI+i/(n-1)*1.45*Math.PI;const k=i/(n-1);const r=r0+(r1-r0)*Math.sin(k*Math.PI*.9);segs.add(S(i>n-3?'#c8bfa8':col,Math.cos(a)*R,R+.02+Math.sin(a)*R,0,r*1.05,r,r))}
  const ah=-.55*Math.PI+1.45*Math.PI;const hd=S(head,Math.cos(ah)*R*.95,R+.02+Math.sin(ah)*R*.95,0,r0*1.1);segs.add(hd);g.add(segs);segs.rotation.y=Math.PI/2;g.userData.anim=(t)=>{segs.rotation.z=Math.sin(t*1.6)*.08;segs.scale.x=1+Math.sin(t*3)*.03};return g}
BUILD.beetleLarva=()=>{const g=grub('#f2e8cc','#c87a30',10,.16,.075,.11);g.scale.setScalar(1.1);return g};
BUILD.stagLarva=()=>{const g=grub('#f4ecd6','#d08a3a',10,.13,.06,.085);return g};
BUILD.beetlePupa=()=>{const g=G();const C='#c9853f';g.add(S(C,0,.13,0,.12,.11,.22));for(let i=0;i<4;i++)g.add(S('#a8682c',0,.13,-.05-i*.045,.125-i*.008,.115-i*.01,.012));g.add(S(C,0,.17,.2,.08,.08,.07));g.add(tube(C,[[0,.2,.24],[0,.27,.32],[0,.25,.42]],.035));
  g.add(S('#d89a55',.07,.09,.12,.03,.025,.09));g.add(S('#d89a55',-.07,.09,.12,.03,.025,.09));g.userData.anim=t=>g.rotation.z=Math.sin(t*.8)*.04;g.scale.setScalar(1.1);return g};
BUILD.stagPupa=()=>{const g=G();const C='#e6cf86';g.add(S(C,0,.11,0,.1,.09,.18));for(let i=0;i<4;i++)g.add(S('#cdb46a',0,.11,-.04-i*.04,.105-i*.008,.095-i*.01,.01));g.add(S(C,0,.13,.17,.08,.06,.06));for(const sd of[-1,1])g.add(tube(C,[[sd*.04,.13,.21],[sd*.05,.14,.28],[sd*.01,.14,.31]],.02));g.userData.anim=t=>g.rotation.z=Math.sin(t*.8)*.04;return g};
function eggs(col,n,r,spread){const g=G();let s=7;const rn=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<n;i++){const a=i*2.4,d=Math.sqrt(i/n)*spread;g.add(S(col,Math.cos(a)*d,r+rn()*r*.6,Math.sin(a)*d,r*(.9+rn()*.2),r*1.1,r))}return g}
BUILD.beetleEggs=()=>{const g=eggs('#f4ecd0',7,.035,.08);g.add(S('#6a4a30',0,0,0,.16,.01,.16));return g};
BUILD.stagEggs=()=>{const g=eggs('#f2e2b4',6,.03,.07);g.add(S('#8a6a48',0,0,0,.14,.01,.14));return g};
BUILD.frogEggs=()=>{const g=G();for(let i=0;i<16;i++){const a=i*2.4,d=Math.sqrt(i/16)*.2;const x=Math.cos(a)*d,z=Math.sin(a)*d,y=.05+(i%3)*.03;g.add(S('#d6eee6',x,y,z,.055,.055,.055,{op:.5,noShadow:1}));g.add(S('#1e1a14',x,y,z,.02,.02,.02))}g.userData.anim=t=>g.rotation.y=Math.sin(t*.3)*.2;return g};
BUILD.fflyEggs=()=>{const g=eggs('#f0e070',9,.018,.07);g.add(S('#4f8a3a',0,0,0,.14,.02,.14));return g};
BUILD.dragEggs=()=>{const g=G();g.add(Cy('#6aa84a',.03,.03,.6,0,.3,0));for(let i=0;i<5;i++)g.add(S('#f2ecc4',.028,.12+i*.08,.005,.012,.025,.012));return g};
BUILD.squirrel=(baby)=>{const g=G();const B='#c47a3c',C='#f3e2c2',D='#4a2c18';const body=G();
  body.add(S(B,0,.24,0,.17,.17,.24));body.add(S(C,0,.2,.07,.13,.13,.17));
  for(let i=0;i<5;i++){const x=(i-2)*.05;const y=.24+.17*Math.sqrt(1-Math.pow(x/.17,2))-.012;body.add(S(i%2?D:'#5a3420',x,y,-.01,.017,.02,.19))}
  body.add(S(B,.11,.13,-.08,.08,.1,.11));body.add(S(B,-.11,.13,-.08,.08,.1,.11));body.add(S(B,.08,.03,.1,.045,.03,.07));body.add(S(B,-.08,.03,.1,.045,.03,.07));body.add(S(B,.07,.25,.2,.035,.06,.035));body.add(S(B,-.07,.25,.2,.035,.06,.035));
  body.rotation.x=-.25;g.add(body);
  const head=G();head.position.set(0,.42,.2);head.add(S(B,0,0,0,.15,.14,.14));const ch=[S(C,.075,-.04,.08,.065),S(C,-.075,-.04,.08,.065)];ch.forEach(c=>head.add(c));head.add(S(C,0,-.03,.12,.06,.05,.05));head.add(S('#5a2e22',0,0,.17,.022,.018,.018));
  const E=[eye(.07,.04,.11,.032),eye(-.07,.04,.11,.032)];E.forEach(e=>head.add(e));head.add(S(D,.07,.075,.1,.04,.008,.02));head.add(S(D,-.07,.075,.1,.04,.008,.02));
  for(const sd of[-1,1]){const e=Co(B,.045,.1,sd*.085,.13,-.02,0,8);e.rotation.z=-sd*.25;head.add(e);head.add(S('#e9a0a0',sd*.085,.12,0,.02,.035,.01))}
  const acorn=BUILD.acorn();acorn.scale.setScalar(.7);acorn.position.set(0,-.07,.17);acorn.visible=false;head.add(acorn);g.add(head);
  const tail=G();tail.position.set(0,.18,-.22);for(let i=0;i<10;i++){const a=i/9;tail.add(S(i%3==1?'#a8622e':B,0,a*.55,-.18*Math.sin(a*Math.PI)-.04*a,.07+.05*Math.sin(a*Math.PI),.08+.04*Math.sin(a*Math.PI),.07+.05*Math.sin(a*Math.PI)))}g.add(tail);
  g.userData.anim=(t,s)=>{tail.rotation.x=Math.sin(t*2.2)*.12+(s.sleep?1.1:0);const sl=s.sleep?.12:1;E.forEach(e=>e.scale.y=sl);head.position.y=s.sleep?.3:.42+(s.walk?Math.abs(Math.sin(t*12))*.03:0);head.rotation.x=s.sleep?.5:Math.sin(t*1.3)*.08;
    body.position.y=s.walk?Math.abs(Math.sin(t*12))*.06:0;ch.forEach(c=>c.scale.setScalar(s.carry?.09:.065));acorn.visible=!!s.carry};
  if(baby){head.scale.setScalar(1.25);g.scale.setScalar(.6)}else g.scale.setScalar(1.05);return g};
BUILD.squirrelBaby=()=>BUILD.squirrel(1);
BUILD.acorn=()=>{const g=G();g.add(S('#a8692e',0,.06,0,.045,.06,.045));g.add(S('#6a4a2a',0,.1,0,.05,.025,.05));g.add(Cy('#5a3a1e',.008,.008,.03,0,.13,0));return g};
BUILD.frog=(col,froglet)=>{col=col||'#7cc95a';const g=G();const L=col==='#a08050'?'#c8b088':'#e9f2c4';const body=G();g.add(body);
  body.add(S(col,0,.16,0,.19,.14,.21));body.children[0].rotation.x=-.2;body.add(S(L,0,.11,.06,.15,.09,.15));
  const E=[];for(const sd of[-1,1]){body.add(S(col,sd*.09,.27,.1,.07));const ey=G();ey.position.set(sd*.095,.3,.13);ey.add(S('#1e1712',0,0,0,.05));ey.add(S('#ffffff',sd*.012,.02,.04,.016,.016,.01,{noShadow:1}));body.add(ey);E.push(ey);
    body.add(S('#4a5a30',sd*.14,.24,.08,.04,.015,.09));
    body.add(S(col,sd*.12,.06,.13,.03,.06,.03));body.add(S(L,sd*.13,.01,.17,.025,.015,.025));
    body.add(S(col,sd*.16,.08,-.07,.065,.055,.11));body.add(S(col,sd*.2,.02,.03,.035,.015,.085));body.add(S(L,sd*.21,.015,.1,.02,.012,.02))}
  const mouth=new T.Mesh(new T.TorusGeometry(.085,.007,6,16,Math.PI),mat('#3a2a1a'));mouth.position.set(0,.2,.17);mouth.rotation.set(-.25,0,Math.PI);body.add(mouth);
  const sac=S('#f4e7a8',0,.12,.18,.07,.06,.06);body.add(sac);
  if(froglet){body.add(S(col,0,.09,-.2,.04,.03,.1))}
  g.userData.anim=(t,s)=>{const k=s.croak?(.4+.6*Math.abs(Math.sin(t*5))):.15;sac.scale.set(.07*k*1.6+.01,.06*k*1.6+.01,.06*k*1.6+.01);E.forEach(e=>e.scale.y=s.sleep?.2:1);body.position.y=s.walk?Math.abs(Math.sin(t*6))*.12:Math.sin(t*2)*.004;body.scale.y=1+Math.sin(t*2.5)*.02};
  g.scale.setScalar(froglet?.6:1.05);return g};
BUILD.frogBrown=()=>BUILD.frog('#a08050');BUILD.froglet=()=>BUILD.frog('#8fd06a',1);
function tadpole(st){const g=G();const col=st===3?'#5a6a3a':'#3a3428';g.add(S(col,0,0,0,.09,.075,.11));g.add(S('#6a6050',0,-.03,.02,.07,.04,.08));g.add(eye(.06,.03,.07,.016));g.add(eye(-.06,.03,.07,.016));
  const tail=G();tail.position.z=-.08;const len=st===3?.12:.22;tail.add(S('#4a4234',0,0,-len*.5,.015,.05,len*.55));tail.add(S('#8a8270',0,0,-len*.55,.008,.07,len*.6,{op:.6}));g.add(tail);
  if(st>=2){g.add(S(col,.07,-.03,-.07,.02,.02,.05));g.add(S(col,-.07,-.03,-.07,.02,.02,.05))}if(st>=3){g.add(S(col,.07,-.03,.06,.018,.018,.04));g.add(S(col,-.07,-.03,.06,.018,.018,.04))}
  g.userData.anim=(t,s)=>{tail.rotation.y=Math.sin(t*(s.walk?14:5))*.5};g.scale.setScalar(1.2);return g}
BUILD.tad1=()=>tadpole(1);BUILD.tad2=()=>tadpole(2);BUILD.tad3=()=>tadpole(3);
BUILD.ffly=()=>{const g=G();g.add(S('#2a2a2a',0,.05,-.02,.045,.035,.11));g.add(S('#e2784a',0,.06,.08,.045,.022,.035));g.add(S('#1a1a1a',0,.05,.12,.025));g.add(eye(.02,.06,.135,.01));g.add(eye(-.02,.06,.135,.01));
  const lan=S('#d8f070',0,.045,-.11,.035,.028,.035,{em:'#000000',own:1});g.add(lan);g.userData.lan=lan;
  const wL=G(),wR=G();wL.position.set(.02,.08,.04);wR.position.set(-.02,.08,.04);wL.add(S('#c8d0d8',.06,0,-.06,.06,.004,.08,{op:.6}));wR.add(S('#c8d0d8',-.06,0,-.06,.06,.004,.08,{op:.6}));g.add(wL,wR);
  g.add(Cy('#1a1a1a',.004,.004,.08,.015,.08,.16));g.add(Cy('#1a1a1a',.004,.004,.08,-.015,.08,.16));
  g.userData.anim=(t,s)=>{const k=s.glow?(.5+.5*Math.sin(t*4+(g.id%7))):0;lan.material.emissive.setRGB(.85*k,1*k,.35*k);const f=s.fly?Math.sin(t*40)*.7:0;wL.rotation.z=f;wR.rotation.z=-f;wL.visible=wR.visible=!!s.fly};g.scale.setScalar(1.6);return g};
BUILD.fflyLarva=()=>{const g=G();const segs=G();for(let i=0;i<9;i++){const r=.045-Math.abs(i-3)*.004;segs.add(S(i%2?'#4a4038':'#3a322c',0,.03,.14-i*.035,r*1.2,r*.7,.022));segs.add(S('#e8dcb0',.025,.05,.14-i*.035,.006,.004,.006,{noShadow:1}));segs.add(S('#e8dcb0',-.025,.05,.14-i*.035,.006,.004,.006,{noShadow:1}))}
  const lt=S('#d8f070',0,.03,-.17,.02,.015,.015,{em:'#88aa22',own:1});segs.add(lt);g.add(segs);g.userData.anim=t=>{segs.rotation.y=Math.sin(t*1.5)*.15;lt.material.emissive.setRGB(.5+.4*Math.sin(t*3),.6+.4*Math.sin(t*3),.15)};g.scale.setScalar(1.4);return g};
BUILD.fflyPupa=()=>{const g=G();g.add(S('#8a6a48',0,0,0,.14,.02,.14));g.add(S('#f2ead0',0,.06,0,.05,.04,.09));g.add(S('#e8e0c0',0,.07,.08,.035));const lt=S('#e8f8a0',0,.05,-.08,.025,.02,.02,{em:'#a8c040',own:1});g.add(lt);g.userData.anim=t=>lt.material.emissive.setScalar(.4+.3*Math.sin(t*2));g.scale.setScalar(1.6);return g};
BUILD.dragon=(pale,rest)=>{const g=G();const TH=pale?'#c8e8b8':'#4fa84a',AB=pale?'#d8ecd0':'#3a7fd0',AB2=pale?'#c0d8b8':'#1b2a3a',EY=pale?'#a8d8b0':'#2f9e6a';
  g.add(S(TH,0,0,0,.065,.075,.1));g.add(S(EY,.045,.035,.12,.05));g.add(S(EY,-.045,.035,.12,.05));g.add(S('#ffffff',.06,.06,.15,.012,.012,.008,{noShadow:1}));g.add(S('#ffffff',-.03,.06,.15,.012,.012,.008,{noShadow:1}));g.add(S('#c8e07a',0,-.01,.15,.035,.03,.02));
  for(let i=0;i<9;i++){const sg=Cy(i%2?AB2:AB,.028-i*.0015,.028-i*.0015,.06,0,-.005,-.12-i*.058,{},8);sg.rotation.x=Math.PI/2;g.add(sg)}
  for(const sd of[-1,1])for(const z of[.04,-.02,-.07]){g.add(seg('#2a2a2a',[sd*.03,-.04,z],[sd*.07,-.11,z+.02],.006))}
  const W=[];[[.03,1],[-.05,.9]].forEach(([z,sc])=>{for(const sd of[-1,1]){const p=G();p.position.set(sd*.04,.06,z);const w=S(pale?'#ffffff':'#eaf6ff',sd*.25*sc,0,-.02,.25*sc,.006,.06,{op:pale?.85:.4,noShadow:1});p.add(w);p.add(seg('#7a8a90',[0,0,0],[sd*.48*sc,0,-.03],.004,{}));if(pale){p.scale.set(.45,1,1)}p.userData.sd=sd;g.add(p);W.push(p)}});
  g.userData.anim=(t,s)=>{W.forEach((p,i)=>{p.rotation.z=s.fly?Math.sin(t*38+(i>1?1.2:0))*.6*p.userData.sd:(rest?-.05*p.userData.sd:0)})};
  g.position.y=0;g.scale.setScalar(pale?1.2:1.5);return g};
BUILD.dragonRest=()=>BUILD.dragon(0,1);
BUILD.nymph=(col,op)=>{col=col||'#6a5a38';const o=op?{op}:{};const g=G();const body=G();g.add(body);body.add(S(col,0,.05,-.08,.09,.045,.2,o));for(let i=0;i<4;i++)body.add(S('#544628',0,.06,-.02-i*.05,.092-i*.008,.047,.008,o));body.add(S(col,0,.06,.1,.065,.045,.06,o));body.add(S(col,0,.06,.18,.07,.04,.05,o));
  body.add(S('#3a3a2a',.055,.08,.2,.03,.03,.035,o));body.add(S('#3a3a2a',-.055,.08,.2,.03,.03,.035,o));body.add(S('#7a6a48',.04,.1,.05,.03,.01,.07,o));body.add(S('#7a6a48',-.04,.1,.05,.03,.01,.07,o));
  const mask=S('#5a4a2a',0,.03,.22,.035,.012,.04,o);body.add(mask);
  for(const sd of[-1,1])for(const z of[.14,.08,.02]){body.add(seg(col,[sd*.05,.05,z],[sd*.13,.06,z+.03],.01,o));body.add(seg(col,[sd*.13,.06,z+.03],[sd*.17,0,z-.02],.008,o))}
  g.userData.anim=(t,s)=>{mask.position.z=.22+(s.hunt&&Math.sin(t*2)>.7?.08:0);body.rotation.y=Math.sin(t*.7)*.08};g.scale.setScalar(1.4);return g};
BUILD.emerge=()=>{const g=G();const ex=BUILD.nymph('#9a8a60',.75);ex.position.set(0,-.05,0);g.add(ex);const d=BUILD.dragon(1);d.position.set(0,.16,-.08);d.rotation.x=-.5;g.add(d);g.userData.anim=(t,s)=>{d.userData.anim(t,{})};return g};
BUILD.snail=()=>{const g=G();g.add(S('#8a8a80',0,.02,.04,.03,.02,.07));const sh=Co('#4a3a2a',.045,.16,0,.06,-.02,0,10);sh.rotation.x=-1.9;g.add(sh);for(let i=0;i<3;i++){const r=new T.Mesh(geo('tr',()=>new T.TorusGeometry(1,.12,6,14)),mat('#2e241a'));r.scale.setScalar(.04-i*.011);r.position.set(0,.06+i*.004,-.005-i*.04);r.rotation.x=-1.9+Math.PI/2;g.add(r)}g.scale.setScalar(1.6);return g};
BUILD.butterfly=(col)=>{col=col||'#fff4c0';const g=G();g.add(S('#3a3a3a',0,0,0,.012,.012,.07));const W=[];for(const sd of[-1,1]){const p=G();p.add(S(col,sd*.06,0,.025,.06,.004,.05,{side:1}));p.add(S(col,sd*.05,0,-.035,.045,.004,.04,{side:1}));p.add(S('#3a3a3a',sd*.09,0,.04,.012,.005,.012));p.userData.sd=sd;g.add(p);W.push(p)}
  g.userData.anim=t=>W.forEach(p=>p.rotation.z=Math.sin(t*18)*.9*p.userData.sd);g.scale.setScalar(2);return g};
/* 부엉 박사 */
/* ---------- 호주 생물 ---------- */
function chainTail(col,pts){const g=G();pts.forEach(([x,y,z,r])=>g.add(S(col,x,y,z,r,r,r*1.2)));return g}
BUILD.kangaroo=(sc)=>{const g=G();const F='#c98a52',L='#f2dcb4';const body=G();g.add(body);
  const tor=S(F,0,.62,-.02,.24,.34,.22);tor.rotation.x=.22;body.add(tor);body.add(S(L,0,.58,.12,.15,.25,.11));
  const legs=[];for(const sd of[-1,1]){const lg=G();lg.add(S(F,sd*.16,.32,-.06,.12,.17,.19));lg.add(S(F,sd*.14,.04,.1,.06,.04,.25));legs.push(lg);body.add(lg)}
  const arms=[];for(const sd of[-1,1]){const a=G();a.position.set(sd*.13,.8,.14);a.add(seg(F,[0,0,0],[sd*.02,-.16,.08],.035));a.add(S('#a86a3a',sd*.02,-.17,.09,.038));arms.push(a);body.add(a)}
  const tail=chainTail(F,[[0,.42,-.22,.1],[0,.3,-.38,.085],[0,.18,-.55,.07],[0,.09,-.72,.055],[0,.05,-.86,.04]]);body.add(tail);
  const head=G();head.position.set(0,1.0,.08);body.add(head);head.add(S(F,0,0,0,.13,.13,.15));head.add(S(L,0,-.04,.13,.08,.07,.1));head.add(S('#2e2218',0,-.01,.23,.035,.025,.02));
  head.add(eye(.075,.04,.11,.028));head.add(eye(-.075,.04,.11,.028));const ears=[];for(const sd of[-1,1]){const e=G();e.position.set(sd*.06,.12,-.03);e.rotation.z=-sd*.25;e.add(S(F,0,.09,0,.045,.11,.03));e.add(S('#f0b8a8',0,.09,.02,.028,.08,.015));head.add(e);ears.push(e)}
  g.userData.anim=(t,s)=>{const hp=s.walk?Math.abs(Math.sin(t*7))*.28:0;body.position.y=hp;body.rotation.x=s.walk?-.25+Math.sin(t*7)*.1:0;tail.rotation.x=s.walk?Math.sin(t*7)*.15:Math.sin(t*1.2)*.04;
    ears.forEach((e,i)=>e.rotation.x=Math.sin(t*2+i*2)*.15);const bx=s.box?Math.sin(t*10):0;arms.forEach((a,i)=>a.rotation.x=s.box?-1.2+(i?bx:-bx)*.5:0);head.rotation.x=s.eat?.6:0};
  g.scale.setScalar(sc||1.05);return g};
BUILD.kangYoung=()=>BUILD.kangaroo(.6);
BUILD.kangJoey=()=>{const g=G();const F='#c98a52';g.add(S('#b87a48',0,.05,0,.16,.1,.13));const h=G();h.position.set(0,.16,.02);h.add(S(F,0,0,0,.08,.08,.08));h.add(S('#f2dcb4',0,-.02,.07,.045,.04,.05));h.add(S('#2e2218',0,-.01,.12,.02,.015,.012));h.add(eye(.04,.025,.06,.018));h.add(eye(-.04,.025,.06,.018));for(const sd of[-1,1]){const e=S(F,sd*.04,.1,-.01,.025,.06,.018);e.rotation.z=-sd*.3;h.add(e)}g.add(h);g.userData.anim=t=>h.rotation.z=Math.sin(t*1.5)*.15;return g};
BUILD.koala=(sc,baby)=>{const g=G();const F='#9c9ca4',W='#eeebe6';const body=G();g.add(body);body.add(S(F,0,.25,0,.22,.25,.2));body.add(S(W,0,.22,.1,.14,.18,.1));
  for(const sd of[-1,1]){body.add(S(F,sd*.17,.3,.12,.06,.1,.06));body.add(S(F,sd*.13,.06,.1,.08,.06,.1))}
  const head=G();head.position.set(0,.55,.04);body.add(head);head.add(S(F,0,0,0,.2,.18,.18));for(const sd of[-1,1]){head.add(S(F,sd*.2,.1,-.02,.11,.11,.06));head.add(S(W,sd*.2,.1,.01,.08,.08,.03))}
  head.add(S('#2a2624',0,-.02,.17,.06,.08,.05));head.add(S('#ffffff',.02,.02,.21,.012,.02,.008,{noShadow:1}));const E=[eye(.09,.03,.14,.025),eye(-.09,.03,.14,.025)];E.forEach(e=>head.add(e));
  g.userData.anim=(t,s)=>{E.forEach(e=>e.scale.y=s.sleep?.12:1);head.rotation.z=s.sleep?.25:Math.sin(t*.8)*.06;body.position.y=Math.sin(t*1.5)*.006;head.rotation.x=s.eat?Math.sin(t*4)*.1:0};
  g.scale.setScalar(sc||1.1);return g};
BUILD.koalaYoung=()=>BUILD.koala(.55);
BUILD.koalaJoey=()=>{const g=G();g.add(S('#d8b8b0',0,.06,0,.07,.06,.09));g.add(S('#d8b8b0',0,.1,.08,.05));g.add(S('#c8a8a0',.03,.14,.08,.02));g.add(S('#c8a8a0',-.03,.14,.08,.02));g.scale.setScalar(1.4);return g};
BUILD.wombat=(sc)=>{const g=G();const F='#7d6449';const body=G();g.add(body);body.add(S(F,0,.26,0,.26,.24,.34));body.add(S('#6a5038',0,.26,-.3,.24,.22,.06));
  const legs=[];for(const sx of[-1,1])for(const sz of[-1,1]){const l=S('#5a4230',sx*.15,.07,sz*.18,.07,.08,.08);legs.push(l);body.add(l)}
  const head=G();head.position.set(0,.3,.34);body.add(head);head.add(S(F,0,0,0,.2,.17,.16));head.add(S('#2a2420',0,0,.15,.1,.065,.05));head.add(eye(.1,.06,.12,.024));head.add(eye(-.1,.06,.12,.024));for(const sd of[-1,1])head.add(S(F,sd*.12,.15,-.02,.05,.06,.03));
  g.userData.anim=(t,s)=>{body.rotation.z=s.walk?Math.sin(t*8)*.08:0;legs.forEach((l,i)=>l.position.y=.07+(s.walk?Math.max(0,Math.sin(t*8+i*1.6))*.04:0));head.rotation.x=s.eat?.3+Math.sin(t*5)*.08:0};g.scale.setScalar(sc||1);return g};
BUILD.wombYoung=()=>BUILD.wombat(.55);
BUILD.wombJoey=()=>{const g=G();g.add(S('#d8b0a0',0,.06,0,.08,.06,.1));g.add(S('#d8b0a0',0,.08,.09,.05));g.add(S('#2a2420',0,.08,.14,.02,.015,.01));g.scale.setScalar(1.4);return g};
BUILD.cubePoop=()=>{const g=G();for(let i=0;i<3;i++){const b=new T.Mesh(geo('cube',()=>new T.BoxGeometry(.08,.08,.08)),mat('#5a3e26'));b.position.set(i*.1-.1,.04,(i%2)*.06);b.rotation.y=i;b.castShadow=true;g.add(b)}return g};
BUILD.platypus=(sc,col)=>{const g=G();const F=col||'#6a4a30';const body=G();g.add(body);body.add(S(F,0,.1,0,.16,.09,.26));body.add(S('#8a6a4a',0,.07,.02,.13,.06,.2));
  body.add(S('#2e2e30',0,.1,.33,.1,.028,.11));body.add(S('#3a3a3c',0,.12,.25,.08,.04,.04));const tail=S('#4e3622',0,.08,-.32,.12,.03,.14);body.add(tail);
  for(const sx of[-1,1])for(const sz of[-1,1])body.add(S('#3a3030',sx*.15,.03,sz*.12,.06,.015,.06));body.add(eye(.07,.15,.2,.018));body.add(eye(-.07,.15,.2,.018));
  g.userData.anim=(t,s)=>{tail.rotation.x=Math.sin(t*(s.walk?8:2))*.2;body.rotation.y=s.walk?Math.sin(t*4)*.12:0};g.scale.setScalar(sc||1.25);return g};
BUILD.puggle=()=>BUILD.platypus(.6,'#c8a898');
BUILD.platEggs=()=>{const g=G();const n=new T.Mesh(new T.TorusGeometry(.12,.04,6,14),mat('#b89a6a'));n.rotation.x=Math.PI/2;n.position.y=.03;g.add(n);g.add(S('#f2e8d0',.04,.05,0,.035,.045,.035));g.add(S('#efe2c8',-.04,.05,.02,.035,.045,.035));g.scale.setScalar(1.5);return g};
BUILD.bat=(sc)=>{const g=G();const F='#3a2a22',M='#d8963a';const body=G();g.add(body);body.add(S(F,0,0,0,.09,.14,.08));body.add(S(M,0,.1,0,.1,.06,.09));
  const head=G();head.position.set(0,.2,.02);body.add(head);head.add(S(F,0,0,0,.08,.08,.08));head.add(S(F,0,-.02,.08,.04,.04,.06));head.add(S('#1a1210',0,-.01,.14,.015));head.add(eye(.04,.02,.06,.02));head.add(eye(-.04,.02,.06,.02));
  for(const sd of[-1,1]){const e=Co(F,.03,.07,sd*.05,.08,0,{},6);e.rotation.z=-sd*.3;head.add(e)}
  const folded=G(S('#2a1e18',.08,-.01,-.01,.05,.15,.07),S('#2a1e18',-.08,-.01,-.01,.05,.15,.07));body.add(folded);
  const W=[];for(const sd of[-1,1]){const p=G();p.position.set(sd*.06,.06,0);p.add(S('#2a1e18',sd*.3,-.02,0,.3,.012,.14,{side:1}));for(let k=0;k<3;k++)p.add(seg('#4a3428',[0,0,0],[sd*(.25+k*.12),.02,.12-k*.12],.008));p.userData.sd=sd;body.add(p);W.push(p)}
  g.userData.anim=(t,s)=>{const fly=!!s.fly;folded.visible=!fly;W.forEach(p=>{p.visible=fly;p.rotation.z=fly?Math.sin(t*9)*.6*p.userData.sd:0})};g.scale.setScalar(sc||1.5);return g};
BUILD.batYoung=()=>BUILD.bat(1);
BUILD.batBaby=()=>{const g=BUILD.bat(.7);return g};
BUILD.kooka=(sc)=>{const g=G();const W='#f2ead8',B='#7a5a3a';g.add(S(W,0,.22,0,.13,.15,.13));for(const sd of[-1,1]){g.add(S(B,sd*.12,.22,-.02,.05,.12,.12));g.add(S('#4a8ac8',sd*.13,.27,.05,.03,.04,.05))}
  const head=G();head.position.set(0,.4,.03);g.add(head);head.add(S(W,0,0,0,.11,.1,.11));head.add(S('#6a4a30',0,.07,-.02,.09,.04,.09));for(const sd of[-1,1])head.add(S('#5a4030',sd*.08,.01,.02,.05,.02,.06));
  head.add(eye(.075,.02,.06,.022));head.add(eye(-.075,.02,.06,.022));head.add(S('#2a2420',0,-.01,.13,.03,.025,.09));const lb=S('#e8d8b8',0,-.035,.13,.025,.014,.08);head.add(lb);
  const tail=G(S('#8a5a30',0,0,-.1,.045,.03,.12),S('#5a3a20',0,.005,-.06,.047,.032,.01),S('#5a3a20',0,.005,-.12,.047,.032,.01));tail.position.set(0,.14,-.08);tail.rotation.x=.4;g.add(tail);
  for(const sd of[-1,1])g.add(S('#6a6a6a',sd*.05,.05,.03,.02,.05,.02));
  g.userData.anim=(t,s)=>{const l=s.laugh?Math.abs(Math.sin(t*14)):0;lb.position.y=-.035-l*.03;head.rotation.x=s.laugh?-.4+Math.sin(t*7)*.2:Math.sin(t*1.3)*.05;tail.rotation.x=.4+(s.laugh?Math.sin(t*7)*.3:0)};g.scale.setScalar(sc||1.4);return g};
BUILD.kookaChick=()=>{const g=G();g.add(S('#c8c4bc',0,.12,0,.12));g.add(S('#2a2420',0,.14,.12,.025,.02,.06));g.add(eye(.05,.17,.09,.018));g.add(eye(-.05,.17,.09,.018));g.scale.setScalar(1.3);return g};
BUILD.kookaEggs=()=>{const g=G();g.add(S('#8a6a48',0,0,0,.14,.02,.14));g.add(S('#fbfaf4',.04,.05,0,.035,.045,.035));g.add(S('#f6f4ec',-.04,.05,.02,.035,.045,.035));g.add(S('#f8f6ee',0,.05,-.04,.035,.045,.035));g.scale.setScalar(1.5);return g};

BUILD.owl=()=>{const g=G();const B='#9a6a3e',C='#efe0c0',K='#d8c08a';g.add(Cy('#8a5a38',.32,.38,.55,0,.27,0));g.add(S('#c89a68',0,.55,0,.3,.02,.3));
  const o=G();o.position.y=.56;g.add(o);o.add(S(B,0,.42,0,.36,.42,.32));o.add(S('#e9d6b0',0,.36,.16,.25,.3,.2));for(let i=0;i<3;i++)o.add(S('#b08a5a',0,.24+i*.1,.33,.05,.012,.01));
  o.add(S(C,0,.62,.16,.28,.2,.15));const E=[];for(const sd of[-1,1]){const e=G();e.position.set(sd*.12,.64,.28);e.add(S('#ffffff',0,0,0,.09,.09,.05));e.add(S('#1e1712',0,0,.04,.05,.05,.02));e.add(S('#ffffff',.018,.02,.06,.014,.014,.005,{noShadow:1}));const r=new T.Mesh(geo('gl',()=>new T.TorusGeometry(.1,.012,6,18)),mat('#5a3a20'));r.position.z=.05;e.add(r);o.add(e);E.push(e);
    const tf=Co(B,.06,.16,sd*.22,.82,.02,0,6);tf.rotation.z=-sd*.4;o.add(tf);o.add(S(B,sd*.34,.36,-.02,.09,.28,.2))}
  o.add(seg('#5a3a20',[-.03,.65,.33],[.03,.65,.33],.008));o.add(S('#e8a53a',0,.55,.32,.04,.055,.04));o.add(S('#e8a53a',.1,.02,.12,.06,.03,.08));o.add(S('#e8a53a',-.1,.02,.12,.06,.03,.08));
  o.add(Cy(K,.34,.36,.03,0,.86,0,{},20));o.add(S(K,0,.88,0,.2,.15,.2));o.add(Cy('#7a5230',.205,.205,.05,0,.9,0,{},20));
  let bt=2;g.userData.anim=(t,s,dt)=>{o.rotation.z=Math.sin(t*1.2)*.04;bt-=dt||.016;const bl=bt<0;if(bt<-.13)bt=2+Math.random()*3;E.forEach(e=>e.scale.y=bl?.1:1);o.rotation.y=s.look||0};return g};
/* 탐험대원 */
const LOOK={skin:['#f8d8b8','#eab890','#c8906a'],hair:['#5a3420','#24201c','#d0702e','#e8c070'],cloth:['#4a7ac8','#e89a3a','#5cae5a','#e07a9a']};W.LOOK=LOOK;
function torusArc(col,r,t,arc){const m=new T.Mesh(new T.TorusGeometry(r,t,6,14,arc),mat(col));return m}
function hood(col){return S(col,0,.24,-.04,.45,.34,.45)}
const HATS={
  none:()=>null,
  safari:()=>{const K='#e6cc8a';const h=G(Cy(K,.54,.54,.03,0,.3,0,{},24),S(K,0,.33,0,.35,.25,.35),Cy('#7a5230',.355,.355,.05,0,.33,0,{},24),S('#6cc04a',.3,.38,.14,.06,.02,.09));h.children[0].rotation.x=-.12;return h},
  flower:()=>{const h=G();const r=new T.Mesh(new T.TorusGeometry(.37,.025,6,24),mat('#5aa040'));r.rotation.x=Math.PI/2-.25;r.position.y=.25;h.add(r);const C=['#ff8ab0','#ffd84a','#ffffff','#ff9a40','#b89aff'];for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const f=G();const x=Math.cos(a)*.37,z=Math.sin(a)*.37,y=.25+Math.sin(a)*.09;for(let p=0;p<5;p++){const b=p/5*Math.PI*2;f.add(S(C[i%5],Math.cos(b)*.045,0,Math.sin(b)*.045,.04,.02,.04))}f.add(S('#ffe070',0,.01,0,.025));f.position.set(x,y,z);f.rotation.x=-.3;h.add(f)}return h},
  frog:()=>{const C='#7cc95a';const h=G(hood(C));for(const sd of[-1,1]){h.add(S(C,sd*.17,.52,.08,.11));h.add(S('#ffffff',sd*.17,.55,.15,.07,.07,.05));h.add(S('#1e1712',sd*.17,.56,.2,.04,.045,.02))}h.add(S('#f4a0a0',.28,.3,.3,.05,.03,.02));h.add(S('#f4a0a0',-.28,.3,.3,.05,.03,.02));return h},
  squirrel:()=>{const C='#c47a3c';const h=G(hood(C));for(const sd of[-1,1]){h.add(S(C,sd*.27,.52,-.02,.1,.13,.06));h.add(S('#f2b0a0',sd*.27,.52,.02,.06,.08,.03))}for(let i=0;i<3;i++)h.add(S(i%2?'#f3e2c2':'#5a3420',(i-1)*.07,.56,-.1,.025,.03,.28));return h},
  ladybug:()=>{const h=G(hood('#e8403a'));h.add(S('#1e1712',0,.5,-.04,.02,.03,.42));[[.18,.45,.1],[-.18,.45,.1],[.25,.3,-.15],[-.25,.3,-.15],[.12,.5,-.25],[-.12,.5,-.25]].forEach(([x,y,z])=>h.add(S('#1e1712',x,y,z,.07,.05,.07)));for(const sd of[-1,1]){h.add(tube('#1e1712',[[sd*.08,.55,.15],[sd*.14,.72,.2],[sd*.2,.8,.15]],.012));h.add(S('#1e1712',sd*.2,.8,.15,.035))}return h},
  beetle:()=>{const C='#6b3519';const h=G(hood(C));h.add(tube(C,[[0,.5,.15],[0,.62,.3],[0,.82,.36],[0,.98,.3]],.05));h.add(tube(C,[[0,.98,.3],[-.07,1.06,.26]],.03));h.add(tube(C,[[0,.98,.3],[.07,1.06,.26]],.03));h.add(S('#ffffff',.15,.45,.15,.06,.02,.12,{op:.4,noShadow:1}));return h},
  owl:()=>{const C='#9a6a3e';const h=G(hood(C));for(const sd of[-1,1]){const t=Co(C,.08,.22,sd*.25,.6,0,{},6);t.rotation.z=-sd*.4;h.add(t);h.add(S('#ffffff',sd*.14,.42,.33,.08,.08,.04));h.add(S('#e8a53a',sd*.14,.42,.36,.045,.045,.02))}h.add(S('#e8a53a',0,.33,.38,.035,.05,.03));return h}};
W.HATS=HATS;
const ANIMALS={
 bear:{n:'반달가슴곰',fur:'#43352c',light:'#e9d4b0',d:'가슴에 하얀 반달 무늬가 있어요. 지리산에서 다시 살아가고 있는 귀한 친구예요.'},
 otter:{n:'수달',fur:'#8a5e3a',light:'#eadbbe',d:'헤엄치기 선수! 물갈퀴 발로 강에서 물고기를 잡아요. 천연기념물이에요.'},
 deer:{n:'고라니',fur:'#c99a62',light:'#f2e4cc',d:'뿔 대신 귀여운 송곳니가 있어요. 우리나라에 특히 많이 사는 사슴이에요.'},
 raccoon:{n:'너구리',fur:'#9a8a72',light:'#ece2cc',d:'눈 주위에 까만 무늬가 있어요. 개과 동물이고 겨울엔 푹 쉬어요.'},
 rabbit:{n:'산토끼',fur:'#c9b08a',light:'#f6ecdc',d:'긴 귀로 소리를 잘 들어요. 뒷다리가 튼튼해서 깡충깡충 빨라요.'},
 cat:{n:'삵',fur:'#d39c5c',light:'#f6e8d0',d:'우리나라 야생 고양이! 몸에 점무늬가 있고 이마에 줄무늬가 있어요.'}};
W.ANIMALS=ANIMALS;
function animalHead(head,sp,hood,body){const A=ANIMALS[sp];const F=A.fur,Lt=A.light;
  const HR={bear:[.46,.36,.4],deer:[.32,.38,.36],otter:[.45,.31,.38],raccoon:[.38,.36,.37],rabbit:[.35,.37,.35],cat:[.4,.33,.37]}[sp];head.userData.hr=HR;
  head.add(S(F,0,0,0,HR[0],HR[1],HR[2]));
  if(sp==='bear'){for(const sd of[-1,1])head.add(S(F,sd*.22,-.13,.1,.21,.17,.22))}
  if(sp==='deer'){head.add(S(F,0,.12,-.04,.28,.24,.3))}
  if(sp==='otter'){for(const sd of[-1,1])head.add(S(Lt,sd*.17,-.1,.24,.14,.1,.1))}
  if(sp==='raccoon'){for(const sd of[-1,1]){const r=S(F,sd*.34,-.12,.06,.16,.08,.11);r.rotation.z=-sd*.3;head.add(r);const r2=S('#d8cbb0',sd*.45,-.17,.07,.07,.045,.06);r2.rotation.z=-sd*.4;head.add(r2)}}
  if(sp==='rabbit'){for(const sd of[-1,1])head.add(S(F,sd*.15,-.15,.08,.2,.19,.21))}
  if(sp==='cat'){for(const sd of[-1,1]){const r=S(F,sd*.32,-.16,.07,.14,.065,.1);r.rotation.z=-sd*.55;head.add(r);const r2=S(Lt,sd*.4,-.22,.09,.06,.04,.05);r2.rotation.z=-sd*.6;head.add(r2)}head.add(S(F,0,.14,-.02,.36,.2,.32))}
  const ears=G();head.add(ears);
  if(sp==='bear'){for(const sd of[-1,1]){ears.add(S(F,sd*.3,.3,-.04,.13,.13,.07));ears.add(S('#7a6050',sd*.3,.3,.0,.075,.075,.03))}head.add(S(Lt,0,-.12,.33,.19,.14,.16));head.userData.mu=[-.12,.33,.14,.16];head.add(S('#1a1410',0,-.03,.48,.07,.05,.045));head.userData.mz=.48;
    body.add(S(F,0,.47,-.17,.07))}
  if(sp==='otter'){for(const sd of[-1,1])ears.add(S(F,sd*.36,.14,-.06,.07,.07,.05));head.add(S(Lt,0,-.12,.31,.25,.14,.15));head.userData.mu=[-.12,.31,.14,.15];head.add(S('#3a2416',0,-.04,.45,.08,.05,.045));head.userData.mz=.45;for(const sd of[-1,1])for(let k=0;k<3;k++)head.add(S('#5a3a22',sd*(.1+k*.04),-.1-k*.02,.4,.012,.012,.01,{noShadow:1}));
    [[.36,-.24,.09],[.3,-.36,.08],[.24,-.47,.065],[.19,-.56,.05],[.15,-.63,.035]].forEach(([y,z,r])=>body.add(S(F,0,y,z,r,r*.9,r*1.3)))}
  if(sp==='deer'){for(const sd of[-1,1]){const e=S(F,sd*.33,.3,-.04,.08,.16,.06);e.rotation.z=-sd*.6;ears.add(e);const i=S('#f2c8b8',sd*.335,.3,-.01,.05,.11,.02);i.rotation.z=-sd*.6;ears.add(i)}head.add(S(Lt,0,-.15,.33,.15,.13,.21));head.userData.mu=[-.15,.33,.13,.21];head.add(S('#1a1410',0,-.08,.53,.065,.045,.045));head.userData.mz=.52;
    for(const sd of[-1,1]){const f=Co('#ffffff',.018,.07,sd*.06,-.24,.37,{},6);f.rotation.x=Math.PI;head.add(f)}body.add(S(Lt,0,.5,-.17,.05,.06,.04))}
  if(sp==='raccoon'){for(const sd of[-1,1]){ears.add(S('#4a3a2e',sd*.28,.3,-.06,.1,.1,.06));const mk=S('#4a3a2e',sd*.16,-.03,.33,.12,.075,.05);mk.rotation.z=sd*.45;head.add(mk)}head.add(S(Lt,0,-.13,.33,.15,.11,.17));head.userData.mu=[-.13,.33,.11,.17];head.add(S('#1a1410',0,-.07,.5,.055,.04,.04));head.userData.mz=.48;head.add(S(Lt,0,.14,.35,.06,.05,.03));
    const t=G();[[0,.42,-.2,.1],[0,.36,-.34,.12],[0,.32,-.47,.11]].forEach(([x,y,z,r],i)=>t.add(S(i==2?'#3a2e26':F,x,y,z,r,r,r*1.2)));body.add(t)}
  if(sp==='rabbit'){for(const sd of[-1,1]){const e=G();e.position.set(sd*.15,.32,-.04);e.rotation.z=-sd*.18;e.add(S(F,0,.24,0,.085,.26,.06));e.add(S('#f4b8b8',0,.24,.03,.05,.19,.02));ears.add(e)}head.add(S(Lt,0,-.13,.3,.15,.12,.12));head.userData.mu=[-.13,.3,.12,.12];head.add(S('#f08a9a',0,-.07,.41,.04,.03,.03));head.add(S('#ffffff',0,-.17,.39,.035,.03,.02));body.add(S('#ffffff',0,.5,-.18,.09))}
  if(sp==='cat'){for(const sd of[-1,1]){const e=Co(F,.12,.2,sd*.27,.34,-.04,{},4);e.rotation.z=-sd*.3;e.rotation.y=Math.PI/4;ears.add(e)}head.add(S(Lt,0,-.12,.32,.16,.11,.13));head.userData.mu=[-.12,.32,.11,.13];head.add(S('#e88a8a',0,-.06,.445,.04,.03,.03));head.userData.mz=.44;
    [[-.08,.22,.35],[.08,.22,.35]].forEach(([x,y,z])=>{const s=S('#5a3a1e',x,y,z,.025,.09,.02);head.add(s)});[[.3,.05,.24],[-.3,.05,.24],[.22,.18,.28],[-.22,.18,.28]].forEach(([x,y,z])=>head.add(S('#6a4428',x,y,z,.035,.03,.02)));
    const t=G();for(let i=0;i<5;i++)t.add(S(i%2?'#5a3a1e':F,0,.42+i*.03,-.2-i*.08,.06,.06,.06));body.add(t)}
  ears.visible=!hood;return A}
W.look={sp:'rabbit',cloth:0,hat:'safari'};
const PROP={
 bear:{sc:1.38,head:[1.1,1.02,1.04],legL:.62,bodyW:2.2,bodyH:1.35,neck:-.03,eye:.68,ex:.19,ey:.05,eyeRot:0,blush:.3,arm:1.7,face:{eye:'half',mouth:'smile'},feet:'bigboot'},
 deer:{sc:1.15,head:[.74,.76,.76],legL:1.85,bodyW:.66,bodyH:1.12,neck:.14,eye:1.3,ex:.15,ey:.07,eyeRot:0,blush:.24,arm:.85,face:{eye:'normal',mouth:'o'},feet:'hoof'},
 otter:{sc:.95,head:[1.05,.92,1.0],legL:.42,bodyW:.92,bodyH:1.75,neck:-.05,eye:.78,ex:.12,ey:.05,eyeRot:0,blush:.27,arm:.9,face:{eye:'normal',mouth:'teeth'},feet:'web'},
 raccoon:{sc:.82,head:[1.12,.98,1.0],legL:.55,bodyW:1.45,bodyH:.98,neck:-.02,eye:.95,ex:.15,ey:0,eyeRot:0,blush:.27,arm:1.1,face:{eye:'normal',mouth:'smirk'},feet:'sneaker'},
 rabbit:{sc:.66,head:[1.18,1.18,1.12],legL:.85,bodyW:1.02,bodyH:.92,neck:0,eye:1.32,ex:.16,ey:-.02,eyeRot:0,blush:.25,arm:.9,face:{eye:'normal',mouth:'open'},feet:'boot'},
 cat:{sc:.86,head:[.92,.9,.94],legL:1.2,bodyW:.74,bodyH:1.1,neck:.02,eye:1.12,ex:.16,ey:.03,eyeRot:.32,blush:.25,arm:.9,face:{eye:'half',mouth:'cat'},feet:'catboot'}};
W.PROP=PROP;
const dk=(c,k)=>new T.Color(c).multiplyScalar(k||.78).getStyle();
function outfit(sp,add,col,F,Lt){const CL=col;
  if(sp==='bear'){add(S(F,0,.6,0,.2,.23,.17));add(S(Lt,0,.58,.045,.15,.18,.135));add(S('#f4f0e6',-.045,.75,.115,.05,.014,.02).rotateZ(.5));add(S('#f4f0e6',.045,.75,.115,.05,.014,.02).rotateZ(-.5));
    for(const sd of[-1,1]){const v=S(CL,sd*.12,.64,-.01,.115,.21,.165);v.rotation.y=sd*.25;add(v);add(S('#ffd23a',sd*.1,.7,.135,.012))}add(S(CL,0,.64,-.07,.19,.2,.11));add(S('#7a5a3a',0,.45,0,.19,.1,.155))}
  if(sp==='deer'){add(S(CL,0,.64,0,.19,.19,.155));for(const sd of[-1,1]){const c=Co('#ffffff',.05,.07,sd*.05,.81,.12,{},3);c.rotation.set(Math.PI/2+.3,0,sd*.4);add(c)}for(let i=0;i<3;i++)add(S('#ffffff',0,.74-i*.06,.155,.012));
    const sc=new T.Mesh(new T.TorusGeometry(.11,.035,8,18),mat('#e8503a'));sc.rotation.x=Math.PI/2;sc.position.set(0,.83,0);add(sc);add(S('#e8503a',.06,.77,.1,.03,.07,.02));add(S('#d8c49a',0,.47,0,.19,.12,.16))}
  if(sp==='otter'){add(S(CL,0,.58,0,.19,.27,.155));for(let i=0;i<3;i++){const y=.5+i*.1,k=Math.sqrt(Math.max(0,1-((y-.58)/.27)**2));add(S('#ffffff',0,y,0,.19*k+.004,.014,.155*k+.004))}add(S(Lt,0,.68,.1,.12,.12,.07))}
  if(sp==='raccoon'){add(S(CL,0,.62,0,.21,.23,.17));add(S(dk(CL),0,.53,.155,.12,.05,.02));for(const sd of[-1,1])add(seg('#ffffff',[sd*.04,.8,.15],[sd*.05,.68,.165],.008));add(S(CL,0,.82,-.12,.17,.09,.11));add(S('#5a5a6a',0,.45,0,.19,.11,.16))}
  if(sp==='rabbit'){add(S(CL,0,.47,0,.19,.12,.16));add(S('#fff6e0',0,.64,0,.19,.19,.155));add(S(CL,0,.62,.085,.14,.14,.08));add(S(dk(CL,.8),0,.6,.16,.06,.04,.01));for(const sd of[-1,1])add(seg(CL,[sd*.09,.72,.1],[sd*.12,.81,0],.022));
    const ker=Co('#e8503a',.13,.15,0,.79,.11,{},3);ker.rotation.set(Math.PI,0,0);ker.scale.z=.35;add(ker)}
  if(sp==='cat'){add(S(CL,0,.64,0,.2,.2,.16));add(S('#5a3a1e',0,.53,0,.205,.03,.167));add(S('#e8c040',0,.53,.165,.03,.025,.01));for(const sd of[-1,1]){add(S(dk(CL),sd*.1,.63,.15,.05,.04,.015));const lp=S(dk(CL,.9),sd*.06,.78,.13,.05,.06,.02);lp.rotation.z=sd*.5;add(lp)}add(S(Lt,0,.78,.12,.05,.05,.03));add(S('#6a5a3a',0,.46,0,.19,.11,.16))}}
function foot(kind,SK,col){const f=G();
  if(kind==='bigboot'){f.add(S('#7a4a2a',0,-.25,.03,.1,.12,.12));f.add(S('#4a2a18',0,-.35,.04,.105,.03,.14))}
  else if(kind==='hoof'){f.add(Cy('#3a2a1e',.045,.055,.08,0,-.33,.01))}
  else if(kind==='web'){f.add(S(dk(SK,.75),0,-.35,.06,.09,.03,.12));for(const sd of[-1,0,1])f.add(S(dk(SK,.75),sd*.05,-.36,.15,.025,.02,.035))}
  else if(kind==='sneaker'){f.add(S('#ffffff',0,-.3,.03,.085,.075,.11));f.add(S(col,0,-.29,.04,.087,.03,.08));f.add(S('#d8d8d8',0,-.36,.04,.09,.02,.12))}
  else if(kind==='catboot'){f.add(S('#8a5a30',0,-.29,.02,.07,.08,.09));f.add(S('#5a3a1e',0,-.36,.03,.075,.02,.1))}
  else{f.add(S('#f6c62e',0,-.27,.02,.085,.1,.1));f.add(S('#d8a218',0,-.36,.035,.09,.025,.12))}return f}
function face(hs,P,sp,hr){const k=P.eye;const F={eyes:{},mouth:{}};const mz=(hs.userData.mz||.465)-.06;const lid=ANIMALS[sp].fur;
  const eyeN=[],eyeH=[],lids=[];
  for(const sd of[-1,1]){const ex=P.ex,ey=P.ey;const z=Math.sqrt(Math.max(.01,1-(ex/hr[0])**2-(ey/hr[1])**2))*hr[2]-.02;const ry=sd*Math.asin(Math.min(.9,ex/hr[0]))*.9;
    const e=G(S('#1a120c',0,0,0,.062*k,.085*k*(P.eyeRot?.8:1),.03),S('#ffffff',.02*sd*k,.03*k,.025,.024*k,.03*k,.01,{noShadow:1}),S('#ffffff',-.018*sd*k,-.035*k,.025,.012*k,.014*k,.008,{noShadow:1}));e.position.set(sd*ex,ey,z);e.rotation.y=ry;e.rotation.z=-sd*P.eyeRot;hs.add(e);eyeN.push(e);
    const lp=S(lid,0,.035*k,.0,.075*k,.05*k,.04);lp.position.set(sd*ex,ey+.04*k,z+.012);lp.rotation.y=ry;lp.rotation.z=-sd*P.eyeRot;hs.add(lp);lids.push(lp);
    const h=torusArc('#1a120c',.045*k,.011,Math.PI);h.position.set(sd*ex,ey-.01,z+.01);h.rotation.y=ry;hs.add(h);eyeH.push(h);
    if(sp==='deer'||sp==='rabbit'){for(let q=0;q<2;q++)hs.add(seg('#1a120c',[sd*(ex+.03*k),ey+.06*k,z],[sd*(ex+.075*k),ey+(.1-q*.03)*k,z-.01],.006))}
    const bz=Math.sqrt(Math.max(.01,1-(P.blush/hr[0])**2-(.1/hr[1])**2))*hr[2];hs.add(S('#f6a0a0',sd*P.blush,-.1,Math.max(bz,.2),.065,.035,.02,{op:.7,noShadow:1}))}
  const mu=hs.userData.mu||[-.13,.3,.12,.12];const my=mu[0]-mu[2]*.55;const mz2=mu[1]+mu[3]*Math.sqrt(1-.3025)+.004;const M={};
  M.smile=torusArc('#5a2a1a',.03,.008,Math.PI);M.smile.rotation.z=Math.PI;M.smile.position.set(0,my,mz2);
  M.open=G(S('#7a2a22',0,0,0,.05,.04,.015),S('#f08a9a',0,-.018,.008,.03,.015,.01));M.open.position.set(0,my-.01,mz2);
  M.teeth=G(S('#7a2a22',0,0,0,.065,.038,.015),S('#ffffff',0,.02,.008,.045,.012,.01));M.teeth.position.set(0,my-.01,mz2);
  M.o=S('#7a2a22',0,my-.005,mz2,.018,.022,.01);
  M.smirk=torusArc('#5a2a1a',.03,.008,Math.PI*.8);M.smirk.rotation.z=Math.PI*1.05;M.smirk.position.set(.025,my+.005,mz2);
  M.cat=G();for(const sd of[-1,1]){const a=torusArc('#5a2a1a',.018,.007,Math.PI);a.rotation.z=Math.PI;a.position.set(sd*.018,0,0);M.cat.add(a)}M.cat.position.set(0,my+.01,mz2);
  for(const m in M){hs.add(M[m]);M[m].visible=false}
  let cur='';const set=(eye,mouth,blink)=>{const key=eye+mouth+blink;if(key===cur)return;cur=key;const closed=blink||eye==='happy';eyeN.forEach(e=>{e.visible=!closed;e.scale.setScalar(eye==='wide'?1.18:1);e.scale.y=eye==='sleepy'?.15:(eye==='wide'?1.18:1)});eyeH.forEach(h=>{h.visible=eye==='happy';h.rotation.z=0});
    if(blink&&eye!=='happy'){eyeN.forEach(e=>{e.visible=true;e.scale.y=.12})}lids.forEach(l=>l.visible=eye==='half'&&!blink);for(const m in M)M[m].visible=m===mouth};
  return set}
BUILD.player=()=>{const L=Object.assign({sp:'rabbit',cloth:0,hat:'safari'},W.look||{});if(!ANIMALS[L.sp])L.sp='rabbit';const AN=ANIMALS[L.sp],P=PROP[L.sp];const SK=AN.fur,CL=LOOK.cloth[L.cloth];
  const g=G();const all=G();g.add(all);const legs=[],arms=[];const AR=P.arm||1;
  for(const sd of[-1,1]){const p=G();p.position.set(sd*.1*Math.min(1.5,P.bodyW),.42,0);p.add(Cy(SK,.055*AR,.05*AR,.2,0,-.1,0));const ft=foot(P.feet,SK,CL);ft.scale.set(Math.max(1,AR*.85),1/P.legL,Math.max(1,AR*.85));ft.position.y=-.2*(P.legL-1)/P.legL;p.add(ft);p.scale.y=P.legL;all.add(p);legs.push(p)}
  all.position.y=.2*(P.legL-1);
  const tor=G();tor.position.y=.42;tor.scale.set(P.bodyW,P.bodyH,P.bodyW);all.add(tor);const ty=-.42;
  const add=m=>{m.position.y+=ty;tor.add(m);return m};outfit(L.sp,add,CL,SK,AN.light);
  const sleeve=L.sp==='otter'?SK:L.sp==='bear'?SK:L.sp==='rabbit'?'#fff6e0':CL;
  for(const sd of[-1,1]){const p=G();p.position.set(sd*.21,.76+ty,0);p.add(S(sleeve,0,-.03,0,.065,.075,.065));p.add(Cy(SK,.042,.042,.17,0,-.14,0));p.add(S(SK,0,-.24,0,.055));p.scale.set(AR/P.bodyW,1/P.bodyH,AR/P.bodyW);tor.add(p);arms.push(p)}
  const mag=G();mag.add(Cy('#7a4a2a',.018,.018,.18,0,-.06,0));const ring=new T.Mesh(geo('mg',()=>new T.TorusGeometry(.08,.016,8,20)),mat('#c8a050'));ring.position.y=.1;mag.add(ring);const lens=new T.Mesh(geo('ml',()=>new T.CircleGeometry(.075,18)),mat('#c8eaff',{op:.5,side:1}));lens.position.y=.1;mag.add(lens);mag.position.set(.0,-.3,.06);mag.visible=false;arms[1].add(mag);
  const BG={bear:['#5a7a3a',1.25],deer:['#a87a4a',.8],otter:['#3a8ac8',.85],raccoon:['#d8783a',1],rabbit:['#d8783a',.9],cat:['#7a5a3a',.85]}[L.sp];
  const bag=G(S(BG[0],0,.68,-.19,.16,.18,.1),S(dk(BG[0]),0,.78,-.25,.145,.07,.05),S('#6cc04a',0,.66,-.29,.045,.035,.012),S('#ffd23a',.0,.73,-.29,.02,.02,.01));bag.position.y=ty;bag.scale.set(BG[1]/P.bodyW,BG[1]/P.bodyH,BG[1]/P.bodyW);tor.add(bag);
  if(L.sp==='rabbit'||L.sp==='raccoon'){bag.add(seg('#9a6a3a',[.1,.6,-.22],[.24,1.45,-.32],.015));const nr=new T.Mesh(geo('nr',()=>new T.TorusGeometry(.13,.012,6,18)),mat('#9a6a3a'));nr.position.set(.26,1.57,-.33);nr.rotation.y=.4;bag.add(nr);bag.add(S('#ffffff',.26,1.52,-.33,.12,.12,.06,{op:.35,noShadow:1}))}
  const tailG=G();tailG.position.y=ty+(L.sp==='otter'?.14:0);tor.add(tailG);if(P.neck>.1){const ny=.42+.41*P.bodyH+P.neck/2+.02;all.add(Cy(SK,.1,.13,P.neck+.22,0,ny,0));all.add(S(AN.light,0,ny,.07,.07,.12,.06))}
  const head=G();const hy=.42+.41*P.bodyH+.33*P.head[1]+P.neck;g.userData.head=head;head.position.y=hy;all.add(head);const hs=G();hs.scale.set(...P.head);head.add(hs);
  const hood=['frog','squirrel','ladybug','beetle','owl'].includes(L.hat);animalHead(hs,L.sp,hood,tailG);const hr=hs.userData.hr||[.42,.39,.4];
  if(L.sp==='otter'&&!hood){for(const sd of[-1,1]){const r=new T.Mesh(geo('gg',()=>new T.TorusGeometry(.07,.018,8,18)),mat('#3a8ac8'));r.position.set(sd*.1,.22,hr[2]*.86);r.rotation.x=-.5;hs.add(r);hs.add(S('#bfe6ff',sd*.1,.22,hr[2]*.86,.06,.06,.015,{op:.6,noShadow:1}))}{const k=Math.sqrt(Math.max(.05,1-(.22/hr[1])**2));const bd=new T.Mesh(geo('band',()=>new T.TorusGeometry(1,.02,6,32)),mat('#3a8ac8'));bd.rotation.x=Math.PI/2;bd.scale.set(hr[0]*k+.012,hr[2]*k+.012,1);bd.position.y=.22;hs.add(bd)}}
  const setFace=face(hs,P,L.sp,hr);
  const hat=HATS[L.hat]&&HATS[L.hat]();if(hat){hs.add(hat);if(!hood&&L.hat==='safari')hat.position.y=.06}
  g.scale.setScalar(P.sc);g.userData.P=P;
  let bt=3,happyT=0;g.userData.anim=(t,s,dt)=>{const sp=12/Math.sqrt(P.legL);const w=s.walk&&!s.swim?Math.sin(t*sp):0;legs[0].rotation.x=w*.75;legs[1].rotation.x=-w*.75;arms[0].rotation.x=-w*.7;arms[1].rotation.x=s.inspect?-1.6:w*.7;mag.visible=!!s.inspect;
    if(s.swim){const m=s.walk;const k=t*(m?3.2:1.6);legs[0].rotation.x=Math.sin(t*(m?11:4))*(m?.45:.2);legs[1].rotation.x=-Math.sin(t*(m?11:4))*(m?.45:.2);
      if(m){arms[0].rotation.x=-2.6+Math.sin(k)*.9;arms[1].rotation.x=-2.6+Math.sin(k)*.9;arms[0].rotation.z=-.4-Math.cos(k)*.5;arms[1].rotation.z=.4+Math.cos(k)*.5}else{arms[0].rotation.x=-.4+Math.sin(k)*.3;arms[1].rotation.x=-.4-Math.sin(k)*.3;arms[0].rotation.z=-.9+Math.sin(k*1.3)*.25;arms[1].rotation.z=.9-Math.sin(k*1.3)*.25}
      head.rotation.x=m?-.9:-.15;head.position.y=hy;bag.rotation.x=0;tailG.rotation.y=Math.sin(t*4)*.3;bt-=dt||.016;const bl2=bt<0;if(bt<-.12)bt=2+Math.random()*3;setFace(s.happy?'happy':s.inspect?'wide':P.face.eye,s.happy?'open':s.inspect?'o':P.face.mouth,bl2);mag.visible=!!s.inspect;if(s.inspect)arms[1].rotation.x=-2.2;return}
    head.rotation.x=0;arms[0].rotation.z=0;arms[1].rotation.z=0;
    const bob=s.walk?Math.abs(Math.sin(t*sp))*.05:Math.sin(t*2)*.008;head.position.y=hy+bob;head.rotation.z=s.inspect?.15:Math.sin(t*1.1)*.03;bag.rotation.x=s.walk?Math.sin(t*sp)*.05:0;tailG.rotation.y=Math.sin(t*(s.walk?10:2.5))*.18;
    bt-=dt||.016;const bl=bt<0&&!s.expr;if(bt<-.12)bt=2+Math.random()*3;
    const ex=s.expr||(s.inspect?'surprise':s.happy?'happy':null);const F=P.face;
    if(ex==='happy')setFace('happy','open',false);else if(ex==='surprise')setFace('wide','o',false);else if(ex==='sleepy')setFace('sleepy','smile',false);else setFace(F.eye,F.mouth,bl);
    arms[0].rotation.z=s.rake?Math.sin(t*14)*.5-.4:(s.wave||ex==='happy'?-2.6+Math.sin(t*10)*.3:0)};
  g.userData.anim(0,{},0);return g};
const OLC={};function olMat(col){const k=col;if(OLC[k])return OLC[k];const c=new T.Color(col);const hsl={};c.getHSL(hsl);c.setHSL(hsl.h,Math.min(1,hsl.s*1.1),Math.max(.06,hsl.l*.32));const m=bend(new T.MeshBasicMaterial({color:c,side:T.BackSide}));OLC[k]=m;return m}

/* 스티커: 화면에서 일정한 두께의 하얀 테두리 + 바깥 얇은 선 */
const STKM={};function stkMat(col,k,mx){const key=col+k+mx;if(STKM[key])return STKM[key];const m=new T.MeshBasicMaterial({color:new T.Color(col),side:T.BackSide});
  m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec3 nv=normalize(normalMatrix*normal);mvPosition.xyz+=nv*min('+mx+',' +k+'*(-mvPosition.z));\nmvPosition.y-=mvPosition.z*mvPosition.z*'+BEND.toFixed(5)+';\ngl_Position=projectionMatrix*mvPosition;')};m.customProgramCacheKey=()=>'stk'+k+mx;STKM[key]=m;return m}
function sticker(g,k,mx,minSz){const list=[];g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&!o.userData.ol&&!o.userData.stk&&o.material&&!Array.isArray(o.material)&&!o.material.transparent&&o.castShadow!==false){const sc=new T.Vector3();o.getWorldScale(sc);const bs=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere);if(Math.min(sc.x,sc.y,sc.z)*bs.radius<(minSz||.02))return;list.push(o)}});
  for(const o of list){for(const [col,kk,mm] of [['#4a3626',k*1.55,mx*1.5],['#fffdf6',k,mx]]){const m=new T.Mesh(o.geometry,stkMat(col,kk.toFixed(4),mm.toFixed(3)));m.userData.stk=1;m.userData.ol=1;m.castShadow=false;m.raycast=()=>{};m.frustumCulled=false;o.add(m)}}}
function stickerScene(){for(const tr of TREES)sticker(tr,.0035,.09,.1);SC.children.filter(o=>o.userData&&o.userData.bush).forEach(b=>sticker(b,.0035,.08,.1));if(oakG)sticker(oakG,.0035,.12,.2)}
function outline(g,th){if(FELT||PAPER||FLATB)return;if(STY==='sticker'){sticker(g,th>.01?.0065:.0055,.06,.012);return}const list=[];g.traverse(o=>{if(o.isMesh&&!o.userData.ol&&o.material&&!o.material.transparent&&o.castShadow!==false){const sc=new T.Vector3();o.getWorldScale(sc);const sz=Math.min(sc.x,sc.y,sc.z)*(o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere)).radius;if(sz<.012)return;list.push([o,sz])}});
  for(const [o,sz] of list){const m=new T.Mesh(o.geometry,olMat('#'+o.material.color.getHexString()));const k=1+Math.min(.35,th/Math.max(sz,.02));m.scale.setScalar(k);m.userData.ol=1;m.castShadow=false;m.raycast=()=>{};o.add(m)}}
function model(key){RIM=true;const f=BUILD[key];let g;try{g=f?f():G(S('#ff00ff',0,.1,0,.1))}finally{RIM=false}g.updateMatrixWorld(true);outline(g,key==='player'||key==='owl'?.014:.008);g.traverse(o=>{if(o.isMesh)o.castShadow=o.castShadow});g.userData.key=key;if(FELT&&key!=='timeMachine'&&key!=='chest'&&!/trash|ring/.test(key))fuzz(g,.012,75,.03);if(STY==='night'&&!['player','owl'].includes(key))g.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive&&!o.userData.ol){const m=o.material.clone();m.onBeforeCompile=o.material.onBeforeCompile;m.customProgramCacheKey=o.material.customProgramCacheKey;m.emissive=m.color.clone().multiplyScalar(.9);o.material=m}});if(!g.userData.anim)g.userData.anim=()=>{};else if(FELT){const a0=g.userData.anim;g.userData.anim=(t,st,dt)=>a0(Math.floor(t*12)/12,st,dt)}return g}

/* 펠트 털 층(쉘) */
const SHM={};const SHN=4;
function shellMat(col,lv,len,fq){const k=col+'|'+lv+'|'+len+'|'+fq;if(SHM[k])return SHM[k];const c=new T.Color(col);c.offsetHSL(0,-.04,.025*lv);const m=new T.MeshToonMaterial({color:c,gradientMap:grad,depthWrite:false});const off=(len*lv/SHN).toFixed(4),thr=(.3+lv*.13).toFixed(3);
  m.onBeforeCompile=sh=>{sh.vertexShader=FELT_V+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFP=(modelMatrix*vec4(transformed,1.0)).xyz;\nmvPosition.xyz+=normalize(transformedNormal)*'+off+';\nmvPosition.y-=mvPosition.z*mvPosition.z*'+BEND.toFixed(5)+';\ngl_Position=projectionMatrix*mvPosition;');
    sh.fragmentShader=FELT_F+sh.fragmentShader.replace('void main() {','void main() {\nif(fn(vFP*'+fq.toFixed(1)+')*.62+fn(vFP*'+(fq*2.7).toFixed(1)+')*.38<'+thr+')discard;')};
  m.customProgramCacheKey=()=>'sh'+lv+'_'+len+'_'+fq;SHM[k]=m;return m}
function fuzz(g,len,fq,minSz){const list=[];g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&!o.userData.shell)o.renderOrder=2;if(!o.isMesh||o.userData.shell||o.userData.ol||!o.material||!o.material.isMeshToonMaterial||o.material.transparent||o.material.vertexColors)return;const sc=new T.Vector3();o.getWorldScale(sc);const bs=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere);const sz=Math.min(sc.x,sc.y,sc.z)*bs.radius;if(sz<(minSz||.035))return;if(o.material.color.getHSL({}).l<.12)return;list.push([o,sz])});
  for(const [o,sz] of list){o.renderOrder=0;const L=Math.min(len,sz*.35);const col='#'+o.material.color.getHexString();for(let lv=1;lv<=SHN;lv++){const m=new T.Mesh(o.geometry,shellMat(col,lv,+L.toFixed(3),fq));m.userData.shell=1;m.renderOrder=1;m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;o.add(m)}}}
function fuzzScene(){for(const tr of TREES)fuzz(tr.userData.can,.09,14,.2);if(oakCanopy)fuzz(oakCanopy,.12,11,.2);
  SC.traverse(o=>{if(o.isMesh&&!o.userData.shell&&o.geometry===sphG()&&o.material&&o.material.isMeshToonMaterial&&!o.material.transparent&&!o.material.vertexColors&&!o.parent.userData.shellDone){const sc=new T.Vector3();o.getWorldScale(sc);if(Math.min(sc.x,sc.y,sc.z)>.3){o.parent.userData.shellDone=1}}});
  const roots=new Set();SC.traverse(o=>{if(o.userData&&o.userData.shellDone)roots.add(o)});roots.forEach(r=>{if(!TREES.includes(r.parent))fuzz(r,.07,16,.3)})}

/* 팝업북: 오려 세운 종이 나무 */
function cutShape(R,kind,seed){const sh=new T.Shape();const N=72;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;let r;if(kind==='pine'){const t=(a/(Math.PI*2));r=1}else{r=R*(.84+.16*Math.abs(Math.sin(a*3.5+seed)))*(1+.05*Math.sin(a*7+seed*3))}const x=Math.cos(a)*r,y=Math.sin(a)*r*.92;i?sh.lineTo(x,y):sh.moveTo(x,y)}return sh}
function pineShape(w,h){const sh=new T.Shape();sh.moveTo(0,h);const tiers=3;for(let i=0;i<tiers;i++){const y0=h-(i+1)*h/tiers,ww=w*(i+1)/tiers;sh.lineTo(ww,y0);sh.lineTo(ww*.45,y0)}sh.lineTo(-w*.45,0);for(let i=tiers-1;i>=0;i--){const y0=h-(i+1)*h/tiers,ww=w*(i+1)/tiers;sh.lineTo(-ww*.45,y0);sh.lineTo(-ww,y0)}sh.lineTo(0,h);return sh}
const EDGE='#fbf6ea';function cutout(shape,col,dep){const g=new T.ExtrudeGeometry(shape,{depth:dep||.07,bevelEnabled:false,curveSegments:4});g.translate(0,0,-(dep||.07)/2);const m=new T.Mesh(g,[mat(col),mat(EDGE,{smooth:1})]);m.castShadow=true;m.receiveShadow=true;return m}
function popTree(g,s,kind){const u=g.userData,can=u.can;while(can.children.length)can.remove(can.children[0]);u.blos=[];
  if(kind==='pine'){const sh=pineShape(1.35*s,2.9*s);for(let k=0;k<2;k++){const m=cutout(sh,'#3f8a52');m.position.y=.8*s;m.rotation.y=k*Math.PI/2;can.add(m)}if(u.snow){while(u.snow.children.length)u.snow.remove(u.snow.children[0])}return}
  const R=(kind==='euc'?.95:kind==='boab'?.75:1.35)*s,cy=(kind==='euc'?3.4:kind==='boab'?2.7:2.45)*s;const col=kind==='euc'?'#86ac8e':kind==='boab'?'#8ab070':'#5dad4a';const dark=new T.Color(col).offsetHSL(0,.02,-.09).getStyle(),lite=new T.Color(col).offsetHSL(0,0,.07).getStyle();
  const seed=g.position.x*1.7+g.position.z;for(let k=0;k<2;k++){const m=cutout(cutShape(R,kind,seed+k),col);m.position.y=cy;m.rotation.y=k*Math.PI/2+.4;can.add(m);
    const f=cutout(cutShape(R*.62,kind,seed+k+2),k?lite:dark,.03);f.position.set(0,cy-R*.18,.06);m.position.y=cy;f.rotation.y=0;const holder=new T.Group();holder.rotation.y=k*Math.PI/2+.4;f.position.z=.06;holder.add(f);const f2=f.clone();f2.position.z=-.06;holder.add(f2);holder.position.y=0;can.add(holder)}}
function waveRing(rIn,col,y,amp,fq,ph){const sh=new T.Shape();sh.absarc(0,0,240,0,Math.PI*2,false);const hole=new T.Path();const N=220;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;const r=rIn+amp*Math.sin(a*fq+ph)+amp*.5*Math.sin(a*fq*2.3+ph*2);const x=Math.cos(a)*r,yy=Math.sin(a)*r;i?hole.lineTo(x,yy):hole.moveTo(x,yy)}sh.holes.push(hole);
  const g=new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false,curveSegments:24});const m=new T.Mesh(g,[mat(col,{smooth:1}),mat(EDGE,{smooth:1})]);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;m.castShadow=true;return m}
function pondPaper(){const pts=[];for(let i=0;i<=72;i++){const a=i/72*Math.PI*2;let r=1.0;for(let it=0;it<6;it++){const x=PC.x+Math.cos(a)*PC.rx*r,z=PC.z+Math.sin(a)*PC.rz*r;r*=1.0/pondR(x,z)}pts.push([Math.cos(a)*PC.rx*r,-Math.sin(a)*PC.rz*r])}
  const sc=[1,.8,.6,.4,.22],cols=['#b8e6ee','#86d0e2','#5cb8d6','#3f9cc6','#2f7fae'];const path=(k,ph)=>pts.map(([x,z],i)=>{const w=1+.04*Math.sin(i*.6+ph);return[x*k*w,z*k*w]});
  for(let i=0;i<sc.length;i++){const sh=new T.Shape();path(sc[i],i).forEach(([x,z],j)=>j?sh.lineTo(x,z):sh.moveTo(x,z));if(i<sc.length-1){const h=new T.Path();path(sc[i+1],i+1).forEach(([x,z],j)=>j?h.lineTo(x,z):h.moveTo(x,z));sh.holes.push(h)}
    const g=new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false,curveSegments:4});const m=new T.Mesh(g,[mat(cols[i],{smooth:1}),mat(EDGE,{smooth:1})]);m.rotation.x=-Math.PI/2;m.position.set(PC.x,WATER-.1-i*.13,PC.z);m.receiveShadow=true;SC.add(m)}
  if(water)water.visible=false}
function paperize(){pondPaper();clouds.forEach((c,i)=>{while(c.children.length)c.remove(c.children[0]);const a=cutout(cutShape(2.3,'r',i*2.1),'#ffffff',.15);a.scale.y=.55;c.add(a);const b=cutout(cutShape(1.6,'r',i*3.3),'#eef4f8',.12);b.scale.y=.5;b.position.set(1.4,-.5,-.3);c.add(b)});SC.children.filter(o=>o.userData&&o.userData.bush).forEach(b=>{b.children.filter(c=>c.material&&c.material.color&&c.material.color.getHexString()==='4f9a44').forEach(c=>b.remove(c));const sd=b.position.x+b.position.z;for(let k=0;k<2;k++){const m=cutout(cutShape(.8,'r',sd+k),k?'#4f9a44':'#5aa84c');m.position.y=.6;m.scale.y=.75;m.rotation.y=k*Math.PI/2+.3;b.add(m)}});for(const tr of TREES){const u=tr.userData;const s=tr.userData.s||1;popTree(tr,u.sz||1,u.kind)}
  if(sea){sea.visible=false;[[22.5,'#bfe9ef',-.42,.9,9,0],[25.5,'#8fd6e4',-.5,1.1,7,1.3],[29.5,'#62c0d8',-.58,1.3,6,2.1],[35,'#3fa6c8',-.66,1.6,5,.4],[44,'#2f8fb8',-.74,2,4,2.7]].forEach(a=>SC.add(waveRing(...a)))}}
W.model=model;W.BUILD=BUILD;W.prim={S,Cy,Co,G,seg,eye,mat,geo,tube};
/* ---------- 섬 지형 ---------- */
const ISL=68;function smooth(k){k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)}
function islandR(a){return ISL+2.2*Math.sin(a*3+1)+1.4*Math.sin(a*5+2)+.8*Math.sin(a*9)}
const PC={x:11,z:-1,rx:7,rz:5};
function pondR(x,z){const dx=(x-PC.x)/PC.rx,dz=(z-PC.z)/PC.rz;const a=Math.atan2(dz,dx);return Math.hypot(dx,dz)/(1+.08*Math.sin(a*3)+.05*Math.sin(a*5+1))}
/* 새 지역: 북쪽 산·동쪽 갯벌·남쪽 논·서쪽 계곡 */
const RG={mtn:[2,-46],flat:[52,8],paddy:[-1,42],val:[-46,-2],bamboo:[-48,-20]};W.RG=RG;
const CREEK=[[-4,-36],[-16,-33],[-29,-26],[-40,-13],[-47,1],[-53,16],[-61,29],[-70,40]];
function segD(P,x,z){let m=99;for(let i=0;i<P.length-1;i++){const [ax,az]=P[i],[bx,bz]=P[i+1];const vx=bx-ax,vz=bz-az;const t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz)));m=Math.min(m,Math.hypot(x-ax-vx*t,z-az-vz*t))}return m}
function creekD(x,z){return segD(CREEK,x,z)+.35*Math.sin(x*.7+z*.5)}W.creekD=creekD;
function paddyAt(x,z){if(W.REG!=='kr')return 0;if(x<-20||x>18||z<30||z>56)return 0;const d=Math.hypot(x,z);if(d>islandR(Math.atan2(z,x))-6)return 0;const fx=((x+20)%6.4+6.4)%6.4,fz=((z-30)%5.2+5.2)%5.2;return fx>.8&&fz>.8?1:2}W.paddyAt=paddyAt;
function flatAt(x,z){if(W.REG==='bd')return 0;const d=Math.hypot(x,z),a=Math.atan2(z,x);if(Math.abs(a-.12)>.62)return 0;const R0=islandR(a);return d>R0-15&&d<R0-3.2?smooth((d-(R0-15))/3):0}W.flatAt=flatAt;
function regionOf(x,z){if(Math.hypot(x-RG.mtn[0],z-RG.mtn[1])<20)return'mtn';if(flatAt(x,z)>.3)return'flat';if(paddyAt(x,z))return'paddy';if(W.REG==='kr'&&Math.hypot(x-RG.bamboo[0],z-RG.bamboo[1])<10)return'bamboo';if(creekD(x,z)<5&&Math.hypot(x,z)>20)return'val';const d=Math.hypot(x,z);return d<26?'home':z<-14?'mtn':x<-16?'val':z>20?'paddy':x>20?'flat':'home'}W.regionOf=regionOf;
/* ===== 백두산: 천지 칼데라 ===== */
const BD={C:[2,-42],RR:20,LR:12.5,LV:8.6,ga:2.02};W.BD=BD;
function bdRim(a){let r=17.2+2.3*Math.pow(Math.abs(Math.sin(a*8+.5)),1.3)+1.6*Math.sin(a*3+1.2)+.9*Math.sin(a*5+.4)+.55*Math.sin(a*13+2)+.3*Math.sin(a*31);const da=Math.atan2(Math.sin(a+1.15),Math.cos(a+1.15));r+=3.2*Math.max(0,1-Math.abs(da)/.35);return r}
function bdGap(a){const da=Math.atan2(Math.sin(a-BD.ga),Math.cos(a-BD.ga));return smooth(1-Math.abs(da)/.17)}
function Hbd(x,z){const d=Math.hypot(x,z),R0=islandR(Math.atan2(z,x));const dx=x-BD.C[0],dz=z-BD.C[1],r=Math.hypot(dx,dz),a=Math.atan2(dz,dx);
  const base=1.1+.45*Math.sin(x*.11)*Math.cos(z*.09)+.12*Math.sin(x*.5+z*.3)+.06*Math.sin(x*1.3)*Math.cos(z*1.1);const g=bdGap(a);const crest=bdRim(a)*(1-g)+(BD.LV+.25)*g;let h;
  if(r<BD.LR)h=BD.LV-.3-2.6*(1-(r/BD.LR)**2);
  else if(r<BD.LR+1.4)h=BD.LV-.3+.9*smooth((r-BD.LR)/1.4);
  else if(r<BD.RR){const t=(r-BD.LR-1.4)/(BD.RR-BD.LR-1.4);const tt=Math.pow(t,1.5);const terr=tt+.05*Math.sin(tt*18);h=BD.LV+.6+(crest-BD.LV-.6)*terr+.45*Math.sin(a*29+r)*t*(1-t)*2*(1-g)}
  else{const fall=Math.pow(smooth(1-(r-BD.RR)/31),1.2);const gully=.75*Math.sin(a*23+r*.35)*fall*(1-fall)*4;h=base+(crest-base)*fall+gully*(1-g);
    if(g>0){const gp=r<BD.RR+2.6?BD.LV+.25:Math.max(base+.2,BD.LV-5.8-(r-BD.RR-2.6)*.35);h=h*(1-g)+gp*g}}
  {const cd=creekD(x,z);if(cd<3.4&&r>BD.RR+2.8){const q=smooth((cd-.6)/2.8);h-=.55*(1-q)}}
  const k=smooth((d-(R0-4))/6);h=h*(1-k)+(-8)*k;
  return h}
/* ===== 새 탐험지 공통 틀: 지역별 지형(RH)·땅 분류(RCL)·걷기 제한(RW) ===== */
const RH={},RCL={},RW={},RPROP={};W.RH=RH;
const nz=(x,z)=>.45*Math.sin(x*.11)*Math.cos(z*.09)+.12*Math.sin(x*.5+z*.3)+.06*Math.sin(x*1.3)*Math.cos(z*1.1);
const edgeTo=(h,x,z,fy,wid)=>{const d=Math.hypot(x,z),R0=islandR(Math.atan2(z,x));const k=smooth((d-(R0-4))/(wid||6));return h*(1-k)+fy*k};
const slopeAt=(x,z)=>Math.hypot(H(x+.45,z)-H(x-.45,z),H(x,z+.45)-H(x,z-.45));
/* --- 한라산 --- */
const HL={C:[0,-27],cr:7.4,OR:[[30,10,6,3.4],[-30,18,6.5,3.8],[-42,-18,5.5,3.2],[40,-26,6,3.6],[20,36,5,2.8],[-16,42,5.5,3.2],[-46,6,4.5,2.6]]};W.HL=HL;
RH.hl=(x,z)=>{const d=Math.hypot(x,z);const r=Math.hypot(x-HL.C[0],z-HL.C[1]);let h=.5+nz(x,z)*.8;h+=22*Math.pow(smooth(1-r/54),1.55);
  if(r<HL.cr+2.5){const rim=smooth(1-Math.abs(r-HL.cr)/2.5);h+=1.1*rim*(1+.35*Math.sin(Math.atan2(z-HL.C[1],x-HL.C[0])*5))}if(r<HL.cr)h-=5.8*Math.pow(smooth(1-r/HL.cr),.7);
  for(const [ox,oz,orr,oh] of HL.OR){const q=Math.hypot(x-ox,z-oz);if(q<orr+1){h+=oh*smooth(1-q/(orr+1))*1.1;if(q<orr*.32)h-=1.1*smooth(1-q/(orr*.32))}}
  {const cd=creekD(x,z);if(cd<2.6&&d>10){const q=smooth((cd-.6)/2);h=h*q+Math.min(h,h-.7)*(1-q)}}
  const k=smooth((d-(islandR(Math.atan2(z,x))-4))/5);h=h*(1-k)+(-1.1)*k;return h};
RCL.hl=(x,z,h,d,R0,pr,cd)=>{const r=Math.hypot(x-HL.C[0],z-HL.C[1]);if(pr<1.05)return'w';if(r<HL.cr+.6)return h<XC.hl.lv+.5?'s':'x';if(d>R0-4.4)return'x';if(cd<1.2&&d>10)return'c';if(pathD(x,z)<.85+.2*Math.sin(x*3+z*2))return'p';const sl=slopeAt(x,z);if(sl>1.4)return'x';if(h>18.5)return'm';if(h>13)return'd';if(h>8.5)return'f';if(z>34&&Math.sin(x*.35)*Math.cos(z*.4)>-.1&&h<3)return'b';return'g'};
/* --- 비무장지대 --- */
const DZ={fz:x=>-15+3.4*Math.sin(x*.045+.6)+1.2*Math.sin(x*.11),rz:x=>-24+4*Math.sin(x*.05+1)+1.4*Math.sin(x*.13+2)};W.DZ=DZ;
RH.dz=(x,z)=>{let h=.4+nz(x,z)*.7;const rz=DZ.rz(x),dr=Math.abs(z-rz);if(dr<9){const q=smooth((dr-3.2)/5.8);h=h*q+(-1.2)*(1-q)}if(z<rz-8)h+=6.5*smooth((rz-8-z)/18)*(.7+.3*Math.sin(x*.12))+1.6*Math.max(0,Math.sin(x*.21+z*.17));
  {const o=Math.hypot(x-16,z-4);h+=3.2*smooth(1-o/9)}
  {const pa=(x>-38&&x<6&&z>14&&z<40)?1:0;if(pa){const fx=((x+38)%6.4+6.4)%6.4,fz=((z-14)%5.2+5.2)%5.2;h=(fx>.7&&fz>.7)?-.05:.16}}
  return edgeTo(h,x,z,1.5+2.5*Math.max(0,Math.sin(Math.atan2(z,x)*3)),7)};
RCL.dz=(x,z,h,d,R0,pr,cd)=>{if(pr<1.05)return'w';const rz=DZ.rz(x);if(Math.abs(z-rz)<4.2&&h<-.2)return'c';if(z<DZ.fz(x)-.6){return h>3?'f':(Math.abs(z-rz)<7?'d':'f')}if(x>-38&&x<6&&z>14&&z<40){const fx=((x+38)%6.4+6.4)%6.4,fz=((z-14)%5.2+5.2)%5.2;return fx>.7&&fz>.7?'r':'p'}if(pathD(x,z)<.85+.2*Math.sin(x*3+z*2))return'p';if(d>R0-3)return'f';return'g'};
RW.dz=(x,z)=>z>DZ.fz(x)+.7;
/* --- 그랜드캐니언 --- */
const GCN={PH:14,W:26,P:[[-80,-18],[-56,-28],[-36,-20],[-18,-32],[0,-27],[18,-37],[36,-27],[56,-34],[80,-24]]};W.GCN=GCN;
const gcD=(x,z)=>segD(GCN.P,x,z)+1.2*Math.sin(x*.21+z*.13)+1.6*Math.sin(x*.13-z*.07+1)+.7*Math.sin(x*.37+z*.11);W.gcD=gcD;
const terr=t=>{const n=5;const k=t*n,f=k-Math.floor(k);return (Math.floor(k)+smooth((f-.62)/.38))/n};
RH.gc=(x,z)=>{const dc=gcD(x,z);let h=GCN.PH+nz(x,z)*.5;if(dc<GCN.W){const t=smooth(1-dc/GCN.W);h=GCN.PH*(1-terr(Math.min(.999,t*1.08)))+nz(x,z)*.25}
  for(const [bx,bz,br,bh] of [[-30,-26,4.5,9.5],[10,-31,3.8,7],[44,-30,4.6,10.5]]){const q=Math.hypot(x-bx,z-bz);if(q<br+1.6){const k=q<br?1:smooth(1-(q-br)/1.6);h=Math.max(h,bh*k+h*(1-k)*(q<br?0:1))}}
  if(dc<3.6){const q=smooth((dc-1.2)/2.4);h=h*q+(-.9)*(1-q)}return edgeTo(h,x,z,GCN.PH-.3,6)};
RCL.gc=(x,z,h,d,R0,pr,cd)=>{if(pr<1.05)return'w';const dc=gcD(x,z);if(dc<2)return'c';if(dc<3.8)return's';if(pathD(x,z)<.75)return'p';const sl=slopeAt(x,z);if(h>GCN.PH-.6&&sl<.8)return d>R0-4?'g':(Math.sin(x*.3)*Math.cos(z*.25)>.35?'f':'g');const B=['b1','b2','b3','b4','b5','b6'];const i=Math.max(0,Math.min(5,Math.floor(h/GCN.PH*6)));return sl<.5?'d':B[i]};
RW.gc=(x,z)=>gcD(x,z)>1.6;
/* --- 51구역 --- */
const A5={L:[0,-22,26,12],base:[-30,-44,30,-30]};W.A5=A5;
const a5lake=(x,z)=>Math.hypot((x-A5.L[0])/A5.L[2],(z-A5.L[1])/A5.L[3]);W.a5lake=a5lake;
RH.a51=(x,z)=>{const d=Math.hypot(x,z),a=Math.atan2(z,x),R0=islandR(a);let h=.35+nz(x,z)*.45;const lk=a5lake(x,z);if(lk<1.3){const q=smooth((lk-.95)/.35);h=h*q+.02*(1-q)}
  h+=9*Math.pow(smooth((d-(R0-26))/22),1.6)*(.7+.3*Math.sin(a*5+1)+.15*Math.sin(a*13));return edgeTo(h,x,z,-.3,5)};
RCL.a51=(x,z,h,d,R0,pr,cd)=>{if(pr<1.05)return'w';if(a5lake(x,z)<1)return'd';if(Math.abs(z-28-2*Math.sin(x*.03))<1.7)return'b';if(pathD(x,z)<.8)return'p';if(h>3.2)return slopeAt(x,z)>1.1?'x':'m';if(d>R0-3)return'x';return Math.sin(x*.2)*Math.cos(z*.17)>.3?'f':'g'};
RW.a51=(x,z)=>!(x>A5.base[0]&&x<A5.base[2]&&z>A5.base[1]&&z<A5.base[3])&&!(a5lake(x,z)<1.02&&z<-12);

function pondCarve(h,x,z){const pr=pondR(x,z);if(pr>=1.2)return h;const WL=(XC[W.REG]&&XC[W.REG].lv!=null)?XC[W.REG].lv:WATER;const bot=WL-.15-.85*Math.max(0,1-pr*pr);if(pr<1)return Math.min(h,bot);const q=smooth((pr-1)/.2);return Math.min(h,bot)*(1-q)+h*q}
function H(x,z){if(W.REG==='bd')return Hbd(x,z);if(RH[W.REG])return pondCarve(RH[W.REG](x,z),x,z);const d=Math.hypot(x,z),a=Math.atan2(z,x),R0=islandR(a);let h=.14*Math.sin(x*.21)*Math.cos(z*.17)+.07*Math.sin(x*.5+z*.3)+.25*smooth((-x-6)/10)*smooth((-z-4)/10);
  {const dm=Math.hypot(x-RG.mtn[0],z-RG.mtn[1]);const xc=XC[W.REG];const MA=W.REG==='af'?1.3:W.REG==='am'?6.8:xc?xc.mtn:4.6;h+=MA*smooth(1-dm/(xc&&xc.mtn>10?22:18))+.5*smooth(1-dm/24)*Math.sin(x*.35)*Math.cos(z*.3);if(xc&&xc.crater)h-=3.4*smooth(1-dm/5);
   if(xc&&xc.dunes&&d>13)h+=1.5*Math.pow(Math.sin(x*.15+Math.sin(z*.09)*1.8),2)*smooth((d-13)/8)*smooth((R0-6-d)/5);if(xc&&xc.rolling&&d>14)h+=1.1*Math.sin(x*.06+1)*Math.cos(z*.05)*smooth((d-14)/10)*smooth((R0-7-d)/6)}
  {const dv=Math.hypot(x-RG.val[0],z-RG.val[1]);h+=.8*smooth(1-dv/14)*(.5+.5*Math.sin(z*.3))}
  {const pa=paddyAt(x,z);if(pa===1)h=-.05;else if(pa===2)h=.12}
  {const f=flatAt(x,z);if(f>0)h=h*(1-f)+(.0+.03*Math.sin(x*1.3+z))*f}
  {const cw=W.REG==='am'?2.3:(XC[W.REG]&&XC[W.REG].creekW)||1,cd=creekD(x,z)/cw;if(cd<2.2&&d>8){const q=smooth((cd-.9)/1.3);h=h*q+(-.32)*(1-q)}}
  const k=smooth((d-(R0-4))/5);h=h*(1-k)+(-1.1)*k+(k>0&&k<1?.0:0);
  const pr=pondR(x,z);if(pr<1.2){const bot=-.35-.85*Math.max(0,1-pr*pr);if(pr<1)h=bot;else{const q=smooth((pr-1)/.2);h=bot*(1-q)+h*q}}return h}
W.H=H;W.pondR=pondR;W.PC=PC;W.islandR=islandR;
const WATER=-.2;W.WATER=WATER;
function walkable(x,z){const d=Math.hypot(x,z);if(W.REG==='bd'&&Math.hypot(x-BD.C[0],z-BD.C[1])<BD.LR+.35)return false;if(RW[W.REG]&&!RW[W.REG](x,z))return false;if(d>islandR(Math.atan2(z,x))-2.6)return false;if(pondR(x,z)<1.05)return false;for(const o of OBS){if(Math.hypot(x-o[0],z-o[1])<o[2])return false}return true}
W.walkable=walkable;
const OBS=[];
const PATHS=[[[0,4],[-4,0],[-7,-4],[-9,-7]],[[0,4],[3,2],[5.5,2.5]],[[0,4],[-1,8],[-2,11]],[[-7,-4],[-13,-6],[-15,-10]],[[-7,-4],[-4,-14],[-1,-24],[1,-34]],[[5.5,2.5],[8,7.5],[20,9.5],[34,9],[44,8]],[[-2,11],[-2,21],[-1,29.5]],[[-15,-10],[-27,-7],[-38,-3]]];
function pathD(x,z){let m=99;for(const P of PATHS)for(let i=0;i<P.length-1;i++){const [ax,az]=P[i],[bx,bz]=P[i+1];const vx=bx-ax,vz=bz-az;const t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz)));m=Math.min(m,Math.hypot(x-ax-vx*t,z-az-vz*t))}return m}
/* ---------- 장면 ---------- */
let R,SC,cam,sun,hemi,lantern,ground,gcol,gInfo,water,sea,grassIM,rain,stars,clouds=[];
const POS={camp:[0,5],owl:[2.6,3.2],oak:[-10,-9],sap:[-10,1.35,-8.5],pile:[-6,-6],log:[-16,-4],burrow:[-15,-13.5],pad:[10,0],pad2:[13,-3],bank:[15,5.2],plants:[[5.3,-1.2],[8,-5.1],[14.5,-5],[17,1.2]],flowers:[[-6.5,11],[-4,13.2],[-1,11.5],[2,13.5],[-5,16],[-.5,16.2]],frogSleep:[[6.5,4.3],[16.5,4.3]],meadow:[-2,13]};
W.POS=POS;
const TREES=[];W.TREES=TREES;let oakG,oakCanopy,oakBare,pileIM,logG,logMark,burrowG,padG,plantG=[],plantMarks=[],flowerG=[],flowerMarks=[],bankG,acornsG,pines=[];
const AUf=()=>W.REG==='au';const XRf=()=>['af','am','po'].includes(W.REG);W.XRf=XRf;
function init(host,reg){W.REG=reg||'kr';
  if(W.REG==='hl'){Object.assign(PC,{x:HL.C[0],z:HL.C[1],rx:3.3,rz:2.8});RG.mtn[0]=HL.C[0];RG.mtn[1]=HL.C[1];PATHS.push([[0,4],[0,-8],[0,-18.6]],[[0,4],[10,20],[14,34]]);XC.hl.lv=RH.hl(HL.C[0],HL.C[1])+2;Object.assign(PC,{rx:4.4,rz:3.8})}
  if(W.REG==='dz'){Object.assign(PC,{x:-24,z:8,rx:4.6,rz:3.4});RG.mtn[0]=0;RG.mtn[1]=-40;RG.paddy[0]=-16;RG.paddy[1]=27;RG.val[0]=-30;RG.val[1]=-14;CREEK.splice(0,CREEK.length,...Array.from({length:15},(_,i)=>{const x=-70+i*10;return[x,DZ.rz(x)]}));PATHS.push([[0,4],[10,6],[16,4]],[[0,4],[-6,10],[-14,DZ.fz(-14)+6]],[[0,4],[-10,14],[-16,26]])}
  if(W.REG==='gc'){Object.assign(PC,{x:-9,z:-26.4,rx:2.4,rz:1.9});XC.gc.lv=-.45;RG.mtn[0]=-22;RG.mtn[1]=-30;RG.paddy[0]=0;RG.paddy[1]=34;RG.val[0]=22;RG.val[1]=-36;CREEK.splice(0,CREEK.length,...GCN.P);PATHS.push([[0,4],[-2,5.5]],[[0,4],[4,0],[0,-3.5],[5,-7.5],[1,-11.5],[6,-15.5],[2,-19.5],[6,-25]])}
  if(W.REG==='a51'){Object.assign(PC,{x:-18,z:14,rx:2.6,rz:2});RG.mtn[0]=42;RG.mtn[1]=-30;RG.paddy[0]=0;RG.paddy[1]=40;RG.val[0]=-40;RG.val[1]=10;PATHS.push([[0,4],[6,24]],[[0,4],[-8,24]],[[0,4],[-12,12],[-18,16]])}if(W.REG==='bd'){PC.x=BD.C[0];PC.z=BD.C[1];PC.rx=PC.rz=BD.LR+.9;RG.mtn[0]=BD.C[0];RG.mtn[1]=BD.C[1];RG.val[0]=-40;RG.val[1]=-4;RG.paddy[0]=0;RG.paddy[1]=34;const gx=BD.C[0]+Math.cos(BD.ga)*(BD.RR+3.4),gz=BD.C[1]+Math.sin(BD.ga)*(BD.RR+3.4);CREEK.splice(0,CREEK.length,[gx,gz],[gx-5,gz+6],[-26,-14],[-36,-6],[-46,4],[-54,16],[-61,29],[-70,40]);PATHS.push([[0,4],[1,-4],[2,-12],[2,-21.3]],[[-7,-4],[-16,-14],[-22,-19]],[[0,4],[4,14],[2,26],[-2,36]])}R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;host.appendChild(R.domElement);
  SC=new T.Scene();SC.background=new T.Color('#9fd8f0');SC.fog=new T.Fog('#9fd8f0',40,95);if(FLATB){SC.background=new T.Color('#cfe8e4');SC.fog.color.set('#cfe8e4')}
  cam=new T.PerspectiveCamera(35,1,.1,300);
  hemi=new T.HemisphereLight(0xffffff,0x8a9a70,.75);SC.add(hemi);
  sun=new T.DirectionalLight(0xfff2dc,.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=22;sc.bottom=-22;sc.near=1;sc.far=80;sun.shadow.bias=-.0008;sun.shadow.normalBias=.02;SC.add(sun);SC.add(sun.target);
  buildGround();buildProps();buildFX();
  window.addEventListener('resize',resize);resize()}
function buildGround(){const N=300,SZ=ISL*2+20;const g=new T.PlaneGeometry(SZ,SZ,N,N);g.rotateX(-Math.PI/2);const p=g.attributes.position;gInfo=[];
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const h=H(x,z);p.setY(i,PAPER?Math.round(h/.3)*.3:h);const d=Math.hypot(x,z),R0=islandR(Math.atan2(z,x));const pr=pondR(x,z);
    let k='g';const pa=paddyAt(x,z),fl=flatAt(x,z),cd=creekD(x,z);if(W.REG==='bd'){const rc=Math.hypot(x-BD.C[0],z-BD.C[1]);const sl=Math.hypot(H(x+.45,z)-H(x-.45,z),H(x,z+.45)-H(x,z-.45));const ga=bdGap(Math.atan2(z-BD.C[1],x-BD.C[0]));k=pr<1.05?'w':rc<BD.LR+.2?'x':(ga>.45&&rc<BD.RR+2.7)?'c':rc<BD.LR+1.5?'s':(cd<1.2&&rc>BD.RR+2.8)?'c':d>R0-4.6?'x':(sl>1.25&&cd>3.2)?'x':pathD(x,z)<.85+.2*Math.sin(x*3+z*2)?'p':h>12.4?'m':h>6.2?'d':(z>14&&Math.sin(x*.4)*Math.cos(z*.3)>.1)?'f':'g';gInfo.push([k,h,(Math.sin(x*1.7)*Math.cos(z*1.3)+Math.sin(x*.6+z*.9))*.5]);continue}if(RCL[W.REG]){k=RCL[W.REG](x,z,h,d,R0,pr,cd);gInfo.push([k,h,(Math.sin(x*1.7)*Math.cos(z*1.3)+Math.sin(x*.6+z*.9))*.5]);continue}if(pr<1.05)k='w';else if(cd<1.25*(W.REG==='am'?2.3:(XC[W.REG]&&XC[W.REG].creekW)||1)&&d>8)k='c';else if(fl>.45)k='d';else if(d>R0-4.2||(h<-.05&&pa!==1))k='s';else if(pa===1)k='r';else if(Math.hypot(x-RG.bamboo[0],z-RG.bamboo[1])<9&&W.REG==='kr')k='b';else if(Math.hypot(x-RG.mtn[0],z-RG.mtn[1])<16)k='m';else if(pathD(x,z)<.9+.25*Math.sin(x*3+z*2))k='p';else if(x<-3&&z<0)k='f';gInfo.push([k,h,(Math.sin(x*1.7)*Math.cos(z*1.3)+Math.sin(x*.6+z*.9))*.5])}
  if(PAPER){const M=N+1,kk=i=>{const k=gInfo[i][0];return k==='f'?'g':k};for(let i=0;i<p.count;i++){const r=Math.floor(i/M),c=i%M;const k=kk(i);let e=false;for(const [dr,dc] of[[1,0],[-1,0],[0,1],[0,-1]]){const r2=r+dr,c2=c+dc;if(r2<0||c2<0||r2>=M||c2>=M)continue;const k2=kk(r2*M+c2);if(k2!==k&&k!=='w'&&k2!=='w')e=true}gInfo[i].push(e);if(k==='g'&&!e)p.setY(i,p.getY(i)+.09)}}
  g.computeVertexNormals();gcol=new Float32Array(p.count*3);g.setAttribute('color',new T.BufferAttribute(gcol,3));
  ground=new T.Mesh(g,mat('#ffffff',{vc:1}));ground.receiveShadow=true;SC.add(ground);
  sea=new T.Mesh(new T.RingGeometry(23,220,64,1),mat('#5ec8dc',{op:.92}));sea.rotation.x=-Math.PI/2;sea.position.y=-.55;sea.receiveShadow=true;SC.add(sea);
  const sh=new T.Shape();for(let i=0;i<=64;i++){const a=i/64*Math.PI*2;let r=1.02;for(let it=0;it<6;it++){const x=PC.x+Math.cos(a)*PC.rx*r,z=PC.z+Math.sin(a)*PC.rz*r;const pr=pondR(x,z);r*=1.02/pr}const x=Math.cos(a)*PC.rx*r,z=-Math.sin(a)*PC.rz*r;i?sh.lineTo(x,z):sh.moveTo(x,z)}
  const wg=new T.ShapeGeometry(sh,2);wg.rotateX(-Math.PI/2);water=new T.Mesh(wg,mat('#6ec6e0',{op:.55,own:1}));water.position.set(PC.x,W.REG==='bd'?BD.LV:(XC[W.REG]&&XC[W.REG].lv!=null)?XC[W.REG].lv:WATER,PC.z);water.receiveShadow=true;water.renderOrder=2;SC.add(water);
  setGroundColors(1)}
const GCOL={m:['#7cc05a','#5ea446','#d08a40','#e6ecf0'],d:['#b8a68a','#b4a284','#b0a080','#cfcac2'],r:['#8ec8b8','#7cc45a','#e8c05a','#c8b890'],b:['#a8c870','#94bc5c','#b8b468','#e4eaec'],c:['#7cc8e0','#6cc0dc','#78bcd4','#dceef6'],g:['#95d36a','#78c455','#b9c45a','#eef3f6'],f:['#7cc058','#62aa48','#c9a050','#e8eef2'],p:['#dcc090','#d8b886','#d8b480','#e6e2de'],s:['#f2dfa4','#f2dfa4','#efd9a0','#f0e4c8'],w:['#a89a70','#a89a70','#a89a70','#9aa0a0']};
const GCOL_X={af:{g:['#ecc85c','#e8c254','#dcc45a','#e2c65e'],f:['#d8b04e','#d2aa48','#c8b050','#ccb252'],p:['#d0703a','#d0703a','#c86a38','#c86a38'],s:['#f4d8a0','#f4d8a0','#f0d49c','#f0d49c'],w:['#a8885a','#a8885a','#8a8a5a','#8a8a5a'],m:['#c8824a','#c8824a','#c0844c','#c0844c'],d:['#f8dce8','#f8dce8','#f4d4e2','#f4d4e2'],c:['#8ab8b8','#8ab8b8','#7ab4b8','#7ab4b8'],r:['#ecc85c','#e8c254','#dcc45a','#e2c65e'],b:['#d8b04e','#d2aa48','#c8b050','#ccb252']},
 am:{g:['#1f8a4a','#1c8446','#22904c','#208c4a'],f:['#14683a','#126438','#166c3c','#146a3a'],p:['#7a4a2e','#7a4a2e','#80502e','#80502e'],s:['#c8b07a','#c8b07a','#ccb47e','#ccb47e'],w:['#5a4a2a','#5a4a2a','#5a4a2a','#5a4a2a'],m:['#2a7a48','#287846','#2c7e4a','#2c7e4a'],d:['#6a5a3a','#6a5a3a','#70603e','#70603e'],c:['#a8804a','#a8804a','#b0864e','#b0864e'],r:['#1f8a4a','#1c8446','#22904c','#208c4a'],b:['#14683a','#126438','#166c3c','#146a3a']},
 po:{g:Array(4).fill('#f2f6fa'),f:Array(4).fill('#e2eaf2'),p:Array(4).fill('#cdd8e2'),s:Array(4).fill('#d6e4ee'),w:Array(4).fill('#9ab0c0'),m:Array(4).fill('#b4b09a'),d:Array(4).fill('#eaf4fa'),c:Array(4).fill('#a6d8f0'),r:Array(4).fill('#f2f6fa'),b:Array(4).fill('#e2eaf2')}};

/* ===== 탐험 지역 설정 (사하라·갈라파고스·히말라야·마다가스카르·몽골·보르네오·옐로스톤·산호초) ===== */
const XC={
 sa:{pal:{g:'#f0c878',f:'#e8bc6c',p:'#d8a060',s:'#f6dcaa',w:'#a89060',m:'#c8804a',d:'#f8f0e4',c:'#3ab0c0'},grass:null,sky:['#f8dca8',.45],fog:[70,160],mtn:2.6,creekW:.7,tree:h=>'palm',dens:.1,dunes:1},
 ga:{pal:{g:'#9aa86a',f:'#7a9a5a',p:'#3e3a36',s:'#ece4d4',w:'#6a6050',m:'#34322f',d:'#3a3634',c:'#5ab0b8'},grass:'#a8b070',sky:['#bfe4f0',.2],fog:[50,130],mtn:9,crater:1,tree:h=>h<.6?'cactusT':'r',pal2:['#6a9a4a','#5a8a40','#7a9a48','#6a9a4a'],dens:.6},
 hi:{pal:{g:['#8ab060','#7aaa58','#b0a060','#f0f4f8'],f:['#5a8a4a','#4a8044','#8a8a4a','#e4ecf2'],p:'#a8987a',s:'#c8c0b0',w:'#8a8a80',m:['#8a9a6a','#7a9a5e','#a89a6a','#eef2f6'],d:'#e8f0f6',c:'#9ad8f0'},grass:['#9ac068','#8ab860','#b8a860','#ffffff'],sky:['#4a98e8',.35],fog:[70,170],mtn:15,snowAbove:5,tree:h=>h<.65?'pine':'r',pal2:['#4a8a4a','#3a7a3a','#c8702a','#4a8a4a'],dens:.8},
 mg:{pal:{g:'#b0c460',f:'#5a9a48',p:'#c8502a',s:'#f0d8a8',w:'#8a6040',m:'#b0aca2',d:'#7a6a4a',c:'#a87048'},grass:'#b0c868',sky:['#ffd8a8',.15],fog:[50,130],mtn:2,tree:h=>h<.4?'boab':h<.65?'spinyT':'r',pal2:['#4a9a44','#3a8a3e','#5aa048','#4a9a44'],dens:.75,tsingy:1},
 mn:{pal:{g:['#b0d878','#98cc64','#c8c474','#f0f4f6'],f:['#98c868','#88c058','#b8b468','#e8eef2'],p:'#c8b88a',s:'#e8d8a8',w:'#8a8a6a',m:['#a89a88','#a09a84','#b0a088','#e8ecee'],d:'#e4c890',c:'#7ac0d8'},grass:['#b8e078','#a0d468','#d0c870','#ffffff'],sky:['#5aa8f0',.35],fog:[90,190],mtn:3.5,rolling:1,tree:h=>'pine',dens:.12},
 bo:{pal:{g:'#3cae5c',f:'#1e7a44',p:'#8a5a3a',s:'#e0cc98',w:'#4a5a3a',m:'#6a9a6a',d:'#5a5a3a',c:'#5a9a7a'},grass:'#3aa858',sky:['#b8e0c8',.4],fog:[24,80],mtn:3,creekW:1.8,tree:h=>h<.25?'palm':'jungle',dens:1.25,karst:1},
 ys:{pal:{g:['#8ab868','#78b058','#b8a860','#eef2f4'],f:['#3a6a44','#346440','#4a6a44','#e2eaf0'],p:'#b8a888',s:'#d8ccb0',w:'#7a7a6a',m:['#7a8a70','#70866a','#8a8a6a','#eef2f6'],d:'#eee8dc',c:'#6ab0c8'},grass:['#8ab868','#78b058','#c0a858','#ffffff'],sky:['#8ac0e8',.2],fog:[60,150],mtn:6,snowAbove:5.5,tree:h=>'pine',dens:1.1,geyser:1},
 bd:{pal:{g:['#8cc870','#78bc5c','#b8b058','#eef3f6'],f:['#5a9a50','#4a8e46','#c87a3a','#e4ecf2'],p:['#c8b08a','#c4ac86','#c4a882','#e8e6e2'],s:['#6a6460','#686260','#6a6460','#cfd6dc'],w:'#5a5448',x:['#8a7a6a','#86766a','#8a786a','#c0c6cc'],m:['#d8cfbd','#d4cab8','#cfc2ae','#f6f8fa'],d:['#a8b47a','#9cac70','#c86a40','#eef2f6'],c:['#8ad4ec','#80cce6','#88cce2','#dceef6']},grass:['#90cc70','#7ec060','#c8b45a','#ffffff'],sky:['#3a86e0',.42],fog:[120,330],mtn:0,snowAbove:21.2,tree:h=>h<.55?'pine':'r',pal2:['#88c060','#76b050','#e8b030','#88c060'],dens:.55},
 hl:{pal:{g:['#86c866','#72bc56','#c0b25a','#eef3f6'],f:['#4e9a54','#40904a','#b87a3a','#e4ecf2'],p:['#c8b090','#c4ac8a','#c0a684','#e6e4e0'],s:['#4a4642','#4a4642','#4a4642','#c8ccd0'],w:'#3a3a36',m:['#8a8a70','#828468','#8a7a60','#eef2f6'],d:['#a8b474','#9cae6a','#b88a58','#f2f6f8'],c:['#8ad0e8','#80cae4','#88c8e0','#dceef6'],x:['#3e3a38','#3e3a38','#3e3a38','#b8bcc0'],b:['#c8d860','#a8cc5a','#b8b058','#eef3f6']},grass:['#90cc6c','#7ec05c','#c0b25a','#ffffff'],sky:['#5aa8ec',.35],fog:[110,300],mtn:0,snowAbove:99,tree:h=>h<.6?'pine':'r',dens:.55},
 dz:{pal:{g:['#86c464','#74b852','#c4ae58','#eef3f6'],f:['#3e8a48','#34803e','#b0723a','#e2eaf0'],p:['#c8b48e','#c4ae86','#c4aa80','#e8e6e2'],s:['#b8a880','#b4a47c','#b4a07a','#dcdcd8'],w:'#5a5a44',m:'#6a8a5a',d:['#9cb070','#8ea864','#c8a060','#e8ecee'],c:['#6aa8c8','#62a2c4','#6aa0c0','#d8ecf4'],r:['#8ec8b8','#7cc45a','#e8c05a','#d8ccb0']},grass:['#8ac866','#78bc56','#c4ae58','#ffffff'],sky:['#7ab8e8',.25],fog:[90,240],mtn:0,tree:h=>h<.5?'pine':'r',dens:.7},
 gc:{pal:{g:['#a8a870','#a0a468','#b0a068','#e8e4dc'],f:['#8a9a62','#84945c','#a08a5a','#dcdcd2'],p:['#d8b888','#d4b484','#d4b080','#e8e0d4'],s:['#d8b888','#d4b484','#d4b080','#e4dccc'],w:'#4a5a50',m:'#c0603a',d:['#d89a68','#d49664','#d09060','#e8ddd0'],c:['#4aa898','#46a494','#4aa090','#d8ece8'],b1:'#5a4646',b2:'#a8502e',b3:'#d8875a',b4:'#ecc898',b5:'#bc5a36',b6:'#ead8b2'},grass:['#b8b47a','#aca872','#c0a870','#ece8e0'],sky:['#5aa0e8',.3],fog:[120,320],mtn:0,tree:h=>'pine',dens:.05},
 a51:{pal:{g:['#dcc49a','#d8c094','#d8bc90','#e8e0d0'],f:['#c8b488','#c4b084','#c4ac80','#e0d8c8'],p:['#c8a878','#c4a474','#c4a070','#e0d4c0'],s:'#d8c098',w:'#8a7a5a',m:['#b08a68','#ac8664','#aa8462','#e8e4dc'],d:['#f2efe6','#f0ede4','#eeeae0','#f6f6f2'],c:'#a8c8c0',x:['#8a6a52','#86664e','#86664e','#c8c0b4'],b:'#3a3c40'},grass:null,sky:['#4a98e8',.35],fog:[110,300],mtn:0,tree:h=>h<.5?'cactusT':'spinyT',dens:.0},
 cr:{pal:{g:'#6cc850',f:'#3a9a48',p:'#fff2d0',s:'#fffaea',w:'#2ac0d0',m:'#4aa050',d:'#fff6e2',c:'#2ad8e0'},grass:'#7ad85a',sky:['#5ad8f0',.4],fog:[70,170],mtn:2.5,tree:h=>h<.75?'palm':'r',pal2:['#3aa848','#2a9a40','#3aa848','#3aa848'],dens:1.3}};
W.XC=XC;const P4=v=>Array.isArray(v)?v:[v,v,v,v];for(const k in XC){const p=XC[k].pal;GCOL_X[k]={};for(const t of new Set(['g','f','p','s','w','m','d','c',...Object.keys(p)]))GCOL_X[k][t]=P4(p[t]);if(!p.r)GCOL_X[k].r=GCOL_X[k].g;if(!p.b)GCOL_X[k].b=GCOL_X[k].f;GCOL_X[k].x=P4(XC[k].pal.x||['#7a7068','#766c64','#7a7068','#c8ccd0'])}
const GCOL_AU={m:Array(4).fill('#c08a5a'),d:Array(4).fill('#a88a6a'),r:Array(4).fill('#c4bf68'),b:Array(4).fill('#b0ae5e'),c:Array(4).fill('#6ab8c8'),g:Array(4).fill('#c4bf68'),f:Array(4).fill('#b0ae5e'),p:Array(4).fill('#d98a52'),s:Array(4).fill('#f0c890'),w:Array(4).fill('#a88a60')};
/* 땅 색 경계 부드럽게 (톱니 모양 방지) */
function blurG(n){const M=Math.round(Math.sqrt(gcol.length/3));const tmp=new Float32Array(gcol.length);for(let it=0;it<n;it++){for(let r=0;r<M;r++)for(let c=0;c<M;c++){const i=r*M+c;for(let ch=0;ch<3;ch++){let sum=gcol[i*3+ch]*4,w=4;if(c>0){sum+=gcol[(i-1)*3+ch]*2;w+=2}if(c<M-1){sum+=gcol[(i+1)*3+ch]*2;w+=2}if(r>0){sum+=gcol[(i-M)*3+ch]*2;w+=2}if(r<M-1){sum+=gcol[(i+M)*3+ch]*2;w+=2}if(r>0&&c>0){sum+=gcol[(i-M-1)*3+ch];w++}if(r>0&&c<M-1){sum+=gcol[(i-M+1)*3+ch];w++}if(r<M-1&&c>0){sum+=gcol[(i+M-1)*3+ch];w++}if(r<M-1&&c<M-1){sum+=gcol[(i+M+1)*3+ch];w++}tmp[i*3+ch]=sum/w}}gcol.set(tmp)}}
let curSeason=-1,curVit=-1;W.vital=1;function setGroundColors(se){const vq=Math.round((W.vital??1)*10)/10;if(se===curSeason&&vq===curVit)return;curSeason=se;curVit=vq;const dull=new T.Color(['#b9b68a','#b5ae7a','#b8a070','#e4e2da'][se]);const c=new T.Color(),c2=new T.Color();for(let i=0;i<gInfo.length;i++){const [k,h,n]=gInfo[i];c.set((AUf()?GCOL_AU:(GCOL_X[W.REG]||GCOL))[k][se]);if(k==='w'){c2.set('#6a5e44');c.lerp(c2,Math.min(1,-h-.3))}else if(k==='g'||k==='f'){c.lerp(dull,(1-vq)*.75);c.offsetHSL(0,0,n*.035)}if(k==='x'&&W.REG==='bd'){c.offsetHSL(0,0,.06*Math.sin(h*2.4)+.03*n)}if(k==='s'&&h<-.5){c2.set('#7fc8c8');c.lerp(c2,Math.min(1,(-h-.5)*2))}{const xc=XC[W.REG];if(xc&&xc.snowAbove&&h>xc.snowAbove-1.2&&k!=='w'){c2.set('#f6f9fc');c.lerp(c2,Math.min(1,(h-xc.snowAbove+1.2)/1.2))}}if(PAPER){if(gInfo[i][3]){c2.set(EDGE);c.lerp(c2,.8)}else{const ny=ground.geometry.attributes.normal.getY(i);if(ny<.9){c2.set(EDGE);c.lerp(c2,Math.min(.85,(.9-ny)*4))}}}gcol[i*3]=c.r;gcol[i*3+1]=c.g;gcol[i*3+2]=c.b}if(!PAPER)blurG(2);ground.geometry.attributes.color.needsUpdate=true;
  if(grassIM){const xg=XC[W.REG]&&XC[W.REG].grass;grassIM.material.color.set(AUf()?'#c8b85a':W.REG==='af'?'#f0d070':W.REG==='am'?'#2a9a4a':xg?P4(xg)[se]:['#86c85e','#62b048','#c0b050','#ffffff'][se]);grassIM.material.color.lerp(dull,(1-vq)*.7)}if(grassIM)grassIM.visible=se!==3&&!(XC[W.REG]&&XC[W.REG].grass===null);}
function tree(x,z,s,kind){const hx=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1;if(W.REG==='af')kind=kind==='boab'||hx<.22?'boab':'acacia';else if(W.REG==='am')kind=hx<.35?'palm':'jungle';else if(W.REG==='po')kind='pine';else if(XC[W.REG]&&kind!=='boab'&&kind!=='palm')kind=XC[W.REG].tree(hx);
  const g=G();g.position.set(x,H(x,z),z);const can=G(),bare=G(),snow=G();
  if(kind==='acacia'){const tk=seg('#6a4a30',[0,0,0],[.25*s,2.4*s,0],.13*s);g.add(tk);g.add(seg('#6a4a30',[.2*s,2*s,0],[-.6*s,2.8*s,.2*s],.07*s));g.add(seg('#6a4a30',[.2*s,2.1*s,0],[.9*s,2.8*s,-.2*s],.07*s));[[.15,3,0,1.7],[-.8,2.9,.3,1],[1,2.9,-.2,1.05]].forEach(([a,b,c,r])=>can.add(S('#86a048',a*s,b*s,c*s,r*s,r*s*.28,r*s*.85)));g.add(can,bare);g.userData={can,bare,kind,blos:[],fixed:'#86a048'};g.rotation.y=hx*6;SC.add(g);TREES.push(g);OBS.push([x,z,.4*s]);g.userData.sz=s;return g}
  if(kind==='cactusT'){g.add(Cy('#8a7a5a',.16*s,.2*s,1.4*s,0,.7*s,0,{},7));let kk=3;const pad=(x,y,z,r,dd)=>{const pd=S('#6a9a4a',x,y,z,.07*s,r*s,r*.8*s);pd.rotation.y=(kk=(kk*7)%13)*.5;can.add(pd);if(dd>0)for(const sd of[-1,1])pad(x+sd*r*.75*s,y+r*1.15*s,z+sd*.06*s,r*.82,dd-1)};pad(0,1.9*s,0,.55,3);g.add(can,bare);g.userData={can,bare,kind,blos:[],fixed:'#6a9a4a'};SC.add(g);TREES.push(g);OBS.push([x,z,.35*s]);g.userData.sz=s;return g}
  if(kind==='spinyT'){for(let i=0;i<6;i++){const a=i*1.05+hx*3;const h=(2.4+(i%3)*.6)*s;const top=[Math.cos(a)*.6*s,h,Math.sin(a)*.6*s];g.add(seg('#9aa070',[0,0,0],top,.1*s));for(let k=1;k<8;k++)can.add(S('#6a9a4a',top[0]*k/8,top[1]*k/8,top[2]*k/8,.16*s,.04*s,.16*s))}g.add(can,bare);g.userData={can,bare,kind,blos:[],fixed:'#6a9a4a'};SC.add(g);TREES.push(g);OBS.push([x,z,.4*s]);g.userData.sz=s;return g}
  if(kind==='palm'){let px=0,py=0;const lean=.5*s;for(let i=0;i<6;i++){const nx=Math.sin(i/6*1.2)*lean,ny=(i+1)*.62*s;g.add(seg('#8a6a48',[px,py,0],[nx,ny,0],(.13-.01*i)*s));px=nx;py=ny}for(let i=0;i<7;i++){const a=i/7*6.283;const f=Co('#4a9a3a',.18*s,1.5*s,px+Math.cos(a)*.6*s,py-.15*s,Math.sin(a)*.6*s,{},4);f.rotation.z=Math.cos(a)*1.9;f.rotation.x=-Math.sin(a)*1.9;f.scale.z=.25;can.add(f)}can.add(S('#6a4a2a',px,py-.1*s,0,.22*s));g.add(can,bare);g.userData={can,bare,kind,blos:[],fixed:'#4a9a3a'};g.rotation.y=hx*6;SC.add(g);TREES.push(g);OBS.push([x,z,.35*s]);g.userData.sz=s;return g}
  if(kind==='jungle'){g.add(Cy('#7a5a3a',.22*s,.3*s,4.2*s,0,2.1*s,0,{},8));for(let k=0;k<3;k++){const a=k*2.1+hx;const b=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#6a4a30'));b.scale.set(.06*s,.9*s,.7*s);b.position.set(Math.cos(a)*.3*s,.4*s,Math.sin(a)*.3*s);b.rotation.y=-a;g.add(b)}
    [[0,4.3,0,1.7],[.9,3.8,.4,1.2],[-.9,3.9,-.3,1.25],[.2,4.9,-.4,1.1],[-.3,3.7,.9,1]].forEach(([a,b,c,r])=>can.add(S('#2f7a3a',a*s,b*s,c*s,r*s,r*s*.7,r*s)));for(let k=0;k<4;k++){const a=k*1.6+hx;can.add(Cy('#4a7a2a',.025*s,.025*s,2.2*s,Math.cos(a)*1.1*s,2.9*s,Math.sin(a)*1.1*s,{},4))}
    g.add(can,bare);g.userData={can,bare,kind,blos:[],fixed:'#2f7a3a'};SC.add(g);TREES.push(g);OBS.push([x,z,.6*s]);g.userData.sz=s;return g}
  if(kind==='pine'){g.add(Cy('#7a5232',.14*s,.2*s,1*s,0,.5*s,0));for(let i=0;i<3;i++){can.add(Co('#3f8a52',(1.3-i*.3)*s,(1.3)*s,0,(1.3+i*.75)*s,0,{},9));snow.add(Co('#ffffff',(.8-i*.22)*s,.55*s,0,(1.55+i*.75)*s,0,{},9))}g.add(can,snow);snow.visible=false;g.userData={can,snow,kind}}
  else if(kind==='euc'){g.add(Cy('#e8e2d6',.12*s,.2*s,3.2*s,0,1.6*s,0));g.add(seg('#e2dccf',[0,2.2*s,0],[.7*s,3.1*s,.2*s],.07*s));g.add(seg('#e2dccf',[0,2.5*s,0],[-.6*s,3.4*s,-.2*s],.07*s));
    [[.75,3.3,.2,.75],[-.6,3.6,-.2,.8],[0,3.9,.1,.7],[.2,3.1,-.5,.6]].forEach(([a,b,c,r])=>can.add(S('#86ac8e',a*s,b*s,c*s,r*s,r*s*.6,r*s*.8)));g.add(can,bare);g.userData={can,bare,kind,blos:[]}}
  else if(kind==='boab'){g.add(S('#b8a088',0,.9*s,0,.55*s,.95*s,.55*s));g.add(Cy('#b8a088',.2*s,.35*s,.6*s,0,1.9*s,0));for(let k=0;k<5;k++){const a=k*1.25;g.add(seg('#a89078',[0,2.1*s,0],[Math.cos(a)*.7*s,2.6*s,Math.sin(a)*.7*s],.06*s))}
    [[0,2.7,0,.6],[.5,2.6,.3,.4],[-.5,2.6,-.2,.45]].forEach(([a,b,c,r])=>can.add(S('#8ab070',a*s,b*s,c*s,r*s,r*s*.5,r*s)));g.add(can,bare);g.userData={can,bare,kind,blos:[]}}
  else{g.add(Cy('#8a5a3a',.18*s,.26*s,1.8*s,0,.9*s,0));const cl=[[0,2.4,0,1.15],[.65,2.1,.2,.8],[-.6,2.15,-.1,.85],[.1,2.95,-.15,.8],[-.2,2.2,.6,.75]];cl.forEach(([a,b,c,r])=>can.add(S('#5dad4a',a*s,b*s,c*s,r*s,r*s*.9,r*s)));
    [[.6,2.6,.3],[-.5,2.8,-.2],[.2,2.2,-.6],[-.3,2.3,.5]].forEach(([a,b,c])=>bare.add(seg('#7a5232',[0,1.6*s,0],[a*s,b*s,c*s],.06*s)));g.add(can,bare);bare.visible=false;g.userData={can,bare,kind,blos:[]};
    for(let i=0;i<10;i++){const a=i*2.3,r=.9*s;const b=S('#ffc8d8',Math.cos(a)*r,(2.2+(i%3)*.3)*s,Math.sin(a)*r,.11*s,.09*s,.11*s,{noShadow:1});can.add(b);g.userData.blos.push(b)}}
  g.userData.sz=s;SC.add(g);TREES.push(g);OBS.push([x,z,.6*s]);return g}
function leafG(){return geo('leaf',()=>{const g=new T.SphereGeometry(1,8,6);g.scale(.22,.05,.14);return g})}
function buildProps(){
  /* 캠프 */
  const tent=G();tent.position.set(-1.5,H(-1.5,2.8),2.8);const tc=Co('#f0a848',1.8,2.4,0,1.2,0,{},4);tc.rotation.y=Math.PI/4;tent.add(tc);const st=Co('#fff3d6',1.82,.6,0,2.1,0,{},4);st.rotation.y=Math.PI/4;tent.add(st);
  const door=new T.Mesh(new T.CircleGeometry(.6,3),mat('#5a3a22'));door.position.set(0,.45,1.28);door.rotation.z=Math.PI/2;door.scale.set(1,1.3,1);tent.add(door);tent.rotation.y=.25;SC.add(tent);OBS.push([-1.5,2.8,1.6]);
  const post=G(Cy('#7a5232',.06,.06,2,0,1,0),S('#ffe9a0',0,2.05,0,.16,.2,.16,{em:'#ffcc55'}),Cy('#4a3a2a',.2,.12,.08,0,2.28,0));post.position.set(1.2,H(1.2,5.6),5.6);SC.add(post);OBS.push([1.2,5.6,.3]);
  W.TM=BUILD.timeMachine();W.TM.position.set(-3.6,H(-3.6,7.6),7.6);W.TM.scale.setScalar(.8);SC.add(W.TM);OBS.push([-3.6,7.6,1]);
  lantern=new T.PointLight(0xffc870,0,14,1.6);lantern.position.set(1.2,2.3,5.6);SC.add(lantern);
  const fire=G();for(let i=0;i<7;i++){const a=i/7*Math.PI*2;fire.add(S('#9a9a90',Math.cos(a)*.5,.06,Math.sin(a)*.5,.14,.09,.12))}fire.add(seg('#7a5232',[-.3,.08,-.1],[.3,.08,.1],.06));fire.add(seg('#7a5232',[-.1,.08,.3],[.1,.08,-.3],.06));fire.position.set(1.6,H(1.6,7.4),7.4);SC.add(fire);
  const sign=G(Cy('#8a5a3a',.07,.07,1.3,0,.65,0),new T.Mesh(new T.BoxGeometry(1.1,.45,.08),mat('#c89a62')));sign.children[1].position.y=1.2;sign.position.set(-4.5,H(-4.5,1),1);sign.rotation.y=.6;SC.add(sign);
  for(let i=0;i<6;i++){const x=3.5+i*.9,z=7.5-i*.15;const f=G(Cy('#c8a070',.07,.07,.8,0,.4,0));if(i<5)f.add(seg('#c8a070',[0,.55,0],[.9,.55,-.15],.04));f.position.set(x,H(x,z),z);SC.add(f)}
  /* 숲 */
  if(AUf()){oakG=G();oakG.position.set(POS.oak[0],H(POS.oak[0],POS.oak[1]),POS.oak[1]);oakG.add(Cy('#ece6da',.38,.6,5.2,0,2.6,0));for(const [a,b,c] of [[1.6,3.4,.6],[-1.5,3.9,.3],[.4,4.6,-1.2],[-.3,3.0,1.4]])oakG.add(seg('#e4ddd0',[0,b-.9,0],[a,b,c],.16));
    for(let i=0;i<5;i++){const a=i*1.3;oakG.add(seg('#d8d0c2',[0,.2,0],[Math.cos(a)*1.1,-.05,Math.sin(a)*1.1],.12))}for(let i=0;i<6;i++)oakG.add(S('#c8bfae',Math.cos(i)*.45,1+i*.6,Math.sin(i)*.45,.12,.2,.05));
    oakCanopy=G();[[1.8,4.2,.6,1.3],[-1.7,4.6,.3,1.3],[.5,5.5,-1.3,1.3],[-.3,3.7,1.6,1],[0,5.9,0,1.5]].forEach(([a,b,c,r])=>oakCanopy.add(S('#7fa88c',a,b,c,r,r*.62,r*.9)));oakG.add(oakCanopy);oakBare=G();oakG.add(oakBare);SC.add(oakG);OBS.push([POS.oak[0],POS.oak[1],1]);
    POS.koalaSpots=[[1.45,3.45,.55],[-1.35,3.95,.3],[.35,4.65,-1.05],[-.28,3.05,1.25]].map(([a,b,c])=>[POS.oak[0]+a,H(POS.oak[0],POS.oak[1])+b,POS.oak[1]+c]);}else{
  oakG=G();oakG.position.set(POS.oak[0],H(POS.oak[0],POS.oak[1]),POS.oak[1]);oakG.add(Cy('#7a5030',.42,.62,4.4,0,2.2,0));oakG.add(S('#7a5030',0,.15,0,.85,.3,.85));
  for(let i=0;i<5;i++){const a=i*1.3;oakG.add(seg('#6a4428',[0,.2,0],[Math.cos(a)*1.2,-.05,Math.sin(a)*1.2],.13))}
  oakG.add(S('#d89a30',0,1.35,.5,.18,.26,.06,{op:.85}));oakG.add(S('#f4c860',.04,1.42,.54,.05,.09,.02,{noShadow:1}));
  oakCanopy=G();[[0,5.6,0,2.2],[1.4,5.1,.4,1.4],[-1.4,5.2,-.2,1.5],[.3,6.6,-.3,1.4],[-.5,5.1,1.2,1.3],[.8,5.3,-1.2,1.3]].forEach(([a,b,c,r])=>oakCanopy.add(S('#4f9c40',a,b,c,r,r*.88,r)));oakG.add(oakCanopy);
  oakBare=G();[[1.5,5.9,.5],[-1.4,6.1,-.3],[.3,6.7,-.8],[-.4,5.7,1.3],[1,5.5,-1]].forEach(([a,b,c])=>{oakBare.add(seg('#6a4428',[0,4.2,0],[a,b,c],.12));oakBare.add(seg('#6a4428',[a,b,c],[a*1.3,b+.6,c*1.3],.06))});oakBare.visible=false;oakG.add(oakBare);SC.add(oakG);OBS.push([POS.oak[0],POS.oak[1],1]);}
  acornsG=G();if(!AUf())for(let i=0;i<7;i++){const a=i*2.1,r=1.6+(i%3)*.5;const ac=BUILD.acorn();ac.scale.setScalar(1.5);ac.rotation.z=1.2;const x=POS.oak[0]+Math.cos(a)*r,z=POS.oak[1]+Math.sin(a)*r;ac.position.set(x,H(x,z)+.04,z);acornsG.add(ac)}SC.add(acornsG);
  [[-18,-11,1.1,'r'],[-7,-15.5,1,'r'],[-13,-18,1.2,'pine'],[-21,-3,1,'pine'],[-3,-12,.9,'r'],[-19,-17,1,'r'],[-23,-9,1.1,'pine'],[-10,-21,1,'pine'],[-15,2,.9,'r'],
   [6,-12,1,'r'],[20,-8,1.1,'pine'],[22,4,1,'r'],[8,10,.9,'r'],[15,13,1,'pine'],[-12,10,1,'r'],[-16,15,1.1,'pine'],[3,20,1,'r'],[-9,21,1,'pine'],[12,19,.9,'r'],[24,-2,1,'pine'],[1,-19,1,'pine'],[-24,6,1,'r']].forEach(([x,z,s,k],i)=>tree(x,z,s,AUf()?(k==='pine'&&i%2?'boab':'euc'):k));
  if(AUf()){const rk=new T.Mesh(geo('rock2',()=>new T.SphereGeometry(1,12,8)),mat('#c8643a'));rk.scale.set(5,2.2,3);rk.position.set(19,0,-17);rk.castShadow=true;SC.add(rk);for(const [x,z,h] of [[-6,-6,1.6],[-5,-4.8,.9],[-7.2,-5.4,1.1],[16,-12,1.4],[-20,12,1.2]]){const m=Co('#c0703e',.45*h,1.6*h,0,0,0,{},7);m.position.set(x,H(x,z)+.7*h,z);SC.add(m);const m2=S('#b8683a',0,0,0,.55*h,.25*h,.55*h);m2.position.set(x,H(x,z)+.1,z);SC.add(m2)}}
  /* 낙엽 더미 */
  pileIM=new T.InstancedMesh(leafG(),mat('#ffffff'),110);const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),sv=new T.Vector3(),cc=new T.Color();const LC=['#c8783a','#a85a2a','#d89a48','#8a5a30','#b86a30'];
  for(let i=0;i<110;i++){const a=i*2.39,r=Math.sqrt(i/110)*1.5;const x=POS.pile[0]+Math.cos(a)*r,z=POS.pile[1]+Math.sin(a)*r*.8;const y=H(x,z)+.04+(1-r/1.5)*.6*(i/110<.5?1:.6);e.set(Math.random()*.6-.3,Math.random()*6,Math.random()*.6-.3);q.setFromEuler(e);sv.set(1.2,1.2,1.2);m4.compose(new T.Vector3(x,y,z),q,sv);pileIM.setMatrixAt(i,m4);pileIM.setColorAt(i,cc.set(LC[i%5]))}
  pileIM.castShadow=true;pileIM.receiveShadow=true;SC.add(pileIM);if(AUf())pileIM.visible=false;
  /* 고목 */
  logG=G();const lg=Cy('#7a5a3a',.48,.5,2.8,0,0,0,{},16);lg.rotation.z=Math.PI/2;logG.add(lg);const cap=new T.Mesh(geo('capc',()=>new T.CircleGeometry(.47,20)),mat('#d8b07a'));cap.position.x=1.41;cap.rotation.y=Math.PI/2;logG.add(cap);const cap2=cap.clone();cap2.position.x=-1.41;cap2.rotation.y=-Math.PI/2;logG.add(cap2);
  for(const r of[.32,.18]){const rg=new T.Mesh(new T.RingGeometry(r,r+.03,24),mat('#a87a48'));rg.position.x=1.42;rg.rotation.y=Math.PI/2;logG.add(rg)}
  logG.add(S('#5aa040',-.5,.42,.1,.4,.12,.3));logG.add(S('#5aa040',.6,.38,-.2,.3,.1,.25));logG.add(Cy('#f0e8d8',.03,.035,.15,.2,.55,.3));logG.add(S('#d84a3a',.2,.64,.3,.1,.06,.1));logG.add(S('#ffffff',.23,.68,.36,.02,.01,.02));
  if(AUf()){const hl=S('#2a1e14',.2,.45,.35,.16,.12,.08);logG.add(hl)}
  logG.position.set(POS.log[0],H(POS.log[0],POS.log[1])+.42,POS.log[1]);logG.rotation.y=.35;SC.add(logG);
  logMark=ringMark(POS.log[0],POS.log[1],1.6);
  /* 다람쥐 굴 */
  if(AUf()){burrowG=G();burrowG.add(S('#b87a48',0,.2,0,1.4,.45,1.1));burrowG.add(S('#2a1a10',0,.22,.95,.38,.26,.14));burrowG.add(S('#a86a3a',0,.03,1.35,.6,.05,.4));W.poop=BUILD.cubePoop();W.poop.position.set(.9,.02,1.3);W.poop.visible=false;burrowG.add(W.poop);burrowG.position.set(POS.burrow[0],H(POS.burrow[0],POS.burrow[1]),POS.burrow[1]);SC.add(burrowG);OBS.push([POS.burrow[0],POS.burrow[1],1.3])}else{
  burrowG=G();[[0,0,0,.9,.65,.8],[.9,-.1,-.3,.6,.45,.55],[-.8,-.1,-.2,.55,.4,.5],[.2,.55,-.2,.5,.35,.45]].forEach(([a,b,c,sx,sy,sz])=>{const r=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#a8a49a'));r.position.set(a,b+.3,c);r.scale.set(sx,sy,sz);r.castShadow=true;r.receiveShadow=true;burrowG.add(r)});
  const hole=S('#2a1e14',0,.18,.62,.32,.22,.1);burrowG.add(hole);burrowG.add(S('#8a6a48',0,.02,.85,.5,.05,.3));burrowG.position.set(POS.burrow[0],H(POS.burrow[0],POS.burrow[1]),POS.burrow[1]);SC.add(burrowG);OBS.push([POS.burrow[0],POS.burrow[1],1.3]);}
  /* 연못 */
  padG=G();const pad=new T.Mesh(geo('pad',()=>new T.CylinderGeometry(.75,.75,.04,24,1,false,.3,Math.PI*2-.6)),mat('#5aa84a'));pad.receiveShadow=true;padG.add(pad);const pad2=pad.clone();pad2.scale.setScalar(.6);pad2.position.set(1.1,0,.7);pad2.rotation.y=2;padG.add(pad2);
  const lf=G();for(let i=0;i<6;i++){const p=S('#ffb8d0',Math.cos(i)*.1,.08,Math.sin(i)*.1,.09,.05,.05);p.rotation.y=-i;lf.add(p)}lf.add(S('#ffe070',0,.1,0,.05));lf.position.set(1.1,.02,.7);padG.add(lf);padG.position.set(POS.pad[0],WATER+.03,POS.pad[1]);SC.add(padG);
  const pd2=pad.clone();pd2.scale.setScalar(.8);pd2.position.set(POS.pad2[0],WATER+.03,POS.pad2[1]);SC.add(pd2);
  POS.plants.forEach(([x,z],i)=>{const g=G();for(let k=0;k<4;k++){const ox=(k%2-.5)*.4,oz=(k>>1)*.3-.15,h=1.5+k*.25;g.add(Cy('#6aa84a',.025,.035,h,ox,h/2-.4,oz,{},6));if(k<3){g.add(Cy('#7a4a2a',.07,.07,.32,ox,h-.3,oz,{},8));g.add(Cy('#6aa84a',.01,.01,.15,ox,h-.08,oz,{},4))}}
    for(let k=0;k<3;k++){const l=Co('#7cba58',.06,1.3,(k-1)*.25,.25,.1,{},4);l.rotation.z=(k-1)*.35;l.scale.x=.4;g.add(l)}g.position.set(x,WATER,z);g.visible=false;SC.add(g);plantG.push(g);plantMarks.push(ringMark(x,z,.8))});
  const FC=['#ff6a6a','#ffd84a','#ffffff','#ff9ad0','#ff9a40','#b89aff'];
  POS.flowers.forEach(([x,z],i)=>{const g=G();if(AUf()){g.add(S('#5a8a4a',0,.55,0,.5,.45,.5));for(let k=0;k<6;k++){const a=k*1.05;const sp=Cy('#e0403a',.07,.07,.32,Math.cos(a)*.38,.85+(k%2)*.15,Math.sin(a)*.38,{},8);sp.rotation.z=Math.cos(a)*.4;sp.rotation.x=-Math.sin(a)*.4;g.add(sp)}g.add(Cy('#6a4a30',.05,.07,.3,0,.15,0))}else for(let k=0;k<3;k++){const f=G();const ox=(k-1)*.35,oz=(k%2)*.3-.1;f.add(Cy('#5aa040',.015,.015,.45,0,.22,0,{},5));for(let p=0;p<5;p++){const a=p/5*Math.PI*2;f.add(S(FC[i],Math.cos(a)*.09,.46,Math.sin(a)*.09,.07,.03,.07))}f.add(S('#ffe070',0,.47,0,.045,.035,.045));f.add(S('#5aa040',.08,.1,0,.08,.02,.04));f.position.set(ox,0,oz);g.add(f)}
    g.position.set(x,H(x,z),z);g.visible=false;SC.add(g);flowerG.push(g);flowerMarks.push(ringMark(x,z,.8))});
  bankG=G();if(AUf()){bankG.add(S('#8a6a48',0,0,0,1.5,.35,1));bankG.add(S('#2a1a10',-.7,.12,.4,.22,.16,.12));bankG.add(S('#6aa050',.6,.25,-.2,.5,.15,.4))}else{bankG.add(S('#4f8a3a',0,0,0,1.5,.25,1));bankG.add(S('#5a9a42',.8,.1,.3,.7,.2,.5));bankG.add(S('#8a8478',-.9,.1,.5,.25,.18,.2));for(let i=0;i<8;i++)bankG.add(Co('#6aaa4a',.05,.5,Math.cos(i*2)*1.1,.3,Math.sin(i*2)*.6,{},4))}bankG.position.set(POS.bank[0],H(POS.bank[0],POS.bank[1]),POS.bank[1]);SC.add(bankG);
  /* 풀 */
  const gg=new T.ConeGeometry(.07,.38,4);gg.translate(0,.17,0);grassIM=new T.InstancedMesh(gg,mat('#86c85e',{own:1}),4200);let n=0;const m=new T.Matrix4();let s=11;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<24000&&n<4200;i++){const x=(rnd()-.5)*(ISL*2+6),z=(rnd()-.5)*(ISL*2+6);const d=Math.hypot(x,z);if(d>islandR(Math.atan2(z,x))-4.5||pondR(x,z)<1.15||pathD(x,z)<1.2||Math.hypot(x+1.5,z-2.8)<2.2||creekD(x,z)<1.6||paddyAt(x,z)===1||flatAt(x,z)>.3)continue;for(let k=0;k<3&&n<4200;k++){e.set((rnd()-.5)*.5,rnd()*6,(rnd()-.5)*.5);q.setFromEuler(e);const sc=.7+rnd()*.6;sv.set(sc,sc,sc);const ox=x+(rnd()-.5)*.3,oz=z+(rnd()-.5)*.3;m.compose(new T.Vector3(ox,H(ox,oz)-.02,oz),q,sv);grassIM.setMatrixAt(n++,m)}}
  grassIM.count=n;grassIM.receiveShadow=true;SC.add(grassIM);
  for(let i=0;i<14;i++){const a=i*1.9,r=8+i*1.3;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(!walkable(x,z))continue;const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#b4b0a4'));rk.scale.set(.35,.22,.3);rk.position.set(x,H(x,z)+.08,z);rk.castShadow=true;SC.add(rk)}
  [[4,9],[-8,7],[18,8],[-20,8],[9,-9]].forEach(([x,z])=>{const b=G();b.userData.bush=1;[[0,.45,0,.6],[.5,.35,.2,.45],[-.45,.35,-.1,.45]].forEach(([a,y,c,r])=>b.add(S('#4f9a44',a,y,c,r)));for(let k=0;k<5;k++)b.add(S('#e84a5a',Math.cos(k*1.3)*.45,.5+Math.sin(k)*.15,Math.sin(k*1.3)*.45+.1,.06,.06,.06));b.position.set(x,H(x,z),z);SC.add(b);OBS.push([x,z,.9])});

  /* ===== 새 지역 소품 ===== */
  {let s2=77;const rr=()=>{s2=(s2*16807)%2147483647;return s2/2147483647};const AU=AUf();
   const okAt=(x,z,gap)=>{const d=Math.hypot(x,z);if(RW[W.REG]&&!RW[W.REG](x,z))return false;if(W.REG==='gc'&&gcD(x,z)<GCN.W+2)return false;if(W.REG==='hl'&&(H(x,z)>9||Math.hypot(x-HL.C[0],z-HL.C[1])<14))return false;if(W.REG==='bd'&&(H(x,z)>4.6||Math.hypot(x-BD.C[0],z-BD.C[1])<BD.RR+4))return false;if(d<24||d>islandR(Math.atan2(z,x))-5.5)return false;if(pathD(x,z)<2||creekD(x,z)<2.4||paddyAt(x,z)||flatAt(x,z)>.05||pondR(x,z)<1.4)return false;for(const o of OBS)if(Math.hypot(x-o[0],z-o[1])<(gap||2.2)+o[2])return false;return true};
   const PAL={maple:['#9ad060','#5aa840','#e0502e','#5dad4a'],ginkgo:['#a8d468','#72b84a','#f2c838','#5dad4a'],cherry:['#ffc8dc','#6ab84a','#d88a40','#5dad4a']};
   const plant=(n0,cx,cz,rad,kinds)=>{const n=Math.round(n0*(W.REG==='af'?.3:W.REG==='am'?1.35:XC[W.REG]?XC[W.REG].dens:1));let c=0;for(let i=0;i<n*30&&c<n;i++){const a=rr()*6.283,r=Math.sqrt(rr())*rad;const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;if(!okAt(x,z))continue;let k=kinds[Math.floor(rr()*kinds.length)];let pal=null;if(PAL[k]){pal=PAL[k];k='r'}if(AU)k=k==='pine'?'euc':(rr()<.3?'boab':'euc');const t=tree(x,z,.85+rr()*.45,k);if(pal&&!AU)t.userData.pal=pal;if(XC[W.REG]&&XC[W.REG].pal2&&t.userData.kind==='r')t.userData.pal=XC[W.REG].pal2;c++}};
   plant(44,RG.mtn[0],RG.mtn[1],22,['pine','pine','r','maple','ginkgo']);for(let k=0;k<10;k++){const a=k*.628+.3;plant(7,Math.cos(a)*50,Math.sin(a)*50,9,['r','pine','maple'])}
   plant(16,RG.val[0],RG.val[1]+4,15,['r','maple','maple','cherry']);
   if(W.REG==='am'){for(let k=0;k<8;k++){const a=k*.785;plant(10,Math.cos(a)*36,Math.sin(a)*36,12,['r'])}}
   plant(10,-30,28,10,['r','cherry']);plant(10,26,-30,12,['pine','r','ginkgo']);plant(8,32,30,9,['r','pine']);plant(6,-22,40,8,['r','cherry']);
   /* 대나무숲 */
   if(W.REG==='kr'){for(let i=0;i<90;i++){const a=rr()*6.283,r=Math.sqrt(rr())*8.5;const x=RG.bamboo[0]+Math.cos(a)*r,z=RG.bamboo[1]+Math.sin(a)*r;if(pathD(x,z)<1.4||creekD(x,z)<2)continue;const h=3.5+rr()*2.5;const b=G(Cy('#7ab84a',.07,.08,h,0,h/2,0,{},6));for(let k=1;k<h;k+=.7)b.add(Cy('#5a9a38',.085,.085,.05,0,k,0,{},6));for(let k=0;k<3;k++){const l=Co('#6ab040',.18,.9,Math.cos(k*2.1)*.3,h-.2-k*.4,Math.sin(k*2.1)*.3,{},4);l.rotation.z=1.2;l.rotation.y=k*2.1;b.add(l)}b.position.set(x,H(x,z),z);b.rotation.z=(rr()-.5)*.08;SC.add(b);if(i%3===0)OBS.push([x,z,.25])}}
   /* 산 정상 표지석·벤치 */
   {const x=RG.mtn[0],z=RG.mtn[1];const st=G();const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#b8b4a8'));rk.scale.set(.6,.9,.4);rk.position.y=.8;st.add(rk);st.add(new T.Mesh(new T.BoxGeometry(.5,.6,.05),mat('#f4efe2')));st.children[1].position.set(0,.95,.38);const fl=G(Cy('#8a6a48',.03,.03,2.2,0,1.1,0));const flag=new T.Mesh(new T.BoxGeometry(.7,.42,.02),mat('#e8503a'));flag.position.set(.36,1.95,0);fl.add(flag);fl.position.set(.9,0,0);st.add(fl);st.position.set(x,H(x,z),z+1.5);SC.add(st);OBS.push([x,z+1.5,.8]);W.summit=st}
   /* 논: 벼·허수아비 */
   if(W.REG==='kr'){const rg=new T.ConeGeometry(.035,.55,3);rg.translate(0,.27,0);const im=new T.InstancedMesh(rg,mat('#6cbf4a',{own:1}),3200);let n=0;const m4=new T.Matrix4();for(let x=-20;x<18&&n<3200;x+=.55)for(let z=30;z<56&&n<3200;z+=.55){if(paddyAt(x,z)!==1)continue;m4.makeTranslation(x+(rr()-.5)*.1,H(x,z),z+(rr()-.5)*.1);im.setMatrixAt(n++,m4)}im.count=n;im.receiveShadow=true;SC.add(im);W.riceIM=im;
     for(const [x,z] of [[-6,33.5],[7,40]]){const sc=G(Cy('#8a6a48',.05,.05,1.8,0,.9,0),seg('#8a6a48',[-.7,1.3,0],[.7,1.3,0],.04),S('#f0dca0',0,1.75,0,.22),Co('#c8a050',.42,.35,0,2.02,0,{},10),Cy('#e8603a',.24,.3,.55,0,1.25,0,{},8));sc.add(S('#2a2a2a',-.08,1.8,.18,.03),S('#2a2a2a',.08,1.8,.18,.03));sc.position.set(x,H(x,z),z);sc.rotation.y=rr()*.6;SC.add(sc);OBS.push([x,z,.5])}
     const hut=G();for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])hut.add(Cy('#8a6a48',.07,.07,1.8,a,.9,b));hut.add(new T.Mesh(new T.BoxGeometry(2.4,.12,2.4),mat('#b08a5a')));hut.children[4].position.y=.7;const rf=Co('#c8a860',2,1.1,0,2.3,0,{},4);rf.rotation.y=Math.PI/4;hut.add(rf);hut.position.set(16.5,H(16.5,34),34);SC.add(hut);OBS.push([16.5,34,1.6])}
   /* 갯벌: 웅덩이·말뚝·나무 데크 */
   for(let i=0;i<14;i++){const a=.12+(rr()-.5)*1.1;const R0=islandR(a);const r=R0-5-rr()*8;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(flatAt(x,z)<.5)continue;const pl=S(AU?'#6a5a40':'#8a9aa0',x,H(x,z)+.01,z,.6+rr()*.9,.02,.4+rr()*.6,{noShadow:1});SC.add(pl)}
   for(let i=0;i<8;i++){const x=34+i*.9,z=12+Math.sin(i)*.3;SC.add(Object.assign(Cy('#6a5038',.06,.07,1.2,x,H(x,z)+.4,z),{}))}
   {const dk=G();for(let i=0;i<9;i++){const p=new T.Mesh(geo('plank',()=>new T.BoxGeometry(1.6,.08,.32)),mat('#b8905a'));p.position.set(0,.35,i*.4);dk.add(p)}for(const sd of[-.7,.7])for(let i=0;i<3;i++)dk.add(Cy('#8a6a48',.05,.05,.6,sd,.1,i*1.5));dk.position.set(36.5,H(36.5,2),-1);dk.rotation.y=-.3;SC.add(dk)}
   /* 계곡: 냇가 바위 */
   for(let i=0;i<26;i++){const t=rr()*(CREEK.length-1.01);const k=Math.floor(t),f=t-k;const x=CREEK[k][0]+(CREEK[k+1][0]-CREEK[k][0])*f+(rr()-.5)*3,z=CREEK[k][1]+(CREEK[k+1][1]-CREEK[k][1])*f+(rr()-.5)*3;if(Math.hypot(x,z)<10)continue;const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat(AU?'#c08a5a':'#a8a49a'));const sc=.25+rr()*.45;rk.scale.set(sc,sc*.6,sc*.85);rk.position.set(x,H(x,z)+sc*.2,z);rk.rotation.y=rr()*6;rk.castShadow=true;SC.add(rk)}
   /* 돌다리 */
   for(const [x,z] of [[-30.5,-26],[-29,-25.4],[-27.5,-24.8]]){const st=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#c8c4b8'));st.scale.set(.5,.2,.45);st.position.set(x,-.2,z);SC.add(st)}
  }
  /* ===== 탐험 나라 소품 ===== */
  {let s4=313;const r4=()=>{s4=(s4*16807)%2147483647;return s4/2147483647};const rock=(x,z,sc,col)=>{const m=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat(col));m.scale.set(sc,sc*.7,sc*.9);m.position.set(x,H(x,z)+sc*.3,z);m.rotation.y=r4()*6;m.castShadow=true;m.receiveShadow=true;SC.add(m);OBS.push([x,z,sc*.8])};
   const free=(x,z,r)=>{const d=Math.hypot(x,z);if(d<9||d>islandR(Math.atan2(z,x))-5)return false;if(pathD(x,z)<1.8||creekD(x,z)<2||pondR(x,z)<1.4)return false;for(const o of OBS)if(Math.hypot(x-o[0],z-o[1])<r+o[2])return false;return true};
   if(W.REG==='af'){for(let i=0,n=0;i<600&&n<24;i++){const a=r4()*6.283,d=12+r4()*34;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!free(x,z,1.5))continue;const h=1.2+r4()*1.6;const tm=G(Co('#b8703a',.55,h,0,h/2,0,{},7),Co('#a8643a',.25,h*.5,.35,h*.55,.1,{},6),Co('#a8643a',.2,h*.4,-.3,h*.45,-.15,{},6));tm.position.set(x,H(x,z),z);SC.add(tm);OBS.push([x,z,.6]);n++}
     for(let i=0;i<14;i++){const a=r4()*6.283,d=r4()*10;rock(RG.mtn[0]+Math.cos(a)*d,RG.mtn[1]+Math.sin(a)*d,.6+r4()*1.4,'#c0a080')}}
   if(W.REG==='po'){for(let i=0;i<22;i++){const a=r4()*6.283,R0=islandR(a)+4+r4()*16;const x=Math.cos(a)*R0,z=Math.sin(a)*R0;const sc=1+r4()*2.6;const ib=new T.Mesh(geo('ice',()=>new T.DodecahedronGeometry(1,0)),mat(r4()<.5?'#f4faff':'#d8eef8'));ib.scale.set(sc,sc*(.6+r4()*.8),sc*.8);ib.position.set(x,-.45+sc*.25,z);ib.rotation.y=r4()*6;ib.castShadow=true;SC.add(ib)}
     {const hut=G();const b=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#d8402a'));b.scale.set(2.6,1.4,1.8);b.position.y=.9;hut.add(b);const rf=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#f4f4f0'));rf.scale.set(2.8,.18,2);rf.position.y=1.68;hut.add(rf);hut.add(Cy('#8a8a90',.05,.05,2.6,1.1,2.9,.5));const fl=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#3a6ad8'));fl.scale.set(.6,.35,.02);fl.position.set(1.4,4,.5);hut.add(fl);for(const sd of[-1,1]){const w=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#a8d8f0'));w.scale.set(.4,.35,.02);w.position.set(sd*.7,1.05,.91);hut.add(w)}hut.position.set(7,H(7,11),11);hut.rotation.y=-.4;SC.add(hut);OBS.push([7,11,1.6])}
     for(let i=0;i<10;i++){const a=r4()*6.283,d=r4()*10;rock(RG.mtn[0]+Math.cos(a)*d,RG.mtn[1]+Math.sin(a)*d,.4+r4()*.9,'#9a9890')}}
   if(W.REG==='am'){{const hut=G();for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])hut.add(Cy('#7a5a3a',.08,.08,1.6,a*.9,.8,b*.9));const fl=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#a8845a'));fl.scale.set(2.2,.12,2.2);fl.position.y=1.5;hut.add(fl);const rf=Co('#c8a860',1.9,1.2,0,2.4,0,{},4);rf.rotation.y=Math.PI/4;hut.add(rf);hut.position.set(-28,H(-28,-12),-12);SC.add(hut);OBS.push([-28,-12,1.4])}
     for(let i=0,n=0;i<600&&n<45;i++){const a=r4()*6.283,d=10+r4()*38;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!free(x,z,1))continue;const f=G();for(let k=0;k<6;k++){const l=Co('#3a9a4a',.12,1,0,.4,0,{},4);l.rotation.z=Math.cos(k)*1;l.rotation.x=Math.sin(k)*1;l.scale.z=.3;f.add(l)}f.position.set(x,H(x,z),z);SC.add(f);n++}}
   /* ===== 새 탐험 지역 상징 소품 ===== */
   const box=(col,sx,sy,sz)=>{const m=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat(col));m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;return m};
   const steamer=(x,y,z,big)=>{const puffs=[];for(let i=0;i<7;i++){const p=S('#ffffff',0,0,0,.5,.5,.5,{op:.55,own:1});p.castShadow=false;SC.add(p);puffs.push(p)}(W.steamers=W.steamers||[]).push({x,y,z,puffs,big,ph:r4()*20})};
   if(W.REG==='sa'){for(let i=0;i<9;i++){const a=i/9*6.283;const x=PC.x+Math.cos(a)*(PC.rx+2.2),z=PC.z+Math.sin(a)*(PC.rz+2.2);if(pathD(x,z)>1.4)tree(x,z,.9+r4()*.3,'palm')}
     for(const [x,z,rt] of [[22,-26,.4],[-30,24,-.6]]){const ar=G(box('#d8905a',1.4,4.2,1.4),box('#d8905a',1.4,4.2,1.4),box('#c8804a',6,1.3,1.6));ar.children[0].position.set(-2.4,2.1,0);ar.children[1].position.set(2.4,2.1,0);ar.children[2].position.set(0,4.6,0);ar.position.set(x,H(x,z),z);ar.rotation.y=rt;SC.add(ar);OBS.push([x-2.4*Math.cos(rt),z+2.4*Math.sin(rt),1]);OBS.push([x+2.4*Math.cos(rt),z-2.4*Math.sin(rt),1])}
     for(let i=0;i<18;i++){const a=r4()*6.283,d=r4()*12;rock(RG.mtn[0]+Math.cos(a)*d,RG.mtn[1]+Math.sin(a)*d,.6+r4()*1.6,'#d08a58')}}
   if(W.REG==='ga'){for(let i=0,n=0;i<500&&n<45;i++){const a=r4()*6.283,d=14+r4()*46;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!free(x,z,.8))continue;rock(x,z,.3+r4()*.8,'#2e2c2a');n++}steamer(RG.mtn[0],H(RG.mtn[0],RG.mtn[1])+.2,RG.mtn[1],0)}
   if(W.REG==='hi'){const flags=['#3a6ad8','#f4f4f0','#e8402a','#3aa858','#f2d040'];for(const [ax,az,bx,bz] of [[-6,-22,2,-28],[8,-30,14,-36],[-40,-10,-34,-16]]){const ha=H(ax,az)+2.4,hb=H(bx,bz)+2.4;SC.add(Cy('#8a6a48',.05,.05,2.6,ax,H(ax,az)+1.3,az));SC.add(Cy('#8a6a48',.05,.05,2.6,bx,H(bx,bz)+1.3,bz));for(let i=1;i<12;i++){const t=i/12;const f=box(flags[i%5],.32,.36,.02);f.position.set(ax+(bx-ax)*t,ha+(hb-ha)*t-Math.sin(t*Math.PI)*.4-.2,az+(bz-az)*t);f.rotation.y=Math.atan2(bx-ax,bz-az)+Math.PI/2;f.castShadow=false;SC.add(f)}}
     for(let i=0;i<7;i++){const a=r4()*6.283,d=8+r4()*14;const x=RG.mtn[0]+Math.cos(a)*d,z=RG.mtn[1]+Math.sin(a)*d;const c=G();let y=0;for(let k=0;k<4;k++){const r=.35-k*.07;const st=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#a8a49a'));st.scale.set(r,r*.55,r);st.position.y=y+r*.5;y+=r*.9;c.add(st)}c.position.set(x,H(x,z),z);SC.add(c)}
     {const hut=G(box('#a8a49a',3,1.6,2.4),box('#3a6ad8',3.4,.25,2.8));hut.children[0].position.y=.8;hut.children[1].position.y=1.7;hut.position.set(9,H(9,12),12);hut.rotation.y=-.3;SC.add(hut);OBS.push([9,12,1.8])}}
   if(W.REG==='mg'){for(let z=14,i=0;z<40;z+=3.3,i++){for(const x of[-4.6,2.6]){if(!OBS.some(o=>Math.hypot(o[0]-x,o[1]-z)<2))tree(x,z,1.25+r4()*.25,'boab')}}
     for(let i=0;i<70;i++){const a=r4()*6.283,d=Math.sqrt(r4())*13;const x=RG.mtn[0]+Math.cos(a)*d,z=RG.mtn[1]+Math.sin(a)*d;if(pathD(x,z)<1.5)continue;const h=1+r4()*2.6;const c=Co('#b8b4aa',.35+r4()*.3,h,x,H(x,z)+h/2,z,{},5);c.castShadow=true;SC.add(c);if(i%3===0)OBS.push([x,z,.4])}}
   if(W.REG==='mn'){for(const [x,z] of [[8,12],[12,7],[-8,13]]){const ger=G(Cy('#f4f0e6',1.5,1.5,1.3,0,.65,0,{},16),Co('#e8e2d6',1.7,.9,0,1.75,0,{},16),box('#e8702a',.7,1,.1),Cy('#c8402a',1.52,1.52,.12,0,1.1,0,{},16));ger.children[2].position.set(0,.5,1.5);ger.position.set(x,H(x,z),z);ger.rotation.y=Math.atan2(-x,-z);SC.add(ger);OBS.push([x,z,1.7])}
     {const x=-4,z=-20;const ov=G(Co('#8a8478',1.4,2.2,0,1.1,0,{},8),Cy('#8a6a48',.06,.06,2.4,0,2.6,0));for(let i=0;i<8;i++){const sc=box('#3a8ad8',.08,.9,.3);sc.position.set(Math.cos(i*.8)*.4,2.6,Math.sin(i*.8)*.4);sc.rotation.z=.6*Math.cos(i*.8);sc.rotation.x=.6*Math.sin(i*.8);sc.castShadow=false;ov.add(sc)}ov.position.set(x,H(x,z),z);SC.add(ov);OBS.push([x,z,1.4])}}
   if(W.REG==='bo'){for(const [x,z,h] of [[10,-40,9],[-6,-48,11],[16,-50,8],[48,22,7],[44,-10,8],[-50,28,7],[30,-42,9]]){const k=G();const p=Cy('#a8aca4',2.2,3,h,0,h/2,0,{},9);k.add(p);k.add(S('#2f7a3a',0,h+.4,0,2.4,1.2,2.4));for(let i=0;i<5;i++){const a=i*1.256;k.add(S('#3a8a44',Math.cos(a)*2.3,h*.4+i*.8,Math.sin(a)*2.3,.6,1,.6))}k.position.set(x,H(x,z)-.3,z);SC.add(k);OBS.push([x,z,2.6])}}
   if(W.REG==='ys'){const fx=RG.flat[0]-8,fz=RG.flat[1]-2;const rings=[['#e8802a',4.2],['#f2c040',3.4],['#7ac870',2.7],['#3ac8d8',2],['#1e6ab8',1.3]];rings.forEach(([c,r],i)=>{const d=Cy(c,r,r,.05,fx,H(fx,fz)+.04+i*.012,fz,{},28);d.receiveShadow=true;SC.add(d)});steamer(fx,H(fx,fz),fz,0);OBS.push([fx,fz,3.6]);
     for(let i=0;i<10;i++){const a=i/10*6.283;const b=box('#a8845a',1.2,.08,.5);b.position.set(fx+Math.cos(a)*5,H(fx,fz)+.35,fz+Math.sin(a)*5);b.rotation.y=-a;SC.add(b)}
     for(const [x,z] of [[RG.flat[0]-2,RG.flat[1]+7],[RG.flat[0]-14,RG.flat[1]+9],[20,-14],[-14,36]]){const cone=Co('#eee8dc',1.4,1,x,H(x,z)+.4,z,{},10);SC.add(cone);SC.add(Cy('#d8e8ec',.3,.3,.05,x,H(x,z)+.92,z,{},10));steamer(x,H(x,z)+.9,z,1);OBS.push([x,z,1.2])}}
   if(W.REG==='cr'){for(let i=0;i<30;i++){const a=i/30*6.283+r4()*.1;const R0=islandR(a)-5.5-r4()*2;const x=Math.cos(a)*R0,z=Math.sin(a)*R0;if(pathD(x,z)>1.6&&pondR(x,z)>1.5)tree(x,z,.9+r4()*.35,'palm')}
     {const pr=G();for(let i=0;i<14;i++){const p=box('#b8905a',1.6,.1,.45);p.position.set(i*.46,.45,0);pr.add(p)}for(let i=0;i<5;i++)for(const sd of[-.6,.6])pr.add(Object.assign(Cy('#8a6a48',.06,.06,1.6,i*1.5,-.2,sd),{}));const a=.1,R0=islandR(a)-3;pr.position.set(Math.cos(a)*R0,0,Math.sin(a)*R0);pr.rotation.y=-a;SC.add(pr)}}

   if(W.REG==='bd'){const C=BD.C;W.bdFx={falls:[],mist:[],clouds:null,flowers:null,lake:null,mon:null};
     /* 구름바다 */
     sea.material=mat('#f2f5fa',{own:1});sea.position.y=-5.2;
     {const n=340,geoP=new T.SphereGeometry(1,12,9),m=mat('#ffffff',{own:1});const im=new T.InstancedMesh(geoP,m,n);const o=new T.Object3D();let s5=77;const r5=()=>{s5=(s5*16807)%2147483647;return s5/2147483647};
      for(let i=0;i<n;i++){const a=r5()*6.283,rr=78+Math.pow(r5(),.8)*150;o.position.set(Math.cos(a)*rr,-5+r5()*3.2,Math.sin(a)*rr);const sc=5+r5()*12;o.scale.set(sc,sc*(.28+r5()*.2),sc*(.7+r5()*.5));o.rotation.y=r5()*6;o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=false;im.receiveShadow=false;const cg=new T.Group();cg.add(im);SC.add(cg);W.bdFx.clouds=cg}
     /* 먼 산맥 (구름 위로 솟은 봉우리들) */
     {const n=64,g1=new T.ConeGeometry(1,1,7),mR=mat('#6f84a8',{own:1}),mS=mat('#f4f8fc',{own:1});const im=new T.InstancedMesh(g1,mR,n),ic=new T.InstancedMesh(g1,mS,n);const o=new T.Object3D();let s6=901;const r6=()=>{s6=(s6*16807)%2147483647;return s6/2147483647};
      for(let i=0;i<n;i++){const a=i/n*6.283+r6()*.08,rr=120+r6()*110,h=34+r6()*62,rad=14+r6()*22,by=-34;o.position.set(Math.cos(a)*rr,by+h/2,Math.sin(a)*rr);o.scale.set(rad,h,rad*(.8+r6()*.4));o.rotation.y=r6()*6;o.updateMatrix();im.setMatrixAt(i,o.matrix);
        o.position.y=by+h-h*.16;o.scale.set(rad*.34,h*.32,rad*.34*(.9));o.updateMatrix();ic.setMatrixAt(i,o.matrix)}im.castShadow=ic.castShadow=false;SC.add(im);SC.add(ic)}
     /* 섬 둘레 바위 봉우리 (구름 위 가까운 능선) */
     for(let i=0;i<26;i++){const a=i/26*6.283+r4()*.1,rr=islandR(a)+6+r4()*16;const x=Math.cos(a)*rr,z=Math.sin(a)*rr;const h=6+r4()*12;const c=Co(r4()<.5?'#8a8078':'#7a726c',4+r4()*4,h,x,-6+h/2,z,{},6);c.rotation.y=r4()*6;c.castShadow=false;SC.add(c);if(h>12){const cp=Co('#f4f8fc',1.6,h*.25,x,-6+h-h*.12,z,{},6);cp.castShadow=false;SC.add(cp)}}
     /* 천지 물빛: 가운데 짙은 쪽빛, 가장자리 옥빛 */
     {const dsh=new T.Shape();for(let i=0;i<=72;i++){const aa=i/72*6.283;const rr=(BD.LR-2.4)*(1+.09*Math.sin(aa*3+.7)+.05*Math.sin(aa*5+1.3)+.03*Math.sin(aa*11));const px=Math.cos(aa)*rr,pz=-Math.sin(aa)*rr;i?dsh.lineTo(px,pz):dsh.moveTo(px,pz)}const deep=new T.Mesh(new T.ShapeGeometry(dsh,2),mat('#1f4fae',{op:.85,own:1}));deep.rotation.x=-Math.PI/2;deep.position.set(C[0],BD.LV+.02,C[1]);deep.renderOrder=3;SC.add(deep);W.bdFx.lake=deep;water.material.color.set('#4a9ad8');water.material.opacity=.9}
     /* 호수 위 안개 */
     for(let i=0;i<4;i++){const p=S('#ffffff',0,0,0,5+r4()*3,.7+r4()*.4,3.5+r4()*2,{op:.12,own:1});p.castShadow=false;SC.add(p);W.bdFx.mist.push({p,a:r4()*6.28,r:3+r4()*8,y:BD.LV+2.6+r4()*4,sp:.03+r4()*.04})}
     for(let i=0;i<7;i++){const a=r4()*6.283,rr=BD.RR+2+r4()*10;const p=S('#ffffff',0,0,0,3.5+r4()*3,1.1+r4()*.6,2.6+r4()*1.6,{op:.38,own:1});p.castShadow=false;SC.add(p);W.bdFx.mist.push({p,a,r:rr,y:19+r4()*5,sp:.012+r4()*.015,out:1})}
     /* 장백폭포 */
     {const a=BD.ga,ux=Math.cos(a),uz=Math.sin(a);const r1=BD.RR+2.6,x1=C[0]+ux*r1,z1=C[1]+uz*r1;const yb=H(C[0]+ux*(r1+1.4),C[1]+uz*(r1+1.4));const ht=BD.LV+.3-yb;
      const fg=new T.Group();fg.position.set(x1+ux*.15,yb,z1+uz*.15);fg.rotation.y=Math.atan2(ux,uz);
      const sheet=new T.Mesh(new T.PlaneGeometry(3,ht),mat('#e6f6ff',{op:.88,own:1}));sheet.position.set(0,ht/2,0);sheet.material.side=T.DoubleSide;fg.add(sheet);
      for(let i=0;i<14;i++){const st=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat('#ffffff',{own:1}));st.scale.set(.07+r4()*.08,ht*.28,.05);st.position.set(-1.15+i*.18,ht*r4(),.06);st.castShadow=false;fg.add(st);W.bdFx.falls.push({m:st,ht,sp:4+r4()*3})}
      const pool=Cy('#4aa8d8',1.5,1.5,.06,0,.06,1.2,{op:.9},24);fg.add(pool);SC.add(fg);
      for(let i=0;i<3;i++)steamer(x1+ux*(1.6+i*.6),yb+.2,z1+uz*(1.6+i*.6),0);
      /* 폭포 위 물길 (천지에서 흘러나오는 물) */
}
     /* 등산로 나무 계단과 난간 */
     {const P=[[1,-4],[2,-12],[2,-21.3]];for(let si=0;si<P.length-1;si++){const [ax,az]=P[si],[bx,bz]=P[si+1];const L=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az);for(let t=0;t<L;t+=.62){const x=ax+(bx-ax)*t/L,z=az+(bz-az)*t/L;const pl=box('#b07a48',1.5,.09,.3);pl.position.set(x,H(x,z)+.05,z);pl.rotation.y=ry;SC.add(pl);
        if(Math.round(t/.62)%3===0)for(const sd of[-.85,.85]){const px=x+Math.cos(ry)*sd,pz=z-Math.sin(ry)*sd;const po=Cy('#7a5030',.05,.05,.9,px,H(px,pz)+.45,pz);SC.add(po)}}}}
     /* 천지 표지석 */
     {const x=4.2,z=-20.6;const cv=document.createElement('canvas');cv.width=256;cv.height=320;const c2=cv.getContext('2d');c2.fillStyle='#5a5e62';c2.fillRect(0,0,256,320);c2.fillStyle='#f4f0e4';c2.font='bold 92px serif';c2.textAlign='center';c2.fillText('天',128,110);c2.fillText('池',128,215);c2.font='bold 34px sans-serif';c2.fillText('백두산 천지',128,288);
      const tx=new T.CanvasTexture(cv);const st=G(box('#8a8e90',1.3,1.9,.45));st.children[0].position.y=.95;const pl=new T.Mesh(new T.PlaneGeometry(1.04,1.3),new T.MeshBasicMaterial({map:tx}));pl.position.set(0,1.05,.231);st.add(pl);st.position.set(x,H(x,z),z);st.rotation.y=.15;SC.add(st);OBS.push([x,z,.8])}
     /* 946년 대폭발 화산탄 */
     {const x=-3.6,z=-10.5;const b=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#e0d8c6'));b.scale.set(2.2,1.6,1.9);b.position.set(x,H(x,z)+1.1,z);b.rotation.set(.3,.8,.1);b.castShadow=true;SC.add(b);const sg=G(Cy('#7a5030',.06,.06,1.2,0,.6,0),box('#c8a06a',1,.6,.08));sg.children[1].position.y=1.25;sg.position.set(x+2.6,H(x+2.6,z+.8),z+.8);sg.rotation.y=-.4;SC.add(sg);OBS.push([x,z,2.1]);W.BD.bomb=[x,z]}
     /* 기상대 (천문봉) */
     {const a=-1.15,rr=BD.RR+.4,x=C[0]+Math.cos(a)*rr,z=C[1]+Math.sin(a)*rr;const y=H(x,z);const ws=G(box('#f4f2ee',2.4,1.6,1.8),S('#f4f2ee',0,1.9,0,.8,.8,.8),Cy('#8a8a8a',.04,.04,1.6,.8,2.4,0));ws.children[0].position.y=.8;ws.position.set(x,y,z);ws.rotation.y=-a;SC.add(ws);OBS.push([x,z,1.6])}
     /* 부석(가벼운 화산돌) */
     for(let i=0,n=0;i<900&&n<60;i++){const a=r4()*6.283,rr=BD.RR+1+r4()*26;const x=C[0]+Math.cos(a)*rr,z=C[1]+Math.sin(a)*rr;if(bdGap(a)>.1||pathD(x,z)<1.6)continue;const y=H(x,z);if(y<5)continue;rock(x,z,.25+r4()*.7,r4()<.6?'#e2dccc':'#9a9088');n++}
     for(let i=0;i<18;i++){const a=r4()*6.283,rr=BD.LR+1.6+r4()*3.2;const x=C[0]+Math.cos(a)*rr,z=C[1]+Math.sin(a)*rr;if(bdGap(a)>.1)continue;rock(x,z,.4+r4()*1.1,'#6a6460')}
     /* 고산 화원 꽃 */
     {const n=2600,gq=new T.SphereGeometry(1,6,4);const cols=['#f2d038','#f4f2ea','#a07ae0','#ec7aa8','#f2d038','#ffffff'];const im=new T.InstancedMesh(gq,mat('#ffffff',{own:1}),n);const o=new T.Object3D();const col=new T.Color();let c=0;
      for(let i=0;i<n*4&&c<n;i++){const x=(r4()-.5)*130,z=(r4()-.5)*130;const h=H(x,z);const rc=Math.hypot(x-C[0],z-C[1]);if(h<.5||h>13.5||rc<BD.RR+1||!walkable(x,z)||pathD(x,z)<1)continue;if(Math.sin(x*.23+1)*Math.cos(z*.19)<-.15)continue;o.position.set(x,h+.14,z);o.scale.setScalar(.07+r4()*.05);o.updateMatrix();im.setMatrixAt(c,o.matrix);col.set(cols[Math.floor(r4()*cols.length)]);im.setColorAt(c,col);c++}
      im.count=c;im.castShadow=false;SC.add(im);W.bdFx.flowers=im}
     /* 전설의 그림자 */
     {const mg=G();for(let i=0;i<5;i++){const b=S('#24343a',i*2.1,0,0,1.3-i*.14,.55-i*.06,.8-i*.08,{own:1});mg.add(b);const rp=S('#ffffff',i*1.9,-.02,0,1.6-i*.15,.03,1.1-i*.1,{op:.55,own:1});mg.add(rp)}mg.position.set(C[0],BD.LV-.15,C[1]);mg.visible=false;mg.traverse(o=>o.castShadow=false);SC.add(mg);W.bdFx.mon={g:mg,on:0,a:0}}
   }
   if(RPROP[W.REG])RPROP[W.REG]({box,rock,r4,steamer});
  }
  /* 하늘 */
  const sg=new T.BufferGeometry();const sp=[];for(let i=0;i<400;i++){const a=Math.random()*Math.PI*2,b=Math.random()*1.1+.25;sp.push(Math.cos(a)*Math.cos(b)*150,Math.sin(b)*150,Math.sin(a)*Math.cos(b)*150)}sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));
  stars=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,transparent:true,fog:false}));SC.add(stars);
  for(let i=0;i<6;i++){const c=G();for(let k=0;k<4;k++)c.add(S('#ffffff',k*1.4-2,(k%2)*.6,(k%3-1)*.6,1.4-(k%2)*.3,1,1.1,{op:.92}));c.position.set(-40+i*16,15+(i%3)*2,-25+(i*13)%40);c.traverse(o=>o.castShadow=false);SC.add(c);clouds.push(c)}
  const rg=new T.BufferGeometry();const rp=new Float32Array(600*6);rg.setAttribute('position',new T.BufferAttribute(rp,3));rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xcfe0f0,transparent:true,opacity:.55}));rain.frustumCulled=false;rain.visible=false;SC.add(rain);
  for(let i=0;i<600;i++){rp[i*6]=Math.random()*40-20;rp[i*6+1]=Math.random()*12;rp[i*6+2]=Math.random()*40-20}
}
function ringMark(x,z,r){const g=G();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const d=S('#ffffff',Math.cos(a)*r,0,Math.sin(a)*r,.12,.03,.06,{noShadow:1});d.rotation.y=-a;g.add(d)}g.add(S('#ffffff',0,.6,0,.06,.25,.06,{noShadow:1}));g.add(S('#ffffff',0,.6,0,.25,.06,.06,{noShadow:1}));const y=Math.max(H(x,z),WATER)+.05;g.position.set(x,y,z);g.visible=false;SC.add(g);g.userData.y=y;return g}
/* ===== 새 탐험지 소품 ===== */
function signTx(lines,w,h,bg,fg,big){const cv=document.createElement('canvas');cv.width=512;cv.height=Math.round(512*h/w);const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const n=lines.length;lines.forEach((t,i)=>{c.font=`bold ${i===0?(big||88):46}px sans-serif`;c.fillText(t,256,cv.height*(i+.5)/n)});const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));return m}
function signPost(lines,x,z,ry,o){o=o||{};const w=o.w||1.8,h=o.h||.9;const g=G();for(const sd of[-w*.4,w*.4])g.add(Cy(o.post||'#6a4a30',.05,.05,(o.y||1.4)+h/2,sd,((o.y||1.4)+h/2)/2,0));const bd=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),mat(o.bg||'#2a6a3a'));bd.scale.set(w+.1,h+.1,.06);bd.position.y=(o.y||1.4)+h/2;g.add(bd);const s=signTx(lines,w,h,o.bg||'#2a6a3a',o.fg||'#ffffff',o.big);s.position.set(0,(o.y||1.4)+h/2,.035);g.add(s);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=-.035;g.add(s2);g.position.set(x,H(x,z),z);g.rotation.y=ry||0;SC.add(g);OBS.push([x,z,.6]);return g}
function farScen(o){sea.geometry=new T.RingGeometry(o.r0||ISL+3,300,72,1);sea.material=mat(o.col,{own:1});sea.position.y=o.y;
  const n=o.n||56,g1=o.shape==='mesa'?new T.CylinderGeometry(1,1.15,1,7):new T.ConeGeometry(1,1,7),mR=mat(o.rc,{own:1});const im=new T.InstancedMesh(g1,mR,n);const ic=o.cap?new T.InstancedMesh(g1,mat(o.cap,{own:1}),n):null;const ob=new T.Object3D();let s6=o.seed||5;const r6=()=>{s6=(s6*16807)%2147483647;return s6/2147483647};
  for(let i=0;i<n;i++){const a=i/n*6.283+r6()*.08,rr=(o.d0||115)+r6()*(o.d1||110),h=(o.h0||20)+r6()*(o.h1||40),rad=(o.w0||12)+r6()*(o.w1||18),by=o.by??(o.y-2);ob.position.set(Math.cos(a)*rr,by+h/2,Math.sin(a)*rr);ob.scale.set(rad,h,rad*(.7+r6()*.5));ob.rotation.y=r6()*6;ob.updateMatrix();im.setMatrixAt(i,ob.matrix);
    if(ic){ob.position.y=by+h-h*.16;ob.scale.set(rad*.34,h*.32,rad*.3);ob.updateMatrix();ic.setMatrixAt(i,ob.matrix)}}im.castShadow=false;SC.add(im);if(ic){ic.castShadow=false;SC.add(ic)}}
function stairsAlong(P,box,col){for(let si=0;si<P.length-1;si++){const [ax,az]=P[si],[bx,bz]=P[si+1];const L=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az);for(let t=0;t<L;t+=.62){const x=ax+(bx-ax)*t/L,z=az+(bz-az)*t/L;const pl=box(col||'#b07a48',1.5,.09,.3);pl.position.set(x,H(x,z)+.05,z);pl.rotation.y=ry;SC.add(pl);if(Math.round(t/.62)%3===0)for(const sd of[-.85,.85]){const px=x+Math.cos(ry)*sd,pz=z-Math.sin(ry)*sd;SC.add(Cy('#7a5030',.05,.05,.9,px,H(px,pz)+.45,pz))}}}}
function instDots(n,cols,okf,sz,r4){const gq=new T.SphereGeometry(1,6,4);const im=new T.InstancedMesh(gq,mat('#ffffff',{own:1}),n);const o=new T.Object3D();const col=new T.Color();let c=0;for(let i=0;i<n*5&&c<n;i++){const x=(r4()-.5)*136,z=(r4()-.5)*136;const h=H(x,z);if(!okf(x,z,h))continue;o.position.set(x,h+.13,z);o.scale.setScalar(sz*(.8+r4()*.5));o.updateMatrix();im.setMatrixAt(c,o.matrix);col.set(cols[Math.floor(r4()*cols.length)]);im.setColorAt(c,col);c++}im.count=c;im.castShadow=false;SC.add(im);return im}
RPROP.hl=({box,rock,r4})=>{const C=HL.C;
  for(let i=0;i<34;i++){const a=i/34*6.283+r4()*.1,rr=HL.cr+.4+r4()*1.6;const x=C[0]+Math.cos(a)*rr,z=C[1]+Math.sin(a)*rr;if(pathD(x,z)<1.4)continue;rock(x,z,.6+r4()*1.4,r4()<.5?'#a8a49c':'#8a8680')}
  /* 돌하르방 */
  for(const [x,z,ry] of [[-2.6,9.5,.2],[2.6,9.5,-.2]]){const g=G(Cy('#4a4642',.5,.6,1.5,0,.75,0,{},10),S('#4a4642',0,1.85,0,.5,.6,.48),Cy('#3e3a36',.5,.55,.4,0,2.45,0,{},10),S('#3e3a36',0,2.68,0,.42,.16,.42),S('#5a5650',0,1.78,.42,.15,.24,.12),S('#2a2826',-.2,2,.4,.07),S('#2a2826',.2,2,.4,.07));g.position.set(x,H(x,z),z);g.rotation.y=ry;SC.add(g);OBS.push([x,z,.7])}
  /* 검은 현무암 돌담 */
  for(const [ax,az,bx,bz] of [[-22,22,-6,24],[-22,22,-24,36],[8,24,24,22],[24,22,26,34],[-6,40,10,42]]){const L=Math.hypot(bx-ax,bz-az);for(let t=0;t<L;t+=.55){const x=ax+(bx-ax)*t/L,z=az+(bz-az)*t/L;const m=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat(r4()<.5?'#3a3634':'#4a4440'));const sc=.32+r4()*.12;m.scale.set(sc,sc*.85,sc);m.position.set(x,H(x,z)+.25+(r4()<.5?.42:0),z);m.rotation.set(r4()*3,r4()*3,0);m.castShadow=true;SC.add(m)}}
  /* 구상나무 숲: 살아 있는 나무와 말라 죽은 하얀 나무 */
  for(let i=0,n=0;i<1600&&n<130;i++){const x=(r4()-.5)*110,z=(r4()-.5)*110;const h=H(x,z);const r=Math.hypot(x-C[0],z-C[1]);if(h<8.6||h>14||r<HL.cr+2.2||pathD(x,z)<1.6||creekD(x,z)<2)continue;const dead=r4()<.38;const g=G();if(dead){g.add(Cy('#d8d4cc',.08,.14,2.2,0,1.1,0,{},6));for(let k=0;k<4;k++){const b=Cy('#d0ccc2',.03,.04,.7,0,1.2+k*.22,0);b.rotation.z=1.2*(k%2?1:-1);b.rotation.y=k*1.3;g.add(b)}}else{g.add(Cy('#5a4030',.08,.12,.6,0,.3,0));for(let k=0;k<3;k++)g.add(Co(k%2?'#24543a':'#2a6044',.75-k*.18,1-k*.12,0,.9+k*.6,0,{},8))}g.position.set(x,h,z);g.scale.setScalar(.85+r4()*.4);SC.add(g);n++}
  /* 철쭉 분홍 꽃밭 + 바닷가 유채꽃 */
  W.hlFx={azalea:instDots(2400,['#ec6aa8','#f48ac0','#d8508e','#ffffff'],(x,z,h)=>h>5.5&&h<12.6&&pathD(x,z)>1&&Math.sin(x*.27)*Math.cos(z*.23)>-.2&&walkable(x,z),.11,r4),rape:instDots(1800,['#f4d020','#f8e040','#e8c010'],(x,z,h)=>z>32&&h>.1&&h<3&&walkable(x,z)&&Math.sin(x*.35)*Math.cos(z*.4)>-.1,.1,r4)};
  /* 등산 데크 계단 · 백록담 표지석 */
  stairsAlong([[0,2],[0,-8],[0,-14],[0,-18.6]],box);
  {const x=1.8,z=-17.6;const st=G(box('#3e3a36',1.1,1.5,.4));st.children[0].position.y=.75;const s=signTx(['백록담','한라산 1,947m'],.9,1.1,'#3e3a36','#f4f0e4',120);s.position.set(0,.85,.21);st.add(s);st.position.set(x,H(x,z),z);st.rotation.y=.1;SC.add(st);OBS.push([x,z,.6])}
  signPost(['한라산 국립공원','성판악 탐방로 ↑'],3.6,6,-.25,{w:2.2,h:1,bg:'#2a5a3a'});
  /* 오름 꼭대기 분화구 둘레 풀 · 화산 바위 */
  for(let i=0;i<40;i++){const a=r4()*6.283,d=8+r4()*58;const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!walkable(x,z)||pathD(x,z)<1.5||Math.hypot(x,z)<9)continue;rock(x,z,.3+r4()*.9,'#3e3a38')}
  /* 해녀 테왁(바다) */
  for(let i=0;i<5;i++){const a=1.2+i*.12,R0=islandR(a)+3+i;const x=Math.cos(a)*R0,z=Math.sin(a)*R0;const tw=S('#f06a2a',x,-.45,z,.35,.28,.35);SC.add(tw)}};
RPROP.dz=({box,rock,r4})=>{for(let i=0,n=0;i<2400&&n<190;i++){const x=(r4()-.5)*130,z=-20-r4()*48;if(z>DZ.fz(x)-2||Math.abs(z-DZ.rz(x))<6||Math.hypot(x,z)>islandR(Math.atan2(z,x))-4)continue;const t=tree(x,z,.85+r4()*.5,r4()<.55?'pine':'r');n++}
  farScen({col:'#5a8a48',y:-1.2,rc:'#4a6a5a',cap:null,n:60,h0:14,h1:28,w0:16,w1:20,d0:100,d1:120,seed:31});
  /* 강물 */
  {const wp=new T.Mesh(new T.PlaneGeometry(180,180),mat('#4a8ab0',{op:.92,own:1}));wp.rotation.x=-Math.PI/2;wp.position.y=-.55;wp.renderOrder=1;SC.add(wp)}
  /* 철책 */
  {const wire=mat('#8a9090');for(let x=-66;x<=66;x+=1.7){const z=DZ.fz(x);if(Math.hypot(x,z)>islandR(Math.atan2(z,x))-3)continue;const y=H(x,z);SC.add(Cy('#5a5e60',.06,.06,2.6,x,y+1.3,z));const x2=x+1.7,z2=DZ.fz(x2);const L=Math.hypot(1.7,z2-z),ry=Math.atan2(1.7,z2-z);for(const hh of[.6,1.2,1.8,2.4]){const w=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),wire);w.scale.set(.025,.025,L);w.position.set(x+.85,y+hh,(z+z2)/2);w.rotation.y=ry;w.castShadow=false;SC.add(w)}
    if(Math.round(x/1.7)%3===0){const rb=['#e8402a','#f2c040','#3a8ad8','#ffffff','#3aa858'][Math.abs(Math.round(x))%5];const r=box(rb,.12,.38,.03);r.position.set(x+.4,y+1.5,z+.05);r.castShadow=false;SC.add(r)}
    if(Math.round(x/1.7)%7===0){const t=signTx(['지뢰','출입 금지'],.6,.5,'#e8402a','#ffffff',110);t.position.set(x+.85,y+1,(z+z2)/2+.06);t.rotation.y=ry-Math.PI/2;SC.add(t)}}}
  /* 감시 초소 */
  for(const x of [-34,8,40]){const z=DZ.fz(x)+2.2;const g=G(box('#7a8a6a',1.8,2.4,1.8),box('#5a6a4a',2.2,.25,2.2),box('#2a2e30',1.4,.4,.06));g.children[0].position.y=1.2;g.children[1].position.y=2.5;g.children[2].position.set(0,1.8,.91);g.position.set(x,H(x,z),z);SC.add(g);OBS.push([x,z,1.4])}
  /* 평화 전망대 */
  {const x=16,z=2;const y=H(x,z);const g=G(box('#e8e4dc',5,2.6,3.4),box('#2a4a6a',5.2,.9,.1),box('#9a8a78',5.6,.25,4),box('#2a4a6a',.1,.9,3.5),box('#2a4a6a',.1,.9,3.5),box('#7a6a58',1.2,1.8,.1));g.children[0].position.y=1.3;g.children[1].position.set(0,1.7,-1.72);g.children[2].position.y=2.7;g.children[3].position.set(-2.55,1.7,0);g.children[4].position.set(2.55,1.7,0);g.children[5].position.set(0,.9,1.72);g.position.set(x,y,z);SC.add(g);OBS.push([x,z,2.8]);for(const sx of[-1.6,0,1.6]){const sc=G(Cy('#4a4e52',.04,.04,1,0,.5,0),Cy('#2a6ab0',.1,.13,.55,0,1.05,.1));sc.children[1].rotation.x=1.3;sc.position.set(x+sx,y,z-2.6);SC.add(sc)}signPost(['평화 전망대'],x+3.4,z+2.4,0,{w:1.8,h:.7,bg:'#3a5a7a'})}
  /* 녹슨 증기기관차 */
  {const x=-14,z=DZ.fz(-14)+4.5;const y=H(x,z);const rust='#8a4a2a',dk='#5a3020';const g=G(Cy(rust,.9,.9,4.2,0,1.3,0,{},14),box(dk,1.9,2.2,1.6),box(rust,2.2,.5,6.2),Cy(dk,.32,.4,.9,0,2.5,1.4,{},10));g.children[0].rotation.x=Math.PI/2;g.children[1].position.set(0,1.6,-2.2);g.children[2].position.y=.45;for(const zz of[-2,-.6,.8,2])for(const sd of[-.95,.95]){const wh=Cy('#3a2a20',.55,.55,.16,sd,.55,zz,{},14);wh.rotation.z=Math.PI/2;g.add(wh)}g.position.set(x,y,z);g.rotation.y=1.2;g.rotation.z=.12;SC.add(g);OBS.push([x,z,3]);W.DZ.train=[x,z];for(let i=0;i<10;i++){const a=r4()*6.28;rock(x+Math.cos(a)*3.2,z+Math.sin(a)*3.2,.2+r4()*.3,'#6a4a3a')}signPost(['철마는 달리고 싶다','장단역 증기기관차'],x+3.6,z+2,-.3,{w:2.4,h:.9,bg:'#5a3a2a',big:64})}
  /* 강 건너 갈대·습지 */
  W.dzFx={reed:instDots(2200,['#c8b878','#b8a868','#d8c888'],(x,z,h)=>z<DZ.fz(x)-1&&Math.abs(z-DZ.rz(x))<10&&h>-.4&&h<1.4,.09,r4)}};
RPROP.gc=({box,rock,r4})=>{farScen({col:'#c8a878',y:GCN.PH-.35,r0:ISL+1,rc:'#c05a32',cap:'#e8cfa0',shape:'mesa',n:46,h0:6,h1:14,w0:7,w1:12,d0:120,d1:120,by:GCN.PH-2,seed:77});
  {const wp=new T.Mesh(new T.PlaneGeometry(190,190),mat('#3a9a8a',{op:.9,own:1}));wp.rotation.x=-Math.PI/2;wp.position.y=-.5;SC.add(wp)}
  /* 스카이워크 (유리 다리) */
  {const x=-2;let rz=4;while(rz>-24&&H(x,rz)>GCN.PH-.6)rz-=.25;const z=rz+4.2;const y=GCN.PH+.05;const g=G();const glass=mat('#bfe8f8',{op:.45,own:1});const fr=mat('#8a8e92');const seg=(px,pz,lx,lz)=>{const b=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),glass);b.scale.set(lx,.08,lz);b.position.set(px,0,pz);g.add(b);for(const s of[-1,1]){const r=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),glass);if(lx>lz){r.scale.set(lx,1,.05);r.position.set(px,.5,pz+s*lz/2)}else{r.scale.set(.05,1,lz);r.position.set(px+s*lx/2,.5,pz)}g.add(r)}};seg(-3,-5,1.6,10);seg(3,-5,1.6,10);seg(0,-10.2,7.6,1.6);const tr=new T.Mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),fr);tr.scale.set(7.8,.12,.3);tr.position.set(0,-.1,-11);g.add(tr);g.position.set(x,y+.05,z);SC.add(g);W.GCN.sky=[x,z-10]}
  signPost(['그랜드캐니언','GRAND CANYON'],4.6,6.5,-.2,{w:2.4,h:1,bg:'#5a3a22',big:72});
  /* 지그재그 노새길 */
  /* 파월 탐험대 나무배 */
  {const bx=6,bz=-26.2;const g=G(box('#a8784a',.9,.35,3),box('#8a5a32',.95,.1,3.1));g.children[0].position.y=.18;g.position.set(bx,H(bx,bz)+.05,bz);g.rotation.y=.4;SC.add(g);W.GCN.boat=[bx,bz];signPost(['파월 탐험대','1869'],bx+1.8,bz+1.6,-.4,{w:1.6,h:.8,bg:'#5a3a22',big:64,y:1})}
  /* 향나무·폰데로사소나무 (위 평지) */
  for(let i=0,n=0;i<1400&&n<110;i++){const x=(r4()-.5)*120,z=(r4()-.5)*120;const h=H(x,z);if(h<GCN.PH-.5||gcD(x,z)<GCN.W+1||pathD(x,z)<1.5||!walkable(x,z)||Math.hypot(x,z)<9)continue;const g=G();if(r4()<.6){g.add(Cy('#6a4a30',.06,.1,.5,0,.25,0));g.add(S('#5a7a4a',0,.75,0,.55,.5,.55));g.add(S('#6a8a52',.25,.95,.1,.35))}else{g.add(Cy('#7a4a2a',.1,.16,1.8,0,.9,0));for(let k=0;k<3;k++)g.add(Co('#3a6a3a',.8-k*.2,1.1,0,1.5+k*.7,0,{},8))}g.position.set(x,h,z);g.scale.setScalar(.9+r4()*.5);SC.add(g);n++}
  for(let i=0,n=0;i<900&&n<70;i++){const x=(r4()-.5)*120,z=(r4()-.5)*120;const dc=gcD(x,z);if(dc>GCN.W||dc<4)continue;const h=H(x,z);if(slopeAt(x,z)>.7)continue;rock(x,z,.35+r4()*1.1,r4()<.5?'#b8603a':'#d8a070');n++}};
RPROP.a51=({box,rock,r4})=>{farScen({col:'#d8c098',y:-.4,rc:'#9a7a64',cap:'#c8b090',n:52,h0:14,h1:26,w0:16,w1:22,d0:100,d1:120,seed:51});
  /* 기지: 활주로·격납고·관제탑·레이더 */
  {const run=box('#4a4c50',4,.05,52);run.position.set(-6,.07,-20);run.rotation.y=1.25;run.receiveShadow=true;SC.add(run);for(let i=-22;i<=22;i+=4){const m=box('#f4f4f0',.25,.06,1.8);m.position.set(-6+Math.sin(1.25)*i,.09,-20+Math.cos(1.25)*i);m.rotation.y=1.25;m.castShadow=false;SC.add(m)}
   for(const [x,z] of [[-24,-38],[-17,-39],[-10,-38.5]]){const hg=Cy('#c8ccd0',3,3,6,x,0,z,{},16,);hg.rotation.x=Math.PI/2;hg.scale.set(1,1,.9);SC.add(hg);const dr=box('#5a5e62',4.6,2.6,.1);dr.position.set(x,1.3,z+3);SC.add(dr)}
   {const tw=G(box('#d8dcd8',1.4,6,1.4),box('#2a4a5a',2.2,1.2,2.2),box('#d8dcd8',2.4,.15,2.4));tw.children[0].position.y=3;tw.children[1].position.y=6.6;tw.children[2].position.y=7.3;tw.position.set(-2,0,-40);SC.add(tw)}
   {const rd=G(Cy('#8a8e92',.12,.12,3,0,1.5,0),S('#e8ecee',0,3.4,0,1.4,.45,1.4));rd.children[1].rotation.x=.7;rd.position.set(4,0,-42);SC.add(rd);W.A5.radar=rd}}
  /* 철조망 울타리와 경고판 */
  {const [x0,z0,x1,z1]=A5.base;const fence=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az);for(let t=0;t<=L;t+=2){const x=ax+(bx-ax)*t/L,z=az+(bz-az)*t/L;SC.add(Cy('#8a8e90',.05,.05,2.2,x,H(x,z)+1.1,z))}const w=box('#b8bcc0',L,1.8,.02);w.material=mat('#c8ccd0',{op:.35,own:1});w.position.set((ax+bx)/2,H((ax+bx)/2,(az+bz)/2)+1,(az+bz)/2);w.rotation.y=-Math.atan2(bz-az,bx-ax);w.castShadow=false;SC.add(w)};fence(x0,z1,x1,z1);fence(x0,z0,x0,z1);fence(x1,z0,x1,z1);
   for(const x of[-22,-6,10,24]){const t=signTx(['경고','출입 금지 구역','허가 없이 들어갈 수 없어요'],1.4,1,'#f4f0e4','#c8302a',90);t.position.set(x,1.4,z1+.06);SC.add(t)}}
  /* 외계인 고속도로 · 표지판 · 검은 우체통 · 식당 */
  {const rd=box('#3a3c40',140,.04,3);rd.position.set(0,.06,28);rd.receiveShadow=true;SC.add(rd);for(let x=-66;x<66;x+=3){const m=box('#f2c030',1.4,.05,.12);m.position.set(x,.09,28+2*Math.sin(x*.03));m.castShadow=false;SC.add(m)}
   signPost(['외계인 고속도로','EXTRATERRESTRIAL HWY 375'],6,25,0,{w:2.6,h:1.2,bg:'#2a6a3a',big:66});W.A5.sign=[6,25];
   {const mb=G(Cy('#4a4a4a',.05,.05,1,0,.5,0),box('#1a1a1a',.5,.4,.7));mb.children[1].position.y=1.1;mb.position.set(-8,H(-8,24.5),24.5);SC.add(mb)}
   {const x=20,z=33;const g=G(box('#f0e8d8',5,2.2,3.4),box('#8a4a2a',5.4,.2,3.8),Cy('#c8ccd0',1.2,1.4,.25,0,2.9,0,{},16),S('#9ad8a0',0,3.1,0,.45,.3,.45));g.children[0].position.y=1.1;g.children[1].position.y=2.3;g.position.set(x,H(x,z),z);SC.add(g);OBS.push([x,z,2.6]);signPost(['외계인 식당','LITTLE A\'LE\'INN'],x-3.6,z-2.6,0,{w:2.4,h:.9,bg:'#3a3a6a',big:66})}}
  /* 여호수아나무 */
  for(let i=0,n=0;i<1400&&n<95;i++){const x=(r4()-.5)*120,z=(r4()-.5)*120;const h=H(x,z);if(h>3||!walkable(x,z)||a5lake(x,z)<1.15||Math.abs(z-28)<3||pathD(x,z)<1.5||Math.hypot(x,z)<8)continue;const g=G(Cy('#8a7a5a',.12,.16,1.4,0,.7,0));const arms=2+Math.floor(r4()*3);for(let k=0;k<arms;k++){const a=k/arms*6.28+r4();const ar=Cy('#8a7a5a',.08,.1,1,Math.cos(a)*.35,1.6,Math.sin(a)*.35);ar.rotation.z=Math.cos(a)*.7;ar.rotation.x=-Math.sin(a)*.7;g.add(ar);g.add(S('#4a6a3a',Math.cos(a)*.7,2.15,Math.sin(a)*.7,.32,.3,.32))}g.add(S('#4a6a3a',0,1.55,0,.3));g.position.set(x,h,z);g.scale.setScalar(.9+r4()*.5);SC.add(g);OBS.push([x,z,.5]);n++}
  for(let i=0;i<60;i++){const x=(r4()-.5)*120,z=(r4()-.5)*120;if(!walkable(x,z)||a5lake(x,z)<1.1||Math.abs(z-28)<3)continue;rock(x,z,.3+r4()*.7,'#a88a6a')}
  /* 미확인 비행 물체 (전설 단계에서만 나타남) */
  {const u=G(Cy('#c8ccd0',1.8,.6,.45,0,0,0,{},24),S('#9ae8d0',0,.35,0,.8,.55,.8,{op:.8,own:1}),Cy('#c8ccd0',.6,1.8,.3,0,-.35,0,{},24));for(let i=0;i<8;i++){const a=i/8*6.28;const l=S('#ffe060',Math.cos(a)*1.6,-.1,Math.sin(a)*1.6,.14);l.material=mat('#ffe060',{own:1});l.material.emissive&&l.material.emissive.set('#ffd040');u.add(l)}u.visible=false;u.traverse(o=>o.castShadow=false);SC.add(u);W.A5.ufo=u}};

/* ---------- 환경 ---------- */
function mixC(a,b,k){return new T.Color(a).lerp(new T.Color(b),Math.max(0,Math.min(1,k)))}
let envNow={tod:.3,season:0,rain:0};
function setEnv(env){if(XRf())W.vital=1;envNow=env;const tod=env.tod;const dayK=smooth(Math.min((tod-.0)/.08,(0.68-tod)/.07,1));const dusk=Math.max(0,1-Math.abs(tod-.63)/.06),dawn=Math.max(0,1-Math.abs(tod-.03)/.05);
  let sky=mixC('#1c2550','#9fd8f0',dayK);sky.lerp(new T.Color('#f4b48a'),Math.max(dusk,dawn)*.7);if(env.rain)sky.lerp(new T.Color('#8a98a8'),env.rain*.6);if(env.season===3&&dayK>.5)sky.lerp(new T.Color('#cfe2ee'),.35);
  if(FLATB)sky.lerp(new T.Color('#7fc8d8'),.35);if(W.REG==='af'){sky.lerp(new T.Color('#f8c486'),.38*dayK);SC.fog.near=50;SC.fog.far=120}else if(W.REG==='am'){sky.lerp(new T.Color('#a8ccb4'),.5*dayK);SC.fog.near=16;SC.fog.far=58}else if(XC[W.REG]){const xc=XC[W.REG];sky.lerp(new T.Color(xc.sky[0]),xc.sky[1]*dayK);SC.fog.near=xc.fog[0];SC.fog.far=xc.fog[1]}SC.background.copy(sky);SC.fog.color.copy(sky);if(FX.skyU){FX.skyU.bot.value.copy(sky).lerp(new T.Color('#ffffff'),dayK*.25);FX.skyU.top.value.copy(mixC('#0e1538','#3d9be0',dayK));if(dusk>.1||dawn>.1)FX.skyU.top.value.lerp(new T.Color('#7a6ab8'),Math.max(dusk,dawn)*.6);if(env.rain)FX.skyU.top.value.lerp(new T.Color('#7a8898'),env.rain*.7)}
  sun.intensity=(.2+.5*dayK)*(1-env.rain*.4);sun.color.copy(mixC('#8a9ae0','#fff2dc',dayK));if(dusk>.1)sun.color.lerp(new T.Color('#ffb070'),dusk*.6);
  hemi.intensity=(.36+.22*dayK)*(1-env.rain*.2);hemi.color.copy(mixC('#7a88d0','#ffffff',dayK));hemi.groundColor.copy(mixC('#2a2a48','#8a9a70',dayK));
  lantern.intensity=(1-dayK)*1.6;stars.material.opacity=Math.max(0,1-dayK*1.4)*(1-env.rain);stars.visible=stars.material.opacity>.02;
  const glow=(1-dayK)*.5+env.rain*.1;for(const k in MC){const m=MC[k];if(m.userData.base&&!m.vertexColors)m.emissive.setScalar(glow*.35)}
  ground.material.emissive.setScalar(glow*.12);
  const se=AUf()?1:W.REG==='po'?3:env.season;setGroundColors(se);if(W.riceIM)W.riceIM.material.color.set(['#9ad86a','#6cbf4a','#e8c048','#c8b088'][se]);
  for(const t of TREES){const u=t.userData;if(!u.pal&&XC[W.REG]&&XC[W.REG].pal2)u.pal=XC[W.REG].pal2;if(u.kind==='euc'||u.kind==='boab'||u.fixed){u.col='#'+new T.Color(u.fixed||(u.kind==='euc'?'#86ac8e':'#8ab070')).lerp(new T.Color('#a8a070'),(1-(W.vital??1))*.55).getHexString()}else if(u.kind==='pine'){u.snow.visible=se===3}else{u.can.visible=se!==3;u.bare.visible=se===3;u.col='#'+new T.Color((u.pal||['#86c85a','#5dad4a','#e8a040','#5dad4a'])[se]).lerp(new T.Color('#a8a070'),(1-(W.vital??1))*.55).getHexString();u.can.children.forEach(c=>{if(u.blos.includes(c))c.visible=se===0})}}
  oakCanopy.visible=se!==3;oakBare.visible=se===3;oakG.userData.cols=oakCanopy.children.map((c,i)=>AUf()?'#7fa88c':['#7cc058','#4f9c40',i%2?'#e0903a':'#d0642e','#4f9c40'][se]);acornsG.visible=se===2;
  water.material.color.copy(se===3?new T.Color('#e8f4fa'):mixC(AUf()?'#9a8a58':'#8a9a58',AUf()?'#4aaec8':'#48bde8',(env.water||60)/85));water.material.opacity=se===3?.88:.62+(1-(env.water||60)/100)*.25;
  padG.visible=se!==3;
  rain.visible=env.rain>.05;}
/* ---------- 그래픽 강화: 하늘·바람·물결·날림·그림자·먼지 ---------- */
const FX={};const windU={value:0};W.windU=windU;
function softCaus(cx,s){cx.clearRect(0,0,s,s);let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<34;i++){const x=rnd()*s,y=rnd()*s,r=10+rnd()*22,al=.1+rnd()*.16;for(const ox of[-s,0,s])for(const oy of[-s,0,s]){const g=cx.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);g.addColorStop(0,`rgba(255,255,240,${al})`);g.addColorStop(.6,`rgba(255,255,240,${al*.45})`);g.addColorStop(1,'rgba(255,255,240,0)');cx.fillStyle=g;cx.beginPath();cx.ellipse(x+ox,y+oy,r,r*.7,i,0,7);cx.fill()}}}
function canvasTex(sz,fn){const cv=document.createElement('canvas');cv.width=cv.height=sz;fn(cv.getContext('2d'),sz);const t=new T.CanvasTexture(cv);return t}
function buildFX(){
  /* 하늘 돔 */
  FX.skyU={top:{value:new T.Color('#5fb4ea')},bot:{value:new T.Color('#cfeefa')}};
  FX.sky=new T.Mesh(new T.SphereGeometry(170,24,12),new T.ShaderMaterial({uniforms:FX.skyU,side:T.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying float vy;void main(){vy=normalize(position).y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 top,bot;varying float vy;void main(){float k=smoothstep(-.05,.55,vy);gl_FragColor=vec4(mix(bot,top,k),1.);}'}));FX.sky.renderOrder=-10;FX.sky.frustumCulled=false;SC.add(FX.sky);
  /* 물결 반짝임 */
  const sparkle=canvasTex(256,(c,s)=>{c.clearRect(0,0,s,s);for(let i=0;i<70;i++){const x=Math.random()*s,y=Math.random()*s,w=6+Math.random()*22;c.strokeStyle=`rgba(255,255,255,${.25+Math.random()*.5})`;c.lineWidth=1.5+Math.random()*2;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y-3,x+w/2,y);c.stroke()}});
  sparkle.wrapS=sparkle.wrapT=T.RepeatWrapping;FX.sparkle=sparkle;
  const sm=bend(new T.MeshBasicMaterial({map:sparkle,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));sm.map.repeat.set(.16,.16);
  FX.wsp=new T.Mesh(water.geometry,sm);FX.wsp.position.copy(water.position);FX.wsp.position.y+=.015;FX.wsp.renderOrder=3;SC.add(FX.wsp);
  const sp2=sparkle.clone();sp2.needsUpdate=true;sp2.wrapS=sp2.wrapT=T.RepeatWrapping;sp2.repeat.set(.08,.08);const sm2=bend(new T.MeshBasicMaterial({map:sp2,transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending}));FX.seaSp=new T.Mesh(sea.geometry,sm2);FX.seaSp.rotation.x=-Math.PI/2;FX.seaSp.position.y=sea.position.y+.02;SC.add(FX.seaSp);
  /* 물가 거품 */
  const pts=[];for(let i=0;i<=72;i++){const a=i/72*Math.PI*2;let r=1;for(let it=0;it<6;it++){const x=PC.x+Math.cos(a)*PC.rx*r,z=PC.z+Math.sin(a)*PC.rz*r;r*=1.0/pondR(x,z)}pts.push(new T.Vector3(PC.x+Math.cos(a)*PC.rx*r,WATER+.02,PC.z+Math.sin(a)*PC.rz*r))}
  FX.foam=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),120,.07,4,true),bend(new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false})));SC.add(FX.foam);
  const isl=[];for(let i=0;i<=120;i++){const a=i/120*Math.PI*2;let lo=10,hi=40;for(let it=0;it<18;it++){const m=(lo+hi)/2;H(Math.cos(a)*m,Math.sin(a)*m)>-.5?lo=m:hi=m}isl.push(new T.Vector3(Math.cos(a)*lo,-.5,Math.sin(a)*lo))}
  FX.surf=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(isl,true),240,.14,4,true),bend(new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false})));SC.add(FX.surf);
  /* 풀 바람 */
  const gm=grassIM.material;gm.onBeforeCompile=sh=>{sh.uniforms.uT=windU;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.45+instanceMatrix[3].z*.31;transformed.x+=sin(uT*2.2+ph)*position.y*.45;transformed.z+=cos(uT*1.7+ph)*position.y*.2;\n#endif').replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.y-=mvPosition.z*mvPosition.z*'+BEND.toFixed(5)+';\ngl_Position=projectionMatrix*mvPosition;')};gm.customProgramCacheKey=()=>'grasswind';gm.needsUpdate=true;
  /* 들꽃 */
  const fg=new T.SphereGeometry(.07,6,4);FX.wild=new T.InstancedMesh(fg,mat('#ffffff',{own:1}),1100);const m4=new T.Matrix4(),cc=new T.Color();let n=0;let s=23;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};const WC=AUf()?['#f4d84a','#ffe070','#f0b040']:['#ffffff','#ffe066','#ffb0d0','#c8a8ff'];
  for(let i=0;i<14000&&n<1100;i++){const x=(rnd()-.5)*(ISL*2),z=(rnd()-.5)*(ISL*2);if(!walkable(x,z)||pathD(x,z)<1.3||Math.hypot(x+1.5,z-2.8)<2.5||paddyAt(x,z)===1||flatAt(x,z)>.3||creekD(x,z)<1.6)continue;m4.makeTranslation(x,H(x,z)+.06,z);FX.wild.setMatrixAt(n,m4);FX.wild.setColorAt(n,cc.set(WC[n%WC.length]));n++}FX.wild.count=n;SC.add(FX.wild);
  /* 날림 입자 */
  const pt=canvasTex(64,(c,s)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  const N=160,pg=new T.BufferGeometry(),pa=new Float32Array(N*3),pc=new Float32Array(N*3);for(let i=0;i<N;i++){pa[i*3]=(Math.random()-.5)*30;pa[i*3+1]=Math.random()*7;pa[i*3+2]=(Math.random()-.5)*30}
  pg.setAttribute('position',new T.BufferAttribute(pa,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));FX.parts=new T.Points(pg,new T.PointsMaterial({size:.22,map:pt,vertexColors:true,transparent:true,depthWrite:false,opacity:.85}));FX.parts.frustumCulled=false;FX.parts.userData.seed=Array.from({length:N},()=>Math.random()*100);SC.add(FX.parts);
  /* 둥근 그림자·먼지 */
  FX.blobTex=canvasTex(64,(c,s)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(40,30,20,.55)');g.addColorStop(.6,'rgba(40,30,20,.25)');g.addColorStop(1,'rgba(40,30,20,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  FX.dustTex=canvasTex(64,(c,s)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(240,225,200,.9)');g.addColorStop(1,'rgba(240,225,200,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  FX.pblob=blob(.55);FX.dust=[];for(let i=0;i<12;i++){const d=new T.Mesh(geo('gpl',()=>new T.PlaneGeometry(1,1)),bend(new T.MeshBasicMaterial({map:FX.dustTex,transparent:true,depthWrite:false,opacity:0,color:AUf()?0xe8b080:0xffffff})));d.visible=false;SC.add(d);FX.dust.push({m:d,t:9})}
}
function blob(r){const m=new T.Mesh(geo('blobg',()=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return g}),bend(new T.MeshBasicMaterial({map:FX.blobTex,transparent:true,depthWrite:false})));m.scale.set(r*2,1,r*2);m.renderOrder=1;SC.add(m);return m}
W.blob=r=>blob(r);
let dustI=0,stepAcc=0;function puff(x,z){const d=FX.dust[dustI++%FX.dust.length];d.t=0;d.x=x+(Math.random()-.5)*.2;d.z=z+(Math.random()-.5)*.2;d.m.visible=true}
function fxTick(dt,t){windU.value=t;
  FX.sky.position.copy(cam.position);
  FX.sparkle.offset.set(t*.012,t*.007);FX.seaSp.material.map.offset.set(-t*.004,t*.006);FX.foam.material.opacity=.35+.25*Math.sin(t*1.6);FX.surf.material.opacity=.45+.3*Math.sin(t*1.1);FX.surf.scale.setScalar(1+.004*Math.sin(t*1.1));
  const se=envNow.season,au=AUf(),night=envNow.tod>=.67||envNow.tod<.03;FX.wsp.visible=se!==3||au;FX.wild.visible=au||(se<2);
  for(const tr of TREES){const u=tr.userData;if(u.can){u.can.rotation.z=Math.sin(t*.9+tr.position.x*.3)*.018;u.can.rotation.x=Math.cos(t*.7+tr.position.z*.3)*.012}}
  if(oakCanopy){oakCanopy.rotation.z=Math.sin(t*.6)*.01}
  /* 입자 */const P=FX.parts,pa=P.geometry.attributes.position.array,pc=P.geometry.attributes.color.array,sd=P.userData.seed;
  const kind=au?(night?'mote':'dust'):se===3?'snow':se===2?'leaf':se===0?'petal':(night?'none':'pollen');P.visible=kind!=='none'&&!(envNow.rain>.3);
  const col={snow:[1,1,1],leaf:[.95,.55,.2],petal:[1,.75,.85],pollen:[1,.95,.6],dust:[.95,.75,.55],mote:[.8,.85,1]}[kind]||[1,1,1];
  const fall={snow:.9,leaf:.7,petal:.45,pollen:-.08,dust:.05,mote:0}[kind]||0;P.material.size=kind==='leaf'||kind==='petal'?.26:kind==='snow'?.24:.14;
  const cx=camS.tx,cz=camS.tz;for(let i=0;i<sd.length;i++){let x=pa[i*3],y=pa[i*3+1],z=pa[i*3+2];const s=sd[i];
    x+=Math.sin(t*.6+s)*dt*.5+dt*.25;z+=Math.cos(t*.5+s*1.3)*dt*.4;y-=fall*dt*(.6+(s%1)*.6);if(kind==='pollen'||kind==='mote')y+=Math.sin(t+s)*dt*.15;
    if(y<0){y=7;x=cx+(Math.random()-.5)*30;z=cz+(Math.random()-.5)*30}if(y>8)y=0;if(Math.abs(x-cx)>16)x=cx-(x-cx)*.95;if(Math.abs(z-cz)>16)z=cz-(z-cz)*.95;
    pa[i*3]=x;pa[i*3+1]=y;pa[i*3+2]=z;const tw=kind==='mote'?.5+.5*Math.sin(t*3+s):1;pc[i*3]=col[0]*tw;pc[i*3+1]=col[1]*tw;pc[i*3+2]=col[2]*tw}
  P.geometry.attributes.position.needsUpdate=true;P.geometry.attributes.color.needsUpdate=true;
  /* 탐험대원 그림자·먼지 */const pp=player.p;FX.pblob.position.set(pp.x,H(pp.x,pp.z)+.03,pp.z);const sc=(player.g&&player.g.userData.P?player.g.userData.P.sc:1)*.55;FX.pblob.scale.set(sc*2,1,sc*2);
  if(player.walk){stepAcc+=dt;if(stepAcc>.18){stepAcc=0;if(se!==3||au)puff(pp.x,pp.z)}}
  for(const d of FX.dust){if(!d.m.visible)continue;d.t+=dt;const k=d.t/.6;if(k>=1){d.m.visible=false;continue}d.m.position.set(d.x,H(d.x,d.z)+.1+k*.25,d.z);d.m.quaternion.copy(cam.quaternion);d.m.scale.setScalar(.18+k*.4);d.m.material.opacity=.7*(1-k)}}

/* ---------- 카메라·탐험대원 ---------- */
const player={g:null,p:new T.Vector3(0,0,6),dir:0,goal:null,walk:false,inspectT:0,rakeT:0,path:null};W.player=player;
const camS={tx:0,tz:5,dist:15,tdist:15,pitch:.72,tpitch:.72,yaw:0,tyaw:0};
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?44:33;cam.updateProjectionMatrix();if(!camS.user)camS.tdist=w<h?20:15}
function rotate(d){camS.tyaw+=d}
function tilt(d){camS.tpitch=Math.max(.38,Math.min(1.25,camS.tpitch+d))}
function setPitch(p){camS.tpitch=p}
function zoom(f){camS.user=1;camS.tdist=Math.max(10,Math.min(40,camS.tdist*f))}
const tmpV=new T.Vector3();
function screenOf(x,y,z){tmpV.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);const vis=tmpV.z<0;tmpV.y-=tmpV.z*tmpV.z*BEND;tmpV.applyMatrix4(cam.projectionMatrix);return{x:(tmpV.x+1)/2*innerWidth,y:(1-tmpV.y)/2*innerHeight,vis:vis&&Math.abs(tmpV.x)<1.1&&Math.abs(tmpV.y)<1.1}}
const ray=new T.Raycaster();
function groundAt(sx,sy){let tx=sx,ty=sy,pt=null;for(let it=0;it<5;it++){ray.setFromCamera({x:tx/innerWidth*2-1,y:-(ty/innerHeight)*2+1},cam);const o=ray.ray.origin,d=ray.ray.direction;let t=(0-o.y)/d.y;for(let k=0;k<3;k++){const px=o.x+d.x*t,pz=o.z+d.z*t;t=(H(px,pz)-o.y)/d.y}pt=new T.Vector3(o.x+d.x*t,0,o.z+d.z*t);pt.y=H(pt.x,pt.z);const s=screenOf(pt.x,pt.y,pt.z);tx+=sx-s.x;ty+=sy-s.y}return pt}
function walkTo(x,z,reach,cb){player.goal={x,z,reach:reach||.2,cb};player.inspectT=0}
function stepPlayer(dt){const P=player;P.walk=false;if(P.goal){const G=P.goal;const tx=typeof G.x==='function'?G.x():G.x,tz=typeof G.z==='function'?G.z():G.z;const dx=tx-P.p.x,dz=tz-P.p.z,d=Math.hypot(dx,dz);
    if(d<=G.reach){P.goal=null;if(d>.05)P.dir=Math.atan2(dx,dz);if(G.cb)G.cb()}else{const sp=4.6*dt;let nx=P.p.x+dx/d*sp,nz=P.p.z+dz/d*sp;
      if(walkable(nx,nz)){P.p.x=nx;P.p.z=nz}else{let ok=false;for(const a of[.6,-.6,1.2,-1.2]){const ca=Math.cos(a),sa=Math.sin(a);const vx=(dx*ca-dz*sa)/d,vz=(dx*sa+dz*ca)/d;nx=P.p.x+vx*sp;nz=P.p.z+vz*sp;if(walkable(nx,nz)){P.p.x=nx;P.p.z=nz;ok=true;break}}
        if(!ok){G.stuck=(G.stuck||0)+dt;if(G.stuck>.6){P.goal=null;if(G.cb&&d<G.reach+3)G.cb()}}}
      P.walk=true;const td=Math.atan2(dx,dz);let dd=td-P.dir;while(dd>Math.PI)dd-=Math.PI*2;while(dd<-Math.PI)dd+=Math.PI*2;P.dir+=dd*Math.min(1,dt*12)}}
  P.p.y=H(P.p.x,P.p.z);P.g.position.copy(P.p);P.g.rotation.y=P.dir}
function setLook(l){W.look=Object.assign({},W.look,l);if(player.g){const o=player.g;SC.remove(o)}player.g=outline(model('player'),.5);SC.add(player.g)}
let markerG=null;function marker(p){if(!markerG){markerG=G();const c=Co('#ffcf2a',.32,.55,0,.3,0,{em:'#a07000'},16);c.rotation.x=Math.PI;markerG.add(c);markerG.add(S('#fff4b0',0,.75,0,.14,.14,.14,{em:'#a08000'}));const r=new T.Mesh(new T.TorusGeometry(.7,.05,6,32),mat('#ffcf2a',{em:'#806000'}));r.rotation.x=Math.PI/2;r.userData.ring=1;markerG.add(r);SC.add(markerG)}
  if(!p){markerG.visible=false;return}markerG.visible=true;markerG.userData.p=p}
function cheer(sec){player.cheerT=sec||2}
function inspect(sec){player.inspectT=sec||1.2}
function rake(sec){player.rakeT=sec||1}
let t0=0;function tick(dt,t,st){if(DN.on){player.cheerT=(player.cheerT||0)-dt;dnTick(dt,t);return}if(UW.on){player.cheerT=(player.cheerT||0)-dt;uwTick(dt,t,st);return}if(!player.g){player.g=outline(model('player'),.5);SC.add(player.g)}stepPlayer(dt);player.inspectT-=dt;player.rakeT-=dt;player.cheerT=(player.cheerT||0)-dt;player.g.userData.anim(t,{walk:player.walk,inspect:player.inspectT>0,rake:player.rakeT>0,happy:player.cheerT>0},dt);
  camS.lead=(camS.lead||0)+((player.walk?1:0)-(camS.lead||0))*Math.min(1,dt*(player.walk?1.1:.45));const LA=3.8*camS.lead,lx=Math.sin(player.dir)*LA,lz=Math.cos(player.dir)*LA;const FO=camS.focus,fx=FO?FO[0]:player.p.x+lx,fz=FO?FO[2]:player.p.z+lz,fy=FO?FO[1]:player.p.y,fk=FO?2.2:4;camS.fy=(camS.fy==null?fy:camS.fy)+(fy-(camS.fy==null?fy:camS.fy))*Math.min(1,dt*fk);camS.tx+=(fx-camS.tx)*Math.min(1,dt*fk);camS.tz+=(fz-camS.tz)*Math.min(1,dt*fk);camS.dist+=((FO&&FO[3]?FO[3]:camS.tdist*(1+.2*camS.lead))-camS.dist)*Math.min(1,dt*(FO?2:5));
  camS.yaw+=(camS.tyaw-camS.yaw)*Math.min(1,dt*6);camS.pitch+=(camS.tpitch-camS.pitch)*Math.min(1,dt*6);const hd=camS.dist*Math.cos(camS.pitch),sy=Math.sin(camS.yaw),cy=Math.cos(camS.yaw);
  cam.position.set(camS.tx+sy*hd,camS.fy+camS.dist*Math.sin(camS.pitch),camS.tz+cy*hd);cam.lookAt(camS.tx-sy*.5,camS.fy+.9,camS.tz-cy*.5);cam.updateMatrixWorld();
  sun.position.set(camS.tx-8,22,camS.tz+10);sun.target.position.set(camS.tx,0,camS.tz-3);
  clouds.forEach((c,i)=>{c.position.x+=dt*(.5+i*.1);if(c.position.x>60)c.position.x=-60});
  if(rain.visible){const p=rain.geometry.attributes.position.array;for(let i=0;i<600;i++){let y=p[i*6+1]-dt*22;if(y<0){y=12;p[i*6]=camS.tx+Math.random()*40-20;p[i*6+2]=camS.tz+Math.random()*30-22}p[i*6+1]=y;p[i*6+3]=p[i*6]+.05;p[i*6+4]=y+.55;p[i*6+5]=p[i*6+2]}rain.geometry.attributes.position.needsUpdate=true}
  for(const gl of GLOWS)gl.quaternion.copy(cam.quaternion);
  if(markerG&&markerG.visible){const p=markerG.userData.p;const b=Math.abs(Math.sin(t*3));markerG.position.set(p[0],p[1],p[2]);markerG.children[0].position.y=p[3]+.4+b*.35;markerG.children[1].position.y=p[3]+.9+b*.35;markerG.children[2].scale.setScalar(.8+.3*((t*1.5)%1));markerG.children[2].position.y=.08;markerG.rotation.y=t}
  const fadeIt=(x,z)=>{const ax=x-player.p.x,az=z-player.p.z,sy=Math.sin(camS.yaw),cy=Math.cos(camS.yaw);const dx=ax*cy-az*sy,dz=ax*sy+az*cy;return Math.abs(dx)<4.2&&dz>-1&&dz<9.5};
  for(const tr of TREES){const u=tr.userData;const f=fadeIt(tr.position.x,tr.position.z);const ms=u.kind==='pine'?null:u.col;tr.userData.can.children.forEach(c=>{if(PAPER)return;if(u.blos&&u.blos.includes(c))return;const col=ms||'#3f8a52';c.material=mat(col,f?{op:.28}:{});c.castShadow=true;if(FELT)c.children.forEach(x=>{if(x.userData.shell)x.visible=!f})})}
  {const f=fadeIt(oakG.position.x,oakG.position.z-1)||Math.hypot(player.p.x-oakG.position.x,player.p.z-oakG.position.z)<5;const cs=oakG.userData.cols||[];oakCanopy.children.forEach((c,i)=>{c.material=mat(cs[i]||'#4f9c40',f?{op:.28}:{});if(FELT)c.children.forEach(x=>{if(x.userData.shell)x.visible=!f})})}
  if(FELT&&!W._fz){W._fz=1;fuzzScene()}
  if(PAPER&&!W._pz){W._pz=1;paperize()}
  if(W.bdFx){const F=W.bdFx;for(const f of F.falls){f.m.position.y-=dt*f.sp;if(f.m.position.y<f.ht*.1)f.m.position.y=f.ht*.95}for(const m of F.mist){m.a+=dt*m.sp;m.p.position.set(BD.C[0]+Math.cos(m.a)*m.r,m.y+Math.sin(t*.3+m.a)*.3,BD.C[1]+Math.sin(m.a)*m.r*(m.out?1:.8));if(m.out)m.p.rotation.y=-m.a}if(F.clouds)F.clouds.rotation.y+=dt*.003;const se=envNow.season;if(F.lake){const ice=se===3;F.lake.material.color.set(ice?'#e8f2f8':'#1f4fae');water.material.color.set(ice?'#f2f7fa':'#4a9ad8')}if(F.flowers)F.flowers.visible=se===0||se===1;if(F.mon&&F.mon.on){F.mon.a+=dt*.18;const g=F.mon.g;g.position.set(BD.C[0]+Math.cos(F.mon.a)*5,BD.LV-.12+Math.sin(t*.9)*.1,BD.C[1]-4.5+Math.sin(F.mon.a)*2.6);g.children.forEach((c,i)=>{if(i%2===0)c.position.y=Math.sin(t*1.6-i*.6)*.12});g.rotation.y=-F.mon.a-Math.PI/2}}
  if(W.steamers)for(const g of W.steamers){const cyc=(t+g.ph)%22,erupt=g.big&&cyc<6;g.puffs.forEach((p,i)=>{const k=((t*(erupt?.9:.25))+i/7)%1;const hh=erupt?9:2.2;p.position.set(g.x+Math.sin(i*2+t*.5)*.3*k,g.y+k*hh,g.z+Math.cos(i*2+t*.4)*.3*k);p.scale.setScalar((erupt?.6:.4)+k*(erupt?1.6:1));p.material.opacity=.55*(1-k)})}
  if(STY==='sticker'&&!W._sz){W._sz=1;stickerScene()}
  cullT-=dt;if(cullT<0){cullT=.5;SC.traverse(o=>{if(o.isMesh||o.isInstancedMesh)o.frustumCulled=false})}
  fxTick(dt,t);if(W.TM)W.TM.userData.anim(t);
  if(FELT||PAPER||POSTS.includes(STY))feltRender(SC,cam);else R.render(SC,cam)}
let cullT=0;

const POSTF={
 ink:'uniform sampler2D tex;uniform vec2 res;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float L(vec2 o){return dot(texture2D(tex,vUv+o/res).rgb,vec3(.3,.59,.11));}\nvoid main(){vec2 w=vec2(hh(floor(vUv*res/6.)),hh(floor(vUv*res/6.)+7.))-.5;float k=1.6;float gx=L(vec2(k,0)+w)-L(vec2(-k,0)+w),gy=L(vec2(0,k)+w)-L(vec2(0,-k)+w);float e=length(vec2(gx,gy));vec3 c=texture2D(tex,vUv).rgb;float l=dot(c,vec3(.3,.59,.11));vec3 wash=mix(vec3(l),c,.5);wash=mix(wash,vec3(.96,.93,.86),.3);float sh=smoothstep(.62,.35,l);wash=mix(wash,wash*vec3(.72,.72,.74),sh*.6);float ink=smoothstep(.05,.16,e);vec3 col=mix(wash,vec3(.13,.11,.1),ink*.92);float g=hh(floor(vUv*res/2.))*.5+hh(floor(vUv*res/9.))*.5;col*=.95+g*.07;gl_FragColor=vec4(col,1.);}',
 crayon:'uniform sampler2D tex;uniform vec2 res;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float L(vec2 o){return dot(texture2D(tex,vUv+o/res).rgb,vec3(.3,.59,.11));}\nvoid main(){vec2 p=vUv*res;vec2 w=(vec2(hh(floor(p/9.)),hh(floor(p/9.)+3.))-.5)*3.;vec3 c=texture2D(tex,vUv+w/res).rgb;float l=dot(c,vec3(.3,.59,.11));vec3 paper=vec3(.98,.96,.9);float n=hh(floor(p/2.));float s1=abs(fract((p.x+p.y*.55)/6.+hh(vec2(floor(p.y/14.),1.))*.3)-.5)*2.;float s2=abs(fract((p.x*.45-p.y)/5.)-.5)*2.;float cov=smoothstep(.15,.9,1.0-l*.75);float st=step(s1,.55+cov*.45)*(.75+n*.35);float st2=step(s2,cov-.35)*.8;vec3 cc=c*1.08;vec3 col=mix(paper,cc,clamp(st*.85,0.,1.));col=mix(col,cc*.62,clamp(st2,0.,1.)*.7);float k=1.5;float e=length(vec2(L(vec2(k,0)+w)-L(vec2(-k,0)+w),L(vec2(0,k)+w)-L(vec2(0,-k)+w)));col=mix(col,c*.38,smoothstep(.06,.2,e)*(.6+n*.4));gl_FragColor=vec4(col,1.);}',
 night:'uniform sampler2D tex;uniform vec2 res;varying vec2 vUv;\nvoid main(){vec3 c=texture2D(tex,vUv).rgb;vec3 g=vec3(0.);for(int i=0;i<16;i++){float a=float(i)*2.39996;float r=sqrt(float(i)+.5)*1.6;vec2 o=vec2(cos(a),sin(a))*r/res*2.5;vec3 t=texture2D(tex,vUv+o).rgb;float tl=max(t.r,max(t.g,t.b));g+=t*smoothstep(.93,1.,tl);}g/=10.;float l=dot(c,vec3(.3,.59,.11));float glow=smoothstep(.93,1.,max(c.r,max(c.g,c.b)));vec3 col=c*c*vec3(.28,.36,.7)+c*glow*.9+g*vec3(2.2,2.3,1.8);gl_FragColor=vec4(col,1.);}'};
let FRT=null,FQ=null,FS=null,FCam=null;
function feltRender(scene,camera){const w=R.domElement.width,h=R.domElement.height;if(!FRT||FRT.width!==w||FRT.height!==h){if(FRT)FRT.dispose();FRT=(T.WebGLMultisampleRenderTarget&&R.capabilities.isWebGL2)?new T.WebGLMultisampleRenderTarget(w,h):new T.WebGLRenderTarget(w,h);if(FRT.samples!==undefined)FRT.samples=4;
    if(!FQ){FCam=new T.OrthographicCamera(-1,1,1,-1,0,1);FS=new T.Scene();FQ=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{tex:{value:null},res:{value:new T.Vector2()}},depthTest:false,depthWrite:false,
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:POSTF[STY]||'uniform sampler2D tex;uniform vec2 res;varying vec2 vUv;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\nvoid main(){float d=abs(vUv.y-0.47);float b=smoothstep(0.2,0.56,d)*min(res.x,res.y)*'+(PAPER?'0.005':'0.0075')+';vec3 acc=texture2D(tex,vUv).rgb;float n=1.;for(int i=0;i<12;i++){float a=float(i)*2.39996;float r=sqrt(float(i)+.5)/3.5;vec2 o=vec2(cos(a),sin(a))*r*b/res;acc+=texture2D(tex,vUv+o).rgb;n+=1.;}vec3 c=acc/n;float g=hh(floor(vUv*res/1.5))*.5+hh(floor(vUv*res/5.))*.5;c*=0.97+g*0.05;vec2 q=vUv-.5;c*=1.-dot(q,q)*.5;float L=dot(c,vec3(.3,.59,.11));c=mix(vec3(L),c,1.14);c=c*1.03+vec3(.012,.006,-.01);gl_FragColor=vec4(c,1.);}'}));FS.add(FQ)}}
  R.setRenderTarget(FRT);R.render(scene,camera);R.setRenderTarget(null);FQ.material.uniforms.tex.value=FRT.texture;FQ.material.uniforms.res.value.set(w,h);R.render(FS,FCam)}
const GLOWS=new Set();let glowTex;function glow(){if(!glowTex){const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,190,1)');g.addColorStop(.35,'rgba(220,255,110,.55)');g.addColorStop(1,'rgba(200,255,100,0)');c.fillStyle=g;c.fillRect(0,0,64,64);glowTex=new T.CanvasTexture(cv)}
  const m=new T.Mesh(geo('gpl',()=>new T.PlaneGeometry(1,1)),bend(new T.MeshBasicMaterial({map:glowTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false})));SC.add(m);GLOWS.add(m);return m}

/* 외곽선(뒤집은 껍데기) — 화면상 일정 두께 */
const OLM=new Map();
function olMat(hex){let m=OLM.get(hex);if(m)return m;m=new T.MeshBasicMaterial({color:hex,side:T.BackSide});m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec3 oln=normalize(normalMatrix*normal);mvPosition.xyz+=oln*(0.0017*-mvPosition.z);mvPosition.y-=mvPosition.z*mvPosition.z*'+BEND.toFixed(5)+';\ngl_Position=projectionMatrix*mvPosition;')};OLM.set(hex,m);return m}
function outline(g,k){const list=[];g.traverse(o=>{if(o.isMesh&&!o.userData.ol&&!o.userData.isOl&&o.material&&o.material.color&&!o.material.transparent)list.push(o)});
  for(const o of list){const p=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere);const sc=Math.max(o.scale.x,o.scale.y,o.scale.z);if(p.radius*sc<.035)continue;
    const c=o.material.color.clone().multiplyScalar(k||.42);const hx=c.getHex();const h=new T.Mesh(o.geometry,olMat(hx));h.userData.isOl=1;h.castShadow=false;h.receiveShadow=false;o.add(h);o.userData.ol=h}
  g.userData.olOn=true;return g}
function outlineVis(g,on){if(g.userData.olOn===on)return;g.userData.olOn=on;g.traverse(o=>{if(o.userData.isOl)o.visible=on})}
function add(o){SC.add(o);return o}function remove(o){SC.remove(o);GLOWS.delete(o)}
function setHabitat(s){plantG.forEach((g,i)=>g.visible=!!s.plants[i]);flowerG.forEach((g,i)=>g.visible=!!s.flowers[i]&&s.season!==3);logG.visible=!!s.log;
  if(AUf())return;const lv=s.leaf;pileIM.count=Math.max(8,Math.floor(110*Math.min(1,lv/80)));pileIM.visible=s.season!==3||lv>5}
function marks(tool,s){plantMarks.forEach((m,i)=>m.visible=tool==='reed'&&!s.plants[i]);flowerMarks.forEach((m,i)=>m.visible=tool==='flower'&&!s.flowers[i]);logMark.visible=tool==='log'&&!s.log;const t=performance.now()/1000;[...plantMarks,...flowerMarks,logMark].forEach(m=>{if(m.visible){m.position.y=m.userData.y+Math.abs(Math.sin(t*3))*.12;m.rotation.y=t*.5}})}
function focus(p){camS.focus=p?[p[0],p[1],p[2],p[3]]:null}
W.getCam=()=>cam;W.getR=()=>R;W.getSC=()=>SC;
Object.assign(W,{outline,outlineVis,focus,rotate,tilt,setPitch,cheer,setLook,marker,init,setEnv,tick,zoom,screenOf,groundAt,walkTo,inspect,rake,glow,add,remove,setHabitat,marks,get cam(){return cam},get R(){return R},get SC(){return SC},camS});
/* ================= 물속 탐험 ================= */
/* 물속 생물 모델 */
function fish(body,belly,fin,len,deep,stripes){const g=G();const b=G();g.add(b);b.add(S(body,0,0,0,len*.32,deep*.5,len*.5));b.add(S(belly,0,-deep*.18,len*.05,len*.26,deep*.3,len*.4));
  if(stripes)stripes.forEach((c,i)=>b.add(S(c,0,deep*(.1-i*.12),0,len*.33,deep*.07,len*.42)));
  const tail=G();tail.position.z=-len*.48;tail.add(S(fin,0,0,-len*.18,len*.02,deep*.55,len*.2,{op:.85}));b.add(tail);b.add(S(fin,0,deep*.45,-len*.05,len*.015,deep*.25,len*.2,{op:.85}));
  b.add(eye(len*.17,deep*.12,len*.3,len*.07));b.add(eye(-len*.17,deep*.12,len*.3,len*.07));
  g.userData.anim=(t,s)=>{tail.rotation.y=Math.sin(t*(s.walk?14:5))*.5;b.rotation.y=Math.sin(t*(s.walk?14:5)+1)*.06};return g}
BUILD.medaka=()=>fish('#d8c8a0','#f2ead8','#e8dcc0',.36,.12);
BUILD.rainbow=()=>fish('#5a8ad8','#f2e070','#e86a4a',.4,.2,['#f2c040','#e86a4a']);
BUILD.dbeetle=()=>{const g=G();g.add(S('#3a4a2a',0,0,0,.14,.06,.2));g.add(S('#c8b040',0,-.005,0,.15,.045,.21));g.add(S('#2a3a1e',0,.01,0,.13,.06,.19));g.add(S('#ffffff',.04,.05,-.02,.04,.01,.1,{op:.45,noShadow:1}));
  g.add(S('#c8e8ff',0,.02,-.22,.05,.04,.04,{op:.6,noShadow:1}));g.add(S('#2a3a1e',0,0,.21,.06,.04,.05));const L=[];for(const sd of[-1,1]){const p=G();p.position.set(sd*.12,-.02,-.06);p.add(seg('#4a5a3a',[0,0,0],[sd*.14,0,-.08],.012));p.add(S('#4a5a3a',sd*.2,0,-.1,.06,.008,.025));g.add(p);L.push(p);g.add(seg('#4a5a3a',[sd*.1,-.02,.1],[sd*.16,-.03,.14],.008))}
  g.userData.anim=(t,s)=>L.forEach(p=>p.rotation.y=Math.sin(t*12)*.6*(p.position.x>0?1:-1));g.scale.setScalar(1.1);return g};
BUILD.crayfish=(col)=>{col=col||'#a8462a';const g=G();const body=G();g.add(body);for(let i=0;i<6;i++)body.add(S(col,0,.04,.12-i*.07,.07-i*.006,.045,.05));body.add(S(col,0,.05,.2,.08,.05,.09));const fan=G();fan.position.z=-.3;for(let k=-2;k<=2;k++)fan.add(S(col,k*.035,.03,-.03,.02,.008,.05));body.add(fan);
  const C=[];for(const sd of[-1,1]){const c=G();c.position.set(sd*.06,.04,.26);c.add(seg(col,[0,0,0],[sd*.07,0,.1],.018));c.add(S(col,sd*.1,0,.17,.045,.025,.07));c.add(S(col,sd*.12,0,.22,.02,.015,.05));body.add(c);C.push(c);
    body.add(tube('#5a2a1a',[[sd*.03,.06,.28],[sd*.1,.08,.45],[sd*.2,.06,.6]],.004));for(let k=0;k<4;k++)body.add(seg(col,[sd*.05,.02,.12-k*.05],[sd*.12,-.03,.12-k*.05],.008))}
  body.add(eye(.035,.08,.27,.015));body.add(eye(-.035,.08,.27,.015));g.userData.anim=(t,s)=>{C.forEach((c,i)=>c.rotation.y=Math.sin(t*1.5+i*2)*.25);fan.rotation.x=s.walk?Math.sin(t*10)*.3:0};g.scale.setScalar(1.6);return g};
BUILD.yabby=()=>BUILD.crayfish('#5a6a8a');
BUILD.strider=()=>{const g=G();g.add(S('#3a3028',0,0,0,.02,.02,.12));g.add(S('#3a3028',0,.01,.1,.02));const L=[];[[.03,.6,.25],[-.03,.6,.25],[.03,-.2,.32],[-.03,-.2,.32]].forEach(([x,z,l])=>{const p=seg('#3a3028',[x,0,z*.1],[x*12,-.03,z*.4],.004);g.add(p);L.push(p);const r=new T.Mesh(geo('dimp',()=>new T.TorusGeometry(.03,.004,4,12)),mat('#ffffff',{op:.6}));r.rotation.x=Math.PI/2;r.position.set(x*12,-.035,z*.4);g.add(r)});g.scale.setScalar(2);return g};
BUILD.turtle=()=>{const g=G();g.add(S('#6a5a3a',0,.05,0,.22,.1,.27));g.add(S('#4a3e28',0,.09,0,.18,.07,.22));for(let i=0;i<5;i++)g.add(S('#7a6a48',(i%2-.5)*.12,.14,(i-2)*.08,.05,.015,.05));g.add(S('#c8b890',0,0,0,.2,.04,.24));
  const neck=G();neck.position.set(0,.05,.25);neck.add(seg('#8a7a58',[0,0,0],[0,.04,.22],.035));neck.add(S('#8a7a58',0,.05,.25,.06,.05,.07));neck.add(eye(.035,.07,.29,.012));neck.add(eye(-.035,.07,.29,.012));g.add(neck);
  const F=[];[[.2,.15],[-.2,.15],[.18,-.18],[-.18,-.18]].forEach(([x,z])=>{const f=S('#8a7a58',x,.02,z,.09,.02,.05);f.rotation.y=x>0?-.5:.5;g.add(f);F.push(f)});
  g.userData.anim=(t,s)=>{F.forEach((f,i)=>f.rotation.z=Math.sin(t*3+i)*.4);neck.rotation.y=Math.sin(t*.8)*.4};g.scale.setScalar(1.7);return g};
BUILD.goggleDiver=()=>{const g=BUILD.player();return g};
/* ---------- 바다 생물 ---------- */
function flukes(col,w,g){const f=G();for(const sd of[-1,1]){const p=S(col,sd*w*.5,0,0,w*.55,w*.06,w*.28);p.rotation.y=sd*.35;f.add(p)}if(g)g.add(f);return f}
BUILD.dolphin=(col,beak,fin,sc)=>{col=col||'#7a98b8';const g=G();const b=G();g.add(b);b.add(S(col,0,0,0,.32,.32,1));b.add(S('#e8eef2',0,-.12,.1,.24,.2,.75));
  if(beak!==false){b.add(S(col,0,-.05,.98,.12,.1,.28));b.add(S('#e8eef2',0,-.09,1,.1,.06,.25))}else b.add(S(col,0,-.02,.85,.24,.24,.24));
  if(fin!==false){const d=Co(col,.18,.45,0,.4,-.1,{},6);d.rotation.x=-.5;d.scale.z=.35;b.add(d)}for(const sd of[-1,1]){const fl=S(col,sd*.32,-.15,.35,.25,.04,.12);fl.rotation.z=sd*.5;fl.rotation.y=sd*.4;b.add(fl)}
  b.add(eye(.2,.08,.7,.06));b.add(eye(-.2,.08,.7,.06));const sm=torusArc('#3a4a5a',.12,.012,Math.PI);sm.rotation.set(-1.2,0,Math.PI);sm.position.set(0,-.1,.95);b.add(sm);
  const tail=G();tail.position.z=-.95;tail.add(S(col,0,0,-.15,.14,.14,.3));flukes(col,.7,tail).position.z=-.45;b.add(tail);
  g.userData.anim=(t,s)=>{const sp=s.walk?7:3;tail.rotation.x=Math.sin(t*sp)*.4;b.rotation.x=Math.sin(t*sp-1)*.08};g.scale.setScalar(sc||1.3);return g};
BUILD.porpoise=()=>BUILD.dolphin('#8a9098',false,false,1);
BUILD.whale=()=>{const g=G();const C='#3a4a6a';const b=G();g.add(b);b.add(S(C,0,0,0,1,1,3.2));b.add(S('#d8dde6',0,-.45,.6,.8,.55,2.4));for(let i=0;i<9;i++)b.add(S('#9aa6b8',(i-4)*.17,-.82,1.2,.035,.04,1.4));
  b.add(S(C,0,-.1,3.2,.75,.6,.6));for(let i=0;i<6;i++)b.add(S('#b8c0cc',(i%3-1)*.25,.55,2.8-(i>>1)*.3,.07,.05,.07));for(const sd of[-1,1]){const fl=S('#e8ecf2',sd*1.4,-.4,1.2,1.5,.08,.32);fl.rotation.y=sd*.6;fl.rotation.z=sd*.3;b.add(fl)}
  b.add(eye(.75,-.15,2.6,.1));b.add(eye(-.75,-.15,2.6,.1));const d=S(C,0,.8,-1.6,.15,.2,.4);b.add(d);const tail=G();tail.position.z=-3;tail.add(S(C,0,0,-.6,.4,.4,1));flukes('#2a3a5a',2.4,tail).position.z=-1.5;b.add(tail);
  g.userData.anim=(t,s)=>{tail.rotation.x=Math.sin(t*1.2)*.25;b.rotation.x=Math.sin(t*1.2-1)*.04};g.scale.setScalar(1.4);return g};
BUILD.whaleShark=()=>{const g=G();const C='#3a5a7a';const b=G();g.add(b);b.add(S(C,0,0,0,.9,.6,2.6));b.add(S('#e8eef2',0,-.3,.4,.75,.35,2));for(let i=0;i<40;i++){const a=(i*2.4)%6.28,z=-2+((i*7)%40)/10;b.add(S('#f4f8fa',Math.cos(a)*.75,Math.abs(Math.sin(a))*.45+.05,z,.05,.05,.05))}
  b.add(S('#2a3a4a',0,-.12,2.55,.55,.05,.1));b.add(eye(.6,.05,2.2,.08));b.add(eye(-.6,.05,2.2,.08));const d=Co(C,.25,.7,0,.75,-.4,{},6);d.rotation.x=-.4;d.scale.z=.4;b.add(d);for(const sd of[-1,1]){const p=S(C,sd*.9,-.3,.9,.7,.06,.3);p.rotation.y=sd*.5;b.add(p)}
  const tail=G();tail.position.z=-2.5;tail.add(S(C,0,0,-.5,.25,.3,.7));const tf=S(C,0,.6,-1.1,.08,1.1,.35);tf.rotation.x=-.3;tail.add(tf);const tf2=S(C,0,-.4,-1,.08,.6,.3);tf2.rotation.x=.4;tail.add(tf2);b.add(tail);
  g.userData.anim=(t)=>{tail.rotation.y=Math.sin(t*1.5)*.3};g.scale.setScalar(1.2);return g};
BUILD.reefShark=()=>{const g=G();const C='#8a98a6';const b=G();g.add(b);b.add(S(C,0,0,0,.28,.3,1.1));b.add(S('#eef0f2',0,-.12,.15,.22,.18,.8));b.add(S(C,0,-.04,1.05,.18,.16,.3));const d=Co(C,.2,.5,0,.45,0,{},6);d.rotation.x=-.4;d.scale.z=.35;b.add(d);b.add(S('#2a2a2a',0,.72,-.12,.04,.05,.06));
  for(const sd of[-1,1]){const p=S(C,sd*.38,-.15,.3,.32,.04,.14);p.rotation.y=sd*.5;p.rotation.z=sd*.3;b.add(p)}b.add(eye(.17,.06,.95,.05));b.add(eye(-.17,.06,.95,.05));const sm=torusArc('#4a4a4a',.1,.012,Math.PI);sm.rotation.set(-1.2,0,Math.PI);sm.position.set(0,-.13,1.12);b.add(sm);
  const tail=G();tail.position.z=-1.05;tail.add(S(C,0,0,-.2,.12,.14,.35));const tf=S(C,0,.35,-.55,.05,.45,.18);tf.rotation.x=-.5;tail.add(tf);tail.add(S('#2a2a2a',0,.72,-.75,.05,.08,.08));const tf2=S(C,0,-.2,-.5,.05,.25,.14);tf2.rotation.x=.5;tail.add(tf2);b.add(tail);
  g.userData.anim=(t)=>{tail.rotation.y=Math.sin(t*4)*.35;b.rotation.y=Math.sin(t*4-1)*.06};g.scale.setScalar(1.4);return g};
BUILD.seaTurtle=()=>{const g=G();g.add(S('#5a8a5a',0,0,0,.5,.18,.6));g.add(S('#3a6a3a',0,.08,0,.42,.14,.5));for(let i=0;i<7;i++){const a=i*.9;g.add(S('#7aa86a',Math.cos(a)*.22,.18,Math.sin(a)*.28,.1,.03,.12))}g.add(S('#e8dcb0',0,-.1,0,.45,.08,.55));
  const hd=G();hd.position.set(0,0,.65);hd.add(S('#a8b878',0,0,.1,.15,.13,.2));hd.add(eye(.1,.04,.2,.035));hd.add(eye(-.1,.04,.2,.035));g.add(hd);const F=[];[[.5,.3,.65],[-.5,.3,.65],[.35,-.45,.35],[-.35,-.45,.35]].forEach(([x,z,l])=>{const f=S('#a8b878',x,0,z,l,.04,.16);f.rotation.y=x>0?-.4:.4;g.add(f);F.push(f)});
  g.userData.anim=(t)=>{F.forEach((f,i)=>f.rotation.z=Math.sin(t*1.6+(i<2?0:1.5))*.4*(f.position.x>0?1:-1));hd.rotation.y=Math.sin(t*.6)*.2};g.scale.setScalar(1.3);return g};
BUILD.octopus=()=>{const g=G();const hd=S('#d86a5a',0,.55,0,.35,.42,.35);g.add(hd);g.add(eye(.16,.5,.28,.07));g.add(eye(-.16,.5,.28,.07));const T8=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const tt=tube('#d86a5a',[[Math.cos(a)*.2,.25,Math.sin(a)*.2],[Math.cos(a)*.45,.08,Math.sin(a)*.45],[Math.cos(a)*.7,.06,Math.sin(a)*.7],[Math.cos(a)*.8,.2,Math.sin(a)*.8]],.06);g.add(tt);T8.push(tt)}
  g.userData.anim=(t)=>{const k=.5+.5*Math.sin(t*.7);hd.material.color.setRGB(.85,.42+k*.2,.35+k*.15);hd.scale.y=.42+Math.sin(t*2)*.03;T8.forEach((tt,i)=>tt.rotation.y=Math.sin(t*1.2+i)*.12)};hd.material=hd.material.clone();g.scale.setScalar(.9);return g};
BUILD.jelly=(col)=>{col=col||'#f0a0d0';const g=G();const bell=new T.Mesh(geo('bell',()=>new T.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI*.5)),mat(col,{op:.55}));bell.scale.set(.4,.32,.4);g.add(bell);g.add(S('#ffffff',0,.05,0,.18,.12,.18,{op:.5,noShadow:1}));
  const T6=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const tt=tube(col,[[Math.cos(a)*.25,0,Math.sin(a)*.25],[Math.cos(a)*.27,-.4,Math.sin(a)*.27],[Math.cos(a)*.22,-.8,Math.sin(a)*.22]],.012,{op:.6});g.add(tt);T6.push(tt)}
  g.userData.anim=(t)=>{const k=Math.sin(t*2.5);bell.scale.set(.4+k*.05,.32-k*.04,.4+k*.05);T6.forEach((tt,i)=>tt.rotation.x=Math.sin(t*2+i)*.1)};g.scale.setScalar(1.2);return g};
BUILD.crab=(col)=>{col=col||'#7a5aa8';const g=G();g.add(S(col,0,.12,0,.3,.1,.22));g.add(eye(.08,.25,.18,.035));g.add(eye(-.08,.25,.18,.035));g.add(seg(col,[.08,.15,.16],[.08,.24,.18],.015));g.add(seg(col,[-.08,.15,.16],[-.08,.24,.18],.015));
  const C2=[];for(const sd of[-1,1]){const c=G();c.position.set(sd*.28,.12,.12);c.add(seg(col,[0,0,0],[sd*.12,.05,.1],.03));c.add(S('#e86a4a',sd*.16,.06,.16,.08,.06,.1));g.add(c);C2.push(c);for(let k=0;k<3;k++)g.add(seg(col,[sd*.25,.1,-.05-k*.07],[sd*.42,0,-.08-k*.08],.018))}
  g.userData.anim=(t,s)=>C2.forEach((c,i)=>c.rotation.y=Math.sin(t*3+i)*.3);g.scale.setScalar(1.2);return g};
BUILD.starfish=()=>{const g=G();for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const ar=S('#f08a3a',Math.cos(a)*.16,.03,Math.sin(a)*.16,.18,.04,.07);ar.rotation.y=-a;g.add(ar)}g.add(S('#f6a050',0,.05,0,.1,.05,.1));for(let i=0;i<10;i++)g.add(S('#ffd090',Math.cos(i)*.15,.07,Math.sin(i)*.15,.015));g.scale.setScalar(1.3);return g};
BUILD.manta=()=>{const g=G();const C='#2a3040';const b=G();g.add(b);b.add(S(C,0,0,0,.5,.12,.7));b.add(S('#e8ecf0',0,-.05,0,.45,.08,.6));const W2=[];for(const sd of[-1,1]){const w=G();w.position.x=sd*.4;w.add(S(C,sd*.7,0,-.1,.8,.06,.45));b.add(w);W2.push(w);const cf=S(C,sd*.2,0,.7,.06,.04,.18);b.add(cf)}
  b.add(tube(C,[[0,0,-.6],[0,0,-1.2],[0,.05,-1.8]],.025));b.add(eye(.3,.05,.55,.05));b.add(eye(-.3,.05,.55,.05));g.userData.anim=(t)=>W2.forEach((w,i)=>w.rotation.z=Math.sin(t*1.8)*.45*(i?1:-1));g.scale.setScalar(1.6);return g};
BUILD.clownfish=()=>{const g=fish('#f08a2a','#f8b860','#f08a2a',.3,.16,null);const b=g.children[0];[.1,-.02,-.12].forEach(z=>{b.add(S('#ffffff',0,0,z,.1,.085,.025));b.add(S('#1a1a1a',0,0,z+.02,.102,.087,.006))});g.scale.setScalar(1.3);return g};
BUILD.anemone=()=>{const g=G();g.add(S('#a86ab8',0,.1,0,.35,.15,.35));const T=[];for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*.3;const tt=tube('#e8a0d8',[[Math.cos(a)*r,.15,Math.sin(a)*r],[Math.cos(a)*r*1.3,.4,Math.sin(a)*r*1.3],[Math.cos(a)*r*1.5,.6,Math.sin(a)*r*1.5]],.03);g.add(tt);T.push(tt)}
  g.userData.anim=(t)=>T.forEach((tt,i)=>{tt.rotation.x=Math.sin(t*1.5+i)*.12;tt.rotation.z=Math.cos(t*1.3+i)*.12});g.scale.setScalar(1.4);return g};
BUILD.dugong=()=>{const g=G();const C='#9a9488';const b=G();g.add(b);b.add(S(C,0,0,0,.5,.45,1.2));b.add(S(C,0,-.1,1.15,.32,.3,.35));b.add(S('#7a7468',0,-.25,1.4,.22,.14,.14));b.add(eye(.22,.05,1.3,.04));b.add(eye(-.22,.05,1.3,.04));for(const sd of[-1,1]){const f=S(C,sd*.45,-.2,.6,.25,.05,.12);f.rotation.z=sd*.6;b.add(f)}
  const tail=G();tail.position.z=-1.1;tail.add(S(C,0,0,-.2,.2,.18,.35));flukes(C,.9,tail).position.z=-.5;b.add(tail);g.userData.anim=(t)=>{tail.rotation.x=Math.sin(t*2)*.35};g.scale.setScalar(1.2);return g};
BUILD.anchovy=()=>fish('#a8b8c8','#e8eef2','#a8b8c8',.22,.06);
BUILD.tropical=()=>fish('#f2d040','#4a8ad8','#4a8ad8',.24,.14,['#4a8ad8']);
/* 바다 장면 */
function seaBuild(){const sc=new T.Scene();UW.scene=sc;const au=AUf()||['cr','ga','mg','bo'].includes(W.REG);const bg=new T.Color(au?'#2a8ab0':'#2a6a9a');sc.background=bg;sc.fog=new T.Fog(bg,8,55);UW.SURF=14;UW.LIM=34;
  UW.hemi=new T.HemisphereLight(0xcff4ff,0x1a3a4a,.85);sc.add(UW.hemi);const d=new T.DirectionalLight(0xffffff,.55);d.position.set(4,30,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-20;c.right=c.top=20;c.far=60;sc.add(d);sc.add(d.target);UW.sun=d;UW.cam=new T.PerspectiveCamera(50,innerWidth/innerHeight,.1,200);
  const fy=(x,z)=>{const r=Math.hypot(x,z);return .9*Math.sin(x*.12)*Math.cos(z*.1)+.4*Math.sin(x*.3+z*.25)+Math.max(0,r-30)*.5+(au?0:Math.max(0,-z-10)*.15)};UW.fy=fy;
  const N=100,fg=new T.PlaneGeometry(90,90,N,N);fg.rotateX(-Math.PI/2);const p=fg.attributes.position,col=new Float32Array(p.count*3);const cA=new T.Color('#e8d8a8'),cB=new T.Color('#c8b888');for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,fy(x,z));const k=.5+.5*Math.sin(x*.5)*Math.cos(z*.4);const cc=cA.clone().lerp(cB,k);col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b}
  fg.computeVertexNormals();fg.setAttribute('color',new T.BufferAttribute(col,3));const fl=new T.Mesh(fg,mat('#ffffff',{vc:1}));fl.receiveShadow=true;sc.add(fl);
  const ca=canvasTex(256,(cx,s)=>{softCaus(cx,s)});ca.wrapS=ca.wrapT=T.RepeatWrapping;ca.repeat.set(10,10);UW.ca=ca;
  const cm=new T.Mesh(fg,bend(new T.MeshBasicMaterial({map:ca,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false})));cm.position.y=.03;sc.add(cm);
  const sm2=new T.Mesh(new T.PlaneGeometry(120,120),new T.MeshBasicMaterial({map:ca.clone(),transparent:true,opacity:.45,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false}));sm2.material.map.wrapS=sm2.material.map.wrapT=T.RepeatWrapping;sm2.material.map.repeat.set(6,6);sm2.material.map.needsUpdate=true;sm2.rotation.x=Math.PI/2;sm2.position.y=UW.SURF;sc.add(sm2);UW.sm2=sm2;
  const sm=new T.Mesh(new T.PlaneGeometry(120,120),new T.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false}));sm.rotation.x=Math.PI/2;sm.position.y=UW.SURF+.02;sc.add(sm);
  UW.rays=[];const rt=canvasTex(64,(cx,s)=>{const g=cx.createLinearGradient(0,0,0,s);g.addColorStop(0,'rgba(255,255,240,.5)');g.addColorStop(1,'rgba(255,255,240,0)');cx.fillStyle=g;cx.fillRect(0,0,s,s)});
  for(let i=0;i<14;i++){const r=new T.Mesh(new T.PlaneGeometry(2.4,16),new T.MeshBasicMaterial({map:rt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.3}));r.position.set((Math.random()-.5)*50,UW.SURF-8,(Math.random()-.5)*50);r.rotation.z=.25;r.rotation.y=Math.random()*3;r.userData.ph=Math.random()*6;sc.add(r);UW.rays.push(r)}
  UW.weeds=[];let s0=9;const rnd=()=>{s0=(s0*16807)%2147483647;return s0/2147483647};
  for(let i=0;i<22;i++){const x=(rnd()-.5)*56,z=(rnd()-.5)*56;const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat(au?'#a89a8a':'#7a7a78'));rk.scale.set(1+rnd()*2,.6+rnd()*1.2,1+rnd()*2);rk.position.set(x,fy(x,z)+.3,z);rk.castShadow=rk.receiveShadow=true;sc.add(rk)}
  if(!au){for(let i=0;i<90;i++){const x=-28+rnd()*56,z=-28+rnd()*20;const h=4+rnd()*7;const w=G();for(let k=0;k<2;k++){const bl=new T.Mesh(geo('kelp',()=>{const gg=new T.PlaneGeometry(.45,1,1,8);gg.translate(0,.5,0);return gg}),mat(k?'#7a8a3a':'#5a7a2a',{side:1}));bl.scale.y=h*(1-k*.2);bl.rotation.y=k*1.3;w.add(bl)}w.position.set(x,fy(x,z),z);w.userData.ph=i;sc.add(w);UW.weeds.push(w)}
    for(let i=0;i<18;i++){const x=(rnd()-.5)*40,z=5+rnd()*20;const sc2=G();for(let k=0;k<6;k++)sc2.add(S(['#f08ab0','#f0a050','#e86a8a'][k%3],(rnd()-.5)*.8,.2+rnd()*.6,(rnd()-.5)*.8,.15+rnd()*.15));sc2.position.set(x,fy(x,z),z);sc.add(sc2)}}
  else{const CC=['#f06a8a','#f0a040','#a070e0','#40c8b0','#f0d040','#e85a5a'];for(let i=0;i<70;i++){const x=(rnd()-.5)*56,z=(rnd()-.5)*56;const k=i%4;const cg=G();const cl=CC[i%6];
      if(k===0){for(let j=0;j<6;j++){const br=Cy(cl,.06,.1,.8+rnd()*.8,0,0,0,{},6);br.position.set((rnd()-.5)*.6,.4,(rnd()-.5)*.6);br.rotation.set((rnd()-.5)*.8,0,(rnd()-.5)*.8);cg.add(br);cg.add(S(cl,br.position.x*1.6,.9+rnd()*.4,br.position.z*1.6,.09))}}
      else if(k===1){cg.add(S(cl,0,.4,0,.7,.5,.7));for(let j=0;j<6;j++)cg.add(S(new T.Color(cl).multiplyScalar(.8).getStyle(),Math.cos(j)*.4,.6,Math.sin(j)*.4,.08,.3,.08))}
      else if(k===2){const fan=S(cl,0,1,0,.9,.9,.05,{side:1});cg.add(fan);cg.add(Cy('#8a6a4a',.04,.05,.5,0,.25,0))}else{for(let j=0;j<5;j++)cg.add(Cy(cl,.12,.16,.5+j*.25,(j-2)*.22,(.5+j*.25)/2,0,{},8))}
      cg.position.set(x,fy(x,z),z);cg.scale.setScalar(1+rnd()*.8);cg.userData.ph=i;sc.add(cg);if(k===2)UW.weeds.push(cg)}}
  const bt=canvasTex(32,(cx,s)=>{cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=2;cx.beginPath();cx.arc(16,16,12,0,7);cx.stroke()});const NB=120,bg2=new T.BufferGeometry(),ba=new Float32Array(NB*3);for(let i=0;i<NB;i++){ba[i*3]=(Math.random()-.5)*40;ba[i*3+1]=Math.random()*UW.SURF;ba[i*3+2]=(Math.random()-.5)*40}bg2.setAttribute('position',new T.BufferAttribute(ba,3));UW.bub=new T.Points(bg2,new T.PointsMaterial({map:bt,size:.25,transparent:true,depthWrite:false}));UW.bub.frustumCulled=false;sc.add(UW.bub)}

/* ---------- 물속 이벤트 소품 ---------- */
BUILD.chest=()=>{const g=G();const W2='#8a5a30',Gd='#f2c040';g.add(new T.Mesh(geo('chb',()=>new T.BoxGeometry(.8,.45,.55)),mat(W2)));g.children[0].position.y=.23;g.add(new T.Mesh(geo('chb2',()=>new T.BoxGeometry(.84,.06,.59)),mat(Gd)));g.children[1].position.y=.42;
  const lid=G();lid.position.set(0,.45,-.27);const lb=new T.Mesh(geo('chl',()=>new T.CylinderGeometry(.28,.28,.8,12,1,false,0,Math.PI)),mat(W2));lb.rotation.z=Math.PI/2;lb.rotation.y=Math.PI/2;lb.position.z=.27;lid.add(lb);lid.add(S(Gd,0,.05,.55,.07,.09,.03));g.add(lid);g.add(S(Gd,0,.3,.29,.06,.08,.02));
  const gold=G();for(let i=0;i<8;i++)gold.add(S('#ffd84a',(Math.random()-.5)*.5,.45+Math.random()*.08,(Math.random()-.5)*.3,.06,.02,.06,{em:'#806000'}));gold.visible=false;g.add(gold);
  g.userData.anim=(t,s)=>{lid.rotation.x+=((s.open?-1.6:0)-lid.rotation.x)*.08;gold.visible=!!s.open};g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g};
BUILD.clam=()=>{const g=G();const bot=new T.Mesh(geo('clh',()=>new T.SphereGeometry(.4,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2)),mat('#c8a8c8'));bot.scale.y=.45;g.add(bot);const top=G();top.position.z=-.38;const tp=new T.Mesh(geo('clt',()=>new T.SphereGeometry(.4,14,8,0,Math.PI*2,0,Math.PI/2)),mat('#d8b8d8'));tp.scale.y=.5;tp.position.z=.38;top.add(tp);g.add(top);
  for(let i=0;i<5;i++)tp.add(S('#b898b8',(i-2)*.15,.35,0,.02,.6,.9));const pearl=S('#fffaf0',0,.08,0,.11,.11,.11,{em:'#404040'});g.add(pearl);g.position.y=.05;
  g.userData.anim=(t,s)=>{top.rotation.x+=((s.open?-1:-.08-Math.max(0,Math.sin(t*1.2))*.25)-top.rotation.x)*.1;pearl.visible=!s.taken};g.scale.setScalar(1.3);return g};
BUILD.trashBottle=()=>{const g=G();g.add(Cy('#7ac8a8',.09,.09,.4,0,0,0,{op:.6},10));g.add(Cy('#7ac8a8',.035,.06,.1,0,.25,0,{op:.6},8));g.add(Cy('#3a6ad8',.04,.04,.04,0,.31,0,{},8));g.userData.anim=t=>{g.rotation.z=Math.sin(t*.7)*.5+1;g.rotation.y=t*.3};return g};
BUILD.trashBag=()=>{const g=G();for(let i=0;i<5;i++)g.add(S('#f4f4f0',(Math.random()-.5)*.2,(Math.random()-.5)*.2,(Math.random()-.5)*.2,.18,.14,.16,{op:.55}));g.add(seg('#f4f4f0',[.1,.1,0],[.18,.28,0],.02,{op:.6}));g.userData.anim=t=>{g.rotation.x=Math.sin(t*.8)*.4;g.scale.y=1+Math.sin(t*1.5)*.1};return g};
BUILD.trashCan=()=>{const g=G();g.add(Cy('#d84a3a',.09,.09,.24,0,0,0,{},12));g.add(Cy('#c8c8c8',.09,.09,.02,0,.13,0,{},12));g.add(Cy('#ffffff',.092,.092,.06,0,0,0,{},12));g.userData.anim=t=>{g.rotation.x=1.2;g.rotation.y=t*.4};return g};
BUILD.ringGate=()=>{const g=G();const r=new T.Mesh(geo('rg',()=>new T.TorusGeometry(.9,.08,8,28)),mat('#ffe070',{em:'#c09020'}));g.add(r);const r2=new T.Mesh(geo('rg2',()=>new T.TorusGeometry(.9,.15,8,28)),bend(new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false})));g.add(r2);g.userData.anim=t=>{r.rotation.z=t;r2.scale.setScalar(1+Math.sin(t*4)*.06)};return g};
HATS.pirate=()=>{const h=G();const br=Cy('#2a2a2a',.52,.52,.04,0,.3,0,{},3);br.rotation.y=Math.PI/6;h.add(br);h.add(S('#2a2a2a',0,.38,0,.34,.2,.32));h.add(Cy('#d8b040',.345,.345,.04,0,.34,0,{},20));h.add(S('#ffffff',0,.45,.3,.06,.06,.02));h.add(S('#ffffff',.05,.4,.31,.025,.025,.01));h.add(S('#ffffff',-.05,.4,.31,.025,.025,.01));return h};

/* 물속 장면 */
const UW={on:false};W.UW=UW;
function uwBuild(mode){if(UW.scene&&UW.mode===mode)return;UW.mode=mode;if(mode==='sea'){seaBuild();return}UW.LIM=14;const sc=new T.Scene();UW.scene=sc;const au=AUf();const bg=new T.Color(au?'#4a8a7a':'#3f8ca8');sc.background=bg;sc.fog=new T.Fog(bg,6,30);
  UW.hemi=new T.HemisphereLight(0xcff4ff,0x2a4a40,.85);sc.add(UW.hemi);const d=new T.DirectionalLight(0xffffff,.55);d.position.set(4,20,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-16;c.right=c.top=16;c.far=40;sc.add(d);sc.add(d.target);UW.sun=d;
  UW.cam=new T.PerspectiveCamera(45,innerWidth/innerHeight,.1,120);
  /* 바닥 */const N=80,fg=new T.PlaneGeometry(40,40,N,N);fg.rotateX(-Math.PI/2);const p=fg.attributes.position;const col=new Float32Array(p.count*3);const cA=new T.Color(au?'#b8946a':'#a89a72'),cB=new T.Color(au?'#8a6a48':'#7a7050');
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const r=Math.hypot(x,z);const y=.35*Math.sin(x*.35)*Math.cos(z*.3)+.2*Math.sin(x*.9+z*.7)+Math.max(0,r-12)*.35;p.setY(i,y);const k=.5+.5*Math.sin(x*.7)*Math.cos(z*.9);const cc=cA.clone().lerp(cB,k*.6);col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b}
  fg.computeVertexNormals();fg.setAttribute('color',new T.BufferAttribute(col,3));UW.floor=new T.Mesh(fg,mat('#ffffff',{vc:1}));UW.floor.receiveShadow=true;sc.add(UW.floor);
  UW.fy=(x,z)=>{const r=Math.hypot(x,z);return .35*Math.sin(x*.35)*Math.cos(z*.3)+.2*Math.sin(x*.9+z*.7)+Math.max(0,r-12)*.35};
  /* 물빛 무늬 */const ca=canvasTex(256,(cx,s)=>{softCaus(cx,s)});ca.wrapS=ca.wrapT=T.RepeatWrapping;ca.repeat.set(6,6);UW.ca=ca;
  const cm=new T.Mesh(fg,bend(new T.MeshBasicMaterial({map:ca,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false})));cm.position.y=.02;sc.add(cm);
  /* 수면 */UW.SURF=7;const sm=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({color:au?0xbfe8c8:0xcff2ff,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}));sm.rotation.x=Math.PI/2;sm.position.y=UW.SURF;sc.add(sm);
  const sm2=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({map:ca.clone(),transparent:true,opacity:.5,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false}));sm2.material.map.wrapS=sm2.material.map.wrapT=T.RepeatWrapping;sm2.material.map.repeat.set(4,4);sm2.material.map.needsUpdate=true;sm2.rotation.x=Math.PI/2;sm2.position.y=UW.SURF-.02;sc.add(sm2);UW.sm2=sm2;
  /* 연잎 그림자 */for(let i=0;i<6;i++){const a=i*1.7,r=3+i*1.6;const lp=new T.Mesh(new T.CircleGeometry(1.2,20,.3,Math.PI*2-.6),new T.MeshBasicMaterial({color:0x2a5a3a,transparent:true,opacity:.75,side:T.DoubleSide}));lp.rotation.x=Math.PI/2;lp.position.set(Math.cos(a)*r,UW.SURF-.05,Math.sin(a)*r);sc.add(lp)}
  /* 빛줄기 */UW.rays=[];const rt=canvasTex(64,(cx,s)=>{const g=cx.createLinearGradient(0,0,0,s);g.addColorStop(0,'rgba(255,255,240,.55)');g.addColorStop(1,'rgba(255,255,240,0)');cx.fillStyle=g;cx.fillRect(0,0,s,s)});
  for(let i=0;i<9;i++){const r=new T.Mesh(new T.PlaneGeometry(1.4,9),new T.MeshBasicMaterial({map:rt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.35}));r.position.set((Math.random()-.5)*24,UW.SURF-4.4,(Math.random()-.5)*20);r.rotation.z=.25;r.rotation.y=Math.random()*3;r.userData.ph=Math.random()*6;sc.add(r);UW.rays.push(r)}
  /* 바위·물풀 */UW.weeds=[];for(let i=0;i<14;i++){const a=i*2.3,r=2+((i*7)%11);const x=Math.cos(a)*r,z=Math.sin(a)*r;const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat(i%3?'#7a8078':'#8a8a7a'));rk.scale.set(.5+(i%4)*.25,.35+(i%3)*.2,.5+(i%2)*.3);rk.position.set(x,UW.fy(x,z)+.15,z);rk.castShadow=rk.receiveShadow=true;sc.add(rk)}
  for(let i=0;i<70;i++){const a=i*2.39,r=1+Math.sqrt(i/70)*13;const x=Math.cos(a)*r,z=Math.sin(a)*r;const h=1.5+((i*13)%10)*.35;const w=G();const kind=i%3;
    for(let k=0;k<3;k++){const bl=new T.Mesh(geo('weed'+kind,()=>{const gg=new T.PlaneGeometry(.12,1,1,6);gg.translate(0,.5,0);return gg}),mat(kind===0?'#4f9a5a':kind===1?'#6ab060':'#3f8a6a',{side:1}));bl.scale.y=h*(1-k*.15);bl.position.x=(k-1)*.08;bl.rotation.y=k*1.1;w.add(bl)}
    w.position.set(x,UW.fy(x,z),z);w.userData.ph=i;sc.add(w);UW.weeds.push(w)}
  /* 공기방울 */const bt=canvasTex(32,(cx,s)=>{cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=2;cx.beginPath();cx.arc(16,16,12,0,7);cx.stroke();cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.arc(11,11,3,0,7);cx.fill()});
  const NB=90,bg2=new T.BufferGeometry(),ba=new Float32Array(NB*3);for(let i=0;i<NB;i++){ba[i*3]=(Math.random()-.5)*24;ba[i*3+1]=Math.random()*UW.SURF;ba[i*3+2]=(Math.random()-.5)*24}bg2.setAttribute('position',new T.BufferAttribute(ba,3));UW.bub=new T.Points(bg2,new T.PointsMaterial({map:bt,size:.22,transparent:true,depthWrite:false}));UW.bub.frustumCulled=false;sc.add(UW.bub);
  UW.ents=new Map();UW.diver=null}
function uwEnter(mode){uwBuild(mode||'pond');UW.on=true;UW.p=new T.Vector3(0,mode==='sea'?7:3,6);UW.goal=null;UW.dir=Math.PI;if(UW.diver)UW.scene.remove(UW.diver);UW.diver=model('player');
  const gg=G();for(const sd of[-1,1]){const r=new T.Mesh(geo('gg',()=>new T.TorusGeometry(.07,.018,8,18)),mat('#ffd23a'));r.position.set(sd*.1,.05,.37);gg.add(r);gg.add(S('#bfe6ff',sd*.1,.05,.37,.06,.06,.015,{op:.6,noShadow:1}))}gg.add(S('#ffd23a',0,.05,0,.43,.025,.41));const hd=UW.diver.userData.head;if(hd)hd.add(gg);
  UW.diver.add(S('#ffd23a',0,.85,-.3,.08,.25,.08));UW.scene.add(UW.diver);UW.camS={yaw:0,tyaw:0,dist:mode==='sea'?9:7.5,pitch:.42}}
function uwExit(){UW.on=false}
function uwGround(sx,sy){ray.setFromCamera({x:sx/innerWidth*2-1,y:-(sy/innerHeight)*2+1},UW.cam);const o=ray.ray.origin,d=ray.ray.direction;const py=UW.p.y;let t=(py-o.y)/d.y;if(!(t>0)||t>60){t=(UW.fy(0,0)+1-o.y)/d.y}if(!(t>0))return null;return new T.Vector3(o.x+d.x*t,py,o.z+d.z*t)}
function uwScreen(x,y,z){tmpV.set(x,y,z).applyMatrix4(UW.cam.matrixWorldInverse);const vis=tmpV.z<0;tmpV.y-=tmpV.z*tmpV.z*BEND;tmpV.applyMatrix4(UW.cam.projectionMatrix);return{x:(tmpV.x+1)/2*innerWidth,y:(1-tmpV.y)/2*innerHeight,vis:vis&&Math.abs(tmpV.x)<1.1&&Math.abs(tmpV.y)<1.1}}
function uwTick(dt,t,st){const P=UW.p;let moving=false;if(UW.goal){const g=UW.goal;const gx=typeof g.x==='function'?g.x():g.x,gy=typeof g.y==='function'?g.y():g.y,gz=typeof g.z==='function'?g.z():g.z;const v=new T.Vector3(gx-P.x,gy-P.y,gz-P.z);const d=v.length();
    if(d<=(g.reach||.3)){UW.goal=null;if(g.cb)g.cb()}else{v.normalize();const sp=3.4*dt;P.addScaledVector(v,Math.min(sp,d));moving=true;const td=Math.atan2(v.x,v.z);let dd=td-UW.dir;while(dd>Math.PI)dd-=Math.PI*2;while(dd<-Math.PI)dd+=Math.PI*2;UW.dir+=dd*Math.min(1,dt*8)}}
  const LM=UW.LIM||14;P.x=Math.max(-LM,Math.min(LM,P.x));P.z=Math.max(-LM,Math.min(LM,P.z));P.y=Math.max(UW.fy(P.x,P.z)+.6,Math.min(UW.SURF-.6,P.y));
  const D=UW.diver;D.position.set(P.x,P.y+Math.sin(t*1.5)*.06-.6,P.z);D.rotation.order='YXZ';D.rotation.y=UW.dir;D.rotation.x+=((moving?1.25:.35)-D.rotation.x)*Math.min(1,dt*4);D.userData.anim(t,{swim:true,walk:moving,inspect:UW.inspT>0,happy:W.player.cheerT>0},dt);UW.inspT=(UW.inspT||0)-dt;
  const cs=UW.camS;cs.lead=(cs.lead||0)+((moving?1:0)-(cs.lead||0))*Math.min(1,dt*(moving?1.2:.5));if(moving&&!UW.userRot){let ty=UW.dir+Math.PI-cs.tyaw;while(ty>Math.PI)ty-=Math.PI*2;while(ty<-Math.PI)ty+=Math.PI*2;cs.tyaw+=ty*Math.min(1,dt*.7)}UW.userRot=Math.max(0,(UW.userRot||0)-dt);cs.dist+=((cs.tdist||cs.dist)-cs.dist)*Math.min(1,dt*5);cs.pitch+=((cs.tpitch??cs.pitch)-cs.pitch)*Math.min(1,dt*5);cs.yaw+=(cs.tyaw-cs.yaw)*Math.min(1,dt*6);const LA=2.6*cs.lead,lx=P.x+Math.sin(UW.dir)*LA,lz=P.z+Math.cos(UW.dir)*LA;cs.lx=(cs.lx??lx)+(lx-(cs.lx??lx))*Math.min(1,dt*3);cs.lz=(cs.lz??lz)+(lz-(cs.lz??lz))*Math.min(1,dt*3);const hd=cs.dist*Math.cos(cs.pitch);UW.cam.position.set(cs.lx+Math.sin(cs.yaw)*hd,P.y+cs.dist*Math.sin(cs.pitch),cs.lz+Math.cos(cs.yaw)*hd);UW.cam.lookAt(cs.lx,P.y,cs.lz);UW.cam.aspect=innerWidth/innerHeight;UW.cam.fov=innerWidth<innerHeight?60:45;UW.cam.updateProjectionMatrix();UW.cam.updateMatrixWorld();
  UW.sun.position.set(P.x+4,20,P.z+6);UW.sun.target.position.set(P.x,0,P.z);
  UW.ca.offset.set(t*.03,t*.02);UW.sm2.material.map.offset.set(-t*.02,t*.015);UW.weeds.forEach(w=>{w.rotation.z=Math.sin(t*1.2+w.userData.ph)*.18;w.rotation.x=Math.cos(t*.9+w.userData.ph)*.12});UW.rays.forEach(r=>r.material.opacity=.18+.15*Math.sin(t*.8+r.userData.ph));
  const ba=UW.bub.geometry.attributes.position.array;for(let i=0;i<ba.length/3;i++){ba[i*3+1]+=dt*(.6+(i%5)*.15);ba[i*3]+=Math.sin(t*2+i)*dt*.1;if(ba[i*3+1]>UW.SURF){ba[i*3]=P.x+(Math.random()-.5)*24;ba[i*3+2]=P.z+(Math.random()-.5)*24;ba[i*3+1]=UW.fy(ba[i*3],ba[i*3+2])}}UW.bub.geometry.attributes.position.needsUpdate=true;
  const night=st&&st.night;UW.hemi.intensity=night?.35:.85;UW.sun.intensity=night?.12:.55;UW.scene.fog.color.set(night?'#123048':UW.mode==='sea'?(AUf()?'#2a8ab0':'#2a6a9a'):(AUf()?'#4a8a7a':'#3f8ca8'));UW.scene.background.copy(UW.scene.fog.color);UW.rays.forEach(r=>r.visible=!night);
  for(const gl of GLOWS)gl.quaternion.copy(UW.cam.quaternion);
  R.render(UW.scene,UW.cam)}
function uwAdd(o){UW.scene.add(o);return o}function uwRemove(o){UW.scene.remove(o)}
Object.assign(UW,{enter:uwEnter,exit:uwExit,tick:uwTick,ground:uwGround,screen:uwScreen,add:uwAdd,remove:uwRemove,glow:()=>{const m=glow();SC.remove(m);UW.scene.add(m);return m}});

/* ================= 공룡시대 ================= */
function legQ(col,x,y,z,r,h){return Cy(col,r,r*1.1,h,x,y-h/2,z,{},10)}
function dinoBase(col,belly,spot){return{col,belly,spot}}
BUILD.brachio=()=>{const g=G();const C='#7aa86a',L='#c8dca0';const b=G();g.add(b);b.add(S(C,0,2.4,0,1,.95,1.6));b.add(S(L,0,2.05,.2,.8,.6,1.3));
  for(const [x,z,h] of [[.55,.8,2.2],[-.55,.8,2.2],[.55,-.8,1.8],[-.55,-.8,1.8]])b.add(legQ(C,x,h-.05,z,.28,h));
  const neck=G();neck.position.set(0,2.9,1.2);b.add(neck);neck.add(tube(C,[[0,0,0],[0,1.2,.5],[0,2.6,.9],[0,3.6,1.1]],.28));const hd=G();hd.position.set(0,3.75,1.25);neck.add(hd);hd.add(S(C,0,0,0,.32,.26,.4));hd.add(S(C,0,.18,-.05,.2,.16,.22));hd.add(eye(.22,.06,.18,.07));hd.add(eye(-.22,.06,.18,.07));hd.add(S('#f6a0a0',.26,-.06,.22,.07,.04,.03,{op:.7,noShadow:1}));hd.add(S('#f6a0a0',-.26,-.06,.22,.07,.04,.03,{op:.7,noShadow:1}));
  b.add(tube(C,[[0,2.3,-1.4],[0,1.9,-2.6],[0,1.2,-3.8],[0,.8,-4.6]],.22));for(let i=0;i<9;i++)b.add(S('#5a8a4a',(i%2-.5)*.7,2.9+(i%3)*.15,-.9+i*.25,.14,.06,.14));
  g.userData.anim=(t,s)=>{neck.rotation.x=s.eat?-.15+Math.sin(t*1.2)*.08:Math.sin(t*.5)*.06;hd.rotation.x=s.eat?Math.sin(t*4)*.15:0;b.position.y=s.walk?Math.abs(Math.sin(t*3))*.05:0};g.scale.setScalar(1.15);return g};
BUILD.trex=()=>{const g=G();const C='#c8784a',L='#f0d0a0';const b=G();g.add(b);b.add(S(C,0,1.9,0,.6,.7,1.1));b.children[0].rotation.x=-.25;b.add(S(L,0,1.7,.35,.42,.5,.6));
  const legs=[];for(const sd of[-1,1]){const l=G();l.position.set(sd*.4,1.5,-.1);l.add(S(C,0,-.2,0,.32,.5,.42));l.add(Cy(C,.14,.12,.8,0,-.9,.1));l.add(S(C,0,-1.35,.25,.22,.12,.38));b.add(l);legs.push(l);b.add(seg(C,[sd*.35,2.15,.7],[sd*.45,1.85,.95],.07))}
  b.add(tube(C,[[0,1.9,-.9],[0,1.7,-1.9],[0,1.4,-2.9],[0,1.2,-3.5]],.3));
  const hd=G();hd.position.set(0,2.75,.95);b.add(hd);hd.add(S(C,0,0,0,.48,.42,.6));hd.add(S(L,0,-.22,.25,.38,.16,.42));const jaw=G();jaw.position.set(0,-.2,.05);jaw.add(S(L,0,-.08,.25,.36,.1,.4));hd.add(jaw);
  for(let i=0;i<6;i++){const tth=Co('#ffffff',.035,.09,(i-2.5)*.12,-.16,.62-Math.abs(i-2.5)*.04,{},5);tth.rotation.x=Math.PI;hd.add(tth)}hd.add(eye(.3,.16,.32,.09));hd.add(eye(-.3,.16,.32,.09));for(const sd of[-1,1])hd.add(S('#a8583a',sd*.3,.28,.25,.1,.04,.08));
  g.userData.anim=(t,s)=>{jaw.rotation.x=s.roar?Math.abs(Math.sin(t*6))*.5:Math.sin(t*1.5)*.04;hd.rotation.x=s.roar?-.3:0;legs.forEach((l,i)=>l.rotation.x=s.walk?Math.sin(t*5+i*Math.PI)*.4:0);b.position.y=s.walk?Math.abs(Math.sin(t*5))*.08:0};g.scale.setScalar(1.2);return g};
BUILD.trike=(sc)=>{const g=G();const C='#d89a4a',L='#f2d8a8';const b=G();g.add(b);b.add(S(C,0,1,0,.75,.7,1.15));b.add(S(L,0,.8,.1,.6,.45,.9));const legs=[];for(const [x,z] of [[.45,.6],[-.45,.6],[.45,-.6],[-.45,-.6]]){const l=legQ(C,x,.75,z,.2,.75);b.add(l);legs.push(l)}
  b.add(tube(C,[[0,.95,-1],[0,.7,-1.7],[0,.4,-2.2]],.18));const hd=G();hd.position.set(0,1.15,1.2);b.add(hd);hd.add(S(C,0,0,0,.42,.38,.5));const fr=S('#c8604a',0,.35,-.25,.75,.65,.1);fr.rotation.x=-.4;hd.add(fr);for(let i=0;i<7;i++){const a=i/6*Math.PI;hd.add(S('#f2c070',Math.cos(a)*.7,.35+Math.sin(a)*.6,-.32,.08,.08,.05))}
  hd.add(S('#a8683a',0,-.1,.48,.14,.12,.14));for(const sd of[-1,1]){const h=Co('#fff4e0',.07,.6,sd*.2,.42,.35,{},8);h.rotation.x=1.2;hd.add(h)}const nh=Co('#fff4e0',.05,.25,0,.1,.55,{},8);nh.rotation.x=1.3;hd.add(nh);hd.add(eye(.25,.12,.35,.06));hd.add(eye(-.25,.12,.35,.06));
  g.userData.anim=(t,s)=>{hd.rotation.x=s.eat?.35+Math.sin(t*3)*.08:Math.sin(t*.8)*.05;legs.forEach((l,i)=>l.rotation.x=s.walk?Math.sin(t*5+i*1.6)*.3:0)};g.scale.setScalar(sc||1.1);return g};
BUILD.trikeBaby=()=>BUILD.trike(.4);
BUILD.stego=()=>{const g=G();const C='#7aa0b8',L='#d8e4e8';const b=G();g.add(b);b.add(S(C,0,1.2,0,.65,.8,1.3));b.add(S(L,0,.9,.1,.5,.45,1));const legs=[];for(const [x,z,h] of [[.4,.7,.8],[-.4,.7,.8],[.4,-.6,1.1],[-.4,-.6,1.1]]){const l=legQ(C,x,h,z,.18,h);b.add(l);legs.push(l)}
  for(let i=0;i<7;i++){const z=-.9+i*.3,hh=.35+Math.sin(i/6*Math.PI)*.35;const p=S(i%2?'#e8804a':'#f0a050',0,1.9+hh*.3,z,.04,hh,.2);b.add(p)}
  const tail=tube(C,[[0,1.1,-1.2],[0,.9,-2],[0,.7,-2.6]],.15);b.add(tail);for(const sd of[-1,1]){const sp=Co('#f0e0c0',.05,.45,sd*.2,.85,-2.5,{},6);sp.rotation.z=-sd*1.1;b.add(sp)}
  const hd=G();hd.position.set(0,.85,1.35);b.add(hd);hd.add(S(C,0,0,0,.22,.2,.32));hd.add(eye(.14,.06,.18,.05));hd.add(eye(-.14,.06,.18,.05));
  g.userData.anim=(t,s)=>{hd.rotation.x=s.eat?.4:Math.sin(t)*.05;legs.forEach((l,i)=>l.rotation.x=s.walk?Math.sin(t*4+i*1.6)*.3:0)};g.scale.setScalar(1.1);return g};
BUILD.ankylo=()=>{const g=G();const C='#a89068',L='#d8c8a0';const b=G();g.add(b);b.add(S(C,0,.7,0,.75,.42,1.1));b.add(S(L,0,.5,0,.6,.25,.9));for(let i=0;i<14;i++){const a=i*2.4,r=Math.sqrt(i/14)*.6;b.add(Co('#8a7048',.08,.16,Math.cos(a)*r,1.05-r*.3,Math.sin(a)*r*1.4,{},5))}
  for(const sd of[-1,1])for(let k=0;k<3;k++){const sp=Co('#e8d8b0',.06,.25,sd*.75,.6,.6-k*.5,{},5);sp.rotation.z=-sd*1.4;b.add(sp)}
  const legs=[];for(const [x,z] of [[.45,.6],[-.45,.6],[.45,-.6],[-.45,-.6]]){const l=legQ(C,x,.45,z,.15,.45);b.add(l);legs.push(l)}
  const tail=G();tail.position.set(0,.6,-1);b.add(tail);tail.add(tube(C,[[0,0,0],[0,-.05,-.8],[0,-.1,-1.4]],.1));tail.add(S('#8a7048',0,-.1,-1.5,.25,.18,.22));
  const hd=G();hd.position.set(0,.6,1.15);b.add(hd);hd.add(S(C,0,0,0,.3,.22,.3));hd.add(eye(.2,.06,.2,.05));hd.add(eye(-.2,.06,.2,.05));
  g.userData.anim=(t,s)=>{tail.rotation.y=Math.sin(t*1.5)*.3;legs.forEach((l,i)=>l.rotation.x=s.walk?Math.sin(t*5+i*1.6)*.3:0);hd.rotation.x=s.eat?.3:0};g.scale.setScalar(1.1);return g};
BUILD.ptera=()=>{const g=G();const C='#c87a5a';const b=G();g.add(b);b.add(S(C,0,0,0,.18,.16,.5));const hd=G();hd.position.set(0,.1,.5);b.add(hd);hd.add(S(C,0,0,0,.14,.14,.18));hd.add(Co('#e8c040',.06,.6,0,0,.4,{},6));hd.children[1].rotation.x=Math.PI/2;const cr=Co(C,.08,.55,0,.05,-.35,{},6);cr.rotation.x=-Math.PI/2+.3;hd.add(cr);hd.add(eye(.1,.06,.08,.04));hd.add(eye(-.1,.06,.08,.04));
  const W2=[];for(const sd of[-1,1]){const p=G();p.position.set(sd*.15,.05,.1);p.add(S('#a8583a',sd*1,0,0,1,.02,.35,{side:1}));p.add(seg('#8a4a2a',[0,0,.2],[sd*1.9,0,.05],.025));p.userData.sd=sd;b.add(p);W2.push(p)}
  g.userData.anim=(t,s)=>W2.forEach(p=>p.rotation.z=Math.sin(t*3)*.35*p.userData.sd);g.scale.setScalar(1.2);return g};
BUILD.koreacera=()=>{const g=G();const C='#8ac06a',L='#e0f0c0';const b=G();g.add(b);b.add(S(C,0,.75,0,.32,.38,.55));b.add(S(L,0,.65,.1,.24,.26,.42));
  const legs=[];for(const sd of[-1,1]){const l=G();l.position.set(sd*.2,.6,-.1);l.add(S(C,0,-.1,0,.13,.2,.18));l.add(Cy(C,.06,.05,.35,0,-.38,.05));l.add(S(C,0,-.56,.12,.08,.04,.14));b.add(l);legs.push(l);b.add(seg(C,[sd*.18,.85,.35],[sd*.22,.7,.5],.04))}
  const tail=G();tail.position.set(0,.8,-.5);b.add(tail);tail.add(S(C,0,.05,-.3,.08,.3,.45));tail.add(S('#6aa04a',0,.25,-.35,.03,.15,.35));
  const hd=G();hd.position.set(0,1.15,.45);b.add(hd);hd.add(S(C,0,0,0,.2,.18,.24));hd.add(S('#f2d070',0,-.05,.22,.07,.06,.08));const fr=S('#e8a040',0,.12,-.15,.24,.16,.04);fr.rotation.x=-.5;hd.add(fr);hd.add(eye(.13,.05,.15,.05));hd.add(eye(-.13,.05,.15,.05));hd.add(S('#f6a0a0',.15,-.04,.14,.04,.025,.02,{op:.7,noShadow:1}));hd.add(S('#f6a0a0',-.15,-.04,.14,.04,.025,.02,{op:.7,noShadow:1}));
  g.userData.anim=(t,s)=>{tail.rotation.y=Math.sin(t*2)*.25;legs.forEach((l,i)=>l.rotation.x=s.walk?Math.sin(t*8+i*Math.PI)*.5:0);b.position.y=s.walk?Math.abs(Math.sin(t*8))*.04:0;hd.rotation.x=s.eat?.4:0};g.scale.setScalar(1.3);return g};
BUILD.dinoNest=()=>{const g=G();const n=new T.Mesh(new T.TorusGeometry(.55,.2,6,16),mat('#8a6a40'));n.rotation.x=Math.PI/2;n.position.y=.12;g.add(n);g.add(S('#a8885a',0,.05,0,.5,.06,.5));for(let i=0;i<4;i++){const a=i*1.6;g.add(S('#f2e6c8',Math.cos(a)*.22,.22,Math.sin(a)*.22,.13,.18,.13))}return g};
/* 공룡시대 장면 */
const DN={on:false};W.DN=DN;
function dnH(x,z){const r=Math.hypot(x,z);return .5*Math.sin(x*.12)*Math.cos(z*.1)+.3*Math.sin(x*.3+z*.2)+Math.max(0,r-34)*.6-(Math.hypot(x-10,z+6)<6?Math.max(0,1.2-Math.hypot(x-10,z+6)*.2):0)}
function dnBuild(){if(DN.scene)return;const sc=new T.Scene();DN.scene=sc;const bg=new T.Color('#f2c89a');sc.background=bg;sc.fog=new T.Fog(bg,30,95);DN.H=dnH;
  DN.hemi=new T.HemisphereLight(0xfff0d8,0x6a5a3a,.62);sc.add(DN.hemi);const d=new T.DirectionalLight(0xffe0b0,.7);d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;c.left=c.bottom=-24;c.right=c.top=24;c.far=90;sc.add(d);sc.add(d.target);DN.sun=d;
  DN.cam=new T.PerspectiveCamera(42,innerWidth/innerHeight,.1,300);
  const skyU={top:{value:new T.Color('#e88a5a')},bot:{value:new T.Color('#f6d8a8')}};const sky=new T.Mesh(new T.SphereGeometry(170,24,12),new T.ShaderMaterial({uniforms:skyU,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying float vy;void main(){vy=normalize(position).y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,bot;varying float vy;void main(){gl_FragColor=vec4(mix(bot,top,smoothstep(-.05,.6,vy)),1.);}'}));sky.renderOrder=-10;sc.add(sky);DN.sky=sky;
  const N=110,gg=new T.PlaneGeometry(100,100,N,N);gg.rotateX(-Math.PI/2);const p=gg.attributes.position,col=new Float32Array(p.count*3);const A=new T.Color('#8ab050'),B=new T.Color('#b89a5a'),Cw=new T.Color('#5a7a6a');
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const h=dnH(x,z);p.setY(i,h);const k=.5+.5*Math.sin(x*.21)*Math.cos(z*.17);const c=A.clone().lerp(B,k*.5);if(Math.hypot(x-10,z+6)<6)c.lerp(Cw,.6);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  gg.computeVertexNormals();gg.setAttribute('color',new T.BufferAttribute(col,3));const gr=new T.Mesh(gg,mat('#ffffff',{vc:1}));gr.receiveShadow=true;sc.add(gr);
  const sw=new T.Mesh(new T.CircleGeometry(5.6,28),mat('#5a9a8a',{op:.75}));sw.rotation.x=-Math.PI/2;sw.position.set(10,-.15,-6);sc.add(sw);
  /* 화산 */const vol=G(Co('#7a5a48',14,16,0,8,0,{},14),Co('#5a3a2e',4,3,0,15.5,0,{},12),S('#ff7a3a',0,16.6,0,2.6,.4,2.6,{em:'#ff5a1a'}));vol.position.set(-30,0,-55);sc.add(vol);DN.smoke=[];for(let i=0;i<10;i++){const s=S('#b8aaa0',0,0,0,1.5,1.5,1.5,{op:.7});s.userData.ph=i/10;sc.add(s);DN.smoke.push(s)}
  /* 식물 */DN.plants=[];const fern=(x,z,s)=>{const f=G();for(let k=0;k<7;k++){const l=S('#4f8a3a',0,.35*s,0,.12*s,.04*s,.9*s);l.position.set(Math.sin(k*.9)*.5*s,.35*s,Math.cos(k*.9)*.5*s);l.rotation.y=k*.9;l.rotation.x=-.5;f.add(l)}f.position.set(x,dnH(x,z),z);sc.add(f);DN.plants.push(f)};
  const cycad=(x,z,s)=>{const c=G();c.add(Cy('#7a6040',.25*s,.35*s,1.6*s,0,.8*s,0,{},10));for(let k=0;k<9;k++){const l=S('#5a9a42',0,0,0,.14*s,.04*s,1.2*s);l.position.set(Math.sin(k*.7)*.7*s,1.7*s,Math.cos(k*.7)*.7*s);l.rotation.y=k*.7;l.rotation.x=-.35;c.add(l)}c.position.set(x,dnH(x,z),z);sc.add(c);DN.plants.push(c)};
  const arau=(x,z,s)=>{const a=G();a.add(Cy('#6a4a30',.25*s,.4*s,7*s,0,3.5*s,0,{},10));for(let k=0;k<5;k++){const r=(2.6-k*.4)*s;a.add(S('#3f7a4a',0,(5+k*1)*s,0,r,.5*s,r))}a.position.set(x,dnH(x,z),z);sc.add(a);DN.plants.push(a)};
  let s0=5;const rnd=()=>{s0=(s0*16807)%2147483647;return s0/2147483647};for(let i=0;i<70;i++){const x=(rnd()-.5)*70,z=(rnd()-.5)*70;if(Math.hypot(x,z)<5||Math.hypot(x-10,z+6)<7)continue;const k=i%5;k<2?fern(x,z,.8+rnd()*.8):k<4?cycad(x,z,.8+rnd()*.6):arau(x,z,.8+rnd()*.5)}
  for(let i=0;i<14;i++){const a=i*2.3,r=6+i*2;const rk=new T.Mesh(geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#9a8a78'));rk.scale.set(.6+i%3*.3,.4+i%2*.3,.6);const x=Math.cos(a)*r,z=Math.sin(a)*r;rk.position.set(x,dnH(x,z)+.1,z);rk.castShadow=true;sc.add(rk)}
  /* 타임머신 */DN.tm=BUILD.timeMachine();DN.tm.position.set(0,dnH(0,3),3);sc.add(DN.tm)}
BUILD.timeMachine=()=>{const g=G();g.add(Cy('#7a8a9a',.9,1,.3,0,.15,0,{},20));g.add(S('#bfe6ff',0,1.1,0,.85,.9,.85,{op:.5}));g.add(Cy('#d8c070',.95,.95,.12,0,.35,0,{},20));const r=new T.Mesh(new T.TorusGeometry(.95,.06,8,28),mat('#f2b134'));r.rotation.x=Math.PI/2;r.position.y=1.1;g.add(r);g.add(Cy('#5a6a7a',.04,.04,.8,0,2.2,0));g.add(S('#ff5a5a',0,2.65,0,.12,.12,.12,{em:'#ff3030'}));
  const dial=G();dial.position.set(0,.9,.9);dial.add(new T.Mesh(new T.CircleGeometry(.28,24),mat('#fff8e0')));const hnd=seg('#3a2a1e',[0,0,.01],[0,.2,.01],.02);dial.add(hnd);g.add(dial);g.userData.anim=(t)=>{hnd.rotation.z=-t*2;r.rotation.z=t};return g};
function dnEnter(){dnBuild();DN.on=true;DN.p=new T.Vector3(0,0,6);DN.goal=null;DN.dir=Math.PI;if(DN.pl)DN.scene.remove(DN.pl);DN.pl=model('player');DN.scene.add(DN.pl);DN.camS={yaw:0,tyaw:0,dist:16,pitch:.55}}
function dnExit(){DN.on=false}
function dnTick(dt,t){const P=DN.p;let mv=false;if(DN.goal){const g=DN.goal;const gx=typeof g.x==='function'?g.x():g.x,gz=typeof g.z==='function'?g.z():g.z;const dx=gx-P.x,dz=gz-P.z,d=Math.hypot(dx,dz);if(d<=(g.reach||.3)){DN.goal=null;if(g.cb)g.cb()}else{const sp=Math.min(d,5*dt);P.x+=dx/d*sp;P.z+=dz/d*sp;mv=true;const td=Math.atan2(dx,dz);let dd=td-DN.dir;while(dd>Math.PI)dd-=Math.PI*2;while(dd<-Math.PI)dd+=Math.PI*2;DN.dir+=dd*Math.min(1,dt*10)}}
  P.x=Math.max(-32,Math.min(32,P.x));P.z=Math.max(-32,Math.min(32,P.z));P.y=dnH(P.x,P.z);DN.pl.position.copy(P);DN.pl.rotation.y=DN.dir;DN.pl.userData.anim(t,{walk:mv,inspect:DN.inspT>0,happy:W.player.cheerT>0},dt);DN.inspT=(DN.inspT||0)-dt;
  const cs=DN.camS;cs.yaw+=(cs.tyaw-cs.yaw)*Math.min(1,dt*6);if(cs.tdist)cs.dist+=(cs.tdist-cs.dist)*Math.min(1,dt*5);if(cs.tpitch!=null)cs.pitch+=(cs.tpitch-cs.pitch)*Math.min(1,dt*5);cs.lead=(cs.lead||0)+((mv?1:0)-(cs.lead||0))*Math.min(1,dt*(mv?1.1:.45));const tlx=P.x+Math.sin(DN.dir)*4.5*cs.lead,tlz=P.z+Math.cos(DN.dir)*4.5*cs.lead;cs.ax=cs.ax==null?tlx:cs.ax+(tlx-cs.ax)*Math.min(1,dt*3);cs.az=cs.az==null?tlz:cs.az+(tlz-cs.az)*Math.min(1,dt*3);const dd2=cs.dist*(1+.15*cs.lead);const hd=dd2*Math.cos(cs.pitch);DN.cam.position.set(cs.ax+Math.sin(cs.yaw)*hd,P.y+dd2*Math.sin(cs.pitch),cs.az+Math.cos(cs.yaw)*hd);DN.cam.lookAt(cs.ax,P.y+1.5,cs.az);DN.cam.aspect=innerWidth/innerHeight;DN.cam.fov=innerWidth<innerHeight?58:42;DN.cam.updateProjectionMatrix();DN.cam.updateMatrixWorld();
  DN.sun.position.set(P.x-10,30,P.z+12);DN.sun.target.position.set(P.x,0,P.z);DN.sky.position.copy(DN.cam.position);DN.tm.userData.anim(t);
  DN.smoke.forEach(s=>{const k=(t*.06+s.userData.ph)%1;s.position.set(-30+Math.sin(k*5)*2,17+k*14,-55);s.scale.setScalar(1.5+k*4);s.material.opacity=.7*(1-k)});
  DN.plants.forEach((p,i)=>p.rotation.z=Math.sin(t*.8+i)*.02);
  R.render(DN.scene,DN.cam)}
function dnGround(sx,sy){ray.setFromCamera({x:sx/innerWidth*2-1,y:-(sy/innerHeight)*2+1},DN.cam);const o=ray.ray.origin,d=ray.ray.direction;let t=(0-o.y)/d.y;for(let k=0;k<4;k++){const px=o.x+d.x*t,pz=o.z+d.z*t;t=(dnH(px,pz)-o.y)/d.y}if(!(t>0))return null;return new T.Vector3(o.x+d.x*t,0,o.z+d.z*t)}
function dnScreen(x,y,z){tmpV.set(x,y,z).applyMatrix4(DN.cam.matrixWorldInverse);const vis=tmpV.z<0;tmpV.y-=tmpV.z*tmpV.z*BEND;tmpV.applyMatrix4(DN.cam.projectionMatrix);return{x:(tmpV.x+1)/2*innerWidth,y:(1-tmpV.y)/2*innerHeight,vis:vis&&Math.abs(tmpV.x)<1.1&&Math.abs(tmpV.y)<1.1}}
Object.assign(DN,{enter:dnEnter,exit:dnExit,tick:dnTick,ground:dnGround,screen:dnScreen,add:o=>{DN.scene.add(o);return o},remove:o=>DN.scene.remove(o)});

/* ---------- 미니 관찰창 (카드·일지용 3D) ---------- */
const Mini={};let MR,MS,MC2,cur=null,host=null;
function mInit(){if(MR)return;MR=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});MR.setPixelRatio(Math.min(2,devicePixelRatio||1));MR.setSize(300,210);MR.shadowMap.enabled=false;
  MS=new T.Scene();MS.add(new T.HemisphereLight(0xffffff,0x9a8a70,.5));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,3);MS.add(d);MC2=new T.PerspectiveCamera(30,300/210,.01,50)}
function frame(g,ang){const box=new T.Box3().setFromObject(g);const c=box.getCenter(new T.Vector3()),sz=box.getSize(new T.Vector3());const pl=g.userData.key==='player';const r=Math.max(sz.x,sz.y,sz.z)*.62+.02;const dist=r/Math.tan(15*Math.PI/180)*(pl?1.05:1.4);if(pl)c.y+=.12;
  MC2.position.set(c.x+Math.sin(ang)*dist*.82,c.y+dist*.5,c.z+Math.cos(ang)*dist*.82);MC2.lookAt(c);MC2.near=dist/20;MC2.far=dist*4;MC2.updateProjectionMatrix()}
Mini.show=(el,key,st)=>{mInit();if(cur)MS.remove(cur.g);const g=model(key);MS.add(g);cur={g,st:st||{},t:0};el.innerHTML='';el.appendChild(MR.domElement);MR.domElement.style.cssText='width:100%;max-width:300px;height:auto;display:block;margin:0 auto;touch-action:none';host=el;
  let drag=null;MR.domElement.onpointerdown=e=>{drag=e.clientX;cur.spin=0};MR.domElement.onpointermove=e=>{if(drag!=null){cur.ang+=(e.clientX-drag)*.02;drag=e.clientX}};MR.domElement.onpointerup=MR.domElement.onpointerleave=()=>{drag=null};cur.ang=key==='player'?.25:.6;cur.spin=1;cur.base=cur.ang};
Mini.tick=(dt)=>{if(!cur||!host||!host.isConnected||!host.offsetParent)return;cur.t+=dt;if(cur.spin)cur.ang=cur.g.userData.key==='player'?cur.base+Math.sin(cur.t*.6)*.7:cur.ang+dt*.5;cur.g.userData.anim(cur.t,cur.st,dt);frame(cur.g,cur.ang);MR.render(MS,MC2)};
Mini.stop=()=>{host=null};
const TH={};Mini.thumb=(key,st)=>{const k=key+JSON.stringify(st||{});if(TH[k])return TH[k];mInit();const hidden=cur&&cur.g;if(hidden)hidden.visible=false;const g=model(key);MS.add(g);g.userData.anim(1.3,st||{},0);frame(g,key==='player'?.2:.6);MR.render(MS,MC2);TH[k]=MR.domElement.toDataURL('image/png');MS.remove(g);if(hidden)hidden.visible=true;return TH[k]};
W.Mini=Mini;
window.W3=W;
})();
