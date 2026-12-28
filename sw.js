const V='kuis-v1', FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=['https://cdn.tailwindcss.com','https://unpkg.com/lucide@latest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all([...FILES.map(f=>c.add(f)),...CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)))])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.includes('script.google'))return;
 e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}).catch(()=>caches.match(r)))});
