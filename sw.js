// Offline-Cache für die App-Dateien. Persönliche Daten liegen NICHT hier, sondern verschlüsselt in IndexedDB.
const C='notfallordner-v4';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','lib/pdf.min.mjs','lib/pdf.worker.min.mjs'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
// Zuerst Netz (für Updates), bei fehlender Verbindung aus dem Cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
