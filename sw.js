const prefix='inventeca-'+self.registration.scope+'-',version=prefix+'46b2672daa5c',files=['index.html','vendas.html','icon-192.png','icon-512.png','manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(version);await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return
let u=new URL(e.request.url),scope=new URL(self.registration.scope)
if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return
let f=u.pathname.slice(scope.pathname.length)||'index.html'
if(!files.includes(f))return
e.respondWith((async()=>{let cache=await caches.open(version),url=new URL(f,scope)
if(f==='vendas.html'){try{let res=await fetch(e.request);if(res.ok){await cache.put(url,res.clone());return res}}catch{}}
return (await cache.match(url))||fetch(e.request)})())
})
