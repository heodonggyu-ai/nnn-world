/* 생태 여권 — 생물·서식지 시뮬레이션 (화면과 분리: 숫자만 다룸) */
(function(){
const DAY_SEC=300;
const SEASON=['봄','여름','가을','겨울'];
const FACTS={
 beetle:[
  {id:'b1',t:'수컷만 머리에 큰 뿔이 있어요. 뿔로 다른 수컷과 힘겨루기를 해요.',h:'어른 수컷을 가까이 살펴봐요',c:(e)=>e.st===3&&e.male},
  {id:'b2',t:'밤이 되면 참나무에 모여 달콤한 수액을 먹어요.',h:'밤에 참나무 줄기를 살펴봐요',c:(e,v)=>e.st===3&&v.night},
  {id:'b3',t:'낮에는 낙엽 밑에 숨어서 쉬어요.',h:'낮에 낙엽 더미를 살펴봐요',c:(e,v)=>e.st===3&&!v.night},
  {id:'b4',t:'애벌레(굼벵이)는 썩은 낙엽 흙인 부엽토를 먹고 자라요.',h:'땅속 부엽토 주머니를 살펴봐요',c:(e)=>e.st===1},
  {id:'b5',t:'번데기가 되기 전에 흙을 다져 동그란 방을 만들어요.',h:'다 자란 애벌레가 어떻게 되는지 지켜봐요',c:(e)=>e.st===2},
  {id:'b6',t:'애벌레 모습으로 땅속에서 겨울을 나요.',h:'겨울에 땅속을 살펴봐요',c:(e,v)=>e.st===1&&v.season===3}],
 stag:[
  {id:'s1',t:'수컷은 큰 턱이 집게처럼 생겼어요.',h:'어른 수컷을 살펴봐요',c:(e)=>e.st===3&&e.male},
  {id:'s2',t:'애벌레는 썩은 나무 속을 갉아 먹으며 자라요.',h:'고목의 잘린 면을 살펴봐요',c:(e)=>e.st===1},
  {id:'s3',t:'번데기도 썩은 나무 속에서 지내요.',h:'고목 속 애벌레가 다 자라면…',c:(e)=>e.st===2},
  {id:'s4',t:'밤에 장수풍뎅이와 함께 참나무 수액을 먹으러 와요.',h:'밤에 참나무를 살펴봐요',c:(e,v)=>e.st===3&&v.night&&!e.hide},
  {id:'s5',t:'어른벌레로 나무 속에서 겨울을 나기도 해요.',h:'겨울에 고목을 살펴봐요',c:(e,v)=>e.st===3&&v.season===3}],
 squirrel:[
  {id:'q1',t:'등에 짙은 줄무늬가 5개 있어요.',h:'낮에 다람쥐를 살펴봐요',c:(e,v)=>e.st===1&&!e.sleep},
  {id:'q2',t:'볼주머니에 도토리를 가득 넣어 날라요.',h:'가을에 도토리를 나르는 다람쥐를 살펴봐요',c:(e)=>e.carry},
  {id:'q3',t:'땅굴 속 창고에 먹이를 모아 두어요.',h:'도토리가 쌓인 땅굴을 살펴봐요',c:(e,v,S)=>S.store>=3},
  {id:'q4',t:'추운 겨울에는 땅굴에서 겨울잠을 자요.',h:'겨울에 땅굴을 살펴봐요',c:(e,v)=>e.sleep&&v.season===3},
  {id:'q5',t:'봄에 새끼를 낳아 길러요.',h:'겨울을 난 다람쥐에게 봄이 오면…',c:(e)=>e.st===0}],
 frog:[
  {id:'f1',t:'물풀 근처 물속에 알 덩어리를 낳아요.',h:'물속 알을 살펴봐요',c:(e)=>e.st===0},
  {id:'f2',t:'올챙이는 물고기처럼 아가미로 숨을 쉬어요.',h:'올챙이를 살펴봐요',c:(e)=>e.st===1},
  {id:'f3',t:'올챙이는 뒷다리가 먼저 나와요.',h:'올챙이가 자라는 모습을 지켜봐요',c:(e)=>e.st===2},
  {id:'f4',t:'앞다리가 나오면 꼬리가 점점 짧아져요.',h:'뒷다리 난 올챙이가 더 자라면…',c:(e)=>e.st===3||e.st===4},
  {id:'f5',t:'비가 오기 전에 개굴개굴 크게 울어요.',h:'비가 오기 직전에 청개구리를 살펴봐요',c:(e,v)=>e.st===5&&v.rainSoon&&!e.sleep},
  {id:'f6',t:'있는 곳에 따라 몸 색을 초록·갈색으로 바꿔요.',h:'풀밭에 있는 청개구리 색을 살펴봐요',c:(e)=>e.st===5&&e.brown&&!e.sleep},
  {id:'f7',t:'겨울에는 땅속에서 겨울잠을 자요.',h:'겨울에 땅속을 살펴봐요',c:(e,v)=>e.st===5&&e.sleep}],
 ffly:[
  {id:'l1',t:'배 끝에서 빛을 깜빡여 짝을 찾아요.',h:'밤에 반딧불이를 살펴봐요',c:(e,v)=>e.st===3&&v.night},
  {id:'l2',t:'애벌레는 물속에서 다슬기를 잡아먹으며 자라요.',h:'물속 애벌레를 살펴봐요',c:(e)=>e.st===1},
  {id:'l3',t:'물이 아주 깨끗한 곳에서만 살 수 있어요.',h:'물을 아주 맑게 해 두고 살펴봐요',c:(e,v,S)=>(e.st===1||e.st===3)&&S.water>=70},
  {id:'l4',t:'번데기는 물가의 흙 속에서 지내요.',h:'물가 흙 속을 살펴봐요',c:(e)=>e.st===2},
  {id:'l5',t:'어른벌레는 거의 먹지 않고 이슬만 먹어요.',h:'낮에 쉬는 반딧불이를 살펴봐요',c:(e,v)=>e.st===3&&!v.night},
  {id:'l6',t:'애벌레 모습으로 물속에서 겨울을 나요.',h:'겨울에 물속을 살펴봐요',c:(e,v)=>e.st===1&&v.season===3}],
 dragon:[
  {id:'d1',t:'물풀 줄기를 찔러 그 속에 알을 낳아요.',h:'물풀 줄기를 살펴봐요',c:(e)=>e.st===0},
  {id:'d2',t:'애벌레(수채)는 물속에서 1년 가까이 살아요.',h:'물속 바닥을 살펴봐요',c:(e)=>e.st===1},
  {id:'d3',t:'밤이 되면 아랫입술을 쭉 뻗어 먹이를 사냥해요.',h:'밤에 물속 애벌레를 살펴봐요',c:(e,v)=>e.st===1&&v.night},
  {id:'d4',t:'물풀을 타고 올라와 허물을 벗고 날개를 펴요.',h:'다 자란 애벌레가 물풀에 오르면…',c:(e)=>e.st===2},
  {id:'d5',t:'날아다니며 모기 같은 작은 벌레를 잡아먹어요.',h:'낮에 나는 잠자리를 살펴봐요',c:(e,v)=>e.st===3&&!v.night},
  {id:'d6',t:'커다란 겹눈으로 거의 모든 방향을 볼 수 있어요.',h:'잠자리 얼굴을 살펴봐요',c:(e)=>e.st===3}],
};
const SPEC={
 beetle:{name:'장수풍뎅이',grp:'숲',icon:'beetleM',stages:[{n:'알',dur:.8,art:'beetleEggs'},{n:'애벌레',dur:3.5,art:'beetleLarva'},{n:'번데기',dur:1.2,art:'beetlePupa'},{n:'어른벌레',dur:4,art:'beetleM'}]},
 stag:{name:'넓적사슴벌레',grp:'숲',icon:'stagM',stages:[{n:'알',dur:.8,art:'stagEggs'},{n:'애벌레',dur:4,art:'stagLarva'},{n:'번데기',dur:1.2,art:'stagPupa'},{n:'어른벌레',dur:9,art:'stagM'}]},
 squirrel:{name:'다람쥐',grp:'숲',icon:'squirrel',stages:[{n:'새끼',dur:2,art:'squirrelBaby'},{n:'어른',dur:1e9,art:'squirrel'}]},
 frog:{name:'청개구리',grp:'연못',icon:'frog',stages:[{n:'알',dur:.6,art:'frogEggs'},{n:'올챙이',dur:1.2,art:'tad0'},{n:'뒷다리',dur:.8,art:'tad1'},{n:'앞다리',dur:.6,art:'tad2'},{n:'꼬마 개구리',dur:.6,art:'froglet'},{n:'어른',dur:1e9,art:'frog'}]},
 ffly:{name:'애반딧불이',grp:'연못',icon:'fflyRest',stages:[{n:'알',dur:.8,art:'fflyEggs'},{n:'애벌레',dur:4,art:'fflyLarva'},{n:'번데기',dur:1,art:'fflyPupa'},{n:'어른벌레',dur:2.5,art:'fflyRest'}]},
 dragon:{name:'왕잠자리',grp:'연못',icon:'dragon',stages:[{n:'알',dur:.8,art:'dragEggs'},{n:'애벌레(수채)',dur:5,art:'nymph'},{n:'날개돋이',dur:.25,art:'emerge'},{n:'어른벌레',dur:4,art:'dragon'}]},
};
const ORDER=['beetle','stag','squirrel','frog','ffly','dragon'];
function newState(){return{v:1,day:2,tod:.1,coins:60,leaf:30,water:55,snails:0,plants:[0,0,0,0],flowers:[0,0,0,0,0,0],log:0,ground:0,store:0,ents:[],facts:{},seen:{},found:{},stamps:[],weather:{d:-1,a:-1,b:-1},last:Date.now(),nid:1,intro:0,daily:2,cool:{leaf:0,water:0},stats:{obs:0}}}
function env(S){const t=S.tod;const season=Math.floor(S.day/3)%4;const w=S.weather;let rain=0,rainSoon=false;
  if(w.d===S.day&&w.a>=0){if(t>=w.a&&t<w.b)rain=Math.min(1,(t-w.a)/.01,(w.b-t)/.01);if(t>=w.a-.07&&t<w.a)rainSoon=true}
  return{tod:t,night:t>=.67||t<.03,dawn:t<.08,season,seasonName:SEASON[season],rain,rainSoon,dayIn:S.day%3+1,year:Math.floor(S.day/12)+1}}
const R=()=>Math.random();
function count(S,sp,st){return S.ents.filter(e=>e.sp===sp&&(st==null||e.st===st)).length}
function spawn(S,sp,st,o){const e=Object.assign({id:S.nid++,sp,st,age:0,male:R()<.5,r1:R(),r2:R(),laid:0},o||{});S.ents.push(e);mark(S,sp,st);return e}
function plantsN(S){return S.plants.filter(Boolean).length}
function flowersN(S){return S.flowers.filter(Boolean).length}
function flies(S){return Math.min(100,flowersN(S)*10+plantsN(S)*8+S.water/4)}
/* 자라도 되는지 (안 되면 이유) */
function block(e,v,S){const sp=e.sp,st=e.st;
  if(sp==='beetle'){if(st===1&&S.leaf<12)return'부엽토가 모자라 배고파요';if(st===1&&v.season===3)return'겨울이라 땅속 깊이에서 쉬고 있어요';if(st===1&&e.age>=SPEC.beetle.stages[1].dur-.01&&v.season>1)return'따뜻한 봄을 기다려요';}
  if(sp==='stag'){if(st===1&&v.season===3)return'겨울이라 나무 속에서 쉬어요';if(st===1&&e.age>=3.99&&v.season>1)return'따뜻한 봄을 기다려요'}
  if(sp==='frog'){if(st>=1&&st<=3&&S.water<25)return'물이 더러워 힘들어해요';if(st>=1&&st<=4&&v.season===3)return'추워서 거의 움직이지 않아요'}
  if(sp==='ffly'){if(st===1&&(S.snails<1||S.water<50))return S.snails<1?'먹을 다슬기가 없어요':'물이 더 맑아야 해요';if(st===1&&v.season===3)return'물속에서 겨울을 나는 중이에요';if(st===1&&e.age>=3.99&&v.season>1)return'따뜻한 봄을 기다려요'}
  if(sp==='dragon'){if(st===1&&e.age>=4.99&&(v.season!==1&&v.season!==0))return'따뜻해지길 기다려요';if(st===1&&e.age>=4.99&&!plantsN(S))return'타고 올라갈 물풀이 필요해요';if(st===1&&S.water<20)return'물이 너무 더러워요'}
  return null}
/* 단계가 바뀔 때 */
function advance(S,e,v,ev){const sp=e.sp;e.st++;e.age=0;mark(S,sp,e.st);
  if(sp==='frog'&&e.st===1&&count(S,'frog')<12){for(let i=0;i<2;i++)spawn(S,'frog',1,{x0:e.x0})}
  if(sp==='frog'&&e.st===5&&count(S,'frog',5)>5){S.ents.splice(S.ents.indexOf(e),1);ev.push({k:'leave',e,away:1});return}
  if(sp==='ffly'&&e.st===1){spawn(S,'ffly',1)}
  if(sp==='dragon'&&e.st===1){if(R()<.6)spawn(S,'dragon',1)}
  if(sp==='squirrel'&&e.st===1){}
  ev.push({k:'stage',e})}
function mark(S,sp,st){S.seen[sp]=S.seen[sp]||{};S.seen[sp][st]=1}
/* 한 걸음 (dtDay: 하루 단위) */
function step(S,dtDay,ev){const v0=env(S);S.tod+=dtDay;let newDay=false;if(S.tod>=1){S.tod-=1;S.day++;newDay=true}
  const v=env(S);
  if(newDay){/* 날씨 */const ch=[.3,.42,.28,0][v.season];if(R()<ch){const a=.12+R()*.6;S.weather={d:S.day,a,b:a+.1+R()*.06}}else S.weather={d:S.day,a:-1,b:-1};
    S.daily=(S.daily||0)+1;ev.push({k:'day',v})}
  /* 서식지 */
  S.water+=dtDay*(-10+plantsN(S)*4+(v.rain?14:0));S.water=Math.max(0,Math.min(100,S.water));
  if(v.season===2)S.leaf+=dtDay*16;S.leaf-=dtDay*.6;
  const bl=count(S,'beetle',1);S.leaf-=dtDay*2.2*bl;S.leaf=Math.max(0,Math.min(100,S.leaf));
  if(S.water>=60&&S.snails>=2)S.snails+=dtDay*1;S.snails-=dtDay*.3*count(S,'ffly',1);S.snails=Math.max(0,Math.min(12,S.snails));
  if(v.season===2)S.ground=Math.min(8,S.ground+dtDay*3);if(v.season===3&&S.store>0)S.store=Math.max(0,S.store-dtDay*.4);
  /* 생물 */
  for(const e of S.ents.slice()){const sp=SPEC[e.sp];const stg=sp.stages[e.st];const b=block(e,v,S);e.why=b;
    if(!b){e.age+=dtDay;if(e.age>=stg.dur){if(e.st<sp.stages.length-1)advance(S,e,v,ev);else{/* 수명 끝: 자연으로 */S.ents.splice(S.ents.indexOf(e),1);ev.push({k:'leave',e})}continue}}
    /* 알 낳기 */
    const adult=e.st===sp.stages.length-1;
    if(adult&&!e.male&&!e.laid&&e.age>.3){
      if(e.sp==='beetle'&&S.leaf>=25&&count(S,'beetle')<9){e.laid=1;spawn(S,'beetle',0);ev.push({k:'lay',e})}
      if(e.sp==='stag'&&S.log&&count(S,'stag')<7){e.laid=1;spawn(S,'stag',0);ev.push({k:'lay',e})}
      if(e.sp==='frog'&&plantsN(S)&&S.water>=35&&v.season<2&&(v.night||v.rain)&&count(S,'frog')<10){e.laid=1;spawn(S,'frog',0,{x0:R()});ev.push({k:'lay',e})}
      if(e.sp==='ffly'&&count(S,'ffly',0)<1&&count(S,'ffly')<8){e.laid=1;spawn(S,'ffly',0);ev.push({k:'lay',e})}
      if(e.sp==='dragon'&&plantsN(S)&&count(S,'dragon')<6){e.laid=1;spawn(S,'dragon',0,{plant:S.plants.findIndex(Boolean)});ev.push({k:'lay',e})}}
    if(e.sp==='frog'&&adult&&e.laid&&v.season===0&&v.dayIn===1&&!e.ly2){e.laid=0;e.ly2=S.day}
    /* 다람쥐 도토리 */
    if(e.sp==='squirrel'&&e.st===1){e.sleep=v.night||v.season===3;if(!e.sleep&&v.season===2&&S.ground>=1&&!e.carry&&R()<dtDay*8){S.ground-=1;e.carry=1;e.carryT=.03}
      if(e.carry){e.carryT-=dtDay;if(e.carryT<=0){e.carry=0;S.store=Math.min(8,S.store+1)}}}
    if(e.sp==='squirrel'&&e.st===0)e.sleep=v.night||v.season===3;
    if(e.sp==='frog'&&e.st===5){e.sleep=v.season===3;if(newDay||e.spot==null){e.spot=Math.floor(R()*3)}e.brown=e.spot===1&&!e.sleep}
    if(e.sp==='stag'&&e.st===3)e.hide=v.season===3||!v.night;
  }
  /* 찾아오기 (게임 속 1시간마다) */
  S._acc=(S._acc||0)+dtDay;if(S._acc>=1/24){S._acc=0;arrive(S,v,ev)}
  /* 다람쥐 새끼 */if(v.season===0&&v.dayIn===1&&count(S,'squirrel',1)&&!count(S,'squirrel',0)&&S.store>=2&&S._baby!==S.day&&count(S,'squirrel')<3){S._baby=S.day;spawn(S,'squirrel',0);mark(S,'squirrel',0);ev.push({k:'baby'})}
  return v}
function arrive(S,v,ev){const go=(sp,list)=>{for(const o of list){const e=spawn(S,sp,o.st,o);}mark(S,sp,list[0].st);if(!S.found[sp]){S.found[sp]=S.day;ev.push({k:'found',sp})}else ev.push({k:'arrive',sp})};
  const p=.35;
  if(v.season===1&&v.night&&S.leaf>=40&&!count(S,'beetle')&&R()<p)go('beetle',[{st:3,male:true},{st:3,male:false}]);
  if(v.season===1&&v.night&&S.log&&!count(S,'stag')&&R()<p)go('stag',[{st:3,male:true},{st:3,male:false}]);
  if(!v.night&&v.season!==3&&!count(S,'squirrel')&&R()<p)go('squirrel',[{st:1,male:true}]);
  if(v.season<2&&plantsN(S)&&S.water>=35&&(v.night||v.rain)&&!count(S,'frog')&&R()<p)go('frog',[{st:5,male:true},{st:5,male:false}]);
  if(v.season===1&&v.night&&S.water>=65&&S.snails>=3&&!count(S,'ffly')&&R()<p)go('ffly',[{st:3,male:true},{st:3,male:false},{st:3,male:true},{st:3,male:false}]);
  if(v.season===1&&!v.night&&plantsN(S)>=2&&S.water>=30&&!count(S,'dragon')&&R()<p)go('dragon',[{st:3,male:true},{st:3,male:false}])}
/* 관찰 */
function observe(S,e,v){const list=FACTS[e.sp];for(const f of list){if(S.facts[f.id])continue;if(f.c(e,v,S)){S.facts[f.id]=S.day;S.coins+=20;S.stats.obs++;return{fact:f,isNew:true}}}
  const next=list.find(f=>!S.facts[f.id]);return{fact:null,next}}
function factCount(S){return Object.keys(S.facts).length}
function totalFacts(){return ORDER.reduce((s,k)=>s+FACTS[k].length,0)}
function score(S){return factCount(S)*100+Object.keys(S.found).length*300+S.stamps.length*3000}
window.Sim={DAY_SEC,SEASON,FACTS,SPEC,ORDER,newState,env,step,observe,count,plantsN,flowersN,flies,factCount,totalFacts,score,mark,spawn,block};
})();
