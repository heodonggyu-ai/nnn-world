/* 공통 앱 셸 — window.APP_CONFIG 를 읽어 홈·상세·카메라·리뷰 화면을 만든다. */
(function(){
const C=window.APP_CONFIG,PC=window.PhotoCore,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
Object.entries(C.theme||{}).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));

/* ---------- 아이콘 ---------- */
const P={
 back:'<path d="M15 5l-7 7 7 7"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',
 camera:'<path d="M4 8.5A2.5 2.5 0 016.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0120 8.5v8a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5z"/><circle cx="12" cy="12.5" r="3.6"/>',
 flip:'<path d="M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
 image:'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20 16l-5-5-8.5 8.5"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
 spark:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
 bolt:'<path d="M13 3L5.5 13.5H12l-1 7.5L18.5 10.5H12z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 pose:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M8 21l4-8 4 8M6 10l6-1 6 1" stroke-dasharray="2 1.6"/>',
 swap:'<path d="M7 7h12l-3.5-3.5M17 17H5l3.5 3.5"/>',
 compare:'<rect x="3" y="5" width="8" height="14" rx="1.5"/><rect x="13" y="5" width="8" height="14" rx="1.5"/>',
 level:'<path d="M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4.5"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.1"/>',
 share:'<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13.5V18a2 2 0 002 2h10a2 2 0 002-2v-4.5"/>',
 timer:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>',
 chev:'<path d="M7 10l5 5 5-5"/>',next:'<path d="M9 5l7 7-7 7"/>',
 grid:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
 user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
 users:'<circle cx="9" cy="9" r="3.2"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M3.5 19.5a5.5 5.5 0 0111 0M14.5 14.2a4.6 4.6 0 016 4.3"/>',
 plane:'<path d="M10.5 13.5L4 11l1.5-1.5 7 1L17 6a1.8 1.8 0 012.5 2.5l-4.5 4.5 1 7L14.5 21.5 12 15l-3 3v2.5L7.5 22 6 18l-4-1.5L3.5 15H6z"/>',
 film:'<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M7.5 4v16M16.5 4v16M3.5 8.5h4M3.5 15.5h4M16.5 8.5h4M16.5 15.5h4"/>',
 aperture:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5l4 7M20.3 10.5H12.5M16.5 19l-4-7M7.5 19l4-7M3.7 13.5h7.8M7.5 5l4 7"/>',
 city:'<path d="M3 20.5h18M5 20.5V9l5-3v14.5M10 9.5h4.5V20.5M14.5 12H19v8.5M7.5 11v.1M7.5 14v.1M7.5 17v.1M12.3 13v.1M12.3 16v.1"/>',
 mountain:'<path d="M2.5 19.5L9 9l4 6 2.5-3.5 6 8z"/><circle cx="17" cy="6" r="1.8"/>',
 cup:'<path d="M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h1.5a2.5 2.5 0 010 5H16M8 3.5v2M11 3.5v2"/>',
 compass:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16" opacity=".45"/><circle cx="14.7" cy="9.3" r="1.6"/>',
 book:'<path d="M5 4.5h6a2 2 0 012 2V20a2 2 0 00-2-2H5zM19 4.5h-4a2 2 0 00-2 2V20a2 2 0 012-2h4z"/>',
 check:'<path d="M4.5 12.5l5 5 10-11"/>',list:'<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5v.1M4.5 12v.1M4.5 17.5v.1"/>',
 chat:'<path d="M5 18.5V7a2.5 2.5 0 012.5-2.5h9A2.5 2.5 0 0119 7v6.5a2.5 2.5 0 01-2.5 2.5H9z"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
 download:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
 pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 cafe:'<path d="M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h1.5a2.5 2.5 0 010 5H16"/>',
 shirt:'<path d="M8.5 4L4 6.5 5.5 10 7.5 9v11h9V9l2 1L20 6.5 15.5 4a3.5 3.5 0 01-7 0z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 flower:'<circle cx="12" cy="10" r="2.2"/><path d="M12 7.8a2.8 2.8 0 110-.1M14.2 10a2.8 2.8 0 11.1 0M12 12.2a2.8 2.8 0 110 .1M9.8 10a2.8 2.8 0 11-.1 0M12 12.5V21M12 17c-2-2-4-2-5.5-1.5M12 18.5c2-2 4-2 5.5-1.5"/>',
 fork:'<path d="M7 3.5V10a2 2 0 004 0V3.5M9 12v8.5M16 20.5V3.5c-2 1-3 3.5-3 7h3"/>',
 moon:'<path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z"/>',
 couple:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 20a5.5 5.5 0 0111 0M10.5 20a5.5 5.5 0 0111 0"/>',
 home:'<path d="M4 11l8-6.5 8 6.5v8.5a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z"/>',
 palette:'<path d="M12 3.5a8.5 8.5 0 100 17c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.6-1.5h2.2a3.9 3.9 0 003.9-3.9C20.5 6.8 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11" r="1.2"/><circle cx="10.5" cy="7.3" r="1.2"/><circle cx="15" cy="7.6" r="1.2"/>',
 paw:'<circle cx="12" cy="15.5" r="3.8"/><circle cx="6.5" cy="10.5" r="1.8"/><circle cx="17.5" cy="10.5" r="1.8"/><circle cx="9.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/>',
 glove:'<path d="M7 10V7a5 5 0 0110 0v5a6 6 0 01-6 6H9.5A3.5 3.5 0 016 14.5V12a2 2 0 012-2h3"/><path d="M8 18v2.5h8V17"/>',
 umbrella:'<path d="M3.5 12a8.5 8.5 0 0117 0z"/><path d="M12 12v6.5a2 2 0 01-4 0"/><path d="M12 3.5V2.5"/>',
 snow:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
 gate:'<path d="M3 8.5c3-1 6-2.5 9-4.5 3 2 6 3.5 9 4.5M5 8v12M19 8v12M3.5 12h17M9 12v8M15 12v8"/>',
 ferris:'<circle cx="12" cy="10" r="6.5"/><circle cx="12" cy="10" r="1.2"/><path d="M12 3.5v13M5.5 10h13M7.4 5.4l9.2 9.2M16.6 5.4l-9.2 9.2M8.5 21l3.5-9.5 3.5 9.5"/>',
 frame:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><rect x="7" y="8" width="10" height="8"/>',
 tree:'<path d="M12 21v-5M7 16h10l-2.5-4h1.5L12 4l-4 8h1.5z"/>',
 wave:'<path d="M2.5 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 3-2M2.5 19.5c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 3-2M8 10.5a4 4 0 018 0"/>',
 walk:'<circle cx="13" cy="4.5" r="2"/><path d="M10 21l2-6.5 3 3V21M9 11.5l2.5-3.5 3 2 2.5 2M12 8l-2.5 5.5"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 3.5M16 6h3a3 3 0 01-3 3.5M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>',
};
const I=(n,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const CATI={sport:'glove',pet:'paw',night:'moon',basic:'compass',portrait:'user',people:'user',couple:'couple',travel:'plane',film:'film',master:'aperture',street:'city',land:'mountain',food:'fork'};

/* ---------- 저장 ---------- */
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(C.id+':'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(C.id+':'+k,JSON.stringify(v))}catch(e){}}};
let favs=new Set(LS.get('fav',[]));const saveFav=()=>LS.set('fav',[...favs]);
let lfavs=new Set(LS.get('lookFav',[]));const saveLF=()=>LS.set('lookFav',[...lfavs]);let USE=LS.get('use',{c:{},l:{}});
const topUse=(m,n)=>Object.entries(m).sort((x,y)=>y[1]-x[1]).slice(0,n).map(x=>x[0]);

/* ---------- 항목 ---------- */
const ITEMS=PC.items.filter(it=>C.filter?C.filter(it):true),BY=PC.byId;
const CATS=(C.cats||Object.keys(PC.cats)).filter(k=>ITEMS.some(i=>i.cat===k));

/* ---------- 썸네일 캐시 ---------- */
const TH=new Map();
function thumbURL(id,plain){const k=id+(plain?'|p':'');if(TH.has(k))return TH.get(k);const c=document.createElement('canvas');c.width=300;c.height=400;PC.drawThumb(id,c.getContext('2d'),300,400,{guide:!plain});const u=c.toDataURL('image/jpeg',.84);TH.set(k,u);return u}
PC.setOnPhoto&&PC.setOnPhoto(id=>{[...TH.keys()].filter(k=>k.split('|')[0]===id).forEach(k=>TH.delete(k));document.querySelectorAll(`img[data-id="${id}"]`).forEach(el=>{if(el.src)el.src=thumbURL(id,el.dataset.plain)});const dc=document.getElementById('dtCv');if(dc&&dc.dataset.id===id&&dc._draw)dc._draw();window._homePhoto&&window._homePhoto(id)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);requestAnimationFrame(()=>{el.src=thumbURL(el.dataset.id,el.dataset.plain)})}),{rootMargin:'300px'});

