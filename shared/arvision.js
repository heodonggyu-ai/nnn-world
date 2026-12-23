/* 사람 인식 엔진. 이 파일 하나가 두 가지로 쓰여요.
   1) 일꾼(Worker)으로 실행되면: 사진을 받아 사람들의 관절·몸 윤곽을 계산해 돌려줘요 (게임 화면이 안 멈춰요)
   2) 페이지에서 불러오면: AR.seer — 일꾼을 부리고 결과를 정리해요. 일꾼을 못 쓰는 폰은 페이지에서 직접 계산해요 */
(function(){
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14',GM='https://storage.googleapis.com/mediapipe-models/';
const U={pose:GM+'pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',det:GM+'object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite'};
const STEP=5;/* 윤곽 칸 크기(픽셀) */

/* ---------- 계산 (일꾼·페이지 공통) ---------- */
function makeCore(){let pose=null,det=null,n=0,ts=0;
 return{
  async init(num){const m=await import(MP+'/vision_bundle.mjs'),fs=await m.FilesetResolver.forVisionTasks(MP+'/wasm');n=num;
   /* 폰마다 결과가 다르지 않게 일반 계산(CPU)으로 돌려요 */
   pose=await m.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:U.pose,delegate:'CPU'},runningMode:'VIDEO',numPoses:num,minPoseDetectionConfidence:.45,minPosePresenceConfidence:.45,minTrackingConfidence:.45,outputSegmentationMasks:true});
   try{det=await m.ObjectDetector.createFromOptions(fs,{baseOptions:{modelAssetPath:U.det,delegate:'CPU'},runningMode:'VIDEO',scoreThreshold:.38,maxResults:10,categoryAllowlist:['person','car','truck','bus','motorcycle']})}catch(e){det=null}},
  async run(img,w,h,t,num,withDet){ts=Math.max(ts+1,Math.round(t));if(num!==n){n=num;await pose.setOptions({numPoses:num})}
   const out={w,h,poses:[],dets:null},r=pose.detectForVideo(img,ts);
   (r.landmarks||[]).forEach((l,i)=>{const o={lm:l.map(p=>[p.x*w,p.y*h,p.visibility==null?1:p.visibility])};const mk=r.segmentationMasks&&r.segmentationMasks[i];if(mk)try{const c=contour(mk.getAsFloat32Array(),mk.width,mk.height,o.lm);if(c){o.poly=c.poly;o.grid=c.grid;o.gw=c.gw;o.gh=c.gh}}catch(e){}out.poses.push(o)});
   (r.segmentationMasks||[]).forEach(m=>{try{m.close()}catch(e){}});
   if(withDet&&det)out.dets=det.detectForVideo(img,ts).detections.map(d=>({cat:d.categories[0].categoryName,s:d.categories[0].score,x:d.boundingBox.originX,y:d.boundingBox.originY,w:d.boundingBox.width,h:d.boundingBox.height}));
   return out}}}
/* 몸 확률 그림 → 칸 지도 + 가장 큰 덩어리의 매끈한 테두리 */
function contour(a,W,H,lm){const gw=Math.floor(W/STEP),gh=Math.floor(H/STEP),g=new Float32Array((gw+2)*(gh+2)),S=gw+2;
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of lm)if(p[2]>.3){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 const mx=(x1-x0)*.35+W*.03,my=(y1-y0)*.15+H*.02;x0-=mx;x1+=mx;y0-=my;y1+=my;
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const X=x*STEP+2,Y=y*STEP+2;if(X<x0||X>x1||Y<y0||Y>y1)continue;g[(y+1)*S+x+1]=(a[Y*W+X]+a[Y*W+X+2]+a[(Y+2)*W+X]+a[(Y-2<0?0:Y-2)*W+X])/4}
 const T=.5,next=new Map(),P=(x,y,v,q,X,Y)=>{const k=(T-v)/((q-v)||1e-6);return[x+(X-x)*k,y+(Y-y)*k]};
 const key=(x,y,d)=>(y*S+x)*2+d;/* d0: (x,y)-(x+1,y) 가로변, d1: (x,y)-(x,y+1) 세로변 */
 for(let y=0;y<gh+1;y++)for(let x=0;x<S-1;x++){const A=g[y*S+x],B=g[y*S+x+1],C=g[(y+1)*S+x+1],D=g[(y+1)*S+x],c=(A>T?8:0)|(B>T?4:0)|(C>T?2:0)|(D>T?1:0);if(!c||c===15)continue;
  const t=key(x,y,0),r=key(x+1,y,1),b=key(x,y+1,0),l=key(x,y,1),seg={1:[[l,b]],2:[[b,r]],3:[[l,r]],4:[[r,t]],5:[[l,t],[r,b]],6:[[b,t]],7:[[l,t]],8:[[t,l]],9:[[t,b]],10:[[t,r],[b,l]],11:[[t,r]],12:[[r,l]],13:[[r,b]],14:[[b,l]]}[c];for(const s of seg)next.set(s[0],s[1])}
 let best=null,bl=0;while(next.size){const s=next.keys().next().value;let k=s;const L=[];while(next.has(k)){L.push(k);const q=next.get(k);next.delete(k);k=q}if(L.length>bl){bl=L.length;best=L}}
 if(!best||bl<14)return null;
 let pts=best.map(k=>{const d=k&1,i=k>>1,x=i%S,y=(i-x)/S,v=g[i],q=d?P(x,y,v,g[i+S],x,y+1):P(x,y,v,g[i+1],x+1,y);return[(q[0]-1)*STEP+2,(q[1]-1)*STEP+2]});
 /* 둥글게 다듬고 점 수 줄이기 */
 for(let k=0;k<2;k++)pts=pts.map((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];return[(a[0]+p[0]*2+b[0])/4,(a[1]+p[1]*2+b[1])/4]});
 const sk=Math.max(1,Math.floor(pts.length/120)),poly=new Float32Array(Math.ceil(pts.length/sk)*2);let j=0;for(let i=0;i<pts.length;i+=sk){poly[j++]=pts[i][0];poly[j++]=pts[i][1]}
 const grid=new Uint8Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)grid[y*gw+x]=g[(y+1)*S+x+1]>T?1:0;return{poly,grid,gw,gh}}

