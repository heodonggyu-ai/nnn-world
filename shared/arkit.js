/* NNN AR 게임 공통 도구 (ar/, arfight/)
   소리, 센서(자이로→카메라 방향), 카메라, 사람·몸 인식, 온라인 1대1 방(arena/ 규칙 재사용), 벌칙 룰렛, 하이라이트 녹화 */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const Q=new URLSearchParams(location.search);
const AR={$,$$,rand,clamp,LS,esc,Q};

/* ---------- 화면·알림 ---------- */
AR.show=id=>{$$('.scr').forEach(e=>e.classList.toggle('on',e.id===id));const g=$('#game');g&&g.classList.toggle('on',id==='game')};
let toastT;AR.toast=t=>{let e=$('#akToast');if(!e){e=document.createElement('div');e.id='akToast';e.style.cssText='position:fixed;left:50%;top:calc(16px + env(safe-area-inset-top));transform:translateX(-50%);background:#16191D;color:#fff;border:1.5px solid #555;padding:10px 16px;border-radius:12px;font-weight:600;z-index:99;max-width:90vw;text-align:center';document.body.appendChild(e)}
 e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',2200)};
AR.best=id=>{try{return +localStorage.getItem('nnnretro_'+id)||0}catch(e){return 0}};
AR.saveBest=(id,v)=>{if(v>AR.best(id))try{localStorage.setItem('nnnretro_'+id,String(Math.round(v)))}catch(e){}};

/* ---------- 소리 ---------- */
const sfx=AR.sfx={ctx:null,dest:null,
 init(){if(this.ctx){try{this.ctx.resume()}catch(e){}return}try{this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.master=this.ctx.createDynamicsCompressor();this.out=this.ctx.createGain();this.out.gain.value=.8;this.out.connect(this.master);this.master.connect(this.ctx.destination);this.dest=this.ctx.createMediaStreamDestination();this.master.connect(this.dest)}catch(e){}},
 noise(dur,f,q,g,type='bandpass',dec=2){const c=this.ctx;if(!c)return;const b=c.createBuffer(1,Math.max(1,c.sampleRate*dur|0),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,dec);
  const s=c.createBufferSource();s.buffer=b;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gn=c.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(this.out);s.start()},
 tone(f,dur,type='square',g=.15,slide=0,delay=0){const c=this.ctx;if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);gn.gain.setValueAtTime(g,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(gn);gn.connect(this.out);o.start(t);o.stop(t+dur)},
 shot(k){if(k==='water'){this.noise(.12,2600,1,.35);this.tone(900,.1,'sine',.08,300)}
  else if(k==='glove'){this.noise(.08,300,1,.5,'lowpass')}
  else if(k==='shotgun'){this.noise(.4,500,.5,2.4,'lowpass',1.6);this.noise(.12,2500,.7,.9);this.tone(90,.3,'sine',.8,35);this.tone(700,.05,'square',.1,0,.35);this.tone(500,.05,'square',.1,0,.45)}
  else if(k==='sniper'){this.noise(.55,700,.4,2.6,'lowpass',1.3);this.noise(.1,3500,.8,1);this.tone(110,.4,'sine',.9,30)}
  else if(k==='pistol'){this.noise(.16,1800,.8,1.5);this.noise(.2,400,.6,1,'lowpass');this.tone(180,.1,'sine',.5,60)}
  else{this.noise(.11,1500,.7,1.4);this.noise(.16,350,.6,1.1,'lowpass');this.tone(150,.09,'sine',.5,55)}},
 hit(){this.tone(1700,.05,'square',.1);this.noise(.04,4000,2,.3)},head(){this.tone(2100,.07,'square',.13);this.tone(2800,.1,'square',.11,0,.06)},
 kill(){this.tone(660,.1,'sine',.25);this.tone(990,.1,'sine',.25,0,.09);this.tone(1320,.2,'sine',.25,0,.18)},
 boom(){this.noise(.6,200,.5,2.6,'lowpass',1.5);this.tone(80,.5,'sine',.8,25)},
 hurt(){this.tone(180,.3,'sawtooth',.25,60);this.noise(.15,300,1,.8,'lowpass')},tick(){this.tone(900,.04,'square',.08)},
 ding(){this.tone(880,.15,'sine',.25);this.tone(1320,.25,'sine',.25,0,.12)},
 reload(){this.tone(500,.04,'square',.1);this.noise(.05,2000,2,.4);this.tone(300,.05,'square',.12,0,.5);this.noise(.06,1500,2,.5,'bandpass',2)},
 pick(){this.tone(660,.08,'sine',.2);this.tone(990,.12,'sine',.2,0,.08)},empty(){this.tone(250,.04,'square',.1);this.noise(.03,3000,3,.3)},
 warn(){this.tone(440,.2,'square',.15);this.tone(440,.2,'square',.15,0,.25)},
 punch(p=1){this.noise(.09,700+300*p,1.2,1.2+p*.6);this.tone(200,.1,'sine',.5*p,90)},block(){this.noise(.08,400,1.5,1.2,'lowpass');this.tone(120,.08,'sine',.4,80)},
 whoosh(){this.noise(.18,1200,.8,.5,'bandpass',1)},bell(){for(let i=0;i<3;i++){this.tone(1250,.5,'sine',.3,0,i*.22);this.tone(2500,.3,'sine',.1,0,i*.22)}},
 stamp(){this.noise(.2,300,1,2.4,'lowpass')},shieldUp(){this.tone(300,.3,'sine',.2,900)}};
AR.say=t=>{try{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=1.2;u.pitch=.9;speechSynthesis.speak(u)}catch(e){}};
AR.buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};

/* ---------- 센서 ---------- */
const T=window.THREE;
const sens=AR.sens={has:false,q:T?new T.Quaternion():null,acc:0,a:{x:0,y:0,z:0},peak:{x:0,y:0,z:0,t:0},rr:{x:0,y:0},dYaw:0,dPitch:0,yaw0:0,roll:0,started:false};
if(T){const zee=new T.Vector3(0,0,1),eul=new T.Euler(),q0=new T.Quaternion(),q1=new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2),raw=new T.Quaternion(),yq=new T.Quaternion(),up=new T.Vector3(0,1,0),v=new T.Vector3();
 let first=true;sens.raw=raw;
 const D=Math.PI/180;
 sens._ori=e=>{if(e.alpha==null||e.beta==null)return;sens.has=true;const o=(screen.orientation&&screen.orientation.angle||window.orientation||0)*D;
  eul.set(e.beta*D,e.alpha*D,-e.gamma*D,'YXZ');raw.setFromEuler(eul);raw.multiply(q1);raw.multiply(q0.setFromAxisAngle(zee,-o));
  if(first||sens._recenter){first=false;sens._recenter=false;v.set(0,0,-1).applyQuaternion(raw);sens.yaw0=Math.atan2(-v.x,-v.z)}
  yq.setFromAxisAngle(up,-sens.yaw0);const t=yq.multiply(raw);sens.q.slerp(t,.55);
  v.set(1,0,0).applyQuaternion(sens.q);sens.roll=Math.asin(clamp(v.y,-1,1))};
 sens.recenter=()=>{sens._recenter=true;sens.dYaw=0;sens.dPitch=0};
 /* 자이로 없는 기기(컴퓨터): 끌어서 둘러보기 */
 sens.dragQ=()=>{eul.set(sens.dPitch,sens.dYaw,-sens.dRoll||0,'YXZ');sens.q.setFromEuler(eul);sens.roll=sens.dRoll||0};
 sens.fwd=out=>out.set(0,0,-1).applyQuaternion(sens.q);}
