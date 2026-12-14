/* 내 가이드 — 여자친구가 보낸 사진이나 내 인생샷을 기기에 저장해 두고, 그 사진의 구도·포즈(사람 윤곽선)에 맞춰 찍는다.
   사진·윤곽선은 이 기기(IndexedDB)에만 저장되고 밖으로 보내지 않는다. 사람 분리는 vendor/selfie(MediaPipe)로 기기 안에서 한다. */
(function(){
const HERE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const PC=window.PhotoCore;const L=[];let onCh=[];let ready=null;
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};

/* ---------- 저장소 ---------- */
let dbP=null;
function db(){if(dbP)return dbP;dbP=new Promise((res,rej)=>{let r;try{r=indexedDB.open('myguide',1)}catch(e){rej(e);return}r.onupgradeneeded=()=>r.result.createObjectStore('g',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return dbP}
async function tx(mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('g',mode),s=t.objectStore('g');const q=fn(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})}

/* ---------- 사람 분리 ---------- */
let segP=null;
function segReady(){if(segP)return segP;segP=new Promise((res,rej)=>{const go=async()=>{try{const ss=new window.SelfieSegmentation({locateFile:f=>'../photo/vendor/selfie/'+f});ss.setOptions({modelSelection:0,selfieMode:false});await ss.initialize();res(ss)}catch(e){segP=null;rej(e)}};
  if(window.SelfieSegmentation)return go();const s=document.createElement('script');s.src='../photo/vendor/selfie/selfie_segmentation.js';s.onload=go;s.onerror=e=>{segP=null;rej(e)};document.head.appendChild(s)});return segP}
let segQ=Promise.resolve();
function maskOf(c){const job=segQ.then(async()=>{const ss=await segReady();const w=Math.min(c.width,512),inp=mkC(w,w*c.height/c.width);inp.getContext('2d').drawImage(c,0,0,inp.width,inp.height);
  return new Promise((res,rej)=>{ss.onResults(r=>{try{const gw=128,gh=Math.round(gw*c.height/c.width),m=mkC(gw,gh),x=m.getContext('2d');x.drawImage(r.segmentationMask,0,0,gw,gh);const d=x.getImageData(0,0,gw,gh).data;
    /* 가면 값이 알파 또는 빨강 채널에 있다 */
    let aV=0,rV=0;for(let i=0;i<d.length;i+=4){aV+=d[i+3]>5&&d[i+3]<250?1:0;rV+=d[i]>5&&d[i]<250?1:0}const ch=rV>aV?0:3;const g=new Uint8Array(gw*gh);for(let i=0;i<g.length;i++)g[i]=d[i*4+ch]>128?1:0;res({g,w:gw,h:gh})}catch(e){rej(e)}});ss.send({image:inp}).catch(rej)})});segQ=job.catch(()=>{});return job}

/* ---------- 윤곽선: 가장 큰 사람 덩어리의 바깥 경계를 따라가 단순화 ---------- */
function largest(M){const {g,w,h}=M,lab=new Int32Array(w*h);let best=0,bestN=0,n=0;const st=[];
  for(let i=0;i<g.length;i++){if(!g[i]||lab[i])continue;n++;let c=0;st.push(i);lab[i]=n;while(st.length){const p=st.pop();c++;const x=p%w,y=(p/w)|0;
      if(x>0&&g[p-1]&&!lab[p-1]){lab[p-1]=n;st.push(p-1)}if(x<w-1&&g[p+1]&&!lab[p+1]){lab[p+1]=n;st.push(p+1)}if(y>0&&g[p-w]&&!lab[p-w]){lab[p-w]=n;st.push(p-w)}if(y<h-1&&g[p+w]&&!lab[p+w]){lab[p+w]=n;st.push(p+w)}}
    if(c>bestN){bestN=c;best=n}}
  const o=new Uint8Array(w*h);if(best)for(let i=0;i<o.length;i++)o[i]=lab[i]===best?1:0;
  /* 안쪽 구멍 메우기: 바깥에서 닿지 않는 빈칸은 사람으로 */
  const out=new Uint8Array(w*h),q=[];const push=p=>{if(!o[p]&&!out[p]){out[p]=1;q.push(p)}};for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
  while(q.length){const p=q.pop(),x=p%w,y=(p/w)|0;if(x>0)push(p-1);if(x<w-1)push(p+1);if(y>0)push(p-w);if(y<h-1)push(p+w)}for(let i=0;i<o.length;i++)if(!out[i])o[i]=1;
  return{g:o,w,h,n:bestN}}
function trace(M){const {g,w,h}=M,at=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&g[y*w+x];let s=-1;for(let i=0;i<g.length;i++)if(g[i]){s=i;break}if(s<0)return[];
  const D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];let x=s%w,y=(s/w)|0,dir=7;const pts=[[x,y]];const sx=x,sy=y;
  for(let k=0;k<w*h*4;k++){let f=false;for(let j=0;j<8;j++){const d=(dir+6+j)%8,nx=x+D[d][0],ny=y+D[d][1];if(at(nx,ny)){x=nx;y=ny;dir=d;f=true;break}}if(!f)break;if(x===sx&&y===sy)break;pts.push([x,y])}return pts}
function rdp(P,e){if(P.length<3)return P;const a=P[0],b=P[P.length-1];let mi=0,md=0;const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy||1;
  for(let i=1;i<P.length-1;i++){const t=Math.max(0,Math.min(1,((P[i][0]-a[0])*dx+(P[i][1]-a[1])*dy)/L2)),px=a[0]+t*dx-P[i][0],py=a[1]+t*dy-P[i][1],d=px*px+py*py;if(d>md){md=d;mi=i}}
  if(md>e*e)return rdp(P.slice(0,mi+1),e).slice(0,-1).concat(rdp(P.slice(mi),e));return[a,b]}
function outline(M){const B=largest(M);if(B.n<B.w*B.h*.02)return null;let P=trace(B);if(P.length<8)return null;
  /* 계단 모양을 살짝 펴기 */
  const n=P.length,S=P.map((p,i)=>{let x=0,y=0;for(let k=-2;k<=2;k++){const q=P[(i+k+n)%n];x+=q[0];y+=q[1]}return[x/5,y/5]});
  const half=Math.floor(S.length/2),A=rdp(S.slice(0,half+1),.7),Bp=rdp(S.slice(half),.7);const R=A.slice(0,-1).concat(Bp.slice(0,-1));
  /* 경계 픽셀 가운데 → 0..1 */
  const flat=[];R.forEach(p=>{flat.push(+((p[0]+.5)/B.w).toFixed(4),+((p[1]+.5)/B.h).toFixed(4))});
  let y0=1,y1=0,x0=1,x1=0;for(let i=0;i<flat.length;i+=2){x0=Math.min(x0,flat[i]);x1=Math.max(x1,flat[i]);y0=Math.min(y0,flat[i+1]);y1=Math.max(y1,flat[i+1])}
  return{poly:[flat],box:[x0,y0,x1,y1]}}
/* 사람 크기로 가까운 기본 구도를 고른다 (설명·점수용) */
function baseOf(box){if(!box)return'off';const hh=box[3]-box[1];if(hh>.72&&box[3]>.9&&box[1]<.35)return hh>.85?'full':'half';if(box[3]>.97&&box[1]<.2&&(box[2]-box[0])>.55)return'close';return hh>.6?'half':'off'}

/* ---------- 사진 → 가이드 ---------- */
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
async function fromBlob(blob){const url=URL.createObjectURL(blob);try{const im=await loadImg(url);const k=Math.min(1,1280/Math.max(im.naturalWidth,im.naturalHeight)),c=mkC(im.naturalWidth*k,im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    const jpg=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));let o=null;try{o=outline(await maskOf(c))}catch(e){console.warn('seg',e)}
    return{jpg,o,w:c.width,h:c.height}}finally{URL.revokeObjectURL(url)}}
function register(r){if(PC.byId[r.id])return;r.url=URL.createObjectURL(r.blob);PC.addRef({id:r.id,base:r.base,name:r.name,rp:['my:'+r.id,'내 사진']});const it=PC.byId[r.id];if(!it)return;it.my=1;it.myUrl=r.url;it.poly=r.poly||null;it.cat='my';L.unshift(r)}
async function add(files,prog){await ready;const out=[];let i=0;for(const f of files){i++;prog&&prog(i,files.length);try{const g=await fromBlob(f);const id='my_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    const n=L.length+1;const r={id,blob:g.jpg,poly:g.o&&g.o.poly,base:baseOf(g.o&&g.o.box),name:'내 가이드 '+n,t:Date.now(),w:g.w,h:g.h};await tx('readwrite',s=>s.put(r));register(r);out.push(r)}catch(e){console.error(e)}}
  fire();return out}
async function remove(id){await tx('readwrite',s=>s.delete(id));const i=L.findIndex(r=>r.id===id);if(i>=0){URL.revokeObjectURL(L[i].url);L.splice(i,1)}PC.removeItem&&PC.removeItem(id);fire()}
function fire(){onCh.forEach(f=>{try{f()}catch(e){console.error(e)}})}
ready=(async()=>{try{const all=await tx('readonly',s=>s.getAll());(all||[]).sort((a,b)=>a.t-b.t).forEach(register)}catch(e){console.warn('myguide',e)}fire()})();
window.MyGuide={ready,add,remove,list:()=>L.slice(),ids:()=>L.map(r=>r.id),on:f=>onCh.push(f)};
})();
