/* 생태 여권 — 종이 오림 그림 재료 (게임 화면: 종이, 관찰 일지: 색연필) */
(function(){
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function blob(cx,cy,rx,ry,seed,amp,n){const r=rng(seed);n=n||22;const ph=[r()*6,r()*6];const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const k=1+amp*(Math.sin(a*3+ph[0])*.5+Math.sin(a*5+ph[1])*.3+(r()-.5)*.4);pts.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}return pts}
function smooth(c,pts){c.beginPath();const n=pts.length;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n];const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(!i)c.moveTo(mx,my);else c.quadraticCurveTo(p[0],p[1],mx,my)}const p=pts[0],q=pts[1];c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);c.closePath()}
function shade(hex,k){if(!hex.startsWith('#'))return hex;const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,v*k))|0;return`rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`}
const P={sky:'#bfe3ef',sky2:'#f6ecd2',sun:'#ffcf5c',cloud:'#fffaf0',hill1:'#9cc8a4',hill2:'#7bb38a',grass:'#7cbf5a',grass2:'#5fa646',soil1:'#a0714a',soil2:'#865b39',soil3:'#6e4a2f',litter:'#c48a4e',trunk:'#8a5a36',trunk2:'#6e4428',canopy:'#4f9a55',canopy2:'#6cb563',water:'#7cc4d6',water2:'#5aa8c4',reed:'#6aa84f',beetle:'#5b3622',beetle2:'#3f2416',grub:'#f4e6c8',grubhead:'#c47a3a',frog:'#79c24a',frogb:'#a98a5a',belly:'#f3f0d2',tad:'#4a4038',drag:'#3fae7a',dragb:'#5aa9e6',dragn:'#7a6a48',wing:'rgba(255,255,255,.62)',squir:'#d99055',squir2:'#7a4a2a',squir3:'#f6dcb8',acorn:'#b9773a',cap:'#7a5230',flower:'#ff8fa3',flower2:'#ffe07a',ink:'#3a2a1f',blush:'#ff9e9e',paper:'#f3ead6',pad:'#5fae5a',stag:'#3b2a22',ffly:'#2a2422',ffor:'#ff8a4a',glow:'#fff27a',snail:'#4a3a30',moss:'#7fae4f',rock:'#9a9088',log:'#7a5a3e',login:'#d6b07a',egg:'#fff6d8',owl:'#a87a4e',owl2:'#f2dcb4'};
function makeStyle(c,k){const hr=rng(99);const cw=c.canvas.width,ch=c.canvas.height;
  return{P,c,k,
    fill(path,col,o){o=o||{};const fc=P[col]||col;
      if(k===0){path();c.fillStyle=fc;c.fill();if(o.edge!==false){c.save();path();c.clip();c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=2.4;c.translate(-1,-1);path();c.stroke();c.restore()}}
      else{path();c.fillStyle=fc;c.globalAlpha=.8;c.fill();c.globalAlpha=1;c.save();path();c.clip();c.strokeStyle=shade(fc,.72);c.globalAlpha=.42;c.lineWidth=1;for(let d=-ch;d<cw+ch;d+=4){c.beginPath();c.moveTo(d,0);c.lineTo(d+ch*.9,ch+hr()*2);c.stroke()}c.restore();c.globalAlpha=1;
        if(o.line!==false)for(let j=0;j<2;j++){c.save();c.translate((hr()-.5)*1.2,(hr()-.5)*1.2);path();c.strokeStyle=P.ink;c.globalAlpha=j?.3:.75;c.lineWidth=j?.9:1.3;c.stroke();c.restore()}c.globalAlpha=1}},
    line(path,w,col){c.save();path();c.strokeStyle=col?(P[col]||col):P.ink;c.lineWidth=w||2;c.lineCap='round';c.lineJoin='round';if(k===1){c.globalAlpha=.85}c.stroke();c.restore()},
    dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col?(P[col]||col):P.ink;c.fill()}}}
function eye(S,x,y,s){S.dot(x,y,2.4*s);S.dot(x+.8*s,y-.9*s,.85*s,'#fff')}
function leaf(c,s){c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.7,s,0);c.quadraticCurveTo(0,s*.7,-s,0);c.closePath()}

