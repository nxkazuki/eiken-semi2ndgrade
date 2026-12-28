
const root=self.registration.scope
const prefix='jun2-'+root+'-'
const version=prefix+'bcbc970a61ff26'
const files=["listening/listen0.mp3","listening/listen1.mp3","listening/listen2.mp3","listening/listen3.mp3","listening/listen4.mp3","listening/listen5.mp3","listening/listen6.mp3","listening/listen7.mp3","listening/listen8.mp3","listening/listen9.mp3","listening/listen10.mp3","listening/listen11.mp3","listening/listen12.mp3","listening/listen13.mp3","listening/listen14.mp3","listening/listen15.mp3","listening/listen16.mp3","listening/listen17.mp3","listening/listen18.mp3","listening/listen19.mp3","listening/listen20.mp3","listening/listen21.mp3","listening/listen22.mp3","listening/listen23.mp3","listening/listen24.mp3","listening/listen25.mp3","listening/listen26.mp3","listening/listen27.mp3","listening/listen28.mp3","listening/listen29.mp3","index.html","quest.webmanifest","quest.svg","icon-180.png","icon-192.png","icon-512.png","assets/index-B2kbg0Pw.css","assets/index-CQ9e7Mt1.js","assets/scenes-B4otbP-H.png"].map(file=>new URL(file,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==version)await caches.delete(id)
 await self.clients.claim()
})()))
// Safari requests byte ranges even for short MP3s.
async function serve(request,path) {
 const cache=await caches.open(version)
 const hit=await cache.match(path)
 if(!hit) return fetch(request)
 const range=request.headers.get('range')
 if(!range || !path.endsWith('.mp3')) return hit
 const match=/^bytes=([0-9]*)-([0-9]*)$/.exec(range)
 if(!match || !(match[1] || match[2])) return hit
 const data=await hit.arrayBuffer()
 const size=data.byteLength
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
 const end=match[1] && match[2]?Math.min(size-1,Number(match[2])):size-1
 if(start>end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(data.slice(start,end+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Range':'bytes '+start+'-'+end+'/'+size
 }})
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 url.search=''
 const path=url.href===root?root+'index.html':url.href
 if(e.request.method==='GET'&&files.includes(path))
 e.respondWith(serve(e.request,path))
})
