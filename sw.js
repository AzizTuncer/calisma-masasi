/* s7 */
/* Uygulamayı internetsiz de açar: önce kayıtlı kopya, arkada güncelleme */
const AD='calisma-masasi',D=['./','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(D.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith('/surum.txt'))return;
  const k=e.request.mode==='navigate'?'./':e.request;
  /* Yazı okuma dosyaları büyük ve değişmez: bir kez indirilir */
  if(u.pathname.includes('/ocr/')){e.respondWith(caches.open(AD).then(async c=>{const v=await c.match(e.request);if(v)return v;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}));return}
  const ag=caches.open(AD).then(c=>fetch(k==='./'?'./':e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r}));
  e.waitUntil(ag.catch(()=>{}));
  e.respondWith(caches.open(AD).then(c=>c.match(k)).then(r=>r||ag));
});
