/* 저장소: 서버(팀 공유) + 폰 안 보관(인터넷이 없어도 기록이 안 사라지게) */
"use strict";
const FB={apiKey:"AIzaSyDw7t6dzGDMJM-EvNsnE0IcEpluI8OqAMs",authDomain:"nnn-world.firebaseapp.com",databaseURL:"https://nnn-world-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"nnn-world",appId:"1:511664724682:web:41ef735c3d4b4ed03ff233"};
const LS={get(k,d){try{const v=localStorage.getItem('nnnrun_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{v===null?localStorage.removeItem('nnnrun_'+k):localStorage.setItem('nnnrun_'+k,JSON.stringify(v));return true}catch(e){return false}}};
const pad=n=>String(n).padStart(2,'0'),dkey=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const kdate=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)},addDay=(k,n)=>{const d=kdate(k);d.setDate(d.getDate()+n);return dkey(d)};
const rid=n=>{const a='abcdefghjkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));return[...b].map(x=>a[x%a.length]).join('')};
/* 인증 사진은 용량이 커서 폰 안 별도 보관함에 둠 */
const Pics={db:null,open(){return this.db=this.db||new Promise((ok,no)=>{const r=indexedDB.open('nnnrun',1);r.onupgradeneeded=()=>r.result.createObjectStore('pic');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}).catch(e=>{this.db=null;throw e})},
  async run(m,f){const d=await this.open();return new Promise((ok,no)=>{const q=f(d.transaction('pic',m).objectStore('pic'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})},
  get(k){return this.run('readonly',s=>s.get(k)).catch(()=>null)},set(k,v){return this.run('readwrite',s=>s.put(v,k))}};
const DEMO=!/github\.io$/.test(location.hostname)||/[?&]demo/.test(location.search);
const S={team:'',me:'',admin:false,meta:null,members:{},runs:{},days:{},cheers:{},live:{},ready:false,err:'',on:()=>{}};
const Store=DEMO?demoStore():fireStore();

function fireStore(){
  let db,uid,offs=[];
  const base=()=>S.team==='gym'?'gym/rw/':'run/'+S.team+'/';
  const connect=async()=>{if(uid)return;if(typeof firebase==='undefined')throw Error('인터넷 연결을 확인해 주세요.');
    if(!firebase.apps.length)firebase.initializeApp(FB);const a=firebase.auth();
    uid=await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('서버 응답이 늦어요. 잠시 뒤 다시 열어 주세요.')),12000);
      const un=a.onAuthStateChanged(u=>{un();(u?Promise.resolve(u):a.signInAnonymously().then(c=>c.user)).then(u=>{clearTimeout(t);ok(u.uid)},no)})});
    db=firebase.database()};
  const why=e=>/permission/i.test(e.code||e.message||'')?Error('서버가 거절했어요. 비밀번호가 맞는지 확인해 주세요.'):e;
  /* 못 올린 내용은 폰에 모아 뒀다가 연결되면 순서대로 올림 */
  let busy=false;
  const flush=async()=>{if(busy||!uid)return;busy=true;let bad=0,wait=0;try{for(const it of LS.get('queue',[])){
      let v=it.img?await Pics.get(it.img):it.v;if(it.img&&!v){LS.set('queue',LS.get('queue',[]).filter(x=>x.id!==it.id));continue}if(it.pix&&v)v={mid:it.mid,d:v,at:Date.now()};
      try{await Promise.race([db.ref(it.p).set(v),new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),it.img?40000:10000))])}
      catch(e){if(/permission/i.test(e.code||e.message||'')){if(it.pix){/* 이미 올라갔거나(재전송) 이미 지워진 사진이면 끝난 일 */const h=await db.ref(it.p).get().then(s=>s.exists(),()=>null);if(h!==null&&h!==(it.v===null))LS.set('queue',LS.get('queue',[]).filter(x=>x.id!==it.id));continue}if(it.p.startsWith('gym/rw/'))wait=1;else if(it.p.startsWith(base()))bad++;continue}break}
      LS.set('queue',LS.get('queue',[]).filter(x=>x.id!==it.id))}
      const m=bad?'서버에 올리지 못한 기록이 있어요. 폰에는 저장돼 있어요. 관장님께 알려 주세요.':'';if(m!==S.err){S.err=m;S.on()}if(wait&&S.team==='gym'&&!S.wait){S.wait=1;S.on()}}finally{busy=false}};
  const apply=(p,v)=>{const ks=p.split('/');if(ks[0]==='meta'){S.meta=v;return}let o=S;for(const k of ks.slice(0,-1))o=o[k]=o[k]||{};if(v===null)delete o[ks.at(-1)];else o[ks.at(-1)]=v};
  const push=it=>{const q=LS.get('queue',[]).filter(x=>x.p!==it.p);q.push({id:rid(8),...it});LS.set('queue',q);flush().then(()=>{if(LS.get('queue',[]).length)flush()})};
  const put=(p,v)=>{apply(p,v);if(S.team==='solo'){soloSave();return}cache();push({p:base()+p,v})};
  addEventListener('online',flush);setInterval(flush,20000);
  const applyQ=()=>{for(const it of LS.get('queue',[]))if(!it.img&&!it.p.startsWith(base()+'shots/')&&it.p.startsWith(base()))apply(it.p.slice(base().length),it.v)};
  const loadCache=()=>{const c=LS.get('cache_'+S.team,null);if(c)Object.assign(S,c)};
  const soloSave=()=>LS.set('cache_solo',{meta:S.meta,members:S.members,runs:S.runs,days:S.days});
  let ct;const cache=()=>{clearTimeout(ct);ct=setTimeout(()=>LS.set('cache_'+S.team,{meta:S.meta,members:S.members,runs:S.runs,days:S.days}),800)};
  const watch=()=>{offs.forEach(f=>f());offs=[];const from=addDay(dkey(),-120);
    const w=(name,q)=>{const f=q.on('value',s=>{S[name]=s.val()||(name==='meta'?(S.team==='gym'?S.meta:null):{});if(S.team==='gym')S.wait=0;applyQ();S.ready=true;cache();S.on()},e=>{if(S.team==='gym'&&/permission/i.test(e.code||e.message||''))S.wait=1;else S.err=why(e).message;S.on()});offs.push(()=>q.off('value',f))};
    w('meta',db.ref(base()+'meta'));w('members',db.ref(base()+'members'));w('live',db.ref(base()+'live'));
    w('runs',db.ref(base()+'runs').orderByKey().startAt(from));w('days',db.ref(base()+'days').orderByKey().startAt(from));
    w('cheers',db.ref(base()+'cheers').orderByKey().startAt(addDay(dkey(),-7)))};
  return{
    /* 혼자 쓰기: 가입·서버 없이 이 폰에만 저장 */
    solo(){offs.forEach(f=>f());offs=[];S.err='';S.wait=0;S.team='solo';S.me='me';S.admin=false;S.meta={name:'혼자 달리기',goal:3,min:1,until:'23:59'};S.members={me:{n:'나',goal:3,at:Date.now()}};loadCache();S.ready=true;soloSave()},
    /* 회원 앱(NNN WORLD) 로그인을 그대로 이어받음: 회원번호가 곧 선수 번호 */
    async gym(id,staff){offs.forEach(f=>f());offs=[];Object.assign(S,{team:'gym',me:id,admin:!!staff,members:{},runs:{},days:{},cheers:{},live:{},err:'',wait:0,meta:{name:'NNN BOXING',goal:3,min:1,until:'09:00'}});loadCache();applyQ();S.ready=true;
      const net=(async()=>{await connect();try{S.owner=(await db.ref('gym/admins/'+uid).get()).exists();LS.set('owner',S.owner?1:null)}catch(e){}try{S.cf=(await db.ref('gym/meta/rwp').get()).val()}catch(e){}try{const v=(await db.ref('gym/rw/members').get()).val();if(S.team==='gym'){S.members=v||{};applyQ()}}catch(e){if(/permission/i.test(e.code||e.message||''))S.wait=1}if(S.team==='gym'){watch();flush()}})().catch(e=>{S.err='인터넷 연결이 안 돼요. 달리기는 할 수 있고, 연결되면 자동으로 올려요.';S.on()});
      net.then(()=>{if(S.team==='gym')this.older()});await net},
    /* 누적 거리용: 평소엔 최근 120일만 받으므로, 그보다 오래된 날은 하루 한 번 새로 지난 만큼만 받아 합계로 보관 */
    async older(){const end=addDay(dkey(),-121);let c=LS.get('old_gym',null)||{to:'2026-12-01',sum:{}};S.old=c.sum;if(c.to>=end)return;
      try{const v=(await db.ref('gym/rw/runs').orderByKey().startAt(addDay(c.to,1)).endAt(end).get()).val()||{},sum=JSON.parse(JSON.stringify(c.sum)),min=(S.meta?.min||1)*1000;
        for(const o of Object.values(v))for(const[r,L]of Object.entries(o)){let m=0,b=0;for(const x of Object.values(L))if(!x.no&&!needChk(x)){m+=x.m;b=Math.max(b,x.m)}if(m){const q=sum[r]=sum[r]||{m:0,n:0};q.b=Math.max(q.b||0,b);q.m+=m;if(m>=min)q.n++}}
        c={to:end,sum};LS.set('old_gym',c);S.old=sum;S.on()}catch(e){}},
    async open(team){Object.assign(S,{meta:null,members:{},runs:{},days:{},cheers:{},live:{}});S.team=team;loadCache();applyQ();S.on();await connect();
      const m=(await db.ref(base()+'meta').get()).val();if(!m)return false;S.meta=m;S.members=(await db.ref(base()+'members').get()).val()||{};
      S.admin=(await db.ref(base()+'admins/'+uid).get().catch(()=>null))?.exists()||false;watch();flush();return true},
    async create(name,pin){await connect();const t=rid(10);
      try{await db.ref('run/'+t+'/apin').set(pin);await db.ref('run/'+t+'/admins/'+uid).set(pin);await db.ref('run/'+t+'/meta').set({name,goal:5,min:3,until:'09:00',at:Date.now()})}catch(e){throw /permission/i.test(e.code||e.message)?Error('서버 준비가 아직 안 됐어요. 관장님이 서버 규칙을 먼저 등록해야 해요.'):e}
      return t},
    async asAdmin(pin){try{await db.ref(base()+'admins/'+uid).set(pin);S.admin=true}catch(e){throw why(e)}},
    async join(name,goal,pin){const r=rid(8);try{await db.ref(base()+'pins/'+r).set(pin);await db.ref(base()+'dev/'+r+'/'+uid).set(pin);await db.ref(base()+'members/'+r).set({n:name,goal,at:Date.now()})}catch(e){throw why(e)}return r},
    async login(r,pin){try{await db.ref(base()+'dev/'+r+'/'+uid).set(pin)}catch(e){throw why(e)}},
    async resetPin(r,pin){try{await db.ref(base()+'pins/'+r).set(pin)}catch(e){throw why(e)}},
    put,
    async putShot(id,src){if(src)await Pics.set(id,src);if(S.team!=='solo')push({p:base()+'shots/'+S.me+'/'+id,img:id})},
    delShot(id){if(S.team!=='solo')push({p:base()+'shots/'+S.me+'/'+id,v:null})},
    async getShot(r,id){const l=await Pics.get(id);if(l||S.team==='solo')return l;const v=(await db.ref(base()+'shots/'+r+'/'+id).get()).val();return v},
    /* 회원들에게 보이는 사진: 회원 앱 게시판 사진 보관함(gym/bimg)을 같이 씀. k: p=인증 사진, 1~3=같이 올린 사진 */
    async putPix(id,k,src){if(src)await Pics.set(id+'_'+k,src);if(S.team==='gym')push({p:'gym/bimg/rw_'+id+'_'+k,img:id+'_'+k,pix:1,mid:S.me})},
    delPix(id,k){if(S.team==='gym')push({p:'gym/bimg/rw_'+id+'_'+k,v:null,pix:1})},
    async getPix(id,k){const l=await Pics.get(id+'_'+k);if(l||S.team!=='gym')return l;return(await db.ref('gym/bimg/rw_'+id+'_'+k).get()).val()?.d},
    async info(id){if(!S.owner||S.team!=='gym')return null;try{return(await db.ref('gym/private/'+id).get()).val()}catch(e){return null}},
    /* 관장 폰: 회원 앱의 프로 등록을 이름에 반영 */
    async pros(){if(!S.owner||S.team!=='gym'||S.wait)return;for(const id of Object.keys(S.members)){if(isStaffId(id))continue;try{const v=(await db.ref('gym/private/'+id).get()).val(),p=S.members[id];if(!v?.name||!p)continue;const n=String(v.name).slice(0,10);
      if(v.pro?(!p.pt||p.n!==n&&!p.ptm):p.pt&&!p.ptm){const o={...p,n:v.pro?(p.ptm?p.n:n):n[0]+'*'+n.slice(2)};if(v.pro)o.pt=1;else delete o.pt;put('members/'+id,o)}}catch(e){}}S.on()},
    pending:()=>LS.get('queue',[]).length,
    live(v){if(uid&&S.me&&S.team!=='solo'){const ref=db.ref(base()+'live/'+S.me);ref.set(v).catch(()=>{});}}
  }}

