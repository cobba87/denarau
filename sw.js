// Keeps the map working without a signal after the first visit.
const V='denarau-98d0c224d0',F=['./','index.html','lib/app.js','lib/map-worker.js','data/map.json','data/places.json','data/events.json','data/relief.webp','fonts/outfit.woff2','fonts/inter.woff2','fonts/map-outfit-600.woff2','fonts/map-inter-600.woff2','fonts/map-inter-italic.woff2','app.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('denarau-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