/* ---------- 레이아웃 ---------- */
document.body.insertAdjacentHTML('beforeend',`
<main id="home"${C.tabsHome?' class="tabbed"':''}>
 <header class="top"><div class="brand">${C.logo}<span>${C.name}</span></div><div class="acts"><button class="ibtn" id="hFav" aria-label="즐겨찾기">${I('heart')}<span class="dot hidden"></span></button><button class="ibtn" id="hHelp" aria-label="사용법">${I('info')}</button></div></header>
 ${C.tabsHome?`<section class="view-home" data-v="home">${C.homeHTML?C.homeHTML(I)+'</section>':`
  <h2 class="sec first">무엇을 찍나요?</h2><p class="secsub">고르면 그 장면에 맞는 구도를 바로 보여줘요</p><div class="crow" id="crow"></div>
  <div class="vfc" id="goCam" role="button" tabindex="0" aria-label="카메라 켜기"><canvas id="vfCv" width="708" height="760"></canvas>
   <span class="dchip a">${I('spark')}장면: <b id="dScene"></b></span><span class="dchip b">추천 구도: <b id="dComp"></b></span><span class="dchip c">${I('palette')}<b id="dLook"></b></span>
   <div class="vfa"><button class="vp on" data-go="auto">${I('spark')}자동 추천</button><button class="vp" data-go="look">${I('palette')}색감</button><button class="vp" data-go="analyze">${I('compass')}분석</button></div></div>
  <section class="myfav" id="myFav"><div class="mfh"><h2 class="sec">${I('heart','fill')}내 즐겨찾기</h2><span class="secsub">누르면 바로 그걸로 찍어요</span></div>
   <div class="mfl">구도</div><div class="frow" id="favComp"></div><div class="mfl">색감</div><div class="frow" id="favLook"></div></section>
  <h2 class="sec">오늘의 색감</h2><p class="secsub">누르면 그 색감으로 카메라가 켜져요</p><div class="lrow" id="lrow"></div>
 </section>`}${Object.entries(C.views||{}).map(([k,v])=>`<section class="view-${k} hidden" data-v="${k}">${v(I)}</section>`).join('')}
 <section class="view-looks hidden" data-v="looks"><h2 class="sec">색감 ${window.LOOKS?LOOKS.list.filter(l=>l.id!=='none').length:''}종</h2><p class="secsub">누르면 그 색감으로 카메라가 켜져요. 농도는 카메라에서 조절해요</p><div class="cchips light" id="lgG"></div><div class="lgrid" id="lgL"></div></section>
 <section class="view-edit hidden" data-v="edit"><h2 class="sec">사진 편집</h2><p class="secsub">사진첩 사진을 골라 색감·자르기·지우기·AI 인물 편집을 해요</p>
  <div class="ebig"><canvas id="eCv" width="708" height="520"></canvas><span class="dsplit"><i>원본</i><i>보정</i></span></div>
  <button class="btn pri wide" id="ePick">${I('image')}사진첩에서 사진 고르기</button>
  <div class="etools" id="eTools">${[['erase','close','물체 지우기','칠하면 배경으로 채워요'],['person','user','AI 배경 흐림','인물 모드·컬러 팝'],['crop','grid','자르기·수평','비율·회전·반전'],['add','image','사람·글자 넣기','다른 사진의 사람 합성'],['look','palette','색감 입히기','추천 색감 156종'],['adj','spark','직접 조정','밝기·색온도 등 8가지'],['ai','spark','AI 그리기 ✦','말로 시켜서 그려 넣기 (유료 시험판)']].map(([k,ic,n,s])=>`<button class="etool" data-et="${k}"><span class="ei">${I(ic)}</span><b>${n}</b><small>${s}</small></button>`).join('')}</div>
  <button class="erow" id="eAna"><span class="ei">${I('compass')}</span><span><b>찍은 사진 구도 분석</b><small>사진을 올리면 맞는 구도와 고칠 점을 알려줘요</small></span>${I('next')}</button></section>
 <div class="view-refs hidden" data-v="refs">`:''}
 ${C.features?`<section class="demo" id="goCam" role="button" tabindex="0" aria-label="카메라 켜기"><div class="dv"><canvas id="demoCv" width="640" height="340"></canvas><span class="dsplit"><i>원본</i><i>색감</i></span>
   <span class="dchip a">${I('spark')}장면 인식 · <b id="dScene"></b></span><span class="dchip b">${I('grid')}추천 구도 · <b id="dComp"></b></span><span class="dchip c">${I('palette')}<b id="dLook"></b></span></div>
  <div class="dt"><h1>${C.heroTitle}</h1><p>${C.heroSub}</p></div></section>
 <h2 class="sec">${C.featTitle||'이런 걸 할 수 있어요'}</h2><div class="feats" id="feats">${C.features.map(f=>`<button class="feat" data-f="${f.id}"><span class="fa"><canvas width="240" height="150" data-art="${f.id}"></canvas>${f.badge?`<em>${f.badge.replace('{n}',ITEMS.length)}</em>`:''}</span><b>${I(f.icon)}${f.title}</b><small>${f.sub}</small></button>`).join('')}</div>`:''}
 ${C.catGrid?`<section class="cgrid-w"><h2 class="sec">${(C.catGrid.title||'무엇을 찍나요?').replace('{n}',ITEMS.length)}</h2><p class="secsub">${C.catGrid.sub||''}</p><div class="cgrid" id="cgrid"></div></section>`:''}
 ${C.features?'':`<section class="hero"><canvas id="heroCv" width="600" height="780"></canvas><div class="vf"><i></i><i></i><i></i><i></i><b></b></div>
  <div class="in"><div class="sample" id="heroTag"></div><h1>${C.heroTitle}</h1><p>${C.heroSub}</p><div class="btns"><button class="btn pri" id="goCam">${I('camera')}${C.heroCTA||'카메라 켜기'}</button>${C.photoAnalyze!==false?`<button class="btn glass" id="goPhoto">${I('image')}사진 분석</button>`:''}</div></div></section>`}
 ${C.scenarios?`<h2 class="sec">${C.scenarioTitle||'어디서 찍어요?'}</h2><p class="secsub">${C.scenarioSub||''}</p><div class="strip" id="places"></div>`:''}
 ${C.extras?`<div class="extras" id="extras"></div>`:''}
 <h2 class="sec">${C.galleryTitle||'구도 갤러리'}</h2><p class="secsub" id="gSub"></p>
 <label class="search">${I('search')}<input id="q" type="search" placeholder="${C.searchPH||'노을, 카페, 커플, 전신…'}" autocomplete="off"></label>
 <nav class="tabs" id="tabs"></nav>
 <div class="grid" id="grid"></div>
 <p class="foot">${C.foot||'샘플 그림은 각 촬영 기법을 설명하려고 직접 그린 일러스트예요.'}</p>
 ${C.tabsHome?'</div>':''}
</main>
${C.tabsHome?`<nav class="ftab" id="ftab">${(C.tabs||[['home','home','홈'],['refs','grid','구도'],['cam','camera',''],['looks','palette','색감'],['edit','image','보정']]).map(([k,ic,n])=>k==='cam'?`<button class="cm" data-t="cam" aria-label="카메라 켜기">${I('camera')}</button>`:`<button data-t="${k}"${k==='home'?' class="on"':''}>${I(ic)}<span>${n}</span></button>`).join('')}</nav>`:''}
${C.dock?`<div class="dock" id="dock"><button class="btn pri" id="dCam">${I('camera')}${C.heroCTA||'카메라 켜기'}</button>${C.photoAnalyze!==false?`<button class="btn glass" id="dPhoto" aria-label="사진 분석">${I('image')}</button>`:''}</div>`:''}
<section id="cam" class="hidden" aria-label="촬영">
 <div class="ctop"><button class="cbtn" id="cBack" aria-label="홈으로">${I('back')}</button><button class="gpick" id="cPick"><em id="cAuto" class="hidden">자동</em><span id="cName"></span>${I('chev')}</button><button class="cbtn" id="cFav" aria-label="이 구도 즐겨찾기">${I('heart')}</button><button class="cbtn" id="cAspect">3:4</button><button class="cbtn" id="cInfo" aria-label="촬영 방법">${I('info')}</button></div>
 <div class="stage" id="stage"><div class="view" id="view"><video id="vid" playsinline muted autoplay></video><img class="still" id="still" alt=""><canvas id="glv" class="glv"></canvas><canvas id="ov"></canvas>
  <div class="hint" id="hint"></div><div class="fscore hidden" id="fscore" aria-live="polite"></div>${C.bigView?`<button class="vexp" id="cExp" aria-label="화면 넓게 보기"><svg class="ic" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`:''}<div class="badges"><span class="badge" id="bPhone"></span><span class="badge hidden" id="bLevel"></span></div><div class="zoom hidden" id="zoom"></div>
  <div class="count hidden" id="count"></div><div class="flash" id="flash"></div>
  <div class="msg" id="msg">${I('camera')}<p id="msgT">카메라를 켜는 중…</p><button class="btn pri" id="mRetry">카메라 다시 켜기</button><button class="btn glass" id="mPhoto">${I('image')}찍어둔 사진으로 연습</button></div></div></div>
 <div class="fmodes hidden" id="fmodes"></div>
 <div class="say-cam hidden" id="sayCam"><div class="tx"><small>이렇게 말해보세요</small><b id="sayT"></b></div><button id="sayN" aria-label="다른 멘트">${I('next')}</button></div>
 ${C.sceneRec?`<div class="cchips" id="cchips"></div>`:''}
 <div class="cstrip" id="cstrip"></div>
 <div class="lookbar hidden" id="lookbar"><div class="cchips" id="lkG"></div><div class="cstrip" id="lkS"></div><div class="adjp hidden" id="lkA"></div><div class="lkr"><span id="lkN"></span><b class="lkp">농도 <i id="lkP"></i></b><input type="range" id="lkR" min="0" max="100" aria-label="색감 농도"><button class="cc" id="lkF" aria-label="이 색감 즐겨찾기">${I('heart')}</button><button class="cc on" id="lkX">${I('check')}완료</button></div></div>
 <div class="toggles${C.bigView?' side':''}" id="toggles"></div>
 <div class="ctrl"><button class="last" id="cLast" aria-label="찍은 사진">${I('image')}</button><button class="shot" id="shutter" aria-label="촬영"><i></i><span id="shotN"></span></button><button class="round" id="cFlip" aria-label="카메라 전환">${I('flip')}</button></div>
</section>
<div class="scrim" id="scrim"></div>
<section class="sheet" id="sheet" role="dialog" aria-modal="true"><div class="grab"></div><div class="sh"><h3 id="shT"></h3><button class="xbtn" id="shX" aria-label="닫기">${I('close')}</button></div><div class="sb" id="shB"></div><div class="sf hidden" id="shF"></div></section>
<div class="toast" id="toast"></div>
<input type="file" id="file" accept="image/*" hidden><input type="file" id="file2" accept="image/*" hidden>`);
/* ---------- 내 즐겨찾기 ---------- */
function myCompIds(){const f=[...favs].filter(i=>BY[i]),u=topUse(USE.c,8).filter(i=>BY[i]&&!favs.has(i));return{f,u}}
function renderMyFav(){const fc=$('#favComp'),fl=$('#favLook');if(!fc)return;const {f,u}=myCompIds();
  fc.innerHTML=(f.length+u.length?[...f.map(i=>[i,1]),...u.map(i=>[i,0])].map(([i,isF])=>`<button class="fc" data-fc="${i}"><span class="fci"><img data-id="${i}" data-plain="1" alt="">${isF?'<i class="lf">♥</i>':'<i class="uf">자주</i>'}</span><b>${BY[i].name}</b></button>`).join(''):'')+`<button class="fc add" data-go="refs"><span class="fci">${I('heart')}</span><b>${f.length+u.length?'더 담기':'구도 ♡ 담기'}</b></button>`;
  $$('#favComp img[data-id]').forEach(im=>io.observe(im));
  if(window.LOOKS){const lf=[...lfavs].filter(i=>LOOKS.byId[i]),lu=topUse(USE.l,6).filter(i=>LOOKS.byId[i]&&!lfavs.has(i));const card=window._lookCard;
    fl.innerHTML=(card?[...lf,...lu].map(i=>card(LOOKS.byId[i])).join(''):'')+`<button class="fc add lkadd" data-go="looks"><span class="fci">${I('palette')}</span><b>${lf.length+lu.length?'더 담기':'색감 ♡ 담기'}</b></button>`}}
let curV='home';
function showV(v){if(!C.tabsHome)return;curV=v;$$('#home [data-v]').forEach(s=>s.classList.toggle('hidden',s.dataset.v!==v));$$('#ftab [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===v));scrollTo(0,0)}

const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1900)};

