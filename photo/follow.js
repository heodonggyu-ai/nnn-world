/* 따라찍기 — '따라찍기 카메라'(follow/) 앱의 방식을 오잘찍 카메라에 옮긴 모듈.
   · 가이드 방식 4가지: 윤곽선 · 반투명 · 반반 · 깜빡이
   · 일치도(%) + 3×3 칸별 점수 → 다른 칸은 빨갛게, 가장 다른 곳을 말로 알려 줌
   · 레퍼런스에 사람 윤곽선이 있으면: 카메라 속 사람을 기기 안에서 분리(MediaPipe)해서 사람끼리 겹치는 정도로 점수를 매김
     (배경은 장소마다 다르니 사람 위치·크기·포즈만 비교)
   · 윤곽선이 없으면: 따라찍기 앱과 똑같이 화면 전체의 선·밝기로 비교 */
(function(){
const HERE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};

/* ---------- 따라찍기 앱의 영상 처리 (그대로) ---------- */
function toGray(d,n){const o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];return o}
function blur(a,w,h){const o=new Float32Array(a.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h){s+=a[Y*w+X];c++}}o[y*w+x]=s/c}return o}
function sobel(a,w,h){const o=new Float32Array(a.length);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;
  const gx=-a[i-w-1]-2*a[i-1]-a[i+w-1]+a[i-w+1]+2*a[i+1]+a[i+w+1],gy=-a[i-w-1]-2*a[i-w]-a[i-w+1]+a[i+w-1]+2*a[i+w]+a[i+w+1];o[i]=Math.hypot(gx,gy)}return o}
function cos(a,b,idx){let ab=0,aa=0,bb=0;for(const i of idx){ab+=a[i]*b[i];aa+=a[i]*a[i];bb+=b[i]*b[i]}return aa&&bb?ab/Math.sqrt(aa*bb):0}
function pear(a,b,idx){const n=idx.length;let ma=0,mb=0;for(const i of idx){ma+=a[i];mb+=b[i]}ma/=n;mb/=n;let ab=0,aa=0,bb=0;for(const i of idx){const x=a[i]-ma,y=b[i]-mb;ab+=x*y;aa+=x*x;bb+=y*y}return aa&&bb?ab/Math.sqrt(aa*bb):0}
function combine(es,lc){return Math.max(0,Math.min(1,((.6*es+.4*Math.max(0,lc))-.28)/.52))}
const FW=48;
function feat(src,W,H){const c=mk(FW,Math.max(8,Math.round(FW*H/W))),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,c.width,c.height);
  const d=g.getImageData(0,0,c.width,c.height).data,gray=blur(toGray(d,c.width*c.height),c.width,c.height);let e=sobel(gray,c.width,c.height);e=blur(blur(e,c.width,c.height),c.width,c.height);return{gray,edge:e,w:c.width,h:c.height}}
function compareImg(A,B){const {w,h}=A,all=[...Array(w*h).keys()];const total=combine(cos(A.edge,B.edge,all),pear(A.gray,B.gray,all));const cells=[];
  for(let cy=0;cy<3;cy++)for(let cx=0;cx<3;cx++){const idx=[];const x0=Math.floor(cx*w/3),x1=Math.floor((cx+1)*w/3),y0=Math.floor(cy*h/3),y1=Math.floor((cy+1)*h/3);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)idx.push(y*w+x);cells.push(combine(cos(A.edge,B.edge,idx),pear(A.gray,B.gray,idx)))}
  return{total,cells}}

/* ---------- 레퍼런스 사진을 화면 크기에 맞춰 (cover) ---------- */
function fit(im,W,H){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,k=Math.max(W/iw,H/ih);return{k,dw:iw*k,dh:ih*k,ox:(W-iw*k)/2,oy:(H-ih*k)/2}}
function polyPath(poly,f){const p=new Path2D();poly.forEach(a=>{for(let i=0;i<a.length;i+=2){const x=f.ox+a[i]*f.dw,y=f.oy+a[i+1]*f.dh;i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath()});return p}

/* 레퍼런스 선 그림: '따라찍기 무비'와 같은 방식 — 사진 전체의 밝기 경계를 가는 노란 선으로 (배경·사물·사람 모두) */
const EDGE={},YEL=[255,207,64];
function refEdges(key,im,W,H,pm){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,f=fit(im,W,H);
  /* 화면 크기(최대 1080)에 맞춰 뽑아야 선이 1픽셀로 가늘게 나온다 */
  const k=Math.min(1,1080/Math.max(f.dw,f.dh)),w=Math.max(2,Math.round(f.dw*k)),h=Math.max(2,Math.round(f.dh*k)),ck=key+'|'+w+'x'+h+(pm?'|p':'');if(EDGE[ck])return EDGE[ck];let M=null;if(pm){const m=mk(w,h),mg=m.getContext('2d',{willReadFrequently:true});mg.drawImage(pm,0,0,w,h);M=mg.getImageData(0,0,w,h).data}
  const c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,w,h);const id=g.getImageData(0,0,w,h),d=id.data,n=w*h,L=new Float32Array(n);
  for(let i=0;i<n;i++)L[i]=(.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2])/255;
  const out=g.createImageData(w,h),o=out.data,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;const gx=-L[i-w-1]-2*L[i-1]-L[i+w-1]+L[i-w+1]+2*L[i+1]+L[i+w+1],gy=-L[i-w-1]-2*L[i-w]-L[i-w+1]+L[i+w-1]+2*L[i+w]+L[i+w+1];
    let e=ss(.12,.35,Math.hypot(gx,gy));if(M)e*=M[i*4+3]/255;if(e>0){o[i*4]=YEL[0];o[i*4+1]=YEL[1];o[i*4+2]=YEL[2];o[i*4+3]=Math.round(e*255)}}
  g.putImageData(out,0,0);for(const kk in EDGE)if(kk.startsWith(key+'|')&&kk!==ck&&kk.endsWith('|p')===!!pm)delete EDGE[kk];return EDGE[ck]=c}