/* ---------- 생물 그림 (가운데 기준) ---------- */
const D={};
D.beetle=(S,x,y,s,o)=>{const c=S.c;o=o||{};const male=o.male!==false;
  for(const d of [-1,1])for(const l of [-9,0,9])S.line(()=>{c.beginPath();c.moveTo(x+l*s,y+d*7*s);c.lineTo(x+(l+(l>0?5:l<0?-5:0))*s,y+d*17*s);c.lineTo(x+(l+(l>0?9:l<0?-9:2))*s,y+d*21*s)},2.2*s);
  S.fill(()=>{c.beginPath();c.ellipse(x-6*s,y,20*s,13.5*s,0,0,7)},'beetle');S.line(()=>{c.beginPath();c.moveTo(x-26*s,y);c.lineTo(x+12*s,y)},1.3*s,'rgba(255,255,255,.35)');
  S.fill(()=>{c.beginPath();c.ellipse(x+15*s,y,8.5*s,9.5*s,0,0,7)},'beetle2');
  if(male){S.fill(()=>{c.beginPath();c.moveTo(x+20*s,y-3*s);c.quadraticCurveTo(x+42*s,y-3*s,x+45*s,y-17*s);c.lineTo(x+48*s,y-19*s);c.quadraticCurveTo(x+44*s,y-1*s,x+24*s,y+3*s);c.closePath()},'beetle2');S.fill(()=>{c.beginPath();c.moveTo(x+12*s,y-7*s);c.quadraticCurveTo(x+22*s,y-14*s,x+27*s,y-11*s);c.quadraticCurveTo(x+20*s,y-8*s,x+16*s,y-4*s);c.closePath()},'beetle2')}
  S.fill(()=>{c.beginPath();c.ellipse(x-10*s,y-5*s,9*s,3*s,-.1,0,7)},'rgba(255,255,255,.22)',{edge:false});eye(S,x+19*s,y-4*s,s*.9)};
D.stag=(S,x,y,s,o)=>{const c=S.c;o=o||{};const male=o.male!==false;
  for(const d of [-1,1])for(const l of [-9,0,9])S.line(()=>{c.beginPath();c.moveTo(x+l*s,y+d*6*s);c.lineTo(x+(l+(l>0?5:l<0?-5:0))*s,y+d*16*s);c.lineTo(x+(l+(l>0?9:l<0?-9:2))*s,y+d*20*s)},2*s);
  S.fill(()=>{c.beginPath();c.ellipse(x-7*s,y,19*s,11*s,0,0,7)},'stag');S.fill(()=>{c.beginPath();c.ellipse(x+13*s,y,8*s,8*s,0,0,7)},'stag');S.fill(()=>{c.beginPath();c.ellipse(x+24*s,y,6*s,8*s,0,0,7)},'stag');
  if(male)for(const d of [-1,1])S.fill(()=>{c.beginPath();c.moveTo(x+28*s,y+d*4*s);c.quadraticCurveTo(x+44*s,y+d*10*s,x+48*s,y+d*2*s);c.lineTo(x+44*s,y+d*1*s);c.quadraticCurveTo(x+40*s,y+d*6*s,x+29*s,y+d*1*s);c.closePath()},'stag');
  S.line(()=>{c.beginPath();c.moveTo(x-25*s,y);c.lineTo(x+5*s,y)},1.2*s,'rgba(255,255,255,.3)');eye(S,x+27*s,y-5*s,s*.8)};
D.grub=(S,x,y,s,o)=>{const c=S.c;o=o||{};c.save();c.translate(x,y);c.rotate(o.rot||0);
  S.fill(()=>{c.beginPath();c.arc(0,0,22*s,-.4,Math.PI*1.25);c.arc(-2*s,2*s,9*s,Math.PI*1.25,-.4,true);c.closePath()},o.stag?'#fbe9b8':'grub');
  for(let i=0;i<6;i++){const a=-.2+i*.55;S.line(()=>{c.beginPath();c.arc(0,0,22*s,a,a+.02);c.lineTo(Math.cos(a)*11*s,Math.sin(a)*11*s)},1*s,'rgba(160,120,80,.55)')}
  S.fill(()=>{c.beginPath();c.arc(18*s,-12*s,8*s,0,7)},o.stag?'#e89a3a':'grubhead');S.dot(21*s,-14*s,1.6*s);S.dot(15*s,-7*s,1.7*s,'blush');c.restore()};
