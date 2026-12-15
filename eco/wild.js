/* 생태 여권 — 섬 친구(야생 동물)·식물·물고기 정보와 3D 모양 */
(function(){
const W=W3,T=THREE,B=W.BUILD,P=W.prim;const {S,Cy,Co,G,seg,eye,mat}=P;
const dk=(c,k)=>'#'+new T.Color(c).multiplyScalar(k||.7).getHexString();

/* ---------- 모양 만들기 ---------- */
function bird(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const leg=o.leg||'#d89a40',ll=(o.ll||1)*.09*s;
  b.position.y=ll;b.add(S(o.body,0,.16*s,0,.11*s,.1*s,.15*s));b.add(S(o.belly||o.body,0,.13*s,.045*s,.085*s,.075*s,.11*s));
  const hd=G();const ny=o.neck?.16*s*o.neck:0;hd.position.set(0,.27*s+ny,.11*s+ny*.25);b.add(hd);if(o.neck)b.add(seg(o.neckc||o.head,[0,.2*s,.1*s],[0,.27*s+ny,.11*s+ny*.25],.035*s));
  hd.add(S(o.head,0,0,0,.075*s,.075*s,.08*s));if(o.cheek)for(const sd of[-1,1])hd.add(S(o.cheek,sd*.05*s,-.01*s,.02*s,.03*s,.035*s,.03*s));if(o.cap)hd.add(S(o.cap,0,.03*s,-.005*s,.07*s,.05*s,.075*s));
  for(const sd of[-1,1]){const e=eye(sd*.046*s,.018*s,.045*s,.016*s,sd*.5);hd.add(e)}
  const bk=Co(o.beak||'#3a3028',.022*s*(o.bw||1),.09*s*(o.bl||1),0,-.01*s,.1*s+.045*s*(o.bl||1),{},6);bk.rotation.x=Math.PI/2+(o.bd||0);if(o.spoon){bk.add(S(o.beak,0,.06*s,0,.035*s,.012*s,.03*s))}hd.add(bk);
  if(o.crest){const c=Co(o.crest,.03*s,.12*s,0,.08*s,-.04*s,{},5);c.rotation.x=-.7;hd.add(c)}if(o.tuft)for(const sd of[-1,1]){const c=Co(o.head,.02*s,.07*s,sd*.04*s,.08*s,0,{},4);c.rotation.z=-sd*.3;hd.add(c)}
  const wings=[];for(const sd of[-1,1]){const w=G();w.position.set(sd*.1*s,.2*s,.0);const wm=S(o.wing||o.body,sd*.02*s,-.03*s,-.03*s,.03*s,.08*s,.13*s);if(o.wbar)w.add(S(o.wbar,sd*.035*s,-.03*s,-.0,.012*s,.05*s,.08*s));w.add(wm);b.add(w);wings.push([w,sd])}
  const tl=S(o.tail||o.wing||o.body,0,.17*s,-.19*s*(o.tl||1),.045*s,.02*s,.1*s*(o.tl||1));tl.rotation.x=-.3;b.add(tl);
  const legs=[];for(const sd of[-1,1]){const l=seg(leg,[sd*.04*s,ll+.08*s,0],[sd*.04*s,0,.01*s],.011*s*(o.ll>2?1.3:1));g.add(l);legs.push(l)}
  g.userData.anim=(t,st)=>{const f=st&&st.fly;wings.forEach(([w,sd])=>{w.rotation.z=f?sd*Math.sin(t*(o.flap||16))*.9:sd*.05;w.rotation.x=f?-.2:0});legs.forEach(l=>l.visible=!f);b.position.y=ll+(f?.0:Math.max(0,Math.sin(t*7))*.015*s*(st&&st.walk?1:0));
    hd.rotation.x=!f&&st&&st.peck?Math.max(0,Math.sin(t*5))*.9:Math.sin(t*1.3)*.08;hd.rotation.y=Math.sin(t*.7)*.3};return g}}
function mammal(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const F=o.fur,L=o.leg||dk(F,.8),ll=.26*s*(o.ll||1);
  b.add(S(F,0,ll+.1*s,0,.15*s*(o.bw||1),.14*s,.27*s*(o.bl||1)));if(o.belly)b.add(S(o.belly,0,ll+.06*s,.02*s,.12*s*(o.bw||1),.09*s,.22*s*(o.bl||1)));if(o.rump)b.add(S(o.rump,0,ll+.14*s,-.24*s*(o.bl||1),.1*s,.1*s,.05*s));if(o.mark)o.mark(b,s,ll,o);
  const hd=G();hd.position.set(0,ll+.25*s*(o.nh||1),.3*s*(o.bl||1));b.add(hd);if(o.nh>1.2)b.add(seg(F,[0,ll+.14*s,.22*s*(o.bl||1)],[0,ll+.24*s*(o.nh||1),.29*s*(o.bl||1)],.07*s));
  hd.add(S(F,0,0,0,.12*s*(o.hw||1),.11*s,.12*s));hd.add(S(o.snc||F,0,-.03*s,.1*s,.07*s,.06*s,.09*s*(o.sn||1)));hd.add(S('#221a16',0,-.0,.1*s+.09*s*(o.sn||1),.025*s));if(o.face)hd.add(S(o.face,0,.0,.06*s,.1*s,.07*s,.08*s));
  for(const sd of[-1,1]){hd.add(eye(sd*.06*s,.03*s,.09*s,.02*s,sd*.4));const e=o.ear==='round'?S(o.earc||F,sd*.08*s,.1*s,-.02*s,.04*s,.04*s,.02*s):Co(o.earc||F,.035*s,.11*s*(o.el||1),sd*.07*s,.12*s,-.02*s,{},6);if(o.ear!=='round')e.rotation.z=-sd*.35;hd.add(e)}
  if(o.antler)for(const sd of[-1,1]){hd.add(seg('#d8c8a8',[sd*.04*s,.1*s,0],[sd*.08*s,.25*s,.02*s],.012*s));hd.add(seg('#d8c8a8',[sd*.07*s,.2*s,.01*s],[sd*.03*s,.27*s,.06*s],.01*s))}
  const legs=[];for(const [x,z] of [[-1,1],[1,1],[-1,-1],[1,-1]]){const l=G();l.position.set(x*.08*s*(o.bw||1),ll,z*.17*s*(o.bl||1));l.add(Cy(L,.035*s,.03*s,ll,0,-ll/2,0,{},6));b.add(l);legs.push(l)}
  const tail=o.tail==='bush'?S(o.tailc||F,0,ll+.15*s,-.33*s*(o.bl||1),.07*s,.07*s,.16*s):o.tail==='long'?seg(o.tailc||F,[0,ll+.12*s,-.26*s*(o.bl||1)],[0,ll-.02*s,-.55*s*(o.bl||1)],.04*s):S(o.tailc||F,0,ll+.18*s,-.27*s*(o.bl||1),.04*s);b.add(tail);
  g.userData.anim=(t,st)=>{const w=st&&st.walk;legs.forEach((l,i)=>l.rotation.x=w?Math.sin(t*9+(i%2?0:Math.PI)+(i>1?Math.PI/2:0))*.5:0);hd.rotation.x=st&&st.peck?.5+Math.sin(t*3)*.1:Math.sin(t*.8)*.08;hd.rotation.y=Math.sin(t*.6)*.25;tail.rotation.y=Math.sin(t*3)*.2};return g}}
function insect(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const C=o.col;let wings=[];
  if(o.type==='butterfly'){b.add(Cy('#2a2420',.012*s,.012*s,.2*s,0,.15*s,0,{},5));b.children[0].rotation.x=Math.PI/2;for(const sd of[-1,1]){const w=G();w.position.set(0,.15*s,0);const a=S(C,sd*.11*s,0,.03*s,.11*s,.008*s,.09*s);const c=S(o.col2||C,sd*.08*s,0,-.07*s,.07*s,.008*s,.06*s);w.add(a,c);if(o.spot)w.add(S(o.spot,sd*.12*s,.01*s,.04*s,.03*s,.006*s,.03*s));b.add(w);wings.push([w,sd])}}
  else if(o.type==='bee'){b.add(S(C,0,.1*s,0,.06*s,.055*s,.09*s));b.add(S('#2a2018',0,.1*s,-.03*s,.061*s,.05*s,.015*s));b.add(S('#2a2018',0,.1*s,.02*s,.061*s,.05*s,.012*s));b.add(S('#2a2018',0,.11*s,.09*s,.045*s));for(const sd of[-1,1]){const w=G();w.position.set(sd*.03*s,.15*s,.01*s);w.add(S('#e8f4ff',sd*.05*s,0,0,.05*s,.005*s,.025*s,{op:.6}));b.add(w);wings.push([w,sd])}}
  else if(o.type==='hopper'){b.add(S(C,0,.07*s,0,.04*s,.045*s,.16*s));b.add(S(C,0,.09*s,.15*s,.04*s,.05*s,.05*s));for(const sd of[-1,1]){b.add(eye(sd*.03*s,.1*s,.18*s,.014*s,sd*.6));b.add(seg(dk(C),[sd*.04*s,.08*s,-.02*s],[sd*.07*s,.16*s,-.1*s],.012*s));b.add(seg(dk(C),[sd*.07*s,.16*s,-.1*s],[sd*.06*s,.01*s,-.17*s],.009*s));b.add(seg(dk(C),[sd*.02*s,.12*s,.18*s],[sd*.06*s,.2*s,.3*s],.004*s))}}
  else{/* 딱정벌레 */b.add(S(C,0,.07*s,0,.09*s,.06*s,.11*s));b.add(S(o.col2||'#1a1410',0,.06*s,.11*s,.05*s,.04*s,.04*s));if(o.dots)for(let i=0;i<7;i++)b.add(S('#1a1410',Math.cos(i*1.6)*.05*s*(i?1:0),.125*s,Math.sin(i*1.6)*.06*s,.018*s,.008*s,.018*s));if(o.ant)for(const sd of[-1,1])b.add(tubeAnt(sd,s,o.ant));for(const sd of[-1,1])for(let k=-1;k<=1;k++)b.add(seg('#1a1410',[sd*.06*s,.04*s,k*.05*s],[sd*.12*s,0,k*.07*s],.007*s));if(o.spots)for(let i=0;i<6;i++)b.add(S(o.spots,(i%2?1:-1)*.04*s,.12*s,(Math.floor(i/2)-1)*.04*s,.012*s,.006*s,.012*s))}
  g.userData.anim=(t,st)=>{wings.forEach(([w,sd])=>w.rotation.z=sd*(o.type==='bee'?Math.sin(t*60)*.5:Math.sin(t*(st&&st.fly?14:3))*(st&&st.fly?1:.3)));b.position.y=o.type==='hopper'&&st&&st.walk?Math.abs(Math.sin(t*4))*.15*s:0};return g}}
function tubeAnt(sd,s,L){return seg('#2a2018',[sd*.03*s,.08*s,.13*s],[sd*.14*s*L,.1*s,.13*s+.05*s*L],.006*s)}
function crab(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const C=o.col;if(o.shell){b.add(Co(o.shell,.09*s,.18*s,0,.12*s,-.04*s,{},8));b.children[0].rotation.x=-1.1;b.add(S(C,0,.06*s,.06*s,.05*s))}else b.add(S(C,0,.07*s,0,.13*s,.05*s,.1*s));
  for(const sd of[-1,1]){b.add(Cy(C,.008*s,.008*s,.07*s,sd*.04*s,.12*s,.08*s,{},4));b.add(S('#1a1410',sd*.04*s,.16*s,.08*s,.015*s));const cl=S(o.claw||C,sd*.15*s,.07*s,.1*s,.045*s,.03*s,.035*s);b.add(cl);for(let k=0;k<3;k++)b.add(seg(dk(C),[sd*.1*s,.06*s,(k-1)*.04*s],[sd*.2*s,0,(k-1)*.06*s],.01*s))}
  g.userData.anim=(t,st)=>{b.rotation.z=st&&st.walk?Math.sin(t*12)*.08:0;b.children.forEach((c,i)=>{if(i>3&&c.scale.x>.04*s&&c.scale.x<.05*s)c.position.y=.07*s+Math.max(0,Math.sin(t*2+i))*.03*s})};return g}}
function fish(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);b.add(S(o.col,0,.12*s,0,.06*s,.08*s*(o.deep||1),.2*s));if(o.belly)b.add(S(o.belly,0,.09*s,.01*s,.05*s,.05*s,.16*s));if(o.stripe)for(let i=-1;i<=1;i++)b.add(S(o.stripe,0,.13*s,i*.07*s,.062*s,.075*s,.015*s));if(o.line)b.add(S(o.line,0,.12*s,0,.062*s,.012*s,.18*s));
  const tl=Co(o.fin||o.col,.07*s,.1*s,0,.12*s,-.24*s,{},4);tl.rotation.x=-Math.PI/2;tl.scale.x=.3;b.add(tl);b.add(Co(o.fin||o.col,.04*s,.08*s,0,.21*s,0,{},4));for(const sd of[-1,1])b.add(eye(sd*.045*s,.15*s,.13*s,.018*s,sd*.8));
  if(o.mud){for(const sd of[-1,1]){b.children.slice(-2).forEach(e=>{e.position.y=.21*s;e.position.x*=.5});const f=S(o.col,sd*.06*s,.05*s,.06*s,.05*s,.01*s,.04*s);b.add(f)}b.rotation.x=0}
  g.userData.anim=(t,st)=>{tl.rotation.y=Math.sin(t*(st&&st.walk?10:4))*.4;b.rotation.y=Math.sin(t*(st&&st.walk?10:4))*.08};return g}}
function lizard(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);b.add(S(o.col,0,.06*s,0,.07*s,.045*s,.2*s));if(o.band)for(let i=-1;i<=1;i++)b.add(S(o.band,0,.075*s,i*.08*s,.072*s,.035*s,.025*s));b.add(S(o.col,0,.07*s,.22*s,.055*s,.04*s,.08*s));b.add(seg(o.col,[0,.06*s,-.18*s],[0,.03*s,-.48*s],.03*s));
  for(const sd of[-1,1]){b.add(eye(sd*.04*s,.09*s,.26*s,.012*s,sd*.8));for(const z of[.12,-.1])b.add(seg(dk(o.col),[sd*.06*s,.05*s,z*s],[sd*.13*s,0,(z+.03)*s],.015*s))}
  let fr=null;if(o.frill){fr=new T.Mesh(new T.CylinderGeometry(.13*s,.13*s,.01*s,14,1,false,-1.9,3.8),mat(o.frill));fr.rotation.x=Math.PI/2;fr.position.set(0,.08*s,.17*s);b.add(fr)}if(o.tongue)b.add(S(o.tongue,0,.06*s,.31*s,.025*s,.006*s,.03*s));
  g.userData.anim=(t,st)=>{b.rotation.y=st&&st.walk?Math.sin(t*10)*.15:0;if(fr)fr.scale.setScalar(st&&st.peck?1:.25)};return g}}
/* 식물 */
function flower(o){return()=>{const s=o.sz||1,g=G();const n=o.n||3;for(let k=0;k<n;k++){const a=k*2.4,r=k?(.12+.05*k)*s:0,h=(o.h||.35)*s*(1-k*.08);const x=Math.cos(a)*r,z=Math.sin(a)*r;g.add(Cy(o.stem||'#5a9a3a',.012*s,.014*s,h,x,h/2,z,{},5));
  const hd=G();hd.position.set(x,h,z);hd.rotation.x=o.face?-.5:0;const pn=o.pn||5;for(let i=0;i<pn;i++){const pa=i/pn*Math.PI*2;const p=S(o.petal,Math.cos(pa)*.05*s*(o.pr||1),0,Math.sin(pa)*.05*s*(o.pr||1),.04*s*(o.pw||1),.012*s,.025*s*(o.pw||1));p.rotation.y=-pa;hd.add(p)}hd.add(S(o.center||'#f2d040',0,.01*s,0,.025*s*(o.cr||1),.018*s,.025*s*(o.cr||1)));g.add(hd)}
  for(let i=0;i<(o.leaves??3);i++){const l=S(o.leaf||'#5aa040',Math.cos(i*2.1)*.08*s,.03*s,Math.sin(i*2.1)*.08*s,.07*s,.012*s,.03*s);l.rotation.y=-i*2.1;g.add(l)}return g}}
function bush(o){return()=>{const s=o.sz||1,g=G();[[0,.25,0,.3],[.22,.2,.1,.22],[-.2,.2,-.05,.22]].forEach(([x,y,z,r])=>g.add(S(o.col,x*s,y*s,z*s,r*s,r*s*.85,r*s)));if(o.dot)for(let i=0;i<(o.dn||8);i++){const a=i*2.4;g.add(S(o.dot,Math.cos(a)*.27*s,(.25+Math.sin(i*1.7)*.12)*s,Math.sin(a)*.27*s,.04*s*(o.ds||1)))}return g}}
function mush(o){return()=>{const s=o.sz||1,g=G();for(let k=0;k<(o.n||3);k++){const x=(k?Math.cos(k*2)*.12:0)*s,z=(k?Math.sin(k*2)*.12:0)*s,sc=k?.7:1;g.add(Cy(o.stem||'#f4efe0',.025*s*sc,.03*s*sc,.14*s*sc,x,.07*s*sc,z,{},6));g.add(S(o.cap,x,.15*s*sc,z,.09*s*sc,.05*s*sc,.09*s*sc));if(o.dots)for(let i=0;i<5;i++)g.add(S(o.dots,x+Math.cos(i*1.3)*.05*s*sc,.19*s*sc,z+Math.sin(i*1.3)*.05*s*sc,.012*s*sc))}return g}}
function fern(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<(o.n||6);i++){const a=i/(o.n||6)*Math.PI*2;const f=G();f.rotation.y=a;for(let k=0;k<6;k++){const l=S(o.col,0,.05*s+k*.06*s,.06*s+k*.05*s,.05*s*(1-k*.1),.01*s,.02*s);f.add(l)}f.rotation.x=-.2;g.add(f)}if(o.curl)g.add(S(o.col,0,.12*s,0,.04*s));return g}}
function tuft(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<(o.n||8);i++){const a=i*2.4,r=.06*s*Math.sqrt(i);const h=(o.h||.5)*s*(.7+.3*Math.sin(i*3));const c=Co(o.col,.02*s,h,Math.cos(a)*r,h/2,Math.sin(a)*r,{},4);c.rotation.z=Math.cos(a)*.15;c.rotation.x=Math.sin(a)*.15;g.add(c);if(o.head&&i%2===0)g.add(S(o.head,Math.cos(a)*r*1.3,h,Math.sin(a)*r*1.3,.03*s*(o.hs||1),.07*s*(o.hs||1),.03*s*(o.hs||1)))}return g}}
function sapling(o){return()=>{const s=o.sz||1,g=G();g.add(Cy(o.trunk||'#7a5232',.04*s,.06*s,.9*s,0,.45*s,0,{},6));if(o.fan){for(let i=0;i<9;i++){const a=i*2.4;const l=new T.Mesh(new T.CylinderGeometry(.09*s,.09*s,.01*s,10,1,false,0,1.6),mat(o.leaf));l.position.set(Math.cos(a)*.18*s,(.85+Math.sin(i)*.15)*s,Math.sin(a)*.18*s);l.rotation.set(.4,a,0);g.add(l)}}else if(o.star){for(let i=0;i<10;i++){const a=i*2.4;const l=G();l.position.set(Math.cos(a)*.2*s,(.8+Math.sin(i)*.15)*s,Math.sin(a)*.2*s);for(let k=0;k<5;k++){const p=S(o.leaf,Math.cos(k*1.256)*.05*s,0,Math.sin(k*1.256)*.05*s,.04*s,.008*s,.015*s);p.rotation.y=-k*1.256;l.add(p)}l.rotation.x=.3;g.add(l)}}else[[0,1,0,.3],[.2,.85,.1,.22],[-.2,.85,-.05,.22]].forEach(([x,y,z,r])=>g.add(S(o.leaf,x*s,y*s,z*s,r*s)));if(o.fruit)for(let i=0;i<5;i++)g.add(S(o.fruit,Math.cos(i*1.3)*.22*s,(.8+Math.sin(i)*.1)*s,Math.sin(i*1.3)*.22*s,.04*s));return g}}
function succ(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<(o.n||7);i++){const a=i*2.4,r=.05*s*Math.sqrt(i);let y=0;for(let k=0;k<4;k++){const sg=Cy(k%2?o.col:o.col2||o.col,.022*s,.026*s,.08*s,Math.cos(a)*r,y+.04*s,Math.sin(a)*r,{},6);g.add(sg);y+=.075*s}}return g}}
function lotus(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<3;i++){const p=new T.Mesh(new T.CylinderGeometry(.22*s,.22*s,.015*s,16,1,false,.2,5.9),mat('#5aa84a'));p.position.set(Math.cos(i*2.1)*.3*s,.02,Math.sin(i*2.1)*.3*s);g.add(p)}g.add(Cy('#5a9a3a',.015*s,.015*s,.45*s,0,.22*s,0,{},5));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const p=S(o.petal||'#ffb8d0',Math.cos(a)*.06*s,.48*s,Math.sin(a)*.06*s,.04*s,.07*s,.025*s);p.rotation.y=-a;p.rotation.z=.4*Math.cos(a);p.rotation.x=.4*Math.sin(a);g.add(p)}g.add(S('#f2e060',0,.47*s,0,.035*s,.02*s,.035*s));return g}}
function cone(o){return()=>{const s=o.sz||1,g=G();g.add(Cy(o.stem||'#5a7a3a',.03*s,.04*s,(o.h||.5)*s,0,(o.h||.5)*s/2,0,{},6));const c=S(o.col,0,(o.h||.5)*s+.08*s,0,.07*s,.14*s,.07*s);g.add(c);if(o.ring)for(let i=0;i<6;i++){const a=i*1.05;const p=S(o.ring,Math.cos(a)*.08*s,(o.h||.5)*s+.02*s,Math.sin(a)*.08*s,.05*s,.015*s,.03*s);p.rotation.y=-a;g.add(p)}if(o.leaf)for(let i=0;i<5;i++){const l=Co(o.leaf,.025*s,.35*s,Math.cos(i*1.25)*.1*s,.15*s,Math.sin(i*1.25)*.1*s,{},4);l.rotation.z=Math.cos(i*1.25)*.6;l.rotation.x=Math.sin(i*1.25)*.6;g.add(l)}return g}}
function moss(o){return()=>{const s=o.sz||1,g=G();const rk=new T.Mesh(P.geo('rock',()=>new T.DodecahedronGeometry(1,0)),mat('#a8a49a'));rk.scale.set(.35*s,.2*s,.3*s);rk.position.y=.1*s;g.add(rk);for(let i=0;i<7;i++)g.add(S(o.col,Math.cos(i)*.15*s,.2*s+Math.sin(i*2)*.03*s,Math.sin(i)*.12*s,.12*s,.05*s,.1*s));return g}}
function bamboo(o){return()=>{const s=o.sz||1,g=G();g.add(Co('#a8945a',.09*s,.4*s,0,.2*s,0,{},6));for(let k=0;k<3;k++){const l=Co('#8a7a48',.08*s,.18*s,0,.12*s+k*.08*s,0,{},6);l.rotation.y=k;g.add(l)}return g}}
function grasstree(o){return()=>{const s=o.sz||1,g=G();g.add(Cy('#3a2a1e',.1*s,.12*s,.7*s,0,.35*s,0,{},7));for(let i=0;i<24;i++){const a=i*2.4,t=i/24;const n=Co('#7aa040',.012*s,.6*s,Math.cos(a)*.05*s,.85*s,Math.sin(a)*.05*s,{},3);n.rotation.z=Math.cos(a)*(.4+t);n.rotation.x=Math.sin(a)*(.4+t);g.add(n)}g.add(Cy('#8a6a3a',.02*s,.025*s,.9*s,0,1.15*s,0,{},5));return g}}
function shrubBloom(o){return()=>{const s=o.sz||1,g=G();g.add(Cy('#6a5032',.03*s,.04*s,.4*s,0,.2*s,0,{},5));[[0,.5,0,.26],[.2,.42,.1,.2],[-.18,.44,-.08,.2]].forEach(([x,y,z,r])=>g.add(S(o.leaf||'#5a9a44',x*s,y*s,z*s,r*s,r*s*.8,r*s)));for(let i=0;i<(o.n||12);i++){const a=i*2.4;g.add(S(o.col,Math.cos(a)*.25*s,(.45+Math.sin(i*1.7)*.15)*s,Math.sin(a)*.25*s,.045*s*(o.fs||1)))}return g}}