/* ================= 일꾼 ================= */
if(typeof document==='undefined'){const core=makeCore();let q=Promise.resolve();
 onmessage=e=>{const m=e.data;q=q.then(async()=>{try{if(m.k==='init'){await core.init(m.n);postMessage({k:'ready'})}
   else{const r=await core.run(m.bmp,m.w,m.h,m.t,m.n,m.det);m.bmp.close&&m.bmp.close();postMessage({k:'r',id:m.id,r})}}catch(err){postMessage({k:'err',id:m.id,init:m.k==='init',m:String(err)})}})};return}

/* ================= 페이지 ================= */
const AR=window.AR,test=AR.Q.has('test')&&!AR.Q.has('real'),clamp=AR.clamp;
const here=document.currentScript&&document.currentScript.src;
const small=document.createElement('canvas'),sx=small.getContext('2d',{willReadFrequently:false});
const seer=AR.seer={ready:false,mode:'',n:2,ppl:[],cars:[],at:0,ms:0,busy:false,_w:null,_core:null,_id:0,_detAt:0,_boxes:[],
 async load(say){if(this.ready)return true;if(test){this.ready=true;this.mode='test';return true}
  const lim=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('시간 초과')),ms))]);
  if(window.Worker&&window.createImageBitmap&&!AR.Q.has('noworker'))try{const w=new Worker(here);
    await lim(new Promise((ok,no)=>{w.onmessage=e=>e.data.k==='ready'?ok():no(new Error(e.data.m));w.onerror=e=>no(new Error(e.message||'worker'));w.postMessage({k:'init',n:this.n})}),40000);
    /* 실제로 한 장 계산되는지까지 확인하고 써요 */
    small.width=90;small.height=160;sx.fillRect(0,0,90,160);const b=await createImageBitmap(small);await lim(new Promise((ok,no)=>{w.onmessage=e=>e.data.k==='r'?ok():no(new Error(e.data.m));w.postMessage({k:'f',id:0,bmp:b,w:90,h:160,t:performance.now(),n:this.n,det:true},[b])}),15000);
    w.onmessage=e=>this._got(e.data);this._w=w;this.mode='worker';this.ready=true;return true}catch(e){console.warn('인식 일꾼 실패, 페이지에서 계산',e)}
  try{const c=makeCore();await lim(c.init(this.n),40000);this._core=c;this.mode='page';this.ready=true;return true}catch(e){console.warn(e);return false}},
 reset(n){this.n=clamp(n||2,1,6);this.ppl=[];this.cars=[];this._boxes=[];this.at=0;this._tr=[]},
 /* 매 프레임 불러도 돼요. 앞 계산이 끝났을 때만 새 사진을 보내요. q: 찍은 순간의 폰 방향 */
 tick(v,q){const now=performance.now();if(!this.ready||v.readyState<2||!v.videoWidth)return;
  if(this.busy&&now-this._sent<4000)return;const vw=v.videoWidth,vh=v.videoHeight;
  if(this.mode==='test'){if(now-this.at<80)return;this._sent=now;this._vw=vw;this._vh=vh;this._q=q&&q.clone();const f=window.__fakeDet||[],fp=window.__fakePose?AR.fakePose.detectForVideo(v).landmarks:[];this._done({w:vw,h:vh,poses:fp.map(l=>({lm:l.map(p=>[p.x*vw,p.y*vh,p.visibility])})),dets:f.map(b=>({cat:b.cat||'person',s:.9,x:b.x*vw,y:b.y*vh,w:b.w*vw,h:b.h*vh}))});return}
  /* 페이지에서 직접 계산할 땐 게임이 멈칫하지 않게 쉬엄쉬엄 */
  if(this.mode==='page'&&now-this._sent<Math.max(120,this.ms*2.2))return;
  const k=800/Math.max(vw,vh),w=Math.round(vw*k),h=Math.round(vh*k);if(small.width!==w||small.height!==h){small.width=w;small.height=h}try{sx.drawImage(v,0,0,w,h)}catch(e){return}
  this.busy=true;this._sent=now;this._vw=vw;this._vh=vh;this._q=q&&q.clone();const det=now-this._detAt>(this._seen?700:250);if(det)this._detAt=now;const id=++this._id;
  if(this._w)createImageBitmap(small).then(b=>this._w.postMessage({k:'f',id,bmp:b,w,h,t:now,n:this.n,det},[b])).catch(()=>{this.busy=false});
  else this._core.run(small,w,h,now,this.n,det).then(r=>this._got({k:'r',id,r}),e=>this._got({k:'err',id,m:String(e)}))},
 _got(m){if(m.id!==this._id)return;this.busy=false;if(m.k!=='r'){this.err=m.m;console.warn('인식 오류',m.m);return}this._done(m.r)},
 _done(r){const now=performance.now(),k=this._vw/r.w;this.ms=now-this._sent;const P=[];
  for(const o of r.poses){const p=fromPose(o,k);if(p)P.push(p)}
  if(r.dets){this._boxes=r.dets.filter(d=>d.cat==='person').map(d=>({x:d.x*k,y:d.y*k,w:d.w*k,h:d.h*k}));this.cars=r.dets.filter(d=>d.cat!=='person').map(d=>({x:d.x*k,y:d.y*k,w:d.w*k,h:d.h*k}))}
  /* 관절로 못 찾은 사람(멀거나 가려짐)은 상자로 채워요 */
  const cov=(a,b)=>{const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return w>0&&h>0?w*h/Math.min(a.w*a.h,b.w*b.h):0};
  for(const b of this._boxes)if(!P.some(p=>cov(p.box,b)>.45))P.push(fromBox(b,this._vw,this._vh));
  /* 같은 사람 이어 보기: 움직이는 빠르기를 재고, 한두 번 놓쳐도 잠깐 기억해요 */
  const old=this.ppl,used=new Set(),dt=Math.max(.02,(this._sent-(this._prev||0))/1000);this._prev=this._sent;
  for(const p of P){const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2;let bt=null,bd=1e9;for(const t of old){if(used.has(t))continue;const d=Math.hypot(t.cx-cx,t.cy-cy);if(d<Math.max(p.box.w,t.box.w)*.9&&d<bd){bd=d;bt=t}}
   p.cx=cx;p.cy=cy;p.seen=now;p.miss=0;if(bt){used.add(bt);p.id=bt.id;p.uid=bt.uid;if(dt<.6&&!this.turning){const a=.45;p.vx=(bt.vx||0)*(1-a)+(cx-bt.cx)/dt*a;p.vy=(bt.vy||0)*(1-a)+(cy-bt.cy)/dt*a}}else p.id=++this._pid||(this._pid=1);p.vx=p.vx||0;p.vy=p.vy||0}
  for(const t of old)if(!used.has(t)&&now-t.seen<450&&!P.some(p=>cov(p.box,t.box)>.5)){t.miss++;P.push(t)}
  this.ppl=P;this.at=now;this.shot=this._sent;this.q=this._q;this._seen=P.length>0;this.onSee&&this.onSee(P)},
 /* 얼마나 전에 찍은 사진인지(초) */
 age(){return(performance.now()-(this.shot||0))/1000},
 fresh(){return this.at&&performance.now()-this.at<1200}};