D.pupa=(S,x,y,s,o)=>{const c=S.c;o=o||{};if(o.room!==false)S.fill(()=>{c.beginPath();c.ellipse(x,y,32*s,22*s,.15,0,7)},'soil3');S.fill(()=>{c.beginPath();c.ellipse(x,y,22*s,13*s,.2,0,7)},o.col||'litter');
  S.line(()=>{c.beginPath();for(let i=-2;i<=2;i++){c.moveTo(x+i*7*s,y-11*s);c.lineTo(x+i*7*s+2*s,y+11*s)}},1*s,'rgba(110,70,35,.5)');if(o.horn)S.fill(()=>{c.beginPath();c.moveTo(x+14*s,y-4*s);c.quadraticCurveTo(x+28*s,y-10*s,x+26*s,y-18*s);c.lineTo(x+18*s,y-6*s);c.closePath()},o.col||'litter');S.dot(x+15*s,y-2*s,1.6*s)};
D.eggs=(S,x,y,s,o)=>{const c=S.c;o=o||{};const n=o.n||5;const r=rng(o.seed||3);for(let i=0;i<n;i++){const ex=x+(r()-.5)*26*s,ey=y+(r()-.5)*14*s;S.fill(()=>{c.beginPath();c.ellipse(ex,ey,5*s,4.2*s,0,0,7)},o.col||'egg');S.dot(ex-1.3*s,ey-1.2*s,1.1*s,'#fff')}};
D.frogEggs=(S,x,y,s)=>{const c=S.c;S.fill(()=>smooth(c,blob(x,y,30*s,20*s,11,.12)),'rgba(230,245,240,.85)');const r=rng(5);for(let i=0;i<22;i++){const a=r()*6.28,d=r();S.fill(()=>{c.beginPath();c.arc(x+Math.cos(a)*24*s*d,y+Math.sin(a)*15*s*d,4.4*s,0,7)},'rgba(255,255,255,.7)',{edge:false});S.dot(x+Math.cos(a)*24*s*d,y+Math.sin(a)*15*s*d,1.9*s,'#2a2422')}};
D.frog=(S,x,y,s,o)=>{const c=S.c;o=o||{};const col=o.brown?'frogb':'frog';
  S.fill(()=>smooth(c,blob(x,y,26*s,18*s,51,.05,18)),col);S.fill(()=>{c.beginPath();c.ellipse(x,y+6*s,16*s,9*s,0,0,7)},'belly');
  for(const d of [-1,1]){S.fill(()=>{c.beginPath();c.arc(x+d*12*s,y-15*s,8*s,0,7)},col);S.fill(()=>{c.beginPath();c.arc(x+d*12*s,y-15*s,5.5*s,0,7)},'#fff');if(o.sleep)S.line(()=>{c.beginPath();c.arc(x+d*12*s,y-15*s,3.5*s,.2,Math.PI-.2)},1.6*s);else S.dot(x+d*12*s+1*s,y-15*s,3*s)}
  S.dot(x-17*s,y-3*s,2.6*s,'blush');S.dot(x+17*s,y-3*s,2.6*s,'blush');
  if(o.croak){S.fill(()=>{c.beginPath();c.arc(x,y+2*s,11*s,0,7)},'#f8f3c8')}else S.line(()=>{c.beginPath();c.arc(x,y-6*s,5*s,.3,Math.PI-.3)},1.6*s);
  for(const d of [-1,1]){S.fill(()=>{c.beginPath();c.ellipse(x+d*22*s,y+14*s,8*s,4*s,0,0,7)},col);for(const t of [-4,0,4])S.dot(x+d*(27+t*.4)*s,y+(16+Math.abs(t)*.3)*s,1.6*s,shade(P[col],1.3))}};
