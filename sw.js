const C='yw-cache-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/version\.json/.test(r.url))return;
 e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
self.addEventListener('push',e=>{let p={};try{p=e.data?e.data.json():{}}catch(x){p={b:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(p.t||'يوميات التشغيل',{body:p.b||'لديك إشعار جديد',tag:p.tag||'yw',renotify:true,requireInteraction:true,vibrate:[400,150,400,150,400],dir:'rtl',lang:'ar',data:{y:p.y,m:p.m,d:p.d}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{},u=new URL(d.y?'./?nt='+d.y+'-'+d.m+'-'+d.d:'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&!/\/missions\//.test(c.url)&&'focus' in c){c.postMessage({nt:d});return c.focus()}}return clients.openWindow(u)}))});