/* ---------- 정보 ---------- */
const KRA=[
 // 산
 {id:'roe',n:'노루',r:'mtn',beh:'walk',m:mammal({fur:'#a8784a',belly:'#e8d6b8',rump:'#ffffff',sz:2.2,ll:1.5,nh:1.5,bl:.9,el:1.2,tail:'short',antler:1}),time:'day',cnt:3,shy:1,f:['놀라면 엉덩이의 하얀 털을 부풀려서 하트 모양처럼 보여요. 친구들에게 “위험해!” 하고 알리는 신호예요.','수컷만 뿔이 있어요. 뿔은 해마다 빠졌다가 새로 자라요.','개처럼 “컹! 컹!” 짖는 소리를 내요.']},
 {id:'marten',n:'담비',r:'mtn',beh:'walk',m:mammal({fur:'#4a3424',belly:'#f2c040',face:'#3a2a1e',sz:1.4,ll:.9,bl:1.5,tail:'long',ear:'round'}),time:'day',cnt:2,shy:1,f:['호랑이가 사라진 뒤 우리 숲에서 가장 센 사냥꾼 중 하나예요.','두세 마리가 무리를 지어 함께 사냥해요.','꿀을 아주 좋아해서 벌집을 뒤지기도 해요. 멸종위기 야생생물이에요.']},
 {id:'wpecker',n:'오색딱따구리',r:'mtn',beh:'perch',m:bird({body:'#2a2420',belly:'#f4f0e6',head:'#2a2420',cheek:'#ffffff',cap:'#d83a2a',wing:'#2a2420',wbar:'#ffffff',tail:'#2a2420',beak:'#4a4038',bl:1.2,sz:1.6}),time:'day',cnt:3,shy:1,f:['1초에 10번 넘게 나무를 쪼아 벌레를 꺼내 먹어요.','머리뼈가 충격을 잘 흡수해서 그렇게 쪼아도 머리가 아프지 않아요.','수컷은 뒷머리가 빨갛고, 엉덩이 아래쪽 깃털도 빨개요.']},
 {id:'jay',n:'어치',r:'mtn',beh:'hop',m:bird({body:'#c8a08a',belly:'#e8d0c0',head:'#c89a80',cap:'#e8e0d8',wing:'#3a3a48',wbar:'#3a8ad8',tail:'#2a2a30',sz:1.5}),time:'day',cnt:3,shy:1,f:['다른 새 소리를 아주 잘 흉내 내요.','가을에 도토리를 땅에 묻어 두고 잊어버려서, 그 자리에 참나무가 자라요. 숲을 심는 새예요!','날개에 파란 줄무늬가 반짝여요.']},
 {id:'tit',n:'박새',r:'mtn',beh:'hop',m:bird({body:'#7a8a6a',belly:'#f0ecd8',head:'#1e1a18',cheek:'#ffffff',wing:'#5a6a6a',wbar:'#e8e8e0',tail:'#3a3a3a',sz:1.1}),time:'day',cnt:4,shy:1,f:['가슴에 검은 넥타이 무늬가 있어요. 수컷은 넥타이가 더 굵어요.','“쯔삐 쯔삐” 하고 울어요.','새끼를 키울 때는 하루에 애벌레를 수백 마리나 잡아 와요.']},
 {id:'pheasant',n:'꿩',r:'mtn',beh:'walk',m:bird({body:'#c8783a',belly:'#a85a30',head:'#2a5a4a',cheek:'#d83a2a',wing:'#a88a5a',tail:'#a8885a',tl:2.6,sz:2.2,ll:1.3,leg:'#8a7a6a',beak:'#c8b888'}),time:'day',cnt:3,shy:1,f:['수컷은 ‘장끼’, 암컷은 ‘까투리’라고 불러요.','날기보다 달리기를 더 잘해요. 놀라면 “꿩!” 소리를 내며 푸드덕 날아올라요.','수컷 얼굴의 빨간 부분은 깃털이 아니라 맨살이에요.']},
 {id:'scops',n:'소쩍새',r:'mtn',beh:'perch',m:bird({body:'#8a7a6a',belly:'#a89a88',head:'#8a7a6a',wing:'#6a5a4a',tail:'#6a5a4a',beak:'#4a4038',bl:.5,tuft:1,sz:1.5}),time:'night',cnt:2,shy:0,f:['밤에 “소쩍 소쩍” 하고 울어서 이름이 소쩍새예요.','머리에 귀처럼 보이는 깃털(귀깃)이 쫑긋 솟아 있어요.','천연기념물로 보호받는 작은 올빼미 친구예요.']},
 {id:'longhorn',n:'장수하늘소',r:'mtn',beh:'perch',m:insect({col:'#5a3a24',col2:'#3a2418',ant:2.2,spots:'#d8c070',sz:2.4}),time:'day',cnt:2,season:[1],shy:0,f:['우리나라에서 가장 큰 딱정벌레 중 하나로, 천연기념물이에요.','더듬이가 몸길이만큼이나 길어요.','애벌레는 오래된 나무 속에서 여러 해를 살다가 어른벌레가 돼요.']},
 {id:'hare',n:'청설모',r:'mtn',beh:'walk',m:mammal({fur:'#4a4440',belly:'#e8e4dc',sz:.9,ll:.7,bl:.9,tail:'bush',el:1.4,earc:'#3a3430'}),time:'day',cnt:3,shy:1,f:['다람쥐보다 몸이 크고 털이 잿빛이에요. 귀 끝에 털이 뾰족하게 나요.','잣이나 도토리를 여기저기 묻어 둬요.','겨울잠을 자지 않아서 눈 오는 날에도 볼 수 있어요.']},
 // 계곡
 {id:'kingfisher',n:'물총새',r:'val',beh:'perch',water:1,m:bird({body:'#2a9ac8',belly:'#e8803a',head:'#2a8ab8',cheek:'#f0a060',wing:'#2a8ab8',tail:'#3aa8d8',beak:'#2a2420',bl:1.8,sz:1.3,leg:'#e8603a'}),time:'day',cnt:2,shy:1,f:['물속으로 총알처럼 뛰어들어 물고기를 잡아요.','흙 벼랑에 긴 굴을 파서 둥지를 만들어요.','등이 파랗게 반짝여서 ‘물가의 보석’이라고 불려요.']},
 {id:'mandarin',n:'원앙',r:'val',beh:'swim',m:bird({body:'#8a5a3a',belly:'#f4f0e6',head:'#2a6a4a',cheek:'#f4c88a',cap:'#d8603a',wing:'#e8903a',tail:'#4a3a2a',beak:'#d83a2a',sz:1.7,crest:'#d8603a'}),time:'day',cnt:3,shy:1,f:['수컷은 화려하고, 암컷은 수수한 갈색이에요.','나무 구멍에 둥지를 틀어서, 새끼들이 태어나면 높은 곳에서 폴짝 뛰어내려요.','천연기념물로 보호받는 새예요.']},
 {id:'otterW',n:'수달',r:'val',beh:'swim',m:mammal({fur:'#5a4030',belly:'#a8907a',snc:'#c8b8a0',sz:1.6,ll:.6,bl:1.6,tail:'long',ear:'round'}),time:'any',cnt:2,shy:1,f:['털이 아주 촘촘해서 물에 들어가도 피부까지 젖지 않아요.','물고기를 잡아 물 위에 누워서 먹기도 해요.','천연기념물이자 멸종위기 야생생물 1급이에요.']},
 {id:'toad',n:'두꺼비',r:'val',beh:'walk',m:()=>{const g=B.frogBrown?B.frogBrown():B.frog();g.scale.setScalar(1.7);return g},time:'night',cnt:3,season:[0,1,2],shy:0,f:['귀 뒤쪽에 독샘이 있어서, 위험하면 하얀 독물을 내요.','봄이 되면 자기가 태어난 연못으로 돌아와 알을 낳아요.','알은 긴 끈처럼 이어져 있어요.']},
 {id:'ladybug',n:'칠성무당벌레',r:'val',beh:'perch',low:1,m:insect({col:'#e8402a',dots:1,sz:1.6}),time:'day',cnt:3,season:[0,1,2],shy:0,f:['진딧물을 하루에 수십 마리나 먹는 고마운 곤충이에요.','위험하면 다리 마디에서 쓴 노란 즙을 내요.','등에 검은 점이 일곱 개라서 ‘칠성’무당벌레예요.']},
 {id:'raccoondog',n:'너구리',r:'val',beh:'walk',m:mammal({fur:'#8a7a68',belly:'#c8b8a0',face:'#3a3028',snc:'#e8e0d0',sz:1.4,ll:.8,bl:1.1,tail:'bush',tailc:'#5a4a3a',ear:'round'}),time:'night',cnt:2,shy:1,f:['개과 동물 중에 유일하게 겨울잠 비슷한 잠을 자요.','한곳에 똥을 모아 누는 ‘공중화장실’을 만들어요.','눈 주위의 검은 털이 꼭 가면을 쓴 것 같아요.']},
 // 논·들판
 {id:'egret',n:'중대백로',r:'paddy',beh:'wade',m:bird({body:'#f8f8f4',head:'#f8f8f4',wing:'#f0f0ea',tail:'#f0f0ea',beak:'#f2c040',bl:2.4,neck:2.4,ll:4,sz:2.4,leg:'#2a2420'}),time:'day',cnt:3,season:[0,1,2],shy:1,f:['논에서 미꾸라지와 개구리를 잡아먹어요.','봄에 우리나라에 와서 새끼를 키우고 가을에 떠나는 여름 철새예요.','긴 목을 S자로 접었다가 순식간에 쭉 뻗어 먹이를 낚아채요.']},
 {id:'sparrow',n:'참새',r:'paddy',beh:'hop',flock:1,m:bird({body:'#a87a5a',belly:'#e8dcc8',head:'#8a5a3a',cheek:'#ffffff',wing:'#8a6a4a',wbar:'#e8e0d0',tail:'#6a4a3a',sz:1}),time:'day',cnt:7,shy:1,f:['무리를 지어 다니며 함께 먹이를 찾아요.','흙구덩이에서 몸을 비비며 ‘모래 목욕’을 해서 깃털을 깨끗하게 해요.','사람 가까이에 사는 가장 친숙한 새예요.']},
 {id:'hopper',n:'메뚜기',r:'paddy',beh:'hop',insect:1,m:insect({type:'hopper',col:'#7ab84a',sz:2}),time:'day',cnt:5,season:[1,2],shy:1,f:['뒷다리로 자기 몸길이의 스무 배나 멀리 뛰어요.','소리를 듣는 귀가 배 옆에 있어요.','벼잎을 갉아 먹어서 옛날 농부들에게는 걱정거리였어요.']},
 {id:'swallowtail',n:'호랑나비',r:'paddy',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#f2d050',col2:'#2a2420',spot:'#3a6ad8',sz:2}),time:'day',cnt:3,season:[0,1,2],shy:0,f:['애벌레는 위험하면 머리에서 주황색 뿔을 내밀며 냄새를 풍겨요.','봄에 나오는 나비보다 여름에 나오는 나비가 더 커요.','날개의 무늬가 호랑이 같아서 호랑나비예요.']},
 {id:'bee',n:'꿀벌',r:'paddy',beh:'fly',insect:1,m:insect({type:'bee',col:'#e8b030',sz:2.2}),time:'day',cnt:4,season:[0,1,2],shy:0,f:['꽃이 있는 곳을 ‘8자 춤’으로 친구들에게 알려 줘요.','꽃가루를 옮겨 주어서 열매가 열리게 도와요.','한 마리가 평생 모으는 꿀은 작은 숟가락 하나도 안 돼요.']},
 {id:'mudsnail',n:'논우렁이',r:'paddy',beh:'mud',low:1,m:()=>{const g=B.snail();g.scale.setScalar(2.2);return g},time:'any',cnt:4,season:[0,1,2],shy:0,f:['알을 낳지 않고 새끼를 낳아요.','논바닥의 이끼와 찌꺼기를 먹어서 물을 깨끗하게 해요.','옛이야기 ‘우렁각시’의 주인공이에요.']},
 {id:'swallow',n:'제비',r:'paddy',beh:'fly',m:bird({body:'#1e2a4a',belly:'#f4f0e6',head:'#1e2a4a',cheek:'#c84a3a',wing:'#1e2a4a',tail:'#1e2a4a',tl:1.8,sz:1.2,flap:12}),time:'day',cnt:3,season:[0,1],shy:0,f:['진흙과 지푸라기를 섞어 처마 밑에 둥지를 지어요.','날아다니면서 하늘에서 벌레를 잡아먹어요.','봄에 왔다가 가을에 따뜻한 남쪽 나라로 떠나요.']},
 // 갯벌
 {id:'mudskipper',n:'짱뚱어',r:'flat',beh:'mud',m:fish({col:'#7a8a7a',belly:'#a8b0a0',fin:'#5a8ab0',mud:1,sz:1.8}),time:'day',cnt:5,season:[1,2],shy:1,f:['물고기인데 물 밖에서 피부로 숨을 쉬어요.','가슴지느러미로 갯벌 위를 기어 다니고 폴짝폴짝 뛰어요.','추운 겨울에는 갯벌 굴속에서 겨울잠을 자요.']},
 {id:'crabF',n:'칠게',r:'flat',beh:'mud',m:crab({col:'#8a7a5a',claw:'#c8a888',sz:1.6}),time:'any',cnt:6,season:[0,1,2],shy:1,f:['갯벌 진흙을 먹고 그 속의 작은 먹이만 걸러 먹어요.','그래서 칠게가 많으면 갯벌이 깨끗해져요.','놀라면 재빨리 구멍 속으로 쏙 숨어요.']},
 {id:'hermit',n:'소라게',r:'flat',beh:'mud',m:crab({col:'#e88a5a',shell:'#e8d0b0',sz:1.6}),time:'any',cnt:4,shy:0,f:['배가 말랑해서 빈 소라 껍데기를 집으로 써요.','몸이 자라면 더 큰 껍데기로 이사해요.','바닷가 청소부라서 죽은 생물을 먹어 치워요.']},
 {id:'spoonbill',n:'저어새',r:'flat',beh:'wade',m:bird({body:'#f8f8f4',head:'#f8f8f4',wing:'#f0f0ea',tail:'#f0f0ea',beak:'#2a2420',bl:2.4,spoon:1,neck:1.4,ll:3,sz:2.2,leg:'#2a2420',cheek:'#1e1a18'}),time:'day',cnt:2,season:[0,1,2],shy:1,f:['숟가락처럼 생긴 부리를 물속에서 좌우로 저으며 먹이를 찾아요.','전 세계에 수천 마리밖에 없는 멸종위기 새예요.','우리나라 서해안 갯벌 섬에서 새끼를 많이 키워요. 천연기념물이에요.']},
 {id:'gull',n:'괭이갈매기',r:'flat',beh:'fly',m:bird({body:'#f4f4f0',belly:'#ffffff',head:'#f4f4f0',wing:'#7a8090',tail:'#2a2a2a',beak:'#f2c040',bl:1.3,sz:1.8,flap:8}),time:'day',cnt:4,shy:0,f:['고양이처럼 “냐아오” 하고 울어서 괭이갈매기예요.','눈 위에 소금샘이 있어서 바닷물을 마셔도 소금을 빼낼 수 있어요.','부리 끝에 빨갛고 검은 무늬가 있어요.']},
 {id:'godwit',n:'큰뒷부리도요',r:'flat',beh:'wade',m:bird({body:'#b88a5a',belly:'#d8a878',head:'#b88a5a',wing:'#8a6a4a',tail:'#6a5a4a',beak:'#d8904a',bl:3,bd:-.15,ll:2.4,sz:1.7,leg:'#3a3a3a'}),time:'day',cnt:4,season:[0,2],shy:1,f:['한 번도 쉬지 않고 1만 킬로미터 넘게 날아가는 기록을 가진 새예요.','긴 여행 중에 우리나라 갯벌에 들러 배를 채워요. 갯벌은 새들의 휴게소예요.','길고 살짝 위로 휜 부리로 갯벌 속 갯지렁이를 잡아요.']}
];
const KRP=[
 // 집 근처
 {id:'dandelion',n:'민들레',r:'home',m:flower({petal:'#ffd83a',center:'#f2b020',pn:12,pr:.8,pw:.6,h:.22,n:2,face:1}),f:['꽃이 지면 하얀 솜털 씨앗이 낙하산처럼 바람을 타고 멀리 날아가요.','밟혀도 다시 일어나는 튼튼한 풀이에요.','잎을 나물로 먹기도 해요.']},
 {id:'clover',n:'토끼풀',r:'home',m:flower({petal:'#ffffff',center:'#f0f0e0',pn:14,pr:.6,pw:.4,h:.15,n:3,leaf:'#4a9a3a',leaves:6}),f:['잎이 보통 세 장인데, 아주 드물게 네 장짜리가 있어요. 그게 바로 네잎클로버!','뿌리에 사는 작은 세균이 땅을 기름지게 만들어요.','꿀벌이 아주 좋아하는 꽃이에요.']},
 {id:'foxtail',n:'강아지풀',r:'home',m:tuft({col:'#7ab04a',head:'#a8c070',h:.45,n:8,hs:1.3}),f:['이삭이 강아지 꼬리처럼 복슬복슬해서 강아지풀이에요.','손바닥에 올려놓고 오므렸다 폈다 하면 꼬물꼬물 기어가요.','먼 옛날 곡식 ‘조’의 조상이에요.']},
 {id:'violet',n:'제비꽃',r:'home',m:flower({petal:'#8a5ad8',center:'#ffffff',pn:5,h:.12,n:4,face:1}),f:['봄에 제비가 돌아올 때 핀다고 제비꽃이에요.','씨앗에 개미가 좋아하는 젤리 같은 게 붙어 있어서, 개미가 씨앗을 옮겨 줘요.','꽃 모양이 씨름하는 모습 같다고 ‘씨름꽃’이라고도 불러요.']},
 // 산
 {id:'azalea',n:'진달래',r:'mtn',m:shrubBloom({col:'#f080b8',leaf:'#7a9a5a',n:16}),f:['꽃이 먼저 피고 잎은 나중에 나와요.','꽃잎으로 ‘화전’이라는 떡을 부쳐 먹었어요.','비슷하게 생긴 철쭉은 독이 있어서 먹으면 안 돼요!']},
 {id:'mapleS',n:'단풍나무',r:'mtn',m:sapling({leaf:'#d8503a',star:1}),f:['가을이 되면 잎 속의 초록 색소가 사라지고 붉은 색소가 생겨 빨갛게 물들어요.','씨앗에 날개가 달려서 헬리콥터처럼 빙글빙글 돌며 떨어져요.','잎이 손바닥처럼 다섯 갈래로 갈라져요.']},
 {id:'ginkgoS',n:'은행나무',r:'mtn',m:sapling({leaf:'#e8c83a',fan:1}),f:['공룡이 살던 시대부터 살아온 ‘살아 있는 화석’이에요.','암나무와 수나무가 따로 있어서, 암나무에만 은행이 열려요.','잎이 부채 모양이에요.']},
 {id:'bracken',n:'고사리',r:'mtn',m:fern({col:'#5a9a3a',curl:1}),f:['꽃이 피지 않고 잎 뒷면의 ‘포자’로 번식해요.','어린 순이 아기 주먹처럼 돌돌 말려 있어요.','공룡 시대에도 있었던 아주 오래된 식물이에요.']},
 {id:'amanita',n:'광대버섯',r:'mtn',m:mush({cap:'#e8402a',dots:'#ffffff'}),f:['빨간 갓에 하얀 점이 있는 예쁜 버섯이지만, 독이 있어요! 절대 먹으면 안 돼요.','버섯은 식물이 아니라 ‘균류’예요.','죽은 나무나 낙엽을 분해해서 숲을 깨끗하게 해요.']},
 {id:'rasp',n:'산딸기',r:'mtn',m:bush({col:'#5a9a44',dot:'#e8303a',dn:10}),f:['작은 알갱이가 송골송골 모인 열매예요.','줄기에 가시가 있어서 조심해야 해요.','새와 동물이 열매를 먹고 씨앗을 멀리 퍼뜨려 줘요.']},
 {id:'bellflower',n:'도라지',r:'mtn',m:flower({petal:'#9a7ae8',center:'#e8e0ff',pn:5,pr:1.2,pw:1.3,h:.5,n:3}),f:['꽃봉오리가 풍선처럼 부풀어서 누르면 ‘퐁’ 하고 터져요.','뿌리를 나물이나 약으로 먹어요.','‘도라지 타령’이라는 민요에도 나와요.']},
 // 계곡
 {id:'shoot',n:'죽순',r:'val',m:bamboo({}),f:['대나무는 나무 같지만 사실은 ‘풀’이에요.','죽순은 하루에 1미터 가까이 자라기도 해요!','대나무는 몇십 년에 한 번 꽃을 피워요.']},
 {id:'mossR',n:'이끼',r:'val',m:moss({col:'#6aa84a'}),f:['뿌리가 없고 몸 전체로 물을 빨아들여요.','자기 몸무게보다 훨씬 많은 물을 머금을 수 있어요.','이끼는 공기가 깨끗한 곳에서 잘 자라요.']},
 {id:'willow',n:'버드나무',r:'val',m:sapling({leaf:'#9ac860'}),f:['물을 좋아해서 냇가에 많이 자라요.','봄에 솜털 같은 씨앗(버들솜)이 눈처럼 날려요.','껍질에서 진통제 ‘아스피린’의 원료를 처음 찾았어요.']},
 {id:'iris',n:'창포',r:'val',m:tuft({col:'#5a9a4a',h:.7,n:9,head:'#c8b060',hs:.8}),f:['단옷날 창포 삶은 물에 머리를 감는 풍습이 있었어요.','잎에서 좋은 향기가 나요.','물가 진흙에서 잘 자라요.']},
 {id:'touch',n:'물봉선',r:'val',m:flower({petal:'#e850a0',center:'#f8d0e0',pn:4,pr:1.3,pw:.8,h:.4,n:3}),f:['씨앗 주머니를 건드리면 톡 터지면서 씨앗이 튀어 나가요.','물가에서 자라는 봉선화 친구예요.','꽃 뒤쪽이 꼬리처럼 말려 있어요.']},
 {id:'reedR',n:'갈대',r:'val',m:tuft({col:'#a8a060',h:1.1,n:9,head:'#c8b088',hs:1.6}),f:['물가에 무리 지어 자라며 물을 깨끗하게 걸러 줘요.','가을에 이삭이 은빛 갈색으로 바뀌어요.','줄기 속이 비어서 피리를 만들기도 했어요.']},
 // 논·들판
 {id:'rice',n:'벼',r:'paddy',m:tuft({col:'#6cbf4a',h:.6,n:10,head:'#e8c860',hs:1.1}),f:['벼의 열매가 바로 쌀이에요.','벼도 아주 작은 꽃을 피워요.','이삭이 익으면 고개를 숙여요. “벼는 익을수록 고개를 숙인다”는 말이 있죠.']},
 {id:'lotusP',n:'연꽃',r:'paddy',water:1,m:lotus({}),f:['진흙 속에서 자라지만 꽃은 깨끗하게 피어요.','잎 표면이 물을 튕겨 내서 물방울이 구슬처럼 굴러다녀요.','씨앗은 천 년이 지나도 싹이 틀 수 있대요.']},
 {id:'sunflower',n:'해바라기',r:'paddy',m:flower({petal:'#ffd02a',center:'#6a4a2a',pn:16,pr:2,pw:1.4,cr:2.2,h:1.1,n:1,sz:1.4,face:1}),f:['큰 꽃 하나처럼 보이지만, 사실 작은 꽃 수천 개가 모인 거예요.','어린 해바라기는 해를 따라 고개를 돌려요.','씨앗이 빙글빙글 나선 모양으로 빽빽하게 박혀 있어요.']},
 {id:'cosmos',n:'코스모스',r:'paddy',m:flower({petal:'#f090c8',center:'#f2c040',pn:8,pr:1.3,pw:.7,h:.7,n:4}),f:['가을 길가를 분홍, 하양, 자주로 물들여요.','원래 멕시코에서 온 꽃이에요.','이름은 ‘질서, 조화’라는 뜻이에요.']},
 {id:'forsythia',n:'개나리',r:'paddy',m:shrubBloom({col:'#ffd83a',leaf:'#8ab05a',n:18,fs:.9}),f:['봄에 잎보다 꽃이 먼저 피어요.','우리나라 특산 식물이에요.','가지를 꺾어 땅에 꽂아도 쉽게 뿌리를 내려요.']},
 {id:'mugwort',n:'쑥',r:'paddy',m:tuft({col:'#8aa878',h:.3,n:10}),f:['단군 신화에서 곰이 쑥과 마늘을 먹고 사람이 되었어요.','쑥떡, 쑥국을 만들어 먹어요.','잎 뒷면이 하얀 솜털로 덮여 있어요.']},
 // 갯벌
 {id:'glasswort',n:'함초',r:'flat',m:succ({col:'#6aa84a',col2:'#8ab858'}),f:['짠 바닷물을 먹고 자라서 맛이 짭짤해요.','마디마디가 퉁퉁해서 ‘퉁퉁마디’라고도 불러요.','가을이 되면 빨갛게 물들어요.']},
 {id:'seepweed',n:'칠면초',r:'flat',m:succ({col:'#c8402a',col2:'#d8603a',n:9}),f:['일곱 번 색이 바뀐다고 ‘칠면조’처럼 칠면초예요.','가을에 갯벌을 빨간 융단처럼 물들여요.','소금기가 많은 곳에서도 잘 자라요.']},
 {id:'rugosa',n:'해당화',r:'flat',m:shrubBloom({col:'#e8508a',leaf:'#4a8a3a',n:10,fs:1.3}),f:['바닷가 모래땅에 피는 장미 친구예요.','가을에 열매가 작은 토마토처럼 빨갛게 익어요.','줄기에 가시가 많아요.']},
 {id:'beachmorning',n:'갯메꽃',r:'flat',m:flower({petal:'#f8b8d8',center:'#ffffff',pn:5,pr:1.3,pw:1.2,h:.1,n:3,face:1}),f:['모래 위를 기어가듯 줄기를 뻗어요.','나팔꽃과 닮았지만 아침에만 피지 않고 낮에도 피어 있어요.','바람에 모래가 날리지 않게 붙잡아 줘요.']}
];
const AUA=[
 {id:'emu',n:'에뮤',r:'paddy',beh:'walk',m:bird({body:'#6a5a4a',belly:'#5a4a3a',head:'#3a4a5a',wing:'#6a5a4a',tail:'#5a4a3a',beak:'#2a2420',neck:2.6,ll:5,sz:3,leg:'#5a5a5a'}),time:'day',cnt:3,shy:1,f:['날지 못하지만 시속 50킬로미터로 달려요.','알을 품고 새끼를 키우는 건 아빠 에뮤예요.','세계에서 두 번째로 큰 새예요.']},
 {id:'echidna',n:'가시두더지',r:'mtn',beh:'walk',m:mammal({fur:'#3a2a20',sz:1.2,ll:.5,bl:1.1,sn:2.2,ear:'round',tail:'short',mark:(b,s,ll)=>{for(let i=0;i<20;i++){const a=i*2.4;const c=Co('#e8dcc0',.02*s,.12*s,Math.cos(a)*.1*s,ll+.18*s,Math.sin(a)*.18*s,{},4);c.rotation.x=Math.sin(a)*.8;c.rotation.z=-Math.cos(a)*.8;b.add(c)}}}),time:'any',cnt:2,shy:0,f:['오리너구리처럼 알을 낳는 포유류예요.','긴 혀로 개미와 흰개미를 핥아 먹어요.','위험하면 몸을 공처럼 말아 가시로 지켜요.']},
 {id:'galah',n:'갈라',r:'paddy',beh:'hop',flock:1,m:bird({body:'#a8a8b0',belly:'#e86a8a',head:'#f0a0b8',cap:'#f8d0dc',wing:'#9898a0',tail:'#8a8a90',beak:'#e8e0d8',bl:.6,bw:1.6,sz:1.6}),time:'day',cnt:5,shy:1,f:['분홍 가슴과 회색 날개를 가진 앵무새예요.','무리 지어 시끄럽게 다녀요.','비가 오면 거꾸로 매달려 샤워를 해요.']},
 {id:'cockatoo',n:'큰유황앵무',r:'mtn',beh:'perch',m:bird({body:'#f8f8f4',head:'#f8f8f4',wing:'#f0f0ea',tail:'#f0f0ea',crest:'#f8e050',beak:'#2a2a2a',bl:.6,bw:1.6,sz:1.8}),time:'day',cnt:3,shy:1,f:['머리의 노란 볏을 화나거나 흥분하면 활짝 세워요.','아주 똑똑해서 문을 여는 법도 배워요.','80년 넘게 사는 친구도 있어요.']},
 {id:'lorikeet',n:'무지개오색앵무',r:'val',beh:'perch',m:bird({body:'#3aa84a',belly:'#3a5ad8',head:'#3a5ad8',cheek:'#e8603a',wing:'#3aa84a',tail:'#3aa84a',beak:'#e8402a',bl:.6,bw:1.4,sz:1.3}),time:'day',cnt:4,shy:1,f:['혀끝이 붓처럼 생겨서 꽃꿀을 핥아 먹어요.','무지개처럼 알록달록한 깃털을 가졌어요.','꽃가루를 옮겨 주는 중요한 새예요.']},
 {id:'bluetongue',n:'파란혀도마뱀',r:'paddy',beh:'walk',m:lizard({col:'#8a7a5a',band:'#5a4a3a',tongue:'#3a5ad8',sz:1.6}),time:'day',cnt:3,shy:0,f:['위험하면 파란 혀를 쭉 내밀어 겁을 줘요.','알이 아니라 새끼를 낳아요.','달팽이와 벌레를 잘 먹어서 정원사의 친구예요.']},
 {id:'frilled',n:'목도리도마뱀',r:'mtn',beh:'walk',m:lizard({col:'#a8784a',frill:'#e8803a',sz:1.7}),time:'day',cnt:2,shy:0,f:['놀라면 목 주위의 목도리를 우산처럼 활짝 펼쳐요.','뒷다리 두 개로 서서 달리기도 해요.','대부분의 시간을 나무 위에서 보내요.']},
 {id:'possum',n:'주머니여우',r:'val',beh:'walk',m:mammal({fur:'#8a8a90',belly:'#e8e4dc',sz:1.2,ll:.7,bl:1,tail:'bush',tailc:'#2a2a2a',el:1.3}),time:'night',cnt:3,shy:1,f:['배에 주머니가 있어서 새끼를 넣어 키워요.','밤에 활동하는 야행성 동물이에요.','꼬리로 나뭇가지를 붙잡을 수 있어요.']},
 {id:'wallaby',n:'왈라비',r:'mtn',beh:'walk',m:mammal({fur:'#9a7a5a',belly:'#d8c0a0',sz:1.8,ll:1.2,nh:1.4,bl:.9,el:1.5,tail:'long'}),time:'day',cnt:3,shy:1,f:['캥거루를 닮았지만 몸이 더 작아요.','바위 위를 폴짝폴짝 잘 뛰어다녀요.','캥거루처럼 배 주머니에 새끼를 키워요.']},
 {id:'pelican',n:'오스트레일리아펠리컨',r:'flat',beh:'wade',m:bird({body:'#f8f8f4',head:'#f8f8f4',wing:'#2a2a2a',tail:'#2a2a2a',beak:'#f0c0a0',bl:3.4,bw:1.5,neck:1.2,ll:1.5,sz:2.6,leg:'#8a8a9a'}),time:'day',cnt:3,shy:1,f:['세계의 새 가운데 부리가 가장 긴 새예요.','부리 아래 주머니로 물고기를 한꺼번에 떠 담아요.','여럿이 줄지어 물고기를 몰아 함께 사냥해요.']},
 {id:'swan',n:'흑고니',r:'val',beh:'swim',m:bird({body:'#1e1e22',head:'#1e1e22',wing:'#2a2a2e',wbar:'#f8f8f4',tail:'#1e1e22',beak:'#e83a3a',neck:2.2,sz:2.2}),time:'day',cnt:2,shy:1,f:['온몸이 까맣지만 날 때 날개 끝의 하얀 깃털이 보여요.','부리가 빨개요.','엄마 아빠가 함께 둥지를 짓고 새끼를 키워요.']},
 {id:'butterflyAU',n:'율리시스제비나비',r:'val',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#2a8ae8',col2:'#1a1a2a',sz:2.2}),time:'day',cnt:3,shy:0,f:['날개가 반짝이는 파란색이에요.','열대우림에 사는 나비예요.','파란색을 보면 짝인 줄 알고 날아오기도 해요.']}
];
const AUP=[
 {id:'wattle',n:'골든와틀',r:'paddy',m:shrubBloom({col:'#ffd83a',leaf:'#7a9a5a',n:22,fs:.8}),f:['호주를 대표하는 나라꽃이에요.','작은 노란 솜방울 같은 꽃이 가득 피어요.','불이 난 뒤에 씨앗이 싹을 틔워 숲을 되살려요.']},
 {id:'banksia',n:'뱅크시아',r:'mtn',m:cone({col:'#e8a03a',leaf:'#6a8a4a',h:.5}),f:['꽃이 원기둥 모양의 솔처럼 생겼어요.','산불의 열이 닿아야 씨앗 주머니가 열리는 종류도 있어요.','꿀이 많아서 새와 주머니 동물이 찾아와요.']},
 {id:'kpaw',n:'캥거루발톱',r:'paddy',m:tuft({col:'#5a8a4a',h:.8,n:6,head:'#e8402a',hs:1.3}),f:['꽃 모양이 캥거루 발을 닮았어요.','털이 보송보송한 꽃이에요.','새가 꿀을 먹으면서 꽃가루를 옮겨 줘요.']},
 {id:'spinifex',n:'스피니펙스',r:'mtn',m:tuft({col:'#c8b060',h:.4,n:14}),f:['사막에 둥근 덤불을 이루며 자라는 뾰족한 풀이에요.','잎이 바늘처럼 뾰족해서 만지면 따가워요.','작은 도마뱀과 동물의 숨는 집이 돼요.']},
 {id:'grasstree',n:'그래스트리',r:'mtn',m:grasstree({}),f:['1년에 1~2센티미터밖에 안 자라는 아주 느린 식물이에요.','수백 년을 사는 것도 있어요.','산불이 지나간 뒤에 꽃대를 쑥 올려요.']},
 {id:'waratah',n:'와라타',r:'val',m:cone({col:'#d82a2a',ring:'#c82020',leaf:'#4a7a3a',h:.6}),f:['큼직한 빨간 꽃이 피어요.','뉴사우스웨일스주의 상징 꽃이에요.','꽃꿀을 먹으러 새들이 많이 와요.']},
 {id:'desertpea',n:'스터트사막콩',r:'paddy',m:flower({petal:'#e82a2a',center:'#1a1a1a',pn:5,pr:1.3,pw:1.1,cr:1.4,h:.2,n:3}),f:['빨간 꽃 가운데 까만 ‘눈’이 있어요.','메마른 사막에서도 피어나요.','남오스트레일리아주의 상징 꽃이에요.']},
 {id:'mangrove',n:'맹그로브',r:'flat',m:sapling({leaf:'#4a8a4a'}),f:['짠 바닷물 속에서도 자라는 나무예요.','뿌리가 공기를 마시려고 진흙 위로 삐죽삐죽 솟아요.','물고기와 게의 아기들이 뿌리 사이에서 자라요.']},
 {id:'paperbark',n:'페이퍼바크',r:'val',m:sapling({leaf:'#8ab07a',trunk:'#e8e0d0'}),f:['나무껍질이 종이처럼 얇게 벗겨져요.','옛날 원주민들은 이 껍질로 그릇과 지붕을 만들었어요.','물가에서 잘 자라요.']},
 {id:'treefern',n:'나무고사리',r:'val',m:fern({col:'#4a8a3a',n:8,sz:2}),f:['고사리인데 나무처럼 키가 커요.','공룡 시대부터 살아온 식물이에요.','잎 아래쪽 포자로 번식해요.']},
 {id:'flannel',n:'플란넬꽃',r:'home',m:flower({petal:'#f4f0e6',center:'#a8b890',pn:10,pr:1.1,pw:.9,h:.3,n:3}),f:['꽃잎이 부드러운 플란넬 천처럼 보송보송해요.','산불이 난 뒤에 특히 많이 피어나요.','호주 동쪽 바닷가 숲에 자라요.']},
 {id:'saltbush',n:'솔트부시',r:'flat',m:bush({col:'#9aa8a0',dot:'#c87a5a',dn:6,ds:.7}),f:['짠 땅에서도 잘 자라는 덤불이에요.','잎이 은빛으로 보여요.','양과 캥거루가 먹는 먹이가 돼요.']}
];
const KRF=[
 {id:'chub',n:'버들치',w:'creek',m:fish({col:'#a8987a',belly:'#e8e0d0',line:'#5a4a3a',sz:1.3}),f:'1급수 맑은 물에만 사는 물고기예요.'},
 {id:'shiri',n:'쉬리',w:'creek',m:fish({col:'#4a6a8a',belly:'#f4f0e6',line:'#f2c040',sz:1.2}),f:'우리나라에만 사는 고유종이에요. 몸에 금빛 줄이 있어요.'},
 {id:'zacco',n:'피라미',w:'creek',m:fish({col:'#8aa0b0',belly:'#f0f0f0',stripe:'#d86a8a',sz:1.3}),f:'여름에 수컷의 몸이 무지갯빛으로 변해요.'},
 {id:'crucian',n:'붕어',w:'pond',m:fish({col:'#b8a060',belly:'#e8d8a0',deep:1.4,sz:1.5}),f:'더러운 물에서도 잘 버티는 튼튼한 물고기예요.'},
 {id:'loach',n:'미꾸라지',w:'pond',m:fish({col:'#7a6a4a',belly:'#a89a7a',deep:.6,sz:1.6}),f:'창자로도 숨을 쉴 수 있어서 진흙 속에서도 살아요.'},
 {id:'goby',n:'망둥어',w:'sea',m:fish({col:'#a8987a',belly:'#e8e0d0',fin:'#8a7a6a',sz:1.5}),f:'“망둥어가 뛰니 꼴뚜기도 뛴다”는 속담의 주인공이에요.'},
 {id:'mullet',n:'숭어',w:'sea',m:fish({col:'#7a8a9a',belly:'#f0f0f0',line:'#5a6a7a',sz:1.9}),f:'물 위로 힘차게 뛰어오르는 물고기예요.'},
 {id:'rockfish',n:'볼락',w:'sea',m:fish({col:'#8a5a4a',belly:'#c89a7a',stripe:'#5a3a2a',deep:1.2,sz:1.5}),f:'눈이 커서 밤에도 먹이를 잘 찾아요.'}
];
const AUF=[
 {id:'barra',n:'바라문디',w:'sea',m:fish({col:'#a8b0b8',belly:'#f0f0f0',sz:2}),f:'어릴 때는 수컷이었다가 자라면 암컷이 되는 물고기예요.'},
 {id:'perch',n:'골든퍼치',w:'creek',m:fish({col:'#c8a040',belly:'#f0d890',deep:1.3,sz:1.6}),f:'호주 강에 사는 금빛 물고기예요.'},
 {id:'cod',n:'머리코드',w:'pond',m:fish({col:'#5a7a4a',belly:'#d8d0a0',deep:1.2,sz:2}),f:'호주에서 가장 큰 민물고기예요.'},
 {id:'rainbowF',n:'무지개물고기',w:'creek',m:fish({col:'#4a8ad8',belly:'#f2a040',stripe:'#e8402a',sz:1.1}),f:'몸이 무지갯빛으로 반짝여요.'}
];
/* ---------- 탐험 나라용 모양 ---------- */
const stripes=(col,n)=>(b,s,ll,o)=>{for(let i=-n;i<=n;i++)b.add(S(col,0,ll+.1*s,i*.27*s*(o.bl||1)/(n+.6),.152*s*(o.bw||1),.143*s,.012*s))};
const spots=(col,n,r)=>(b,s,ll,o)=>{let k=7;for(let i=0;i<n;i++){k=(k*16807)%2147483647;const a=(k%628)/100,zz=((k>>3)%100/100-.5)*.44;b.add(S(col,Math.cos(a)*.145*s*(o.bw||1),ll+.1*s+Math.sin(a)*.13*s,zz*s*(o.bl||1),(r||.03)*s))}};
function mammalX(o){const base=mammal(o);return()=>{const g=base();const s=o.sz||1,ll=.26*s*(o.ll||1);let hd=null;g.traverse(c=>{if(!hd&&c.isGroup&&c!==g&&Math.abs(c.position.z-.3*s*(o.bl||1))<.001)hd=c});if(!hd)return g;
  if(o.mane){const m=S(o.mane,0,-.01*s,-.05*s,.2*s,.2*s,.13*s);hd.add(m)}
  if(o.trunk){hd.add(seg(o.fur,[0,-.04*s,.16*s*(o.sn||1)],[0,-.22*s,.28*s],.045*s));hd.add(seg(o.fur,[0,-.22*s,.28*s],[0,-.4*s,.24*s],.035*s));for(const sd of[-1,1]){const t=Co('#f4efe2',.02*s,.14*s,sd*.06*s,-.1*s,.2*s,{},6);t.rotation.x=1.9;hd.add(t)}}
  if(o.horn){const h=Co(o.horn,.045*s,.2*s,0,.05*s,.17*s*(o.sn||1),{},6);h.rotation.x=-.35;hd.add(h);const h2=Co(o.horn,.03*s,.1*s,0,.07*s,.08*s,{},6);h2.rotation.x=-.25;hd.add(h2)}
  if(o.ossi)for(const sd of[-1,1]){hd.add(Cy(o.fur,.012*s,.015*s,.1*s,sd*.04*s,.13*s,-.02*s,{},5));hd.add(S('#3a2a1e',sd*.04*s,.18*s,-.02*s,.02*s))}
  if(o.bigEar)for(const sd of[-1,1])hd.add(S(o.earc||o.fur,sd*.13*s,0,-.04*s,.02*s,.15*s,.13*s));
  if(o.tear)for(const sd of[-1,1])hd.add(seg('#1a1410',[sd*.05*s,.02*s,.1*s],[sd*.045*s,-.05*s,.15*s],.008*s));
  return g}}
function penguin(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);b.add(S(o.back||'#1e2228',0,.3*s,0,.17*s,.3*s,.15*s));b.add(S('#f8f8f4',0,.28*s,.06*s,.13*s,.25*s,.11*s));if(o.chest)b.add(S(o.chest,0,.46*s,.08*s,.09*s,.06*s,.06*s));
  const hd=G();hd.position.set(0,.62*s,.02*s);b.add(hd);hd.add(S(o.back||'#1e2228',0,0,0,.1*s));if(o.cheek)for(const sd of[-1,1])hd.add(S(o.cheek,sd*.08*s,-.03*s,.01*s,.03*s,.05*s,.04*s));if(o.ring)for(const sd of[-1,1])hd.add(S('#ffffff',sd*.05*s,.02*s,.07*s,.025*s));
  for(const sd of[-1,1])hd.add(eye(sd*.05*s,.02*s,.08*s,.016*s,sd*.6));const bk=Co(o.beak||'#2a2420',.022*s,.1*s,0,-.01*s,.13*s,{},6);bk.rotation.x=Math.PI/2+.15;hd.add(bk);if(o.bstripe)hd.add(S(o.bstripe,0,-.02*s,.1*s,.015*s,.01*s,.04*s));
  const fl=[];for(const sd of[-1,1]){const f=G();f.position.set(sd*.16*s,.4*s,0);f.add(S(o.back||'#1e2228',sd*.02*s,-.1*s,0,.025*s,.14*s,.06*s));b.add(f);fl.push([f,sd])}for(const sd of[-1,1])g.add(S('#e8a040',sd*.06*s,.01*s,.05*s,.04*s,.015*s,.07*s));
  g.userData.anim=(t,st)=>{b.rotation.z=st&&st.walk?Math.sin(t*9)*.12:0;fl.forEach(([f,sd])=>f.rotation.z=sd*(.2+(st&&st.walk?Math.abs(Math.sin(t*9))*.3:0)));hd.rotation.y=Math.sin(t*.7)*.3};return g}}