D.tad=(S,x,y,s,o)=>{const c=S.c;o=o||{};const st=o.st||0;
  const tl=st>=2?.5:1;S.fill(()=>{c.beginPath();c.moveTo(x+6*s,y-3*s);c.quadraticCurveTo(x+(20*tl+6)*s,y+(o.wig||0)*s-6*s,x+(34*tl+6)*s,y+(o.wig||0)*1.6*s);c.quadraticCurveTo(x+(20*tl+6)*s,y+(o.wig||0)*s+6*s,x+6*s,y+3*s);c.closePath()},'#7a6a5a');
  if(st>=1)for(const d of [-1,1])S.line(()=>{c.beginPath();c.moveTo(x+5*s,y+d*4*s);c.lineTo(x+11*s,y+d*10*s);c.lineTo(x+16*s,y+d*10*s)},2.2*s,st>=3?'frog':'tad');
  if(st>=2)for(const d of [-1,1])S.line(()=>{c.beginPath();c.moveTo(x-5*s,y+d*5*s);c.lineTo(x-9*s,y+d*10*s)},2*s,st>=3?'frog':'tad');
  S.fill(()=>{c.beginPath();c.ellipse(x,y,11*s,8.5*s,0,0,7)},st>=3?'frog':'tad');eye(S,x-5*s,y-2.5*s,s*.75);if(st>=2)eye(S,x-5*s,y+2.5*s,s*.75)};
D.squirrel=(S,x,y,s,o)=>{const c=S.c;o=o||{};
  if(o.sleep){S.fill(()=>smooth(c,blob(x,y,26*s,18*s,62,.05,16)),'squir');S.fill(()=>{c.beginPath();c.moveTo(x-26*s,y);c.bezierCurveTo(x-30*s,y-26*s,x+20*s,y-30*s,x+22*s,y-8*s);c.bezierCurveTo(x+8*s,y-18*s,x-14*s,y-16*s,x-26*s,y);c.closePath()},'squir');
    S.line(()=>{c.beginPath();for(const d of [-5,0,5]){c.moveTo(x-16*s,y+d*s-2*s);c.quadraticCurveTo(x,y+d*s-6*s,x+12*s,y+d*s-3*s)}},1.6*s,'squir2');S.line(()=>{c.beginPath();c.arc(x+14*s,y+2*s,2.5*s,.2,Math.PI-.2)},1.5*s);S.dot(x+16*s,y+7*s,2.2*s,'blush');return}
  S.fill(()=>{c.beginPath();c.moveTo(x-12*s,y+10*s);c.bezierCurveTo(x-50*s,y,x-44*s,y-48*s,x-22*s,y-44*s);c.bezierCurveTo(x-30*s,y-30*s,x-28*s,y-6*s,x-4*s,y+6*s);c.closePath()},'squir');
  S.fill(()=>smooth(c,blob(x,y,15*s,13*s,61,.04,14)),'squir');S.fill(()=>{c.beginPath();c.ellipse(x+3*s,y+4*s,8*s,7*s,0,0,7)},'squir3');S.fill(()=>{c.beginPath();c.arc(x+12*s,y-12*s,11*s,0,7)},'squir');
  S.fill(()=>{c.beginPath();c.moveTo(x+6*s,y-20*s);c.lineTo(x+8*s,y-30*s);c.lineTo(x+13*s,y-21*s);c.closePath()},'squir');
  S.line(()=>{c.beginPath();for(const d of [-6,-3,0,3,6]){c.moveTo(x-11*s,y+d*.8*s-4*s);c.quadraticCurveTo(x-1*s,y+d*.8*s-10*s,x+7*s,y+d*.8*s-6*s)}},1.3*s,'squir2');
  S.line(()=>{c.beginPath();c.moveTo(x+12*s,y-15*s);c.lineTo(x+20*s,y-13*s)},1.2*s,'squir2');eye(S,x+15*s,y-13*s,s);
  if(o.cheek){S.fill(()=>{c.beginPath();c.arc(x+17*s,y-6*s,6.5*s,0,7)},'squir');S.dot(x+20*s,y-6*s,2.4*s,'blush')}else S.dot(x+17*s,y-8*s,2.2*s,'blush');
  if(o.acorn)D.acorn(S,x+24*s,y-2*s,.8*s)};
