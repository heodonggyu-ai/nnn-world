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
const XL={af:[AFA,AFP,AFF],am:[AMA,AMP,AMF],po:[POA,POP,POF]}[REG];
if(XL){window.WILD=Object.assign({animals:XL[0],plants:XL[1],fish:XL[2]},XDATA[REG])}
else window.WILD={animals:AU?AUA:KRA,plants:AU?AUP:KRP,fish:AU?AUF:KRF,
  RN:AU?{home:'캠프 주변',mtn:'붉은 바위산',flat:'맹그로브 갯벌',paddy:'초원',val:'개울',bamboo:'개울'}:{home:'캠프 주변',mtn:'북쪽 산',flat:'동쪽 갯벌',paddy:'남쪽 논·들판',val:'서쪽 계곡',bamboo:'대나무숲'}};
})();
