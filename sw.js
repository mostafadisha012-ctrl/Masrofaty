const C='m3',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).catch(()=>{}))});
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&e.request.url.startsWith(self.location.origin)){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x)).catch(()=>{})}
    return r;
  }).catch(()=>caches.match(e.request)))
});
