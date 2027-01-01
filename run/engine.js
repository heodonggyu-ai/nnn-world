/* 달려라 NNN 거리 계산: 위치 신호 → 튀는 값 제거 → 거리·페이스 */
(function(g){
"use strict";
const R=6371000,rad=x=>x*Math.PI/180;
function meters(a,b){const dy=rad(b.lat-a.lat),dx=rad(b.lng-a.lng),s=Math.sin(dy/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dx/2)**2;return 2*R*Math.asin(Math.sqrt(s))}
const MAX_ACC=35,      // 이보다 부정확한 신호는 버림(m)
      MAX_V=9,         // 사람이 낼 수 없는 순간 속도(m/s)
      STEP=8,          // 이만큼 움직여야 거리로 인정(m)
      GAP=30;          // 신호가 이만큼 끊기면 '끊김'으로 표시(초)
class Tracker{
  constructor(s){Object.assign(this,{dist:0,moved:0,acc:null,last:null,anchor:null,k:null,path:[],splits:[],gaps:0,gapM:0,hist:[],fastSec:0,bad:0},s||{})}
  /* 멈췄다 다시 뛸 때: 쉬는 동안 옮겨 간 거리는 더하지 않음 */
  breakLine(){this.last=null;this.anchor=null;this.k=null;this.hist=[]}
  /* p:{lat,lng,acc,t(ms)}, sec: 지금까지 달린 시간(초) */
  add(p,sec){
    this.acc=p.acc;
    if(!(p.acc<=MAX_ACC))return false;
    if(!this.k){this.k={lat:p.lat,lng:p.lng,v:p.acc*p.acc,t:p.t};this.anchor={lat:p.lat,lng:p.lng,t:p.t,sec};this.last=p;this.path.push([+p.lat.toFixed(5),+p.lng.toFixed(5),1]);this.hist=[[sec,this.dist]];return true}
    const dt=(p.t-this.k.t)/1000;if(dt<=0)return false;
    const jump=meters(this.k,p);
    if(jump/dt>MAX_V&&jump>p.acc+15){                       // 순간이동한 신호
      if(++this.bad<6)return false;
      this.bad=0;this.breakLine();return this.add(p,sec)}   // 계속 그 자리면 새 위치로 인정하되 거리는 안 더함
    this.bad=0;
    const gap=dt>GAP;
    this.k.v+=dt*9;const w=gap?1:this.k.v/(this.k.v+p.acc*p.acc);
    this.k.lat+=w*(p.lat-this.k.lat);this.k.lng+=w*(p.lng-this.k.lng);this.k.v*=(1-w);if(gap)this.k.v=p.acc*p.acc;this.k.t=p.t;
    const d=meters(this.anchor,this.k);
    if(d>=Math.max(STEP,p.acc*.6)){
      const ds=Math.max(.5,(p.t-this.anchor.t)/1000);
      if(gap){this.gaps++;this.gapM+=d}
      if(d/ds>6.4)this.fastSec+=ds;                          // 시속 23km 넘게 → 차·자전거 의심
      const from=this.dist,sec0=this.anchor.sec;this.dist+=d;
      for(let km=Math.floor(from/1000)+1;km*1000<=this.dist;km++)this.splits.push(Math.round(sec0+(sec-sec0)*(km*1000-from)/d));
      this.anchor={lat:this.k.lat,lng:this.k.lng,t:p.t,sec};
      this.path.push([+this.k.lat.toFixed(5),+this.k.lng.toFixed(5)]);
    }
    this.hist.push([sec,this.dist]);while(this.hist.length>2&&sec-this.hist[0][0]>45)this.hist.shift();
    return true}
  /* 최근 45초 페이스(1km당 초). 멈춰 있으면 null */
  nowPace(){const h=this.hist;if(h.length<2)return null;const a=h[0],b=h[h.length-1],m=b[1]-a[1],s=b[0]-a[0];return s>=12&&m>=15?s/m*1000:null}
  odd(sec){return this.dist>300&&(sec/this.dist*1000<160||this.fastSec>60)}
}
g.RunEngine={Tracker,meters};
if(typeof module!=='undefined')module.exports=g.RunEngine;
})(typeof window!=='undefined'?window:globalThis);
