const CACHE='promotores-v2';const ARQUIVOS=['./','./index.html','./promotores.json','./manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(nomes=>Promise.all(nomes.filter(n=>n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request))));
