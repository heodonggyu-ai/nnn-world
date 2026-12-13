/* 생태 여권 — 3D 종이 디오라마 세계 (three r128, 전역 THREE) */
(function(){
const A=window.Art,P=A.P;
const X0=-7,X1=7,D=5,Z0=-D/2,FZ=D/2+.2,WZ=D/2+.16;
const bowl=x=>{const a=1.2,b=5.6;if(x<=a||x>=b)return 0;const t=(x-a)/(b-a);return Math.sin(t*Math.PI)*2.1+Math.sin(t*9)*.05};
const tops=[x=>0.04*Math.sin(x*1.7),x=>-1.05+.12*Math.sin(x*1.3+1),x=>-2.05+.1*Math.sin(x*1.1+2)],BOT=-3.1;
/* 자리 */
const POS={oak:{x:-4.45,z:0},sap:{x:-4.42,y:1.9,z:.3},pile:{x:-1.85,z:.35},pocket:{x0:-2.9,x1:-.95,y0:-1.25,y1:-.35},beetlePupa:{x:-2.6,y:-1.85},
  log:{x:-6.15,z:1.25},logFace:{x:-6.15,y:.36,z:2.28},burrow:{x:.15,y:-1.85},rocks:{x:.55,z:1.85},
  pond:{a:1.2,b:5.6},pad:{x:3.5,z:1.2},plants:[[1.7,1.7],[2.45,2.05],[4.55,2.05],[5.2,1.55]],bank:{x:6.25,z:1.8},fflyPupa:{x:6.35,y:-.6},
  flowers:[[-6.4,1.9],[-5.55,.9],[-3.25,1.9],[.95,1.1],[6.35,.6],[6.7,2]],frogSleep:[[.9,-.7],[6.55,-1.05]]};
let R,SC,cam,hemi,sun,moon,skyCv,skyTex,stars,rain,grainTex,ctr;
const pickables=[];const texCache={};const seasonMats={};
function tex(key,style){const k=key+'|'+(style||0);if(texCache[k])return texCache[k];const cv=A.render(key,4,style);const t=new THREE.CanvasTexture(cv);t.anisotropy=4;texCache[k]={t,w:cv.width,h:cv.height};return texCache[k]}
function cvTex(cv){const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return{t,w:cv.width,h:cv.height}}
/* 종이 오림 하나 */
function cut(T,worldW,o){o=o||{};const wH=worldW*T.h/T.w;const g=new THREE.PlaneGeometry(worldW,wH);if(o.anchor==='bottom')g.translate(0,wH/2,0);
  const mat=new THREE.MeshLambertMaterial({map:T.t,alphaTest:.5,side:THREE.DoubleSide});const m=new THREE.Mesh(g,mat);
  m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:T.t,alphaTest:.5});m.castShadow=!o.noShadow;m.receiveShadow=true;
  const grp=new THREE.Group();grp.add(m);grp.userData.mesh=m;grp.userData.ww=worldW;grp.userData.anchor=o.anchor;
  if(!o.thin){const b=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:T.t,alphaTest:.5,side:THREE.DoubleSide,color:0xb8a890}));b.position.z=-.022;b.customDepthMaterial=m.customDepthMaterial;b.castShadow=!o.noShadow;grp.add(b);grp.userData.back=b}
  return grp}
function setArt(grp,key,worldW){const T=tex(key);const m=grp.userData.mesh;if(m.material.map===T.t&&grp.userData.ww===worldW)return;const wH=worldW*T.h/T.w;const g=new THREE.PlaneGeometry(worldW,wH);if(grp.userData.anchor==='bottom')g.translate(0,wH/2,0);
  m.geometry.dispose();m.geometry=g;m.material.map=T.t;m.material.needsUpdate=true;m.customDepthMaterial.map=T.t;m.customDepthMaterial.needsUpdate=true;if(grp.userData.back){grp.userData.back.geometry=g;grp.userData.back.material.map=T.t;grp.userData.back.material.needsUpdate=true}grp.userData.ww=worldW}
