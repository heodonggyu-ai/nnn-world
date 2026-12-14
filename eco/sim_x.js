/* 생태 여권 — 탐험 나라(아프리카·아마존·극지방) 시뮬레이션: 시간·계절·날씨만 (Sim과 같은 사용법) */
(function(){
const REG=(()=>{try{return localStorage.getItem('nnneco_region')||'kr'}catch(e){return'kr'}})();
const DAY_SEC=300;
const SEASONS={bd:['봄','여름','가을','겨울'],hl:['봄','여름','가을','겨울'],dz:['봄','여름','가을','겨울'],gc:['봄','여름','가을','겨울'],a51:['봄','여름','가을','겨울'],af:['건기','건기','우기','우기'],am:['우기','우기','건기','건기'],po:['겨울','겨울','여름','여름'],sa:['서늘한 철','서늘한 철','더운 철','더운 철'],ga:['따뜻한 철','따뜻한 철','서늘한 철','서늘한 철'],hi:['봄','여름','가을','겨울'],mg:['건기','건기','우기','우기'],mn:['봄','여름','가을','겨울'],bo:['우기','우기','건기','건기'],ys:['봄','여름','가을','겨울'],cr:['우기','우기','건기','건기']};
const SEASON=SEASONS[REG]||['봄','여름','가을','겨울'];
const FACTS={},SPEC={},ORDER=[];
function newState(){return{v:1,region:REG,day:6,tod:.1,coins:60,leaf:40,water:60,grass:40,snails:0,plants:[0,0,0,0],flowers:[0,0,0,0,0,0],log:0,ground:0,store:0,ents:[],facts:{},seen:{},found:{},stamps:[],weather:{d:-1,a:-1,b:-1},last:Date.now(),nid:1,intro:1,daily:2,cool:{leaf:0,water:0,grass:0},stats:{obs:0}}}
function env(S){const t=S.tod;const season=Math.floor(S.day/3)%4;const w=S.weather;let rain=0,rainSoon=false;
  if(w.d===S.day&&w.a>=0){if(t>=w.a&&t<w.b)rain=Math.min(1,(t-w.a)/.01,(w.b-t)/.01);if(t>=w.a-.07&&t<w.a)rainSoon=true}
  const polarNight=REG==='po'&&season<2;const night=polarNight?(t>=.5||t<.08):(t>=.67||t<.03);
  return{tod:t,night,dawn:t<.08,season,seasonName:SEASON[season],rain,rainSoon,dayIn:S.day%3+1,year:Math.floor(S.day/12)+1}}
const R=()=>Math.random();
function count(){return 0}function mark(){}function spawn(){return null}function block(){return null}
function plantsN(S){return S.plants.filter(Boolean).length}function flowersN(S){return S.flowers.filter(Boolean).length}
function step(S,dtDay,ev){S.tod+=dtDay;let newDay=false;if(S.tod>=1){S.tod-=1;S.day++;newDay=true}const v=env(S);
  if(newDay){const ch={af:[.05,.05,.45,.45],am:[.55,.55,.3,.3],po:[.1,.1,.15,.15]}[REG]||[.2,.2,.2,.2];if(R()<ch[v.season]){const a=.12+R()*.6;S.weather={d:S.day,a,b:a+.1+R()*.06}}else S.weather={d:S.day,a:-1,b:-1};S.daily=(S.daily||0)+1;ev.push({k:'day',v})}
  S.water=Math.max(30,Math.min(100,(S.water||60)+dtDay*(v.rain?10:-2)));S.leaf=Math.max(30,S.leaf||40);S.grass=Math.max(30,S.grass||40)}
function observe(){return{fact:null,next:null}}
function factCount(S){const W=window.WILD;if(!W||!S.wild)return 0;return Object.keys(S.wild.facts||{}).length+Object.keys((S.flora||{}).facts||{}).length}
function totalFacts(){const W=window.WILD;if(!W)return 1;return W.animals.reduce((a,o)=>a+o.f.length,0)+W.plants.reduce((a,o)=>a+o.f.length,0)}
function score(S){return factCount(S)*100+Object.keys((S.wild||{}).found||{}).length*300+Object.keys(S.regDone||{}).length*2000}
window.SimX={DAY_SEC,SEASON,FACTS,SPEC,ORDER,newState,env,step,observe,count,plantsN,flowersN,factCount,totalFacts,score,mark,spawn,block};
})();