/* ---------- 홈: 히어로 ---------- */
if(C.tabsHome)(function(){const P=()=>C.startPool?C.startPool():null;
  if($('#vfCv')){const D=C.demos.filter(d=>BY[d.id]),d=D[Math.floor(Math.random()*D.length)],cv=$('#vfCv'),c=cv.getContext('2d'),W=cv.width,H=cv.height,k=Math.max(W/300,H/400);
  const paintDemo=()=>{const t=document.createElement('canvas');t.width=W;t.height=H;const x=t.getContext('2d');x.setTransform(k,0,0,k,(W-300*k)/2,-(400*k-H)*.2);PC.drawThumb(d.id,x,300,400,{guide:true});
  let o=t;try{if(window.LOOKS)o=LOOKS.apply(t,d.look,.9)}catch(e){}c.drawImage(o,0,0)};paintDemo();
  $('#dScene').textContent=d.scene;$('#dComp').textContent=BY[d.id].name;$('#dLook').textContent=window.LOOKS&&LOOKS.byId[d.look]?LOOKS.byId[d.look].name:'';
  $('.vfa').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;e.stopPropagation();const g=b.dataset.go;if(g==='auto')openCam(P());else if(g==='look')openCam(P(),{look:1});else openCam(P(),{photo:1})};
  window._paintDemo=paintDemo;window._demoId=d.id;}
  /* 분류 줄 */
  if($('#crow')){const cov=k=>{const pre=((C.catGrid||{}).covers||{})[k];return pre&&BY[pre]?pre:ITEMS.find(i=>i.cat===k).id};
  $('#crow').innerHTML=CATS.map(k=>`<button class="ct" data-c="${k}"><span class="cti"><img data-id="${cov(k)}" data-plain="1" alt=""></span><b>${k==='basic'?'기본':PC.cats[k]}</b></button>`).join('');$$('#crow img[data-id]').forEach(i=>io.observe(i));
  $('#crow').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;LS.set('cat',cat);q='';$('#q').value='';renderTabs();renderGrid();showV('refs');setTimeout(()=>{const t=$('#gSub').previousElementSibling;scrollTo({top:t.getBoundingClientRect().top+scrollY-8})},30)}};
  /* 색감 견본 */
  if(window.LOOKS){const TH={},LS_ID=C.lookSample||'st_cafe_hand',ED_ID=C.editSample||'st_lake_mirror';const mkTH=()=>{const s=document.createElement('canvas');s.width=150;s.height=200;PC.drawThumb(LS_ID,s.getContext('2d'),150,200,{guide:false});LOOKS.list.forEach(l=>{try{TH[l.id]=LOOKS.apply(s,l.id,1).toDataURL('image/jpeg',.82)}catch(e){}})};mkTH();
    const card=l=>`<button class="lk-c" data-lk="${l.id}"><span class="lki"><img src="${TH[l.id]||''}" alt=""><span class="lfb${lfavs.has(l.id)?' on':''}" data-lf="${l.id}" role="button" aria-label="색감 즐겨찾기">${I('heart',lfavs.has(l.id)?'fill':'')}</span></span><b>${l.name}</b><small>${l.d||''}</small></button>`;
    if($('#lrow'))$('#lrow').innerHTML=(C.todayLooks||['fuji_cneg','kodak_portra','teal_orange','leica_mono','wkw','kodak_gold']).filter(i=>LOOKS.byId[i]).map(i=>card(LOOKS.byId[i])).join('');
    let lg='film';const paintL=()=>{$('#lgG').innerHTML=Object.entries(LOOKS.groups).map(([k,n])=>`<button class="cc${lg===k?' on':''}" data-lg="${k}">${n}</button>`).join('');$('#lgL').innerHTML=LOOKS.list.filter(l=>l.g===lg&&l.id!=='none').map(card).join('')};paintL();
    $('#lgG').onclick=e=>{const b=e.target.closest('[data-lg]');if(b){lg=b.dataset.lg;paintL()}};
    const pickL=e=>{const hf=e.target.closest('[data-lf]');if(hf){e.stopPropagation();toggleLF(hf.dataset.lf);$$(`[data-lf="${hf.dataset.lf}"]`).forEach(x=>{x.classList.toggle('on',lfavs.has(hf.dataset.lf));x.innerHTML=I('heart',lfavs.has(hf.dataset.lf)?'fill':'')});return}const b=e.target.closest('[data-lk]');if(!b)return;look=b.dataset.lk;LS.set('look',look);if(lookStr<.3){lookStr=1;LS.set('lookStr',1)}toast(LOOKS.byId[look].name+' 색감으로 찍어요');openCam(P())};if($('#lrow'))$('#lrow').onclick=pickL;$('#lgL').onclick=pickL;window._lookCard=card;window._pickL=pickL;
    /* 보정 탭 그림 */
    const paintEdit=()=>{const e2=$('#eCv'),ec=e2.getContext('2d'),et=document.createElement('canvas');et.width=e2.width;et.height=e2.height;const ex=et.getContext('2d'),kk=Math.max(et.width/300,et.height/400);ex.setTransform(kk,0,0,kk,(et.width-300*kk)/2,-(400*kk-et.height)*.25);PC.drawThumb(ED_ID,ex,300,400,{guide:false});
    ec.drawImage(et,0,0);try{const eo=LOOKS.apply(et,'kodak_portra',1);ec.drawImage(eo,e2.width/2,0,e2.width/2,e2.height,e2.width/2,0,e2.width/2,e2.height)}catch(e){}};paintEdit();
    let rt=null;window._homePhoto=id=>{if(![window._demoId,LS_ID,ED_ID].includes(id))return;clearTimeout(rt);rt=setTimeout(()=>{window._paintDemo&&window._paintDemo();if(id===LS_ID){mkTH();$$('#lrow [data-lk] img,#lgL [data-lk] img').forEach(im=>{const b=im.closest('[data-lk]');if(TH[b.dataset.lk])im.src=TH[b.dataset.lk]})}if(id===ED_ID)paintEdit()},120)};}
  let eTool=null;$('#ePick').onclick=()=>{eTool=null;$('#file2').click()};$('#eTools').onclick=e=>{const b=e.target.closest('[data-et]');if(b){eTool=b.dataset.et;$('#file2').click()}};$('#eAna').onclick=()=>openCam(P(),{photo:1});
  $('#file2').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;shots=[f];origs=[{b:f,look:'none',str:1}];openEditor(0,eTool)};
  renderMyFav();if($('#myFav'))$('#myFav').onclick=e=>{const g=e.target.closest('[data-go]');if(g){showV(g.dataset.go);return}const c=e.target.closest('[data-fc]');if(c){const {f,u}=myCompIds();openCam({ids:[...f,...u],first:c.dataset.fc,tab:'fav'});return}if(e.target.closest('#favLook')&&window._pickL)window._pickL(e)};
  $('#ftab').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;if(t==='cam'){openCam(P());return}showV(t)};
})();
if(C.features)(function demo(){const D=C.demos.filter(d=>BY[d.id]),d=D[Math.floor(Math.random()*D.length)],cv=$('#demoCv'),c=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/300;
  const t=document.createElement('canvas');t.width=W;t.height=H;const x=t.getContext('2d');x.setTransform(k,0,0,k,0,-(400*k-H)*.22);PC.drawThumb(d.id,x,300,400,{guide:true});
  c.drawImage(t,0,0);try{if(window.LOOKS){const o=LOOKS.apply(t,d.look,.95);c.drawImage(o,W/2,0,W/2,H,W/2,0,W/2,H)}}catch(e){}
  $('#dScene').textContent=d.scene;$('#dComp').textContent=BY[d.id].name;$('#dLook').textContent=window.LOOKS&&LOOKS.byId[d.look]?LOOKS.byId[d.look].name:'';
  /* 기능 카드 그림 */
  const art=(id,f)=>{const cv=$(`#feats canvas[data-art="${id}"]`);if(cv)try{f(cv.getContext('2d'),cv.width,cv.height)}catch(e){}};
  const cover=(x,id,w,h,g)=>{const kk=w/300;x.save();x.setTransform(kk,0,0,kk,0,-(400*kk-h)*.3);PC.drawThumb(id,x,300,400,{guide:g});x.restore()};
  art('auto',(x,w,h)=>cover(x,d.id,w,h,true));
  art('look',(x,w,h)=>{const s=document.createElement('canvas');s.width=w;s.height=h;cover(s.getContext('2d'),'st_lake_mirror',w,h,false);const L=['fuji_cneg','teal_orange','leica_mono','kodak_gold'];L.forEach((l,i)=>{const o=window.LOOKS?LOOKS.apply(s,l,1):s;x.drawImage(o,i*w/4,0,w/4,h,i*w/4,0,w/4,h)})});
  art('edit',(x,w,h)=>{const s=document.createElement('canvas');s.width=w;s.height=h;cover(s.getContext('2d'),'st_pet_with_owner',w,h,false);x.drawImage(s,0,0);const o=window.LOOKS?LOOKS.apply(s,'kodak_portra',1):s;x.drawImage(o,w/2,0,w/2,h,w/2,0,w/2,h);x.fillStyle='#fff';x.fillRect(w/2-1,0,2,h)});
  art('analyze',(x,w,h)=>cover(x,'spiral',w,h,true));
  $('#feats').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f,P=C.startPool?C.startPool():null;
    if(f==='auto')openCam(P);else if(f==='look')openCam(P,{look:1});else if(f==='edit')$('#file2').click();else if(f==='analyze')openCam(P,{photo:1});else if(f==='refs')$('#cgrid').scrollIntoView({behavior:'smooth'})};
  $('#file2').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;shots=[f];origs=[{b:f,look:'none',str:1}];openEditor(0)}})();
else (function hero(){const ids=(C.heroIds||['st_back_walk']).filter(i=>BY[i]),id=ids[Math.floor(Math.random()*ids.length)];const cv=$('#heroCv'),c=cv.getContext('2d');
  c.scale(2,1.95);PC.drawThumb(id,c,300,400,{guide:false});$('#heroTag').textContent='예시 · '+BY[id].name})();
if($('#goCam')){$('#goCam').onclick=()=>openCam(C.startPool?C.startPool():null);$('#goCam').onkeydown=e=>{if(e.key==='Enter')$('#goCam').click()}}
$('#dCam')&&($('#dCam').onclick=()=>openCam(C.startPool?C.startPool():null));
$('#dPhoto')&&($('#dPhoto').onclick=()=>openCam(C.startPool?C.startPool():null,{photo:1}));
$('#goPhoto')&&($('#goPhoto').onclick=()=>{openCam(C.startPool?C.startPool():null,{photo:1})});
$('#hHelp').onclick=()=>openSheet(C.helpTitle||'사용법',`<div class="dt-desc">${C.help}</div>`);

