const C="fleetlog-v5",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.has(C).then(had=>caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).catch(err=>(had?Promise.resolve():caches.delete(C)).then(()=>{throw err;}))));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("fleetlog-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
