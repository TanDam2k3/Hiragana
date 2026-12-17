const CACHE='hiragana-mobile-ee506891c84263bc'
const files=["NOTICE.txt", "Nunito-license.txt", "academy-sounds.js", "academy.css", "academy.js", "app.html", "app.js", "audio-credits.txt", "avatar.png", "campus.css", "campus.js", "coach.css", "coach.js", "content10.js", "conversations.js", "course-sounds.js", "course9.js", "curriculum.js", "data8.js", "effects.js", "eight.css", "eight.js", "eleven.js", "examples9.js", "fsrs.js", "handwriting.js", "hints.js", "icon180.png", "icon192.png", "icon512.png", "index.html", "kana-paths.js", "learning.js", "lessons8.js", "lex11.js", "library7.js", "manifest.webmanifest", "mark-sounds.js", "more9.js", "motion.js", "native-audio.js", "nine.css", "nine.js", "number-lesson.js", "number-sounds.js", "numbers.js", "nunito-latin-wght-normal.woff2", "nunito-vietnamese-wght-normal.woff2", "ocr9.js", "ocrpack9.js", "offline.js", "pictures.js", "playroom.js", "practice.js", "pronunciations.js", "schedule9.js", "settings.js", "seven.css", "seven.js", "six-data.js", "six-paths.js", "six-sounds.js", "sounds7.js", "spring.webp", "storage.js", "studio.js", "study-tips.js", "style.css", "syllable-sounds.js", "syllables.js", "ten.js", "theory.js", "tools9.js", "trainer.js", "voice.js", "words.js"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 try{
  for(let i=0;i<files.length;i+=2){
   const batch=files.slice(i,i+2)
   for(let attempt=0;;attempt++){
    try{
     await cache.addAll(batch.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'})))
     break
    }catch(error){
     if(attempt>=2||error.name==='QuotaExceededError')throw error
     await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)))
    }
   }
  }
 }catch(error){
  // A failed update must leave the currently active version intact.
  await caches.delete(CACHE)
  throw error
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
