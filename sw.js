// sert le jeu téléchargé depuis le dépôt privé, et la coquille quand il n'y a pas d'Internet
const COQ='coquille-3',JEU='jeu-v1',L=['./','index.html','coquille.js','manifest.webmanifest','icone-180.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(COQ).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('coquille-')&&x!==COQ).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const b=new URL('./',self.registration.scope);
 if(u.pathname.startsWith(b.pathname+'jeu/'))e.respondWith(caches.open(JEU).then(c=>c.match(u.origin+u.pathname)).then(r=>r||(e.request.mode==='navigate'?Response.redirect(b.href):new Response('',{status:404}))));
 else e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(COQ).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
