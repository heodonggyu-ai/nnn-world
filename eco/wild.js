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
  b.add(S(F,0,ll+.1*s,0,.15*s*(o.bw||1),.14*s,.27*s*(o.bl||1)));if(o.belly)b.add(S(o.belly,0,ll+.06*s,.02*s,.12*s*(o.bw||1),.09*s,.22*s*(o.bl||1)));if(o.rump)b.add(S(o.rump,0,ll+.14*s,-.24*s*(o.bl||1),.1*s,.1*s,.05*s));if(o.mark)o.mark(b,s,ll);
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
const AU=(()=>{try{return localStorage.getItem('nnneco_region')==='au'}catch(e){return false}})();const reg=(L,pre)=>L.forEach(o=>{B[pre+o.id]=typeof o.m==='function'?o.m:()=>G()});
reg(KRA,'w_');reg(KRP,'p_');reg(KRF,'f_');reg(AUA,'w_');reg(AUP,'p_');reg(AUF,'f_');
window.WILD={animals:AU?AUA:KRA,plants:AU?AUP:KRP,fish:AU?AUF:KRF,
  RN:AU?{home:'캠프 주변',mtn:'붉은 바위산',flat:'맹그로브 갯벌',paddy:'초원',val:'개울',bamboo:'개울'}:{home:'캠프 주변',mtn:'북쪽 산',flat:'동쪽 갯벌',paddy:'남쪽 논·들판',val:'서쪽 계곡',bamboo:'대나무숲'}};
})();