function seal(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);b.add(S(o.col,0,.13*s,0,.17*s,.13*s,.38*s));b.add(S(o.col,0,.2*s,.32*s,.12*s,.12*s,.12*s));b.add(S(o.snc||o.col,0,.17*s,.43*s,.07*s,.06*s,.06*s));b.add(S('#221a16',0,.19*s,.49*s,.02*s));for(const sd of[-1,1]){b.add(eye(sd*.06*s,.25*s,.4*s,.02*s,sd*.5));b.add(S(o.col,sd*.15*s,.05*s,.18*s,.05*s,.02*s,.1*s));if(o.tusk){const t=Co('#f4efe2',.02*s,.2*s,sd*.03*s,.08*s,.45*s,{},6);t.rotation.x=Math.PI;b.add(t)}}
  const tl=G();tl.position.set(0,.1*s,-.36*s);for(const sd of[-1,1])tl.add(S(dk(o.col),sd*.06*s,0,-.06*s,.05*s,.015*s,.09*s));b.add(tl);
  g.userData.anim=(t,st)=>{b.rotation.x=st&&st.walk?Math.sin(t*5)*.06:0;tl.rotation.y=Math.sin(t*2)*.3;b.position.y=st&&st.walk?Math.abs(Math.sin(t*5))*.04*s:0};return g}}
function snake(o){return()=>{const s=o.sz||1,g=G(),segs=[];for(let i=0;i<14;i++){const r=(.07-.003*i)*s;const m=S(i%3?o.col:o.col2||o.col,0,r,-i*.09*s,r,r,r*1.3);g.add(m);segs.push(m)}const hd=segs[0];hd.scale.set(.09*s,.07*s,.12*s);for(const sd of[-1,1])g.add(eye(sd*.05*s,.1*s,.05*s,.016*s,sd*.6));
  g.userData.anim=(t,st)=>{segs.forEach((m,i)=>m.position.x=Math.sin(t*(st&&st.walk?6:1.5)-i*.6)*.06*s*Math.min(1,i/2))};return g}}
function frogX(o){return()=>{const s=o.sz||1,g=G();g.add(S(o.col,0,.07*s,0,.08*s,.06*s,.09*s));if(o.dot)for(let i=0;i<6;i++)g.add(S(o.dot,Math.cos(i*1.7)*.06*s,.1*s,Math.sin(i*1.7)*.06*s-.01*s,.018*s));for(const sd of[-1,1]){g.add(eye(sd*.045*s,.12*s,.05*s,.02*s,sd*.6));g.add(S(o.leg||o.col,sd*.08*s,.03*s,-.04*s,.04*s,.025*s,.06*s));g.add(S(o.leg||o.col,sd*.06*s,.02*s,.07*s,.025*s,.02*s,.03*s))}
  g.userData.anim=(t,st)=>{g.children[0].position.y=.07*s+(st&&st.walk?Math.abs(Math.sin(t*4))*.06*s:0)};return g}}