sens._mot=e=>{const a=e.acceleration;if(a&&a.x!=null){sens.a.x=a.x;sens.a.y=a.y;sens.a.z=a.z;const m=Math.hypot(a.x,a.y,a.z);sens.acc=sens.acc*.9+m*.1;
  const now=performance.now();if(now-sens.peak.t>160)sens.peak.x=sens.peak.y=sens.peak.z=0;
  if(m>Math.hypot(sens.peak.x,sens.peak.y,sens.peak.z)){sens.peak.x=a.x;sens.peak.y=a.y;sens.peak.z=a.z;sens.peak.t=now}
  sens.onMotion&&sens.onMotion(a,m)}
 const r=e.rotationRate;if(r&&r.alpha!=null){sens.rr.x=r.alpha;sens.rr.y=r.beta}};
sens.ask=async()=>{if(sens.started)return;sens.started=true;
 try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)await DeviceOrientationEvent.requestPermission()}catch(e){}
 try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission)await DeviceMotionEvent.requestPermission()}catch(e){}
 addEventListener('deviceorientation',sens._ori);addEventListener('devicemotion',sens._mot)};
sens.bindDrag=el=>{let d=null;el.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY}});
 el.addEventListener('pointermove',e=>{if(!d||sens.has)return;sens.dYaw+=(e.clientX-d.x)*.004;sens.dPitch=clamp(sens.dPitch+(e.clientY-d.y)*.004,-1.2,1.2);d={x:e.clientX,y:e.clientY}});
 addEventListener('pointerup',()=>d=null)};

/* ---------- 카메라 ---------- */
AR.cam={stream:null,
 async start(vid,facing){this.stop();this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:720}},audio:false});vid.srcObject=this.stream;try{await vid.play()}catch(e){}return this.stream},
 stop(){if(this.stream){this.stream.getTracks().forEach(t=>t.stop());this.stream=null}},
 /* 화면을 꽉 채우는 배치 (zoom 배율 포함) */
 cover(vid,W,H,zoom=1){const vw=vid.videoWidth||W,vh=vid.videoHeight||H,s=Math.max(W/vw,H/vh)*zoom;return{s,ox:(W-vw*s)/2,oy:(H-vh*s)/2,vw,vh}},
 help:'카메라를 켜지 못했어요. 주소창 왼쪽 메뉴 → 웹사이트 설정 → 카메라 → 허용으로 바꾼 뒤 다시 눌러 주세요.'};

/* ---------- 사람·몸 인식 ---------- */
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
let vis=null,det=null,pose=null;
async function loadVision(){if(vis)return vis;const m=await import(MP+'/vision_bundle.mjs');vis={m,fs:await m.FilesetResolver.forVisionTasks(MP+'/wasm')};return vis}
async function make(fn,o){try{return await fn({...o,baseOptions:{...o.baseOptions,delegate:'GPU'}})}catch(e){return await fn({...o,baseOptions:{...o.baseOptions,delegate:'CPU'}})}}
const fakeDet={detectForVideo(v){const f=window.__fakeDet;return{detections:f?f.map(b=>({categories:[{categoryName:b.cat||'person'}],boundingBox:{originX:b.x*v.videoWidth,originY:b.y*v.videoHeight,width:b.w*v.videoWidth,height:b.h*v.videoHeight}})):[]}}};
/* 시험용 가짜 몸 인식: window.__fakePose={d:거리m,h:키cm,cx,cy} */
const fakePose={detectForVideo(v){const F=window.__fakePose;if(!F)return{landmarks:[]};const vw=v.videoWidth,vh=v.videoHeight,fv=Math.max(vw,vh)/2/Math.tan(32*Math.PI/180);
 return{landmarks:(Array.isArray(F)?F:[F]).map(f=>{const h=(f.h||170)/100,k=fv/f.d,cx=(f.cx??.5)*vw,sy=(f.cy??.4)*vh,P=[];for(let i=0;i<33;i++)P.push({x:.5,y:.5,visibility:0});const set=(i,x,y)=>P[i]={x:(cx+x*k)/vw,y:(sy+y*k)/vh,visibility:.95};
 set(0,0,-.115*h);set(11,.11*h,0);set(12,-.11*h,0);set(23,.08*h,.3*h);set(24,-.08*h,.3*h);return P})}}};
