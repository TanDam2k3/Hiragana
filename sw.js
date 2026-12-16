const CACHE='hiragana-mobile-777865338b8124f7'
const files=["NOTICE.txt", "Nunito-license.txt", "app.html", "app.js", "avatar.png", "campus.css", "campus.js", "conversations.js", "course-sounds.js", "effects.js", "handwriting.js", "hints.js", "icon180.png", "icon192.png", "icon512.png", "index.html", "kana-paths.js", "learning.js", "manifest.webmanifest", "mark-sounds.js", "motion.js", "number-lesson.js", "number-sounds.js", "numbers.js", "nunito-latin-wght-normal.woff2", "nunito-vietnamese-wght-normal.woff2", "offline.js", "pictures.js", "practice.js", "pronunciations.js", "settings.js", "spring.webp", "storage.js", "study-tips.js", "style.css", "syllable-sounds.js", "syllables.js", "theory.js", "trainer.js", "voice.js", "words.js"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 for(let i=0;i<files.length;i+=2){
  await cache.addAll(files.slice(i,i+2).map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'})))
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('hiragana-mobile-')&&id!==CACHE)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 const root=self.registration.scope
 if(event.request.method!=='GET'||!url.href.startsWith(root))return
 const file=url.pathname.slice(new URL(root).pathname.length)||'index.html'
 if(!files.includes(file))return
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(root+file))||fetch(event.request)))
})
