/* 인터넷이 약한 곳에서도 앱이 열리게: 최신 우선, 안 되면 저장본 */
const C='nnn-run-v13',S=['./','index.html','style.css','engine.js','photo.js','fun.js','store.js','app.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(S)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nnn-run-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const mine=u.origin===location.origin&&u.pathname.includes('/run/'),lib=/(^|\.)(gstatic\.com|jsdelivr\.net)$/.test(u.hostname);if(!mine&&!lib)return;
  const key=e.request.mode==='navigate'?'index.html':e.request;
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(key,c))}return r});
  e.respondWith(lib?caches.match(key).then(r=>{if(r){net.catch(()=>{});return r}return net}):net.catch(()=>caches.match(key)))});
