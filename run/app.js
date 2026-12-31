"use strict";
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const km=(m,n=1)=>(Math.floor(m/10**(3-n))/10**n).toFixed(n),hms=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':'+pad(m):m)+':'+pad(s%60)};
const pace=p=>p&&isFinite(p)&&p<1800?Math.floor(Math.round(p)/60)+"'"+pad(Math.round(p)%60)+'"':'-';
const paceSay=p=>`${Math.floor(Math.round(p)/60)}분 ${Math.round(p)%60}초`;
const WD='일월화수목금토',dtxt=k=>{const d=kdate(k);return`${d.getMonth()+1}/${d.getDate()}(${WD[d.getDay()]})`},clock=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const solo=()=>S.team==='solo',gym=()=>S.team==='gym',who=()=>Store.demo?null:LS.get('gym',null);
/* 선수단으로 지정된 사람이 있으면 선수단/전체를 나눠 봄 */
let scope='';const pros=()=>people().filter(p=>p.pro),byPro=()=>pros().length&&(scope?scope==='pro':!!S.members[S.me]?.pro),crew=()=>byPro()?pros():people();
const scopeSeg=()=>pros().length?`<div class="seg"><button data-go="scope:pro" aria-pressed="${!!byPro()}">선수단</button><button data-go="scope:all" aria-pressed="${!byPro()}">전체 회원</button></div>`:'';
let tab='today',calM=0,rankBy='days',span='week',tt;
function toast(t,undo){clearTimeout(tt);const b=$('#toast');b.innerHTML=`<div><span>${esc(t)}</span>${undo?'<button class="link">되돌리기</button>':''}</div>`;if(undo)$('button',b).onclick=()=>{undo();toast('되돌렸어요')};tt=setTimeout(()=>b.innerHTML='',undo?6000:2200)}

/* ---------- 계산 ---------- */
const goalOf=r=>(S.members[r]?.goal||S.meta?.goal||5)*1000,minM=()=>(S.meta?.min||3)*1000;
const runsOf=(r,d)=>Object.entries(S.runs[d]?.[r]||{}).map(([id,x])=>({id,d,...x})).sort((a,b)=>a.at-b.at);
const sum=(r,d,ok)=>runsOf(r,d).filter(x=>!x.no&&!(ok&&needChk(x))).reduce((a,x)=>({m:a.m+x.m,s:a.s+x.s,at:x.at}),{m:0,s:0,at:0});
const did=(r,d)=>sum(r,d).m>=minM(),rest=(r,d)=>S.days[d]?.[r]?.s==='rest';
const people=()=>Object.entries(S.members).filter(([,m])=>!m.off).map(([id,m])=>({id,...m}));
const isLive=r=>{const l=S.live[r];return l&&Date.now()-l.at<18e4?l:null};
const late=(r,d)=>{const f=runsOf(r,d).filter(x=>!x.no)[0];return !!f&&!f.nt&&clock(f.at+f.s*1000)>(S.meta?.until||'09:00')};
function stat(r,d=dkey()){const l=d===dkey()&&isLive(r),t=sum(r,d);
  if(l)return{k:'go',t:'달리는 중',m:t.m+l.m};
  if(t.m>=minM())return{k:'ok',t:late(r,d)?'뛰었음 · 늦음':'뛰었음',m:t.m,s:t.s};
  if(rest(r,d))return{k:'rest',t:'휴식',m:t.m,s:t.s};
  if(t.m)return{k:'part',t:'조금 뜀',m:t.m,s:t.s};return{k:'no',t:'아직',m:0}}
/* 연속 기록: 휴식일은 끊지도 더하지도 않음 */
function streak(r){let n=0,d=dkey();if(!did(r,d))d=addDay(d,-1);for(let i=0;i<120;i++,d=addDay(d,-1)){if(did(r,d))n++;else if(!rest(r,d))break}return n}
function rangeDays(sp){const t=dkey(),o=[];let d=sp==='week'?addDay(t,-((kdate(t).getDay()+6)%7)):t.slice(0,8)+'01';for(;d<=t;d=addDay(d,1))o.push(d);return o}
function total(r,ds,ok){const o={m:0,s:0,n:0,rest:0,due:0};const born=dkey(new Date(S.members[r]?.at||0));for(const d of ds){const t=sum(r,d,ok);o.m+=t.m;o.s+=t.s;const y=t.m>=minM();if(y)o.n++;else if(rest(r,d))o.rest++;if(d>=born&&(y||(!rest(r,d)&&d!==dkey())))o.due++}o.rate=o.due?Math.round(o.n/o.due*100):0;return o}