function drawCut(fn,cw,ch){const cv=document.createElement('canvas');cv.width=cw*4;cv.height=ch*4;const c=cv.getContext('2d');c.scale(4,4);const S=A.makeStyle(c,0);fn(S,c);return cvTex(cv)}
function stand(T,worldW,x,y,z,o){const g=cut(T,worldW,o);g.position.set(x,y,z);if(o&&o.ry!=null)g.rotation.y=o.ry;if(o&&o.rx!=null)g.rotation.x=o.rx;if(o&&o.rz!=null)g.rotation.z=o.rz;SC.add(g);return g}
function PM(col){return new THREE.MeshLambertMaterial({color:new THREE.Color(col),map:grainTex})}
function put(m,x,y,z,o){m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(o&&o.r)m.rotation.set(...o.r);SC.add(m);return m}
function hitBox(w,h,d,x,y,z,data){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);m.userData.pick=data;SC.add(m);pickables.push(m);return m}

/* ---------- 만들기 ---------- */
const W={};
function init(host){
  R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;host.appendChild(R.domElement);
  SC=new THREE.Scene();skyCv=document.createElement('canvas');skyCv.width=4;skyCv.height=256;skyTex=new THREE.CanvasTexture(skyCv);SC.background=skyTex;
  /* 종이 결 */const pc=document.createElement('canvas');pc.width=pc.height=512;{const c=pc.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,512,512);const id=c.getImageData(0,0,512,512),d=id.data,r=A.rng(7);for(let i=0;i<d.length;i+=4){const n=238+r()*17;d[i]=d[i+1]=d[i+2]=n}c.putImageData(id,0,0);c.strokeStyle='rgba(170,155,130,.18)';for(let i=0;i<260;i++){c.beginPath();const x=r()*512,y=r()*512;c.moveTo(x,y);c.lineTo(x+r()*30,y+r()*6);c.stroke()}}
  grainTex=new THREE.CanvasTexture(pc);grainTex.wrapS=grainTex.wrapT=THREE.RepeatWrapping;grainTex.repeat.set(1.5,1.5);
  hemi=new THREE.HemisphereLight(0xfffaf0,0xb89a78,.72);SC.add(hemi);
  sun=new THREE.DirectionalLight(0xfff4e0,.72);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});sun.shadow.bias=-.001;sun.shadow.radius=5;SC.add(sun);SC.add(sun.target);
  cam=new THREE.PerspectiveCamera(32,1,.1,200);
  buildGround();buildWorld();
  ctr={yaw:-.18,pitch:.32,dist:17,tx:0,ty:.3,tyaw:-.18,tpitch:.32,tdist:17,ttx:0};
  resize();window.addEventListener('resize',resize);
  return W}
function resize(){const w=R.domElement.parentElement.clientWidth,h=R.domElement.parentElement.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?50:34;cam.updateProjectionMatrix();ctr.tdist=w<h?31:19.5;ctr.tty=w<h?-.6:.3;}

function buildGround(){
  W.soil=[];const scol=[P.soil1,P.soil2,P.soil3];
  for(let i=0;i<3;i++){const sh=new THREE.Shape();const N=110;const top=[],bot=[];for(let k=0;k<=N;k++){const x=X0+(X1-X0)*k/N;const yb=i<2?tops[i+1](x):BOT;let yt=Math.min(tops[i](x),-bowl(x));if(yt<yb)yt=yb;top.push([x,yt]);bot.push([x,yb])}
    sh.moveTo(top[0][0],top[0][1]);top.forEach(p=>sh.lineTo(p[0],p[1]));for(let k=N;k>=0;k--)sh.lineTo(bot[k][0],bot[k][1]);
    W.soil.push(put(new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:D+(2-i)*.06,bevelEnabled:false}),PM(scol[i])),0,0,Z0))}
  W.grassMat=PM(P.grass);
  for(const [a,b] of [[X0,1.18],[5.62,X1]]){const s=new THREE.Shape();const n=60;s.moveTo(a,tops[0](a)-.02);for(let k=0;k<=n;k++){const x=a+(b-a)*k/n;s.lineTo(x,tops[0](x)+.1)}for(let k=n;k>=0;k--){const x=a+(b-a)*k/n;s.lineTo(x,tops[0](x)-.12-.06*Math.abs(Math.sin(x*7.3)))}
    put(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:D+.2,bevelEnabled:false}),W.grassMat),0,0,Z0-.04)}
  {const s=new THREE.Shape();const n=60,a=1.2,b=5.6;s.moveTo(a,-.04);for(let k=0;k<=n;k++){const x=a+(b-a)*k/n;s.lineTo(x,-bowl(x))}s.lineTo(b,-.04);
    W.waterMat=new THREE.MeshPhongMaterial({color:new THREE.Color(P.water),transparent:true,opacity:.5,shininess:30,depthWrite:false});const w=put(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:D+.1,bevelEnabled:false}),W.waterMat),0,0,Z0);w.castShadow=false;
    W.surfMat=new THREE.MeshPhongMaterial({color:new THREE.Color(P.water2),transparent:true,opacity:.5,shininess:90});const top=put(new THREE.Mesh(new THREE.PlaneGeometry(b-a,D+.1),W.surfMat),(a+b)/2,-.03,0,{r:[-Math.PI/2,0,0]});top.castShadow=false}
  /* 받침 */const p=put(new THREE.Mesh(new THREE.PlaneGeometry(90,90),PM('#efe5cf')),0,-3.12,0,{r:[-Math.PI/2,0,0]});p.castShadow=false;W.table=p}
