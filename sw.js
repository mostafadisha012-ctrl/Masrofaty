const C='m4',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()).catch(()=>{}))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!='GET')return;
  const nav=req.mode==='navigate';
  e.respondWith(
    fetch(req,nav?{cache:'reload'}:undefined).then(r=>{
      if(r.ok&&req.url.startsWith(self.location.origin)){
        const x=r.clone();caches.open(C).then(c=>c.put(req,x)).catch(()=>{});
      }
      return r;
    }).catch(()=>caches.match(req).then(m=>m||caches.match('./index.html')))
  );
});