function baobab(o){return()=>{const s=o.sz||1,g=G();g.add(S('#b8a088',0,.45*s,0,.3*s,.5*s,.3*s));for(let k=0;k<5;k++){const a=k*1.25;g.add(seg('#a89078',[0,.9*s,0],[Math.cos(a)*.35*s,1.15*s,Math.sin(a)*.35*s],.035*s));g.add(S(o.leaf||'#8ab070',Math.cos(a)*.38*s,1.2*s,Math.sin(a)*.38*s,.12*s,.07*s,.12*s))}return g}}
function umbrella(o){return()=>{const s=o.sz||1,g=G();g.add(seg('#6a4a30',[0,0,0],[.08*s,.8*s,0],.04*s));g.add(S(o.leaf||'#86a048',.08*s,.88*s,0,.42*s,.1*s,.36*s));return g}}
function fishW(o){const base=fish(o);return()=>{const g=base();const s=o.sz||1;if(o.whisk)for(const sd of[-1,1])g.add(seg('#3a3028',[sd*.03*s,.1*s,.19*s],[sd*.14*s,.06*s,.26*s],.006*s));if(o.teeth)g.add(S('#ffffff',0,.08*s,.19*s,.03*s,.006*s,.02*s));return g}}
/* ---------- 아프리카 사바나 ---------- */
const AFA=[
 {id:'elephant',n:'아프리카코끼리',r:'paddy',beh:'walk',m:mammalX({fur:'#9a948c',sz:4,ll:1.6,bl:1.1,bw:1.3,nh:.9,sn:.6,trunk:1,bigEar:1,ear:'round',tail:'short'}),time:'any',cnt:3,shy:0,f:['땅 위에서 가장 큰 동물이에요.','긴 코는 코와 윗입술이 하나로 길게 이어진 거예요. 물을 빨아올려 입에 넣어요.','커다란 귀를 펄럭여서 몸의 열을 식혀요.']},
 {id:'giraffe',n:'기린',r:'paddy',beh:'walk',m:mammalX({fur:'#e8b860',sz:2.6,ll:3,bl:.8,nh:4,el:.8,ossi:1,tail:'long',mark:spots('#8a5a2a',26,.045)}),time:'day',cnt:3,shy:1,f:['세상에서 가장 키가 큰 동물이에요.','목이 아주 길지만 목뼈 개수는 사람과 똑같이 7개예요.','혀가 검푸른 색이고 아주 길어서 가시 많은 아카시아 잎도 잘 뜯어 먹어요.']},
 {id:'zebra',n:'얼룩말',r:'paddy',beh:'walk',m:mammalX({fur:'#f4f4f0',sz:2.2,ll:1.5,nh:1.5,bl:.95,el:1.2,tail:'long',tailc:'#1a1a1a',mark:stripes('#1a1a1a',5)}),time:'day',cnt:4,shy:1,f:['줄무늬는 사람 지문처럼 얼룩말마다 모두 달라요.','무리가 함께 있으면 줄무늬가 겹쳐 보여서, 사자가 한 마리를 골라내기 어렵다는 설이 있어요.','줄무늬가 파리 같은 벌레를 쫓는 데 도움이 된다는 연구도 있어요.']},
 {id:'lion',n:'사자',r:'mtn',beh:'walk',m:mammalX({fur:'#d8a860',belly:'#e8c890',sz:2.4,ll:1.1,bl:1.2,mane:'#9a5a2a',ear:'round',tail:'long'}),time:'any',cnt:2,shy:0,f:['고양이과 동물 중에서 유일하게 무리를 지어 살아요.','사냥은 주로 암사자들이 힘을 합쳐서 해요.','하루에 20시간 가까이 쉬거나 잠을 자요.']},
 {id:'cheetah',n:'치타',r:'paddy',beh:'walk',m:mammalX({fur:'#e8c070',belly:'#f4e8cc',sz:1.9,ll:1.4,bl:1.2,ear:'round',tail:'long',tear:1,mark:spots('#2a2018',34,.022)}),time:'day',cnt:2,shy:1,f:['땅 위에서 가장 빠른 동물로, 순간적으로 시속 100킬로미터 넘게 달려요.','눈 밑의 검은 눈물 줄무늬가 햇빛 눈부심을 줄여 준대요.','오래 달리지는 못해서 짧게 전력 질주해요.']},
 {id:'meerkat',n:'미어캣',r:'mtn',beh:'walk',m:mammalX({fur:'#c8a878',belly:'#e8d8b8',sz:.9,ll:.8,bl:.9,ear:'round',tail:'long',tear:1}),time:'day',cnt:5,shy:1,f:['무리 중 한 마리가 높은 곳에서 보초를 서며 망을 봐요.','뒷발로 똑바로 서서 햇볕을 쬐며 몸을 데워요.','독이 있는 전갈도 잡아먹어요.']},
 {id:'hippo',n:'하마',r:'val',beh:'swim',m:mammalX({fur:'#8a7a80',belly:'#c8a0a0',sz:2.6,ll:.6,bl:1.2,bw:1.5,sn:1.3,hw:1.3,ear:'round',tail:'short'}),time:'any',cnt:2,shy:0,f:['몸무게가 1톤이 넘어요. 헤엄치기보다 물속 바닥을 걷듯이 다녀요.','피부에서 붉은 땀 같은 물질이 나와 햇볕을 막아 줘요.','낮에는 물속에서 쉬고, 밤에 뭍으로 나와 풀을 먹어요.']},
 {id:'croc',n:'나일악어',r:'val',beh:'walk',m:lizard({col:'#6a7a4a',band:'#4a5a34',sz:3.4}),time:'any',cnt:2,shy:0,f:['아주 오래전부터 모습이 크게 바뀌지 않은 동물이에요.','엄마 악어는 갓 태어난 새끼를 입에 살짝 물어 물가로 옮겨 줘요.','알 속 온도에 따라 수컷이 될지 암컷이 될지 정해져요.']},
 {id:'flamingo',n:'홍학',r:'flat',beh:'wade',m:bird({body:'#f4a0b0',head:'#f4a0b0',wing:'#f090a0',wbar:'#2a2a2a',tail:'#f090a0',beak:'#2a2a2a',bl:1.6,bd:.6,neck:3,ll:5,sz:2.2,leg:'#e88a9a'}),time:'day',cnt:5,shy:1,f:['분홍빛은 먹이 속의 색소 때문이에요. 그 먹이를 못 먹으면 하얘져요.','한 다리로 서서 쉬어요.','고개를 거꾸로 숙여서 부리로 물을 걸러 먹이를 먹어요.']},
 {id:'ostrich',n:'타조',r:'paddy',beh:'walk',m:bird({body:'#2a2420',belly:'#2a2420',head:'#c8a8a0',wing:'#f4f0e8',tail:'#f4f0e8',beak:'#c8a080',neck:2.8,neckc:'#d8b0a8',ll:5.5,sz:3.2,leg:'#d8a8a0'}),time:'day',cnt:2,shy:1,f:['세계에서 가장 큰 새예요. 날지 못하지만 시속 70킬로미터로 달려요.','알 하나가 달걀 20개를 합친 것보다 커요.','눈이 뇌보다 커요!']},
 {id:'rhino',n:'흰코뿔소',r:'mtn',beh:'walk',m:mammalX({fur:'#a8a49c',sz:3,ll:1,bl:1.2,bw:1.3,sn:1.2,horn:'#d8d0c0',tail:'short'}),time:'any',cnt:2,shy:1,f:['뿔은 뼈가 아니라 사람 손톱과 같은 성분(케라틴)이에요.','뿔을 노리는 밀렵 때문에 멸종 위기에 놓여 있어요.','진흙 목욕으로 뜨거운 햇볕과 벌레를 막아요.']},
 {id:'dungbeetle',n:'쇠똥구리',r:'paddy',beh:'walk',insect:1,m:()=>{const g=insect({col:'#2a2a22',sz:1.8})();g.add(S('#7a5a3a',0,.1,-.2,.12));return g},time:'any',cnt:3,season:[2,3],shy:0,f:['동물 똥을 공처럼 굴려 가서 먹이로 쓰고, 그 속에 알도 낳아요.','밤에는 은하수 빛을 보고 길을 찾아요.','똥을 치워서 초원을 깨끗하게 하는 청소부예요.']},
 {id:'weaver',n:'베짜기새',r:'home',beh:'hop',flock:1,m:bird({body:'#f2d040',belly:'#f8e060',head:'#2a2420',cheek:'#f2d040',wing:'#8a7a3a',tail:'#8a7a3a',sz:1.1}),time:'day',cnt:5,shy:1,f:['수컷이 풀잎을 엮어서 동그란 둥지를 짜요.','암컷 마음에 들지 않으면 둥지를 다시 짓기도 해요.','한 나무에 둥지 여러 개가 주렁주렁 매달려요.']}
];
const AFP=[
 {id:'baobabS',n:'바오바브나무',r:'paddy',m:baobab({}),f:['굵은 줄기 속에 물을 잔뜩 저장해서 가뭄을 버텨요.','천 년 넘게 사는 나무도 있어요.','잎이 없을 때 모습이 뿌리를 하늘로 뻗은 것 같아서 ‘거꾸로 나무’라고도 불러요.']},
 {id:'acaciaS',n:'우산아카시아',r:'paddy',m:umbrella({}),f:['꼭대기가 우산처럼 평평하게 퍼져요.','날카로운 가시로 잎을 지켜요.','기린이 잎을 뜯으면 쓴맛 물질을 더 만들어 낸다는 연구가 있어요.']},
 {id:'aloe',n:'알로에',r:'mtn',m:cone({col:'#e8603a',stem:'#7a9a5a',leaf:'#7aa86a',h:.6}),f:['두툼한 잎 속에 끈적한 젤이 가득해요.','잎에 물을 저장하는 다육식물이에요.','건기에 빨갛고 노란 꽃대를 높이 올려요.']},
 {id:'protea',n:'킹프로테아',r:'mtn',m:cone({col:'#f0a0b8',ring:'#f4b8c8',leaf:'#6a8a5a',h:.4}),f:['남아프리카공화국의 나라꽃이에요.','꽃 하나가 사람 얼굴만큼 커요.','산불이 지나가도 땅속 줄기에서 다시 싹이 나요.']},
 {id:'strelitzia',n:'극락조화',r:'home',m:cone({col:'#f08a2a',ring:'#3a6ad8',leaf:'#4a8a4a',h:.7}),f:['꽃이 화려한 새의 머리처럼 생겼어요.','새가 꽃에 앉으면 꽃가루가 발에 묻어 옮겨져요.','남아프리카가 고향이에요.']},
 {id:'bluelotus',n:'푸른수련',r:'val',m:lotus({petal:'#a8b8f0'}),f:['해가 뜨면 꽃이 피고 해가 지면 오므려요.','고대 이집트 사람들이 아주 귀하게 여긴 꽃이에요.','잎이 물 위에 둥둥 떠 있어요.']},
 {id:'papyrus',n:'파피루스',r:'val',m:tuft({col:'#5a9a3a',h:1.2,n:7,head:'#8ab048',hs:2}),f:['옛날 이집트 사람들이 이 줄기로 종이를 만들었어요. ‘paper(종이)’라는 말이 여기서 나왔어요.','물가에 빽빽하게 자라요.','줄기 끝이 불꽃놀이처럼 퍼져요.']},
 {id:'desertrose',n:'사막장미',r:'flat',m:shrubBloom({col:'#f080a8',leaf:'#6a8a4a',n:10,fs:1.2}),f:['굵은 줄기에 물을 저장해요.','분홍빛 꽃이 피어요.','줄기의 하얀 즙에 독이 있어서 만지면 안 돼요.']}
];
const AFF=[
 {id:'tilapia',n:'틸라피아',w:'pond',m:fish({col:'#8a9a8a',belly:'#d8e0d0',stripe:'#6a7a6a',deep:1.3,sz:1.5}),f:'엄마가 알과 새끼를 입속에 넣어 지켜요.'},
 {id:'nileperch',n:'나일농어',w:'creek',m:fish({col:'#a8b0a0',belly:'#e8ece0',sz:2.4}),f:'2미터 가까이 자라는 아주 큰 물고기예요.'},
 {id:'catfishA',n:'아프리카메기',w:'pond',m:fishW({col:'#5a5a4a',belly:'#a8a090',deep:.8,sz:1.9,whisk:1}),f:'진흙 속에서도 공기를 들이마시며 버텨요.'},
 {id:'barracuda',n:'꼬치고기',w:'sea',m:fishW({col:'#9aa8b0',belly:'#f0f0f0',deep:.6,sz:2.2,teeth:1}),f:'날카로운 이빨로 빠르게 헤엄치며 사냥해요.'}
];
/* ---------- 아마존 열대우림 ---------- */
const AMA=[
 {id:'jaguar',n:'재규어',r:'paddy',beh:'walk',m:mammalX({fur:'#e8b050',belly:'#f4e8cc',sz:2.1,ll:1,bl:1.2,ear:'round',tail:'long',mark:spots('#2a2018',30,.035)}),time:'night',cnt:2,shy:1,f:['아메리카에서 가장 큰 고양이과 동물이에요.','다른 큰 고양이와 달리 물을 좋아해서 헤엄을 잘 쳐요.','무는 힘이 아주 세서 거북 등딱지도 깨물어요.']},
 {id:'sloth',n:'세발가락나무늘보',r:'paddy',beh:'perch',m:mammalX({fur:'#a8987a',snc:'#e8dcc0',sz:1.3,ll:1.1,bl:.9,ear:'round',tear:1,tail:'short'}),time:'any',cnt:3,shy:0,f:['아주 느려서 하루에 몇십 미터밖에 안 움직이기도 해요.','일주일에 한 번쯤 나무에서 내려와 똥을 눠요.','털 속에 조류가 자라서 몸이 초록빛을 띠기도 해요.']},
 {id:'toucan',n:'왕부리새',r:'paddy',beh:'perch',m:bird({body:'#1e1a18',belly:'#1e1a18',head:'#1e1a18',cheek:'#f8f0d0',wing:'#1e1a18',tail:'#1e1a18',beak:'#f08a2a',bl:3.2,bw:2,sz:1.7}),time:'day',cnt:3,shy:1,f:['부리가 몸길이의 3분의 1이나 되지만 속이 비어 있어서 가벼워요.','커다란 부리로 몸의 열을 식혀요.','열매를 먹고 씨앗을 퍼뜨려 숲을 키워요.']},
 {id:'macaw',n:'금강앵무',r:'mtn',beh:'perch',m:bird({body:'#e8302a',belly:'#e8302a',head:'#e8302a',cheek:'#f8f0e8',wing:'#2a6ad8',wbar:'#f2d040',tail:'#e8302a',tl:2.6,beak:'#e8e0d8',bl:.7,bw:1.6,sz:1.8}),time:'day',cnt:3,shy:1,f:['빨강, 파랑, 노랑 깃털이 화려한 앵무새예요.','강가의 진흙 절벽에 모여 흙을 먹는 모습이 자주 보여요.','짝과 오래오래 함께 살아요.']},
 {id:'dartfrog',n:'독화살개구리',r:'paddy',beh:'hop',m:frogX({col:'#2a7ae8',dot:'#1a1a1a',leg:'#1a3a8a',sz:1.6}),time:'day',cnt:4,shy:0,f:['화려한 색은 “나 독 있어!” 하고 알리는 경고예요.','독은 먹이에서 얻어서, 사람이 키우면 독이 없어져요.','아빠가 올챙이를 등에 업고 물웅덩이로 옮겨 줘요.']},
 {id:'capybara',n:'카피바라',r:'val',beh:'walk',m:mammalX({fur:'#a8784a',sz:1.9,ll:.8,bl:1.1,bw:1.2,sn:1.2,ear:'round',tail:'short'}),time:'any',cnt:4,shy:0,f:['세상에서 가장 큰 설치류예요.','발가락 사이에 물갈퀴가 있어서 헤엄을 잘 쳐요.','다른 동물들과 사이좋게 잘 지내요.']},
 {id:'botos',n:'아마존강돌고래',r:'val',beh:'swim',m:fish({col:'#f0a8b8',belly:'#f8d0d8',fin:'#e898a8',sz:3.4,deep:.8}),time:'any',cnt:2,shy:0,f:['강에 사는 돌고래로, 자라면서 분홍빛이 돼요.','목뼈가 서로 붙어 있지 않아서 고개를 돌릴 수 있어요.','물이 불어나면 물에 잠긴 숲 사이를 헤엄쳐 다녀요.']},
 {id:'howler',n:'짖는원숭이',r:'mtn',beh:'perch',m:mammalX({fur:'#5a3a24',sz:1.4,ll:.9,ear:'round',tail:'long'}),time:'day',cnt:3,shy:1,f:['아침마다 몇 킬로미터 밖까지 들리는 큰 소리로 울어요.','꼬리로 나뭇가지를 붙잡을 수 있어요.','주로 나뭇잎을 먹어요.']},
 {id:'morpho',n:'모르포나비',r:'paddy',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#3a8ae8',col2:'#2a6ad8',sz:2.6}),time:'day',cnt:3,shy:0,f:['날개의 파란색은 물감 같은 색소가 아니라 빛이 반사되어 생긴 색이에요.','날개 뒷면은 갈색 눈알 무늬라서, 접으면 눈에 잘 안 띄어요.','썩은 과일즙을 좋아해요.']},
 {id:'leafcutter',n:'잎꾼개미',r:'paddy',beh:'walk',insect:1,m:()=>{const g=insect({col:'#a8502a',col2:'#8a3a1a',sz:1.4})();const l=S('#5aa840',0,.22,0,.12,.01,.1);g.add(l);return g},time:'any',cnt:4,shy:0,f:['잎을 잘라 집으로 가져가서, 그 잎으로 버섯을 키워 먹어요.','자기 몸보다 훨씬 무거운 잎 조각을 날라요.','한 집에 수백만 마리가 살기도 해요.']},
 {id:'anaconda',n:'초록아나콘다',r:'val',beh:'swim',m:snake({col:'#5a7a3a',col2:'#2a3a1a',sz:2.6}),time:'any',cnt:2,shy:0,f:['세상에서 가장 무거운 뱀이에요.','대부분의 시간을 물속에서 보내요.','독이 없고, 먹이를 휘감아 잡아요.']},
 {id:'hummingbird',n:'벌새',r:'home',beh:'fly',m:bird({body:'#3ab87a',belly:'#e8f0e0',head:'#3ab87a',cheek:'#e8304a',wing:'#2a8a5a',tail:'#2a8a5a',bl:1.8,sz:.9,flap:40}),time:'day',cnt:3,shy:0,f:['1초에 날갯짓을 50번 넘게 해요.','앞으로도, 뒤로도, 제자리에서도 날 수 있어요.','꽃꿀을 먹으며 꽃가루를 옮겨 줘요.']},
 {id:'anteater',n:'큰개미핥기',r:'mtn',beh:'walk',m:mammalX({fur:'#6a5a4a',sz:2.2,ll:.9,bl:1.2,sn:3,ear:'round',tail:'bush',mark:stripes('#1e1a18',0)}),time:'any',cnt:2,shy:1,f:['이빨이 없고, 60센티미터나 되는 혀로 개미를 핥아 먹어요.','하루에 개미와 흰개미를 3만 마리 넘게 먹어요.','새끼를 등에 업고 다녀요.']}
];
const AMP=[
 {id:'victoria',n:'빅토리아수련',r:'val',m:lotus({petal:'#f8f4f0',sz:2.4}),f:['잎의 지름이 2미터 넘게 자라요.','잎 뒷면의 굵은 잎맥 덕분에 아주 튼튼해요.','꽃이 첫날 밤에는 하얗다가 다음 날 분홍빛으로 바뀌어요.']},
 {id:'bromeliad',n:'브로멜리아드',r:'paddy',m:tuft({col:'#c84a6a',h:.35,n:10,head:'#f0603a',hs:.8}),f:['잎이 컵처럼 모여서 빗물을 담아요.','그 작은 물웅덩이에서 개구리 올챙이가 자라기도 해요.','파인애플과 같은 집안 식물이에요.']},
 {id:'heliconia',n:'헬리코니아',r:'home',m:cone({col:'#e8302a',ring:'#f2c040',leaf:'#3a8a3a',h:.8}),f:['지그재그로 달린 빨갛고 노란 꽃이 새 부리처럼 생겼어요.','벌새가 꿀을 먹으며 꽃가루를 옮겨요.','바나나 잎과 비슷한 커다란 잎을 가졌어요.']},
 {id:'cacao',n:'카카오나무',r:'paddy',m:sapling({leaf:'#3a8a3a',fruit:'#c8862a'}),f:['열매 속 씨앗으로 초콜릿을 만들어요.','열매가 나뭇가지가 아니라 줄기에 직접 달려요.','아주 작은 날벌레가 꽃가루를 옮겨 줘요.']},
 {id:'orchid',n:'난초',r:'mtn',m:flower({petal:'#d880d8',center:'#f8e0f0',pn:5,pr:1.2,pw:1.2,h:.35,n:3}),f:['세상에서 종류가 가장 많은 꽃 집안 중 하나예요.','다른 나무 위에 붙어서 자라는 종류가 많아요.','씨앗이 먼지처럼 아주 작아요.']},
 {id:'rubber',n:'파라고무나무',r:'paddy',m:sapling({leaf:'#2f7a3a'}),f:['줄기에 상처를 내면 하얀 수액이 나와요. 그걸로 고무를 만들어요.','아마존이 고향이에요.','키가 20미터 넘게 자라요.']},
 {id:'passion',n:'시계꽃',r:'home',m:flower({petal:'#9a6ad8',center:'#f2e040',pn:10,pr:1.2,pw:.7,cr:1.3,h:.3,n:2,face:1}),f:['꽃 모양이 시계처럼 생겼어요.','열매가 바로 ‘패션프루트’예요.','덩굴손으로 다른 식물을 감고 올라가요.']},
 {id:'pineapple',n:'파인애플',r:'flat',m:cone({col:'#e8b030',leaf:'#5a8a3a',h:.25}),f:['작은 열매 여러 개가 합쳐져서 파인애플 하나가 돼요.','남아메리카가 고향이에요.','열매가 익는 데 1~2년이 걸려요.']}
];
const AMF=[
 {id:'piranha',n:'붉은배피라냐',w:'creek',m:fishW({col:'#9aa0a8',belly:'#e8503a',deep:1.4,sz:1.4,teeth:1}),f:'이빨이 날카롭지만, 대부분 사람을 공격하지 않아요.'},
 {id:'arowana',n:'아로와나',w:'pond',m:fish({col:'#c8d0c8',belly:'#f0f0e8',deep:.7,sz:2.4}),f:'물 위로 뛰어올라 나뭇가지의 벌레도 잡아요.'},
 {id:'pirarucu',n:'피라루쿠',w:'creek',m:fish({col:'#6a7a6a',belly:'#e8603a',sz:3.2}),f:'세계에서 가장 큰 민물고기 중 하나로, 공기를 마시러 물 위로 올라와요.'},
 {id:'discus',n:'디스커스',w:'pond',m:fish({col:'#4a8ad8',belly:'#f08a3a',stripe:'#2a5aa8',deep:2.2,sz:1.2}),f:'부모가 몸에서 끈끈한 물질을 내어 새끼에게 먹여요.'}
];
/* ---------- 극지방 (북쪽은 북극, 동쪽 해안은 남극) ---------- */
const POA=[
 {id:'polarbear',n:'북극곰',r:'mtn',beh:'walk',m:mammalX({fur:'#f4f2ea',sz:2.6,ll:1,bl:1.2,bw:1.1,sn:1.1,ear:'round',tail:'short'}),time:'any',cnt:2,shy:0,f:['털은 사실 투명하고, 털 아래 피부는 까만색이에요.','바다 얼음 위에서 물범을 사냥해요.','북극에만 살아서, 남극의 펭귄과는 만날 일이 없어요!']},
 {id:'arcticfox',n:'북극여우',r:'mtn',beh:'walk',m:mammalX({fur:'#f8f8f4',sz:1.3,ll:.8,bl:1,ear:'round',tail:'bush',el:.8}),time:'any',cnt:3,shy:1,f:['겨울엔 하얀 털, 여름엔 갈색 털로 옷을 갈아입어요.','발바닥까지 털이 나 있어서 얼음 위에서도 따뜻해요.','눈 밑에서 움직이는 레밍 소리를 듣고 뛰어올라 사냥해요.']},
 {id:'reindeer',n:'순록',r:'mtn',beh:'walk',m:mammalX({fur:'#8a7a6a',belly:'#e8e0d0',sz:2.4,ll:1.4,nh:1.4,el:1,tail:'short',antler:1}),time:'any',cnt:3,shy:1,f:['암컷과 수컷 모두 뿔이 있는 유일한 사슴이에요.','눈 밑에 있는 지의류를 발굽으로 파서 먹어요.','무리를 지어 아주 먼 거리를 이동해요.']},
 {id:'snowyowl',n:'흰올빼미',r:'paddy',beh:'hop',m:bird({body:'#f8f8f4',belly:'#f8f8f4',head:'#f8f8f4',wing:'#ecece4',wbar:'#3a3a3a',tail:'#ecece4',beak:'#3a3a3a',bl:.5,sz:2,leg:'#f8f8f4'}),time:'any',cnt:2,shy:1,f:['낮에도 사냥하는 올빼미예요.','레밍을 아주 좋아해요.','발가락까지 하얀 깃털로 덮여 있어요.']},
 {id:'lemming',n:'레밍',r:'paddy',beh:'walk',m:mammalX({fur:'#a8785a',belly:'#e8d8c0',sz:.7,ll:.5,bl:.9,ear:'round',tail:'short'}),time:'any',cnt:5,shy:1,f:['겨울에는 눈 밑에 굴을 파고 살아요.','먹이가 많은 해에는 수가 엄청나게 늘어나요.','레밍이 많은 해에는 여우와 올빼미도 새끼를 많이 키워요.']},
 {id:'tern',n:'북극제비갈매기',r:'val',beh:'fly',m:bird({body:'#f4f4f0',belly:'#ffffff',head:'#f4f4f0',cap:'#1e1a18',wing:'#c8ccd4',tail:'#f4f4f0',tl:1.6,beak:'#e8402a',bl:1.4,sz:1.4,flap:10}),time:'any',cnt:3,shy:0,f:['해마다 북극과 남극을 오가며, 지구에서 가장 먼 거리를 이동하는 새예요.','평생 동안 달까지 세 번 다녀올 만큼 날아요.','그래서 북극에도, 남극에도 나타나요!']},
 {id:'walrus',n:'바다코끼리',r:'val',beh:'mud',m:seal({col:'#b8806a',snc:'#d8a890',tusk:1,sz:2.6}),time:'any',cnt:2,shy:0,f:['긴 엄니로 얼음을 찍어서 몸을 끌어올려요.','뻣뻣한 수염으로 바다 밑의 조개를 찾아요.','두꺼운 지방층 덕분에 차가운 물속에서도 따뜻해요.']},
 {id:'muskox',n:'사향소',r:'paddy',beh:'walk',m:mammalX({fur:'#4a3a2e',sz:2.4,ll:.9,bl:1.1,bw:1.3,hw:1.2,ear:'round',horn:'#d8c8a8',tail:'short'}),time:'any',cnt:3,shy:1,f:['길고 두꺼운 털로 영하 40도 추위도 견뎌요.','늑대가 오면 어른들이 둥글게 서서 가운데의 새끼를 지켜요.','빙하기 때부터 살아온 동물이에요.']},
 {id:'emperor',n:'황제펭귄',r:'flat',beh:'walk',m:penguin({cheek:'#f2b030',chest:'#f8e0a0',beak:'#2a2420',bstripe:'#f0903a',sz:2}),time:'any',cnt:5,shy:0,f:['펭귄 중에서 가장 커요.','아빠 펭귄이 발등 위에 알을 올려놓고 두 달 넘게 품어요.','남극에만 살아서, 북극곰과는 만날 일이 없어요!']},
 {id:'adelie',n:'아델리펭귄',r:'flat',beh:'walk',m:penguin({ring:1,beak:'#2a2420',sz:1.4}),time:'any',cnt:6,shy:0,f:['돌멩이를 모아서 둥지를 만들어요.','눈 주위에 하얀 테가 있어요.','바닷속에서는 날듯이 빠르게 헤엄쳐요.']},
 {id:'weddell',n:'웨델물범',r:'flat',beh:'mud',m:seal({col:'#5a6070',snc:'#8a90a0',sz:2.4}),time:'any',cnt:3,shy:0,f:['얼음에 이빨로 구멍을 뚫어서 숨을 쉬어요.','한 번에 1시간 넘게 잠수할 수 있어요.','물속에서 휘파람 같은 소리로 노래해요.']},
 {id:'skua',n:'남극도둑갈매기',r:'flat',beh:'fly',m:bird({body:'#6a5a4a',belly:'#8a7a6a',head:'#6a5a4a',wing:'#4a3a2e',wbar:'#e8e0d0',tail:'#4a3a2e',beak:'#2a2420',bl:1.2,sz:1.8,flap:9}),time:'any',cnt:2,shy:0,f:['펭귄 알과 새끼를 노리는 남극의 사냥꾼이에요.','다른 새가 잡은 먹이를 빼앗기도 해요.','둥지 가까이 오면 머리 위로 날아들어 쫓아내요.']}
];
const POP=[
 {id:'lichen',n:'순록이끼',r:'mtn',m:moss({col:'#d8d0b0'}),f:['이름은 이끼지만, 사실은 균류와 조류가 함께 사는 ‘지의류’예요.','1년에 몇 밀리미터밖에 자라지 않아요.','겨울에 순록의 중요한 먹이가 돼요.']},
 {id:'arcticwillow',n:'북극버들',r:'mtn',m:tuft({col:'#8aa860',h:.12,n:12}),f:['키가 손가락만 한 아주 작은 나무예요.','땅에 바짝 붙어 자라서 차가운 바람을 피해요.','북극 툰드라에서 가장 흔한 나무 중 하나예요.']},
 {id:'arcticpoppy',n:'북극양귀비',r:'paddy',m:flower({petal:'#f8e040',center:'#e8c020',pn:4,pr:1.2,pw:1.3,h:.2,n:3,face:1}),f:['꽃이 해를 따라 고개를 돌려서 햇볕을 모아요.','꽃 속이 따뜻해서 작은 벌레들이 쉬어 가요.','짧은 북극 여름에 서둘러 꽃을 피워요.']},
 {id:'cottongrass',n:'북극황새풀',r:'paddy',m:tuft({col:'#8aa860',h:.4,n:8,head:'#ffffff',hs:1.6}),f:['솜사탕 같은 하얀 솜털이 달려요.','옛날 북극 사람들은 이 솜으로 등잔 심지를 만들었어요.','축축한 툰드라에 무리 지어 자라요.']},
 {id:'saxifrage',n:'자주범의귀',r:'mtn',m:flower({petal:'#a85ad8',center:'#f8e0f8',pn:5,h:.05,n:6}),f:['눈이 녹자마자 가장 먼저 피는 꽃 중 하나예요.','바위 틈에 방석처럼 낮게 퍼져 자라요.','보랏빛 작은 꽃이 촘촘히 피어요.']},
 {id:'hairgrass',n:'남극좀새풀',r:'flat',m:tuft({col:'#7ab050',h:.18,n:10}),f:['남극에 자라는 꽃 피는 식물 단 두 종 가운데 하나예요.','짧은 여름 동안에만 자라요.','펭귄 둥지 근처처럼 영양이 많은 곳을 좋아해요.']},
 {id:'pearlwort',n:'남극개미자리',r:'flat',m:moss({col:'#8ac060'}),f:['남극에 사는 또 하나의 꽃 피는 식물이에요.','방석처럼 동그랗게 뭉쳐서 자라요.','작은 노란 꽃이 피어요.']},
 {id:'watermelonsnow',n:'수박눈',r:'val',m:moss({col:'#f0a0b0'}),f:['눈 위에 사는 아주 작은 조류 때문에 눈이 분홍빛으로 물들어요.','수박 같은 냄새가 난다고 해서 ‘수박눈’이라고 불러요.','빨간 색소로 강한 햇빛을 막아요.']}
];
const POF=[
 {id:'char',n:'북극곤들매기',w:'creek',m:fish({col:'#6a7a8a',belly:'#e8703a',sz:1.7}),f:'세상에서 가장 북쪽에 사는 민물고기예요.'},
 {id:'smelt',n:'빙어',w:'pond',m:fish({col:'#c8d8e0',belly:'#f0f4f8',line:'#a8c0d0',deep:.6,sz:1.1}),f:'얼음에 구멍을 뚫고 하는 얼음낚시로 많이 잡아요.'},
 {id:'icefish',n:'남극빙어',w:'sea',m:fish({col:'#e8eef2',belly:'#f8fafc',deep:.8,sz:1.8}),f:'피에 빨간 색소가 없어서 피가 투명해요!'},
 {id:'arcticcod',n:'북극대구',w:'sea',m:fish({col:'#a89a7a',belly:'#e8e0d0',sz:1.5}),f:'몸속에 얼지 않게 해 주는 물질이 있어서 아주 차가운 바다에서도 살아요.'}
];
const XDATA={
 af:{RN:{home:'캠프 주변',mtn:'바위 언덕',flat:'소금 호수',paddy:'사바나 초원',val:'강가',bamboo:'강가'},REM:{home:'🏕️',mtn:'🪨',flat:'🦩',paddy:'🌾',val:'🐊',bamboo:'🐊'},
  welcome:['🦁 아프리카 사바나에 왔어요!','🦒🐘🦓','끝없이 펼쳐진 금빛 초원이에요. 건기에는 풀이 누렇게 마르고, 우기가 오면 초록으로 되살아나요. 코끼리, 기린, 얼룩말, 사자를 찾아 관찰해 봐요. 겁 많은 친구는 멀리서 눌러 🔭 쌍안경으로 살짝!'],
  owl:[['아프리카 사바나','여긴 비가 오는 ‘우기’와 비가 거의 없는 ‘건기’가 번갈아 와. 동물들은 물과 풀을 따라 먼 길을 이동하기도 해.'],['무엇을 하면 돼?','초원과 강가, 바위 언덕, 소금 호수를 돌아다니며 섬 친구와 식물을 관찰해 봐. 지역의 친구를 모두 만나면 🏅 탐험 도장을 받을 수 있어!']]},
 am:{RN:{home:'캠프 주변',mtn:'안개 고원',flat:'강 하구 습지',paddy:'열대우림',val:'아마존 강',bamboo:'아마존 강'},REM:{home:'🏕️',mtn:'⛰️',flat:'🌊',paddy:'🌳',val:'🛶',bamboo:'🛶'},
  welcome:['🌴 아마존 열대우림에 왔어요!','🦜🐸🦥','세상에서 가장 큰 열대우림이에요. 1년 내내 따뜻하고 비가 많이 와서 지구의 동물과 식물 가운데 아주 많은 종류가 이곳에 살아요. 나무 위도 잘 살펴봐요!'],
  owl:[['아마존 열대우림','이 숲은 ‘지구의 허파’라고 불려. 나무들이 엄청나게 많은 산소를 만들고, 수많은 생물이 층층이 나누어 살지.'],['무엇을 하면 돼?','열대우림과 강가, 고원을 돌아다니며 섬 친구와 식물을 관찰해 봐. 나무늘보와 원숭이는 나무 위에 있어!']]},
 po:{RN:{home:'기지 주변',mtn:'북극 툰드라',flat:'남극 해안',paddy:'설원',val:'빙하 골짜기',bamboo:'빙하 골짜기'},REM:{home:'🏕️',mtn:'🦊',flat:'🐧',paddy:'❄️',val:'🏔️',bamboo:'🏔️'},
  welcome:['🐧 극지방에 왔어요!','🐻‍❄️🧊🐧','이 마법의 섬은 북쪽은 북극, 동쪽 바닷가는 남극이에요. 진짜로는 북극곰과 펭귄이 서로 지구 반대편에 살아서 만날 일이 없어요. 두 극지방의 친구들을 모두 만나 봐요!'],
  owl:[['극지방','북극은 바다가 얼어서 생긴 얼음 바다이고, 남극은 두꺼운 얼음으로 덮인 땅이야. 겨울에는 해가 거의 뜨지 않는 밤이 계속되기도 해.'],['무엇을 하면 돼?','북극 툰드라와 설원, 빙하 골짜기, 남극 해안을 돌아다니며 친구들을 관찰해 봐. 언 연못에서는 얼음낚시도 할 수 있어!']]}};
const REG=(()=>{try{return localStorage.getItem('nnneco_region')||'kr'}catch(e){return'kr'}})();const AU=REG==='au';const reg=(L,pre)=>L.forEach(o=>{B[pre+o.id]=typeof o.m==='function'?o.m:()=>G()});
reg(KRA,'w_');reg(KRP,'p_');reg(KRF,'f_');reg(AUA,'w_');reg(AUP,'p_');reg(AUF,'f_');reg(AFA,'w_');reg(AFP,'p_');reg(AFF,'f_');reg(AMA,'w_');reg(AMP,'p_');reg(AMF,'f_');reg(POA,'w_');reg(POP,'p_');reg(POF,'f_');
/* ---------- 새 지역용 모양 ---------- */
function mammalY(o){const base=mammalX(o);return()=>{const g=base();const s=o.sz||1,ll=.26*s*(o.ll||1),bl=o.bl||1,b=g.children[0];
  if(o.hump)for(let i=0;i<o.hump;i++)b.add(S(o.fur,0,ll+.25*s,(o.hump===2?(i?-.1:.1):0)*s*bl,.1*s,.12*s,.11*s));
  if(o.shag)for(let i=-2;i<=2;i++)b.add(S(o.shag,0,ll-.02*s,i*.1*s*bl,.15*s*(o.bw||1),.06*s,.06*s));
  if(o.ringTail){for(let i=0;i<8;i++){const t=i/7;b.add(S(i%2?o.ringTail:o.fur,0,ll+.12*s+t*.35*s,-.27*s*bl-t*.12*s,.045*s,.04*s,.045*s))}}
  if(o.spines)for(let i=0;i<18;i++){const a=i*2.4,c=Co(o.spines,.015*s,.09*s,Math.cos(a)*.11*s,ll+.16*s+Math.abs(Math.sin(a))*.04*s,(i/18-.5)*.4*s*bl,{},4);c.rotation.z=-Math.cos(a)*.9;c.rotation.x=-.5;b.add(c)}
  if(o.chest)b.add(S(o.chest,0,ll+.13*s,.22*s*bl,.07*s,.05*s,.03*s));if(o.curlHorn)for(const sd of[-1,1]){const tr=new T.Mesh(new T.TorusGeometry(.07*s,.025*s,6,10,4.2),mat(o.curlHorn));tr.position.set(sd*.1*s,ll+.33*s*(o.nh||1),.27*s*bl);tr.rotation.y=sd*1.4;b.add(tr)}
  return g}}
function tortoise(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const sh=S(o.shell,0,.22*s,0,.3*s,.22*s,.36*s);b.add(sh);for(let i=0;i<7;i++){const a=i*.9;b.add(S(dk(o.shell,.8),Math.cos(a)*.18*s,.33*s+Math.sin(i)*.03*s,Math.sin(a)*.22*s,.08*s,.03*s,.08*s))}
  const hd=G();hd.position.set(0,.18*s,.38*s);b.add(seg(o.skin,[0,.14*s,.28*s],[0,.18*s,.38*s],.06*s));hd.add(S(o.skin,0,0,.04*s,.07*s,.06*s,.08*s));for(const sd of[-1,1])hd.add(eye(sd*.045*s,.02*s,.09*s,.014*s,sd*.6));b.add(hd);
  const legs=[];for(const [x,z] of[[-1,1],[1,1],[-1,-1],[1,-1]]){const l=S(o.skin,x*.22*s,.07*s,z*.22*s,.07*s,.08*s,.07*s);b.add(l);legs.push(l)}
  g.userData.anim=(t,st)=>{legs.forEach((l,i)=>l.position.y=.07*s+(st&&st.walk?Math.max(0,Math.sin(t*3+i*1.6))*.03*s:0));hd.position.z=.38*s+Math.sin(t*.8)*.03*s;hd.rotation.x=st&&st.peck?.4:0};return g}}
function iguana(o){const base=lizard(o);return()=>{const g=base();const s=o.sz||1,b=g.children[0];for(let i=0;i<9;i++){const c=Co(o.crest||o.col,.015*s,.06*s,0,.11*s,(.2-i*.05)*s,{},4);b.add(c)}if(o.casque){b.add(Co(o.col,.05*s,.1*s,0,.12*s,.2*s,{},5))}if(o.curl){const tr=new T.Mesh(new T.TorusGeometry(.06*s,.02*s,6,10,5),mat(o.col));tr.position.set(0,.06*s,-.3*s);tr.rotation.y=Math.PI/2;b.add(tr)}return g}}
function ape(o){return()=>{const s=o.sz||1,g=G(),b=G();g.add(b);const F=o.fur;b.add(S(F,0,.55*s,0,.2*s,.26*s,.17*s));if(o.belly)b.add(S(o.belly,0,.52*s,.07*s,.14*s,.18*s,.12*s));
  const hd=G();hd.position.set(0,.9*s,.04*s);b.add(hd);hd.add(S(F,0,0,0,.14*s,.13*s,.13*s));hd.add(S(o.face||'#c8a080',0,-.02*s,.09*s,.1*s,.09*s,.06*s));for(const sd of[-1,1])hd.add(eye(sd*.045*s,.02*s,.14*s,.018*s,sd*.4));if(o.nose)hd.add(S(o.nose,0,-.04*s,.17*s,.04*s,.06*s,.04*s));if(o.cheekPad)for(const sd of[-1,1])hd.add(S(o.face,sd*.15*s,0,.02*s,.06*s,.1*s,.03*s));
  const arms=[];for(const sd of[-1,1]){const a=G();a.position.set(sd*.2*s,.72*s,0);a.add(seg(F,[0,0,0],[sd*.06*s,-.48*s*(o.al||1),.06*s],.05*s));b.add(a);arms.push([a,sd])}for(const sd of[-1,1])b.add(seg(F,[sd*.1*s,.34*s,0],[sd*.12*s,0,.04*s],.06*s));if(o.tail)b.add(seg(o.tail,[0,.4*s,-.15*s],[0,.05*s,-.5*s],.03*s));
  g.userData.anim=(t,st)=>{arms.forEach(([a,sd])=>{a.rotation.x=st&&st.walk?Math.sin(t*5+(sd>0?0:Math.PI))*.5:Math.sin(t*.8)*.08;a.rotation.z=sd*.1});hd.rotation.y=Math.sin(t*.6)*.3;b.rotation.z=st&&st.walk?Math.sin(t*5)*.06:0};return g}}
