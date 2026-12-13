/* 생태 여권 — 호주 편 시뮬레이션 (Sim과 같은 사용법) */
(function(){
const DAY_SEC=300;
const SEASON=['가을','겨울','봄','여름'];/* 남반구: 우리와 계절이 반대 */
const FACTS={
 kangaroo:[
  {id:'k1',t:'새끼는 젤리빈만큼 작게 태어나 엄마 주머니 속에서 자라요.',h:'엄마 주머니 속 아기 캥거루를 살펴봐요',c:(e)=>e.st===0},
  {id:'k2',t:'튼튼한 뒷다리로 깡충깡충 뛰고, 굵은 꼬리로 균형을 잡아요.',h:'어른 캥거루를 살펴봐요',c:(e)=>e.st===2},
  {id:'k3',t:'풀을 뜯어 먹는 초식동물이에요.',h:'풀이 무성할 때 캥거루를 살펴봐요',c:(e,v,S)=>e.st===2&&S.grass>=40},
  {id:'k4',t:'더운 한낮엔 그늘에서 쉬고, 해 질 녘에 활발해져요.',h:'한낮에 캥거루를 살펴봐요',c:(e,v)=>e.st===2&&v.tod>.3&&v.tod<.55},
  {id:'k5',t:'수컷끼리 서로 밀고 차며 힘겨루기(복싱)를 해요!',h:'어른 수컷 캥거루를 살펴봐요',c:(e)=>e.st===2&&e.male},
  {id:'k6',t:'좀 크면 주머니 밖으로 나와 엄마 곁을 따라다녀요.',h:'엄마를 따라다니는 새끼를 살펴봐요',c:(e)=>e.st===1}],
 koala:[
  {id:'o1',t:'유칼립투스 잎만 먹어요. 다른 동물에겐 독이 되는 잎이에요.',h:'나무 위 어른 코알라를 살펴봐요',c:(e)=>e.st===2},
  {id:'o2',t:'하루에 20시간 가까이 잠을 자요.',h:'낮에 코알라를 살펴봐요',c:(e,v)=>e.st===2&&!v.night},
  {id:'o3',t:'새끼는 엄마 주머니 속에서 자라요.',h:'주머니 속 아기 코알라를 살펴봐요',c:(e)=>e.st===0},
  {id:'o4',t:'조금 크면 엄마 등에 업혀 다녀요.',h:'엄마 등에 업힌 새끼를 살펴봐요',c:(e)=>e.st===1},
  {id:'o5',t:'물을 거의 마시지 않고 잎에서 물기를 얻어요.',h:'잎이 무성할 때 코알라를 살펴봐요',c:(e,v,S)=>e.st===2&&S.leaf>=60}],
 wombat:[
  {id:'w1',t:'주사위처럼 네모난 똥을 싸요!',h:'아침에 웜뱃 굴 근처를 살펴봐요',c:(e,v)=>e.st===2&&(v.tod<.25||v.tod>.6)},
  {id:'w2',t:'튼튼한 앞발 발톱으로 땅굴을 파요.',h:'낮에 땅굴 속 웜뱃을 살펴봐요',c:(e)=>e.st===2&&e.sleep},
  {id:'w3',t:'주머니가 뒤쪽을 향해 있어서 땅을 팔 때 흙이 안 들어가요.',h:'주머니 속 아기 웜뱃을 살펴봐요',c:(e)=>e.st===0},
  {id:'w4',t:'밤에 굴 밖으로 나와 풀을 먹어요.',h:'밤에 웜뱃을 살펴봐요',c:(e,v)=>e.st===2&&v.night},
  {id:'w5',t:'딱딱한 엉덩이로 굴 입구를 막아 몸을 지켜요.',h:'굴 속 웜뱃을 다시 살펴봐요',c:(e,v,S)=>e.st===2&&e.sleep&&S.facts.w2}],
 platypus:[
  {id:'p1',t:'젖을 먹이는 포유류인데 알을 낳아요!',h:'물가 굴 속 알을 살펴봐요',c:(e)=>e.st===0},
  {id:'p2',t:'오리 같은 부리로 물속 벌레를 찾아 먹어요.',h:'물벌레가 많을 때 오리너구리를 살펴봐요',c:(e,v,S)=>e.st===2&&S.snails>=3},
  {id:'p3',t:'부리로 아주 약한 전기를 느껴 눈을 감고도 먹이를 찾아요.',h:'밤에 헤엄치는 오리너구리를 살펴봐요',c:(e,v)=>e.st===2&&v.night},
  {id:'p4',t:'새끼(퍼글)는 엄마 젖을 먹고 자라요.',h:'굴 속 새끼를 살펴봐요',c:(e)=>e.st===1},
  {id:'p5',t:'수컷 뒷발에는 독이 있는 가시가 있어요.',h:'어른 수컷을 살펴봐요',c:(e)=>e.st===2&&e.male},
  {id:'p6',t:'물이 아주 깨끗한 곳에서만 살 수 있어요.',h:'물을 아주 맑게 해 두고 살펴봐요',c:(e,v,S)=>e.st>=1&&S.water>=70}],
 bat:[
  {id:'b1',t:'낮에는 나무에 거꾸로 매달려 자요.',h:'낮에 매달린 큰박쥐를 살펴봐요',c:(e,v)=>e.st===2&&!v.night},
  {id:'b2',t:'밤에 꽃의 꿀과 열매를 먹어요.',h:'밤에 날아다니는 큰박쥐를 살펴봐요',c:(e,v)=>e.st===2&&v.night},
  {id:'b3',t:'꽃가루를 옮겨서 숲의 나무를 키우는 일꾼이에요.',h:'꽃나무가 많을 때 살펴봐요',c:(e,v,S)=>e.st===2&&S.flowers.filter(Boolean).length>=3},
  {id:'b4',t:'아기는 엄마 배에 꼭 매달려 다녀요.',h:'엄마에게 매달린 아기를 살펴봐요',c:(e)=>e.st===0},
  {id:'b5',t:'날개는 길게 늘어난 손가락 사이의 얇은 피부예요.',h:'큰박쥐 날개를 살펴봐요',c:(e)=>e.st>=1}],
 kooka:[
  {id:'u1',t:'"꾸꾸꾸 까까까" 사람이 깔깔 웃는 것 같은 소리로 울어요.',h:'새벽이나 해 질 녘에 살펴봐요',c:(e,v)=>e.st===2&&(v.tod<.12||(v.tod>.58&&v.tod<.68))},
  {id:'u2',t:'나무 구멍에 알을 낳아요.',h:'고목 구멍 속 알을 살펴봐요',c:(e)=>e.st===0},
  {id:'u3',t:'도마뱀과 큰 곤충을 잡아먹어요.',h:'풀이 무성할 때 살펴봐요',c:(e,v,S)=>e.st===2&&S.grass>=40},
  {id:'u4',t:'가족이 함께 새끼를 돌봐요.',h:'둥지 속 새끼를 살펴봐요',c:(e)=>e.st===1},
  {id:'u5',t:'물총새 무리 중에서 몸집이 가장 커요.',h:'어른 쿠카부라를 살펴봐요',c:(e)=>e.st===2}]};
const SPEC={
 kangaroo:{name:'캥거루',grp:'풀밭',stages:[{n:'주머니 속 아기',dur:2.2},{n:'어린 캥거루',dur:2},{n:'어른',dur:1e9}]},
 koala:{name:'코알라',grp:'유칼립투스 숲',stages:[{n:'주머니 속 아기',dur:2},{n:'업힌 새끼',dur:2},{n:'어른',dur:1e9}]},
 wombat:{name:'웜뱃',grp:'풀밭',stages:[{n:'주머니 속 아기',dur:2},{n:'어린 웜뱃',dur:2},{n:'어른',dur:1e9}]},
 platypus:{name:'오리너구리',grp:'빌라봉',stages:[{n:'알',dur:.8},{n:'새끼(퍼글)',dur:2.5},{n:'어른',dur:1e9}]},
 bat:{name:'큰박쥐',grp:'유칼립투스 숲',stages:[{n:'매달린 아기',dur:2},{n:'어린 박쥐',dur:2},{n:'어른',dur:1e9}]},
 kooka:{name:'쿠카부라',grp:'유칼립투스 숲',stages:[{n:'알',dur:.8},{n:'새끼',dur:1.5},{n:'어른',dur:1e9}]}};
const ORDER=['kangaroo','koala','wombat','platypus','bat','kooka'];
function newState(){return{v:1,region:'au',day:8,tod:.1,coins:60,leaf:25,water:45,grass:20,snails:0,plants:[0,0,0,0],flowers:[0,0,0,0,0,0],log:0,ground:0,store:0,ents:[],facts:{},seen:{},found:{},stamps:[],weather:{d:-1,a:-1,b:-1},last:Date.now(),nid:1,intro:0,daily:2,cool:{leaf:0,water:0,grass:0},stats:{obs:0}}}
function env(S){const t=S.tod;const season=Math.floor(S.day/3)%4;const w=S.weather;let rain=0,rainSoon=false;
  if(w.d===S.day&&w.a>=0){if(t>=w.a&&t<w.b)rain=Math.min(1,(t-w.a)/.01,(w.b-t)/.01);if(t>=w.a-.07&&t<w.a)rainSoon=true}
  return{tod:t,night:t>=.67||t<.03,dawn:t<.08,season,seasonName:SEASON[season],rain,rainSoon,dayIn:S.day%3+1,year:Math.floor(S.day/12)+1}}
const R=()=>Math.random();
function count(S,sp,st){return S.ents.filter(e=>e.sp===sp&&(st==null||e.st===st)).length}
function mark(S,sp,st){S.seen[sp]=S.seen[sp]||{};S.seen[sp][st]=1}
function spawn(S,sp,st,o){const e=Object.assign({id:S.nid++,sp,st,age:0,male:R()<.5,r1:R(),r2:R(),laid:0},o||{});S.ents.push(e);mark(S,sp,st);return e}
function plantsN(S){return S.plants.filter(Boolean).length}
function flowersN(S){return S.flowers.filter(Boolean).length}
function block(e,v,S){const sp=e.sp,st=e.st;
  if(sp==='kangaroo'&&st<2&&S.grass<15)return'엄마가 먹을 풀이 모자라요';
  if(sp==='koala'&&st<2&&S.leaf<20)return'유칼립투스 잎이 모자라요';
  if(sp==='wombat'&&st<2&&S.grass<12)return'풀이 모자라요';
  if(sp==='platypus'&&st===1&&(S.water<45||S.snails<1))return S.water<45?'물이 더 맑아야 해요':'먹을 물벌레가 없어요';
  if(sp==='bat'&&st<2&&flowersN(S)<1)return'꿀을 먹을 꽃나무가 없어요';
  if(sp==='kooka'&&st===1&&S.grass<20)return'먹이(곤충·도마뱀)가 부족해요';
  return null}
function advance(S,e,v,ev){e.st++;e.age=0;mark(S,e.sp,e.st);ev.push({k:'stage',e})}
function step(S,dtDay,ev){S.grass=S.grass==null?20:S.grass;S.cool.grass=S.cool.grass||0;S.tod+=dtDay;let newDay=false;if(S.tod>=1){S.tod-=1;S.day++;newDay=true}
  const v=env(S);
  if(newDay){const ch=[.22,.12,.3,.38][v.season];if(R()<ch){const a=.12+R()*.6;S.weather={d:S.day,a,b:a+.1+R()*.06}}else S.weather={d:S.day,a:-1,b:-1};S.daily=(S.daily||0)+1;ev.push({k:'day',v})}
  S.water+=dtDay*(-9+plantsN(S)*4+(v.rain?14:0));S.water=Math.max(0,Math.min(100,S.water));
  S.leaf-=dtDay*(.5+count(S,'koala')*2.2);S.leaf=Math.max(0,Math.min(100,S.leaf));
  S.grass+=dtDay*((v.rain?10:0)-.6-count(S,'kangaroo')*1.6-count(S,'wombat')*1.1);S.grass=Math.max(0,Math.min(100,S.grass));
  if(S.water>=55&&S.snails>=2)S.snails+=dtDay*1;S.snails-=dtDay*.35*count(S,'platypus');S.snails=Math.max(0,Math.min(12,S.snails));
  for(const e of S.ents.slice()){const sp=SPEC[e.sp];const stg=sp.stages[e.st];const b=block(e,v,S);e.why=b;
    if(!b){e.age+=dtDay;if(e.age>=stg.dur&&e.st<sp.stages.length-1){advance(S,e,v,ev);continue}}
    const adult=e.st===2;
    if(adult&&!e.male&&!e.laid&&e.age>.4){const c=count(S,e.sp);
      if(e.sp==='kangaroo'&&S.grass>=30&&c<8){e.laid=1;spawn(S,'kangaroo',0,{mom:e.id})}
      if(e.sp==='koala'&&S.leaf>=45&&c<6){e.laid=1;spawn(S,'koala',0,{mom:e.id})}
      if(e.sp==='wombat'&&S.grass>=25&&c<5){e.laid=1;spawn(S,'wombat',0,{mom:e.id})}
      if(e.sp==='platypus'&&S.water>=60&&S.snails>=2&&c<6){e.laid=1;spawn(S,'platypus',0)}
      if(e.sp==='bat'&&flowersN(S)>=2&&c<9){e.laid=1;spawn(S,'bat',0,{mom:e.id})}
      if(e.sp==='kooka'&&S.log&&S.grass>=30&&c<6){e.laid=1;spawn(S,'kooka',0)}
      if(e.laid)ev.push({k:'lay',e})}
    if(adult&&e.laid&&e.age>4){e.laid=0;e.age=.5}
    if(e.sp==='wombat'){e.sleep=!v.night&&v.tod>.15&&v.tod<.62}
    if(e.sp==='koala'&&e.st===2){e.sleep=!v.night}
    if(e.sp==='platypus'&&e.st===2){e.hide=!v.night&&v.tod>.15&&v.tod<.58}
    if(e.sp==='bat'){e.sleep=!v.night}
  }
  S._acc=(S._acc||0)+dtDay;if(S._acc>=1/24){S._acc=0;arrive(S,v,ev)}
  return v}
function arrive(S,v,ev){const go=(sp,list)=>{for(const o of list)spawn(S,sp,o.st,o);if(!S.found[sp]){S.found[sp]=S.day;ev.push({k:'found',sp})}else ev.push({k:'arrive',sp})};const p=.35;
  if(!v.night&&S.grass>=30&&S.water>=30&&!count(S,'kangaroo')&&R()<p)go('kangaroo',[{st:2,male:true},{st:2,male:false}]);
  if(S.leaf>=50&&!count(S,'koala')&&R()<p)go('koala',[{st:2,male:false},{st:2,male:true}]);
  if(v.night&&S.grass>=22&&!count(S,'wombat')&&R()<p)go('wombat',[{st:2,male:false},{st:2,male:true}]);
  if((v.night||v.tod<.1)&&S.water>=65&&S.snails>=3&&plantsN(S)>=2&&!count(S,'platypus')&&R()<p)go('platypus',[{st:2,male:true},{st:2,male:false}]);
  if(v.night&&flowersN(S)>=2&&!count(S,'bat')&&R()<p)go('bat',[{st:2,male:false},{st:2,male:true},{st:2,male:false}]);
  if(!v.night&&S.log&&S.grass>=40&&!count(S,'kooka')&&R()<p)go('kooka',[{st:2,male:true},{st:2,male:false}])}
function observe(S,e,v){const list=FACTS[e.sp];for(const f of list){if(S.facts[f.id])continue;if(f.c(e,v,S)){S.facts[f.id]=S.day;S.coins+=20;S.stats.obs++;return{fact:f,isNew:true}}}
  const next=list.find(f=>!S.facts[f.id]);return{fact:null,next}}
function factCount(S){return Object.keys(S.facts).length}
function totalFacts(){return ORDER.reduce((s,k)=>s+FACTS[k].length,0)}
function score(S){return factCount(S)*100+Object.keys(S.found).length*300+S.stamps.length*3000}
window.SimAU={DAY_SEC,SEASON,FACTS,SPEC,ORDER,newState,env,step,observe,count,plantsN,flowersN,factCount,totalFacts,score,mark,spawn,block};
})();