/* ---------- 홈: 장소·추가 메뉴 ---------- */
if(C.scenarios){const cover=s=>s.cover||s.g.find(i=>i.startsWith('st_')&&BY[i])||s.g[0];
  $('#places').innerHTML=C.scenarios.map(s=>`<button class="place" data-sc="${s.id}"><img data-id="${cover(s)}" data-plain="1" alt=""><span class="pi">${I(s.icon)}</span><span class="pn">구도 ${s.g.filter(i=>BY[i]).length}</span><span class="pt"><b>${s.name}</b><small>${s.sub}</small></span></button>`).join('');
  $$('#places img[data-id]').forEach(i=>io.observe(i));
  $('#places').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;const s=C.scenarios.find(x=>x.id===b.dataset.sc);openCam({ids:s.g,title:s.name,ments:s.m,tips:s.t,face:s.face,auto:s.auto})}}
function paintExtras(){if(!C.extras)return;C.extras.forEach((x,i)=>{const el=document.querySelector(`#extras [data-art="${i}"]`);if(el&&x.art)x.art(el,{I,thumbURL})})}
if(C.extras){$('#extras').innerHTML=C.extras.map((x,i)=>`<button class="extra${x.tint?' tint':''}" data-x="${i}"><span class="tx">${I(x.icon)}<b>${x.title}</b><small>${x.sub}</small><span class="go">${x.cta||'보기'}${I('next')}</span></span>${x.art?`<span class="art" data-art="${i}"></span>`:''}</button>`).join('');
  paintExtras();$('#extras').onclick=e=>{const b=e.target.closest('[data-x]');if(b)C.extras[+b.dataset.x].open({openSheet,I,refresh:paintExtras})}}
/* ---------- 홈: 갤러리 ---------- */
let cat=LS.get('cat','all'),q='';
function list(){let L=ITEMS;if(cat==='fav')L=L.filter(i=>favs.has(i.id));else if(cat!=='all')L=L.filter(i=>i.cat===cat);
  if(q){const k=q.toLowerCase();L=L.filter(i=>(i.name+' '+(i.who||'')+' '+(i.desc||'')+' '+(PC.cats[i.cat]||'')).toLowerCase().includes(k))}return L}
function renderTabs(){const t=[['all','전체',ITEMS.length],['fav','즐겨찾기',ITEMS.filter(i=>favs.has(i.id)).length],...CATS.map(k=>[k,PC.cats[k],ITEMS.filter(i=>i.cat===k).length])];
  $('#tabs').innerHTML=t.map(([k,n,c])=>`<button class="tab${cat===k?' on':''}" data-c="${k}">${k==='fav'?I('heart'):CATI[k]?I(CATI[k]):''}${n}<small>${c}</small></button>`).join('');
  $('#hFav .dot').classList.toggle('hidden',!favs.size)}
function card(it){return`<button class="card" data-id="${it.id}"><div class="ph"><img data-id="${it.id}" alt="">${PC.photoOf&&PC.photoOf(it)?'<span class="real">실사</span>':''}<span class="fav${favs.has(it.id)?' on':''}" data-f="${it.id}" role="button" aria-label="즐겨찾기">${I('heart',favs.has(it.id)?'fill':'')}</span></div><b>${it.name}</b><small>${it.who||''}</small></button>`}
function renderGrid(){const L=list();$('#gSub').textContent=`${ITEMS.length}가지 구도 · 그림을 누르면 찍는 방법이 나와요`;
  $('#grid').innerHTML=L.length?L.map(card).join(''):`<div class="empty">${cat==='fav'?'아직 즐겨찾기가 없어요.<br>마음에 드는 구도의 ♡를 눌러 모아두세요.':'찾는 구도가 없어요. 다른 단어로 찾아보세요.'}</div>`;
  $$('#grid img[data-id]').forEach(i=>io.observe(i))}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;LS.set('cat',cat);renderTabs();renderGrid();b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
$('#q').oninput=e=>{q=e.target.value.trim();if(q&&cat!=='all'){cat='all';renderTabs()}renderGrid()};
if(C.catGrid){const cov=k=>{const pre=(C.catGrid.covers||{})[k];return pre&&BY[pre]?pre:ITEMS.find(i=>i.cat===k).id};
  $('#cgrid').innerHTML=CATS.map(k=>`<button class="ct" data-c="${k}"><span class="cti"><img data-id="${cov(k)}" data-plain="1" alt=""><i>${I(CATI[k]||'grid')}</i></span><b>${PC.cats[k]}</b><small>${ITEMS.filter(i=>i.cat===k).length}</small></button>`).join('');
  $$('#cgrid img[data-id]').forEach(i=>io.observe(i));
  $('#cgrid').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;LS.set('cat',cat);q='';$('#q').value='';renderTabs();renderGrid();
    const t=$('#gSub').previousElementSibling;window.scrollTo({top:t.getBoundingClientRect().top+scrollY-8,behavior:'smooth'});setTimeout(()=>{const on=$('#tabs .on');on&&on.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})},450)}}
$('#hFav').onclick=()=>{cat='fav';renderTabs();renderGrid();showV('refs');$('#tabs').scrollIntoView({behavior:'smooth'})};
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);saveFav();$$(`[data-f="${id}"]`).forEach(f=>{f.classList.toggle('on',favs.has(id));f.innerHTML=I('heart',favs.has(id)?'fill':'')});renderTabs();if(cat==='fav')renderGrid();renderMyFav();toast(favs.has(id)?'즐겨찾기에 담았어요':'즐겨찾기에서 뺐어요')}
$('#grid').onclick=e=>{const f=e.target.closest('[data-f]');if(f){e.stopPropagation();toggleFav(f.dataset.f);return}const b=e.target.closest('[data-id]');if(b)openDetail(b.dataset.id,{from:'home'})};
renderTabs();renderGrid();

/* ---------- 시트 ---------- */
let sheetOnClose=null;
function openSheet(title,body,foot,o={}){$('#shT').textContent=title;$('#shB').innerHTML=body;$('#shB').scrollTop=0;const f=$('#shF');f.classList.toggle('hidden',!foot);f.innerHTML=foot||'';
  $('#sheet').classList.toggle('dark',!!o.dark);$('#sheet').classList.add('on');$('#scrim').classList.add('on');sheetOnClose=o.onClose||null;if(!(history.state&&history.state.m))history.pushState(Object.assign({},history.state,{m:1}),'')}
function hideSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on');const f=sheetOnClose;sheetOnClose=null;f&&f()}
function closeSheet(){if(history.state&&history.state.m)history.back();else hideSheet()}
$('#shX').onclick=closeSheet;$('#scrim').onclick=closeSheet;

function openDetail(id,o={}){const it=BY[id];if(!it)return;const steps=it.steps||[],ments=it.ments||[];
  const body=`<div class="dt-ph"><canvas id="dtCv" width="600" height="800"></canvas>${PC.photoOf&&PC.photoOf(it)?`<span class="dt-cr" id="dtCr">사진 ${PC.photoOf(it).by} · Unsplash</span>`:''}</div>
   <div class="dt-row"><button class="switch on" id="dtG"><i></i>${PC.photoOf&&PC.photoOf(it)?'가이드 도해로 보기':'가이드선'}</button><button class="favbtn${favs.has(id)?' on':''}" id="dtF" aria-label="즐겨찾기">${I('heart',favs.has(id)?'fill':'')}</button></div>
   <div class="dt-who">${it.who||''}</div><div class="dt-title">${it.name}</div><p class="dt-desc">${it.desc||''}</p>
   <ol class="steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
   <div class="chips"><span class="chip">${I('phone')}${it.phone||'자유'}</span><span class="chip">${I(CATI[it.cat]||'grid')}${PC.cats[it.cat]||''}</span></div>
   ${ments.length&&C.showMents!==false?`<div class="say"><b>이렇게 말해보세요</b>${ments.map(m=>'“'+m+'”').join('<br>')}</div>`:''}`;
  const foot=o.from==='cam'?`<button class="btn pri wide" id="dtGo">${I('camera')}이 구도로 바꾸기</button>`:`<button class="btn pri wide" id="dtGo">${I('camera')}이 구도로 촬영</button>`;
  openSheet(PC.cats[it.cat]||'구도',body,foot,{dark:o.from==='cam'});
  const cv=$('#dtCv'),c=cv.getContext('2d'),ph=PC.photoOf&&PC.photoOf(it);let g=!ph;const draw=()=>{c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,300,400);PC.drawThumb(id,c,300,400,{guide:g,illust:g&&!!ph});const cr=$('#dtCr');if(cr)cr.classList.toggle('hidden',!ph||g||!ph.ok)};cv.dataset.id=id;cv._draw=draw;draw();if(!g)$('#dtG').classList.remove('on');
  $('#dtG').onclick=()=>{g=!g;$('#dtG').classList.toggle('on',g);draw()};
  $('#dtF').onclick=()=>{toggleFav(id);$('#dtF').classList.toggle('on',favs.has(id));$('#dtF').innerHTML=I('heart',favs.has(id)?'fill':'')};
  $('#dtGo').onclick=()=>{if(o.from==='cam'){setActive(id,true);closeSheet()}else{hideSheetSilently();openCam({ids:relatedPool(id),first:id})}}}
