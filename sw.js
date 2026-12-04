const C='reserves-v4',F=['./','index.html','app.enc','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(new Promise(res=>{let d=false;const hit=()=>caches.match(r,{ignoreSearch:true});
const t=setTimeout(()=>hit().then(c=>{if(c&&!d){d=true;res(c)}}),3000);
fetch(r,{cache:'no-cache'}).then(x=>{clearTimeout(t);if(!d){d=true;res(x)}if(x.ok){const k=x.clone();caches.open(C).then(ch=>ch.put(r,k))}}).catch(()=>{clearTimeout(t);hit().then(c=>{if(!d){d=true;res(c||Response.error())}})})}))});