/* 예시 사진의 사람 영역 (윤곽선이 있으면 그것으로, 없으면 기기 안에서 사람을 분리) — 조금 부풀려서 머리카락·손끝 선도 살림 */
const PM={};
function personMask(ref){const k=ref.pid;if(PM[k]!==undefined)return PM[k];const im=ref.p.img,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,w=360,h=Math.round(360*ih/iw);
  if(ref.poly){const c=mk(w,h),g=c.getContext('2d');g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=w*.025;g.lineJoin='round';const p=polyPath(ref.poly,{ox:0,oy:0,dw:w,dh:h});g.fill(p);g.stroke(p);return PM[k]=c}
  PM[k]=null;const c=mk(256,Math.round(256*ih/iw));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  segReady().then(ss=>new Promise(res=>{ss.onResults(r=>{try{const o=mk(w,h),g=o.getContext('2d');g.filter='blur(2px)';g.drawImage(r.segmentationMask,0,0,w,h);g.filter='none';
    const d=g.getImageData(0,0,w,h);let rN=0;for(let i=0;i<d.data.length;i+=4)if(d.data[i]>128)rN++;for(let i=0;i<d.data.length;i+=4){const v=rN?d.data[i]:d.data[i+3];d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=v>90?255:v*2}g.putImageData(d,0,0);PM[k]=o}catch(e){}res()});ss.send({image:c}).catch(()=>res())})).catch(()=>{});return null}

/* ---------- 카메라 속 사람 분리 (기기 안에서) ---------- */
let segP=null,seg=null,segBusy=false,segFail=false;
function segReady(){if(segP)return segP;segP=new Promise((res,rej)=>{const go=async()=>{try{const ss=new window.SelfieSegmentation({locateFile:f=>HERE+'vendor/selfie/'+f});ss.setOptions({modelSelection:1,selfieMode:false});await ss.initialize();seg=ss;res(ss)}catch(e){segFail=true;rej(e)}};
  if(window.SelfieSegmentation)return go();const s=document.createElement('script');s.src=HERE+'vendor/selfie/selfie_segmentation.js';s.onload=go;s.onerror=e=>{segFail=true;rej(e)};document.head.appendChild(s)});return segP}
const GW=40;
function readMask(src,gw,gh){const c=mk(gw,gh),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,gw,gh);const d=x.getImageData(0,0,gw,gh).data;let rN=0;for(let i=0;i<d.length;i+=4)if(d[i]>128)rN++;const ch=rN?0:3;const g=new Uint8Array(gw*gh);for(let i=0;i<g.length;i++)g[i]=d[i*4+ch]>128?1:0;return g}
function liveMask(frameCanvas,gw,gh){if(segFail||segBusy)return null;segBusy=true;return segReady().then(ss=>new Promise(res=>{ss.onResults(r=>{try{res(readMask(r.segmentationMask,gw,gh))}catch(e){res(null)}});ss.send({image:frameCanvas}).catch(()=>res(null))})).catch(()=>null).finally(()=>{segBusy=false})}
function refMask(poly,im,gw,gh){const c=mk(gw,gh),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fill(polyPath(poly,fit(im,gw,gh)));const d=g.getImageData(0,0,gw,gh).data,m=new Uint8Array(gw*gh);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>100?1:0;return m}
function stats(m,w,h){let n=0,sx=0,sy=0,x0=w,x1=0,y0=h,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){n++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return n?{n,cx:sx/n/w,cy:sy/n/h,top:y0/h,bot:(y1+1)/h,hgt:(y1-y0+1)/h}:{n:0}}
function compareMask(R,L,w,h){let inter=0,uni=0;for(let i=0;i<R.length;i++){if(R[i]&&L[i])inter++;if(R[i]||L[i])uni++}const iou=uni?inter/uni:0;
  const cells=[];for(let cy=0;cy<3;cy++)for(let cx=0;cx<3;cx++){let a=0,b=0,u=0;const x0=Math.floor(cx*w/3),x1=Math.floor((cx+1)*w/3),y0=Math.floor(cy*h/3),y1=Math.floor((cy+1)*h/3);
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x;if(R[i]&&L[i])a++;if(R[i]||L[i])u++;if(R[i]!==L[i])b++}cells.push(u<3?1:Math.max(0,1-b/Math.max(u,(x1-x0)*(y1-y0)*.25)))}
  return{total:Math.max(0,Math.min(1,(iou-.3)/.52)),cells,iou}}