function hideSheetSilently(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on');if(history.state&&history.state.m)history.replaceState(Object.assign({},history.state,{m:0}),'')}
function relatedPool(id){const it=BY[id],same=ITEMS.filter(i=>i.cat===it.cat).map(i=>i.id);return[id,...same.filter(x=>x!==id)]}

/* ---------- 카메라 ---------- */
const vid=$('#vid'),still=$('#still'),ov=$('#ov'),view=$('#view'),stage=$('#stage'),hintEl=$('#hint'),oc=ov.getContext('2d');
const dpr=Math.min(devicePixelRatio||1,2),ASP=[[3,4],[9,16],[1,1]];
const S={mode:'idle',facing:'environment',mirror:false,pSide:'L',pSideManual:false,spiralFlip:{x:false,y:false},spiralManual:false};
const LK=!!window.LOOKS&&C.looks!==false;let look=LK?LS.get('look','none'):'none',lookStr=LS.get('lookStr',1),origs=[],adj=Object.assign({},LK?LOOKS.ADJ0:{},LS.get('adj',{}));
const hasLook=()=>LK&&(look!=='none'||!LOOKS.adjZero(adj)),curLook=()=>LOOKS.withAdj(look,adj),curStr=()=>look==='none'?1:lookStr;if(LK&&!LOOKS.byId[look])look='none';const glv=$('#glv');let glr=null;if(LK){try{glr=new LOOKS.Renderer(glv)}catch(e){glr=null}}
let pool=[],active=null,auto=false,autoPool=[],stream=null,feat=null,ema={},cand=null,candN=0,ai=0,stillAR=null,aligned=false,wasAligned=false,level=null,burst=C.burst||1,timer=0,shots=[],ments=[],mi=0,session=null;
function curAR(){if(S.mode==='still'&&stillAR)return stillAR;const a=ASP[ai];return a[0]/a[1]}
function fit(){const r=stage.getBoundingClientRect();if(!r.width)return;const ar=curAR();const full=!!C.bigView;let w=r.width-(full?0:20),h=w/ar;if(h>r.height-(full?0:6)){h=r.height-(full?0:6);w=h*ar}view.classList.toggle('edge',full&&w>=r.width-1);view.style.width=w+'px';view.style.height=h+'px';ov.width=Math.round(w*dpr);ov.height=Math.round(h*dpr);if(glr){glr.cv.width=ov.width;glr.cv.height=ov.height}}
addEventListener('resize',fit);

function openCam(sess,o={}){session=sess||{ids:(C.defaultPool||[]).filter(i=>BY[i]),auto:true};pool=session.ids.filter(i=>BY[i]);if(!pool.length)pool=ITEMS.slice(0,12).map(i=>i.id);
  autoPool=(session.auto?pool:[]).filter(i=>BY[i].auto);auto=!!(session.auto&&autoPool.length);active=session.first||pool[0];ments=session.ments||null;mi=0;ema={};feat=null;S.pSideManual=false;S.spiralManual=false;
  S.facing=session.face||'environment';burst=C.burst||1;timer=0;
  $('#home').classList.add('hidden');$('#cam').classList.remove('hidden');if(!(history.state&&history.state.cam))history.pushState({cam:1},'');
  stab=C.sceneRec?(session.tab?session.tab:session.auto?'rec':(BY[active]?BY[active].cat:'rec')):'rec';scn=null;scnN=0;recIds=[];renderChips();renderStrip();renderToggles();renderActive();fit();if(o.photo){$('#msg').classList.add('on');$('#msgT').textContent='연습할 사진을 골라주세요.';$('#file').click()}else{startCam();if(o.look&&LK){const w=()=>{if(vid.videoWidth||$('#cam').classList.contains('hidden')){if(vid.videoWidth&&$('#lookbar').classList.contains('hidden'))openLookbar()}else setTimeout(w,250)};setTimeout(w,400)}}}
function stopCam(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function goHome(fromPop){setTimeout(()=>renderMyFav(),0);if(!fromPop&&history.state&&history.state.cam){history.back();return}hideSheet();stopCam();S.mode='idle';$('#cam').classList.add('hidden');$('#home').classList.remove('hidden')}
$('#cBack').onclick=()=>goHome();
addEventListener('popstate',e=>{const st=e.state||{};if(!st.m&&$('#sheet').classList.contains('on'))hideSheet();if(!st.cam&&!$('#cam').classList.contains('hidden'))goHome(true)});

async function startCam(){$('#msg').classList.remove('on');enableMotion();
  try{stopCam();stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:S.facing},width:{ideal:1920},height:{ideal:1440}}});vid.srcObject=stream;await vid.play();
    S.mode='live';stillAR=null;still.style.display='none';vid.style.display='block';S.mirror=S.facing==='user';vid.classList.toggle('mirror',S.mirror);ema={};fit();setupZoom();renderToggles()}
  catch(e){S.mode='idle';$('#msg').classList.add('on');$('#msgT').innerHTML=/claude\.ai|claudeusercontent/.test(location.hostname)?'Claude 앱 안에서는 카메라를 쓸 수 없어요.<br>사파리·크롬에서 이 앱 주소로 열어주세요.':'카메라 권한이 필요해요.<br>주소창 옆 설정에서 카메라를 허용해 주세요.'}}
function setupZoom(){const z=$('#zoom');z.classList.add('hidden');try{const tr=stream.getVideoTracks()[0],cap=tr.getCapabilities&&tr.getCapabilities();if(!cap||!cap.zoom||S.facing==='user')return;const o=[1,2,3].filter(v=>v>=cap.zoom.min&&v<=cap.zoom.max);if(o.length<2)return;
  z.innerHTML=o.map(v=>`<button data-z="${v}" class="${v===1?'on':''}">${v}x</button>`).join('');z.classList.remove('hidden');z.onclick=async e=>{const b=e.target.closest('[data-z]');if(!b)return;try{await tr.applyConstraints({advanced:[{zoom:+b.dataset.z}]});z.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}catch(_){}}}catch(e){}}
$('#mRetry').onclick=startCam;$('#mPhoto').onclick=()=>$('#file').click();
$('#cFlip').onclick=()=>{S.facing=S.facing==='environment'?'user':'environment';startCam()};
/* 따라찍기: 예시 사진 속 사람을 그대로 따라 찍는다 (follow.js — '따라찍기 카메라' 앱의 방식)
   fmode: 윤곽선 edge · 반투명 ghost · 반반 split · 깜빡이 blink · 끔 off */
const FL=window.Follow||null;
let fmode=LS.get('fmode',C.poseDefault?'edge':'off'),fop=LS.get('fop',.35),flw=LS.get('flw2',1.5),feo=LS.get('feo',.9),fscope=LS.get('fscope','all'),fauto=LS.get('fauto',true),fsplit=.5,poseFlip=false,fHold=0;
if(!FL)fmode='off';
let poseOn=fmode!=='off';
function poseRef(){const it=BY[active];const p=it&&PC.photoOf(it);if(!p)return null;if(it.my)return{p,pid:it.id,poly:it.poly};const m=/photo-\d+-[0-9a-f]+/.exec(p.img.src);return{p,pid:m&&m[0],poly:(window.POSE_OUTLINES||{})[m&&m[0]]}}
function grabSmall(w,h){if(S.mode==='still'){if(!still.naturalWidth)return null}else if(!vid.videoWidth)return null;const src=S.mode==='still'?still:vid,sw=src.videoWidth||src.naturalWidth,sh=src.videoHeight||src.naturalHeight,cr=PC.getCrop(sw,sh,curAR()),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(S.mirror&&S.mode!=='still'){x.translate(w,0);x.scale(-1,1)}x.drawImage(src,cr.x,cr.y,cr.w,cr.h,0,0,w,h);return c}
function setFmode(m,quiet){fmode=m;poseOn=m!=='off';LS.set('fmode',m);renderFmodes();if(poseOn&&FL)FL.warm();if(quiet)return;const r=poseRef();
  toast(m==='off'?'따라찍기 가이드를 껐어요':!r?'예시 사진이 있는 구도를 고르면 따라찍기 가이드가 나와요':({edge:r.poly?'예시 속 사람 윤곽선 안에 들어오게 맞춰요':'예시의 선이 겹치게 맞춰요',ghost:'예시를 흐리게 깔아요 · 표정·조명까지 비교해요',split:'가운데 선을 끌어서 경계가 이어지는지 봐요',blink:'예시와 번갈아 보여서 다른 곳이 튀어 보여요'})[m])}
function renderFmodes(){const el=$('#fmodes');if(!el)return;const r=poseRef();el.classList.toggle('hidden',!FL||!r);if(!FL)return;
  el.innerHTML=`<div class="fm" role="tablist" aria-label="따라찍기 가이드 방식">${FL.MODES.map(([k,n])=>`<button role="tab" aria-selected="${fmode===k}" class="${fmode===k?'on':''}" data-fm="${k}">${n}</button>`).join('')}</div>`+(fmode!=='off'&&fmode!=='split'?`<div class="fops"><div class="fsc" role="group" aria-label="윤곽선 범위"><span>윤곽선</span><button class="${fscope==='person'?'on':''}" data-fsc="person">사람만</button><button class="${fscope==='all'?'on':''}" data-fsc="all">배경까지</button></div><label class="fop"><span>${fmode==='ghost'?'사진':'선'} 진하기</span><input type="range" id="${fmode==='ghost'?'fopR':'feoR'}" min="${fmode==='ghost'?15:10}" max="${fmode==='ghost'?85:100}" value="${Math.round((fmode==='ghost'?fop:feo)*100)}" aria-label="진하기"></label>${poseRef()&&poseRef().poly?`<label class="fop"><span>사람 테두리 <i id="flwT">${flw?flw.toFixed(1):'없음'}</i></span><input type="range" id="flwR" min="0" max="6" step="0.5" value="${flw}" aria-label="사람 테두리 굵기, 0이면 없음"></label>`:''}</div>`:'')}
document.addEventListener('click',e=>{const b=e.target.closest('#fmodes [data-fm]');if(b)setFmode(b.dataset.fm);const sc=e.target.closest('#fmodes [data-fsc]');if(sc){fscope=sc.dataset.fsc;LS.set('fscope',fscope);renderFmodes();toast(fscope==='person'?'사람 윤곽선만 보여요':'배경까지 모든 윤곽선을 보여요')}});
document.addEventListener('input',e=>{if(e.target.id==='fopR'){fop=e.target.value/100;LS.set('fop',fop)}if(e.target.id==='flwR'){flw=+e.target.value;LS.set('flw2',flw);const t=$('#flwT');t&&(t.textContent=flw?flw.toFixed(1):'없음')}if(e.target.id==='feoR'){feo=e.target.value/100;LS.set('feo',feo)}});
function togglePose(){setFmode(fmode==='off'?'edge':'off')}
(()=>{let drag=false;const v=$('#view');if(!v)return;const mv=e=>{const r=v.getBoundingClientRect();fsplit=Math.max(.05,Math.min(.95,(e.clientX-r.left)/r.width))};
  v.addEventListener('pointerdown',e=>{if(fmode!=='split'||!poseRef())return;drag=true;mv(e)});addEventListener('pointermove',e=>{if(drag)mv(e)});addEventListener('pointerup',()=>drag=false)})();
let wide=LS.get('wide',false);function applyWide(){$('#cam').classList.toggle('wide',wide);const b=$('#cExp');if(b)b.classList.toggle('on',wide);requestAnimationFrame(fit)}
if($('#cExp')){$('#cExp').onclick=e=>{e.stopPropagation();wide=!wide;LS.set('wide',wide);applyWide();toast(wide?'화면을 넓게 봐요 · 옆으로 밀면 구도가 바뀌어요':'구도 고르는 줄을 다시 보여줘요')};applyWide()}
$('#cAspect').onclick=()=>{ai=(ai+1)%ASP.length;$('#cAspect').textContent=ASP[ai].join(':');if(S.mode!=='still'){fit();ema={}}};
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>{stopCam();S.mode='still';stillAR=img.naturalWidth/img.naturalHeight;still.src=url;still.style.display='block';vid.style.display='none';$('#msg').classList.remove('on');fit();ema={};
  onFeat(PC.analyze(img,img.naturalWidth,img.naturalHeight,false,curAR()),true);renderToggles()};img.src=url;e.target.value=''};