/* ---------- 화면 틀 ---------- */
const IC={today:'<path d="M9 21 7 3M15 21l2-18M12 5v2M12 11v2M12 17v2"/>',mine:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',rank:'<path d="M4 21v-8h5v8M9 21V4h6v17M15 21v-11h5v11M2 21h20"/>',boss:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4.5a4 4 0 0 1 0 7M18 14.500c2.500 1 4 3.500 4 6.500"/>'};
function draw(){if(!S.meta||(!S.me&&!S.admin))return;
  if(!S.me&&tab==='mine')tab='today';if(tab==='boss'&&!S.admin)tab='today';
  const T=[['today','오늘'],...(S.me?[['mine','내 기록']]:[]),...(solo()?[]:[['rank','순위']]),...(S.admin?[['boss','관리']]:[])];
  const y=scrollY;$('#app').className=tab==='boss'?'wide':'';
  $('#app').innerHTML=V[tab]()+`<nav class="tabs" aria-label="메뉴">${T.map(([k,n])=>`<button data-go="tab:${k}" ${k===tab?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>${n}</button>`).join('')}</nav>`;scrollTo(0,y)}
const V={
today(){const d=dkey(),P=crew().map(p=>({...p,st:stat(p.id,d)})),ord={go:0,ok:1,part:2,no:3,rest:4};P.sort((a,b)=>ord[a.st.k]-ord[b.st.k]||b.st.m-a.st.m);
  const n=P.filter(p=>p.st.k==='ok').length,due=P.filter(p=>p.st.k!=='rest').length,my=S.me&&stat(S.me,d),q=Store.pending(),L=LS.get('live',null);
  return`<main class="page">${Store.demo?'<div class="demo">체험판이에요. 이름과 기록은 예시이고, 달리기는 모의로 움직여요.</div>':''}
  <header class="row sp"><div><p class="sub">${dtxt(d)} · ${esc(S.meta.name)}${P.length>due?` · 휴식 ${P.length-due}명`:''}</p><h1>${solo()?(my.k==='ok'?'오늘 뛰었어요':'오늘도 달려 볼까요?'):P.length?`${due}명 중 ${n}명 뛰었어요`:'아직 선수가 없어요'}</h1></div><button class="btn sq" data-go="help" aria-label="사용법 보기">?</button></header>
  ${S.err?`<p class="note">${esc(S.err)}</p>`:q&&!S.wait?`<p class="note">인터넷에 연결되면 기록 ${q}건을 자동으로 올려요.</p>`:''}
  ${S.wait?`<p class="note">서로 보기를 준비하고 있어요. 지금 기록은 이 폰에 저장되고, 준비되면 자동으로 올라가요.${S.admin?'<br><b>관장님: 서버 규칙을 등록하면 켜져요.</b>':''}</p>`:''}${scopeSeg()}
  ${P.length?`<section class="road" aria-label="오늘 선수별 현황">${P.map(p=>{const s=p.st,w=Math.min(100,s.m/goalOf(p.id)*100),c=Object.keys(S.cheers[d]?.[p.id]||{}).length;
    return`<button class="lane" data-go="who:${p.id}"><span class="top"><span class="name">${esc(p.n)}</span><span class="badge ${s.k}">${s.t}</span><span class="num km">${s.m?km(s.m):'0'}<small> / ${goalOf(p.id)/1000}km</small></span></span><span class="strip" style="display:block"><i style="width:${w}%"></i><b></b></span>${s.s||c?`<span class="st">${s.s?`페이스 ${pace(s.s/s.m*1000)} · 시간 ${hms(s.s)}`:''}${c?`${s.s?' · ':''}응원 ${c}`:''}</span>`:''}</button>`}).join('')}</section>`
   :gym()?'<div class="card"><p>아직 같이 뛰는 회원이 없어요. 아래 버튼으로 먼저 시작해 보세요.</p></div>':`<div class="card"><p>초대 링크를 보내면 선수들이 들어와요.</p><button class="btn" data-go="invite">초대 링크 보내기</button></div>`}
  ${S.me?`<button class="btn w" data-go="photo">러닝앱 사진으로 인증하기</button><div class="row"><button class="btn" data-go="${rest(S.me,d)?'unrest':'rest'}">${rest(S.me,d)?'휴식 취소하기':'오늘은 쉬어요'}</button><button class="btn" data-go="manual">직접 입력하기</button></div>`:''}
  ${solo()||gym()?`<button class="btn w" data-go="mygoal">내 설정 · 하루 목표 ${goalOf(S.me)/1000}km</button>`:''}${solo()?`<section class="card"><h2>회원들과 같이 보기</h2><p>지금 기록은 이 폰에만 저장돼요. ${who()?'같이 보기를 켜면 누가 얼마나 뛰었는지 서로 볼 수 있어요.':'NNN WORLD에 회원번호로 들어와 노란 로드워크 버튼을 누르면 서로의 기록을 볼 수 있어요.'}</p>${who()?'<button class="btn" data-go="gymjoin">같이 보기 켜기</button>':'<a class="btn" style="display:grid;place-content:center;color:inherit;text-decoration:none" href="../member.html" target="_top">NNN WORLD 열기</a>'}</section>`:''}</main>
  <div class="dock"><div>${S.me?`<button class="btn main" data-go="start">${L?'달리던 기록 이어 하기':my.k==='ok'?'한 번 더 달리기':'달리기 시작'}</button>`:'<button class="btn main" data-go="joinme">나도 선수로 들어가기</button>'}</div></div>`},
mine(){const r=S.me,t=dkey(),b=kdate(t),f=new Date(b.getFullYear(),b.getMonth()+calM,1),y=f.getFullYear(),mo=f.getMonth(),last=new Date(y,mo+1,0).getDate(),ds=[];for(let i=1;i<=last;i++)ds.push(dkey(new Date(y,mo,i)));
  const o=total(r,ds.filter(d=>d<=t)),wk=[];for(let i=7;i>=0;i--){const mon=addDay(t,-((b.getDay()+6)%7)-i*7),w=total(r,[0,1,2,3,4,5,6].map(j=>addDay(mon,j)));wk.push({mon,...w})}const mx=Math.max(1,...wk.map(w=>w.m));
  const list=ds.filter(d=>d<=t).reverse().flatMap(d=>runsOf(r,d).reverse());
  return`<main class="page short"><header><h1>${streak(r)?`${streak(r)}일째 이어서 뛰는 중`:'오늘부터 다시 시작해요'}</h1><p class="sub">휴식으로 표시한 날은 연속 기록이 끊기지 않아요.</p></header>
  <section class="card"><div class="row sp"><button class="btn sq" data-go="cal:-1" aria-label="이전 달" ${calM<=-3?'disabled':''}>&lt;</button><h2>${y}년 ${mo+1}월</h2><button class="btn sq" data-go="cal:1" aria-label="다음 달" ${calM>=0?'disabled':''}>&gt;</button></div>
  <div class="stats"><div><span class="num">${km(o.m)}</span>거리(km)</div><div><span class="num">${o.n}</span>뛴 날</div><div><span class="num">${pace(o.m?o.s/o.m*1000:0)}</span>평균 페이스</div></div>
  <div class="cal">${[...'월화수목금토일'].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat((f.getDay()+6)%7)}${ds.map((d,i)=>{const s=sum(r,d);return`<button class="${s.m>=minM()?'y':rest(r,d)?'r':''} ${d===t?'t':''}" data-go="day:${d}" ${d>t?'disabled':''} aria-label="${dtxt(d)} ${s.m?km(s.m)+'킬로미터':rest(r,d)?'휴식':'기록 없음'}">${i+1}<small>${s.m?km(s.m):rest(r,d)?'휴식':'&nbsp;'}</small></button>`}).join('')}</div></section>
  <section class="card"><h2>주간 거리(km)</h2><div class="bars">${wk.map((w,i)=>`<div class="${i===7?'on':''}">${w.m?km(w.m,0):0}<i style="height:${w.m/mx*78}px"></i>${i===7?'이번주':w.mon.slice(5).replace('-','/').replace(/^0/,'')}</div>`).join('')}</div></section>
  <section class="card" style="gap:0"><h2>${mo+1}월 기록</h2>${list.length?`<button class="btn w" style="margin:12px 0" data-go="table:me">기록표로 보기</button>`+list.map(runRow).join(''):'<p class="sub" style="padding-top:12px">이 달에는 아직 기록이 없어요.</p>'}</section></main>`},
rank(){const ds=rangeDays(span),L=crew().map(p=>({...total(p.id,ds,1),id:p.id,nm:p.n}));L.sort((a,b)=>rankBy==='days'?(gym()?0:b.rate-a.rate)||b.n-a.n||b.m-a.m:b.m-a.m);let no=0,pv=null;
  return`<main class="page short"><header><h1>${span==='week'?'이번 주':'이번 달'} ${rankBy==='days'?(gym()?'뛴 날':'출석률'):'거리'} 순위</h1><p class="sub">${rankBy==='days'?`하루 ${minM()/1000}km 이상 뛰면 하루로 쳐요.${gym()?' 뛴 날이 같으면 거리가 긴 쪽이 앞이에요.':' 휴식일은 빼고 계산해요.'}`:'거리를 무리하게 늘리기보다 꾸준히 뛰어요.'}</p>${gym()?`${who().pz?`<p class="note" style="margin-top:12px"><b>매주 크레딧</b> ${esc(who().pz)}</p>`:''}<p class="sub" style="margin-top:8px">관장님 확인 전인 기록은 순위에서 빠져요.</p>`:''}</header>
  ${scopeSeg()}<div class="seg"><button data-go="by:days" aria-pressed="${rankBy==='days'}">${gym()?'뛴 날':'출석률'}</button><button data-go="by:m" aria-pressed="${rankBy==='m'}">거리</button></div>
  <div class="seg"><button data-go="span:week" aria-pressed="${span==='week'}">이번 주</button><button data-go="span:month" aria-pressed="${span==='month'}">이번 달</button></div>
  <section class="card" style="gap:0">${L.length?L.map((p,i)=>{const k=rankBy==='days'?(gym()?p.n+'/'+km(p.m):p.rate+'/'+p.n):km(p.m);if(k!==pv){no=i+1;pv=k}return`<button class="li" data-go="who:${p.id}"><span class="num no">${no}</span><span class="g"><b>${esc(p.nm)}</b>${p.id===S.me?' <span class="badge">나</span>':''}<br><span class="sub">${gym()&&rankBy==='days'?km(p.m)+'km':`뛴 날 ${p.n}일`}${p.rest?` · 휴식 ${p.rest}일`:''}</span></span><span class="num">${rankBy==='days'?(gym()?p.n+'일':p.rate+'%'):km(p.m)+'km'}</span></button>`}).join(''):'<p>아직 선수가 없어요.</p>'}</section></main>`},
boss(){const d=dkey(),P=people(),no=(pros().length?pros():P).filter(p=>['no','part'].includes(stat(p.id,d).k)),odd=[];for(const x of Object.keys(S.runs).sort().reverse().slice(0,14))for(const p of P)for(const r of runsOf(p.id,x))if(needChk(r))odd.push({p,r});const m=S.meta;
  return`<main class="page short"><header><h1>${gym()?'회원 기록 관리':'선수단 관리'}</h1></header>
  <section class="card"><h2>오늘 아직 안 뛴 ${gym()&&!pros().length?'회원':'선수'} ${no.length}명</h2>${no.length?`<p style="font-size:18px;font-weight:600">${no.map(p=>esc(p.n)).join(', ')}</p><button class="btn" data-go="nudge">알림 문구 보내기</button>`:'<p>모두 확인됐어요.</p>'}</section>
  <section class="card" style="gap:0"><h2>확인할 기록 ${odd.length}건</h2><p class="sub">직접 입력했거나, 사진과 숫자가 다르거나, 너무 빠른 기록이에요.</p>${odd.slice(0,10).map(({p,r})=>`<div class="li"><span class="g"><b>${esc(p.n)}</b> ${dtxt(r.d)}<br><span class="sub">${km(r.m,2)}km · ${hms(r.s)} · ${whyChk(r)}</span></span>${r.src==='photo'?`<button class="btn" data-go="seen:${r.d}:${p.id}:${r.id}">사진</button>`:''}<button class="btn" data-go="chk:${r.d}:${p.id}:${r.id}">인정</button><button class="btn" data-go="no:${r.d}:${p.id}:${r.id}">제외</button></div>`).join('')}</section>
  <section class="card"><h2>기록표</h2><p>모든 선수 기록을 날짜·거리·시간·페이스 같은 형식으로 정리해요.</p><button class="btn" data-go="table:all">팀 기록표 보기</button></section>
  <section class="card"><h2>팀 기준</h2><form data-form="meta"><label>팀 이름<input name="name" maxlength="20" required value="${esc(m.name)}"></label><div class="row"><label style="flex:1">기본 목표(km)<input name="goal" inputmode="decimal" required value="${m.goal}"></label><label style="flex:1">출석 인정(km)<input name="min" inputmode="decimal" required value="${m.min}"></label></div><label>이 시각까지 끝내기<input name="until" type="time" required value="${m.until}"></label><button class="btn">기준 저장하기</button></form></section>
  <section class="card" style="gap:0"><h2>${gym()?'같이 뛰는 회원':'선수'} ${P.length}명</h2>${gym()?'<p class="sub">이름을 눌러 프로선수·지망생을 선수단으로 지정하면 따로 모아 볼 수 있어요.</p>':''}${Object.entries(S.members).sort((a,b)=>!!a[1].off-!!b[1].off).map(([id,p])=>`<button class="li" data-go="edit:${id}"><span class="g"><b>${esc(p.n)}</b>${p.pro?' <span class="badge">선수단</span>':''}${p.off?' <span class="badge">쉬는 선수</span>':''}<br><span class="sub">하루 목표 ${goalOf(id)/1000}km</span></span><span class="sub">수정</span></button>`).join('')}${gym()?'':'<button class="btn w" style="margin-top:12px" data-go="invite">초대 링크 보내기</button>'}</section></main>`}};
/* 사진 기록 중 숫자를 고쳤거나, 셋이 안 맞거나, 같은 사진이면 관장 확인 대상 */
const needChk=r=>!r.no&&!r.chk&&!!(r.odd||r.src==='hand'||r.src==='photo'&&(r.fix||r.dup));
const whyChk=r=>r.odd?'너무 빠름':r.src==='hand'?'직접 입력':r.dup?'다른 기록과 같은 사진':r.om&&(r.om!==r.m||r.os!==r.s)?'사진에서 읽은 숫자를 고침':'사진 숫자 확인 필요';
const photoSt=r=>!needChk(r)?'사진 인증':solo()?'사진 · 숫자 고침':'사진 · 확인 전';
const tag=r=>(r.no?'<span class="badge">제외됨</span> ':'')+(r.src==='hand'?'<span class="badge">직접 입력</span> ':r.src==='photo'?`<span class="badge">${photoSt(r)}</span> `:'')+(r.gap?'<span class="badge">신호 끊김</span> ':'');
const runRow=r=>`<button class="li" data-go="run:${r.d}:${r.id}"><span class="g"><b>${dtxt(r.d)}</b> ${r.nt?'':clock(r.at)+' '}${tag(r)}<br><span class="sub">페이스 ${pace(r.s/r.m*1000)} · 시간 ${hms(r.s)}</span></span><span class="num">${km(r.m,2)}km</span></button>`;

/* ---------- 아래에서 올라오는 창 ---------- */
function sheet(h){const o=document.activeElement;$('#sheet').innerHTML=`<div class="back"><div class="panel" role="dialog" aria-modal="true" tabindex="-1">${h}</div></div>`;const p=$('.panel');p.focus({preventScroll:true});$('.back').onclick=e=>{if(e.target.className==='back')shut()};sheet.o=o}
function shut(){$('#sheet').innerHTML='';sheet.o?.focus?.({preventScroll:true})}
const closeB='<button class="btn w" data-go="shut">닫기</button>';
const splitBars=(sp,all)=>{if(!sp?.length)return'';const a=sp.map((x,i)=>x-(i?sp[i-1]:0)),mx=Math.max(...a),mn=Math.min(...a);return`<section class="card"><h2>1km마다 걸린 시간</h2>${a.map((x,i)=>`<div class="row"><span class="sub" style="width:36px">${i+1}km</span><span style="flex:1"><i style="display:block;height:12px;border-radius:3px;background:${x===mn?'var(--lane)':'var(--ink)'};width:${35+65*x/mx}%"></i></span><span class="num" style="font-size:20px;width:52px;text-align:right">${pace(x)}</span></div>`).join('')}</section>`};
function routeSvg(p){if(!p||p.length<3)return'';const c=Math.cos(p[0][0]*Math.PI/180),X=p.map(q=>q[1]*c),Y=p.map(q=>-q[0]),x0=Math.min(...X),y0=Math.min(...Y),w=Math.max(...X)-x0||1e-6,h=Math.max(...Y)-y0||1e-6,k=Math.min(300/w,140/h),ox=(340-w*k)/2,oy=(170-h*k)/2;const P=p.map((q,i)=>(i&&!q[2]?'L':'M')+((X[i]-x0)*k+ox).toFixed(1)+' '+((Y[i]-y0)*k+oy).toFixed(1));
  return`<svg class="route" viewBox="0 0 340 170" role="img" aria-label="달린 길 모양"><path d="${P.join('')}" fill="none" stroke="#F7C600" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg><p class="sub">달린 길은 이 폰에만 저장되고 다른 사람에게 보이지 않아요.</p>`}
const stats3=(m,s)=>`<div class="stats"><div><span class="num">${km(m,2)}</span>거리(km)</div><div><span class="num">${hms(s)}</span>시간</div><div><span class="num">${pace(s/m*1000)}</span>평균 페이스</div></div>`;
const HELP=[['<path d="M20 60 30 12M52 60 42 12M36 16v8M36 32v8M36 48v8" stroke="#fff"/><path d="M28 44h16" stroke="#F7C600"/>','<b>달리기 시작</b>을 누르고 뛰어요. 1km마다 소리로 알려 줘요.'],['<rect x="22" y="10" width="28" height="52" rx="5" stroke="#fff"/><path d="M30 36v-4a6 6 0 0 1 12 0v4M28 36h16v11H28z" stroke="#F7C600"/>','뛰는 동안 <b>화면을 켜 두고</b> 주머니 잠금을 눌러요. 화면을 끄면 거리가 끊겨요.'],['<path d="M14 24h44M14 38h44M14 52h44" stroke="#ffffff70" stroke-dasharray="6 5"/><path d="M14 24h40M14 38h26M14 52h14" stroke="#F7C600" stroke-width="6"/>','끝나면 달력에 기록이 쌓여요. 팀에 들어가면 <b>서로의 기록</b>도 볼 수 있어요.']];
const helpHtml=()=>HELP.map(([s,t])=>`<div class="how"><svg viewBox="0 0 72 72" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg><p>${t}</p></div>`).join('');
const numv=x=>parseFloat(String(x).replace(',','.'));
async function share(text,url){const t=url?text+'\n'+url:text;try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast('복사했어요. 단톡방에 붙여 넣어 주세요.')}catch(e){sheet(`<h2>길게 눌러 복사해 주세요</h2><p class="note" style="user-select:text;-webkit-user-select:text;white-space:pre-wrap">${esc(t)}</p>${closeB}`)}}
const setRun=(d,r,id,v)=>Store.put(`runs/${d}/${r}/${id}`,v),raw=(d,r,id)=>S.runs[d]?.[r]?.[id];
const G={
tab(k){tab=k;draw();scrollTo(0,0)},cal(n){calM+=+n;draw()},by(k){rankBy=k;draw()},span(k){span=k;draw()},shut,help(){sheet('<h2>사용법</h2>'+helpHtml()+closeB)},
start(){Run.open()},
rest(){const d=dkey();Store.put(`days/${d}/${S.me}`,{s:'rest'});draw();toast('오늘은 휴식으로 표시했어요',()=>G.unrest(1))},unrest(q){Store.put(`days/${dkey()}/${S.me}`,null);draw();if(q!==1)toast('휴식을 취소했어요')},
who(r){const p=S.members[r],d=dkey(),w=total(r,rangeDays('week')),m=total(r,rangeDays('month')),c=S.cheers[d]?.[r]||{},rs=[];for(let i=0;i<30&&rs.length<5;i++)rs.push(...runsOf(r,addDay(d,-i)));
  sheet(`<div><h1>${esc(p.n)}</h1><p class="sub">하루 목표 ${goalOf(r)/1000}km · 연속 ${streak(r)}일</p></div><section class="card"><div class="stats"><div><span class="num">${w.n}일</span>이번 주 뛴 날</div><div><span class="num">${km(w.m)}</span>이번 주(km)</div><div><span class="num">${km(m.m)}</span>이번 달(km)</div></div></section>
  <section class="card" style="gap:0"><h2>최근 기록</h2>${rs.length?rs.map(x=>`<div class="li"><span class="g"><b>${dtxt(x.d)}</b> ${tag(x)}<br><span class="sub">페이스 ${pace(x.s/x.m*1000)} · 시간 ${hms(x.s)}</span></span><span class="num">${km(x.m,2)}km</span></div>`).join(''):'<p class="sub">아직 기록이 없어요.</p>'}</section>
  ${S.me&&r!==S.me?`<button class="btn main" data-go="cheer:${r}">${c[S.me]?'응원 취소하기':'응원하기'}</button>`:''}${closeB}`)},
cheer(r){const d=dkey(),on=S.cheers[d]?.[r]?.[S.me];Store.put(`cheers/${d}/${r}/${S.me}`,on?null:1);shut();draw();toast(on?'응원을 취소했어요':'응원을 보냈어요')},
day(d){const L=runsOf(S.me,d);if(L.length===1)return G.run(d,L[0].id);sheet(`<h2>${dtxt(d)}</h2>${L.length?L.map(runRow).join(''):`<p>${rest(S.me,d)?'휴식한 날이에요.':'기록이 없어요.'}</p><button class="btn" data-go="manual:${d}">직접 입력하기</button>`}${closeB}`)},
run(d,id){const r=raw(d,S.me,id);if(!r)return;sheet(`<h2>${dtxt(d)} ${r.nt?'':clock(r.at)} ${tag(r)}</h2><section class="card">${stats3(r.m,r.s)}</section>${r.gap?`<p class="note">중간에 신호가 ${r.gap}번 끊겨 그 구간은 직선거리로 계산했어요. 실제보다 짧을 수 있어요.</p>`:''}${r.src==='photo'?`<button class="btn" data-go="pic:${S.me}:${id}">인증 사진 보기</button><div id="pic"></div>`:''}${routeSvg(LS.get('path_'+id,null))}${splitBars(r.sp)}<div class="row">${r.src!=='gps'?`<button class="btn" data-go="manual:${d}:${id}">수정하기</button>`:''}<button class="btn" data-go="del:${d}:${id}">기록 삭제하기</button></div>${closeB}`)},
del(d,id){const r=raw(d,S.me,id);if(r.src==='photo')Store.delShot(id);setRun(d,S.me,id,null);delete S.runs[d]?.[S.me]?.[id];shut();draw();toast('기록을 삭제했어요',()=>{if(r.src==='photo')Store.putShot(id);setRun(d,S.me,id,r);((S.runs[d]=S.runs[d]||{})[S.me]=S.runs[d][S.me]||{})[id]=r;draw()})},
manual(d,id){const r=id&&raw(d,S.me,id);sheet(`<div><h2>${r?'기록 수정하기':'달린 기록 직접 입력하기'}</h2><p class="sub">${r?.src==='photo'?'사진과 다르게 고치면 관장님이 사진을 보고 확인해요.':'러닝머신이나 시계로 쟀을 때 써요. \'직접 입력\'으로 표시되고 관장님이 확인해요.'}</p></div><form data-form="manual" data-d="${d||''}" data-id="${id||''}"><label>날짜<input type="date" name="d" required max="${dkey()}" min="${addDay(dkey(),-30)}" value="${d||dkey()}"></label><label>거리(km)<input name="m" inputmode="decimal" required placeholder="예: 5.2" value="${r?r.m/1000:''}"></label><div class="row"><label style="flex:1">시간(분)<input name="a" inputmode="numeric" required value="${r?Math.floor(r.s/60):''}"></label><label style="flex:1">초<input name="b" inputmode="numeric" value="${r?r.s%60:0}"></label></div><button class="btn main">기록 저장하기</button></form>${closeB}`)},
nudge(){const d=dkey(),n=(pros().length?pros():people()).filter(p=>['no','part'].includes(stat(p.id,d).k)).map(p=>p.n);share(`[아침 로드워크] ${n.join(', ')} 선수, 오늘 아직 기록이 없어요. ${S.meta.until}까지 뛰고 기록해 주세요. 몸이 안 좋으면 '오늘은 쉬어요'를 눌러 주세요.`)},
invite(){if(Store.demo)return toast('실제 앱에서 초대 링크를 보내요');share(`${S.meta.name} 아침 로드워크에 들어와 주세요.`,location.origin+location.pathname+'?t='+S.team)},
photo(){pickPhoto()},
async pic(r,id){const b=$('#pic');b.innerHTML='<p class="sub">사진을 불러오고 있어요.</p>';let s=null;try{s=await Store.getShot(r,id)}catch(e){}if(typeof s==='string'&&/^data:image\/jpeg;base64,/.test(s)){const i=new Image();i.src=s;i.alt='러닝앱 인증 사진';i.className='shot';b.replaceChildren(i)}else b.innerHTML='<p class="note">사진을 찾지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.</p>'},
seen(d,p,id){const r=raw(d,p,id);sheet(`<h2>${esc(S.members[p].n)} ${dtxt(d)}</h2><section class="card">${stats3(r.m,r.s)}</section>${needChk(r)?`<p class="note">${whyChk(r)}${r.om?` · 사진에서 읽은 값 ${km(r.om,2)}km, ${hms(r.os)}`:''}</p><div class="row"><button class="btn" data-go="no:${d}:${p}:${id}">제외</button><button class="btn" data-go="chk:${d}:${p}:${id}">인정</button></div>`:''}<div id="pic"></div>${closeB}`);if(r.src==='photo')G.pic(p,id)},
table(w,sp){Table.who=w;Table.sp=sp||'month';Table.show()},csv(){Table.save()},
chk(d,p,id){shut();setRun(d,p,id,{...raw(d,p,id),chk:1});draw();toast('기록을 인정했어요')},no(d,p,id){shut();const o=raw(d,p,id);setRun(d,p,id,{...o,no:1});draw();toast('기록을 제외했어요',()=>{setRun(d,p,id,o);draw()})},
edit(r){const p=S.members[r];sheet(`<h2>${esc(p.n)} 선수 수정하기</h2><form data-form="member" data-r="${r}"><label>이름<input name="n" maxlength="10" required value="${esc(p.n)}"></label><label>하루 목표(km)<input name="goal" inputmode="decimal" required value="${p.goal||S.meta.goal}"></label><label class="ck"><input type="checkbox" name="pro" ${p.pro?'checked':''}> 선수단(프로선수·지망생)</label>${gym()?'':'<label>새 비밀번호 6자리 (바꿀 때만)<input name="pin" inputmode="numeric" maxlength="6" autocomplete="off"></label>'}<button class="btn main">선수 정보 저장하기</button></form><button class="btn" data-go="off:${r}">${p.off?'다시 명단에 넣기':'명단에서 빼기'}</button><p class="sub">명단에서 빼도 기록은 남아 있고 언제든 다시 넣을 수 있어요.</p>${closeB}`)},
off(r){const o={...S.members[r]},v={...o,off:o.off?null:1};if(!v.off)delete v.off;Store.put('members/'+r,v);S.members[r]=v;shut();draw();toast(v.off?'명단에서 뺐어요':'명단에 넣었어요',()=>{Store.put('members/'+r,o);S.members[r]=o;draw()})},
mygoal(){sheet(`<h2>내 설정</h2><form data-form="goal">${gym()?`<label>보이는 이름<input name="n" maxlength="10" required value="${esc(S.members[S.me].n)}"></label>`:''}<label>하루 목표(km)<input name="goal" inputmode="decimal" required value="${goalOf(S.me)/1000}"></label><button class="btn main">설정 저장하기</button></form>${gym()?'<button class="btn" data-go="hide">같이 보기 끄기</button><p class="sub">끄면 현황과 순위에서 빠져요. 다시 켜면 기록이 그대로 돌아와요.</p>':''}${closeB}`)},
scope(k){scope=k;draw()},gymjoin(){goGym(1)},onlyme(){LS.set('gymsolo_'+who().id,1);goSolo()},lookonly(){LS.set('look_'+who().id,1);S.me='';gate.on=null;tab='boss';draw()},
hide(){Store.put('members/'+S.me,{...S.members[S.me],off:1});LS.set('gymsolo_'+S.me,1);shut();goSolo();toast('같이 보기를 껐어요. 이제 이 폰에만 저장돼요')},
solo(){goSolo()},joinme(){if(gym())S.me=who().id;gate(gym()?'gym':'new')},gate(k){gate(k)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const[k,...a]=b.dataset.go.split(':');G[k]?.(...a)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.back'))shut()});

/* ---------- 입력 ---------- */
const F={
async meta(f){const goal=numv(f.goal.value),min=numv(f.min.value);if(!(goal>0&&goal<=50&&min>0&&min<=goal))throw Error('목표는 50km 이하, 출석 인정 거리는 목표보다 짧게 넣어 주세요.');const v={...S.meta,name:f.name.value.trim(),goal,min,until:f.until.value};Store.put('meta',v);S.meta=v;toast('기준을 저장했어요');draw()},
async member(f){const r=f.dataset.r,goal=numv(f.goal.value),pin=f.pin?.value;if(!(goal>0&&goal<=50))throw Error('목표는 0보다 크고 50km 이하로 넣어 주세요.');if(pin){needPin(pin);await Store.resetPin(r,pin)}const v={...S.members[r],n:f.n.value.trim(),goal};if(f.pro.checked)v.pro=1;else delete v.pro;Store.put('members/'+r,v);S.members[r]=v;shut();draw();toast('선수 정보를 저장했어요')},
async goal(f){const g=numv(f.goal.value);if(!(g>=1&&g<=50))throw Error('목표는 1km에서 50km 사이로 넣어 주세요.');Store.put('members/'+S.me,{...S.members[S.me],goal:g,...(f.n?{n:f.n.value.trim()}:{})});shut();draw();toast('설정을 저장했어요')},
async gym(f){const g=numv(f.goal.value),n=f.n.value.trim(),id=who().id;if(!n)throw Error('이름을 넣어 주세요.');if(!(g>=1&&g<=50))throw Error('목표는 1km에서 50km 사이로 넣어 주세요.');const o={...(S.members[id]||{at:Date.now()}),n,goal:g};delete o.off;Store.put('members/'+id,o);LS.set('gymsolo_'+id,null);setMe(id)},
async photo(f){const m=Math.round(numv(f.m.value)*1000),s=secOf(f),d=f.d.value,r=Shot.r;if(!(m>=100&&m<=100000))throw Error('거리는 0.1km에서 100km 사이로 넣어 주세요.');if(!(s>=30&&s<86400))throw Error('시간을 다시 확인해 주세요.');if(s/m*1000<160)throw Error('1km를 2분 40초보다 빨리 뛴 기록이에요. 거리와 시간을 다시 확인해 주세요.');
  const t=f.t.value,at=t?+kdate(d)+(+t.slice(0,2)*60+ +t.slice(3))*6e4:d===dkey()?Date.now()-s*1000:+kdate(d)+7*36e5;if(at>Date.now())throw Error('시작 시각이 지금보다 늦어요. 다시 확인해 주세요.');
  const id='p'+rid(8),v={m,s,at,src:'photo'};if(!t)v.nt=1;if(Shot.h)v.h=Shot.h;if(r.app)v.app=r.app;if(!r.ok||Math.abs(r.m-m)>10||Math.abs(r.s-s)>1){v.fix=1;if(r.m){v.om=r.m;v.os=r.s}}if(sameShot(Shot.h))v.dup=1;
  await Store.putShot(id,Shot.src);setRun(d,S.me,id,v);((S.runs[d]=S.runs[d]||{})[S.me]=S.runs[d][S.me]||{})[id]=v;if(rest(S.me,d)&&did(S.me,d)){Store.put(`days/${d}/${S.me}`,null)}Shot=null;shut();draw();toast(needChk(v)&&!solo()?'저장했어요. 관장님 확인을 기다려요':`${km(m,2)}km 인증했어요`)},
async manual(f){const m=Math.round(numv(f.m.value)*1000),s=(parseInt(f.a.value)||0)*60+(parseInt(f.b.value)||0),d=f.d.value;if(!(m>=100&&m<=60000))throw Error('거리는 0.1km에서 60km 사이로 넣어 주세요.');if(!(s>=30&&s<36000))throw Error('시간을 다시 확인해 주세요.');if(s/m*1000<160)throw Error('1km를 2분 40초보다 빨리 뛴 기록이에요. 거리와 시간을 다시 확인해 주세요.');
  const od=f.dataset.d,id=f.dataset.id||'h'+rid(8),old=f.dataset.id&&raw(od,S.me,id);if(old&&od!==d){setRun(od,S.me,id,null);delete S.runs[od][S.me][id]}
  const v=old?{...old,m,s,at:old.at+(+kdate(d)-+kdate(od))}:{m,s,src:'hand',nt:1,at:d===dkey()?Date.now()-s*1000:+kdate(d)+7*36e5};if(old&&(old.m!==m||old.s!==s)){delete v.chk;if(old.src==='photo'){v.fix=1;if(!old.om){v.om=old.m;v.os=old.s}}}setRun(d,S.me,id,v);((S.runs[d]=S.runs[d]||{})[S.me]=S.runs[d][S.me]||{})[id]=v;shut();draw();toast('기록을 저장했어요')},
async code(f){const m=f.c.value.trim().match(/[a-z0-9]{10}$/);if(!m)throw Error('초대 코드는 10자리예요. 받은 링크를 그대로 붙여 넣어도 돼요.');await enter(m[0])},
async make(f){needPin(f.pin.value);const t=await Store.create(f.name.value.trim(),f.pin.value);await enter(t);toast('팀을 만들었어요')},
async boss(f){needPin(f.pin.value);await Store.asAdmin(f.pin.value);tab='boss';shut();draw()},
async join(f){needPin(f.pin.value);const goal=numv(f.goal.value),n=f.n.value.trim();if(!(goal>0&&goal<=50))throw Error('목표는 0보다 크고 50km 이하로 넣어 주세요.');if(people().some(p=>p.n===n))throw Error('같은 이름이 이미 있어요. 본인이면 이름을 골라 들어와 주세요.');setMe(await Store.join(n,goal,f.pin.value))},
async login(f){needPin(f.pin.value);await Store.login(f.r.value,f.pin.value);setMe(f.r.value)}};
function needPin(p){if(!/^\d{6}$/.test(p))throw Error('비밀번호는 숫자 6자리로 넣어 주세요.')}
document.addEventListener('submit',async e=>{const f=e.target;e.preventDefault();const b=$('.btn.main,button:not([type=button])',f);b.disabled=true;f.querySelector('.err')?.remove();try{await F[f.dataset.form](f)}catch(x){b.insertAdjacentHTML('beforebegin',`<p class="note err" role="alert">${esc(x.message||'잠시 뒤 다시 해 주세요.')}</p>`)}finally{b.disabled=false}});

/* ---------- 러닝앱 사진 인증 ---------- */
let Shot=null;
function pickPhoto(){const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>f.files[0]&&readPhoto(f.files[0]);if(!LS.get('photoTip',0)){LS.set('photoTip',1);sheet(`<h2>러닝앱 사진으로 인증하기</h2><p>달리기를 마친 뒤 나오는 <b>거리·시간·페이스가 함께 보이는 화면</b>을 캡처해서 올려 주세요.</p><p class="note">${solo()?'사진은 이 폰에만 저장돼요.':'사진은 본인과 관장님·코치만 볼 수 있어요.'} 지도에 집 근처가 나오면 그 부분을 잘라 내고 올려도 돼요.</p><button class="btn main" id="pk">사진 고르기</button>${closeB}`);$('#pk').onclick=()=>f.click()}else f.click()}
async function readPhoto(file){const my=Shot={};sheet(`<h2>사진을 읽고 있어요</h2><div id="pv"></div><p id="ps" role="status">사진을 여는 중이에요</p>${closeB}`);const step=t=>{if(Shot===my&&$('#ps'))$('#ps').textContent=t};
  let img;try{img=await Photo.load(file)}catch(e){if(Shot===my)sheet(`<h2>사진을 열지 못했어요</h2><p>러닝앱 화면을 다시 캡처해서 올려 주세요.</p><button class="btn main" data-go="photo">다른 사진 고르기</button>${closeB}`);return}
  my.src=Photo.small(img);my.h=await Photo.hash(file);if(Shot!==my||!$('#pv'))return;const p=new Image();p.src=my.src;p.alt='올린 사진';p.className='shot';$('#pv').append(p);
  let r;try{r=Store.demo?{...Photo.parse("12월 "+new Date().getDate()+"일\n5.02 km\n28:52\n5'45\"/km",dkey()),date:dkey()}:await Photo.read(img,dkey(),step)}catch(e){r={m:0,s:0,ok:false,fail:1}}
  if(Shot!==my||!$('#pv'))return;my.r=r;photoForm()}
/* 같은 사진: 내 것이면 막고, 다른 선수 것이면 관장이 확인 */
function sameShot(h){if(!h)return null;for(const[d,o]of Object.entries(S.runs))for(const[r,L]of Object.entries(o))for(const v of Object.values(L))if(v.h===h&&!v.no)return{d,r};return null}
function photoForm(){const{r,src,h}=Shot,dup=sameShot(h);if(dup&&dup.r===S.me){sheet(`<h2>이미 올린 사진이에요</h2><p>${dtxt(dup.d)} 기록에 쓴 사진이에요.</p><button class="btn main" data-go="photo">다른 사진 고르기</button>${closeB}`);return}
  const old=r.date&&r.date<addDay(dkey(),-30),d=r.date&&!old?r.date:dkey(),H=Math.floor(r.s/3600);
  sheet(`<div><h2>${r.m?'읽은 기록을 확인해 주세요':'숫자를 읽지 못했어요'}</h2><p class="sub">${r.app?esc(r.app)+' · ':''}${r.ok?'거리·시간·페이스가 서로 맞아요.':r.m?'사진과 숫자가 같은지 꼭 확인해 주세요.':r.fail?'글자 읽기 도구를 받지 못했어요. 사진을 보고 직접 넣어 주세요.':'사진을 보고 직접 넣어 주세요. '+(solo()?'':'관장님이 확인해요.')}</p></div>${Store.demo?'<p class="demo">체험판이라 예시 숫자를 보여 줘요. 실제 앱에서는 올린 사진에서 읽어요.</p>':''}<div id="pv"></div>
  <form data-form="photo"><label>거리(km)<input name="m" inputmode="decimal" required value="${r.m?(r.m/1000).toFixed(2):''}"></label><div class="row"><label style="flex:1">시간<input name="hh" inputmode="numeric" value="${r.s?H:0}"></label><label style="flex:1">분<input name="a" inputmode="numeric" required value="${r.s?Math.floor(r.s%3600/60):''}"></label><label style="flex:1">초<input name="b" inputmode="numeric" value="${r.s?r.s%60:''}"></label></div>
  <p>1km 페이스 <b class="num" id="pp" style="font-size:24px"></b></p><div class="row"><label style="flex:1">날짜<input type="date" name="d" required min="${addDay(dkey(),-30)}" max="${dkey()}" value="${d}"></label><label style="flex:1">시작 시각(선택)<input type="time" name="t" value="${r.start||''}"></label></div>${old?'<p class="note">사진 날짜가 30일보다 오래됐어요. 날짜를 확인해 주세요.</p>':r.date?'':'<p class="sub">사진에서 날짜를 찾지 못해 오늘로 넣었어요.</p>'}<p class="note" id="dw" hidden></p><button class="btn main">이 기록으로 인증하기</button></form>${closeB}`);
  const p=new Image();p.src=src;p.alt='올린 사진';p.className='shot';$('#pv').append(p);const f=$('[data-form=photo]'),up=()=>{const m=numv(f.m.value)*1000,s=secOf(f);$('#pp').textContent=pace(m>0?s/m*1000:0);const n=runsOf(S.me,f.d.value).find(x=>!x.no&&Math.abs(x.m-m)<m*.1),w=$('#dw');w.hidden=!n;if(n)w.textContent=`이 날 ${km(n.m,2)}km 기록이 이미 있어요. 같은 달리기라면 저장하지 마세요.`};f.oninput=up;up()}
const secOf=f=>(parseInt(f.hh?.value)||0)*3600+(parseInt(f.a.value)||0)*60+(parseInt(f.b.value)||0);

/* ---------- 규격 기록표 ---------- */
const SRC={gps:'앱 측정',photo:'사진 인증',hand:'직접 입력'};
const Table={who:'me',sp:'month',rows(){const t=dkey(),all=this.who==='all',a=this.sp==='week'?rangeDays('week')[0]:this.sp==='month'?t.slice(0,8)+'01':(()=>{const d=kdate(t);return dkey(new Date(d.getFullYear(),d.getMonth()-1,1))})(),z=this.sp==='last'?addDay(t.slice(0,8)+'01',-1):t,o=[];
    for(const d of Object.keys(S.runs).filter(d=>d>=a&&d<=z).sort().reverse())for(const p of all?people():[{id:S.me,n:S.members[S.me].n}])for(const r of runsOf(p.id,d))if(!r.no)o.push({n:p.n,p:p.id,...r});return o},
  state:r=>r.src==='photo'?photoSt(r):needChk(r)&&!solo()?SRC[r.src]+' · 확인 전':SRC[r.src]||'',
  show(){const L=this.rows(),all=this.who==='all',m=L.reduce((a,r)=>a+r.m,0),s=L.reduce((a,r)=>a+r.s,0);sheet(`<h2>${all?'팀 기록표':'내 기록표'}</h2><div class="seg">${[['week','이번 주'],['month','이번 달'],['last','지난달']].map(([k,n])=>`<button data-go="table:${this.who}:${k}" aria-pressed="${k===this.sp}">${n}</button>`).join('')}</div>
    ${L.length?`<section class="card">${stats3(m,s)}</section><div class="card tb"><table><thead><tr><th>날짜</th>${all?'<th>이름</th>':''}<th>거리(km)</th><th>시간</th><th>페이스</th></tr></thead><tbody>${L.map(r=>`<tr><td>${dtxt(r.d)}</td>${all?`<td><b>${esc(r.n)}</b></td>`:''}<td class="num">${km(r.m,2)}</td><td class="num">${hms(r.s)}</td><td class="num">${pace(r.s/r.m*1000)}</td></tr><tr class="s"><td colspan="${all?5:4}">${r.src==='photo'&&(all||r.p===S.me)?`<button class="link" data-go="seen:${r.d}:${r.p}:${r.id}">${this.state(r)} 보기</button>`:this.state(r)}</td></tr>`).join('')}</tbody></table></div><button class="btn main" data-go="csv">엑셀 파일로 저장하기</button>`:'<p>이 기간에는 기록이 없어요.</p>'}${closeB}`)},
  text(){const q=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};return'\ufeff'+[['날짜','이름','거리(km)','시간','페이스(1km)','시작 시각','인증'],...this.rows().map(r=>[r.d,r.n,(r.m/1000).toFixed(2),[Math.floor(r.s/3600),Math.floor(r.s%3600/60),r.s%60].map(pad).join(':'),pace(r.s/r.m*1000),r.nt?'':clock(r.at),this.state(r)])].map(a=>a.map(q).join(',')).join('\r\n')},
  async save(){const n=`로드워크_기록표_${dkey()}.csv`,f=new File([this.text()],n,{type:'text/csv'});try{if(navigator.canShare?.({files:[f]})&&/iPhone|iPad|Android/.test(navigator.userAgent)){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('기록표 파일을 저장했어요')}};

/* ---------- 들어오기 ---------- */
const PIN='<label>비밀번호 숫자 6자리<input name="pin" type="password" inputmode="numeric" maxlength="6" required autocomplete="off"></label>';
function gate(k){let h;
  if(k==='gym'){const w=who(),o=S.members[w.id];h=`<header><p class="sub">NNN BOXING 아침 로드워크</p><h1>회원들과 같이 뛰어요</h1><p>누가 언제 얼마나 뛰었는지 서로 볼 수 있어요. 달린 길은 나만 봐요.</p></header><section class="card"><form data-form="gym"><label>보이는 이름<input name="n" maxlength="10" required value="${esc(o?.n||w.n)}"></label><label>하루 목표(km)<input name="goal" inputmode="decimal" required value="${o?.goal||S.meta.goal}"></label><button class="btn main">같이 보기로 시작하기</button></form></section>${S.admin?'<button class="btn w" data-go="lookonly">나는 안 뛰고 관리만 하기</button>':'<button class="btn w" data-go="onlyme">나만 볼래요 (이 폰에만 저장)</button>'}`}
  if(k==='code')h=`<header><h1>NNN 로드워크</h1><p>매일 아침 달린 거리를 재고 팀과 함께 확인해요.</p></header><section class="card"><form data-form="code"><label>초대 링크 또는 코드<input name="c" required autocomplete="off" autocapitalize="off"></label><button class="btn main">팀에 들어가기</button></form></section><button class="link" data-go="gate:make">관장·코치예요. 새 팀 만들기</button><button class="link" data-go="solo">혼자 쓰기로 돌아가기</button>`;
  if(k==='make')h=`<header><h1>새 팀 만들기</h1></header><section class="card"><form data-form="make"><label>팀 이름<input name="name" maxlength="20" required value="엔엔엔복싱 선수팀"></label>${PIN.replace('비밀번호','관리 비밀번호')}<button class="btn main">팀 만들기</button></form></section><button class="link" data-go="gate:code">뒤로 가기</button>`;
  if(k==='new')h=`<header><p class="sub">${esc(S.meta.name)}</p><h1>처음 오셨나요?</h1></header><section class="card"><form data-form="join"><label>이름<input name="n" maxlength="10" required autocomplete="name"></label><label>하루 목표(km)<input name="goal" inputmode="decimal" required value="${S.meta.goal}"></label>${PIN}<button class="btn main">선수로 들어가기</button></form></section>${people().length?'<button class="link" data-go="gate:pick">이미 등록했어요</button>':''}${S.admin?'<button class="link" data-go="tab:today">뒤로 가기</button>':'<button class="link" data-go="gate:boss">관장·코치로 들어가기</button>'}`;
  if(k==='pick')h=`<header><p class="sub">${esc(S.meta.name)}</p><h1>누구신가요?</h1></header><section class="card"><form data-form="login"><label>이름<select name="r">${people().map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select></label>${PIN}<button class="btn main">내 기록 열기</button></form><p class="sub">비밀번호를 잊었으면 관장님께 바꿔 달라고 해 주세요.</p></section><button class="link" data-go="gate:new">처음이에요</button>`;
  if(k==='boss')h=`<header><h1>관장·코치로 들어가기</h1></header><section class="card"><form data-form="boss">${PIN.replace('비밀번호','관리 비밀번호')}<button class="btn main">관리 화면 열기</button></form></section><button class="link" data-go="gate:new">뒤로 가기</button>`;
  $('#app').className='';$('#app').innerHTML=`<main class="page short">${h}</main>`;scrollTo(0,0);gate.on=k}
async function goGym(ask){const w=who();if(!ask&&LS.get('gymsolo_'+w.id,0))return goSolo();gate.on='load';$('#app').innerHTML='<main class="page short"><h1>기록을 불러오고 있어요</h1></main>';LS.set('team','gym');await Store.gym(w.id,w.staff);
  if(S.members[w.id]&&!S.members[w.id].off){gate.on=null;draw()}else if(w.staff&&!ask&&LS.get('look_'+w.id,0))G.lookonly();else gate('gym')}
function goSolo(){Store.solo();LS.set('team','solo');try{history.replaceState(null,'',location.pathname)}catch(e){}tab='today';gate.on=null;draw();if(!LS.get('seen',0)){LS.set('seen',1);G.help()}}
/* 혼자 쌓은 기록을 팀에 처음 들어올 때 한 번 옮김 */
function bring(){const c=LS.get('cache_solo',null);if(!c||c.moved)return;let n=0;for(const[d,o]of Object.entries(c.runs||{}))for(const[id,v]of Object.entries(o.me||{}))if(!S.runs[d]?.[S.me]?.[id]){Store.put(`runs/${d}/${S.me}/${id}`,v);if(v.src==='photo')Store.putShot(id);n++}c.moved=1;c.runs={};c.days={};LS.set('cache_solo',c);if(n)toast(`혼자 뛴 기록 ${n}건을 팀으로 옮겼어요`)}
function setMe(r){S.me=r;if(!Store.demo)bring();LS.set('me_'+S.team,r);tab='today';gate.on=null;draw();if(!LS.get('seen',0)){LS.set('seen',1);G.help()}}
async function enter(t){if(!await Store.open(t))throw Error('팀을 찾지 못했어요. 초대 코드를 다시 확인해 주세요.');LS.set('team',t);if(!Store.demo)try{history.replaceState(null,'',location.pathname+'?t='+t)}catch(e){}
  if(!Store.demo)S.me=LS.get('me_'+t,'');if(S.me||S.admin){gate.on=null;draw()}else gate(people().length?'pick':'new')}

/* ---------- 달리기 ---------- */
const Run={
  st:'',T:null,base:0,from:0,acc:[],
  sec(){return this.base+(this.st==='run'?(Date.now()-this.from)/1000:0)},
  say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';speechSynthesis.speak(u)}catch(e){}},
  async awake(){try{if(document.visibilityState==='visible'&&this.st)this.wl=await navigator.wakeLock.request('screen')}catch(e){this.wl=null}},
  open(){const L=LS.get('live',null);this.T=new RunEngine.Tracker(L?.T);this.T.breakLine();this.base=L?.sec||0;this.at=L?.at||0;this.id=L?.id||'g'+rid(8);this.sig=null;this.told=this.T.splits.length;this.st=L?'pause':'ready';this.t0=0;
    $('#run').innerHTML=`<div class="runv"><div class="sig"><span id="g1" role="status">위치 신호 찾는 중</span>${Store.demo?'<button class="link" id="fast" aria-pressed="false">빨리 감기</button>':''}</div><div class="big"><div class="num" id="g2">0.00</div><span>킬로미터</span></div><div class="three"><div><span class="num" id="g3">0:00</span>시간</div><div><span class="num" id="g4">-</span>지금 페이스</div><div><span class="num" id="g5">-</span>평균 페이스</div></div><div id="g6" style="display:grid;gap:10px"></div></div>`;
    document.body.style.overflow='hidden';this.btns();this.gps();this.awake();clearInterval(this.iv);this.iv=setInterval(()=>this.tick(),200);this.tick()},
  btns(){const b=$('#g6');if(!b)return;b.innerHTML=this.st==='ready'?'<button class="btn main" id="b1">출발하기</button><button class="btn" id="b0">나가기</button>':this.st==='run'?'<div class="row"><button class="btn" id="b2">잠깐 멈추기</button><button class="btn main" id="b3">주머니 잠금</button></div>':'<div class="row"><button class="btn main" id="b1">다시 달리기</button><button class="btn hold" id="b4">길게 눌러 끝내기</button></div>';
    const on=(i,f)=>{const x=$('#'+i);if(x)x.onclick=f};on('b1',()=>this.go());on('b0',()=>this.close());on('b2',()=>this.pause());on('b3',()=>this.lock());const h=$('#b4');if(h)this.hold(h,()=>this.finish())},
  hold(el,f){let t;const off=()=>{clearTimeout(t);el.classList.remove('on')};el.onpointerdown=()=>{el.classList.add('on');t=setTimeout(()=>{off();f()},1200)};el.onpointerup=el.onpointerleave=el.onpointercancel=off;el.oncontextmenu=e=>e.preventDefault();el.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat)f()}},
  go(){if(!this.at)this.at=Date.now();this.T.breakLine();this.from=Date.now();this.st='run';this.say(this.base?'다시 달립니다':'달리기를 시작합니다');this.btns();this.save()},
  pause(){this.base=this.sec();this.st='pause';this.say('잠깐 멈춥니다');this.btns();this.save()},
  gps(){if(Store.demo){this.demo();return}
    if(!navigator.geolocation){this.bad='이 폰에서는 위치를 쓸 수 없어요';return}
    this.watch=navigator.geolocation.watchPosition(p=>{this.bad='';this.fix({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy,t:p.timestamp>1e12?p.timestamp:Date.now()})},
      e=>{this.bad=e.code===1?'위치 사용을 허용해 주세요':'위치 신호가 약해요'},{enableHighAccuracy:true,maximumAge:0,timeout:20000})},
  /* 체험판: 실제 시간대로 모의 위치를 보냄. '빨리 감기'를 켰을 때만 20배 */
  demo(){let a=0,t=Date.now(),prev=t,left=0,x=1;const la=36.8,c=Math.cos(la*Math.PI/180),f=$('#fast');f.onclick=()=>{x=x===1?20:1;f.textContent=x===1?'빨리 감기':'20배속 · 끄기';f.setAttribute('aria-pressed',x>1)};
    clearInterval(this.dv);this.dv=setInterval(()=>{const now=Date.now(),d=now-prev;prev=now;if(this.st==='run')this.from-=d*(x-1);left+=d*x;
      while(left>=1000){left-=1000;t+=1000;if(this.st==='run')a+=3.05;const q=a/420,r=300*(1+.35*Math.sin(2*q)+.15*Math.cos(3*q));this.fix({lat:la+r*Math.sin(q)/111195,lng:127+1.4*r*Math.cos(q)/111195/c,acc:5,t})}},250)},
  fix(p){this.sig={acc:p.acc,at:Date.now()};if(this.st!=='run')return;this.T.add(p,this.sec());
    if(this.T.splits.length>this.told){this.told=this.T.splits.length;const n=this.told,s=this.T.splits;this.say(`${n}킬로미터. 이번 구간 ${paceSay(s[n-1]-(s[n-2]||0))}. 평균 ${paceSay(s[n-1]/n)}`);try{navigator.vibrate?.(200)}catch(e){}}
    },
  save(){this.sv=Date.now();const T=this.T;LS.set('live',{id:this.id,at:this.at,sec:this.sec(),T:{dist:T.dist,path:T.path,splits:T.splits,gaps:T.gaps,gapM:T.gapM,fastSec:T.fastSec}});
    if(this.st==='run'&&Date.now()-(this.lv||0)>45000){this.lv=Date.now();Store.live({at:Date.now(),m:Math.round(T.dist),s:Math.round(this.sec())})}},
  tick(){if(!$('#g2'))return;if(this.st==='run'&&Date.now()-(this.sv||0)>5000)this.save();const T=this.T,s=this.sec(),g=this.sig,old=!g||Date.now()-g.at>15000;$('#g2').textContent=km(T.dist,2);$('#g3').textContent=hms(s);$('#g4').textContent=this.st==='run'?pace(T.nowPace()):'-';$('#g5').textContent=pace(T.dist>100?s/T.dist*1000:0);
    $('#g1').textContent=this.bad||(old?'위치 신호 찾는 중':g.acc<=12?'위치 신호 좋음':g.acc<=35?'위치 신호 보통':'위치 신호 약함 · 하늘이 트인 곳으로 가 주세요');const k=$('#g7');if(k)k.textContent=km(T.dist,2)},
  lock(){$('.runv').insertAdjacentHTML('beforeend','<div class="lock"><div class="num" id="g7"></div><p>화면을 켜 둔 채 주머니에 넣으세요.<br>전원 버튼을 누르면 거리가 끊겨요.</p><button class="btn hold" id="b5">길게 눌러 잠금 풀기</button></div>');this.hold($('#b5'),()=>$('.lock')?.remove());this.tick()},
  finish(){const T=this.T,s=Math.round(this.sec()),m=Math.round(T.dist);this.stop();
    if(m<100){sheet(`<h2>100m보다 짧아요</h2><p>기록으로 남기지 않아요. 이어서 뛸까요?</p><button class="btn main" id="f1">이어서 달리기</button><button class="btn" id="f2">저장하지 않고 나가기</button>`);$('.back').onclick=null;$('#f1').onclick=()=>{shut();this.open()};$('#f2').onclick=()=>{LS.set('live',null);shut();this.close()};return}
    const d=dkey(new Date(this.at)),v={m,s,at:this.at,src:'gps'};if(T.splits.length)v.sp=T.splits;if(T.gaps)v.gap=T.gaps;if(T.odd(s))v.odd=1;
    LS.set('path_'+this.id,T.path);const keep=LS.get('paths',[]);keep.push(this.id);while(keep.length>60)LS.set('path_'+keep.shift(),null);LS.set('paths',keep);
    setRun(d,S.me,this.id,v);((S.runs[d]=S.runs[d]||{})[S.me]=S.runs[d][S.me]||{})[this.id]=v;if(rest(S.me,d)&&did(S.me,d))Store.put(`days/${d}/${S.me}`,null);LS.set('live',null);Store.live(null);
    this.say(`수고했습니다. ${km(m,2)}킬로미터를 달렸습니다`);this.close();const t=sum(S.me,d).m,g=goalOf(S.me);
    sheet(`<div><h1>${t>=g?'오늘 목표를 채웠어요':t>=minM()?'오늘 출석했어요':`출석까지 ${km(minM()-t+99)}km 남았어요`}</h1><p class="sub">기록을 저장했어요.</p></div><section class="card">${stats3(m,s)}</section>${v.gap?'<p class="note">중간에 신호가 끊긴 구간이 있어 실제보다 짧을 수 있어요.</p>':''}${routeSvg(T.path)}${splitBars(v.sp)}<button class="btn main" data-go="shut">팀 현황 보기</button>`)},
  stop(){clearInterval(this.iv);clearInterval(this.dv);if(this.watch!=null)navigator.geolocation.clearWatch(this.watch);this.watch=null;this.st='';this.wl?.release?.().catch(()=>{});this.wl=null},
  close(){this.stop();$('#run').innerHTML='';document.body.style.overflow='';draw()}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Run.awake();else if(Run.st==='run')Run.save()});
addEventListener('pagehide',()=>{if(Run.st==='run')Run.save()});

/* ---------- 시작 ---------- */
let dt;S.on=()=>{clearTimeout(dt);dt=setTimeout(()=>{if(gate.on||Run.st)return;const a=document.activeElement;if(a&&$('#app').contains(a)&&/INPUT|SELECT/.test(a.tagName))return;draw()},60)};
setInterval(()=>S.on(),60000);
(async()=>{const t=(location.search.match(/[?&]t=([a-z0-9]{10})/)||[])[1]||LS.get('team','');
  if(Store.demo){await enter('demo');return}
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(who()&&(!t||t==='solo'||t==='gym'))return goGym();
  if(!t||t==='solo'||t==='gym')return goSolo();
  S.team=t;S.me=LS.get('me_'+t,'');
  try{await enter(t)}catch(e){if(S.meta&&S.me){S.err='인터넷 연결이 안 돼요. 달리기는 할 수 있고, 연결되면 자동으로 올려요.';draw()}else{gate('code');toast(e.message)}}})();