D.acorn=(S,x,y,s)=>{const c=S.c;S.fill(()=>{c.beginPath();c.ellipse(x,y+5*s,7*s,9*s,0,0,7)},'acorn');S.fill(()=>{c.beginPath();c.ellipse(x,y-2*s,9*s,5.5*s,0,Math.PI,0);c.lineTo(x+9*s,y-1*s);c.lineTo(x-9*s,y-1*s);c.closePath()},'cap');S.line(()=>{c.beginPath();c.moveTo(x,y-7*s);c.lineTo(x+2*s,y-11*s)},1.5*s)};
D.ffly=(S,x,y,s,o)=>{const c=S.c;o=o||{};if(o.glow){const g=c.createRadialGradient(x-14*s,y,1,x-14*s,y,22*s);g.addColorStop(0,'rgba(255,250,150,.95)');g.addColorStop(1,'rgba(255,250,150,0)');c.fillStyle=g;c.beginPath();c.arc(x-14*s,y,22*s,0,7);c.fill()}
  for(const d of [-1,1])S.line(()=>{c.beginPath();c.moveTo(x,y+d*4*s);c.lineTo(x+3*s,y+d*11*s)},1.5*s);
  S.fill(()=>{c.beginPath();c.ellipse(x-6*s,y,14*s,6*s,0,0,7)},'ffly');S.fill(()=>{c.beginPath();c.ellipse(x-16*s,y,6*s,5*s,0,0,7)},o.glow?'glow':'#e8e2a8');
  S.fill(()=>{c.beginPath();c.ellipse(x+8*s,y,5*s,6*s,0,0,7)},'ffor');S.dot(x+8*s,y,1.6*s,'#2a2422');S.fill(()=>{c.beginPath();c.arc(x+14*s,y,3.5*s,0,7)},'ffly');S.dot(x+15*s,y-1*s,1.2*s,'#fff');
  if(o.fly)for(const d of [-1,1])S.fill(()=>{c.beginPath();c.ellipse(x-2*s,y+d*9*s,12*s,4*s,d*.3,0,7)},'wing')};
D.fflyLarva=(S,x,y,s)=>{const c=S.c;for(let i=0;i<7;i++){const xx=x-18*s+i*6*s;S.fill(()=>{c.beginPath();c.ellipse(xx,y,4.6*s*(1-i*.04),5*s*(1-Math.abs(i-3)*.06),0,0,7)},'#4a3e36');S.dot(xx,y-3*s,1*s,'#f8f0a0')}S.dot(x+20*s,y,3*s,'#2a2422');for(const d of [-1,1])for(const l of [-6,0,6])S.line(()=>{c.beginPath();c.moveTo(x+l*s,y+d*4*s);c.lineTo(x+l*s+2*s,y+d*8*s)},1.2*s)};
D.dragon=(S,x,y,s,o)=>{const c=S.c;o=o||{};const pale=o.pale;
  for(const [dx,dy,a] of [[-4,-1,-.45],[-4,1,.45],[6,-1,-.28],[6,1,.28]])S.fill(()=>{c.beginPath();c.ellipse(x+dx*s,y+(dy<0?-16:16)*s,26*s*(o.fold?.4:1),7*s,a+(o.fold?dy*1.1:0),0,7)},pale?'rgba(255,255,255,.4)':'wing');
  S.line(()=>{c.beginPath();for(const dy of [-1,1]){c.moveTo(x-2*s,y+dy*3*s);c.lineTo(x-24*s,y+dy*18*s);c.moveTo(x+6*s,y+dy*3*s);c.lineTo(x+28*s,y+dy*18*s)}},.8*s,'rgba(80,90,90,.5)');
  S.fill(()=>{c.beginPath();c.ellipse(x+14*s,y,8*s,6*s,0,0,7)},pale?'#cfe8d8':'drag');S.fill(()=>{c.beginPath();c.moveTo(x+6*s,y-3*s);c.lineTo(x-58*s,y-1.5*s);c.lineTo(x-58*s,y+1.5*s);c.lineTo(x+6*s,y+3*s);c.closePath()},pale?'#d8e8f0':'dragb');
  if(!pale)S.line(()=>{c.beginPath();for(let i=1;i<7;i++){c.moveTo(x+6*s-i*9*s,y-2.5*s);c.lineTo(x+6*s-i*9*s,y+2.5*s)}},1*s,'rgba(40,60,90,.5)');
  S.fill(()=>{c.beginPath();c.arc(x+22*s,y,6.5*s,0,7)},pale?'#cfe8d8':'drag');eye(S,x+24*s,y-2*s,s*.8)};