/* 가이드 띠 */
let stab='rec',scn=null,scnN=0,recIds=[];
function stripIds(){if(!C.sceneRec)return pool;if(stab==='rec')return recIds.length?recIds:pool;if(stab==='fav'){const {f,u}=myCompIds();return[...f,...u]}if(stab==='my')return MG?MG.ids().filter(i=>BY[i]):[];{const ct=C.camTabs&&C.camTabs.find(t=>t.k===stab);if(ct)return ct.ids.filter(i=>BY[i])}return ITEMS.filter(i=>i.cat===stab).map(i=>i.id)}
function renderChips(){const el=$('#cchips');if(!el)return;el.innerHTML=[['rec','추천','spark'],...(MG?[['my','내 가이드','user']]:[]),['fav','즐겨찾기','heart'],...(C.camTabs?C.camTabs.map(t=>[t.k,t.n,t.ic,t.img]):CATS.map(k=>[k,PC.cats[k],CATI[k]||'grid']))].map(([k,n,ic,img])=>`<button class="cc${img?' ph':''}${stab===k?' on':''}" data-s="${k}">${img?`<img src="${img}" alt="">`:I(ic)}${n}</button>`).join('');
  const on=el.querySelector('.on');on&&on.scrollIntoView({inline:'center',block:'nearest'})}
$('#cchips')&&($('#cchips').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;if(k==='rec'&&stab==='rec'){turnAuto(true)}stab=k;renderChips();renderStrip();$('#cstrip').scrollLeft=0;navigator.vibrate&&navigator.vibrate(6);try{C.onCamTab&&C.onCamTab(k)}catch(e){console.error(e)}});
function turnAuto(on){if(!autoPool.length){auto=false;return}auto=on;if(auto&&feat)rankNow(true);renderToggles();renderActive();renderStrip();toast(auto?'장면에 맞는 구도를 자동으로 골라요':'자동 추천을 껐어요')}
function renderStrip(){const ids=stripIds();const head=stab==='my'?`<button class="gth" data-addmy="1"><span class="t">${I('plus')}</span><span>사진 추가</span></button>`:C.sceneRec&&stab==='rec'?`<button class="gth auto${auto?' on':''}" data-auto="1"><span class="t">${I('spark')}<small>지금 장면<br><b id="scnL">${scn?scn.label:'읽는 중'}</b></small></span><span>자동 추천</span></button>`:'';
  $('#cstrip').innerHTML=head+(ids.length?ids.map(id=>`<button class="gth${id===active&&!(auto&&stab==='rec'&&C.sceneRec&&false)?' on':''}" data-g="${id}"><span class="t"><img data-id="${id}" alt="">${BY[id].auto&&C.sceneRec?'':`<i class="ref">${I('image')}</i>`}</span><span>${BY[id].name}</span></button>`).join(''):`<div class="gempty">${stab==='fav'?'♡ 누른 구도가 여기 모여요':stab==='my'?'그녀가 보낸 사진을 넣어 두면 그대로 따라 찍어요':'구도가 없어요'}</div>`)+`<button class="gth" data-more="1"><span class="t">${I('grid')}</span><span>전체</span></button>`;
  $$('#cstrip img[data-id]').forEach(i=>io.observe(i));const on=$('#cstrip .gth.on[data-g]');on&&on.scrollIntoView({inline:'center',block:'nearest'})}
$('#cstrip').onclick=e=>{if(e.target.closest('[data-addmy]')){addMy();return}if(e.target.closest('[data-more]')){openPicker();return}if(e.target.closest('[data-auto]')){turnAuto(!auto);return}const b=e.target.closest('[data-g]');if(b){setActive(b.dataset.g,true);navigator.vibrate&&navigator.vibrate(6)}};
/* 화면 좌우로 밀어 다음 구도 */
(function(){let x0=null,y0=0;view.addEventListener('touchstart',e=>{if(e.target.closest('button'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  view.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx))return;
    const ids=stripIds();if(!ids.length)return;let i=ids.indexOf(active);i=i<0?0:(i+(dx<0?1:-1)+ids.length)%ids.length;setActive(ids[i],true);toast(BY[ids[i]].name)},{passive:true})})();
function setActive(id,manual){if(!BY[id])return;if(!C.sceneRec&&!pool.includes(id)){pool.unshift(id);renderStrip()}if(manual&&auto){auto=false;renderToggles();const a=$('#cstrip [data-auto]');a&&a.classList.remove('on')}if(BY[id].my&&fmode==='off')setFmode('edge',true);if(FL)FL.reset(null);active=id;$$('#cstrip .gth[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===id));renderActive();
  const el=$(`#cstrip [data-g="${id}"]`);el&&el.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}
function renderActive(){const it=BY[active];renderFmodes();const cf=$('#cFav');if(cf){const on=favs.has(active);cf.innerHTML=I('heart',on?'fill':'');cf.classList.toggle('fav',on)}$('#cName').textContent=it?it.name:'';$('#cAuto').classList.toggle('hidden',!auto);$('#bPhone').innerHTML=I('phone')+(it&&it.phone||'자유');
  const m=(ments&&ments.length?ments:(it&&it.ments&&it.ments.length?it.ments:(C.defaultMents||[])));$('#sayCam').classList.toggle('hidden',!m.length||C.showMents===false);if(m.length)$('#sayT').textContent='“'+m[mi%m.length]+'”'}
$('#sayN').onclick=()=>{mi++;renderActive()};
$('#cPick').onclick=()=>openPicker();
$('#cInfo').onclick=()=>{const it=BY[active];if(session&&session.tips){openSheet(session.title+' 촬영 팁',`<ol class="steps">${session.tips.map(t=>`<li>${t}</li>`).join('')}</ol>`+(it?`<div class="dt-title" style="font-size:18px;margin-top:20px">${it.name}</div><ol class="steps">${(it.steps||[]).map(s=>`<li>${s}</li>`).join('')}</ol>`:''),'',{dark:true})}else openDetail(active,{from:'cam'})};
function openPicker(){const cats=CATS;let pc=BY[active]?BY[active].cat:cats[0];
  const body=`<div class="ptabs" id="pT"></div><div class="pgrid" id="pG"></div>`;openSheet('구도 고르기',body,'',{dark:true});
  const rt=()=>{$('#pT').innerHTML=[['fav','즐겨찾기'],...cats.map(k=>[k,PC.cats[k]])].map(([k,n])=>`<button class="tab${pc===k?' on':''}" data-c="${k}">${n}</button>`).join('');
    const L=pc==='fav'?ITEMS.filter(i=>favs.has(i.id)):ITEMS.filter(i=>i.cat===pc);$('#pG').innerHTML=L.length?L.map(it=>`<button class="card" data-id="${it.id}"><div class="ph"><img data-id="${it.id}" alt=""></div><b>${it.name}</b></button>`).join(''):'<div class="empty">즐겨찾기한 구도가 없어요.</div>';$$('#pG img[data-id]').forEach(i=>io.observe(i))};
  rt();$('#pT').onclick=e=>{const b=e.target.closest('[data-c]');if(b){pc=b.dataset.c;rt()}};$('#pG').onclick=e=>{const b=e.target.closest('[data-id]');if(b){setActive(b.dataset.id,true);closeSheet()}}}

/* 토글 */
function renderToggles(){const T=[];if(autoPool.length&&!C.sceneRec)T.push(`<button class="tg${auto?' on':''}" data-t="auto">${I('spark')}자동 추천</button>`);
  T.push(`<button class="tg${burst>1?' on':''}" data-t="burst">${I('bolt')}${burst>1?'연사 '+burst:'연사'}</button>`,`<button class="tg${timer?' on':''}" data-t="timer">${I('timer')}${timer?timer+'초':'타이머'}</button>`,...(FL&&poseOn?[`<button class="tg${fauto?' on':''}" data-t="fauto">${I('spark')}${fauto?'자동 촬영':'자동 끔'}</button>`]:[]),`<button class="tg" data-t="side">${I('swap')}좌우</button>`,`<button class="tg" data-t="photo">${I('image')}사진 분석</button>`);if(LK)T.splice(0,0,`<button class="tg${hasLook()?' on':''}" data-t="look">${I('palette')}${look==='none'?(LOOKS.adjZero(adj)?'색감':'직접 조정'):LOOKS.byId[look].name+(LOOKS.adjZero(adj)?'':' +')}</button>`);
  $('#toggles').innerHTML=T.join('')}
$('#toggles').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;
  if(t==='auto'){auto=!auto;if(auto&&feat)rankNow();renderActive();toast(auto?'장면에 맞는 구도를 자동으로 골라요':'자동 추천을 껐어요')}
  if(t==='burst'){burst=burst===1?3:burst===3?6:1;toast(burst>1?`한 번에 ${burst}장 찍어요`:'한 장씩 찍어요')}
  if(t==='timer'){timer=timer===0?3:timer===3?10:0;toast(timer?`${timer}초 뒤에 찍어요`:'타이머를 껐어요')}
  if(t==='pose'){togglePose();return}
  if(t==='fauto'){fauto=!fauto;LS.set('fauto',fauto);toast(fauto?'일치도 80%를 넘겨 잠깐 버티면 자동으로 찍어요':'자동 촬영을 껐어요')}
  if(t==='side'&&poseOn&&poseRef()){poseFlip=!poseFlip;toast('포즈를 좌우로 뒤집었어요');renderToggles();return}
  if(t==='side'){const it=BY[active];if(it&&it.kind==='portrait'){S.pSideManual=true;S.pSide=S.pSide==='L'?'R':'L'}else{S.spiralManual=true;if(S.spiralFlip.x===S.spiralFlip.y)S.spiralFlip.x=!S.spiralFlip.x;else S.spiralFlip.y=!S.spiralFlip.y}toast('가이드를 좌우로 뒤집었어요')}
  if(t==='photo')$('#file').click();if(t==='look'){openLookbar();return}renderToggles()};

/* 분석·추천 */
function onFeat(f,force){feat=f;PC.follow(f,S,ov.width,ov.height);const {s}=PC.score(f,S);for(const k in s)ema[k]=ema[k]==null?s[k]:ema[k]*.55+s[k]*.45;if(C.sceneRec)sceneTick(f,force);if(auto&&autoPool.length)rankNow(force)}
function sceneTick(f,force){const sc=PC.scene(f,S);if(!sc)return;if(scn&&sc.k===scn.k){scnN=0;if(sc.label!==scn.label){scn.label=sc.label;const l=$('#scnL');l&&(l.textContent=sc.label)}return}
  if(scn&&!force&&++scnN<3)return;scnN=0;scn=sc;recIds=PC.recommend(sc,ema);const ap=recIds.filter(i=>BY[i].auto);if(ap.length)autoPool=ap;if(stab==='rec')renderStrip();const l=$('#scnL');l&&(l.textContent=sc.label)}
function rankNow(force){const best=autoPool.slice().sort((a,b)=>(ema[b]||0)-(ema[a]||0))[0];if(!best||best===active)return;if(force||S.mode==='still'){setActive(best);return}
  if(cand===best)candN++;else{cand=best;candN=1}if(candN>=4&&(ema[best]||0)>(ema[active]||0)+.06){setActive(best);cand=null}}
setInterval(()=>{if(S.mode==='live'&&vid.videoWidth&&!$('#cam').classList.contains('hidden')){try{onFeat(PC.analyze(vid,vid.videoWidth,vid.videoHeight,S.mirror,curAR()))}catch(e){}}},380);