function scorpion(o){return()=>{const s=o.sz||1,g=crab({col:o.col,sz:s})();const b=g.children[0];let p=[0,.07*s,-.1*s];for(let i=0;i<5;i++){const n=[0,p[1]+.06*s,p[2]-.03*s+(i>2?.05*s:0)];b.add(seg(o.col,p,n,.025*s));p=n}b.add(Co('#3a2a1a',.02*s,.06*s,p[0],p[1],p[2]+.03*s,{},4));return g}}
function cactusP(o){return()=>{const s=o.sz||1,g=G();g.add(Cy('#8a7a5a',.06*s,.08*s,(o.trunk||.2)*s,0,(o.trunk||.2)*s/2,0,{},6));let k=3;const pad=(x,y,z,r,d)=>{const p=S(o.col,x,y,z,.03*s,r*s,r*.8*s);p.rotation.y=(k=(k*7)%13)*.5;g.add(p);if(d>0)for(const sd of[-1,1])pad(x+sd*r*.7*s,y+r*1.2*s,z+sd*.05*s,r*.8,d-1)};pad(0,((o.trunk||.2)+.2)*s,0,.22,o.depth||2);if(o.fl)for(let i=0;i<4;i++)g.add(S(o.fl,(i-1.5)*.14*s,(.75+.1*(i%2))*s,0,.04*s));return g}}
function spiny(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<5;i++){const a=i*1.256;const h=(1.1+(i%2)*.4)*s;const st=seg('#8a9a6a',[0,0,0],[Math.cos(a)*.3*s,h,Math.sin(a)*.3*s],.06*s);g.add(st);for(let k=1;k<6;k++)g.add(S('#6a9a4a',Math.cos(a)*.3*s*k/6,h*k/6,Math.sin(a)*.3*s*k/6,.08*s,.02*s,.08*s))}return g}}
function raff(o){return()=>{const s=o.sz||1,g=G();for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const p=S(o.col||'#c8302a',Math.cos(a)*.22*s,.06*s,Math.sin(a)*.22*s,.16*s,.05*s,.14*s);p.rotation.y=-a;g.add(p);for(let k=0;k<3;k++)g.add(S('#f4e8d8',Math.cos(a)*(.18+k*.05)*s,.11*s,Math.sin(a)*(.18+k*.05)*s,.018*s))}g.add(Cy('#8a2a24',.12*s,.1*s,.12*s,0,.1*s,0,{},10));g.add(Cy('#3a1a14',.09*s,.09*s,.02*s,0,.17*s,0,{},10));return g}}
function pitcher(o){return()=>{const s=o.sz||1,g=G();g.add(Cy('#5a8a3a',.015*s,.015*s,.6*s,0,.3*s,0,{},5));for(let i=0;i<4;i++){const a=i*1.6;const x=Math.cos(a)*.18*s,z=Math.sin(a)*.18*s,y=(.15+i*.1)*s;g.add(Cy(o.col||'#a8c050',.05*s,.035*s,.16*s,x,y,z,{},8));g.add(S(o.lip||'#c8402a',x,y+.08*s,z,.055*s,.015*s,.055*s))}return g}}
function palmS(o){return()=>{const s=o.sz||1,g=G();g.add(seg('#8a6a48',[0,0,0],[.1*s,.9*s,0],.05*s));for(let i=0;i<(o.fan?9:7);i++){const a=i/(o.fan?9:7)*(o.fan?Math.PI:Math.PI*2);const f=Co(o.leaf||'#4a9a3a',.07*s,.6*s,.1*s+Math.cos(a)*.25*s,(o.fan?1.1+Math.sin(a)*.3:.9)*s,o.fan?0:Math.sin(a)*.25*s,{},4);if(o.fan){f.rotation.z=Math.PI/2-a}else{f.rotation.z=Math.cos(a)*1.9;f.rotation.x=-Math.sin(a)*1.9}f.scale.z=.25;g.add(f)}if(o.fruit)for(let i=0;i<4;i++)g.add(S(o.fruit,.1*s+Math.cos(i*1.6)*.06*s,.84*s,Math.sin(i*1.6)*.06*s,.05*s));return g}}
const seaT=()=>{const g=B.seaTurtle?B.seaTurtle():tortoise({shell:'#6a7a4a',skin:'#8a9a6a'})();g.scale.setScalar(.8);return g};
/* ---------- 사하라 사막 ---------- */
const SAA=[
 {id:'dromedary',n:'단봉낙타',r:'paddy',beh:'walk',m:mammalY({fur:'#d8b080',sz:3,ll:2,nh:2.2,bl:1,sn:1.4,ear:'round',tail:'short',hump:1}),time:'any',cnt:3,shy:0,f:['혹 속에는 물이 아니라 지방이 들어 있어요. 먹이가 없을 때 에너지로 써요.','긴 속눈썹과 여닫을 수 있는 콧구멍으로 모래바람을 막아요.','한 번에 100리터가 넘는 물을 마실 수 있어요.']},
 {id:'fennec',n:'사막여우',r:'paddy',beh:'walk',m:mammalX({fur:'#f0d8a8',belly:'#f8f0e0',sz:.9,ll:.8,bl:.9,el:2.4,tail:'bush',tailc:'#e8c890'}),time:'night',cnt:3,shy:1,f:['몸에 비해 아주 큰 귀로 몸의 열을 밖으로 내보내요.','큰 귀로 모래 밑에서 움직이는 벌레 소리도 들어요.','발바닥에 털이 나 있어서 뜨거운 모래 위도 걸을 수 있어요.']},
 {id:'viper',n:'사막뿔살무사',r:'val',beh:'walk',m:snake({col:'#d8b888',col2:'#a8885a',sz:1.4}),time:'night',cnt:2,shy:0,f:['모래 속에 몸을 묻고 눈과 뿔만 내놓고 숨어요.','몸을 옆으로 S자로 비틀며 미끄러지듯 움직여요.','눈 위에 작은 뿔 같은 비늘이 있어요. 독이 있으니 가까이 가면 안 돼요.']},
 {id:'scorpion',n:'사막전갈',r:'val',beh:'walk',m:scorpion({col:'#d8c070',sz:1.5}),time:'night',cnt:3,shy:0,f:['자외선을 비추면 몸이 푸르스름하게 빛나요.','밤에 나와서 사냥해요.','독이 강한 전갈도 있어서 절대 만지면 안 돼요.']},
 {id:'jerboa',n:'날쥐(저보아)',r:'paddy',beh:'hop',m:mammalX({fur:'#e0c090',belly:'#f8f0e0',sz:.7,ll:1.4,bl:.7,el:1.8,tail:'long'}),time:'night',cnt:4,shy:1,f:['캥거루처럼 긴 뒷다리로 깡충깡충 뛰어요.','물을 거의 마시지 않고 먹이에서 물을 얻어요.','낮에는 시원한 굴 속에서 자요.']},
 {id:'locust',n:'사막메뚜기',r:'paddy',beh:'hop',insect:1,m:insect({type:'hopper',col:'#d8b040',sz:2}),time:'day',cnt:5,shy:1,f:['먹이가 부족해지면 모여서 거대한 떼를 이뤄요.','떼를 지으면 몸 색깔과 행동이 바뀌어요.','하루에 자기 몸무게만큼 먹어요.']},
 {id:'addax',n:'아닥스',r:'mtn',beh:'walk',m:mammalY({fur:'#f0ead8',sz:2.1,ll:1.4,nh:1.3,el:1,tail:'short',antler:1}),time:'any',cnt:2,shy:1,f:['사막에 아주 잘 적응한 영양으로, 물을 거의 마시지 않아요.','나선형으로 꼬인 긴 뿔이 있어요.','야생에 아주 조금밖에 남지 않은 멸종위기 동물이에요.']},
 {id:'sandgrouse',n:'사막꿩',r:'flat',beh:'hop',m:bird({body:'#c8a878',belly:'#b89868',head:'#d8b888',cheek:'#e8c040',wing:'#a88a5a',tail:'#a88a5a',sz:1.4}),time:'day',cnt:4,shy:1,f:['아빠 새가 가슴 깃털을 물에 적셔서 멀리 있는 새끼에게 물을 날라 줘요.','해 뜰 무렵 무리 지어 물을 마시러 와요.','모래색 깃털이라 땅에 앉으면 잘 안 보여요.']},
 {id:'dama',n:'다마가젤',r:'paddy',beh:'walk',m:mammalX({fur:'#c8784a',belly:'#f8f8f4',rump:'#ffffff',sz:1.9,ll:1.6,nh:1.6,bl:.9,el:1.1,tail:'short',antler:1}),time:'day',cnt:2,shy:1,f:['엉덩이와 배가 하얀 아름다운 가젤이에요.','아주 빠르게 달려요.','멸종 위기에 놓여 있어서 보호가 필요해요.']},
 {id:'silverant',n:'사하라은개미',r:'flat',beh:'walk',insect:1,m:insect({col:'#d8dce0',col2:'#b8bcc0',sz:1.3}),time:'day',cnt:4,shy:0,f:['은빛 털이 햇빛을 반사해서 아주 뜨거운 한낮에도 돌아다녀요.','1초에 자기 몸길이의 100배 가까이 달려요.','더위에 지쳐 쓰러진 곤충을 찾아 먹어요.']}
];
const SAP=[
 {id:'datepalm',n:'대추야자',r:'home',m:palmS({fruit:'#a8602a'}),f:['오아시스 사람들의 소중한 먹을거리인 대추야자 열매가 열려요.','뿌리가 땅속 깊은 물까지 내려가요.','수천 년 전부터 사람이 길러 온 나무예요.']},
 {id:'jericho',n:'부활초',r:'paddy',m:moss({col:'#a8946a'}),f:['마르면 공처럼 오그라들었다가, 비가 오면 다시 펼쳐져요.','그래서 ‘부활초’라고 불려요.','펼쳐질 때 씨앗이 빗물을 타고 퍼져요.']},
 {id:'colocynth',n:'콜로신스',r:'val',m:bush({col:'#7a9a4a',dot:'#e8d040',dn:6,ds:1.6}),f:['사막에서 자라는 수박 친척으로, 동그란 열매가 달려요.','열매는 아주 써서 먹을 수 없어요.','뿌리가 깊어서 메마른 땅에서도 자라요.']},
 {id:'desertacacia',n:'사막아카시아',r:'mtn',m:umbrella({leaf:'#9aa850'}),f:['뿌리를 땅속 아주 깊이 뻗어서 물을 찾아요.','낙타가 잎과 꼬투리를 즐겨 먹어요.','가시가 많아요.']},
 {id:'drinn',n:'드린풀',r:'paddy',m:tuft({col:'#c8c080',h:.5,n:12}),f:['모래 언덕에 자라며 바람에 날리는 모래를 붙잡아요.','뿌리가 아주 길게 퍼져요.','낙타의 먹이가 돼요.']},
 {id:'tamarisk',n:'타마리스크',r:'val',m:shrubBloom({col:'#f0a0c0',leaf:'#8aa878',n:16,fs:.8}),f:['짠 땅에서도 잘 자라고, 잎으로 소금을 밖으로 내보내요.','분홍빛 작은 꽃이 솔처럼 피어요.','뿌리가 깊어서 땅속의 물을 찾아요.']}
];
const SAF=[
 {id:'aphanius',n:'사막송사리',w:'pond',m:fish({col:'#8a9aa8',belly:'#e8ecf0',stripe:'#4a5a6a',sz:1}),f:'아주 짜거나 따뜻한 물에서도 살 수 있는 작은 물고기예요.'},
 {id:'tilapiaO',n:'오아시스틸라피아',w:'creek',m:fish({col:'#8a9a7a',belly:'#d8e0c8',deep:1.3,sz:1.4}),f:'사막 한가운데 오아시스 연못에서도 사는 튼튼한 물고기예요.'},
 {id:'sardine',n:'정어리',w:'sea',m:fish({col:'#5a7a9a',belly:'#f0f4f8',deep:.7,sz:1.1}),f:'수많은 정어리가 무리 지어 바다를 헤엄쳐요.'}
];
/* ---------- 갈라파고스 제도 ---------- */
const GAA=[
 {id:'gtortoise',n:'갈라파고스코끼리거북',r:'paddy',beh:'walk',m:tortoise({shell:'#5a5446',skin:'#6a6458',sz:2.4}),time:'any',cnt:3,shy:0,f:['100년 넘게 사는 거북이에요.','섬마다 등딱지 모양이 조금씩 달라요. 이 사실이 다윈에게 큰 생각거리를 주었어요.','물 없이도 아주 오래 버틸 수 있어요.']},
 {id:'mariguana',n:'바다이구아나',r:'flat',beh:'walk',m:iguana({col:'#2e2e2a',crest:'#3a3a34',sz:2.2}),time:'any',cnt:5,shy:0,f:['세상에서 유일하게 바다에서 먹이를 찾는 도마뱀이에요.','코로 ‘퓩!’ 하고 짠 소금물을 내뿜어요.','차가운 바다에서 나오면 검은 몸으로 햇볕을 쬐어 몸을 데워요.']},
 {id:'landiguana',n:'갈라파고스육지이구아나',r:'paddy',beh:'walk',m:iguana({col:'#d8a840',crest:'#c88a30',sz:2.4}),time:'day',cnt:3,shy:0,f:['선인장 열매와 잎을 가시째 먹어요.','노란빛 몸을 가졌어요.','굴을 파서 그늘에서 쉬어요.']},
 {id:'bfbooby',n:'푸른발부비새',r:'flat',beh:'hop',m:bird({body:'#a8988a',belly:'#f8f8f4',head:'#c8b8a8',wing:'#7a6a5a',tail:'#7a6a5a',beak:'#6a7a8a',bl:1.4,sz:1.8,leg:'#3ab0e0'}),time:'day',cnt:4,shy:0,f:['발이 파랄수록 건강하다는 뜻이에요.','수컷은 파란 발을 번쩍번쩍 들어 올리며 춤을 춰요.','바다로 다이빙해서 물고기를 잡아요.']},
 {id:'sealion',n:'갈라파고스바다사자',r:'flat',beh:'mud',m:seal({col:'#8a6a50',snc:'#a88a6a',sz:2.4}),time:'any',cnt:4,shy:0,f:['사람을 무서워하지 않고 해변에서 낮잠을 자요.','새끼는 엄마 목소리를 듣고 엄마를 찾아요.','바다에서 재빠르게 물고기를 사냥해요.']},
 {id:'finch',n:'다윈핀치',r:'home',beh:'hop',flock:1,m:bird({body:'#3a3430',belly:'#5a524a',head:'#2a2420',wing:'#3a3430',tail:'#2a2420',beak:'#2a2420',bw:1.6,bl:.8,sz:1}),time:'day',cnt:6,shy:1,f:['섬마다 부리 모양이 다르게 진화했어요.','부리 모양에 따라 씨앗, 곤충, 선인장 꽃처럼 먹는 것이 달라요.','‘진화’를 알게 해 준 유명한 새예요.']},
 {id:'gpenguin',n:'갈라파고스펭귄',r:'flat',beh:'walk',m:penguin({ring:1,beak:'#2a2420',sz:1.1}),time:'any',cnt:4,shy:0,f:['적도 근처에 사는 유일한 펭귄이에요.','차가운 바닷물이 흘러와서 이곳에서도 살 수 있어요.','펭귄 중에서 몸집이 작은 편이에요.']},
 {id:'frigate',n:'큰군함조',r:'val',beh:'fly',m:bird({body:'#1e1e22',belly:'#1e1e22',head:'#1e1e22',cheek:'#e8302a',wing:'#1e1e22',tail:'#1e1e22',tl:2,beak:'#4a4a50',bl:1.6,sz:2,flap:6}),time:'day',cnt:3,shy:0,f:['수컷은 목의 빨간 주머니를 풍선처럼 부풀려 짝을 불러요.','다른 새를 쫓아가서 먹이를 빼앗기도 해요.','날개가 커서 몇 주 동안 바다 위를 날 수 있어요.']},
 {id:'sallycrab',n:'붉은바위게',r:'flat',beh:'mud',m:crab({col:'#e8402a',claw:'#f08a3a',sz:1.7}),time:'any',cnt:6,shy:1,f:['빨강, 주황, 파랑으로 알록달록한 게예요.','바위 위를 재빠르게 달려요.','바다이구아나 몸의 진드기를 떼어 먹기도 해요.']},
 {id:'lavalizard',n:'용암도마뱀',r:'mtn',beh:'walk',m:lizard({col:'#6a6a5a',band:'#4a4a3a',sz:1.2}),time:'day',cnt:4,shy:0,f:['수컷은 팔굽혀펴기 같은 몸짓으로 자기 영역을 알려요.','검은 용암 바위 위에서 지내요.','암컷은 목이 빨개요.']}
];
const GAP=[
 {id:'opuntia',n:'오푼티아선인장',r:'paddy',m:cactusP({col:'#6a9a4a',trunk:.6,depth:2,fl:'#f2d040'}),f:['섬에 따라 나무처럼 키가 크게 자라는 선인장이에요.','거북이 닿지 못하도록 키가 커졌다는 설이 있어요.','이구아나와 거북의 소중한 먹이예요.']},
 {id:'scalesia',n:'스칼레시아',r:'val',m:sapling({leaf:'#5a9a4a'}),f:['데이지와 같은 집안 식물인데 나무처럼 자라요.','갈라파고스에만 사는 고유종이에요.','고지대에서 숲을 이뤄요.']},
 {id:'lavacactus',n:'용암선인장',r:'mtn',m:tuft({col:'#a8b878',h:.3,n:9}),f:['굳은 용암 위에 가장 먼저 자라는 식물 중 하나예요.','강한 햇볕에 끝부분이 노랗게 보이기도 해요.','갈라파고스에만 자라요.']},
 {id:'mangroveG',n:'붉은맹그로브',r:'flat',m:sapling({leaf:'#4a8a4a'}),f:['짠 바닷물에서도 자라요.','새끼 물고기와 게의 보금자리가 돼요.','펠리컨과 군함조가 둥지를 틀어요.']},
 {id:'gtomato',n:'갈라파고스토마토',r:'home',m:bush({col:'#6a9a4a',dot:'#f08a2a',dn:9}),f:['아주 작은 주황빛 토마토가 열려요.','바다 가까운 짠 땅에서도 자라요.','거북이 열매를 먹고 씨앗을 퍼뜨려 줘요.']},
 {id:'palosanto',n:'팔로산토',r:'mtn',m:sapling({leaf:'#a8a898',trunk:'#c8c4b8'}),f:['이름은 ‘성스러운 나무’라는 뜻이에요.','비가 오기 전까지 잎 없이 잿빛으로 서 있어요.','나무에서 향기로운 냄새가 나요.']}
];
const GAF=[
 {id:'surgeon',n:'노랑꼬리쥐돔',w:'sea',m:fish({col:'#4a5a6a',belly:'#6a7a8a',fin:'#f2d040',deep:1.4,sz:1.4}),f:'꼬리 옆에 칼처럼 날카로운 가시가 있어요.'},
 {id:'mulletG',n:'숭어',w:'creek',m:fish({col:'#7a8a9a',belly:'#f0f0f0',sz:1.6}),f:'물 위로 힘차게 뛰어오르는 물고기예요.'},
 {id:'killiG',n:'송사리',w:'pond',m:fish({col:'#a8b0a0',belly:'#e8ece0',sz:.9}),f:'작은 웅덩이에서도 사는 튼튼한 물고기예요.'}
];
/* ---------- 히말라야 고산 ---------- */
const HIA=[
 {id:'snowleopard',n:'눈표범',r:'mtn',beh:'walk',m:mammalX({fur:'#d8d4c8',belly:'#f4f2ea',sz:2,ll:1,bl:1.2,ear:'round',tail:'long',tailc:'#c8c4b8',mark:spots('#5a5a5a',30,.03)}),time:'any',cnt:2,shy:1,f:['굵고 긴 꼬리를 목도리처럼 감아 추위를 견뎌요.','바위 사이를 아주 멀리 뛰어넘어요.','모습을 좀처럼 드러내지 않아서 ‘산의 유령’이라고 불려요.']},
 {id:'yak',n:'야크',r:'paddy',beh:'walk',m:mammalY({fur:'#2a2420',sz:2.8,ll:1,bl:1.1,bw:1.2,horn:'#e8e0d0',tail:'bush',shag:'#1e1a16'}),time:'any',cnt:4,shy:0,f:['두껍고 긴 털 덕분에 아주 추운 고산에서도 살아요.','높은 산은 공기 속 산소가 적은데, 야크는 그래도 잘 숨 쉬어요.','산골 사람들의 짐을 나르고 털과 젖을 나눠 줘요.']},
 {id:'redpanda',n:'레서판다',r:'val',beh:'perch',m:mammalY({fur:'#c8582a',belly:'#2a1e1a',face:'#f4ece0',sz:1.2,ll:.8,bl:1,ear:'round',earc:'#f4ece0',ringTail:'#8a3a1a',tail:'short'}),time:'any',cnt:3,shy:1,f:['줄무늬 꼬리로 균형을 잡고, 추울 때는 몸에 감아요.','주로 대나무 잎을 먹어요.','‘판다’라는 이름이 먼저 붙은 건 바로 레서판다예요.']},
 {id:'tahr',n:'히말라야타르',r:'mtn',beh:'walk',m:mammalY({fur:'#8a6a4a',sz:1.9,ll:1.1,bl:1,el:.9,horn:'#5a5040',tail:'short',shag:'#6a5038'}),time:'day',cnt:3,shy:1,f:['가파른 바위 절벽을 자유롭게 오르내려요.','수컷은 겨울에 사자 갈기 같은 긴 털이 나요.','발굽이 고무처럼 바위를 꽉 붙잡아요.']},
 {id:'monal',n:'히말라야모나울',r:'val',beh:'hop',m:bird({body:'#3a6ad8',belly:'#1e1a18',head:'#2aa87a',cap:'#8a3ad8',crest:'#2aa87a',wing:'#c8402a',wbar:'#3ab0a8',tail:'#d8702a',tl:1.6,sz:2}),time:'day',cnt:3,shy:1,f:['무지갯빛으로 반짝이는 깃털을 가진 꿩이에요.','네팔의 나라새예요.','부리로 땅을 파서 뿌리와 벌레를 찾아요.']},
 {id:'lammergeier',n:'수염수리',r:'mtn',beh:'fly',m:bird({body:'#e8a060',belly:'#f0b070',head:'#f4e8d8',cheek:'#1e1a18',wing:'#4a4a4a',tail:'#4a4a4a',tl:1.8,beak:'#4a4038',bl:1.4,sz:2.6,flap:5}),time:'day',cnt:2,shy:0,f:['뼈를 높은 곳에서 떨어뜨려 깨뜨린 뒤 골수를 먹어요.','먹이의 대부분이 뼈예요.','붉은 흙에 몸을 비벼서 깃털을 주황빛으로 물들여요.']},
 {id:'marmotH',n:'히말라야마멋',r:'paddy',beh:'walk',m:mammalX({fur:'#c8984a',belly:'#e8c890',sz:1.2,ll:.6,bl:1,ear:'round',tail:'short'}),time:'day',cnt:4,season:[0,1,2],shy:1,f:['겨울에는 굴 속에서 깊은 겨울잠을 자요.','위험하면 휘파람 같은 소리로 친구들에게 알려요.','고산 초원에 굴을 파고 가족이 함께 살아요.']},
 {id:'muskdeer',n:'사향노루',r:'val',beh:'walk',m:mammalX({fur:'#6a5444',sz:1.5,ll:1.1,bl:.9,el:1.2,tail:'short',mark:(b,s,ll)=>{for(const sd of[-1,1]){const t=Co('#f4efe2',.012*s,.1*s,sd*.03*s,ll+.2*s,.36*s,{},5);t.rotation.x=Math.PI;b.add(t)}}}),time:'night',cnt:2,shy:1,f:['수컷은 뿔 대신 송곳니가 길게 자라요.','몸에서 나는 향 때문에 사냥을 많이 당해서 멸종위기예요.','혼자서 조용히 숲에 살아요.']},
 {id:'apollo',n:'아폴로모시나비',r:'paddy',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#f4f2ea',col2:'#e8e4d8',spot:'#e8402a',sz:2}),time:'day',cnt:3,season:[1],shy:0,f:['높은 산에 사는 하얀 나비예요.','날개의 빨간 동그라미 무늬가 특징이에요.','추위를 견디려고 몸에 털이 많아요.']},
 {id:'tibetfox',n:'티베트모래여우',r:'paddy',beh:'walk',m:mammalX({fur:'#c8985a',belly:'#e8e0d0',sz:1.3,ll:.8,bl:1,hw:1.3,el:.7,tail:'bush',tailc:'#d8d0c0'}),time:'day',cnt:2,shy:1,f:['얼굴이 네모나게 생긴 여우예요.','우는토끼를 주로 사냥해요.','아주 높은 고원에 살아요.']}
];
const HIP=[
 {id:'bluepoppy',n:'히말라야푸른양귀비',r:'paddy',m:flower({petal:'#6aa8f0',center:'#f2d040',pn:5,pr:1.2,pw:1.3,h:.45,n:3}),f:['보기 드문 하늘색 양귀비예요.','높은 산의 서늘한 곳에서 자라요.','꽃잎이 얇은 비단 같아요.']},
 {id:'rhodo',n:'랄리구라스',r:'val',m:shrubBloom({col:'#e8302a',leaf:'#3a6a3a',n:16,fs:1.2}),f:['네팔의 나라꽃이에요. 우리말로는 만병초 집안이에요.','봄이면 산을 빨갛게 물들여요.','키가 큰 나무로 자라기도 해요.']},
 {id:'edelweiss',n:'에델바이스',r:'mtn',m:flower({petal:'#f4f2ea',center:'#e8e0a0',pn:8,pr:1,pw:.8,h:.12,n:4,face:1}),f:['하얀 솜털이 강한 햇빛과 추위를 막아 줘요.','높은 산 바위틈에서 자라요.','별 모양 꽃처럼 보여요.']},
 {id:'hbirch',n:'히말라야자작나무',r:'val',m:sapling({leaf:'#8ab050',trunk:'#f4f0e8'}),f:['하얀 껍질이 종이처럼 얇게 벗겨져요.','옛날에는 이 껍질에 글을 썼어요.','아주 높은 곳까지 자라는 나무예요.']},
 {id:'cordyceps',n:'동충하초',r:'mtn',m:mush({cap:'#a8784a',stem:'#c8985a',n:4,sz:.8}),f:['‘겨울에는 벌레, 여름에는 풀’이라는 뜻의 이름이에요.','땅속 애벌레 몸에서 버섯이 자라 나와요.','아주 높은 초원에서만 자라요.']},
 {id:'snowlotus',n:'설련화',r:'mtn',m:moss({col:'#e8e4f0'}),f:['솜털 이불을 덮은 듯 꽃을 감싸서 추위를 막아요.','눈 덮인 높은 바위 지대에서 자라요.','아주 천천히 자라요.']}
];
const HIF=[
 {id:'snowtrout',n:'눈송어',w:'creek',m:fish({col:'#8a9a7a',belly:'#e0e4d0',sz:1.5}),f:'빙하가 녹은 차가운 강물에 살아요.'},
 {id:'mahseer',n:'골든마시어',w:'pond',m:fish({col:'#d8a840',belly:'#f4e0a0',deep:1.2,sz:2.2}),f:'힘이 아주 세서 ‘강의 호랑이’라고 불려요.'},
 {id:'loachH',n:'고산미꾸리',w:'sea',m:fish({col:'#8a7a5a',belly:'#c8b898',deep:.6,sz:1.2}),f:'높은 산의 차가운 물에 적응한 작은 물고기예요.'}
];
/* ---------- 마다가스카르 ---------- */
const MGA=[
 {id:'ringtail',n:'알락꼬리여우원숭이',r:'paddy',beh:'walk',m:mammalY({fur:'#a8a4a0',belly:'#f4f2ea',face:'#f4f2ea',snc:'#2a2420',sz:1.3,ll:.9,bl:1,el:1,ringTail:'#1e1a18',tail:'short'}),time:'day',cnt:5,shy:1,f:['줄무늬 꼬리를 높이 들고 무리를 지어 다녀요.','아침이면 두 팔을 벌리고 앉아 햇볕을 쬐어요.','마다가스카르에만 사는 고유종이에요.']},
 {id:'sifaka',n:'시파카',r:'val',beh:'perch',m:ape({fur:'#f4f2ea',face:'#1e1a18',sz:1.3,al:1.2,tail:'#f4f2ea'}),time:'day',cnt:3,shy:1,f:['땅에서는 옆으로 깡충깡충 춤추듯 뛰어다녀요.','나무 사이를 10미터 가까이 뛰어넘어요.','하얀 털이 보송보송해요.']},
 {id:'ayeaye',n:'아이아이',r:'val',beh:'perch',m:mammalX({fur:'#2a2420',sz:1.1,ll:.8,bl:.9,el:2.2,earc:'#3a2a24',tail:'bush'}),time:'night',cnt:2,shy:0,f:['길고 가느다란 가운뎃손가락으로 나무를 두드려 속에 있는 벌레를 찾아요.','밤에 활동해요.','앞니가 평생 자라요.']},
 {id:'chameleon',n:'팬서카멜레온',r:'paddy',beh:'perch',m:iguana({col:'#3ab87a',crest:'#e8603a',casque:1,curl:1,sz:1.5}),time:'day',cnt:3,shy:0,f:['기분과 온도에 따라 몸 색깔이 바뀌어요.','두 눈을 따로따로 굴려서 사방을 봐요.','혀를 몸길이보다 길게 쏘아 벌레를 잡아요.']},
 {id:'fossa',n:'포사',r:'mtn',beh:'walk',m:mammalX({fur:'#a8784a',sz:1.7,ll:.9,bl:1.3,ear:'round',tail:'long'}),time:'any',cnt:2,shy:1,f:['마다가스카르에서 가장 큰 육식 동물이에요.','고양이를 닮았지만 몽구스와 더 가까운 친척이에요.','나무를 아주 잘 타요.']},
 {id:'tenrec',n:'줄무늬텐렉',r:'home',beh:'walk',m:mammalY({fur:'#2a2420',belly:'#e8c040',sz:.8,ll:.5,bl:.9,ear:'round',tail:'short',spines:'#f2c040'}),time:'any',cnt:3,shy:1,f:['고슴도치처럼 가시가 있지만 고슴도치와는 다른 동물이에요.','등의 가시를 비벼 소리를 내서 친구와 이야기해요.','마다가스카르에만 살아요.']},
 {id:'tomatofrog',n:'토마토개구리',r:'val',beh:'hop',m:frogX({col:'#e8502a',leg:'#c8402a',sz:1.8}),time:'night',cnt:3,shy:0,f:['몸이 토마토처럼 빨개요.','위험하면 몸을 부풀리고 끈끈한 물질을 내요.','연못이나 늪 근처에 살아요.']},
 {id:'cometmoth',n:'혜성나방',r:'val',beh:'fly',insect:1,m:()=>{const g=insect({type:'butterfly',col:'#f2d040',col2:'#e8b030',spot:'#c8502a',sz:2.4})();for(const sd of[-1,1])g.add(seg('#f2d040',[sd*.08,.35,-.15],[sd*.15,.3,-.7],.02));return g},time:'night',cnt:2,shy:0,f:['꼬리 날개가 길게 늘어진 아주 큰 나방이에요.','어른 나방은 입이 없어서 아무것도 먹지 않아요.','며칠밖에 살지 못해요.']},
 {id:'giraffeweevil',n:'기린목바구미',r:'paddy',beh:'perch',low:1,insect:1,m:()=>{const g=insect({col:'#c8302a',col2:'#1e1a18',sz:1.8})();g.add(seg('#1e1a18',[0,.12,.15],[0,.38,.28],.025));g.add(S('#1e1a18',0,.4,.3,.04));return g},time:'day',cnt:3,shy:0,f:['수컷의 목이 아주 길어서 기린 같아요.','긴 목으로 다른 수컷과 힘을 겨뤄요.','잎을 돌돌 말아서 그 안에 알을 넣어요.']},
 {id:'vanga',n:'헬멧뱅가',r:'val',beh:'perch',m:bird({body:'#1e1a18',belly:'#1e1a18',head:'#1e1a18',wing:'#8a3a2a',tail:'#1e1a18',beak:'#3a7ad8',bl:1.8,bw:2,sz:1.6}),time:'day',cnt:2,shy:1,f:['커다란 파란 부리를 가진 새예요.','마다가스카르 열대우림에만 살아요.','도마뱀과 개구리를 잡아먹어요.']}
];
const MGP=[
 {id:'gbaobab',n:'그랑디디에바오바브',r:'paddy',m:baobab({leaf:'#7aa060'}),f:['바오바브나무 아홉 종 가운데 여섯 종이 마다가스카르에만 살아요.','‘바오바브 거리’에는 이 나무들이 줄지어 서 있어요.','굵은 줄기에 물을 저장해요.']},
 {id:'travelers',n:'여행자나무',r:'home',m:palmS({fan:1,leaf:'#3a8a3a'}),f:['부채처럼 펼쳐진 커다란 잎이 멋진 나무예요.','잎자루에 빗물이 고여서, 목마른 여행자가 마셨다는 이야기에서 이름이 생겼어요.','마다가스카르를 상징하는 식물이에요.']},
 {id:'periwinkle',n:'마다가스카르일일초',r:'val',m:flower({petal:'#f080b8',center:'#c8304a',pn:5,pr:1.1,pw:1.2,h:.25,n:4,face:1}),f:['이 꽃에서 어린이 백혈병을 치료하는 약 성분을 찾아냈어요.','1년 내내 분홍 꽃을 피워요.','마다가스카르가 고향이에요.']},
 {id:'octopustree',n:'문어나무',r:'mtn',m:spiny({}),f:['가시가 빽빽한 줄기가 문어 다리처럼 하늘로 뻗어요.','마다가스카르 남쪽의 가시 숲에서만 자라요.','잎이 작아서 물을 아껴 써요.']},
 {id:'vanilla',n:'바닐라',r:'val',m:flower({petal:'#f4ecc0',center:'#e8d080',pn:6,pr:1.2,pw:.9,h:.6,n:2,leaf:'#4a8a3a'}),f:['바닐라는 난초의 열매예요.','꽃이 하루만 피어서, 사람이 꽃마다 하나하나 꽃가루를 옮겨 줘요.','마다가스카르는 바닐라를 가장 많이 기르는 곳이에요.']},
 {id:'pachypodium',n:'코끼리발',r:'mtn',m:cone({col:'#f2d040',stem:'#b8a888',leaf:'#5a8a4a',h:.7}),f:['통통한 줄기에 물을 저장해요.','줄기에 가시가 많아요.','노란 꽃이 피어요.']}
];
const MGF=[
 {id:'mgrainbow',n:'마다가스카르무지개고기',w:'creek',m:fish({col:'#a8c0d0',belly:'#f0f4f8',fin:'#e8603a',sz:1.1}),f:'마다가스카르에만 사는 고유종으로, 지느러미가 붉게 빛나요.'},
 {id:'mgcichlid',n:'마다가스카르시클리드',w:'pond',m:fish({col:'#5a6a5a',belly:'#a8b098',stripe:'#3a4a3a',deep:1.3,sz:1.4}),f:'마다가스카르의 강과 호수에만 사는 물고기예요.'},
 {id:'trigger',n:'쥐치(트리거피시)',w:'sea',m:fish({col:'#3a5a8a',belly:'#f2d040',stripe:'#1e2a4a',deep:1.5,sz:1.5}),f:'단단한 이빨로 성게까지 부숴 먹어요.'}
];
/* ---------- 몽골 초원 ---------- */
const MNA=[
 {id:'takhi',n:'프르제발스키말',r:'paddy',beh:'walk',m:mammalX({fur:'#c89a60',belly:'#f0e0c0',snc:'#f4ecd8',sz:2.4,ll:1.6,nh:1.6,bl:1,el:1,tail:'long',tailc:'#3a2a1e',mark:(b,s,ll)=>{for(let i=0;i<6;i++)b.add(Co('#3a2a1e',.03*s,.06*s,0,ll+.3*s+i*.03*s,.18*s+i*.025*s,{},4))}}),time:'any',cnt:4,shy:1,f:['길들여진 적이 없는 야생말이에요. 몽골 사람들은 ‘타히’라고 불러요.','야생에서 사라졌다가 사람들의 노력으로 다시 초원에 돌아왔어요.','갈기가 짧고 위로 곧게 서 있어요.']},
 {id:'bactrian',n:'쌍봉낙타',r:'flat',beh:'walk',m:mammalY({fur:'#a87a4a',sz:3,ll:1.8,nh:2,bl:1.1,sn:1.4,ear:'round',tail:'short',hump:2,shag:'#8a5a34'}),time:'any',cnt:3,shy:0,f:['등에 혹이 두 개예요.','영하 40도의 겨울과 뜨거운 여름을 모두 견뎌요.','고비 사막에는 야생 쌍봉낙타가 아주 조금 남아 있어요.']},
 {id:'mgazelle',n:'몽골가젤',r:'paddy',beh:'walk',m:mammalX({fur:'#d8b080',belly:'#f8f4ec',rump:'#ffffff',sz:1.7,ll:1.5,nh:1.5,bl:.9,el:1,tail:'short',antler:1}),time:'day',cnt:5,shy:1,f:['수만 마리가 무리 지어 초원을 이동해요.','시속 60킬로미터가 넘게 달려요.','수컷은 짝짓기 철에 목이 불룩하게 부풀어요.']},
 {id:'goldeneagle',n:'검독수리',r:'mtn',beh:'fly',m:bird({body:'#5a3a24',belly:'#6a4a2e',head:'#c8984a',wing:'#4a3020',tail:'#4a3020',beak:'#3a3028',bl:1.3,bd:.3,sz:2.6,flap:5}),time:'day',cnt:2,shy:0,f:['몽골의 카자흐족은 검독수리와 함께 사냥하는 전통이 있어요.','아주 멀리 있는 토끼도 볼 수 있는 좋은 눈을 가졌어요.','높은 절벽에 커다란 둥지를 지어요.']},
 {id:'manul',n:'마눌들고양이',r:'mtn',beh:'walk',m:mammalX({fur:'#a8a098',belly:'#d8d0c8',sz:1.3,ll:.7,bl:1,bw:1.2,hw:1.2,ear:'round',tail:'bush',mark:stripes('#5a5048',2)}),time:'any',cnt:2,shy:1,f:['털이 아주 길고 빽빽해서 통통해 보여요.','다른 고양이와 달리 눈동자가 동그래요.','바위 틈에 숨어서 우는토끼를 사냥해요.']},
 {id:'pika',n:'우는토끼',r:'paddy',beh:'walk',m:mammalX({fur:'#a8906a',belly:'#e8dcc8',sz:.7,ll:.5,bl:.8,ear:'round',tail:'short'}),time:'day',cnt:6,shy:1,f:['겨울을 대비해 풀을 모아서 ‘건초 더미’를 만들어요.','위험하면 짧게 “삑!” 울어서 알려요.','토끼의 친척이지만 귀가 동그랗고 작아요.']},
 {id:'marmotM',n:'몽골마멋',r:'paddy',beh:'walk',m:mammalX({fur:'#a8885a',belly:'#d8c098',sz:1.2,ll:.6,bl:1,ear:'round',tail:'short'}),time:'day',cnt:4,season:[0,1,2],shy:1,f:['겨울에는 굴 속에서 반년 가까이 겨울잠을 자요.','가족이 함께 커다란 굴을 파고 살아요.','뒷발로 서서 주변을 살피는 보초를 세워요.']},
 {id:'demoiselle',n:'쇠재두루미',r:'val',beh:'wade',m:bird({body:'#a8acb4',belly:'#1e1e22',head:'#1e1e22',cheek:'#f4f4f0',wing:'#a8acb4',tail:'#8a8e96',beak:'#c8b898',neck:2.2,ll:3.5,sz:2.1,leg:'#3a3a3a'}),time:'day',cnt:3,season:[0,1,2],shy:1,f:['히말라야 산맥을 넘어 날아가는 두루미예요.','두루미 중에서 몸집이 가장 작아요.','눈 뒤에 하얀 깃털 술이 길게 늘어져 있어요.']},
 {id:'kulan',n:'몽골야생당나귀',r:'flat',beh:'walk',m:mammalX({fur:'#d8b888',belly:'#f4ecdc',snc:'#f4ecdc',sz:2.1,ll:1.4,nh:1.4,bl:1,el:1.4,tail:'long',tailc:'#5a4a3a'}),time:'any',cnt:3,shy:1,f:['사막과 초원을 아주 빠르게 달려요.','마른 강바닥을 파서 물을 찾아내고, 그 물을 다른 동물들도 마셔요.','무리를 지어 다녀요.']},
 {id:'steppeeagle',n:'초원수리',r:'paddy',beh:'fly',m:bird({body:'#6a5040',belly:'#7a6050',head:'#6a5040',wing:'#4a3a2e',tail:'#4a3a2e',beak:'#f2c040',bl:1.2,sz:2.3,flap:5}),time:'day',cnt:2,season:[0,1,2],shy:0,f:['땅 위에 둥지를 짓는 수리예요.','우는토끼와 들쥐를 사냥해요.','겨울에는 따뜻한 남쪽으로 날아가요.']}
];
const MNP=[
 {id:'stipa',n:'나래새',r:'paddy',m:tuft({col:'#c8c890',h:.55,n:12,head:'#e8e4d0',hs:1.2}),f:['바람이 불면 초원이 바다처럼 물결쳐요.','씨앗에 긴 털이 있어서 바람을 타고 날아가요.','몽골 초원을 덮는 대표적인 풀이에요.']},
 {id:'saxaul',n:'삭사울',r:'flat',m:sapling({leaf:'#a8b088',trunk:'#8a7a6a'}),f:['고비 사막에서 자라는 키 작은 나무예요.','모래바람을 막아서 사막이 넓어지지 않게 도와요.','낙타가 즐겨 먹어요.']},
 {id:'pulsatilla',n:'할미꽃',r:'paddy',m:flower({petal:'#9a5ad8',center:'#f2d040',pn:6,pr:1,pw:1,h:.18,n:4}),f:['봄에 가장 먼저 피는 꽃 중 하나예요.','꽃과 줄기가 보송보송한 털로 덮여 있어요.','꽃이 지면 하얀 솜털 씨앗이 할머니 머리처럼 보여요.']},
 {id:'irisM',n:'붓꽃',r:'val',m:flower({petal:'#6a5ad8',center:'#f2e060',pn:6,pr:1.3,pw:.9,h:.45,n:4,leaf:'#4a8a4a'}),f:['강가 초원에 보랏빛으로 피어요.','꽃봉오리가 먹물을 머금은 붓처럼 생겼다고 붓꽃이에요.','뿌리줄기로 번져서 무리를 이뤄요.']},
 {id:'larch',n:'시베리아잎갈나무',r:'mtn',m:sapling({leaf:'#8ab048'}),f:['바늘잎인데도 가을에 노랗게 물들어 잎이 떨어져요.','추운 북쪽 숲을 대표하는 나무예요.','아주 오래 살아요.']},
 {id:'wildonion',n:'몽골부추',r:'flat',m:flower({petal:'#f4e8f0',center:'#d8c0d8',pn:10,pr:.6,pw:.5,h:.25,n:5,leaves:2}),f:['사막 초원에서 자라는 야생 부추예요.','동물들이 아주 좋아하는 먹이예요.','동그란 공 모양 꽃이 피어요.']}
];
const MNF=[
 {id:'taimen',n:'타이멘',w:'creek',m:fish({col:'#7a6a5a',belly:'#e8c0a0',fin:'#c8502a',sz:2.6}),f:'세계에서 가장 큰 연어 친척이에요.'},
 {id:'lenok',n:'레녹',w:'pond',m:fish({col:'#a8987a',belly:'#e8e0d0',sz:1.5}),f:'차갑고 맑은 강에 사는 송어 친척이에요.'},
 {id:'crucianM',n:'은붕어',w:'sea',m:fish({col:'#c8c8c0',belly:'#f0f0e8',deep:1.4,sz:1.3}),f:'초원의 호수에 사는 튼튼한 물고기예요.'}
];
/* ---------- 보르네오 열대섬 ---------- */
const BOA=[
 {id:'orangutan',n:'보르네오오랑우탄',r:'paddy',beh:'perch',m:ape({fur:'#c8602a',face:'#8a6a50',sz:2,al:1.6,cheekPad:1}),time:'day',cnt:3,shy:0,f:['‘오랑우탄’은 ‘숲의 사람’이라는 뜻이에요.','매일 밤 나뭇가지를 엮어 새 침대를 만들어 자요.','비가 오면 큰 잎을 우산처럼 써요.']},
 {id:'proboscis',n:'코주부원숭이',r:'val',beh:'perch',m:ape({fur:'#d8905a',belly:'#e8d8c0',face:'#e8b090',nose:'#e8a080',sz:1.5,al:1.1,tail:'#e8e0d0'}),time:'day',cnt:3,shy:1,f:['수컷의 코가 아주 크고 길어요. 큰 코로 소리를 크게 울려요.','헤엄을 잘 치고, 발가락 사이에 물갈퀴가 조금 있어요.','강가 숲에서 무리 지어 살아요.']},
 {id:'hornbill',n:'코뿔새',r:'paddy',beh:'perch',m:bird({body:'#1e1a18',belly:'#f4f2ea',head:'#1e1a18',wing:'#1e1a18',wbar:'#f4f2ea',tail:'#f4f2ea',beak:'#f2c040',crest:'#e8602a',bl:2.6,bw:1.8,sz:2.2}),time:'day',cnt:2,shy:1,f:['부리 위에 뿔 같은 투구가 있어요.','엄마 새가 나무 구멍에 들어가면 아빠가 입구를 진흙으로 막고 먹이를 날라 줘요.','날갯짓 소리가 아주 커요.']},
 {id:'sunbear',n:'말레이곰',r:'mtn',beh:'walk',m:mammalY({fur:'#1e1a18',snc:'#c8a070',sz:1.7,ll:.9,bl:1,ear:'round',tail:'short',chest:'#f2c040'}),time:'any',cnt:2,shy:1,f:['곰 가운데 몸집이 가장 작아요.','가슴에 노란 해 모양 무늬가 있어요.','아주 긴 혀로 꿀과 벌레를 핥아 먹어요.']},
 {id:'pygmyele',n:'보르네오피그미코끼리',r:'paddy',beh:'walk',m:mammalX({fur:'#8a8a8a',sz:3.2,ll:1.5,bl:1.1,bw:1.2,nh:.9,sn:.6,trunk:1,bigEar:1,ear:'round',tail:'long'}),time:'any',cnt:2,shy:0,f:['아시아코끼리 가운데 몸집이 가장 작은 편이에요.','귀가 크고 꼬리가 길어요.','강을 따라 숲을 이동해요.']},
 {id:'draco',n:'날도마뱀',r:'val',beh:'perch',m:lizard({col:'#8a9a6a',band:'#e8a040',sz:1.2}),time:'day',cnt:3,shy:0,f:['갈비뼈 사이의 피부를 펼쳐서 나무 사이를 날 듯이 미끄러져요.','목 밑의 노란 주머니로 신호를 보내요.','나무 위에서 개미를 잡아먹어요.']},
 {id:'birdwing',n:'라자브룩날개나비',r:'paddy',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#1e1e1e',col2:'#1e1e1e',spot:'#3ad86a',sz:2.6}),time:'day',cnt:3,shy:0,f:['검은 날개에 초록 번개 무늬가 있는 큰 나비예요.','말레이시아의 나라나비예요.','강가의 젖은 땅에서 물을 마셔요.']},
 {id:'tarsier',n:'안경원숭이',r:'val',beh:'perch',m:mammalX({fur:'#a8886a',sz:.9,ll:1.2,bl:.7,hw:1.3,ear:'round',tail:'long'}),time:'night',cnt:2,shy:0,f:['눈 한 개가 뇌만큼 커요.','고개를 거의 뒤쪽까지 돌릴 수 있어요.','밤에 곤충을 잡아먹어요.']},
 {id:'monitor',n:'물왕도마뱀',r:'val',beh:'walk',m:lizard({col:'#4a4a3a',band:'#c8b060',sz:2.8}),time:'day',cnt:2,shy:0,f:['헤엄을 아주 잘 치는 큰 도마뱀이에요.','무엇이든 잘 먹는 숲의 청소부예요.','혀를 날름거려 냄새를 맡아요.']},
 {id:'macaque',n:'게잡이원숭이',r:'flat',beh:'walk',m:ape({fur:'#a8906a',face:'#d8b090',sz:1.1,al:1,tail:'#a8906a'}),time:'day',cnt:4,shy:1,f:['이름은 게잡이원숭이지만 열매도 잘 먹어요.','꼬리가 몸만큼 길어요.','맹그로브 숲에서 게를 잡아먹어요.']}
];
const BOP=[
 {id:'rafflesia',n:'라플레시아',r:'paddy',m:raff({}),f:['세상에서 가장 큰 꽃 가운데 하나로, 지름이 1미터 가까이 돼요.','고기 썩는 냄새로 파리를 불러 꽃가루를 옮겨요.','잎도 줄기도 뿌리도 없이 다른 덩굴에 붙어 살아요.']},
 {id:'nepenthes',n:'벌레잡이통풀',r:'val',m:pitcher({}),f:['통 모양 잎에 빠진 벌레를 녹여 영양분으로 써요.','어떤 종은 작은 동물의 똥을 받아 영양분으로 써요.','보르네오에 특히 많은 종류가 살아요.']},
 {id:'durian',n:'두리안',r:'paddy',m:sapling({leaf:'#3a7a3a',fruit:'#a8b040'}),f:['‘과일의 왕’이라 불리지만 냄새가 아주 강해요.','열매 껍질에 굵은 가시가 있어요.','박쥐가 꽃가루를 옮겨 줘요.']},
 {id:'orchidB',n:'석회암난초',r:'mtn',m:flower({petal:'#f8f0a0',center:'#c8402a',pn:5,pr:1.2,pw:1.1,h:.3,n:3}),f:['석회암 바위틈에서 자라는 난초예요.','보르네오에는 수천 종의 난초가 살아요.','공기 중의 습기로 물을 얻어요.']},
 {id:'mangroveB',n:'맹그로브',r:'flat',m:sapling({leaf:'#3a8a4a'}),f:['짠 바닷물에서도 자라는 나무예요.','뿌리가 다리처럼 뻗어 파도를 막아 줘요.','아기 물고기와 게가 뿌리 사이에서 자라요.']},
 {id:'nipa',n:'니파야자',r:'flat',m:tuft({col:'#4a8a3a',h:1,n:8}),f:['맹그로브 숲 물가에서 자라는 야자예요.','줄기는 땅속에 있고 잎만 땅 위로 솟아요.','잎으로 지붕을 엮어요.']}
];
const BOF=[
 {id:'arowanaA',n:'아시아아로와나',w:'creek',m:fish({col:'#d8a840',belly:'#f0d890',deep:.7,sz:2.2}),f:'커다란 비늘이 반짝여서 ‘용고기’라고도 불려요.'},
 {id:'betta',n:'베타',w:'pond',m:fish({col:'#c8302a',belly:'#e8603a',fin:'#3a5ad8',sz:1}),f:'물 위의 공기를 직접 마실 수 있어서 작은 웅덩이에서도 살아요.'},
 {id:'archer',n:'물총고기',w:'sea',m:fish({col:'#e8e4d8',belly:'#f8f8f4',stripe:'#1e1a18',deep:1.2,sz:1.4}),f:'입으로 물을 쏘아서 나뭇잎 위의 벌레를 떨어뜨려 잡아요.'}
];
/* ---------- 북미 옐로스톤 ---------- */
const YSA=[
 {id:'bison',n:'아메리카들소',r:'paddy',beh:'walk',m:mammalY({fur:'#5a3a24',sz:3.2,ll:1,bl:1.1,bw:1.2,hw:1.4,horn:'#2a2420',tail:'short',hump:1,shag:'#3a2418'}),time:'any',cnt:5,shy:0,f:['북아메리카에서 가장 무거운 땅 동물이에요.','겨울에는 커다란 머리로 눈을 쓸어 내고 풀을 찾아요.','한때 거의 사라졌다가 보호 덕분에 다시 늘었어요.']},
 {id:'grizzly',n:'회색곰',r:'mtn',beh:'walk',m:mammalY({fur:'#8a6a4a',sz:2.6,ll:1,bl:1.1,ear:'round',tail:'short',hump:1}),time:'any',cnt:2,season:[0,1,2],shy:0,f:['어깨에 불룩한 근육 혹이 있어서 땅을 잘 파요.','겨울에는 굴에서 겨울잠을 자요.','열매, 뿌리, 물고기까지 뭐든 먹어요.']},
 {id:'wolf',n:'회색늑대',r:'paddy',beh:'walk',m:mammalX({fur:'#8a8a88',belly:'#d8d8d0',sz:1.9,ll:1.2,bl:1.1,el:1.1,tail:'bush'}),time:'any',cnt:3,shy:1,f:['1995년 옐로스톤에 다시 돌아온 뒤로 숲과 강의 모습까지 바뀌었대요.','가족끼리 무리를 이뤄 함께 사냥해요.','멀리 있는 친구를 울음소리로 불러요.']},
 {id:'elk',n:'와피티사슴',r:'val',beh:'walk',m:mammalX({fur:'#a8784a',belly:'#5a3a24',rump:'#e8d8b8',sz:2.6,ll:1.5,nh:1.5,bl:1,el:1.1,tail:'short',antler:1}),time:'any',cnt:4,shy:1,f:['가을이면 수컷이 피리 같은 높은 소리로 울어요.','수컷의 뿔은 해마다 빠졌다가 다시 자라요.','큰 무리를 지어 다녀요.']},
 {id:'beaver',n:'아메리카비버',r:'val',beh:'swim',m:mammalX({fur:'#6a4a30',sz:1.4,ll:.5,bl:1.1,ear:'round',tail:'short',mark:(b,s,ll)=>{const t=S('#3a2a20',0,ll+.02*s,-.4*s,.1*s,.02*s,.14*s);b.add(t)}}),time:'any',cnt:3,shy:1,f:['나무를 갉아 쓰러뜨려서 강에 댐을 지어요.','비버가 만든 연못은 다른 생물들의 집이 돼요.','넓적한 꼬리로 물을 탁 쳐서 위험을 알려요.']},
 {id:'baldeagle',n:'흰머리수리',r:'val',beh:'fly',m:bird({body:'#4a3020',belly:'#4a3020',head:'#f8f8f4',wing:'#3a2418',tail:'#f8f8f4',beak:'#f2c040',bl:1.3,bd:.3,sz:2.5,flap:5,leg:'#f2c040'}),time:'day',cnt:2,shy:0,f:['미국을 상징하는 새예요.','강에서 물고기를 낚아채요.','둥지를 해마다 고쳐 쓰면서 아주 크게 만들어요.']},
 {id:'pronghorn',n:'가지뿔영양',r:'paddy',beh:'walk',m:mammalX({fur:'#c8884a',belly:'#f8f4ec',rump:'#ffffff',sz:1.9,ll:1.5,nh:1.4,bl:.9,el:1,tail:'short',horn:'#2a2420'}),time:'day',cnt:4,shy:1,f:['북아메리카에서 가장 빠른 땅 동물이에요.','이름은 영양이지만 사실 영양과는 다른 집안이에요.','뿔의 겉껍질이 해마다 벗겨져요.']},
 {id:'bighorn',n:'큰뿔양',r:'mtn',beh:'walk',m:mammalY({fur:'#a8886a',belly:'#e8e0d0',rump:'#f4f0e8',sz:1.9,ll:1.1,bl:1,el:.8,tail:'short',curlHorn:'#c8b898'}),time:'day',cnt:3,shy:1,f:['수컷끼리 머리를 맞부딪쳐 힘을 겨뤄요.','둥글게 말린 커다란 뿔은 평생 자라요.','가파른 바위를 아주 잘 타요.']},
 {id:'moose',n:'무스',r:'val',beh:'wade',m:mammalY({fur:'#3a2a20',sz:3.2,ll:1.8,nh:1.3,bl:1,sn:1.6,el:1,tail:'short',hump:1,mark:(b,s,ll)=>{for(const sd of[-1,1]){const p=S('#c8b898',sd*.18*s,ll+.5*s,.33*s,.12*s,.03*s,.08*s);b.add(p)}}}),time:'any',cnt:2,shy:0,f:['사슴 가운데 몸집이 가장 커요.','물속 식물을 먹으려고 잠수도 해요.','수컷의 뿔은 손바닥처럼 넓적해요.']},
 {id:'raven',n:'큰까마귀',r:'home',beh:'hop',m:bird({body:'#1e1e24',belly:'#1e1e24',head:'#1e1e24',wing:'#1e1e24',tail:'#1e1e24',beak:'#1e1e24',bl:1.4,sz:1.7}),time:'day',cnt:3,shy:1,f:['아주 똑똑해서 문제를 풀고 도구도 써요.','사람 말소리도 흉내 내요.','늑대를 따라다니며 남은 먹이를 먹어요.']}
];
const YSP=[
 {id:'lodgepole',n:'로지폴소나무',r:'mtn',m:sapling({leaf:'#3a6a3a'}),f:['산불의 열이 닿아야 솔방울이 열려 씨앗이 나오는 경우가 많아요.','옛 원주민이 이 나무로 집 기둥을 만들었어요.','옐로스톤 숲의 대부분을 차지해요.']},
 {id:'paintbrush',n:'인디언페인트브러시',r:'paddy',m:cone({col:'#e8402a',stem:'#7a9a5a',h:.35}),f:['붓에 물감을 묻힌 것처럼 생긴 빨간 꽃이에요.','다른 식물의 뿌리에 붙어 양분을 나눠 받아요.','와이오밍주를 상징하는 꽃이에요.']},
 {id:'sagebrush',n:'세이지브러시',r:'paddy',m:bush({col:'#a8b0a0'}),f:['잎을 비비면 진한 향기가 나요.','가지뿔영양의 소중한 겨울 먹이예요.','건조한 초원에 넓게 자라요.']},
 {id:'microbemat',n:'온천 미생물 매트',r:'flat',m:moss({col:'#e8902a'}),f:['온천 주변의 주황·노랑 색은 아주 작은 미생물들이 만든 색이에요.','뜨거운 물에서도 사는 미생물이에요.','물 온도에 따라 사는 미생물과 색깔이 달라져요.']},
 {id:'aspen',n:'사시나무',r:'val',m:sapling({leaf:'#e8c040',trunk:'#f0ece0'}),f:['바람이 불면 잎이 바르르 떨려요.','뿌리가 이어져서 숲 전체가 한 몸인 경우도 있어요.','가을에 황금빛으로 물들어요.']},
 {id:'glacierlily',n:'글레이셔백합',r:'mtn',m:flower({petal:'#f8d830',center:'#c89a20',pn:6,pr:1.2,pw:.6,h:.25,n:3,face:1}),f:['눈이 녹는 곳에서 가장 먼저 피어요.','꽃잎이 뒤로 젖혀진 노란 꽃이에요.','곰이 땅속 알뿌리를 캐 먹어요.']}
];
const YSF=[
 {id:'cutthroat',n:'컷스로트송어',w:'creek',m:fish({col:'#a8986a',belly:'#e8d8b0',fin:'#e8402a',sz:1.6}),f:'턱 밑에 빨간 줄무늬가 있어서 이런 이름이 붙었어요.'},
 {id:'laketrout',n:'레이크트라우트',w:'pond',m:fish({col:'#5a6a6a',belly:'#e8e8e0',sz:1.9}),f:'원래 옐로스톤 호수에 살지 않던 물고기라서 토종 송어를 위협해요.'},
 {id:'graylingY',n:'북극곤들메기',w:'sea',m:fish({col:'#8a8aa0',belly:'#e0e0e8',fin:'#8a5ad8',sz:1.4}),f:'등지느러미가 돛처럼 크고 알록달록해요.'}
];
/* ---------- 산호초 바다 ---------- */
const CRA=[
 {id:'greenturtle',n:'푸른바다거북',r:'flat',beh:'mud',m:seaT,time:'any',cnt:4,shy:0,f:['자기가 태어난 바닷가로 돌아와 알을 낳아요.','모래 온도가 높으면 암컷이 더 많이 태어나요.','어른이 되면 바다풀을 먹어서 몸속 지방이 초록빛이에요. 그래서 이름이 푸른바다거북이에요.']},
 {id:'coconutcrab',n:'야자집게',r:'paddy',beh:'mud',m:crab({col:'#3a5ad8',claw:'#e8702a',sz:2.4}),time:'night',cnt:3,shy:0,f:['땅 위에 사는 게 가운데 가장 커요.','강한 집게로 코코넛 껍질도 깨요.','어릴 때는 소라게처럼 껍데기를 집으로 써요.']},
 {id:'rfbooby',n:'붉은발부비새',r:'paddy',beh:'perch',m:bird({body:'#f4f2ea',belly:'#f8f8f4',head:'#f4f2ea',wing:'#3a3a3a',tail:'#f4f2ea',beak:'#8ab0d8',bl:1.4,sz:1.8,leg:'#e8302a'}),time:'day',cnt:3,shy:1,f:['발이 빨간 부비새로, 나무 위에 둥지를 틀어요.','바다로 다이빙해서 물고기를 잡아요.','물 위로 튀어 오른 날치를 공중에서 잡기도 해요.']},
 {id:'whitetern',n:'흰제비갈매기',r:'home',beh:'fly',m:bird({body:'#ffffff',belly:'#ffffff',head:'#ffffff',wing:'#f4f4f4',tail:'#ffffff',beak:'#1e2a4a',bl:1.3,sz:1.3,flap:9}),time:'day',cnt:3,shy:0,f:['둥지를 만들지 않고 나뭇가지 위에 알을 그대로 올려놓아요.','새끼는 발톱으로 가지를 꽉 붙잡고 있어요.','눈이 까맣고 커서 인형 같아요.']},
 {id:'flyingfox',n:'날여우박쥐',r:'paddy',beh:'perch',m:()=>{const g=B.bat?B.bat():G();return g},time:'night',cnt:3,shy:0,f:['밤에 열매와 꽃꿀을 먹어요.','씨앗과 꽃가루를 옮겨서 섬의 숲을 키워요.','낮에는 거꾸로 매달려 자요.']},
 {id:'ghostcrab',n:'달랑게',r:'flat',beh:'mud',m:crab({col:'#e8dcc0',claw:'#f4ecd8',sz:1.6}),time:'any',cnt:6,shy:1,f:['모래색이라서 해변에서 유령처럼 잘 안 보여요.','아주 빠르게 옆으로 달려요.','위험하면 모래 굴로 쏙 숨어요.']},
 {id:'gecko',n:'도마뱀붙이',r:'home',beh:'perch',low:1,m:lizard({col:'#c8b888',band:'#a8986a',sz:1.1}),time:'night',cnt:3,shy:0,f:['발바닥의 아주 작은 털 덕분에 벽과 천장에도 붙어 다녀요.','위험하면 꼬리를 스스로 끊고 도망쳐요.','“깍깍” 하고 울어요.']}
];
const CRP=[
 {id:'coconut',n:'코코야자',r:'paddy',m:palmS({fruit:'#6a5a3a'}),f:['코코넛 열매는 바다에 둥둥 떠서 다른 섬까지 퍼져요.','열매 속에 달콤한 코코넛 물이 들어 있어요.','잎으로 지붕과 바구니를 엮어요.']},
 {id:'crinum',n:'문주란',r:'flat',m:flower({petal:'#ffffff',center:'#f2e8c0',pn:6,pr:1.4,pw:.5,h:.5,n:3,leaf:'#5a9a4a',leaves:5}),f:['바닷가 모래땅에서 자라요.','씨앗이 바닷물에 떠서 퍼져요.','하얀 꽃에서 밤에 좋은 향기가 나요.']},
 {id:'vitex',n:'순비기나무',r:'flat',m:shrubBloom({col:'#8a6ad8',leaf:'#7a9a8a',n:14,fs:.8}),f:['모래 위를 기어가듯 뻗으며 바닷가 모래를 붙잡아요.','보랏빛 작은 꽃이 피어요.','잎에서 좋은 향기가 나요.']},
 {id:'pandanus',n:'판다누스',r:'home',m:palmS({leaf:'#5a9a4a',fruit:'#e8a040'}),f:['줄기 아래에서 버팀뿌리가 다리처럼 뻗어 나와요.','파인애플처럼 생긴 열매가 열려요.','잎으로 돗자리를 엮어요.']},
 {id:'hibiscus',n:'히비스커스',r:'val',m:shrubBloom({col:'#e8302a',leaf:'#3a7a3a',n:10,fs:1.4}),f:['꽃이 하루만 피고 지지만, 날마다 새 꽃이 피어나요.','열대 섬을 대표하는 꽃이에요.','꽃잎으로 차를 만들기도 해요.']},
 {id:'seagrape',n:'바다포도나무',r:'flat',m:sapling({leaf:'#6a9a5a',fruit:'#8a3a6a'}),f:['포도송이 같은 열매가 열리는 바닷가 나무예요.','둥글고 커다란 잎을 가졌어요.','바닷바람에 강해요.']}
];
const CRF=[
 {id:'butterflyfish',n:'나비고기',w:'sea',m:fish({col:'#f2d040',belly:'#f8f0c0',stripe:'#1e1a18',deep:1.6,sz:1.2}),f:'꼬리 쪽의 가짜 눈 무늬로 적을 헷갈리게 해요.'},
 {id:'parrotfish',n:'파랑비늘돔',w:'creek',m:fish({col:'#3ab8a8',belly:'#8ad8c8',fin:'#e86aa8',deep:1.2,sz:1.8}),f:'산호를 갉아 먹고 소화한 뒤 하얀 모래를 만들어 내요.'},
 {id:'clownfish',n:'흰동가리',w:'pond',m:fish({col:'#f08a2a',belly:'#f8a040',stripe:'#ffffff',sz:.9}),f:'독이 있는 말미잘 사이에 숨어 살아요. 몸의 점액 덕분에 쏘이지 않아요.'}
];
const BDA=[
 {id:'bdtiger',n:'백두산호랑이',r:'val',beh:'walk',m:mammalX({fur:'#e8902a',belly:'#f6efe2',face:'#f6efe2',sz:2.6,ll:1,bl:1.35,ear:'round',tail:'long',tailc:'#e8902a',mark:stripes('#241a14',4)}),time:'any',cnt:1,shy:1,f:['세상에서 가장 큰 고양잇과 동물인 시베리아호랑이(한국호랑이)예요.','겨울 털이 아주 두껍고, 눈 위를 하루에 수십 km 걸어 다녀요.','옛날에는 우리나라 산에도 많이 살았지만 지금은 거의 사라져서 소중히 지켜야 해요.']},
 {id:'bdbear',n:'반달가슴곰',r:'val',beh:'walk',m:mammalX({fur:'#1e1a18',belly:'#2a2420',sz:2.2,ll:.9,bl:1.1,bw:1.2,ear:'round',tail:'short',mark:(b,s,ll)=>{const v=S('#f4f0e6',0,ll+.38*s,.36*s,.2*s,.06*s,.05*s);b.add(v)}}),time:'any',cnt:2,shy:1,f:['가슴에 하얀 반달 무늬가 있어서 반달가슴곰이에요.','도토리와 열매를 좋아하고, 겨울에는 굴에서 겨울잠을 자요.','지리산에서는 사라질 뻔한 반달가슴곰을 다시 풀어 주는 복원 사업을 하고 있어요.']},
 {id:'bdgoral',n:'산양',r:'mtn',beh:'walk',m:mammalY({fur:'#7a6a5a',sz:1.7,ll:1,bl:.95,el:.8,horn:'#2a2420',tail:'short',shag:'#6a5a4a'}),time:'day',cnt:3,shy:1,f:['가파른 바위 절벽을 염소처럼 자유롭게 오르내려요.','수백만 년 전 모습을 거의 그대로 간직해서 ‘살아 있는 화석’이라고 불려요.','천연기념물이자 멸종위기 야생생물이에요.']},
 {id:'bdpika',n:'우는토끼',r:'mtn',beh:'walk',m:mammalX({fur:'#9a8468',belly:'#e8dcc8',sz:.7,ll:.5,bl:.8,ear:'round',tail:'short'}),time:'day',cnt:6,shy:1,season:[0,1,2],f:['토끼 친척이지만 귀가 동글동글 짧아요.','‘삐익’ 하고 울어서 우는토끼예요.','겨울을 나려고 여름 내내 풀을 모아 바위 밑에 말려 둬요.']},
 {id:'bdmarten',n:'노란목도리담비',r:'val',beh:'walk',m:mammal({fur:'#4a3424',belly:'#f2c040',face:'#3a2a1e',sz:1.4,ll:.9,bl:1.5,tail:'long',ear:'round'}),time:'day',cnt:2,shy:1,f:['목에 노란 목도리를 두른 것 같은 털이 있어요.','여럿이 함께 사냥하는 영리한 동물이에요.','호랑이가 사라진 우리 숲에서 가장 센 사냥꾼이에요.']},
 {id:'bdeagle',n:'검독수리',r:'mtn',beh:'fly',m:bird({body:'#5a4030',belly:'#6a4a36',head:'#c89a5a',wing:'#3a2a20',tail:'#3a2a20',beak:'#f2c040',bl:1.2,sz:2.6,flap:4}),time:'day',cnt:2,shy:0,f:['날개를 펴면 2m가 넘는 커다란 독수리예요.','높은 절벽에 둥지를 지어요.','하늘을 빙빙 돌며 아주 멀리 있는 먹이도 찾아내요.']},
 {id:'bdgrouse',n:'멧닭',r:'paddy',beh:'hop',m:bird({body:'#1e1e2a',belly:'#2a2a3a',head:'#1e1e2a',cap:'#e8302a',wing:'#2a2a3a',wbar:'#f4f4f4',tail:'#1e1e2a',tl:1.5,sz:1.8}),time:'day',cnt:3,shy:1,f:['수컷은 검은 깃털에 빨간 눈썹이 있어요.','봄이면 수컷들이 모여 춤추듯 겨루기를 해요.','추운 북쪽의 숲과 초원에 살아요.']},
 {id:'bdmusk',n:'사향노루',r:'val',beh:'walk',m:mammalX({fur:'#6a5444',sz:1.5,ll:1.1,bl:.9,el:1.2,tail:'short',mark:(b,s,ll)=>{for(const sd of[-1,1]){const t=Co('#f4efe2',.012*s,.1*s,sd*.03*s,ll+.2*s,.36*s,{},5);t.rotation.x=Math.PI;b.add(t)}}}),time:'night',cnt:2,shy:1,f:['수컷은 뿔 대신 송곳니가 길게 자라요.','밤에 조용히 움직이는 수줍은 동물이에요.','멸종위기 야생생물이라 꼭 지켜 줘야 해요.']},
 {id:'bdlynx',n:'스라소니',r:'mtn',beh:'walk',m:mammalX({fur:'#b89a78',belly:'#e8dcc8',sz:1.8,ll:1.1,bl:1,ear:'point',tail:'short',mark:spots('#5a4a3a',18,.025)}),time:'night',cnt:1,shy:1,f:['귀 끝에 까만 털 뭉치가 붓처럼 나 있어요.','발이 커다란 눈신 같아서 눈 위를 잘 걸어요.','백두산 같은 깊은 북쪽 숲에 사는 고양잇과 동물이에요.']},
 {id:'bdbutterfly',n:'붉은점모시나비',r:'paddy',beh:'fly',insect:1,m:insect({type:'butterfly',col:'#f4f2ea',col2:'#e8e4d8',spot:'#e8402a',sz:2}),time:'day',cnt:3,season:[0,1],shy:0,f:['하얀 날개에 빨간 점이 콕콕 찍힌 나비예요.','추운 곳을 좋아해서 높은 산에 살아요.','멸종위기 야생생물로 지정된 귀한 나비예요.']}
];
const BDP=[
 {id:'bdpoppy',n:'두메양귀비',r:'paddy',m:flower({petal:'#f2d038',center:'#e8a020',pn:4,pr:1.2,pw:1.3,h:.4,n:3}),f:['백두산 고산 화원을 노랗게 물들이는 꽃이에요.','‘두메’는 깊은 산골이라는 뜻이에요.','짧은 여름 동안 서둘러 꽃을 피워요.']},
 {id:'bdrhodo',n:'노랑만병초',r:'mtn',m:shrubBloom({col:'#f4e070',leaf:'#3a6a3a',n:12,fs:1}),f:['키가 아주 작은 노란 꽃나무예요.','바람이 센 높은 곳이라 땅에 바짝 붙어 자라요.','잎이 두꺼워서 추위와 바람을 견뎌요.']},
 {id:'bdchrys',n:'바위구절초',r:'mtn',m:flower({petal:'#f8e4ee',center:'#f2c040',pn:12,pr:1,pw:.6,h:.2,n:4,face:1}),f:['바위틈에서 자라는 하얗고 분홍빛 도는 꽃이에요.','가을에 피어 늦게까지 꽃을 볼 수 있어요.','높은 산 바위 지대를 좋아해요.']},
 {id:'bddryas',n:'담자리꽃나무',r:'mtn',m:flower({petal:'#ffffff',center:'#f2d040',pn:8,pr:1,pw:.8,h:.1,n:5,face:1}),f:['빙하 시대부터 살아온 아주 오래된 식물이에요.','키가 손가락만 하지만 사실은 나무예요.','꽃이 해를 따라 고개를 돌려요.']},
 {id:'bdblueberry',n:'들쭉나무',r:'paddy',m:bush({col:'#5a9a4a',dot:'#3a3a8a',dn:10,sz:.9}),f:['새콤달콤한 보랏빛 열매가 열려요.','백두산 들쭉 열매로 음료를 만들기도 해요.','곰과 새들이 아주 좋아하는 열매예요.']},
 {id:'bdlarch',n:'이깔나무',r:'val',m:sapling({leaf:'#8ac060',trunk:'#8a6a4a'}),f:['가을이면 바늘잎이 노랗게 물들고 떨어지는 소나무 친척이에요.','‘잎을 간다’는 뜻에서 이깔나무라는 이름이 생겼어요.','백두산 아래 넓은 숲을 이루어요.']}
];
const BDF=[
 {id:'bdchar',n:'천지 산천어',w:'pond',m:fish({col:'#6a8a9a',belly:'#f0e0d0',spot:'#e8a0a0',sz:1.6}),f:'아주 차갑고 맑은 천지 물속에서 살아요.'},
 {id:'bdlenok',n:'열목어',w:'creek',m:fish({col:'#8a7a5a',belly:'#e0d0b0',spot:'#3a2a20',sz:1.8}),f:'눈이 빨갛게 보여서 열목어예요. 아주 차가운 계곡물에만 살아요.'},
 {id:'bdtrout',n:'둑중개',w:'creek',m:fish({col:'#7a6a5a',belly:'#c8b898',deep:.7,sz:1.1}),f:'바닥 돌 밑에 숨어 사는 머리 큰 물고기예요. 물이 깨끗해야만 살아요.'}
];
const HLA=[
 {id:'hlroe',n:'노루',r:'paddy',beh:'walk',m:mammalX({fur:'#b08a5a',belly:'#e8dcc8',sz:1.7,ll:1.1,bl:.95,el:1.1,ear:'point',tail:'short',mark:(b,s,ll)=>{b.add(S('#ffffff',0,ll+.32*s,-.36*s,.16*s,.14*s,.06*s))}}),time:'any',cnt:4,shy:1,f:['엉덩이에 하얀 털이 있어서 도망칠 때 하얀 엉덩이가 보여요.','한라산에서 가장 쉽게 만날 수 있는 큰 동물이에요.','한때 수가 크게 줄었다가 보호해서 다시 늘었어요.']},
 {id:'hlbadger',n:'오소리',r:'val',beh:'walk',m:mammalX({fur:'#6a6460',belly:'#2a2624',face:'#f4f0e8',sz:1.3,ll:.6,bl:1.1,bw:1.2,ear:'round',tail:'short',mark:stripes('#2a2624',1)}),time:'night',cnt:2,shy:1,f:['얼굴에 하얀 줄무늬가 있어요.','앞발 발톱이 커서 굴을 잘 파요.','밤에 나와 지렁이와 열매를 먹어요.']},
 {id:'hlpitta',n:'팔색조',r:'val',beh:'hop',m:bird({body:'#4ab070',belly:'#f2d090',head:'#2a2420',cap:'#c8843a',wing:'#3a8ad8',wbar:'#5ad0e8',tail:'#2a2420',tl:.5,sz:1.4}),time:'day',cnt:2,season:[1],shy:1,f:['여덟 가지 빛깔을 가졌다는 뜻의 이름이에요.','여름에 남쪽 나라에서 날아와 한라산 숲에서 새끼를 길러요.','천연기념물이자 멸종위기 야생생물이에요.']},
 {id:'hlwoodpk',n:'큰오색딱다구리',r:'val',beh:'perch',m:bird({body:'#2a2420',belly:'#f4f0e8',head:'#f4f0e8',cap:'#e8302a',wing:'#2a2420',wbar:'#ffffff',tail:'#2a2420',sz:1.3}),time:'day',cnt:3,shy:0,f:['나무를 ‘딱딱딱’ 두드려 벌레를 찾아요.','머리 꼭대기가 빨간 쪽이 수컷이에요.','오래된 나무에 구멍을 파서 둥지를 지어요.']},
 {id:'hlcrow',n:'큰부리까마귀',r:'mtn',beh:'hop',m:bird({body:'#1a1a22',belly:'#1a1a22',head:'#1a1a22',wing:'#14141a',tail:'#14141a',beak:'#1a1a1a',bl:1.4,sz:1.7}),time:'day',cnt:4,shy:0,f:['한라산 꼭대기에서 자주 보이는 커다란 까마귀예요.','아주 똑똑해서 도구를 쓰기도 해요.','등산객이 버린 음식을 먹으면 건강을 해쳐요.']},
 {id:'hlsala',n:'제주도롱뇽',r:'val',beh:'walk',m:lizard({col:'#5a4a3a',band:'#c8b070',sz:1.1}),time:'night',cnt:3,season:[0,1,2],shy:1,f:['제주에만 사는 우리나라 고유종이에요.','맑은 물이 고인 곳에 알을 낳아요.','피부로도 숨을 쉬어서 깨끗한 물이 꼭 필요해요.']},
 {id:'hlpony',n:'제주마',r:'paddy',beh:'walk',m:mammalY({fur:'#8a5a3a',sz:2.2,ll:1,bl:1.1,el:.8,tail:'long',tailc:'#3a2a20',shag:'#3a2a20'}),time:'day',cnt:3,shy:0,f:['키가 작고 튼튼한 제주 토종 말이에요.','천연기념물로 지정되어 있어요.','오름 아래 넓은 목장에서 풀을 뜯어요.']},
 {id:'hlwarbler',n:'휘파람새',r:'paddy',beh:'hop',m:bird({body:'#8a8a5a',belly:'#d8d4b0',head:'#8a8a5a',wing:'#7a7a4a',tail:'#7a7a4a',sz:1}),time:'day',cnt:4,shy:1,f:['‘호오~ 호케쿄’ 하고 휘파람처럼 울어요.','덤불 속에 숨어 있어서 소리로 먼저 알 수 있어요.','봄이 왔다는 걸 알려 주는 새예요.']},
 {id:'hlweasel',n:'족제비',r:'home',beh:'walk',m:mammal({fur:'#c8843a',belly:'#e8c890',face:'#3a2a20',sz:1,ll:.5,bl:1.5,tail:'long',ear:'round'}),time:'any',cnt:2,shy:1,f:['몸이 길고 날렵해서 좁은 틈도 잘 들어가요.','쥐를 잡아먹어서 농사를 도와줘요.','꼬리털로 붓을 만들기도 했어요.']}
];
const HLP=[
 {id:'hlfir',n:'구상나무',r:'mtn',m:sapling({leaf:'#2a6044',trunk:'#6a5040'}),f:['우리나라에만 자라는 고유 나무예요. 가장 큰 숲이 한라산에 있고, 크리스마스트리로 세계에 퍼졌어요.','날씨가 따뜻해지면서 하얗게 말라 죽는 나무가 늘고 있어요.','열매(솔방울)가 보랏빛이에요.']},
 {id:'hlazalea',n:'털진달래',r:'mtn',m:shrubBloom({col:'#ec6aa8',leaf:'#4a7a3a',n:14,fs:1.1}),f:['봄이면 한라산 꼭대기를 분홍빛으로 물들여요.','바람을 견디려고 키가 작게 자라요.','꽃잎을 먹을 수 있어서 ‘참꽃’이라고도 불러요.']},
 {id:'hlcrowberry',n:'시로미',r:'mtn',m:bush({col:'#3a6a3a',dot:'#2a1a2a',dn:12,sz:.6}),f:['땅에 붙어 자라는 작은 나무예요.','까만 열매가 열려요.','추운 북쪽과 높은 산에서만 자라요.']},
 {id:'hledel',n:'한라솜다리',r:'mtn',m:flower({petal:'#f0eee4',center:'#e8e0a0',pn:8,pr:.9,pw:.8,h:.12,n:4,face:1}),f:['솜털이 보송보송한 한라산의 에델바이스예요.','바위틈에서 자라는 아주 귀한 꽃이에요.','멸종위기 야생생물이라 꺾으면 안 돼요.']},
 {id:'hlrape',n:'유채꽃',r:'paddy',m:flower({petal:'#f4d020',center:'#e8b010',pn:4,pr:1,pw:1,h:.45,n:5}),f:['봄이면 제주 들판을 노랗게 덮는 꽃이에요.','씨앗으로 기름(카놀라유)을 짜요.','벌들이 아주 좋아하는 꿀꽃이에요.']},
 {id:'hldwarf',n:'돌매화나무',r:'mtn',m:moss({col:'#f4e8ee'}),f:['키가 2cm 정도로 세계에서 가장 작은 나무 중 하나예요.','한라산 꼭대기 바위에만 자라요.','6월에 작은 하얀 꽃이 펴요.']}
];
const HLF=[
 {id:'hlayu',n:'은어',w:'creek',m:fish({col:'#8a9a7a',belly:'#e8e8d8',sz:1.3}),f:'수박 냄새가 나는 물고기예요. 바다와 계곡을 오가며 살아요.'},
 {id:'hleel',n:'무태장어',w:'pond',m:fish({col:'#5a5a3a',belly:'#c8c098',spot:'#2a2a1a',deep:.5,sz:2.6}),f:'몸길이가 2m까지 자라는 커다란 뱀장어예요. 천연기념물이에요.'},
 {id:'hlbream',n:'돌돔',w:'sea',m:fish({col:'#e8e4d8',belly:'#f4f0e8',spot:'#1a1a1a',deep:1.3,sz:1.6}),f:'몸에 검은 줄무늬가 있는 제주 바다 물고기예요.'}
];
const DZA=[
 {id:'dzcrane',n:'두루미',r:'paddy',beh:'wade',m:bird({body:'#f8f8f4',belly:'#f8f8f4',head:'#1a1a1a',cap:'#e8302a',wing:'#f8f8f4',tail:'#1a1a1a',neck:1.6,leg:1.8,sz:2.6}),time:'day',cnt:4,season:[0,2,3],shy:1,f:['머리 꼭대기가 빨간 하얀 새예요. 오래 사는 새라고 여겨졌어요.','겨울이 되면 시베리아에서 날아와 비무장지대 근처에서 겨울을 나요.','사람이 들어가지 않는 땅 덕분에 안전하게 쉴 수 있어요.']},
 {id:'dzwcrane',n:'재두루미',r:'paddy',beh:'wade',m:bird({body:'#8a9098',belly:'#8a9098',head:'#f4f4f0',cap:'#e8302a',wing:'#7a8088',tail:'#5a6068',neck:1.5,leg:1.7,sz:2.3}),time:'day',cnt:4,season:[0,2,3],shy:1,f:['몸이 잿빛이라 재두루미예요.','추수가 끝난 논에서 떨어진 낟알을 주워 먹어요.','철원 평야는 세계적인 두루미 겨울 쉼터예요.']},
 {id:'dzgoral',n:'산양',r:'mtn',beh:'walk',m:mammalY({fur:'#7a6a5a',sz:1.7,ll:1,bl:.95,el:.8,horn:'#2a2420',tail:'short',shag:'#6a5a4a'}),time:'day',cnt:3,shy:1,f:['비무장지대의 험한 바위산에 무리 지어 살아요.','멸종위기 야생생물이에요.','망원경으로 멀리서만 볼 수 있어요.']},
 {id:'dzotter',n:'수달',r:'val',beh:'swim',m:mammalX({fur:'#5a4030',belly:'#8a6a50',sz:1.3,ll:.5,bl:1.4,ear:'round',tail:'long'}),time:'night',cnt:2,shy:1,f:['물갈퀴가 있어 헤엄을 아주 잘 쳐요.','깨끗한 강에만 사는 천연기념물이에요.','임진강처럼 사람 손이 덜 탄 강에서 살아요.']},
 {id:'dzbear',n:'반달가슴곰',r:'mtn',beh:'walk',m:mammalX({fur:'#1e1a18',belly:'#2a2420',sz:2.2,ll:.9,bl:1.1,bw:1.2,ear:'round',tail:'short',mark:(b,s,ll)=>{b.add(S('#f4f0e6',0,ll+.38*s,.36*s,.2*s,.06*s,.05*s))}}),time:'any',cnt:1,shy:1,f:['비무장지대 숲에서 무인 카메라에 찍혀 사람들을 놀라게 했어요.','사람이 들어가지 않으니 숲이 깊어져 큰 동물이 돌아왔어요.','지리산 말고도 북쪽 숲에 곰이 산다는 증거예요.']},
 {id:'dzleopardcat',n:'삵',r:'mtn',beh:'walk',m:mammalX({fur:'#b8945a',belly:'#e8dcc8',sz:1.2,ll:.8,bl:1.1,ear:'round',tail:'long',mark:spots('#4a3a2a',20,.025)}),time:'night',cnt:2,shy:1,f:['우리나라에 남은 유일한 야생 고양이예요.','고양이보다 조금 크고 꼬리에 줄무늬가 있어요.','멸종위기 야생생물이에요.']},
 {id:'dzspoon',n:'저어새',r:'val',beh:'wade',m:bird({body:'#f8f8f4',belly:'#f8f8f4',head:'#f8f8f4',wing:'#f4f4f0',tail:'#f4f4f0',beak:'#2a2a2a',bl:1.8,leg:1.5,neck:1.2,sz:2}),time:'day',cnt:3,season:[0,1,2],shy:1,f:['주걱처럼 생긴 부리를 물속에서 저으며 먹이를 찾아요.','전 세계에 몇천 마리밖에 없어요.','한강 하구와 서해안 갯벌에서 새끼를 길러요.']},
 {id:'dzdeer',n:'고라니',r:'home',beh:'walk',m:mammalX({fur:'#b8966a',sz:1.5,ll:1,bl:.95,el:1,ear:'round',tail:'short',mark:(b,s,ll)=>{for(const sd of[-1,1]){const t=Co('#f4efe2',.012*s,.1*s,sd*.03*s,ll+.2*s,.36*s,{},5);t.rotation.x=Math.PI;b.add(t)}}}),time:'any',cnt:4,shy:1,f:['뿔 대신 송곳니가 있는 작은 사슴이에요.','전 세계 고라니의 대부분이 한국에 살아요.','외국에서는 멸종위기종이라 아주 귀하게 여겨요.']},
 {id:'dzeagle',n:'독수리',r:'paddy',beh:'fly',m:bird({body:'#3a2a22',belly:'#3a2a22',head:'#8a8070',wing:'#2a201a',tail:'#2a201a',beak:'#3a3a3a',bl:1.4,sz:2.8,flap:3}),time:'day',cnt:3,season:[0,3],shy:0,f:['날개를 펴면 3m 가까이 되는 아주 큰 새예요.','겨울에 몽골에서 날아와요.','죽은 동물을 먹어서 자연을 깨끗하게 청소해요.']}
];
const DZP=[
 {id:'dzreed',n:'갈대',r:'val',m:tuft({col:'#c8b878',n:8,h:1.4}),f:['강가 습지에 빽빽하게 자라요.','뿌리가 물을 깨끗하게 해 줘요.','새들이 숨어 쉬는 집이 돼요.']},
 {id:'dzmugwort',n:'쑥부쟁이',r:'home',m:flower({petal:'#b8a0e8',center:'#f2d040',pn:12,pr:.9,pw:.6,h:.35,n:4}),f:['가을에 피는 연보랏빛 들국화예요.','길가와 들판 어디서나 자라요.','어린잎은 나물로 먹어요.']},
 {id:'dzwillow',n:'버드나무',r:'val',m:sapling({leaf:'#8ac070',trunk:'#7a6a4a'}),f:['물가를 좋아하는 나무예요.','가지가 늘어져서 바람에 흔들려요.','강둑이 무너지지 않게 잡아 줘요.']},
 {id:'dzthistle',n:'엉겅퀴',r:'paddy',m:flower({petal:'#c840a0',center:'#a83088',pn:16,pr:.6,pw:.4,h:.5,n:3}),f:['가시가 있는 보라색 꽃이에요.','나비와 벌이 아주 좋아해요.','뿌리는 약으로 쓰기도 해요.']},
 {id:'dzpine',n:'소나무',r:'mtn',m:sapling({leaf:'#2a6a3a',trunk:'#8a4a2a'}),f:['사계절 푸른 우리 산의 대표 나무예요.','비무장지대의 산을 덮고 있어요.','송홧가루가 날리면 봄이 온 거예요.']},
 {id:'dzlotus',n:'연꽃',r:'home',m:lotus({petal:'#f4a0c0'}),f:['진흙 속에서 피어나도 꽃잎은 깨끗해요.','잎에 물방울이 굴러다녀요.','여름에 피는 커다란 꽃이에요.']}
];
const DZF=[
 {id:'dzsweetfish',n:'황복',w:'creek',m:fish({col:'#b8a050',belly:'#f4f0e0',spot:'#3a3a2a',deep:1.2,sz:1.4}),f:'봄이면 바다에서 임진강으로 올라와 알을 낳아요.'},
 {id:'dzcatfish',n:'메기',w:'pond',m:fish({col:'#5a5a4a',belly:'#c8c0a8',deep:.7,sz:2}),f:'긴 수염으로 진흙 속 먹이를 찾아요.'},
 {id:'dzeel',n:'참게',w:'creek',m:fish({col:'#6a5a3a',belly:'#a89a70',deep:1.5,sz:1}),f:'집게발에 털이 난 게예요. 강과 바다를 오가요.'}
];
const GCA=[
 {id:'gccondor',n:'캘리포니아콘도르',r:'mtn',beh:'fly',m:bird({body:'#1a1a1a',belly:'#1a1a1a',head:'#e88a6a',wing:'#1a1a1a',wbar:'#f4f4f4',tail:'#1a1a1a',beak:'#e8d8c0',bl:1.2,sz:3,flap:2}),time:'day',cnt:2,shy:0,f:['날개를 펴면 3m나 되는 북아메리카에서 가장 큰 새예요.','1982년에는 겨우 22마리만 남았다가, 사람들이 키워서 다시 풀어 주어 지금은 수백 마리가 됐어요.','그랜드캐니언 절벽에 둥지를 틀어요.']},
 {id:'gcbighorn',n:'큰뿔양',r:'mtn',beh:'walk',m:mammalY({fur:'#a8865a',sz:2,ll:1,bl:1,el:.9,curlHorn:'#c8b088',tail:'short'}),time:'day',cnt:3,shy:1,f:['수컷은 둥글게 말린 커다란 뿔을 가졌어요.','가파른 협곡 절벽을 자유롭게 오르내려요.','뿔을 부딪치며 힘겨루기를 해요.']},
 {id:'gcmuledeer',n:'노새사슴',r:'paddy',beh:'walk',m:mammalX({fur:'#8a7a6a',belly:'#e8e0d0',sz:1.9,ll:1.1,bl:1,el:1.5,ear:'point',tail:'short'}),time:'any',cnt:3,shy:1,f:['노새처럼 귀가 커다란 사슴이에요.','협곡 꼭대기 숲에서 자주 보여요.','뛸 때 네 발로 콩콩 튀어 올라요.']},
 {id:'gccoyote',n:'코요테',r:'paddy',beh:'walk',m:mammalX({fur:'#b8986a',belly:'#e8dcc8',sz:1.5,ll:1,bl:1,el:1.2,ear:'point',tail:'bush'}),time:'night',cnt:2,shy:1,f:['밤에 ‘아우~’ 하고 길게 울어요.','무엇이든 잘 먹는 영리한 동물이에요.','사막부터 숲까지 어디서든 살아요.']},
 {id:'gcsquirrel',n:'아베르트다람쥐',r:'paddy',beh:'perch',m:mammal({fur:'#4a4a50',belly:'#f4f4f0',sz:.8,ll:.4,bl:1,tail:'bush',ear:'tuft'}),time:'day',cnt:4,shy:0,f:['귀 끝에 긴 털이 뿔처럼 나 있어요.','폰데로사소나무 숲에서만 살아요.','협곡을 사이에 두고 남쪽과 북쪽 다람쥐가 다르게 생겼어요.']},
 {id:'gcrattle',n:'그랜드캐니언방울뱀',r:'mtn',beh:'walk',m:snake({col:'#d8907a',col2:'#a86a5a',sz:1.2}),time:'day',cnt:2,shy:1,f:['그랜드캐니언에만 사는 분홍빛 방울뱀이에요.','바위 색과 비슷해서 숨기 좋아요.','꼬리를 흔들어 ‘차르르’ 소리로 경고해요. 가까이 가면 안 돼요!']},
 {id:'gcraven',n:'큰까마귀',r:'home',beh:'hop',m:bird({body:'#14141a',belly:'#14141a',head:'#14141a',wing:'#101014',tail:'#101014',beak:'#1a1a1a',bl:1.3,sz:1.8}),time:'day',cnt:3,shy:0,f:['협곡 위를 빙글빙글 곡예비행해요.','아주 영리해서 가방 지퍼도 열어요.','관광객 음식을 노리지만 주면 안 돼요.']},
 {id:'gcringtail',n:'링테일',r:'mtn',beh:'walk',m:mammalY({fur:'#c8a878',belly:'#f0e4d0',face:'#f4ece0',sz:.9,ll:.6,bl:1,ear:'round',ringTail:'#3a2a20',tail:'long'}),time:'night',cnt:2,shy:1,f:['줄무늬 꼬리가 몸보다 길어요.','옛날 광부들이 쥐를 잡으라고 키웠대요.','밤에 바위틈을 재빠르게 돌아다녀요.']},
 {id:'gclizard',n:'처크왈라',r:'mtn',beh:'walk',m:iguana({col:'#5a4a40',crest:0,sz:1.2}),time:'day',cnt:3,shy:1,f:['위험하면 바위틈에 들어가 몸을 부풀려요.','따뜻한 바위 위에서 햇볕을 쬐어요.','꽃과 잎을 먹는 채식 도마뱀이에요.']}
];
const GCP=[
 {id:'gcpine',n:'폰데로사소나무',r:'paddy',m:sapling({leaf:'#3a6a3a',trunk:'#b86a3a'}),f:['나무껍질에서 바닐라 냄새가 나요.','협곡 남쪽 가장자리의 큰 숲을 이뤄요.','두꺼운 껍질 덕분에 산불에도 잘 견뎌요.']},
 {id:'gcyucca',n:'바나나유카',r:'mtn',m:spiny({col:'#6a8a5a',sz:1}),f:['칼처럼 뾰족한 잎이 둥글게 모여 자라요.','유카나방하고만 꽃가루를 주고받아요.','열매가 바나나처럼 생겼어요.']},
 {id:'gccactus',n:'비버꼬리선인장',r:'mtn',m:cactusP({col:'#8a9ab0',fl:'#e83a8a'}),f:['납작한 줄기가 비버 꼬리를 닮았어요.','봄에 진분홍 꽃이 펴요.','가시 대신 아주 작은 털가시가 있어요.']},
 {id:'gcjuniper',n:'유타향나무',r:'paddy',m:bush({col:'#5a7a4a',dot:'#8aa0c0',dn:10,sz:1}),f:['푸르스름한 열매가 열리는 키 작은 나무예요.','건조한 땅에서도 수백 년을 살아요.','새들이 열매를 먹고 씨를 퍼뜨려요.']},
 {id:'gcmarigold',n:'사막금잔화',r:'home',m:flower({petal:'#f4d020',center:'#e8a010',pn:14,pr:.8,pw:.5,h:.3,n:4}),f:['메마른 땅에서도 노랗게 피는 꽃이에요.','거의 일 년 내내 꽃을 피워요.','잎에 하얀 솜털이 있어 햇볕을 막아요.']},
 {id:'gcsage',n:'세이지브러시',r:'paddy',m:tuft({col:'#a8b8a0',n:10,h:.6}),f:['비가 오면 상쾌한 냄새가 나요.','은빛 잎으로 햇볕을 반사해요.','사슴과 새들의 겨울 먹이예요.']}
];
const GCF=[
 {id:'gcchub',n:'험프백처브',w:'creek',m:fish({col:'#8a9a8a',belly:'#e0e4d8',deep:.9,sz:1.5}),f:'등에 혹이 있는 콜로라도강의 토종 물고기예요. 멸종위기종이에요.'},
 {id:'gctrout',n:'무지개송어',w:'creek',m:fish({col:'#8a9a7a',belly:'#f0d8d0',spot:'#e8708a',sz:1.6}),f:'몸 옆에 무지갯빛 줄이 있어요.'},
 {id:'gcsucker',n:'플래널마우스서커',w:'pond',m:fish({col:'#7a7a6a',belly:'#d8d0b8',deep:.7,sz:1.4}),f:'두툼한 입술로 바위의 이끼를 갉아 먹어요.'}
];
const A5A=[
 {id:'a5tortoise',n:'모하비사막거북',r:'paddy',beh:'walk',m:tortoise({shell:'#8a7a5a',sz:1.4}),time:'day',cnt:3,shy:0,f:['일 년 중 대부분을 땅굴 속에서 보내요.','물을 몸속에 저장해서 1년 동안 안 마셔도 버텨요.','길을 건너다 다치는 일이 많아 보호가 필요해요.']},
 {id:'a5jackrabbit',n:'잭토끼',r:'home',beh:'walk',m:mammalX({fur:'#b8a07a',belly:'#e8dcc8',sz:1.1,ll:.9,bl:.9,el:2.2,ear:'point',tail:'short'}),time:'night',cnt:4,shy:1,f:['커다란 귀로 몸의 열을 식혀요.','시속 60km로 지그재그로 달려요.','사실은 토끼보다 산토끼 친척이에요.']},
 {id:'a5kangaroorat',n:'캥거루쥐',r:'paddy',beh:'hop',m:mammal({fur:'#d8b888',belly:'#f4f0e8',sz:.6,ll:.5,bl:.9,tail:'long',ear:'round'}),time:'night',cnt:4,shy:1,f:['캥거루처럼 뒷다리로 깡충 뛰어요.','평생 물을 거의 마시지 않고 씨앗에서 물을 얻어요.','볼주머니에 씨앗을 가득 담아 날라요.']},
 {id:'a5roadrunner',n:'로드러너',r:'home',beh:'hop',m:bird({body:'#8a7a5a',belly:'#e8dcc0',head:'#6a5a40',crest:'#4a3a2a',wing:'#6a5a40',tail:'#4a3a2a',tl:1.8,bl:1.3,sz:1.5}),time:'day',cnt:2,shy:0,f:['날기보다 달리기를 잘하는 새예요. 시속 30km!','도마뱀과 뱀도 잡아먹어요.','만화 속 ‘삑삑’ 새의 주인공이에요.']},
 {id:'a5kitfox',n:'키트여우',r:'paddy',beh:'walk',m:mammalX({fur:'#c8b08a',belly:'#f0e8d8',sz:1,ll:.7,bl:.9,el:1.8,ear:'point',tail:'bush',tailc:'#3a2a20'}),time:'night',cnt:2,shy:1,f:['몸에 비해 귀가 아주 큰 작은 여우예요.','낮에는 굴에서 자고 밤에 사냥해요.','꼬리 끝이 까매요.']},
 {id:'a5horned',n:'사막뿔도마뱀',r:'mtn',beh:'walk',m:iguana({col:'#c8a878',crest:0,sz:1}),time:'day',cnt:3,shy:1,f:['머리에 작은 뿔들이 왕관처럼 나 있어요.','개미를 아주 좋아해요.','몸 색이 모래와 똑같아서 숨기 선수예요.']},
 {id:'a5sidewinder',n:'사이드와인더',r:'paddy',beh:'walk',m:snake({col:'#d8c098',col2:'#a88a6a',sz:1}),time:'night',cnt:2,shy:1,f:['몸을 옆으로 굴리듯 움직여서 뜨거운 모래에 덜 닿아요.','눈 위에 작은 뿔이 있어요.','밤에 사냥하는 방울뱀이에요. 가까이 가면 안 돼요!']},
 {id:'a5vulture',n:'칠면조독수리',r:'mtn',beh:'fly',m:bird({body:'#2a2420',belly:'#2a2420',head:'#c8302a',wing:'#2a2420',wbar:'#8a8a8a',tail:'#2a2420',beak:'#f4f0e8',sz:2.6,flap:2}),time:'day',cnt:3,shy:0,f:['머리가 빨갛고 털이 없어요.','냄새로 아주 먼 곳의 먹이도 찾아요.','날개를 V자로 들고 빙빙 돌며 날아요.']}
];
const A5P=[
 {id:'a5joshua',n:'여호수아나무',r:'paddy',m:spiny({col:'#4a6a3a',sz:1.2}),f:['사실은 나무가 아니라 커다란 유카예요.','팔을 든 사람처럼 생겨서 이런 이름이 붙었어요.','모하비 사막에서만 자라요.']},
 {id:'a5creosote',n:'크레오소트덤불',r:'home',m:bush({col:'#6a8a4a',dot:'#f2d040',dn:8,sz:.8}),f:['비가 오면 사막 전체에 상큼한 냄새가 퍼져요.','한 덤불이 만 년 넘게 산 기록도 있어요.','주변에 다른 식물이 못 자라게 해요.']},
 {id:'a5beaver',n:'비버꼬리선인장',r:'mtn',m:cactusP({col:'#8a9ab0',fl:'#e83a8a'}),f:['납작한 줄기가 비버 꼬리를 닮았어요.','봄에 진분홍 꽃이 펴요.','몸에 물을 저장해요.']},
 {id:'a5poppy',n:'사막양귀비',r:'home',m:flower({petal:'#f4a020',center:'#e87010',pn:4,pr:1.2,pw:1.2,h:.35,n:4}),f:['비가 온 다음 사막을 주황빛으로 뒤덮어요.','씨앗은 비가 올 때까지 몇 년이고 기다려요.','캘리포니아의 주 꽃이에요.']},
 {id:'a5sage',n:'세이지브러시',r:'paddy',m:tuft({col:'#a8b8a0',n:10,h:.6}),f:['은빛 잎으로 햇볕을 반사해요.','비가 오면 상쾌한 냄새가 나요.','네바다의 주 식물이에요.']},
 {id:'a5barrel',n:'배럴선인장',r:'mtn',m:cactusP({col:'#5a8a4a',fl:'#f2d040'}),f:['통처럼 둥글고 통통한 선인장이에요.','남쪽으로 기울어져 자라서 ‘사막의 나침반’이라고 불려요.','꼭대기에 노란 꽃이 펴요.']}
];
const A5F=[
 {id:'a5pupfish',n:'데빌스홀송사리',w:'pond',m:fish({col:'#3a6ad8',belly:'#a8c8f0',deep:1,sz:.8}),f:'사막 한가운데 작은 샘에만 사는, 세상에서 가장 귀한 물고기 중 하나예요.'},
 {id:'a5shrimp',n:'투구새우',w:'pond',m:fish({col:'#8a7a5a',belly:'#c8b898',deep:.5,sz:.9}),f:'비가 와서 물웅덩이가 생기면 깨어나는 3억 년 전 모습 그대로의 생물이에요.'},
 {id:'a5dace',n:'스페클드데이스',w:'pond',m:fish({col:'#7a7a5a',belly:'#d8d0b8',spot:'#3a3a2a',sz:1}),f:'사막의 작은 샘과 시냇물에 사는 물고기예요.'}
];
const XDATA2={bd:[BDA,BDP,BDF],hl:[HLA,HLP,HLF],dz:[DZA,DZP,DZF],gc:[GCA,GCP,GCF],a51:[A5A,A5P,A5F],
 sa:[SAA,SAP,SAF],ga:[GAA,GAP,GAF],hi:[HIA,HIP,HIF],mg:[MGA,MGP,MGF],mn:[MNA,MNP,MNF],bo:[BOA,BOP,BOF],ys:[YSA,YSP,YSF],cr:[CRA,CRP,CRF]};
for(const k in XDATA2){const [a,p,f]=XDATA2[k];reg(a,'w_');reg(p,'p_');reg(f,'f_')}
const XMETA={
 hl:{flag:'🌺',name:'한라산 백록담',rank:1,RN:{home:'성판악 탐방로 입구',mtn:'백록담 분화구',flat:'동쪽 바닷가',paddy:'유채꽃 들판',val:'계곡과 곶자왈'},REM:{home:'🏕️',mtn:'🌋',flat:'🌊',paddy:'🌼',val:'🌿'},
  welcome:['🌺 제주 한라산에 왔어요!','🌋🦌🌼','바다 한가운데 화산이 솟아 만들어진 섬, 제주의 한가운데 산이에요. 꼭대기에는 흰 사슴이 물을 마셨다는 전설의 분화구 호수 ‘백록담’이 있어요!'],
  owl:[['한라산','한라산은 남한에서 가장 높은 산이야(1,947m). 주변에 작은 화산인 ‘오름’이 360개도 넘게 있지.'],['무엇을 하면 돼?','데크 계단을 따라 백록담까지 올라가 봐. 말라 가는 구상나무 숲도 살펴보고, 전설의 흰 사슴도 찾아보자!']]},
 dz:{flag:'🕊️',name:'비무장지대(DMZ)',rank:1,RN:{home:'통일 쉼터',mtn:'북쪽 산 (출입 금지)',flat:'동쪽 들판',paddy:'철원 두루미 논',val:'임진강'},REM:{home:'🏕️',mtn:'⛰️',flat:'🌾',paddy:'🦢',val:'🌊'},
  welcome:['🕊️ 비무장지대에 왔어요!','🕊️🦢🦌','남과 북 사이, 70년 넘게 사람이 들어가지 않은 땅이에요. 사람 발길이 끊기자 숲과 습지가 살아나 멸종위기 동물들의 보금자리가 됐어요. 철책 너머는 망원경으로만 볼 수 있어요!'],
  owl:[['비무장지대','한국 전쟁이 멈춘 뒤 남과 북이 서로 군대를 두지 않기로 한 땅이야. 길이가 250km쯤 돼.'],['무엇을 하면 돼?','평화 전망대에서 🔭 망원경으로 철책 너머 친구들을 관찰해 봐. 겨울엔 두루미가 논에 내려앉아!']]},
 gc:{flag:'🏜️',name:'그랜드캐니언',rank:1,RN:{home:'사우스림 캠프',mtn:'협곡 절벽',flat:'노스림',paddy:'사우스림 숲',val:'콜로라도강'},REM:{home:'🏕️',mtn:'🪨',flat:'🌲',paddy:'🌲',val:'🌊'},
  welcome:['🏜️ 그랜드캐니언에 왔어요!','🏜️🦅🐏','콜로라도강이 수백만 년 동안 땅을 깎아 만든 거대한 협곡이에요. 깊이가 1.8km나 되고, 절벽의 줄무늬 하나하나가 지구의 오랜 시간을 보여 줘요!'],
  owl:[['그랜드캐니언','절벽의 층은 책장 같아. 아래로 내려갈수록 더 오래된 시간이야. 맨 아래 바위는 20억 년 가까이 됐어!'],['무엇을 하면 돼?','유리 다리 스카이워크에서 협곡을 내려다보고, 지그재그 길로 강까지 내려가 봐. 하늘엔 콘도르가 날아!']]},
 a51:{flag:'👽',name:'51구역',rank:1,RN:{home:'사막 캠프',mtn:'사막 바위산',flat:'동쪽 사막',paddy:'여호수아나무 숲',val:'마른 개울'},REM:{home:'🏕️',mtn:'⛰️',flat:'🌵',paddy:'🌴',val:'🏜️'},
  welcome:['👽 51구역에 왔어요!','👽🦎🌵','미국 네바다 사막 한가운데 있는 비밀 기지 근처예요. 하얀 소금 호수 옆 철조망 너머는 들어갈 수 없어요. 밤하늘에 이상한 빛이 보인다는 소문이 있어요!'],
  owl:[['51구역','여기는 새 비행기를 몰래 시험하던 공군 기지야. 그래서 이상한 빛을 봤다는 이야기가 많아졌지.'],['무엇을 하면 돼?','뜨거운 사막에 사는 친구들을 찾아봐. 밤이 되면 더 많은 친구가 나와. 그리고… 하늘도 잘 봐!']]},
 bd:{flag:'🌋',name:'백두산 천지',rank:1,RN:{home:'백두산 베이스캠프',mtn:'천지 분화구',flat:'구름바다',paddy:'고산 화원',val:'장백폭포 골짜기'},REM:{home:'🏕️',mtn:'🌋',flat:'☁️',paddy:'🌼',val:'💦'},
  welcome:['🌋 백두산 천지에 왔어요!','🌋🐯☁️','한반도에서 가장 높은 산이에요. 꼭대기에는 화산이 터진 자리에 물이 고인 커다란 호수 ‘천지’가 있어요. 구름보다 높은 곳이라 발아래로 구름바다가 펼쳐져요!'],
  owl:[['백두산','백두산은 ‘하얀 머리 산’이라는 뜻이야. 하얀 돌(부석)과 눈 때문에 꼭대기가 늘 하얗게 보이거든. 천 년 전쯤 아주 큰 화산 폭발이 있었어.'],['무엇을 하면 돼?','나무 계단을 따라 꼭대기에 올라 천지를 내려다봐. 고산 화원의 꽃, 장백폭포, 절벽 위 산양도 찾아보고!'],['천지 괴물?','천지에 괴물이 산다는 소문이 있어. 정말일까? 호수를 잘 지켜봐!']]},
 af:{flag:'🦁',name:'아프리카 사바나',rank:3},am:{flag:'🌴',name:'아마존 열대우림',rank:4},po:{flag:'🐧',name:'극지방',rank:5},
 mn:{flag:'🐎',name:'몽골 초원',rank:3,RN:{home:'게르 캠프',mtn:'알타이 바위산',flat:'고비 사막',paddy:'끝없는 초원',val:'초원의 강'},REM:{home:'🏕️',mtn:'⛰️',flat:'🐫',paddy:'🐎',val:'🏞️'},
  welcome:['🐎 몽골 초원에 왔어요!','🐎🦅🐫','하늘과 땅이 맞닿은 끝없는 초원이에요. 유목민들은 둥근 집 ‘게르’를 짓고 가축과 함께 옮겨 다녀요. 야생말 타히와 쌍봉낙타를 찾아봐요!'],
  owl:[['몽골 초원','이곳은 겨울엔 영하 40도까지 내려가고 여름엔 뜨거워. 남쪽에는 고비 사막이 있지.'],['무엇을 하면 돼?','초원과 강, 바위산, 사막을 돌아다니며 친구들을 관찰해 봐. 바람에 물결치는 풀밭을 꼭 걸어 봐!']]},
 sa:{flag:'🐪',name:'사하라 사막',rank:4,RN:{home:'오아시스 캠프',mtn:'바위 고원',flat:'소금 사막',paddy:'모래 언덕',val:'와디 골짜기'},REM:{home:'🏕️',mtn:'🪨',flat:'🧂',paddy:'🐪',val:'🏜️'},
  welcome:['🐪 사하라 사막에 왔어요!','🐪🦊☀️','세상에서 가장 큰 더운 사막이에요. 낮에는 아주 뜨겁고 밤에는 쌀쌀해요. 그래서 많은 동물이 밤에 나와요. 오아시스를 찾아 쉬어 가요!'],
  owl:[['사하라 사막','사막에도 생명이 가득해. 동물들은 큰 귀, 털 난 발바닥, 혹처럼 더위와 목마름을 이겨 내는 재주를 가졌지.'],['무엇을 하면 돼?','모래 언덕과 와디, 바위 고원, 소금 사막을 탐험해 봐. 밤이 되면 사막여우와 날쥐가 나와!']]},
 ga:{flag:'🐢',name:'갈라파고스 제도',rank:5,RN:{home:'연구소 캠프',mtn:'화산 분화구',flat:'검은 용암 해안',paddy:'선인장 숲',val:'고지대 습지'},REM:{home:'🏕️',mtn:'🌋',flat:'🦎',paddy:'🌵',val:'🌿'},
  welcome:['🐢 갈라파고스 제도에 왔어요!','🐢🦎🐧','화산이 바다 위로 솟아올라 생긴 섬들이에요. 다른 곳에는 없는 동물이 많아서 다윈이 ‘진화’를 생각하게 된 곳이에요. 동물들이 사람을 무서워하지 않아요!'],
  owl:[['갈라파고스 제도','섬마다 조금씩 다르게 생긴 거북과 핀치가 살아. 오랜 시간 동안 섬의 환경에 맞게 변해 온 거야.'],['무엇을 하면 돼?','선인장 숲, 용암 해안, 화산 분화구를 탐험해 봐. 바닷가에서 🤿 잠수도 할 수 있어!']]},
 hi:{flag:'🏔️',name:'히말라야 고산',rank:6,RN:{home:'베이스캠프',mtn:'설산 봉우리',flat:'빙하 호수',paddy:'고산 초원',val:'랄리구라스 숲'},REM:{home:'🏕️',mtn:'🏔️',flat:'🧊',paddy:'🐂',val:'🌺'},
  welcome:['🏔️ 히말라야에 왔어요!','🏔️🐆🐂','세상에서 가장 높은 산들이 모인 곳이에요. 높이 올라갈수록 공기가 차갑고 산소가 적어요. 눈표범을 만나는 건 아주 큰 행운이에요!'],
  owl:[['히말라야 고산','산 아래에는 숲, 그 위에는 초원, 맨 위에는 눈과 얼음이 있어. 높이에 따라 사는 생물이 달라지지.'],['무엇을 하면 돼?','랄리구라스 숲에서 시작해 고산 초원을 지나 설산 봉우리까지 올라가 봐!']]},
 mg:{flag:'🦎',name:'마다가스카르',rank:6,RN:{home:'마을 캠프',mtn:'칭기 바위 숲',flat:'맹그로브 해안',paddy:'바오바브 길',val:'열대 우림'},REM:{home:'🏕️',mtn:'🪨',flat:'🌊',paddy:'🌳',val:'🌿'},
  welcome:['🦎 마다가스카르에 왔어요!','🐒🦎🌳','아주 오래전 아프리카 대륙에서 떨어져 나온 큰 섬이에요. 여기 사는 동물과 식물 대부분이 세상에서 이곳에만 살아요!'],
  owl:[['마다가스카르','이 섬은 오랫동안 홀로 떨어져 있어서 여우원숭이와 카멜레온처럼 특별한 생물들이 생겨났어.'],['무엇을 하면 돼?','바오바브 길을 걷고, 열대 우림과 뾰족한 칭기 바위 숲을 탐험해 봐!']]},
 bo:{flag:'🦧',name:'보르네오 열대섬',rank:7,RN:{home:'정글 캠프',mtn:'석회암 봉우리',flat:'맹그로브 해안',paddy:'열대 우림',val:'정글 강'},REM:{home:'🏕️',mtn:'🗻',flat:'🌊',paddy:'🦧',val:'🛶'},
  welcome:['🦧 보르네오에 왔어요!','🦧🌺🦜','세계에서 세 번째로 큰 섬이에요. 아주 오래된 열대우림에 오랑우탄과 코주부원숭이, 세상에서 가장 큰 꽃 라플레시아가 살아요.'],
  owl:[['보르네오 열대섬','이 숲은 1억 년이 넘은 아주 오래된 숲이야. 하지만 숲이 줄어들어서 많은 동물이 보호가 필요해.'],['무엇을 하면 돼?','열대 우림과 정글 강, 석회암 봉우리, 맹그로브 해안을 탐험해 봐. 나무 위를 꼭 살펴봐!']]},
 ys:{flag:'🦬',name:'옐로스톤',rank:7,RN:{home:'산장 캠프',mtn:'로키 산자락',flat:'간헐천 분지',paddy:'라마 계곡 초원',val:'옐로스톤 강'},REM:{home:'🏕️',mtn:'🏔️',flat:'♨️',paddy:'🦬',val:'🏞️'},
  welcome:['🦬 옐로스톤에 왔어요!','🦬🐺♨️','세계 최초의 국립공원이에요. 땅속 뜨거운 마그마 덕분에 뜨거운 물이 하늘로 솟구치는 간헐천과 무지개색 온천이 있어요!'],
  owl:[['옐로스톤','늑대가 돌아오고 나서 사슴이 강가를 덜 뜯어 먹게 되었고, 나무가 다시 자라 비버도 늘어났대. 생태계는 모두 연결돼 있어!'],['무엇을 하면 돼?','들소가 사는 초원과 강, 산자락, 간헐천 분지를 탐험해 봐. 김이 오르는 간헐천을 찾아봐!']]},
 cr:{flag:'🪸',name:'산호초 바다',rank:8,RN:{home:'야자 섬 캠프',mtn:'작은 화산 언덕',flat:'산호 해변',paddy:'야자 숲',val:'석호'},REM:{home:'🏕️',mtn:'⛰️',flat:'🐢',paddy:'🌴',val:'🏝️'},
  welcome:['🪸 산호초 바다에 왔어요!','🐢🐠🪸','맑고 따뜻한 바다 한가운데의 작은 섬이에요. 바닷속 산호초에는 지구 바다 생물의 4분의 1이 살아요. 바닷가에서 🤿 잠수해 봐요!'],
  owl:[['산호초 바다','산호는 식물처럼 보이지만 사실 아주 작은 동물들이 모여 사는 거야. 바다가 너무 뜨거워지면 산호가 하얗게 변해 버려.'],['무엇을 하면 돼?','해변과 야자 숲, 석호를 탐험하고 바닷가에서 꼭 🤿 잠수해 봐!']]}};
for(const k of ['af','am','po'])Object.assign(XMETA[k],{RN:XDATA[k].RN,REM:XDATA[k].REM});
window.XMETA=XMETA;

const XL={af:[AFA,AFP,AFF],am:[AMA,AMP,AMF],po:[POA,POP,POF]}[REG]||XDATA2[REG];
if(XL){window.WILD=Object.assign({animals:XL[0],plants:XL[1],fish:XL[2]},XDATA[REG]||XMETA[REG])}
else window.WILD={animals:AU?AUA:KRA,plants:AU?AUP:KRP,fish:AU?AUF:KRF,
  RN:AU?{home:'캠프 주변',mtn:'붉은 바위산',flat:'맹그로브 갯벌',paddy:'초원',val:'개울',bamboo:'개울'}:{home:'캠프 주변',mtn:'북쪽 산',flat:'동쪽 갯벌',paddy:'남쪽 논·들판',val:'서쪽 계곡',bamboo:'대나무숲'}};
})();