/* 가장 먼저 고칠 것을 한 문장으로 (사진 찍는 사람 기준 방향) */
function coach(R,L,w,h,score){const a=stats(R,w,h),b=stats(L,w,h);if(!b.n||b.n<R.length*.01)return'사람이 화면 안에 들어오게 해 주세요';
  if(score>=80)return'좋아요, 그대로!';const tips=[];const dx=b.cx-a.cx,dy=b.cy-a.cy,ds=b.hgt/a.hgt;
  if(ds<.82)tips.push([1-ds,'조금 더 가까이 다가가세요']);if(ds>1.2)tips.push([ds-1,'한 걸음 뒤로 물러나세요']);
  if(Math.abs(dx)>.06)tips.push([Math.abs(dx)*1.6,dx>0?'폰을 조금 오른쪽으로':'폰을 조금 왼쪽으로']);
  if(Math.abs(dy)>.06)tips.push([Math.abs(dy)*1.4,dy>0?'폰을 조금 아래로':'폰을 조금 위로']);
  if(b.top-a.top>.05&&ds>=.82&&ds<=1.2)tips.push([b.top-a.top,'머리 위 여백을 줄여 보세요']);
  if(!tips.length)return'빨간 칸의 팔·다리 포즈를 맞춰 보세요';tips.sort((x,y)=>y[0]-x[0]);return tips[0][1]}
const CELLN=['왼쪽 위','가운데 위','오른쪽 위','왼쪽','가운데','오른쪽','왼쪽 아래','가운데 아래','오른쪽 아래'];

/* ---------- 한 레퍼런스에 대한 따라찍기 상태 ---------- */
function Session(){return{key:null,score:0,cells:null,tip:'',holdSince:0,last:0,rmask:null,rfeat:null,gw:GW,gh:0}}
const S=Session();
function reset(key){Object.assign(S,Session(),{key})}
/* 매 프레임: 일정 간격으로 점수를 갱신 (frame: 카메라 화면을 화면 비율로 자른 작은 캔버스를 만드는 함수) */
function tick(ref,W,H,grabSmall,now){if(!ref||!ref.p||!ref.p.ok)return S;const key=ref.pid+'|'+W+'x'+H;if(S.key!==key)reset(key);
  if(now-S.last<(ref.poly?260:180))return S;S.last=now;const im=ref.p.img;const gw=GW,gh=Math.max(8,Math.round(GW*H/W));S.gw=gw;S.gh=gh;
  if(ref.poly){if(!S.rmask)S.rmask=refMask(ref.poly,im,gw,gh);const fr=grabSmall(256,Math.round(256*H/W));if(!fr)return S;
    const p=liveMask(fr,gw,gh);if(p)p.then(L=>{if(!L||S.key!==key)return;const r=compareMask(S.rmask,L,gw,gh);let n=0;for(let i=0;i<L.length;i++)n+=L[i];S.score=S.score*.55+r.total*100*.45;S.cells=n>L.length*.01?r.cells:null;S.tip=coach(S.rmask,L,gw,gh,Math.round(S.score))})}
  else{if(!S.rfeat){const c=mk(W/4,H/4),f=fit(im,c.width,c.height);c.getContext('2d').drawImage(im,f.ox,f.oy,f.dw,f.dh);S.rfeat=feat(c,c.width,c.height)}
    const fr=grabSmall(FW*2,Math.round(FW*2*H/W));if(!fr)return S;const r=compareImg(feat(fr,fr.width,fr.height),S.rfeat);S.score=S.score*.6+r.total*100*.4;S.cells=r.cells;
    const worst=r.cells.reduce((m,v,i)=>v<r.cells[m]?i:m,0);S.tip=Math.round(S.score)>=80?'좋아요, 그대로!':r.cells[worst]<.42?CELLN[worst]+'을 맞춰 보세요':'선이 겹치게 맞춰 보세요'}
  return S}