/* 그리기 */
function followUI(st){const sc=$('#fscore'),sh=$('#shutter');if(!sc)return;if(!st){sc.classList.add('hidden');sh.style.removeProperty('--m');fHold=0;return}const v=Math.round(st.score);sc.classList.remove('hidden');sc.classList.toggle('ok',v>=80);sc.classList.toggle('mid',v>=55&&v<80);sc.innerHTML=`<b>${v}</b><small>% 일치</small>`;sh.style.setProperty('--m',v);
  if(fauto&&v>=80&&S.mode==='live'&&vid.videoWidth&&!busy&&!$('#sheet').classList.contains('on')&&performance.now()-lastShotT>3500){const t=performance.now();if(!fHold)fHold=t;else if(t-fHold>900){fHold=0;autoShot=true;sh.click()}}else if(v<80)fHold=0}
let autoShot=false,lastShotT=0,shotFollow=null;
function frame(){const W=ov.width,H=ov.height;oc.clearRect(0,0,W,H);
  if(S.mode!=='idle'&&active){const h=PC.hint(active,feat,S,W,H);aligned=!!h.ok;const col=aligned?'rgba(61,220,132,.95)':'rgba(255,216,77,.92)';
    let fol=null;if(poseOn&&FL){const r=poseRef();if(r&&r.p.ok){const now=performance.now(),rt=poseFlip&&r.poly?{p:r.p,pid:r.pid+'|f',poly:r.poly.map(a=>a.map((v,i)=>i%2?v:1-v))}:r;fol=FL.tick(rt,W,H,grabSmall,now);FL.draw(oc,W,H,r,{mode:fmode,op:fop,eo:feo,scope:fscope,lw:flw,split:fsplit,now,flip:poseFlip,score:fol.score,cells:fol.cells,cellsOn:fmode!=='split',dpr})}}
    followUI(fol);if(fol){h.t=fol.tip||'예시와 똑같이 맞춰 보세요';h.ok=fol.score>=80;aligned=h.ok;h.src=null}
    else PC.drawOverlay(active,oc,W,H,S,{color:col,target:active==='negative'?h.tgt:undefined});
    if(h.src&&h.tgt){const[sx,sy]=h.src;oc.save();oc.strokeStyle='rgba(140,220,255,.95)';oc.lineWidth=2*dpr;oc.beginPath();oc.arc(sx*W,sy*H,10*dpr,0,7);oc.stroke();
      if(!aligned){oc.setLineDash([5*dpr,5*dpr]);oc.beginPath();oc.moveTo(sx*W,sy*H);oc.lineTo(h.tgt[0]*W,h.tgt[1]*H);oc.stroke();oc.setLineDash([]);const p=(Math.sin(performance.now()/180)+1)/2;oc.strokeStyle=col;oc.beginPath();oc.arc(h.tgt[0]*W,h.tgt[1]*H,(12+p*8)*dpr,0,7);oc.stroke()}oc.restore()}
    const t=h.t||'';if(hintEl.dataset.t!==t){hintEl.dataset.t=t;hintEl.innerHTML=t?(aligned?I('check'):'')+'<span>'+t+'</span>':''}hintEl.classList.toggle('ok',aligned);$('#shutter').classList.toggle('ok',aligned);
    if(aligned&&!wasAligned&&navigator.vibrate)try{navigator.vibrate(18)}catch(e){}wasAligned=aligned}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* 수평계 */
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;S.flat=(S.flat||0)*.8+(Math.abs(a.z||0)>8.3?.2:0);let ang=Math.atan2(a.x,a.y)*180/Math.PI;ang=((ang%90)+90)%90;if(ang>45)ang-=90;level=level==null?ang:level*.7+ang*.3;
  const el=$('#bLevel'),ok=Math.abs(level)<1.2;el.classList.remove('hidden');el.classList.toggle('ok',ok);el.innerHTML=I('level')+(ok?'수평':Math.abs(level).toFixed(1)+'°')}
let motionOn=false;async function enableMotion(){if(motionOn)return;try{if(typeof DeviceMotionEvent!=='undefined'&&DeviceMotionEvent.requestPermission){if(await DeviceMotionEvent.requestPermission()!=='granted')return}addEventListener('devicemotion',onMotion);motionOn=true}catch(e){}}

/* 촬영 */
function grab(){const cr=PC.getCrop(vid.videoWidth,vid.videoHeight,curAR()),c=document.createElement('canvas');c.width=Math.round(cr.w);c.height=Math.round(cr.h);const x=c.getContext('2d');if(S.mirror){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(vid,cr.x,cr.y,cr.w,cr.h,0,0,c.width,c.height);const tb=k=>new Promise(r=>k.toBlob(r,'image/jpeg',.92));if(hasLook()){let o=null;try{o=LOOKS.apply(c,curLook(),curStr())}catch(e){}if(o){return Promise.all([tb(c)]).then(async([orig])=>{origs.push({b:orig,look,str:lookStr,adj:Object.assign({},adj)});return tb(o)})}}return tb(c).then(b=>{origs.push({b,look:'none',str:1,adj:Object.assign({},LOOKS?LOOKS.ADJ0:{})});return b})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=false;
$('#shutter').onclick=async()=>{if(S.mode==='still'){$('#file').click();return}if(S.mode!=='live'||!vid.videoWidth){startCam();return}if(busy)return;busy=true;
  try{if(timer){const ce=$('#count');ce.classList.remove('hidden');for(let n=timer;n>0;n--){ce.textContent=n;await sleep(1000)}ce.classList.add('hidden')}
    shotFollow=poseOn&&FL&&poseRef()&&FL.state.key?{ref:poseRef(),score:FL.state.score,flip:poseFlip}:null;if(autoShot){autoShot=false;toast('일치도 80% · 자동으로 찍었어요')}shots=[];origs=[];for(let i=0;i<burst;i++){$('#shotN').textContent=burst>1?i+1:'';$('#flash').animate([{opacity:.55},{opacity:0}],{duration:180});shots.push(await grab());if(i<burst-1)await sleep(240)}$('#shotN').textContent='';
    USE.c[active]=(USE.c[active]||0)+1;if(look!=='none')USE.l[look]=(USE.l[look]||0)+1;LS.set('use',USE);try{C.onShot&&C.onShot(session,active,shots.length)}catch(e){}lastShotT=performance.now();const u=URL.createObjectURL(shots[shots.length-1]);$('#cLast').innerHTML=`<img src="${u}" alt="">`;showShots()}finally{busy=false}};
$('#cLast').onclick=()=>{shots.length?showShots():$('#file').click()};
const NATIVE=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.savePhoto;
function saveFiles(files){if(NATIVE){Promise.all(files.map(f=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)}))).then(urls=>{urls.forEach(u=>NATIVE.postMessage(u));toast(files.length>1?`사진첩에 ${files.length}장 저장했어요`:'사진첩에 저장했어요');try{C.onSave&&C.onSave(files.length)}catch(e){}});return}try{C.onSave&&C.onSave(files.length)}catch(e){}try{if(navigator.canShare&&navigator.canShare({files}))return navigator.share({files}).catch(()=>{})}catch(e){}files.forEach(f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove()});toast('저장했어요')}
function showShots(){const ts=new Date().toISOString().slice(0,19).replace(/[:T]/g,'-'),files=shots.map((b,i)=>new File([b],`${C.filePrefix||'photo'}-${ts}-${i+1}.jpg`,{type:'image/jpeg'}));
  openSheet(shots.length>1?`찍은 사진 ${shots.length}장`:'찍은 사진',`<div class="shots">${shots.map((b,i)=>`<figure><img id="sh${i}" alt="찍은 사진 ${i+1}">${LK&&origs[i]?`<button class="lk" data-e="${i}">${I('palette')}편집</button>`:''}${MG?`<button class="gd" data-gd="${i}">${I('user')}가이드로</button>`:''}<button data-s="${i}">${I('download')}저장</button></figure>`).join('')}</div><p class="note">${NATIVE?'저장을 누르면 사진첩에 바로 들어가요.':'아이폰은 저장을 누른 뒤 아래 메뉴에서 ‘이미지 저장’을 고르면 사진첩에 들어가요. 안드로이드는 갤러리에 바로 저장돼요.'}${C.reviewTip?'<br>'+C.reviewTip:''}</p>`,
   `${shotFollow?`<button class="btn glass wide" id="saveCmp">${I('compare')}예시와 나란히 비교컷 저장 · ${Math.round(shotFollow.score)}%</button>`:''}<button class="btn pri wide" id="saveAll">${I('download')}${shots.length>1?'전부 사진첩에 저장':'사진첩에 저장'}</button>`,{dark:true});
  shots.forEach((b,i)=>{const fr=new FileReader();fr.onload=()=>{const im=$('#sh'+i);if(im)im.src=fr.result};fr.readAsDataURL(b)});
  $('#shB').onclick=e=>{const ed=e.target.closest('[data-e]');if(ed){openEditor(+ed.dataset.e);return}const gd=e.target.closest('[data-gd]');if(gd){gd.disabled=true;MG.add([shots[+gd.dataset.gd]]).then(r=>{toast(r.length?'내 가이드에 저장했어요. 카메라 ‘내 가이드’에서 다시 따라 찍을 수 있어요':'저장하지 못했어요');gd.textContent='저장됨'});return}const b=e.target.closest('[data-s]');if(b)saveFiles([files[+b.dataset.s]])};$('#saveAll').onclick=()=>saveFiles(files);const sc=$('#saveCmp');if(sc)sc.onclick=async()=>{sc.disabled=true;try{const b=await FL.compareCut(shotFollow.ref,shots[shots.length-1],shotFollow.score,shotFollow.flip);saveFiles([new File([b],`${C.filePrefix||'photo'}-${ts}-compare.jpg`,{type:'image/jpeg'})])}catch(e){toast('비교컷을 만들지 못했어요')}sc.disabled=false}}

/* ---------- 색감 ---------- */
function adjPanel(el,A,onCh){el.innerHTML=LOOKS.ADJ_UI.map(([k,n,mn,mx])=>`<label class="adr"><span>${n}</span><input type="range" min="${mn*100}" max="${mx*100}" value="${Math.round((A[k]||0)*100)}" data-k="${k}"><i>${Math.round((A[k]||0)*100)}</i></label>`).join('')+`<button class="cc adreset" data-reset="1">${I('flip')}초기화</button>`;
  el.oninput=e=>{const r=e.target.closest('input[data-k]');if(!r)return;A[r.dataset.k]=r.value/100;r.nextElementSibling.textContent=r.value;onCh()};
  el.onclick=e=>{if(e.target.closest('[data-reset]')){Object.keys(LOOKS.ADJ0).forEach(k=>A[k]=0);adjPanel(el,A,onCh);onCh()}};
  el.ondblclick=e=>{const r=e.target.closest('label.adr');if(r){const i=r.querySelector('input');A[i.dataset.k]=0;i.value=0;i.nextElementSibling.textContent=0;onCh()}}}
