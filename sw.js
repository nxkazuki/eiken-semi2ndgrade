
const root=self.registration.scope
const prefix='jun2-'+root+'-'
const version=prefix+'df860ef31ac868'
const files=["index.html","quest.webmanifest","quest.svg","icon-180.png","icon-192.png","icon-512.png","assets/index-Dl8kbP8S.css","assets/index-XhnEF7mg.js","assets/scenes-B4otbP-H.png"].map(file=>new URL(file,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==version)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 url.search=''
 const path=url.href===root?root+'index.html':url.href
 if(e.request.method==='GET'&&files.includes(path))
 e.respondWith(caches.open(version).then(async c=>await c.match(path)||fetch(e.request)))
})