/* 체험용: 서버 없이 예시 선수 자료로 움직임 */
function demoStore(){
  const seed=()=>{S.meta={name:'엔엔엔복싱 선수팀',goal:5,min:3,until:'09:00'};
    const P=[['me','허동규',5,.8,345],['a','김도윤',7,.95,282],['b','박서준',5,.85,310],['c','이하람',6,.75,298],['d','정민재',5,.6,335],['e','최유나',4,.8,352],['c100001','한재호',5,.75,330]];
    let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;S.members={};S.runs={};S.days={};const t=dkey();
    P.forEach(([id,n,goal])=>S.members[id]={n,goal,at:1,...(id==='b'?{pt:1}:{})});
    for(let i=60;i>=0;i--){const d=addDay(t,-i);P.forEach(([id,,goal,p,pace],j)=>{const x=r(),y=r(),z=r();
      if(i===0&&['me','d','e'].includes(id))return;
      if(i>0&&x>p){if(z>.55)(S.days[d]=S.days[d]||{})[id]={s:'rest'};return}
      const m=Math.round((goal+(y-.35)*2)*1000),sec=Math.round(m/1000*(pace+(z-.5)*24+i*.35)),at=+kdate(d)+(5.6+y*1.6)*36e5;
      const sp=[];for(let k=1;k<=m/1000;k++)sp.push(Math.round(sec*k*1000/m+Math.sin(k*2+j)*5));
      ((S.runs[d]=S.runs[d]||{})[id]={})['r'+i]={m,s:sec,at,src:'gps',sp}})}
    (S.days[t]=S.days[t]||{}).e={s:'rest'};S.live={d:{at:Date.now(),m:2140,s:712}};S.cheers={[t]:{a:{b:1,c:1}}};S.ready=true};
  return{demo:true,async open(){S.team='demo';S.me='me';S.admin=true;seed();S.on();return true},async create(){return'demo'},async asAdmin(){S.admin=true},async join(){return'me'},async login(){},async resetPin(){},
    put(p,v){const a=p.split('/');let o=S;for(const k of a.slice(0,-1))o=o[k]=o[k]||{};if(v===null)delete o[a.at(-1)];else o[a.at(-1)]=v;S.on()},pending:()=>0,live(){},pic:{},async putShot(id,s){if(s)this.pic[id]=s},delShot(){},async getShot(r,id){return this.pic[id]},async putPix(id,k,s){if(s)this.pic[id+'_'+k]=s},delPix(){},async getPix(id,k){return this.pic[id+'_'+k]},async pros(){},async info(){return null}}}