function buildWorld(){
  /* 하늘·산 */function hill(y,amp,sd,col,z,w){const s=new THREE.Shape();const n=60;s.moveTo(-w/2,-3.2);for(let k=0;k<=n;k++){const x=-w/2+w*k/n;s.lineTo(x,y+Math.sin(x*.55+sd)*amp+Math.sin(x*1.4+sd*2)*amp*.35)}s.lineTo(w/2,-3.2);return put(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),PM(col)),0,0,z)}
  W.hills=[hill(2.4,.9,2,'#c4e2c8',-14,54),hill(1.3,.8,5,P.hill1,-10,46),hill(.4,.6,8,P.hill2,-6.5,38)];W.hills.forEach(h=>{h.receiveShadow=false;h.castShadow=false});
  W.sun=stand(drawCut((S,c)=>S.fill(()=>A.smooth(c,A.blob(60,60,52,52,3,.05,16)),'sun'),120,120),2.2,7.5,5.4,-12);
  W.moon=stand(drawCut((S,c)=>{S.fill(()=>{c.beginPath();c.arc(60,60,48,0,7)},'#fff6cc');S.fill(()=>{c.beginPath();c.arc(80,48,40,0,7)},'#00000000',{edge:false})},120,120),1.8,-6.5,5.8,-12);
  /* 초승달 모양 다시 */{const cv=document.createElement('canvas');cv.width=cv.height=240;const c=cv.getContext('2d');c.fillStyle='#fff6cc';c.beginPath();c.arc(120,120,96,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(160,96,82,0,7);c.fill();const t=new THREE.CanvasTexture(cv);W.moon.userData.mesh.material.map=t;W.moon.userData.mesh.material.needsUpdate=true;W.moon.userData.mesh.material.emissive=new THREE.Color(0x777755);W.moon.remove(W.moon.userData.back)}
  W.clouds=[];for(const [x,y,z,s,sd] of [[-7,5.4,-8,1,4],[1.5,6.2,-11,.8,7],[5,4.4,-5,.6,9]])W.clouds.push(stand(drawCut((S,c)=>{S.fill(()=>A.smooth(c,A.blob(90,50,62,26,sd,.1)),'cloud');S.fill(()=>A.smooth(c,A.blob(120,36,40,26,sd+1,.1)),'cloud')},180,90),3.2*s,x,y,z));
  /* 별 */{const g=new THREE.BufferGeometry();const n=180,pos=new Float32Array(n*3),r=A.rng(11);for(let i=0;i<n;i++){pos[i*3]=(r()-.5)*60;pos[i*3+1]=2+r()*16;pos[i*3+2]=-16-r()*4}g.setAttribute('position',new THREE.BufferAttribute(pos,3));stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xfffbe0,size:.14,transparent:true,opacity:0}));SC.add(stars)}
  /* 비 */{const n=500,g=new THREE.BufferGeometry(),pos=new Float32Array(n*6),r=A.rng(5);for(let i=0;i<n;i++){const x=(r()-.5)*16,y=r()*12,z=(r()-.5)*8;pos.set([x,y,z,x-.05,y-.35,z],i*6)}g.setAttribute('position',new THREE.BufferAttribute(pos,3));rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xcfe6f5,transparent:true,opacity:0}));SC.add(rain)}
  /* 참나무 */
  W.trunk=stand(drawCut((S,c)=>{S.fill(()=>{c.beginPath();c.moveTo(20,300);c.bezierCurveTo(32,180,16,100,34,10);c.lineTo(76,10);c.bezierCurveTo(82,90,72,180,92,300);c.closePath()},'trunk');S.line(()=>{c.beginPath();c.moveTo(48,260);c.quadraticCurveTo(52,180,46,110);c.moveTo(66,230);c.quadraticCurveTo(70,160,64,90)},2,'trunk2')},112,300),1.15,POS.oak.x,-.05,POS.oak.z,{anchor:'bottom'});
  W.sapSpot=stand(drawCut((S,c)=>S.fill(()=>A.smooth(c,A.blob(20,26,14,20,7,.1,10)),'#5a3418'),40,52),.32,POS.sap.x,POS.sap.y-.05,POS.sap.z-.06,{thin:1});
  W.canopy=[];W.canopySpec=[[-5.3,3.9,-.5,150,105,1,0],[-3.6,4,-.4,150,105,2,0],[-4.5,4.7,-.2,180,125,3,1],[-5.6,3.4,.5,95,70,4,1],[-3.3,3.5,.55,105,75,5,1],[-4.4,4.1,.9,120,80,6,0]];
  W.canopyTex={};const seasCol={0:['#7fc76a','#a6dc84'],1:[P.canopy,P.canopy2],2:['#e0913a','#f2c04a'],3:['#c9d6c8','#e4ece2']};
  for(const s of [0,1,2]){W.canopyTex[s]=W.canopySpec.map(([x,y,z,rx,ry,sd,ci])=>drawCut((S,c)=>{S.fill(()=>A.smooth(c,A.blob(rx+8,ry+8,rx,ry,sd,.14)),seasCol[s][ci]);if(s===0){const r=A.rng(sd);for(let i=0;i<6;i++){S.dot(rx+8+(r()-.5)*rx*1.3,ry+8+(r()-.5)*ry*1.2,5,'#ffe0ea')}}},rx*2+16,ry*2+16))}
  W.canopySpec.forEach((s,i)=>{const [x,y,z,rx,ry]=s;W.canopy.push(stand(W.canopyTex[1][i],rx/62,x,y,z))});
  W.bare=stand(drawCut((S,c)=>{S.line(()=>{c.beginPath();c.moveTo(150,260);c.lineTo(150,140);c.moveTo(150,170);c.quadraticCurveTo(90,120,60,70);c.moveTo(150,150);c.quadraticCurveTo(210,110,240,60);c.moveTo(150,140);c.lineTo(140,40);c.moveTo(100,115);c.lineTo(80,130);c.moveTo(205,105);c.lineTo(230,115)},9,'trunk')},300,270),4.2,POS.oak.x,2.3,.05,{anchor:'bottom'});W.bare.visible=false;
  W.acorns=[];for(const [x,y,z] of [[-5.3,3.3,1],[-3.6,3.5,1.05],[-4.6,3.1,1.15]])W.acorns.push(stand(drawCut((S)=>A.D.acorn(S,20,22,1.6),40,44),.32,x,y,z));
  hitBox(1.4,4.5,1.2,POS.oak.x,2.2,POS.oak.z,{kind:'oak'});
  /* 낙엽 더미 */W.pileTex=[];for(const lv of [0,1,2,3])W.pileTex.push(drawCut((S,c)=>{const r=A.rng(21);const n=[10,24,40,56][lv];const hgt=[14,26,40,52][lv];for(let i=0;i<n;i++){const x=20+r()*260,y=78-r()*hgt*Math.sin((x-20)/260*Math.PI),a=r()*6;S.fill(()=>{c.save();c.translate(x,y);c.rotate(a);A.leaf(c,11);c.restore()},['litter','acorn','soil1'][i%3])}},300,84));
  W.pile=stand(W.pileTex[1],2.6,POS.pile.x,-.02,POS.pile.z,{anchor:'bottom'});hitBox(2.8,.8,2.2,POS.pile.x,.25,POS.pile.z,{kind:'pile'});
  /* 단면 장식 */
  W.pocket=stand(drawCut((S,c)=>{S.fill(()=>A.smooth(c,A.blob(150,80,140,70,21,.12)),'litter');const r=A.rng(12);for(let i=0;i<34;i++){const x=30+r()*240,y=30+r()*100,a=r()*6;S.fill(()=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(0,0,8,3.5,0,0,7);c.restore()},r()<.5?'soil2':'acorn')}},300,160),2.6,-1.9,-1.42,FZ,{thin:1,anchor:'bottom'});
  hitBox(2.6,1.3,.3,-1.9,-.75,FZ,{kind:'pocket'});
  stand(drawCut((S,c)=>{S.line(()=>{c.beginPath();c.moveTo(150,0);c.bezierCurveTo(120,60,70,80,40,140);c.moveTo(170,0);c.bezierCurveTo(200,70,250,90,280,150);c.moveTo(150,10);c.bezierCurveTo(160,80,140,140,156,200)},8,'trunk2')},320,210),2.9,POS.oak.x,-2.3,FZ-.02,{thin:1,anchor:'bottom'});
  /* 굴 */stand(drawCut((S,c)=>{S.line(()=>{c.beginPath();c.moveTo(140,6);c.bezierCurveTo(150,60,60,70,70,120);c.lineTo(66,150)},26,'soil3');S.fill(()=>A.smooth(c,A.blob(70,170,62,40,33,.08,16)),'soil3');S.fill(()=>A.smooth(c,A.blob(66,178,50,26,34,.08,14)),'#c9a36a')},180,220),1.8,POS.burrow.x+.15,-2.25,FZ-.01,{thin:1,anchor:'bottom'});
  hitBox(1.4,1,.3,POS.burrow.x,POS.burrow.y,FZ,{kind:'burrow'});
  W.store=[];for(let i=0;i<8;i++){const g=stand(drawCut((S)=>A.D.acorn(S,20,22,1.6),40,44),.22,POS.burrow.x-.45+i*.13+(i%2)*.03,POS.burrow.y-.28+(i%3)*.06,FZ+.03,{thin:1});g.visible=false;W.store.push(g)}
  W.rocks=stand(drawCut((S,c)=>{for(const [x,y,rx,ry,sd] of [[40,60,32,22,1],[86,64,30,18,2],[64,36,26,18,3]])S.fill(()=>A.smooth(c,A.blob(x,y,rx,ry,sd,.12,12)),'rock');S.fill(()=>{c.beginPath();c.ellipse(62,72,14,9,0,0,7)},'#3a2a20')},130,86),.9,POS.rocks.x,-.02,POS.rocks.z,{anchor:'bottom'});
  /* 땅속 돌 */{const r=A.rng(5);for(let i=0;i<16;i++){const x=X0+.6+r()*(X1-X0-1.2),y=-.5-r()*2.4;if(bowl(x)>-y-.25&&x>1&&x<5.8)continue;if(x>-3.4&&x<-.4&&y>-1.7)continue;if(x>-.8&&x<1.2&&y<-1.2)continue;stand(drawCut((S,c)=>S.fill(()=>A.smooth(c,A.blob(30,20,22,14,i+30,.2,10)),A.shade(P.soil3,1.15)),60,40),.35+r()*.25,x,y,FZ-.03,{thin:1})}}
  /* 고목 자리 */W.logMark=stand(drawCut((S,c)=>{c.setLineDash([8,8]);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;c.beginPath();c.ellipse(80,40,72,30,0,0,7);c.stroke();c.setLineDash([]);c.fillStyle='rgba(255,255,255,.85)';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('고목 자리',80,48)},160,80),1.6,POS.log.x,.03,POS.log.z,{rx:-Math.PI/2,thin:1,noShadow:true});
  W.log=new THREE.Group();{const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.46,2.1,12),PM(P.log));body.rotation.x=Math.PI/2;body.castShadow=body.receiveShadow=true;W.log.add(body);
    const face=stand(drawCut((S,c)=>{S.fill(()=>{c.beginPath();c.arc(60,60,56,0,7)},'login');S.line(()=>{c.beginPath();for(const r of [40,26,12]){c.moveTo(60+r,60);c.arc(60,60,r,0,7)}},2,'rgba(140,90,50,.5)');S.line(()=>{c.beginPath();c.moveTo(30,40);c.bezierCurveTo(50,70,80,30,95,80)},8,'#8a6040')},120,120),.86,0,0,1.06,{thin:1});SC.remove(face);W.log.add(face)}
  W.log.position.set(POS.log.x,.4,POS.log.z);W.log.visible=false;SC.add(W.log);hitBox(1.8,1,2.3,POS.log.x,.4,POS.log.z,{kind:'log'});
  /* 연못 소품 */W.pad=stand(drawCut((S,c)=>S.fill(()=>{c.beginPath();c.ellipse(60,30,56,26,0,.25,6.05);c.lineTo(60,30);c.closePath()},'pad'),120,60),1.5,POS.pad.x,.0,POS.pad.z,{rx:-Math.PI/2});
  hitBox(4.2,2.3,D,3.4,-1,0,{kind:'pond'});
  W.plants=POS.plants.map(([x,z],i)=>{const g=stand(drawCut((S)=>A.D.reed(S,20,10,300),40,320),.34,x,-bowl(x)+.05,z,{anchor:'bottom'});g.visible=false;return g});
  W.plantMarks=POS.plants.map(([x,z])=>{const g=stand(drawCut((S,c)=>{c.setLineDash([6,6]);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=4;c.beginPath();c.arc(40,40,32,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.95)';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('+',40,50)},80,80),.5,x,.02,z,{rx:-Math.PI/2,thin:1,noShadow:true});g.visible=false;return g});
  POS.plants.forEach(([x,z],i)=>hitBox(.6,2.6,.6,x,-.2,z,{kind:'plantSlot',i}));
  /* 물가 둑·이끼 */stand(drawCut((S,c)=>{S.fill(()=>A.smooth(c,A.blob(70,40,64,22,44,.08,16)),'moss');for(let i=0;i<6;i++)S.dot(20+i*20,36+(i%2)*6,4,'#9cc860')},140,70),1.3,POS.bank.x,-.02,POS.bank.z,{anchor:'bottom'});
  hitBox(1.4,.8,1.4,POS.bank.x,.2,POS.bank.z,{kind:'bank'});
  /* 꽃 자리 */W.flowers=POS.flowers.map(([x,z],i)=>{const g=stand(drawCut((S)=>A.D.flower(S,20,6,50,['flower','#ffe07a','#ffffff','#c8a0ff','flower','#ffe07a'][i]),40,60),.5,x,0,z,{anchor:'bottom'});g.visible=false;return g});
  W.flowerMarks=POS.flowers.map(([x,z])=>{const g=stand(drawCut((S,c)=>{c.setLineDash([6,6]);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=4;c.beginPath();c.arc(40,40,32,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.95)';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('+',40,50)},80,80),.5,x,.06,z,{rx:-Math.PI/2,thin:1,noShadow:true});g.visible=false;return g});
  POS.flowers.forEach(([x,z],i)=>hitBox(.6,.9,.6,x,.3,z,{kind:'flowerSlot',i}));
  /* 풀 */{const r=A.rng(41);W.grass=[];const tufts=[0,1,2].map(k=>drawCut((S,c)=>{for(let j=0;j<3;j++)S.line(()=>{c.beginPath();c.moveTo(10+j*5,40);c.quadraticCurveTo(12+j*5,40-10-k*4,8+j*6+(j-1)*4,40-16-k*5)},2.4,j%2?'grass':'grass2')},30,42));
    for(let i=0;i<70;i++){const x=X0+.2+r()*(X1-X0-.4),z=Z0+.2+r()*(D-.4);if(x>1.05&&x<5.75)continue;if(Math.hypot(x-POS.pile.x,z-POS.pile.z)<1.2)continue;W.grass.push(stand(tufts[i%3],.3,x,0,z,{anchor:'bottom',ry:(r()-.5)*1.2,thin:1}))}}
  /* 개구리 겨울잠 자리 표시용 없음 */
}

/* ---------- 환경 (시간·계절·날씨) ---------- */
const lerp=(a,b,t)=>a+(b-a)*t;function mixC(a,b,t){const A1=new THREE.Color(a),B1=new THREE.Color(b);return A1.lerp(B1,t)}
let curSeason=-1;
function setEnv(env){/* env: tod 0..1, season 0..3, rain 0..1 */
  const t=env.tod;const dayK=t<.05?t/.05:t<.6?1:t<.67?1-(t-.6)/.07:0;const dawn=t<.08||(t>.58&&t<.7);
  const sky=[[0,'#1c2448','#3a3f6b'],[.5,'#f2a07a','#f9d7a8'],[1,P.sky,P.sky2]];
  let top,bot;if(dayK<.5){top=mixC(sky[0][1],sky[1][1],dayK*2);bot=mixC(sky[0][2],sky[1][2],dayK*2)}else{top=mixC(sky[1][1],sky[2][1],(dayK-.5)*2);bot=mixC(sky[1][2],sky[2][2],(dayK-.5)*2)}
  if(env.rain>0){top.lerp(new THREE.Color('#8a96a6'),env.rain*.6);bot.lerp(new THREE.Color('#b8bec4'),env.rain*.6)}
  const c=skyCv.getContext('2d');const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,'#'+top.getHexString());g.addColorStop(.75,'#'+bot.getHexString());g.addColorStop(1,'#'+bot.getHexString());c.fillStyle=g;c.fillRect(0,0,4,256);skyTex.needsUpdate=true;
  const sa=(t-.05)/.62*Math.PI;sun.position.set(-Math.cos(sa)*12,Math.max(2,Math.sin(sa)*13),9);
  const night=1-dayK;sun.intensity=lerp(.18,.72,dayK)*(1-env.rain*.45);sun.color.set(dayK>.3?0xfff4e0:0x9fb0ff);if(night>.5)sun.position.set(7,10,8);
  hemi.intensity=lerp(.34,.72,dayK)*(1-env.rain*.25);crGlow((1-dayK)*.55+env.rain*.15);hemi.color=mixC('#8a98d8','#fffaf0',dayK);hemi.groundColor=mixC('#3a3550','#b89a78',dayK);
  W.sun.visible=dayK>.05;W.sun.position.y=2+Math.sin(Math.max(0,sa))*4;W.sun.position.x=lerp(9,-9,Math.min(1,Math.max(0,(t-.05)/.62)));
  W.moon.visible=night>.4;stars.material.opacity=Math.max(0,night-.3)*1.2*(1-env.rain);
  rain.material.opacity=env.rain*.7;
  for(const cl of W.clouds){cl.userData.mesh.material.color=mixC('#6a7090','#ffffff',dayK)}
  if(env.season!==curSeason){curSeason=env.season;const s=env.season;
    W.grassMat.color.set([ '#8fd16a',P.grass,'#b5b85a','#eef2ee'][s]);
    W.canopy.forEach((m,i)=>{m.visible=s!==3;if(s!==3){const T=W.canopyTex[s][i];m.userData.mesh.material.map=T.t;m.userData.mesh.material.needsUpdate=true;m.userData.mesh.customDepthMaterial.map=T.t;if(m.userData.back){m.userData.back.material.map=T.t;m.userData.back.material.needsUpdate=true}}});
    W.bare.visible=s===3;W.acorns.forEach(a=>a.visible=s===2);W.grass.forEach(gr=>gr.visible=s!==3);
    W.surfMat.color.set(s===3?'#e8f2f6':P.water2);W.surfMat.opacity=s===3?.85:.5;
    W.hills[1].material.color.set(['#a8d6a0',P.hill1,'#c8c48a','#dde4dc'][s]);W.hills[2].material.color.set(['#8cc888',P.hill2,'#b0a870','#cfd8cf'][s]);}
  W.nightK=night}
function tick(dt,t){/* 비 떨어지기 */if(rain.material.opacity>0){const p=rain.geometry.attributes.position;for(let i=0;i<p.count;i+=2){let y=p.getY(i)-dt*9;if(y<-.2)y+=12;p.setY(i,y);p.setY(i+1,y-.35)}p.needsUpdate=true}
  for(const cl of W.clouds){cl.position.x+=dt*.08;if(cl.position.x>12)cl.position.x=-12}
  /* 카메라 */const k=Math.min(1,dt*6);ctr.yaw+=(ctr.tyaw-ctr.yaw)*k;ctr.pitch+=(ctr.tpitch-ctr.pitch)*k;ctr.dist+=(ctr.tdist-ctr.dist)*k;ctr.tx+=(ctr.ttx-ctr.tx)*k;ctr.ty+=((ctr.tty??.3)-ctr.ty)*k;
  cam.position.set(ctr.tx+Math.sin(ctr.yaw)*Math.cos(ctr.pitch)*ctr.dist,ctr.ty+Math.sin(ctr.pitch)*ctr.dist,Math.cos(ctr.yaw)*Math.cos(ctr.pitch)*ctr.dist);cam.lookAt(ctr.tx,ctr.ty,0);
  R.render(SC,cam)}
/* 카메라 조작 */
function orbit(dx,dy){ctr.tyaw=Math.max(-1.05,Math.min(1.05,ctr.tyaw-dx*.006));ctr.tpitch=Math.max(.06,Math.min(.85,ctr.tpitch+dy*.004))}
function zoom(f){ctr.tdist=Math.max(5.5,Math.min(26,ctr.tdist*f))}
function pan(dx){ctr.ttx=Math.max(-5,Math.min(5,ctr.ttx-dx*.012*ctr.dist/16))}
function focus(name){const v={all:[-.18,.32,null,0,.3],forest:[-.35,.3,10.5,-3.8,.9],under:[0,.05,9,-1.5,-1.1],pond:[.25,.28,10,3.6,-.2]}[name];if(!v)return;ctr.tyaw=v[0];ctr.tpitch=v[1];const pf=cam.aspect<1?1.55:1;ctr.tdist=v[2]?v[2]*pf:(cam.aspect<1?31:19.5);ctr.ttx=v[3];ctr.tty=v[4]-(cam.aspect<1&&name==='all'?.9:0)}
const ray=new THREE.Raycaster();
function pick(x,y,extra){const r=R.domElement.getBoundingClientRect();const v=new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(v,cam);
  const list=(extra||[]).concat(pickables);const hits=ray.intersectObjects(list,true);
  let best=null;for(const h of hits){let o=h.object;while(o&&!o.userData.pick&&!o.userData.ent)o=o.parent;if(!o)continue;if(o.userData.ent)return{ent:o.userData.ent,data:null,point:h.point};const d=o.userData.pick;if(!best||(best.data.kind==='pond'&&d.kind!=='pond')||(best.data.kind==='oak'&&d.kind!=='oak'&&h.distance-best.dist<1.5))best={data:d,ent:null,point:h.point,dist:h.distance}}return best}
function project(x,y,z){const v=new THREE.Vector3(x,y,z).project(cam);const r=R.domElement.getBoundingClientRect();return{x:(v.x+1)/2*r.width,y:(1-v.y)/2*r.height,vis:v.z<1}}
/* 생물 오림 */
const CR=new Set();function creature(key,worldW,o){const g=cut(tex(key),worldW,Object.assign({anchor:'center'},o||{}));const m=g.userData.mesh.material;m.emissiveMap=m.map;m.emissive=new THREE.Color(0);CR.add(g);SC.add(g);return g}
function crGlow(k){for(const g of CR){const m=g.userData.mesh.material;if(m.emissiveMap!==m.map){m.emissiveMap=m.map;m.needsUpdate=true}m.emissive.setScalar(k)}}
function glowSprite(){if(!W.glowTex){const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,250,160,1)');g.addColorStop(.4,'rgba(230,255,120,.5)');g.addColorStop(1,'rgba(230,255,120,0)');c.fillStyle=g;c.fillRect(0,0,64,64);W.glowTex=new THREE.CanvasTexture(cv)}
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:W.glowTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));s.scale.set(.9,.9,.9);SC.add(s);return s}
function remove(o){SC.remove(o);CR.delete(o)}
function setPile(lv){const T=W.pileTex[lv];const m=W.pile.userData.mesh;if(m.material.map!==T.t){m.material.map=T.t;m.material.needsUpdate=true;m.customDepthMaterial.map=T.t;if(W.pile.userData.back){W.pile.userData.back.material.map=T.t;W.pile.userData.back.material.needsUpdate=true}}}
function setWaterClean(v){W.waterMat.color=mixC('#8a9a6a',P.water,Math.max(0,Math.min(1,v/80)))}
Object.assign(W,{init,setEnv,tick,orbit,zoom,pan,focus,pick,project,creature,setArt,glowSprite,remove,setPile,setWaterClean,POS,bowl,FZ,WZ,tex,get cam(){return cam},get R(){return R}});
window.World=W;
})();