/* ---------- 그리기 ---------- */
const MODES=[['edge','윤곽선'],['ghost','반투명'],['split','반반'],['blink','깜빡이'],['off','끔']];
function draw(c,W,H,ref,o){const im=ref.p.img,f=fit(im,W,H),hit=o.score>=80,dpr=o.dpr||1,lw=o.lw==null?1.5:o.lw;
  const line=hit?'rgba(61,220,132,.98)':'rgba(255,255,255,.96)';c.save();if(o.flip){c.translate(W,0);c.scale(-1,1)}
  if(o.mode==='ghost'||(o.mode==='blink'&&Math.floor(o.now/450)%2===0)){c.globalAlpha=o.mode==='ghost'?o.op:.85;c.drawImage(im,f.ox,f.oy,f.dw,f.dh);c.globalAlpha=1}
  if(o.mode==='split'){const x=o.split*W;c.save();c.beginPath();c.rect(0,0,x,H);c.clip();c.drawImage(im,f.ox,f.oy,f.dw,f.dh);c.restore()}
  if(o.mode==='edge'||o.mode==='ghost'){c.globalAlpha=o.mode==='edge'?o.eo:o.eo*.7;const pm=o.scope==='person'?personMask(ref):null;c.drawImage(refEdges(ref.pid,im,W,H,pm),f.ox,f.oy,f.dw,f.dh);c.globalAlpha=1}
  if(ref.poly&&lw>0&&o.mode!=='split'&&o.mode!=='off'){const p=polyPath(ref.poly,f);c.lineJoin='round';c.lineCap='round';
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=(lw+1.6)*dpr;c.stroke(p);c.strokeStyle=line;c.lineWidth=lw*dpr;c.stroke(p)}
  c.restore();
  if(o.mode==='split'){const x=o.split*W;c.fillStyle='#fff';c.fillRect(x-1.5*dpr,0,3*dpr,H);c.beginPath();c.arc(x,H/2,15*dpr,0,7);c.fill();c.fillStyle='#16191d';c.font=`700 ${12*dpr}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText('◀▶',x,H/2)}
  if(o.cellsOn&&o.cells&&o.mode!=='off'&&!hit){const bad=o.cells.map((v,i)=>[v,i]).filter(x=>x[0]<.45).sort((a,b)=>a[0]-b[0]).slice(0,2);
    bad.forEach(([v,i])=>{const cx=i%3,cy=Math.floor(i/3),x=cx*W/3,y=cy*H/3,m=4*dpr;c.fillStyle=`rgba(255,72,64,${.1+(.45-v)*.35})`;c.fillRect(x+m,y+m,W/3-2*m,H/3-2*m);c.setLineDash([6*dpr,5*dpr]);c.strokeStyle='rgba(255,110,100,.9)';c.lineWidth=2*dpr;c.strokeRect(x+m,y+m,W/3-2*m,H/3-2*m);c.setLineDash([])})}}

/* ---------- 비교컷 (원본 | 내 사진) ---------- */
async function compareCut(ref,mineBlob,score,flip){const mine=await new Promise((res,rej)=>{const u=URL.createObjectURL(mineBlob),i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});
  const W=Math.min(1080,mine.naturalWidth),H=Math.round(W*mine.naturalHeight/mine.naturalWidth),pad=Math.round(W*.04),foot=Math.round(W*.16),c=mk(W*2+pad*3,H+pad*2+foot),g=c.getContext('2d');
  g.fillStyle='#111316';g.fillRect(0,0,c.width,c.height);g.save();g.translate(pad,pad);g.beginPath();g.rect(0,0,W,H);g.clip();if(flip){g.translate(W,0);g.scale(-1,1)}const f=fit(ref.p.img,W,H);g.drawImage(ref.p.img,f.ox,f.oy,f.dw,f.dh);g.restore();
  g.drawImage(mine,pad*2+W,pad,W,H);const fs=Math.round(foot*.3);g.textBaseline='middle';g.font=`600 ${Math.round(fs*.72)}px system-ui,-apple-system,sans-serif`;g.fillStyle='#9AA6AE';g.fillText('예시',pad,H+pad+foot*.32);g.fillText('내가 찍은 사진',pad*2+W,H+pad+foot*.32);
  g.font=`800 ${fs}px system-ui,-apple-system,sans-serif`;g.fillStyle='#fff';g.fillText('오잘찍',pad,H+pad+foot*.7);g.textAlign='right';g.fillStyle=score>=80?'#3DDC84':'#FFD84D';g.fillText(`일치도 ${Math.round(score)}%`,c.width-pad,H+pad+foot*.7);
  return new Promise(r=>c.toBlob(r,'image/jpeg',.9))}

window.Follow={MODES,tick,draw,reset,compareCut,state:S,warm:()=>segReady().catch(()=>{})};
})();