D.nymph=(S,x,y,s)=>{const c=S.c;for(const d of [-1,1])for(const l of [-4,4,12])S.line(()=>{c.beginPath();c.moveTo(x+l*s,y+d*5*s);c.lineTo(x+(l+4)*s,y+d*13*s);c.lineTo(x+(l+8)*s,y+d*15*s)},1.8*s,'dragn');
  S.fill(()=>{c.beginPath();c.moveTo(x+14*s,y-6*s);c.lineTo(x-26*s,y-4*s);c.quadraticCurveTo(x-34*s,y,x-26*s,y+4*s);c.lineTo(x+14*s,y+6*s);c.closePath()},'dragn');
  S.line(()=>{c.beginPath();for(let i=1;i<6;i++){c.moveTo(x+12*s-i*7*s,y-4.5*s);c.lineTo(x+12*s-i*7*s,y+4.5*s)}},1*s,'rgba(60,45,25,.5)');
  S.fill(()=>{c.beginPath();c.ellipse(x+18*s,y,7*s,8*s,0,0,7)},'dragn');for(const d of [-1,1]){S.fill(()=>{c.beginPath();c.arc(x+21*s,y+d*5*s,4*s,0,7)},'#a89868');S.dot(x+22*s,y+d*5*s,1.6*s)}};
D.exuvia=(S,x,y,s)=>{const c=S.c;S.fill(()=>{c.beginPath();c.moveTo(x+14*s,y-6*s);c.lineTo(x-26*s,y-4*s);c.quadraticCurveTo(x-34*s,y,x-26*s,y+4*s);c.lineTo(x+14*s,y+6*s);c.closePath()},'rgba(200,180,130,.75)');S.fill(()=>{c.beginPath();c.ellipse(x+18*s,y,7*s,8*s,0,0,7)},'rgba(200,180,130,.75)')};
D.snail=(S,x,y,s)=>{const c=S.c;S.fill(()=>{c.beginPath();c.ellipse(x+2*s,y+4*s,12*s,4*s,0,0,7)},'#8a7a6a');S.fill(()=>{c.beginPath();c.moveTo(x-10*s,y+3*s);c.lineTo(x+6*s,y-16*s);c.lineTo(x+10*s,y+3*s);c.closePath()},'snail');S.line(()=>{c.beginPath();for(const t of [.35,.6,.82]){c.moveTo(x-10*s+20*s*(1-t)*.3+t*0,y+3*s-19*s*t*.9);c.lineTo(x+10*s-4*s*t,y+3*s-19*s*t*.9)}},1*s,'rgba(255,255,255,.35)');eye(S,x+13*s,y+1*s,s*.6)};
D.notes=(S,x,y,s)=>{const c=S.c;for(const [dx,dy] of [[0,0],[14,-10]]){S.dot(x+dx*s,y+dy*s,4*s,'#ffffff');S.line(()=>{c.beginPath();c.moveTo(x+dx*s+3.5*s,y+dy*s);c.lineTo(x+dx*s+3.5*s,y+dy*s-14*s);c.lineTo(x+dx*s+9*s,y+dy*s-11*s)},2*s,'#ffffff')}};
D.zzz=(S,x,y,s)=>{const c=S.c;c.font=`bold ${12*s}px sans-serif`;c.fillStyle='#fff';c.fillText('z',x,y);c.font=`bold ${9*s}px sans-serif`;c.fillText('z',x+9*s,y-8*s)};
D.owl=(S,x,y,s,o)=>{const c=S.c;o=o||{};S.fill(()=>smooth(c,blob(x,y+4*s,30*s,34*s,81,.03,18)),'owl');S.fill(()=>{c.beginPath();c.ellipse(x,y+12*s,18*s,20*s,0,0,7)},'owl2');
  S.line(()=>{c.beginPath();for(let i=0;i<3;i++){c.moveTo(x-8*s+i*8*s,y+8*s);c.lineTo(x-6*s+i*8*s,y+11*s);c.lineTo(x-4*s+i*8*s,y+8*s)}},1.3*s,'owl');
  for(const d of [-1,1]){S.fill(()=>{c.beginPath();c.moveTo(x+d*16*s,y-24*s);c.lineTo(x+d*26*s,y-38*s);c.lineTo(x+d*24*s,y-20*s);c.closePath()},'owl');S.fill(()=>{c.beginPath();c.arc(x+d*12*s,y-12*s,10*s,0,7)},'#fff');S.line(()=>{c.beginPath();c.arc(x+d*12*s,y-12*s,10.5*s,0,7)},2*s,'#5a4632');if(o.blink)S.line(()=>{c.beginPath();c.arc(x+d*12*s,y-12*s,4*s,.2,Math.PI-.2)},1.8*s);else{S.dot(x+d*12*s,y-11*s,4.5*s);S.dot(x+d*12*s+1.4*s,y-12.5*s,1.5*s,'#fff')}}
  S.line(()=>{c.beginPath();c.moveTo(x-2*s,y-12*s);c.lineTo(x+2*s,y-12*s)},2*s,'#5a4632');S.fill(()=>{c.beginPath();c.moveTo(x-4*s,y-4*s);c.lineTo(x+4*s,y-4*s);c.lineTo(x,y+3*s);c.closePath()},'#f0a63a');
  S.dot(x-22*s,y-2*s,3*s,'blush');S.dot(x+22*s,y-2*s,3*s,'blush');
  S.fill(()=>{c.beginPath();c.ellipse(x,y-30*s,24*s,7*s,0,0,7)},'#d9c08f');S.fill(()=>{c.beginPath();c.ellipse(x,y-33*s,15*s,11*s,0,Math.PI,0);c.closePath()},'#e8d4a4');S.fill(()=>{c.beginPath();c.rect(x-15*s,y-34*s,30*s,3*s)},'#a0714a')};
