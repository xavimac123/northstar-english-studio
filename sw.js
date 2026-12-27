// Cambia VERSION al publicar una actualización.
const VERSION='5.6.0',PREFIX='northstar-'+new URL(self.registration.scope).pathname+'-',SHELL=PREFIX+VERSION,AUDIO=PREFIX+'audio-1';
const FILES=['./','index.html','manifest.webmanifest','css/app.css','icon-180.png','icon-192.png','icon-512.png',...['main','store','ui','adult','kids','scenes','listening','times','learn','listening2','exam-index','content-exam','content-exam2','content-learn','content-tech','content-cards','content-ref','content-kids','content-units','content-verbs','decks','apkg','fzstd','verbs','method','method-kids','content-kcan','config','native','cloud','firebase','firebase-backend','help','content-help','content-pv','content-why','results','dict','lexicon','errors'].map(f=>`js/${f}.js`),...['andika-latin-400-normal','andika-latin-700-normal','atkinson-hyperlegible-next-latin-wght-normal','bricolage-grotesque-latin-wght-normal'].map(f=>`fonts/${f}.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==SHELL&&x!==AUDIO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function lazy(req){const c=await caches.open(AUDIO);let r=await c.match(req.url);if(!r){r=await fetch(req.url);if(r.ok)await c.put(req.url,r.clone());else return r}
 const h=req.headers.get('range');if(!h)return r;const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(h);if(!m)return new Response(b,{headers:{'Content-Type':'audio/mpeg'}});const s=+m[1],e=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${s}-${e}/${b.byteLength}`,'Accept-Ranges':'bytes','Content-Length':String(e-s+1)}})}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),sc=self.registration.scope;if(e.request.method!=='GET'||!u.href.startsWith(sc))return;
 if(/\/(audio|data)\//.test(u.pathname))return e.respondWith(lazy(e.request));
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).catch(()=>caches.match('index.html',{cacheName:SHELL})));
 e.respondWith(caches.open(SHELL).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