function lookChips(el,g){el.innerHTML=[['rec','추천'],['adj','⚙ 직접 조정'],['fav','♡ 즐겨찾기'],...Object.entries(LOOKS.groups)].map(([k,n])=>`<button class="cc${g===k?' on':''}" data-lg="${k}">${k==='rec'?I('spark'):''}${n}</button>`).join('')}
let lkRec=[];
function lookCtx(f,sc){const it=BY[active];return{scene:sc?sc.k:'general',dark:sc?sc.dark:false,warm:sc?sc.warm:false,cat:it&&it.kind==='style'?it.cat:null,catName:it&&it.kind==='style'?PC.cats[it.cat]:''}}
function lookThumbs(el,g,sel,TH,REC){const R=REC||lkRec;const L=g==='rec'?[LOOKS.byId.none,...R.map(r=>Object.assign({},LOOKS.byId[r.id],{why:r.why}))]:g==='fav'?[LOOKS.byId.none,...[...lfavs].filter(i=>LOOKS.byId[i]).map(i=>LOOKS.byId[i]),...topUse(USE.l,6).filter(i=>!lfavs.has(i)&&LOOKS.byId[i]).map(i=>Object.assign({},LOOKS.byId[i],{why:'자주 씀'}))]:LOOKS.list.filter(l=>l.g===g||(g!=='basic'&&l.id==='none'));el.innerHTML=(g==='fav'&&L.length<2?`<div class="gempty">색감을 고르고 ♡를 누르면 여기 모여요</div>`:'')+L.map(l=>`<button class="gth${l.id===sel?' on':''}" data-lk="${l.id}"><span class="t">${lfavs.has(l.id)?'<i class="lf">♥</i>':''}${TH&&TH[l.id]?`<img src="${TH[l.id]}" alt="">`:''}</span><span>${l.name}</span>${l.why?`<em>${l.why}</em>`:''}</button>`).join('');const on=el.querySelector('.on');on&&on.scrollIntoView({inline:'center',block:'nearest'})}
function snapSmall(){const src=S.mode==='still'?still:vid;const ok=S.mode==='still'?still.naturalWidth:vid.videoWidth;if(!ok)return null;const sw=src.videoWidth||src.naturalWidth,sh=src.videoHeight||src.naturalHeight,cr=PC.getCrop(sw,sh,curAR()),c=document.createElement('canvas');c.width=96;c.height=Math.round(96/curAR());const x=c.getContext('2d');if(S.mirror&&S.mode!=='still'){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(src,cr.x,cr.y,cr.w,cr.h,0,0,c.width,c.height);return c}
let lkG='film',lkTH=null;
function openLookbar(){const bar=$('#lookbar');if(!bar.classList.contains('hidden')){closeLookbar();return}lkRec=LOOKS.recommend(lookCtx(feat,scn||(feat?PC.scene(feat,S):null)));lkG='rec';const sm=snapSmall();lkTH=null;try{lkTH=sm?LOOKS.thumbs(sm,sm.width,sm.height):null}catch(e){}
  bar.classList.remove('hidden');$('#cchips')&&$('#cchips').classList.add('hidden');$('#cstrip').classList.add('hidden');paintLookbar()}
function closeLookbar(){$('#lookbar').classList.add('hidden');$('#cchips')&&$('#cchips').classList.remove('hidden');$('#cstrip').classList.remove('hidden');renderToggles()}
function paintLookbar(){lookChips($('#lkG'),lkG);const isA=lkG==='adj';$('#lkS').classList.toggle('hidden',isA);$('#lkA').classList.toggle('hidden',!isA);if(isA)adjPanel($('#lkA'),adj,()=>{LS.set('adj',adj);renderToggles()});else lookThumbs($('#lkS'),lkG,look,lkTH);const l=LOOKS.byId[look];$('#lkN').textContent=l?l.name+(l.d?' · '+l.d:''):'';const lf=$('#lkF');lf.innerHTML=I('heart',lfavs.has(look)?'fill':'');lf.classList.toggle('on',lfavs.has(look));lf.disabled=look==='none';$('#lkR').value=Math.round(lookStr*100);$('#lkR').disabled=look==='none';$('#lkP').textContent=look==='none'?'':Math.round(lookStr*100)+'%'}
if(LK){$('#lkG').onclick=e=>{const b=e.target.closest('[data-lg]');if(!b)return;lkG=b.dataset.lg;paintLookbar()};
  $('#lkS').onclick=e=>{const b=e.target.closest('[data-lk]');if(!b)return;look=b.dataset.lk;LS.set('look',look);paintLookbar();renderToggles();navigator.vibrate&&navigator.vibrate(6)};
  $('#lkR').oninput=e=>{lookStr=e.target.value/100;LS.set('lookStr',lookStr);$('#lkP').textContent=Math.round(lookStr*100)+'%'};$('#lkX').onclick=closeLookbar;$('#lkF').onclick=()=>{if(look==='none')return;toggleLF(look);paintLookbar()}}
function toggleLF(id){lfavs.has(id)?lfavs.delete(id):lfavs.add(id);saveLF();toast(lfavs.has(id)?'색감을 즐겨찾기에 담았어요':'색감 즐겨찾기에서 뺐어요');renderMyFav&&renderMyFav()}
$('#cFav').onclick=()=>{if(active){toggleFav(active);renderActive()}};
/* 실시간 미리보기 */
function glLoop(){requestAnimationFrame(glLoop);if(!glr)return;const on=hasLook()&&!$('#cam').classList.contains('hidden')&&(S.mode==='live'&&vid.videoWidth||S.mode==='still'&&still.naturalWidth);glv.style.display=on?'block':'none';if(!on)return;
  try{const src=S.mode==='still'?still:vid,sw=src.videoWidth||src.naturalWidth,sh=src.videoHeight||src.naturalHeight;glr.render(src,curLook(),{sw,sh,crop:PC.getCrop(sw,sh,curAR()),mirror:S.mirror&&S.mode!=='still',str:curStr(),seed:(performance.now()/90|0)%97})}catch(e){}}
if(glr)requestAnimationFrame(glLoop);
/* 찍은 사진 색감 바꾸기 */
function openEditor(i,tool){const o=origs[i];if(!o)return;if(!window.PhotoEditor){toast('편집기를 불러오지 못했어요');return}
  PhotoEditor.init({I,toast,LOOKS,PC,lookChips,lookThumbs,adjPanel,lookCtx});hideSheetSilently();
  PhotoEditor.open({blob:o.b,look:o.look,str:o.str,adj:o.adj,tool,onCancel:()=>showShots(),onSave:(blob,base,st)=>{shots[i]=blob;origs[i]={b:base,look:st.look,str:st.str,adj:st.adj};toast('편집을 저장했어요');showShots()}})}
function Renderer2(cv){return new LOOKS.Renderer(cv)}
/* ---------- 내 가이드 ---------- */
const MG=window.MyGuide||null;
function pickFiles(){return new Promise(res=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.multiple=true;inp.style.display='none';document.body.appendChild(inp);inp.onchange=()=>{const f=[...inp.files];inp.remove();res(f)};inp.click()})}
async function addMy(after){if(!MG)return;const f=await pickFiles();if(!f.length)return;toast(f.length>1?`사진 ${f.length}장에서 포즈 윤곽선을 뽑는 중…`:'포즈 윤곽선을 뽑는 중…');
  const r=await MG.add(f);if(!r.length){toast('사진을 넣지 못했어요. 다시 해 주세요');return}const noLine=r.filter(x=>!x.poly).length;
  toast(noLine===r.length?'저장했어요. 사람을 찾지 못해 예시 사진만 겹쳐 보여요':noLine?`${r.length}장 저장했어요. ${noLine}장은 사람을 못 찾아 사진만 겹쳐요`:`${r.length}장 저장했어요. 윤곽선에 맞춰 찍어 보세요`);
  if(after)after(r);else if(!$('#cam').classList.contains('hidden')){stab='my';renderChips();renderStrip();setActive(r[r.length-1].id,true)}}
function openMy(id){const ids=MG.ids().filter(i=>BY[i]);if(!ids.length)return;openCam({ids,first:id||ids[0],title:'내 가이드',tab:'my'})}
let myDel=null;
function renderMyRow(){const el=$('#myg');if(!el||!MG)return;const L=MG.list();
  el.innerHTML=`<div class="sech"><h2 class="sec">내 가이드</h2><span class="secsub">그녀가 “이렇게 찍어줘” 하고 보낸 사진, 내 인생샷을 넣어 두면 구도·포즈를 그대로 따라 찍어요</span></div>
   <div class="myg"><button class="mya" data-myadd="1">${I('plus')}<span>사진 추가</span></button>${L.map(r=>`<div class="myi"><button class="myt" data-myo="${r.id}"><img src="${r.url}" alt="${r.name}">${r.poly?'':'<em>사진만</em>'}</button><button class="myx${myDel===r.id?' on':''}" data-myx="${r.id}" aria-label="삭제">${myDel===r.id?'삭제':I('close')}</button></div>`).join('')}</div>`}
document.addEventListener('click',e=>{const t=e.target.closest('#myg [data-myadd],#myg [data-myo],#myg [data-myx]');if(!t)return;
  if(t.dataset.myadd!=null){addMy(r=>openMy(r[r.length-1].id));return}
  if(t.dataset.myo){myDel=null;openMy(t.dataset.myo);return}
  if(t.dataset.myx){const id=t.dataset.myx;if(myDel===id){myDel=null;MG.remove(id).then(()=>toast('가이드를 지웠어요'))}else{myDel=id;renderMyRow()}}});
if(MG)MG.on(()=>{renderMyRow();if(!$('#cam').classList.contains('hidden')&&stab==='my')renderStrip()});
if(MG){renderMyRow();MG.ready.then(()=>renderMyRow())}
window.APP={openMy,addMy,renderMyRow,setMents:m=>{if(!m||!m.length)return;ments=m;mi=0;const t=$('#sayT');t&&(t.textContent=m[0])},pickComp:id=>{if(!BY[id])return;if(!pool.includes(id))pool.unshift(id);setActive(id,true);const b=$(`#cstrip [data-g="${id}"]`);b&&b.scrollIntoView({inline:'center',block:'nearest'})},openSheet,closeSheet,openCam,openDetail,I,toast,BY,showV,thumbURL,io,LS,favs,toggleFav,openEditor:(f,tool)=>{shots=[f];origs=[{b:f,look:'none',str:1}];openEditor(0,tool)},pickPhoto:tool=>{const inp=$('#file2');inp.onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;shots=[f];origs=[{b:f,look:'none',str:1}];openEditor(0,tool)};inp.click()}};
try{C.homeInit&&C.homeInit(window.APP)}catch(e){console.error(e)}
})();