AR.fakePose=fakePose;
AR.vision={
 async detector(){if(Q.has('test'))return fakeDet;if(det)return det;const v=await loadVision();
  det=await make(o=>v.m.ObjectDetector.createFromOptions(v.fs,o),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite'},runningMode:'VIDEO',scoreThreshold:.4,maxResults:10,categoryAllowlist:['person','car','truck','bus','motorcycle']});return det},
 async poser(){if(Q.has('test'))return fakePose;if(pose)return pose;const v=await loadVision();
  pose=await make(o=>v.m.PoseLandmarker.createFromOptions(v.fs,o),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'},runningMode:'VIDEO',numPoses:1});return pose},
 /* 한 번에 알아볼 사람 수 */
 async poses(n){if(pose&&pose.setOptions&&pose._n!==n){pose._n=n;try{await pose.setOptions({numPoses:n})}catch(e){console.warn(e)}}},
 /* 기다리다 안 되면 null */
 async tryLoad(kind,ms=20000){try{return await Promise.race([this[kind](),new Promise((_,r)=>setTimeout(()=>r(0),ms))])}catch(e){return null}}};

/* ---------- 온라인 1대1 방 ---------- */
/* arena/<6자리>/{info, p/<uid>, ev} — NNN 아레나와 같은 서버 규칙을 그대로 써요 */
function fbTransport(){let ref=null,offs=[],off=0;const W=window.World;
 return{
  async init(){if(!(W&&W.available&&W.available()))throw{msg:'온라인 연결 도구를 불러오지 못했어요. 인터넷을 확인하고 새로고침해 주세요.'};
   await W.ready().catch(()=>{throw{msg:'인터넷 연결을 확인해 주세요.'}});W.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);return firebase.auth().currentUser.uid},
  now:()=>Date.now()+off,
  async create(code,info){const r=await W.ref('arena/'+code+'/info').transaction(v=>v?undefined:info);return r.committed},
  async open(code){ref=W.ref('arena/'+code);const info=(await ref.child('info').get()).val();const ps=(await ref.child('p').get()).val()||{};return{info,ps}},
  async setP(uid,o){await ref.child('p/'+uid).set(o);ref.child('p/'+uid).onDisconnect().remove()},
  updP(uid,patch){return ref.child('p/'+uid).update(patch).catch(()=>{})},
  delP(uid){try{ref.child('p/'+uid).onDisconnect().cancel()}catch(e){}return ref.child('p/'+uid).remove().catch(()=>{})},
  updInfo(patch){return ref.child('info').update(patch).catch(e=>console.warn(e))},
  pushEv(o){const r=ref.child('ev').push();r.set(o).catch(e=>console.warn('신호 실패',o.t,e&&e.code));setTimeout(()=>r.remove().catch(()=>{}),5000)},
  listen(h){const on=(r,ev,fn)=>{r.on(ev,fn,err=>h.error(err));offs.push(()=>r.off(ev,fn))};
   on(ref.child('info'),'value',s=>h.info(s.val()));const pr=ref.child('p');
   on(pr,'child_added',s=>h.p(s.key,s.val()));on(pr,'child_changed',s=>h.p(s.key,s.val()));on(pr,'child_removed',s=>h.p(s.key,null));
   ref.child('ev').get().catch(()=>null).then(o=>{const old=(o&&o.val())||{};if(ref)on(ref.child('ev'),'child_added',s=>{if(!(s.key in old))h.ev(s.val())})})},
  close(){offs.forEach(f=>f());offs=[];ref=null}}}
/* 시험용: 같은 브라우저의 두 탭끼리 연결 (?mocknet) */
function mockTransport(){let code='',bc=null,h=null,uid='m'+Math.random().toString(36).slice(2,8);const key=()=>'armock_'+code,pk=u=>key()+'_p_'+u,get=()=>{const s={info:LS.get(key(),null),p:{}};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(pk('')))s.p[k.slice(pk('').length)]=LS.get(k,null)}return s},put=(s,u)=>{if(u){if(s.p[u])LS.set(pk(u),s.p[u]);else localStorage.removeItem(pk(u))}else LS.set(key(),s.info);bc&&bc.postMessage({k:'s'});sync()};
 let lastP={},lastI='';function sync(){if(!h)return;const s=get();const i=JSON.stringify(s.info);if(i!==lastI){lastI=i;h.info(s.info)}
  for(const k in s.p){const j=JSON.stringify(s.p[k]);if(lastP[k]!==j){lastP[k]=j;h.p(k,s.p[k])}}for(const k in lastP)if(!s.p[k]){delete lastP[k];h.p(k,null)}}
 return{async init(){return uid},now:()=>Date.now(),
  async create(c,info){code=c;const s=get();if(s.info)return false;put({info,p:{}});return true},
  async open(c){code=c;bc=new BroadcastChannel(key());bc.onmessage=e=>{if(e.data.k==='s')sync();else if(e.data.k==='e'&&h)h.ev(e.data.o)};const s=get();return{info:s.info,ps:s.p}},
  async setP(u,o){const s=get();s.p[u]=o;put(s,u);addEventListener('pagehide',()=>{const s=get();delete s.p[u];put(s,u)})},
  updP(u,patch){const s=get();if(s.p[u]){Object.assign(s.p[u],patch);put(s,u)}},delP(u){const s=get();delete s.p[u];put(s,u)},
  updInfo(patch){const s=get();s.info=s.info||{};for(const k in patch){const a=k.split('/');if(a.length>1){(s.info[a[0]]=s.info[a[0]]||{})[a[1]]=patch[k]}else s.info[k]=patch[k]}put(s)},pushEv(o){if(Math.random()>=(+Q.get('loss')||0))bc.postMessage({k:'e',o})},
  listen(hh){h=hh;sync()},close(){h=null;bc&&bc.close();bc=null;lastP={};lastI=''}}}
const errText=e=>{const c=String((e&&(e.code||e.message))||e||'');if(/PERMISSION|permission/.test(c))return '서버 설정이 아직 안 됐어요. NNN 아레나가 되는지 먼저 확인해 주세요.';return (e&&e.msg)||'잠시 후 다시 해 주세요.'};
const validNick=n=>/^[가-힣a-zA-Z0-9_ ]{2,8}$/.test(n||'');
const net=AR.net={max:2,on:false,code:'',uid:'',host:false,info:null,players:{},tr:null,h:{},
 now(){return this.tr?this.tr.now():Date.now()},
 peer(){for(const k in this.players)if(k!==this.uid)return Object.assign({uid:k},this.players[k]);return null},
 me(){return this.players[this.uid]||{}},
 async _tr(){if(!this.tr){this.tr=Q.has('mocknet')?mockTransport():fbTransport()}this.uid=await this.tr.init()},
 async create(game,nick,x){await this._tr();for(let i=0;i<8;i++){const code=Q.get('code')||String(Math.floor(100000+Math.random()*900000));
   if(await this.tr.create(code,{game,host:this.uid,state:'lobby',t:Date.now()})){await this.join(code,game,nick,x);return}}throw{msg:'방 번호를 못 만들었어요. 다시 눌러 주세요.'}},
 async join(code,game,nick,x){await this._tr();if(!/^[0-9]{6}$/.test(code))throw{msg:'방 번호 6자리를 확인해 주세요.'};
  const {info,ps}=await this.tr.open(code);if(!info){this.tr.close();throw{msg:'그런 방이 없어요. 번호를 확인해 주세요.'}}
  if(info.game!==game){this.tr.close();throw{msg:'다른 게임의 방이에요. 번호를 확인해 주세요.'}}
  const ot=Object.keys(ps).filter(k=>k!==this.uid);if(ot.length>=this.max){this.tr.close();throw{msg:'방이 꽉 찼어요. 최대 '+this.max+'명까지예요.'}}
  const c0=ot.filter(k=>!ps[k].tm).length,tm=c0<=ot.length-c0?0:1;/* 사람이 적은 팀으로 */
  Object.assign(this,{on:true,code,host:info.host===this.uid,info,players:{}});
  await this.tr.setP(this.uid,{n:nick,j:Date.now(),tm,x:x||{}});
  this.tr.listen({info:v=>{if(!v)return;this.info=v;this.host=v.host===this.uid;this.h.info&&this.h.info(v)},
   p:(k,v)=>{const had=this.players[k];if(v)this.players[k]=v;else delete this.players[k];
    /* 폰이 잠깐 끊겨 내 자리가 지워졌으면 다시 앉아요 */
    if(!v&&k===this.uid){if(this.on&&had){this.players[k]=had;this.tr.setP(k,had).catch(()=>{})}return}
    /* 방장이 나가면 먼저 들어온 사람이 방장 */
    if(!v&&this.info&&this.info.host===k){const f=Object.entries(this.players).sort((a,b)=>a[1].j-b[1].j||(a[0]<b[0]?-1:1))[0];if(f&&f[0]===this.uid)this.tr.updInfo({host:this.uid})}
    this.h.players&&this.h.players(k,v,had)},
   ev:o=>{if(!o||o.by===this.uid||(o.to&&o.to!==this.uid))return;
    if(o.t==='_a'){const w=this._wait[o.i];if(w){this.lag=Math.round((this.lag||w.n0)*.7+(performance.now()-w.t0)*.3);delete this._wait[o.i]}return}
    if(o.i){this.ev({t:'_a',to:o.by,i:o.i});if(this._got.has(o.i))return;this._got.add(o.i);if(this._got.size>400)this._got.delete(this._got.values().next().value)}
    this.h.ev&&this.h.ev(o)},error:e=>{this.leave();this.h.lost&&this.h.lost(errText(e))}})},
 setInfo(p){this.on&&this.tr.updInfo(p)},setMe(p){if(this.on){Object.assign(this.players[this.uid]||{},p);this.tr.updP(this.uid,p)}},
 ev(o){if(this.on){o.by=this.uid;this.tr.pushEv(o)}},
 /* 꼭 전해져야 하는 신호(명중 등). 0.6초 안에 받았다는 답이 없으면 네 번까지 다시 보내요 */
 _wait:{},_got:new Set(),lag:0,lost:0,
 sure(o){if(!this.on)return;o.i=this.uid.slice(0,6)+(this._n=(this._n||0)+1)+Math.random().toString(36).slice(2,5);const w=this._wait[o.i]={t0:performance.now(),n0:120};this.ev(o);let k=0;
  const again=()=>{if(!this.on||!this._wait[o.i])return;if(++k>4||!this.players[o.to]){delete this._wait[o.i];this.lost++;return}this.ev(Object.assign({},o));setTimeout(again,600+k*250)};setTimeout(again,600);return w},
 leave(){if(!this.on)return;this.on=false;this._wait={};try{this.tr.delP(this.uid);this.tr.close()}catch(e){}this.players={};this.info=null}};

/* ---------- 팀 ---------- */
const TEAM=AR.TEAM=[{n:'청팀',c:'#58adff'},{n:'홍팀',c:'#ff6464'}];
/* 한 판의 명단과 기록. G.ros={uid:팀} 은 시작할 때 고정, G.m 은 판 번호(지난 판 기록을 섞지 않게) */
AR.teamInit=(G,info)=>{G.ros=info.ros||{};G.m=info.m;G.my=G.ros[net.uid]||0;G.multi=Object.keys(G.ros).length>2;G.st={};G.goneT=0;AR.look.reset();AR.teamStat(G)};
AR.teamStat=G=>{for(const u in G.ros){const p=net.players[u],o=G.st[u]||{uid:u,tm:G.ros[u],n:'?',s:{},h:170};if(p){o.n=p.n;o.h=(p.x&&p.x.h)||170;if(p.s&&p.s.m===G.m)o.s=p.s}o.here=!!p;G.st[u]=o}return Object.values(G.st)};
AR.foes=G=>Object.values(G.st).filter(o=>o.tm!==G.my);AR.mates=G=>Object.values(G.st).filter(o=>o.tm===G.my);
/* 상대가 모두 나가고 6초가 지나면 true */
AR.foesGone=(G,dt)=>{G.goneT=AR.foes(G).some(o=>o.here)?0:G.goneT+dt;return G.goneT>6};
/* 화면 속 사람들에게 uid 를 붙여요. 1대1이면 보이는 사람이 모두 상대 */
AR.who=(G,vid,ppl)=>{if(!G.multi){const f=AR.foes(G)[0];ppl.forEach(p=>p.uid=f&&f.uid);return}
 const look=(net.info&&net.info.look)||{};AR.look.identify(vid,ppl,Object.values(G.st).filter(o=>o.uid!==net.uid&&o.here).map(o=>({uid:o.uid,tm:o.tm,look:AR.look.parse(look[o.uid])})))};
AR.teamTable=(el,G,head,cols)=>{if(!G||!G.multi){el.style.display='none';return}el.style.display='';
 el.innerHTML=[G.my,1-G.my].map(t=>`<table class="num"><caption style="color:${TEAM[t].c}">${TEAM[t].n}${t===G.my?' (우리 편)':''}</caption><tr><th>이름</th>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${Object.values(G.st).filter(o=>o.tm===t).sort((a,b)=>(b.s.dm||0)-(a.s.dm||0)).map(o=>`<tr class="${o.uid===net.uid?'me':''}"><td>${esc(o.n)}${o.here?'':' (나감)'}</td>${cols(o.s).map(v=>`<td>${+v||0}</td>`).join('')}</tr>`).join('')}</table>`).join('')};

/* ---------- 옷 색으로 누군지 알아보기 ---------- */
/* 사진은 저장하지 않고 윗옷·아래옷의 색 비율 숫자만 방에 올려요 */
const look=AR.look=(()=>{const N=22,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true}),GL=[.1,.36,.64,.92];let tracks=[];
 function hist(v,r){if(!r||r.w<4||r.h<4)return null;try{x.drawImage(v,r.x,r.y,r.w,r.h,0,0,N,N)}catch(e){return null}const d=x.getImageData(0,0,N,N).data,h=new Array(16).fill(0);
  for(let i=0;i<d.length;i+=4){const R=d[i],Gn=d[i+1],B=d[i+2],mx=Math.max(R,Gn,B),mn=Math.min(R,Gn,B),vv=mx/255,s=mx?(mx-mn)/mx:0,col=clamp((s-.16)/.2,0,1)*clamp((vv-.1)/.14,0,1);
   if(col>0){let q=mx===R?((Gn-B)/(mx-mn)+6)%6:mx===Gn?(B-R)/(mx-mn)+2:(R-Gn)/(mx-mn)+4;q*=2;const a=Math.floor(q)%12,f=q-Math.floor(q);h[a]+=col*(1-f);h[(a+1)%12]+=col*f}
   if(col<1){let k=0;while(k<2&&vv>GL[k+1])k++;const f=clamp((vv-GL[k])/(GL[k+1]-GL[k]),0,1);h[12+k]+=(1-col)*(1-f);h[13+k]+=(1-col)*f}}
  const t=h.reduce((a,b)=>a+b,0)||1;return h.map(a=>a/t)}
 const bh=(a,b)=>{let s=0;for(let i=0;i<16;i++)s+=Math.sqrt(a[i]*b[i]);return s};
 const one=(a,b)=>{const t=bh(a.t,b.t);return a.l&&b.l?t*.75+bh(a.l,b.l)*.25:t};
 const sim=(a,L)=>L&&L.length?Math.max(...L.map(b=>one(a,b))):0;
 const clip=(r,v)=>{const x0=clamp(r.x,0,v.videoWidth),y0=clamp(r.y,0,v.videoHeight);return{x:x0,y:y0,w:clamp(r.x+r.w,0,v.videoWidth)-x0,h:clamp(r.y+r.h,0,v.videoHeight)-y0}};
 return{one,sim,reset(){tracks=[]},
  sample(v,p){const t=hist(v,clip(p.torso,v));return t?{t,l:p.legs?hist(v,clip(p.legs,v)):null}:null},
  /* 사람 상자(영상 픽셀) → 윗옷·아래옷 자리 */
  fromBox(b,v){const cut=b.y+b.h>v.videoHeight*.97,X=b.x+b.w*.3,w=b.w*.4;return{box:b,torso:{x:X,w,y:b.y+b.h*(cut?.3:.2),h:b.h*(cut?.26:.22)},legs:cut?null:{x:X,w,y:b.y+b.h*.58,h:b.h*.2}}},
  fromPose(P,v){const pt=i=>({x:P[i].x*v.videoWidth,y:P[i].y*v.videoHeight,v:P[i].visibility??1}),a=pt(11),b=pt(12),c1=pt(23),d=pt(24),n=pt(0);if(a.v<.4||b.v<.4)return null;const sw=Math.max(8,Math.hypot(a.x-b.x,a.y-b.y)),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,hy=c1.v>.4&&d.v>.4?(c1.y+d.y)/2:my+sw*1.35,L=Math.max(sw*.8,hy-my),w=Math.max(sw,L*.45)*.62;
   return{box:{x:mx-Math.max(sw,L*.6)*.75,y:my-L*.75,w:Math.max(sw,L*.6)*1.5,h:L*1.75},torso:{x:mx-w/2,y:my+L*.12,w,h:L*.7},legs:null}},
  pack:L=>JSON.stringify(L.map(o=>({t:o.t.map(v=>Math.round(v*99)),l:o.l?o.l.map(v=>Math.round(v*99)):0}))),
  parse(s){if(!s)return null;if(this._c&&this._c[s])return this._c[s];try{const nm=a=>{const t=a.reduce((p,q)=>p+(+q||0),0)||1;return Array.from({length:16},(_,i)=>(+a[i]||0)/t)},r=JSON.parse(s).slice(0,4).map(o=>({t:nm(o.t),l:o.l?nm(o.l):null}));(this._c=this._c||{})[s]=r;return r}catch(e){return null}},
  /* 움직임을 따라가며 점수를 모아 흔들리지 않게 정해요. 확실하지 않으면 uid=null */
  identify(v,ppl,cands){const now=performance.now(),old=tracks.filter(t=>now-t.at<900),used=new Set();tracks=[];
   for(const p of ppl){const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2;let bt=null,bd=1e9;for(const t of old){if(used.has(t))continue;const d=Math.hypot(t.x-cx,t.y-cy),lim=Math.max(p.box.w,t.w)*.75;if(d<lim&&d<bd){bd=d;bt=t}}
    const t=bt||{sc:{}};if(bt)used.add(bt);t.x=cx;t.y=cy;t.w=p.box.w;t.at=now;const sm=this.sample(v,p);if(sm)for(const c of cands){const q=this.sim(sm,c.look);t.sc[c.uid]=t.sc[c.uid]==null?q:t.sc[c.uid]*.7+q*.3}
    p.uid=null;p.tr=t;tracks.push(t)}
   for(const t of old)if(!used.has(t))tracks.push(t);
   const pairs=[];for(const p of ppl)for(const c of cands)pairs.push({p,c,s:p.tr.sc[c.uid]||0});pairs.sort((a,b)=>b.s-a.s);const taken=new Set(),done=new Set();
   for(const{p,c,s}of pairs){if(s<.78)break;if(done.has(p)||taken.has(c.uid))continue;done.add(p);
    /* 우리 편과 적이 비슷하게 나오면 보류 */
    if(cands.some(o=>o.tm!==c.tm&&!taken.has(o.uid)&&s-(p.tr.sc[o.uid]||0)<.04))continue;taken.add(c.uid);p.uid=c.uid}}}})();