const hy=Math.hypot;
function fromPose(o,k){const L=o.lm.map(p=>({x:p[0]*k,y:p[1]*k,v:p[2]})),a=L[11],b=L[12],c=L[23],d=L[24];if(a.v<.35&&b.v<.35)return null;
 const m={x:(a.x+b.x)/2,y:(a.y+b.y)/2},hp={x:(c.x+d.x)/2,y:(c.y+d.y)/2},len=Math.max(hy(m.x-hp.x,m.y-hp.y),hy(a.x-b.x,a.y-b.y)*1.1,6);
 /* 머리: 두 귀와 코의 가운데 */
 const fs=[0,7,8,2,5].map(i=>L[i]).filter(p=>p.v>.3),hd=fs.length?{x:fs.reduce((s,p)=>s+p.x,0)/fs.length,y:fs.reduce((s,p)=>s+p.y,0)/fs.length-len*.05}:{x:m.x+(m.x-hp.x)*.45,y:m.y+(m.y-hp.y)*.45};hd.r=len*.21;
 let x0=hd.x-hd.r,x1=hd.x+hd.r,y0=hd.y-hd.r,y1=hd.y+hd.r;for(const p of L)if(p.v>.4){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
 x0-=len*.12;x1+=len*.12;const sw=Math.max(hy(a.x-b.x,a.y-b.y),len*.45)*.62;let poly=null;if(o.poly){poly=new Float32Array(o.poly.length);for(let i=0;i<poly.length;i++)poly[i]=o.poly[i]*k}
 return{src:'pose',L,len,head:hd,box:{x:x0,y:y0,w:x1-x0,h:y1-y0},torso:{x:(m.x+hp.x)/2-sw/2,y:m.y+len*.12,w:sw,h:len*.7},legs:null,poly,grid:o.grid,gw:o.gw,gh:o.gh,gk:STEP*k,
  /* 키로 거리 어림: 몸통 길이는 키의 약 0.3 */size:len/.3}}
/* 관절을 못 찾은 온몸 상자: 사람 비율로 어깨·엉덩이·코 자리를 어림해요 */
function guess(b){const h=b.h,cx=b.x+b.w/2,L=[];for(let i=0;i<33;i++)L.push({x:cx,y:b.y,v:0});const s=(i,x,y)=>L[i]={x:cx+x*h,y:b.y+y*h,v:.6};s(0,0,.075);s(11,.11,.19);s(12,-.11,.19);s(23,.08,.49);s(24,-.08,.49);return L}
function fromBox(b,vw,vh){const cut=b.y+b.h>vh*.97,h=cut?Math.max(b.h,b.w*2.4):b.h;return Object.assign(AR.look.fromBox(b,{videoWidth:vw,videoHeight:vh}),{src:'box',La:cut?null:guess(b),len:h*.3,head:{x:b.x+b.w/2,y:b.y+h*.075,r:h*.075},size:h})}
const seg=(px,py,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((px-a.x)*dx+(py-a.y)*dy)/((dx*dx+dy*dy)||1),0,1);return hy(px-a.x-dx*t,py-a.y-dy*t)};
const LIMB=[[11,13,.13],[13,15,.1],[12,14,.13],[14,16,.1],[23,25,.17],[25,27,.12],[24,26,.17],[26,28,.12]];
/* 영상 좌표 (x,y) 가 몸에서 얼마나 떨어졌나(픽셀). 0 이하면 몸 안. head: 머리 쪽인지 */
seer.reach=(p,x,y)=>{const hdD=hy(x-p.head.x,y-p.head.y)-p.head.r;let d=hdD;
 if(p.src==='pose'){const L=p.L,n=p.len,ms={x:(L[11].x+L[12].x)/2,y:(L[11].y+L[12].y)/2},mh={x:(L[23].x+L[24].x)/2,y:(L[23].y+L[24].y)/2},tw=Math.max(n*.2,hy(L[11].x-L[12].x,L[11].y-L[12].y)*.5);
  d=Math.min(d,seg(x,y,ms,mh)-tw,seg(x,y,L[11],L[12])-n*.12);for(const[a,b,r]of LIMB)if(L[a].v>.5&&L[b].v>.5)d=Math.min(d,seg(x,y,L[a],L[b])-n*r);
  if(p.grid){const gx=Math.floor(x/p.gk),gy=Math.floor(y/p.gk);if(gx>=0&&gy>=0&&gx<p.gw&&gy<p.gh&&p.grid[gy*p.gw+gx])d=Math.min(d,-1)}}
 else{const b=p.box,ix=b.w*.14;d=Math.min(d,Math.max(b.x+ix-x,x-b.x-b.w+ix,b.y-y,y-b.y-b.h))}
 return{d,head:hdD<p.head.r*.12&&hdD<=d+p.head.r*.6}};
/* 화면 배치. tf=AR.cam.cover 결과, sh=그 사이 폰이 돈 만큼 밀린 양(화면 px) */
seer.trace=(cx,p,tf,sh)=>{const X=x=>tf.ox+x*tf.s+sh.x,Y=y=>tf.oy+y*tf.s+sh.y;cx.beginPath();
 if(p.poly){for(let i=0;i<p.poly.length;i+=2)i?cx.lineTo(X(p.poly[i]),Y(p.poly[i+1])):cx.moveTo(X(p.poly[i]),Y(p.poly[i+1]));cx.closePath();return true}return false};
})();
