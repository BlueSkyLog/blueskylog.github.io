/* © 2026 Blue SkyLog. All Rights Reserved. */
const V='bo-2',F=['./','index.html','page.js','cfg.js','ff.css','logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(q=>q.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
/* κλήση του οργανωτή με κλειστή τη σελίδα */
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{};}catch(x){}if(!d.b)return;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L.some(c=>c.visibilityState==='visible')?0:self.registration.showNotification('Blue SkyLog',{body:String(d.b).slice(0,200),icon:'logo.png',tag:d.id,data:/^[\w-]{10,40}$/.test(d.c||'')?d.c:''})));});
self.addEventListener('notificationclick',e=>{e.notification.close();const c=e.notification.data;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L[0]?L[0].focus():self.clients.openWindow('./'+(c?'#g.'+c:''))));});