/* ---------- 벌칙 ---------- */
const DEF_PEN=['설거지','빨래 개기','어깨 안마 5분','분리수거','방 청소','편의점 심부름','이긴 사람 소원 하나'];
AR.pens=()=>{const p=LS.get('ar_pens',DEF_PEN);return Array.isArray(p)&&p.length>=2?p:DEF_PEN.slice()};
function drawRou(c,pens,ang){const d=Math.min(devicePixelRatio,2),w=c.clientWidth*d;if(!w)return;c.width=c.height=w;const x=c.getContext('2d'),r=w/2-6*d,n=pens.length;x.translate(w/2,w/2);
 for(let i=0;i<n;i++){const a0=ang+i*2*Math.PI/n,a1=a0+2*Math.PI/n;x.beginPath();x.moveTo(0,0);x.arc(0,0,r,a0,a1);x.closePath();x.fillStyle=i%2?'#2a2f35':(i%4===0?'#D9343A':'#a8282d');x.fill();
  x.save();x.rotate((a0+a1)/2);x.fillStyle='#fff';x.font=`700 ${14*d}px system-ui,sans-serif`;x.textAlign='right';x.textBaseline='middle';x.fillText(pens[i],r-12*d,0);x.restore()}
 x.beginPath();x.arc(0,0,r,0,7);x.lineWidth=6*d;x.strokeStyle='#fff';x.stroke();x.beginPath();x.arc(0,0,22*d,0,7);x.fillStyle='#111417';x.fill();x.fillStyle='#fff';x.font=`${14*d}px "Black Han Sans",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('NNN',0,1);
 x.beginPath();x.moveTo(0,-r+18*d);x.lineTo(-12*d,-r-6*d);x.lineTo(12*d,-r-6*d);x.closePath();x.fillStyle='#F2C230';x.fill();x.strokeStyle='#000';x.lineWidth=2*d;x.stroke()}
AR.spinRoulette=(c,pens,done)=>{let ang=0;const total=rand(10,16)*Math.PI,t0=performance.now(),dur=3400;let last=0;c.style.display='block';
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);ang=total*e;drawRou(c,pens,ang);const seg=Math.floor(ang/(2*Math.PI/pens.length));if(seg!==last){last=seg;sfx.tick()}
  if(k<1)requestAnimationFrame(step);else{const n=pens.length,a=(((-Math.PI/2-ang)%(2*Math.PI))+2*Math.PI)%(2*Math.PI);sfx.ding();done(pens[Math.floor(a/(2*Math.PI/n))%n])}};requestAnimationFrame(step)};
AR.stamp=(c,line1,pen)=>{const x=c.getContext('2d');c.width=c.height=520;x.save();x.translate(260,260);x.rotate(-.18);x.strokeStyle=x.fillStyle='#D9343A';x.lineWidth=16;x.beginPath();x.arc(0,0,220,0,7);x.stroke();x.lineWidth=5;x.beginPath();x.arc(0,0,192,0,7);x.stroke();
 x.textAlign='center';x.textBaseline='middle';const F='"Black Han Sans",sans-serif';
 if(!pen){x.font='60px '+F;x.fillText(line1,0,-20);x.font='32px '+F;x.fillText('한 판 더!',0,50)}
 else{x.font='40px '+F;x.fillText(line1,0,-74);x.font=(pen.length>6?48:70)+'px '+F;x.fillText(pen,0,6);x.font='28px '+F;x.fillText('NNN 공식 벌칙',0,90)}
 x.restore();c.animate&&c.animate([{transform:'scale(2.4)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.6,.4,1)'});sfx.stamp()};

/* ---------- 대결 방 화면 (공통) ---------- */
/* cfg: {game, extra():내 설정, extraText(p):상대에게 보일 글, max:최대 인원, people(video,now):화면 속 사람들, onStart(startAt,info), onBack()} */
const duel=AR.duel={cfg:null,
 mount(cfg){this.cfg=cfg;const d=document.createElement('div');d.innerHTML=`
<section id="akRoom" class="scr"><div class="wrap"><h2>친구들과 대결</h2><p class="sub">각자 폰으로 같은 방에 들어가요. 한 사람이 방을 만들고 번호를 알려 주세요. 1대1부터 ${cfg.max/2}대${cfg.max/2}까지 돼요.</p>
 <label for="akNick">내 이름 (2~8글자)</label><input id="akNick" type="text" maxlength="8" autocomplete="off">
 <button class="main" id="akMake">방 만들기</button><div class="ak-or">또는</div>
 <label for="akCode">친구가 알려 준 방 번호</label><input id="akCode" type="text" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="숫자 6자리">
 <button id="akJoin">방에 들어가기</button><p id="akMsg" class="sub" role="status"></p><div class="grow"></div><button id="akBack">처음으로</button></div></section>
<section id="akLobby" class="scr"><div class="wrap"><h2>대기실</h2><div class="ak-code">친구에게 알려 줄 방 번호<b id="akCodeBig" class="num"></b></div>
 <div class="ak-ps" id="akPs"></div>
 <div class="row"><button id="akSwap">내 팀 바꾸기</button><button id="akMix">팀 섞기</button></div>
 <p class="sub" id="akLookTxt"></p>
 <div class="ak-pen"><span class="sub">진 팀 벌칙</span><b class="v" id="akPen">아직 안 정했어요</b><canvas id="akRou"></canvas><button id="akSpin">벌칙 룰렛 돌리기</button></div>
 <div id="akExtra"></div><div class="grow"></div>
 <p class="sub" id="akWait" role="status"></p><button class="main" id="akStart">대결 시작</button><button id="akLeave">방 나가기</button></div></section>
<section id="akScan" class="scr"><div class="wrap"><h2 id="akScanT" style="font-size:26px"></h2><p class="sub">상대 온몸이 보이게 2~3미터 떨어져 비추고, 찍는 동안 제자리에서 천천히 한 바퀴 돌아 달라고 하세요. 사진은 저장하지 않고 옷 색만 기억해요.</p>
 <div class="ak-view"><video id="akScanV" playsinline muted autoplay></video><canvas id="akScanC"></canvas></div><p id="akScanM" role="status" style="margin:0;font-weight:700;text-align:center"></p>
 <button class="main" id="akScanGo">찍기 시작</button><button id="akScanX">대기실로</button></div></section>`;
  [...d.children].forEach(e=>document.body.appendChild(e));
  net.max=cfg.max;$('#akNick').value=LS.get('ar_nick','')||'';
  $('#akSwap').onclick=()=>{net.setMe({tm:net.me().tm?0:1});this.render()};
  $('#akMix').onclick=()=>{if(!net.host)return;const u=Object.keys(net.players).sort(()=>Math.random()-.5),r={},f=Math.random()<.5?0:1;u.forEach((k,i)=>r[k]=(i+f)%2);net.setInfo({mix:{t:Date.now(),r}})};
  $('#akPs').addEventListener('click',e=>{const b=e.target.closest('[data-scan]');b&&this.scan(b.dataset.scan)});
  $('#akScanX').onclick=()=>this.lobby();$('#akScanGo').onclick=()=>{if(this.sc){this.sc.run=true;this.sc.t=0;this.sc.L=[];$('#akScanGo').style.display='none'}};
  const msg=(t)=>$('#akMsg').textContent=t||'';
  const nick=()=>{const n=$('#akNick').value.trim();if(!validNick(n)){msg('이름을 한글·영어·숫자 2~8글자로 써 주세요.');return null}LS.set('ar_nick',n);return n};
  const go=async(fn)=>{sfx.init();sens.ask();msg('연결하는 중이에요...');this.lastM=0;this.lastMix=null;try{await fn();msg('');this.lobby()}catch(e){msg(errText(e))}};
  $('#akMake').onclick=()=>{const n=nick();n&&go(()=>net.create(cfg.game,n,cfg.extra()))};
  $('#akJoin').onclick=()=>{const n=nick();n&&go(()=>net.join($('#akCode').value.trim(),cfg.game,n,cfg.extra()))};
  $('#akBack').onclick=()=>cfg.onBack();
  $('#akLeave').onclick=()=>{net.leave();cfg.onBack()};
  $('#akSpin').onclick=()=>{if(!net.host||this.spinning)return;this.spinning=true;$('#akSpin').disabled=true;AR.spinRoulette($('#akRou'),AR.pens(),p=>{this.spinning=false;$('#akSpin').disabled=false;net.setInfo({pen:p})})};
  $('#akStart').onclick=()=>{if(!net.host)return;const m=this.block();if(m){AR.toast(m);return}const ros={};for(const k in net.players)ros[k]=net.players[k].tm?1:0;
   const tw=this.twins();if(tw&&this.warned!==tw){this.warned=tw;AR.toast(tw+' 옷 색이 비슷해서 헷갈릴 수 있어요. 겉옷을 바꾸거나, 그대로 하려면 한 번 더 눌러요');return}
   net.setInfo({state:'play',startAt:net.now()+4500,m:(net.info.m||0)+1,ros})};
  net.h.info=v=>{const mt=(v.mix&&v.mix.t)||0;if(this.lastMix===null)this.lastMix=mt;else if(mt!==this.lastMix){this.lastMix=mt;const r=v.mix.r&&v.mix.r[net.uid];if(r!=null){net.setMe({tm:r});AR.toast('팀을 섞었어요. 나는 '+TEAM[r].n)}}
   this.render();if(v.state==='play'&&v.m!==this.lastM&&v.startAt>net.now()-3000){this.lastM=v.m;if(!v.ros||v.ros[net.uid]==null)AR.toast('이번 판이 끝나면 같이 할 수 있어요');else{this.sc=null;cfg.onStart(v.startAt,v)}}};
  net.h.players=(k,v,had)=>{this.render();if(!v&&k!==net.uid&&had)AR.toast((had.n||'상대')+' 님이 나갔어요')};
  net.h.lost=t=>{AR.toast(t);cfg.onBack()};
  if(Q.get('room'))$('#akCode').value=Q.get('room')},
 open(){AR.show('akRoom');$('#akMsg').textContent=''},
 lobby(){this.sc=null;AR.show('akLobby');if(net.info&&net.info.state!=='lobby'&&net.host)net.setInfo({state:'lobby'});this.render();this.cfg.onLobby&&this.cfg.onLobby()},
 /* 시작을 막는 이유(없으면 '') */
 block(){const E=Object.entries(net.players),L=(net.info&&net.info.look)||{};if(E.length<2)return '친구가 들어와야 시작할 수 있어요';if(!E.some(e=>e[1].tm)||E.every(e=>e[1].tm))return '두 팀에 한 명씩은 있어야 해요. 내 팀 바꾸기나 팀 섞기를 눌러요';
  const nr=E.filter(e=>!(e[1].x&&e[1].x.ready)).map(e=>e[1].n);if(nr.length)return '아직 카메라 준비 중: '+nr.join(', ');
  if(E.length>2){const nl=E.filter(e=>!L[e[0]]).map(e=>e[1].n);if(nl.length)return '옷 등록이 필요해요: '+nl.join(', ')}return ''},
 /* 다른 팀인데 옷 색이 비슷한 두 사람 */
 twins(){const E=Object.entries(net.players),L=(net.info&&net.info.look)||{};if(E.length<3)return '';let b=.9,r='';for(const[k,p]of E)for(const[q,o]of E){if(!p.tm||o.tm)continue;const A=look.parse(L[k]),B=look.parse(L[q]);if(!A||!B)continue;const s=Math.max(...A.map(a=>look.sim(a,B)));if(s>b){b=s;r=o.n+'·'+p.n}}return r},
 render(){if(!net.on)return;$('#akCodeBig').textContent=net.code;const c=this.cfg,E=Object.entries(net.players).sort((a,b)=>a[1].j-b[1].j),many=E.length>2,L=(net.info&&net.info.look)||{};
  $('#akPs').innerHTML=TEAM.map((t,i)=>{const ps=E.filter(e=>(e[1].tm?1:0)===i);return `<section><h3 style="color:${t.c}">${t.n} ${ps.length}명</h3>`+(ps.map(([k,p])=>`<div class="${k===net.uid?'me':''}"><b>${esc(p.n)}</b><span>${k===net.info.host?'방장 · ':''}${esc(c.extraText?c.extraText(p):'')}</span>${many?`<span>${L[k]?'옷 등록됨':'옷 등록 필요'}</span>`:''}${many&&k!==net.uid?`<button data-scan="${esc(k)}">${L[k]?'옷 다시 찍기':'옷 찍기'}</button>`:''}</div>`).join('')||'<div class="empty">비어 있어요</div>')+'</section>'}).join('');
  $('#akLookTxt').textContent=many?'셋 이상이면 옷 색으로 누군지 알아봐요. 다른 사람 카드의 옷 찍기를 눌러 서로 한 번씩 찍어 주세요. 두 팀 옷 색이 뚜렷이 다를수록 정확해요.':'';
  $('#akPen').textContent=net.info.pen||'아직 안 정했어요 (안 걸어도 돼요)';
  for(const q of['#akSpin','#akStart','#akMix'])$(q).style.display=net.host?'':'none';
  $('#akWait').textContent=net.host?(E.length<2?'친구가 방 번호 '+net.code+'로 들어오면 시작할 수 있어요.':this.block()):'방장이 시작하기를 기다리고 있어요.'},
 /* 옷 찍기 */
 scan(uid){const p=net.players[uid];if(!p)return;if(!AR.cam.stream||!(net.me().x&&net.me().x.ready)){AR.toast('내 카메라가 아직 준비 중이에요');return}
  AR.show('akScan');const v=$('#akScanV'),cv=$('#akScanC'),go=$('#akScanGo'),msg=$('#akScanM'),x=cv.getContext('2d');$('#akScanT').textContent=p.n+' 옷 찍기';go.style.display='';go.textContent='찍기 시작';msg.textContent='';v.srcObject=AR.cam.stream;v.play().catch(()=>{});
  const sc=this.sc={run:false,t:0,L:[]};let last=performance.now(),det=0,cur=null;const NEED=4.5;
  const step=now=>{if(this.sc!==sc||!$('#akScan').classList.contains('on')){v.srcObject=null;return}const dt=Math.min(.2,(now-last)/1000);last=now;
   if(v.readyState>=2&&now-det>110){det=now;let l=[];try{l=this.cfg.people(v,now)}catch(e){}const W=v.videoWidth,H=v.videoHeight;l=l.filter(q=>q.box.h>H*.2).sort((a,b)=>Math.abs(a.box.x+a.box.w/2-W/2)-Math.abs(b.box.x+b.box.w/2-W/2));cur=l[0]||null;
    if(sc.run&&cur){const s=look.sample(v,cur);if(s){const i=Math.min(2,Math.floor(sc.t/NEED*3)),a=sc.L[i]=sc.L[i]||{n:0,nl:0,t:new Array(16).fill(0),l:new Array(16).fill(0)};a.n++;s.t.forEach((q,k)=>a.t[k]+=q);if(s.l){a.nl++;s.l.forEach((q,k)=>a.l[k]+=q)}}}
    cv.width=W;cv.height=H;if(cur){x.strokeStyle='#F2C230';x.lineWidth=W/110;AR.corners(x,cur.box.x,cur.box.y,cur.box.w,cur.box.h,cur.box.w*.25)}}
   if(sc.run){if(cur)sc.t+=dt;msg.textContent=cur?'찍는 중 '+Math.min(100,Math.round(sc.t/NEED*100))+'% · 천천히 한 바퀴':'사람이 안 보여요. 화면 가운데에 담아요';
    if(sc.t>=NEED){const L=sc.L.filter(a=>a&&a.n).map(a=>({t:a.t.map(q=>q/a.n),l:a.nl?a.l.map(q=>q/a.nl):null}));if(L.length){this.sc=null;v.srcObject=null;net.setInfo({['look/'+uid]:look.pack(L)});sfx.ding();AR.toast(p.n+' 옷을 등록했어요');this.lobby();return}}}
   else msg.textContent=cur?'좋아요. 찍기 시작을 눌러요':'사람을 화면 가운데에 담아요';requestAnimationFrame(step)};requestAnimationFrame(step)}};

/* ---------- 하이라이트 녹화 ---------- */
const rec=AR.rec={cv:document.createElement('canvas'),r:null,chunks:[],events:[],mime:'',url:null,out:null,t0:0,
 start(W,H){this.events=[];this.chunks=[];this.r=null;this.url&&URL.revokeObjectURL(this.url);this.url=null;this.out=null;
  if(!window.MediaRecorder||!this.cv.captureStream)return;this.cv.width=540;this.cv.height=Math.round(H*540/W/2)*2;
  const st=this.cv.captureStream(30);if(sfx.dest)sfx.dest.stream.getAudioTracks().forEach(t=>st.addTrack(t));
  this.mime=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
  try{this.r=new MediaRecorder(st,this.mime?{mimeType:this.mime,videoBitsPerSecond:2500000}:{});this.r.ondataavailable=e=>e.data.size&&this.chunks.push(e.data);this.r.start(1000);this.t0=performance.now()}catch(e){this.r=null}},
 active(){return this.r&&this.r.state==='recording'},
 mark(v,label){if(this.r)this.events.push({t:(performance.now()-this.t0)/1000,v,label})},
 cancel(){try{if(this.r&&this.r.state!=='inactive'){this.r.onstop=null;this.r.stop()}}catch(e){}this.r=null},
 /* 결과 화면의 #hlVid #hlMsg #hlSave 를 채워요 */
 finish(){const hv=$('#hlVid'),save=$('#hlSave'),msg=$('#hlMsg');hv.style.display='none';hv.removeAttribute('src');save.style.display='none';msg.textContent='하이라이트 영상을 만드는 중이에요...';
  if(!this.r||this.r.state==='inactive'){msg.textContent='이 폰에서는 영상 녹화가 안 돼요.';return}
  this.r.onstop=()=>this._build(hv,save,msg);this.r.stop()},
 async _build(hv,save,msg){const full=new Blob(this.chunks,{type:this.mime||'video/webm'});if(!full.size){msg.textContent='이 폰에서는 영상 녹화가 안 돼요.';return}
  const showFull=t=>{this.out=full;this.url=URL.createObjectURL(full);hv.src=this.url;hv.style.display='block';save.style.display='';msg.textContent=t};
  const ev=this.events.sort((a,b)=>b.v-a.v).slice(0,7).sort((a,b)=>a.t-b.t);if(!ev.length)return showFull('명장면이 없어서 전체 영상을 보여 줘요.');
  const seg=[];for(const e of ev){const a=Math.max(0,e.t-2.2),b=e.t+1;if(seg.length&&a<=seg[seg.length-1].b){const s=seg[seg.length-1];s.b=b;s.labels.push(e.label);s.hits.push(e.t)}else seg.push({a,b,labels:[e.label],hits:[e.t]})}
  msg.textContent='명장면 '+ev.length+'개로 하이라이트를 만드는 중이에요...';
  const src=document.createElement('video');src.playsInline=true;src.src=URL.createObjectURL(full);await new Promise(r=>{src.onloadeddata=r;src.onerror=r;setTimeout(r,3000)});
  if(src.duration===Infinity||isNaN(src.duration)){src.currentTime=1e101;await new Promise(r=>{src.ondurationchange=r;setTimeout(r,2000)});src.currentTime=0}
  let aDest=null;try{const sn=sfx.ctx.createMediaElementSource(src);aDest=sfx.ctx.createMediaStreamDestination();sn.connect(aDest)}catch(e){src.muted=true}
  const oc=document.createElement('canvas');oc.width=this.cv.width;oc.height=this.cv.height;const ox=oc.getContext('2d');let out;
  try{const st=oc.captureStream(30);aDest&&aDest.stream.getAudioTracks().forEach(t=>st.addTrack(t));out=new MediaRecorder(st,this.mime?{mimeType:this.mime,videoBitsPerSecond:2500000}:{})}catch(e){out=null}
  if(!out)return showFull('전체 영상이에요.');
  const ch=[];out.ondataavailable=e=>e.data.size&&ch.push(e.data);out.start(500);let running=true;
  const paint=()=>{if(!running)return;ox.drawImage(src,0,0,oc.width,oc.height);if(src._lab){ox.fillStyle='rgba(217,52,58,.92)';ox.fillRect(0,oc.height-64,oc.width,40);ox.fillStyle='#fff';ox.font='24px "Black Han Sans",sans-serif';ox.textAlign='center';ox.textBaseline='middle';ox.fillText(src._lab,oc.width/2,oc.height-44)}
   if(src._slow){ox.fillStyle='#F2C230';ox.font='22px "Black Han Sans",sans-serif';ox.textAlign='left';ox.fillText('슬로모션',16,96)}requestAnimationFrame(paint)};paint();
  for(const s of seg){src._lab='NNN · '+[...new Set(s.labels)].slice(0,3).join(' · ');src.currentTime=s.a;await new Promise(r=>{src.onseeked=r;setTimeout(r,1500)});src.playbackRate=1;src._slow=false;try{await src.play()}catch(e){}
   await new Promise(r=>{const t0=performance.now();const chk=()=>{const t=src.currentTime,near=s.hits.some(h=>t>h-.35&&t<h+.45);src.playbackRate=near?.4:1;src._slow=near;if(t>=s.b||src.ended||performance.now()-t0>15000)r();else requestAnimationFrame(chk)};chk()});src.pause()}
  running=false;out.onstop=()=>{const blob=new Blob(ch,{type:this.mime||'video/webm'});if(!blob.size)return showFull('전체 영상이에요.');this.out=blob;this.url=URL.createObjectURL(blob);hv.src=this.url;hv.style.display='block';save.style.display='';msg.textContent='명장면 '+ev.length+'개를 모았어요. 인스타 릴스에 올려 보세요.'};out.stop()},
 async save(name){const b=this.out;if(!b)return;const ext=(this.mime||'').includes('mp4')?'mp4':'webm',fn=name+'.'+ext;
  try{const f=new File([b],fn,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=this.url;a.download=fn;document.body.appendChild(a);a.click();a.remove();AR.toast('영상을 저장했어요')}};

/* ---------- 2D 글자 ---------- */
AR.text=(cx,s,x,y,size,col,title,al='center')=>{cx.font=`${title?'':'800 '}${size}px ${title?'"Black Han Sans",sans-serif':'system-ui,-apple-system,sans-serif'}`;cx.textAlign=al;cx.textBaseline='middle';cx.lineWidth=Math.max(3,size/8);cx.strokeStyle='rgba(0,0,0,.85)';cx.lineJoin='round';cx.strokeText(s,x,y);cx.fillStyle=col;cx.fillText(s,x,y)};
AR.hex=(cx,W,H,alpha)=>{cx.save();cx.globalAlpha=alpha;cx.strokeStyle='#7FD4FF';cx.lineWidth=2;const r=34;for(let y=0;y<H+r;y+=r*1.5)for(let x=0;x<W+r;x+=r*1.732){const ox=x+((Math.round(y/(r*1.5)))%2?r*.866:0);cx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;cx.lineTo(ox+Math.cos(a)*r,y+Math.sin(a)*r)}cx.closePath();cx.stroke()}cx.restore()};
AR.corners=(cx,x,y,w,h,l)=>{cx.beginPath();[[x,y+l,x,y,x+l,y],[x+w-l,y,x+w,y,x+w,y+l],[x+w,y+h-l,x+w,y+h,x+w-l,y+h],[x+l,y+h,x,y+h,x,y+h-l]].forEach(a=>{cx.moveTo(a[0],a[1]);cx.lineTo(a[2],a[3]);cx.lineTo(a[4],a[5])});cx.stroke()};
window.AR=AR;
})();