D.flower=(S,x,y,h,col)=>{const c=S.c;S.line(()=>{c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x-4,y+h/2,x,y)},2.4,'grass2');S.fill(()=>{c.beginPath();c.ellipse(x+5,y+h*.55,6,3,.5,0,7)},'grass');for(let i=0;i<5;i++){const a=i/5*6.28;S.fill(()=>{c.beginPath();c.ellipse(x+Math.cos(a)*7,y+Math.sin(a)*7,6,4,a,0,7)},col||'flower')}S.dot(x,y,4,'flower2')};
D.butterfly=(S,x,y,s)=>{const c=S.c;for(const d of [-1,1]){S.fill(()=>{c.beginPath();c.ellipse(x+d*9*s,y-5*s,10*s,8*s,d*.4,0,7)},'#fff');S.fill(()=>{c.beginPath();c.ellipse(x+d*7*s,y+6*s,6*s,5*s,d*.3,0,7)},'#fff');S.dot(x+d*10*s,y-6*s,2*s)}S.line(()=>{c.beginPath();c.moveTo(x,y-8*s);c.lineTo(x,y+8*s)},2.2*s)};
D.reed=(S,x,y,h)=>{const c=S.c;S.line(()=>{c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x+6,y+h*.5,x,y+30)},5,'reed');S.fill(()=>{c.beginPath();c.ellipse(x+6,y+h*.6,12,3,-.6,0,7)},'reed');S.fill(()=>{c.beginPath();c.ellipse(x,y+30,7,24,0,0,7)},'trunk2');S.line(()=>{c.beginPath();c.moveTo(x,y+6);c.lineTo(x,y)},2,'reed')};

