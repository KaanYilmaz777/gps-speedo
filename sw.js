const V='gs-28',LIB=['maplibre-gl-5.24.2.js','maplibre-gl-5.24.2.css','noble-secp256k1-3.3.0.js'],F=['./','index.html','manifest.webmanifest','icon-192.png','icon-180.png','cameras.json','mobile.json','lists.json','shops.json',...LIB];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gs-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r});
  if(LIB.some(f=>u.pathname.endsWith('/'+f))){e.respondWith(caches.match(e.request).then(r=>r||net()));return}
  e.respondWith(net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
