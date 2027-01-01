/* 러닝앱 인증 사진: 폰 안에서 글자를 읽어 거리·시간·페이스를 한 가지 형식(m·초)으로 맞춤 */
(function(g){
"use strict";
const MI=1.609344;
/* 글자 → 후보 → 거리×페이스=시간이 맞는 조합을 고름 */
function parse(raw,today){
  const x=String(raw||'').replace(/[’‘′`´]/g,"'").replace(/[”“″]|''/g,'"').replace(/㎞/g,'km').replace(/(\d['\x22초]?)\s*[\[\](|{]\s*(km|mi)\b/gi,'$1/$2').replace(/(\d)[oO](?=[\d:.'"])/g,'$10').replace(/(\d)\s*([:'])\s*(\d)/g,'$1$2$3').replace(/(\d)\s*\.\s*(\d)/g,'$1.$2');
  const D=[],T=[],P=[],used=[];let m,start=null;
  const each=(re,f)=>{re.lastIndex=0;while((m=re.exec(x))){const a=m.index,b=a+m[0].length;if(used.some(u=>a<u[1]&&b>u[0]))continue;if(f(m,a,b)!==false)used.push([a,b])}};
  // 시작 시각(오전/오후)과 날짜는 먼저 빼 둠
  const clk=(h,mi,pm)=>{h=+h%12+(pm?12:0);start=start||String(h).padStart(2,'0')+':'+mi};
  each(/(오전|오후|[AP]M)\s*(\d{1,2}):([0-5]\d)(?!:)/gi,m=>clk(m[2],m[3],/오후|pm/i.test(m[1])));
  each(/(\d{1,2}):([0-5]\d)\s*([AP])\.?M/gi,m=>clk(m[1],m[2],/p/i.test(m[3])));
  let date=null;const mk=(y,a,b)=>{a=+a;b=+b;if(!(a>=1&&a<=12&&b>=1&&b<=31))return false;const t=today.split('-').map(Number);const s=y=>y+'-'+String(a).padStart(2,'0')+'-'+String(b).padStart(2,'0');let k=s(y||t[0]);if(!y&&k>today)k=s(t[0]-1);if(k>today)return false;date=date||k};
  each(/(20\d\d)\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/g,m=>mk(+m[1],m[2],m[3]));
  each(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/g,m=>mk(0,m[1],m[2]));
  each(/(\d{1,2})[.\/]\s*(\d{1,2})\.?\s*\(?[월화수목금토일]\b/g,m=>mk(0,m[1],m[2]));
  const MN='janfebmaraprmayjunjulaugsepoctnovdec';
  each(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:,?\s*(20\d\d))?\b/gi,m=>mk(+m[3]||0,MN.indexOf(m[1].toLowerCase())/3+1,m[2]));
  each(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:,?\s*(20\d\d))?\b/gi,m=>mk(+m[3]||0,MN.indexOf(m[2].toLowerCase())/3+1,m[1]));
  if(!date&&/어제|yesterday/i.test(x)){const t=today.split('-').map(Number),d=new Date(t[0],t[1]-1,t[2]-1);date=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  // 페이스
  const pc=(a,b,mi,w)=>{const s=+a*60+ +b;P.push({v:mi?s/MI:s,w})};
  each(/(\d{1,2})[:'분]\s*([0-5]\d)\s*["초]?\s*\/\s*(km|mi|킬로|<|k)/gi,m=>pc(m[1],m[2],/mi/i.test(m[3]),4));
  each(/(\d{1,2})'\s*([0-5]\d)(?!\d)\s*"?/g,m=>pc(m[1],m[2],0,3));
  each(/(?<![\d.:])(\d{1,2})([0-5]\d)"/g,m=>pc(m[1],m[2],0,1));
  // 시간
  each(/(\d{1,2})\s*h\s*(\d{1,2})\s*m(?:in)?\b(?:\s*(\d{1,2})\s*s)?/gi,m=>{T.push({v:m[1]*3600+m[2]*60+ +(m[3]||0),w:4})});
  each(/(\d{1,3})\s*m(?:in)?\s*(\d{1,2})\s*s(?:ec)?\b/gi,m=>{T.push({v:m[1]*60+ +m[2],w:4})});
  each(/(\d{1,2})\s*시간\s*(\d{1,2})\s*분(?:\s*(\d{1,2})\s*초)?/g,m=>{T.push({v:m[1]*3600+m[2]*60+ +(m[3]||0),w:4})});
  each(/(\d{1,3})\s*분\s*(\d{1,2})\s*초/g,m=>{T.push({v:m[1]*60+ +m[2],w:4})});
  each(/(?<![\d:])(\d{1,2}):([0-5]\d):([0-5]\d)(?![\d:])/g,m=>{T.push({v:m[1]*3600+m[2]*60+ +m[3],w:4})});
  each(/(?<![\d:])(\d{1,3})[:.]([0-5]\d)(?![\d:])/g,(m,a)=>{if(m[0].includes('.'))return false;const v=m[1]*60+ +m[2],top=a<x.length*.06||!x.slice(0,a).trim();T.push({v,w:top?0:2});if(v>=150&&v<=900)P.push({v,w:1});return true});
  // 거리
  each(/(\d{1,3})\s*[.,]\s*(\d{1,3})\s*(km|킬로|mi(?:les?)?\b|마일)/gi,m=>{D.push({v:+(m[1]+'.'+m[2])*(/^mi|마일/i.test(m[3])?MI:1),w:5})});
  each(/(?<![\d.,:])(\d{1,2})\s*(km|킬로)(?![a-z\/])/gi,m=>{D.push({v:+m[1],w:2})});
  each(/(?<![\d.,:])(\d{3,4})\s*(km|킬로)/gi,m=>{D.push({v:m[1]/100,w:1})});
  each(/(?<![\d.,:])(\d{1,2})[.,](\d{1,2})(?![\d.,:%])/g,m=>{D.push({v:+(m[1]+'.'+m[2]),w:2})});
  const isMi=/\bmiles?\b|\/\s*mi\b/i.test(x)&&!/km|킬로/i.test(x);if(isMi)D.forEach(d=>{if(d.w===2)d.v*=MI});
  let best=null;const take=(d,t,p,score,ok)=>{if(!best||score>best.score)best={m:Math.round(d*1000),s:Math.round(t),score,ok}};
  const good=D.filter(d=>d.v>=.3&&d.v<=60);
  for(const d of good)for(const t of T){const q=t.v/d.v;if(t.v<60||q<150||q>1200)continue;take(d.v,t.v,0,d.w+t.w,false);
    for(const p of P)if(p.v>=150&&p.v<=1200&&p.v!==t.v&&Math.abs(q-p.v)<=Math.max(3,p.v*.02))take(d.v,t.v,p.v,20+d.w+t.w+p.w,true)}
  if(!best||!best.ok&&best.score<5){const p=P.filter(p=>p.w>=3)[0],d=good.sort((a,b)=>b.w-a.w)[0];
    if(d&&p&&!T.some(t=>t.w>1))take(d.v,d.v*p.v,p.v,6,false)}
  const app=[['나이키 런 클럽',/nike|\bNRC\b|나이키/i],['스트라바',/strava|스트라바/i],['가민',/garmin|가민/i],['삼성 헬스',/samsung|삼성\s*헬스/i],['런데이',/runday|런데이/i],['애플 피트니스',/피트니스|fitness/i],['아디다스 러닝',/adidas|runtastic/i]].find(a=>a[1].test(x));
  return{m:best?best.m:0,s:best?best.s:0,ok:!!best&&best.ok,score:best?best.score:0,date,start,app:app?app[0]:''}}

/* 사진 준비 */
async function load(file){const u=URL.createObjectURL(file);try{const i=new Image();i.src=u;await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),2000)}}
function canvas(i,w,maxH){const k=Math.min(w/i.naturalWidth,maxH/i.naturalHeight),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return c}
/* mode: gray=회색(어두우면 뒤집기), white=밝은 글자만, 색 있는 바탕·사진 위 글씨용 */
function prep(i,w,mode){const c=canvas(i,w,w*2.6),x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),a=d.data;let s=0;for(let k=0;k<a.length;k+=4){const y=a[k]*.3+a[k+1]*.59+a[k+2]*.11;a[k+3]=y;s+=y}const inv=s/(a.length/4)<118;
  for(let k=0;k<a.length;k+=4){let y=a[k+3];if(mode==='white')y=y>205?0:255;else if(inv)y=255-y;a[k]=a[k+1]=a[k+2]=y;a[k+3]=255}x.putImageData(d,0,0);return c}
function small(i,lim=190000){for(const[w,q]of[[720,.62],[600,.5],[480,.42],[360,.35]]){const s=canvas(i,w,w*2.4).toDataURL('image/jpeg',q);if(s.length<lim)return s}const s=canvas(i,300,700).toDataURL('image/jpeg',.3);return s.length<190000?s:''}
async function hash(file){try{const b=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());return[...new Uint8Array(b)].slice(0,10).map(v=>v.toString(16).padStart(2,'0')).join('')}catch(e){return''}}
let lib,wk;const say={};
function worker(){lib=lib||new Promise((ok,no)=>{if(g.Tesseract)return ok();const s=document.createElement('script');s.src='../ocr/tesseract.min.js';s.onload=ok;s.onerror=()=>{lib=null;no(Error('글자 읽기 도구를 받지 못했어요.'))};document.head.append(s)});
  wk=wk||lib.then(()=>{const b=new URL('../ocr/',location.href).href;return Tesseract.createWorker('kor+eng',1,{workerPath:b+'worker.min.js',corePath:b,langPath:b+'lang',gzip:true,logger:m=>say.f&&say.f(m)})}).catch(e=>{wk=null;throw e});return wk}
async function read(i,today,onStep){say.f=m=>m.status==='recognizing text'?onStep('숫자를 읽는 중이에요'):onStep('글자 읽기 도구를 준비하고 있어요. 처음 한 번만 조금 걸려요');
  const w=await worker();let all='',best=null;const meta={};
  for(const[wd,mode,psm]of[[1000,'gray','3'],[560,'gray','11'],[620,'white','11'],[1000,'white','6']]){await w.setParameters({tessedit_pageseg_mode:psm});const t=(await w.recognize(prep(i,wd,mode))).data.text;all+='\n'+t;
    for(const r of[parse(t,today),parse(all,today)]){for(const k of['date','start','app'])meta[k]=meta[k]||r[k];if(r.m&&(!best||r.ok&&!best.ok||r.ok===best.ok&&r.score>best.score))best=r}if(best&&best.ok)break}
  say.f=null;return{m:0,s:0,ok:false,...best,...meta,text:all}}
g.Photo={parse,load,read,small,hash};if(typeof module!=='undefined')module.exports=g.Photo;
})(typeof window!=='undefined'?window:globalThis);