/* 그림 목록: key → [캔버스 폭, 높이, 그리기] */
const ART={
  beetleM:[110,60,(S)=>D.beetle(S,52,32,1.05)],beetleF:[90,60,(S)=>D.beetle(S,46,30,1,{male:false})],
  beetleBury:[90,40,(S,c)=>{D.beetle(S,46,26,.8);const r=rng(4);for(let i=0;i<14;i++){const x=10+r()*70,y=22+r()*16;S.fill(()=>{c.save();c.translate(x,y);c.rotate(r()*3);leaf(c,9);c.restore()},['litter','acorn','soil1'][i%3])}}],
  beetleEggs:[60,40,(S)=>D.eggs(S,30,20,1.1,{n:5})],beetleLarva:[70,60,(S)=>D.grub(S,30,34,1.1)],beetlePupa:[90,60,(S)=>D.pupa(S,44,30,1,{horn:1})],
  stagM:[120,60,(S)=>D.stag(S,58,32,1)],stagF:[90,60,(S)=>D.stag(S,48,30,.95,{male:false})],stagEggs:[60,40,(S)=>D.eggs(S,30,20,1,{n:4,col:'#fff2c0'})],stagLarva:[70,60,(S)=>D.grub(S,30,34,1,{stag:1})],stagPupa:[90,60,(S)=>D.pupa(S,44,30,1,{col:'#e8b878'})],
  squirrel:[110,90,(S)=>D.squirrel(S,62,60,1.3)],squirrelAcorn:[120,90,(S)=>D.squirrel(S,62,60,1.3,{cheek:1,acorn:1})],squirrelSleep:[90,60,(S)=>D.squirrel(S,44,36,1.2,{sleep:1})],squirrelBaby:[80,64,(S)=>D.squirrel(S,46,44,.8)],
  frogEggs:[80,56,(S)=>D.frogEggs(S,40,28,1)],tad0:[70,40,(S)=>D.tad(S,16,20,1,{st:0})],tad1:[70,40,(S)=>D.tad(S,16,20,1,{st:1})],tad2:[70,40,(S)=>D.tad(S,16,20,1,{st:2})],
  froglet:[70,60,(S,c)=>{D.frog(S,34,32,.85);S.fill(()=>{c.beginPath();c.moveTo(14,40);c.quadraticCurveTo(2,44,4,52);c.quadraticCurveTo(10,46,18,44);c.closePath()},'frog')}],
  frog:[80,70,(S)=>D.frog(S,40,44,1.2)],frogBrown:[80,70,(S)=>D.frog(S,40,44,1.2,{brown:1})],frogSleep:[80,70,(S)=>D.frog(S,40,44,1.1,{sleep:1,brown:1})],frogCroak:[80,70,(S)=>D.frog(S,40,44,1.2,{croak:1})],
  fflyEggs:[50,30,(S)=>D.eggs(S,25,15,.6,{n:7,col:'#fff7a0'})],fflyLarva:[70,30,(S)=>D.fflyLarva(S,32,15,1.2)],fflyPupa:[70,50,(S)=>D.pupa(S,34,25,.8,{col:'#f8ecb0'})],
  fflyRest:[60,36,(S)=>D.ffly(S,30,18,1)],fflyGlow:[90,56,(S)=>D.ffly(S,52,28,1,{glow:1,fly:1})],
  dragEggs:[40,40,(S,c)=>{for(let i=0;i<4;i++)S.fill(()=>{c.beginPath();c.ellipse(20,8+i*8,3,2,0,0,7)},'#e8d8a0')}],nymph:[90,50,(S)=>D.nymph(S,48,25,1)],
  emerge:[130,90,(S)=>{D.exuvia(S,70,62,.9);D.dragon(S,72,34,.9,{pale:1,fold:1})}],dragon:[140,80,(S)=>D.dragon(S,82,40,1.05)],dragonRest:[140,80,(S)=>D.dragon(S,82,40,1,{fold:1})],
  snail:[40,30,(S)=>D.snail(S,18,20,1)],notes:[40,40,(S)=>D.notes(S,10,30,1)],zzz:[34,30,(S)=>D.zzz(S,6,26,1)],
  butterfly:[44,40,(S)=>D.butterfly(S,22,22,1.1)],owl:[90,100,(S)=>D.owl(S,45,58,1.2)],owlBlink:[90,100,(S)=>D.owl(S,45,58,1.2,{blink:1})],
};
/* 캔버스 하나에 그리기 */
function render(key,scale,style){const a=ART[key];const cv=document.createElement('canvas');const sc=scale||4;cv.width=a[0]*sc;cv.height=a[1]*sc;const c=cv.getContext('2d');c.scale(sc,sc);const S=makeStyle(c,style||0);a[2](S,c);return cv}
window.Art={rng,blob,smooth,shade,P,makeStyle,D,ART,render,leaf};
})();
