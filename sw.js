// Kesh nomi index.html dagi caches.open('mashq-v1') bilan bir xil bo'lishi kerak
const C='mashq-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['index.html','manifest.webmanifest','icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const put=res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
  // Sahifa: avval tarmoq (yangilanish darrov ko'rinsin), tarmoq yo'q bo'lsa kesh. Rasmlar: avval kesh.
  if(r.mode==='navigate')e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(put)));
});
