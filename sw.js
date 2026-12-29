const prefix='chemnoir:'+self.registration.scope+':'
const version=prefix+'v8.0.0'
const files=['./data/config.js','./data/vocab_audio.js',
 ...['tesla_in','road_out','apparel','grocery','office','lab','airport','cafe'].map(id=>'./images/scenes/'+id+'.jpg'),
 './data/courses.js','./data/semiconductor.js','./semiconductor.js','./courses.js','./data/objects.js','./scene-diagrams.js','./study.css','./podcast.js','./podcast.css','./index.html','./app.js','./app.css','./review.js','./english.js','./chemistry.js','./data/scenes_en.js','./manifest.json',
 './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/orbit.svg',
 './data/domains.js','./data/en_podcasts.js',...[1,2,3,4].map(i=>'./audio/en_ep0'+i+'.m4a'),'./data/novel_s1.js','./data/podcasts_s1.js',
 ...[1,2,3,4,5].map(i=>'./audio/ep0'+i+'.m4a')]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
async function serve(req){
 const url=new URL(req.url)
 url.search=''
 const cache=await caches.open(version)
 let response=await cache.match(url.href===self.registration.scope?'./index.html':url.href)
 // Cache whole MP3s even when the first media request asks for a byte range.
 if(!response&&url.href.startsWith(self.registration.scope+'audio/vocab/')&&url.pathname.endsWith('.mp3')){
  response=await fetch(url.href)
  if(response.status===200)await cache.put(url.href,response.clone()).catch(()=>{})
 }
 if(!response)return fetch(req)
 const range=req.headers.get('range')
 if(!range||!(/\.(mp3|m4a)$/.test(url.pathname)))return response
 const bytes=await response.arrayBuffer(),size=bytes.byteLength
 const m=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(!m)return response
 const start=m[1]?+m[1]:Math.max(0,size-Number(m[2]))
 const end=m[1]&&m[2]?Math.min(+m[2],size-1):size-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
 'Content-Type':url.pathname.endsWith('.mp3')?'audio/mpeg':'audio/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
 'Content-Range':'bytes '+start+'-'+end+'/'+size}})
}
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(serve(e.request))
})
