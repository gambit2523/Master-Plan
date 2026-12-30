const CACHE='master-plan-v1.6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',e=>e.waitUntil(
 caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(new URL(url,self.location.href),{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('master-plan-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
