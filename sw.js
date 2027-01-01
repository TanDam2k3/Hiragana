const CACHE='hiragana-mobile-9c7f71950d0856ed'
const files=["NOTICE.txt", "Nunito-license.txt", "academy-sounds.js", "academy.css", "academy.js", "app.html", "app.js", "audio-credits.txt", "avatar.png", "campus.css", "campus.js", "coach.css", "coach.js", "content10.js", "conversations.js", "course-sounds.js", "course9.js", "curriculum.js", "data8.js", "dawn.svg", "effects.js", "eight.css", "eight.js", "eleven.js", "essential-art.js", "essential.js", "examples9.js", "focus.css", "fsrs.js", "handwriting.js", "hints.js", "icon180.png", "icon192.png", "icon512.png", "index.html", "kana-paths.js", "learning.js", "lessons8.js", "lex11.js", "library13.css", "library7.js", "listen.mp3", "manifest.webmanifest", "mark-sounds.js", "more9.js", "motion.js", "native-audio.js", "nine.css", "nine.js", "number-lesson.js", "number-sounds.js", "numbers.js", "nunito-latin-wght-normal.woff2", "nunito-vietnamese-wght-normal.woff2", "ocr9.js", "ocrpack9.js", "offline.js", "pictures.js", "playroom.js", "practice.js", "pronunciations.js", "quiz-cards.svg", "schedule9.js", "session13.css", "settings.js", "seven.css", "seven.js", "six-data.js", "six-paths.js", "six-sounds.js", "sounds7.js", "spring.webp", "storage.js", "studio.js", "study-tips.js", "style.css", "syllable-sounds.js", "syllables.js", "sync.js", "ten.js", "theory.js", "tools9.js", "trainer.js", "voice.js", "words.js", "workspace.css", "workspace.js", "writing13.css"]
const integrity={"NOTICE.txt": "sha256-jevJlaje0MnqfHylrpyY3efgAw5KTK2a5tz/fN31Z9c=", "Nunito-license.txt": "sha256-QJkb+gKsYgquFtxSfzxHdlol5D8nDUwwHuarZjqNkBU=", "academy-sounds.js": "sha256-+rugKLatyMp196Br9P2UdPW9TScBoV7UkFEzQXQaT2U=", "academy.css": "sha256-Oq0QICM4dwZ34AtwWB70XTbAc5qr29JQBMFjuko4xb8=", "academy.js": "sha256-qlkmaQLy0GhqOVOxAAXvch0/n4ljDUqqob0TpvVLYec=", "app.html": "sha256-0AH+hN7hLb40cjHasZSi/ax4hGs3M47pr28LPpxVnRo=", "app.js": "sha256-qdHCRLSr0KPnDzOGTGR6CQNbH/RY3jVVM2pzaY7yLr0=", "audio-credits.txt": "sha256-QkMO/z1i5klgPUkoK4jnf9C1E1FkoiSR99gozQ1mVF0=", "avatar.png": "sha256-LYp5hrIoo+KauUhOpE1Th6eHB6SMV1Q+tzKBQ2GRk/c=", "campus.css": "sha256-RDIL0IvUiIEwzuS1Ga4rfOIFQZ9a+fsy6AuDA7o70nI=", "campus.js": "sha256-m5Yrm2NZBjQmGcRQkMEIOydWvsZ57K/ojAe9zjqHRNM=", "coach.css": "sha256-HX4fEsILdxXXx36dpi2YQw0SYgnNYd310ag79b2r9Ag=", "coach.js": "sha256-cUfp5++ohb0qDc/JBEspZ0EYk5R9wMqj4sLfoKjBkLs=", "content10.js": "sha256-ZS96Nk2/oPzI3GUa93HAOk3FhLclBBz/rHdIInLaa88=", "conversations.js": "sha256-gULUxRf1D72MwY6QI/citT2kzGFtLkeg6yV51WSLlcg=", "course-sounds.js": "sha256-5Z4qSBF1+k1RvfP/LEGRBCc8v1CqltpRgnHt8ZnA2ds=", "course9.js": "sha256-Jcvdzbk6D0WvteIt0L3ts0DX2GB4AGbS80BKbTa7Gno=", "curriculum.js": "sha256-3wEERa0W4wWy/IFnLQ8L8LEGmyKeNi823JcSZtzrSIo=", "data8.js": "sha256-1DetBZ1ixSTYTMleu30FAZzEiR+i/oyK/2jRlPEHJJk=", "dawn.svg": "sha256-qUWogcnKg/76PPQNZTdIuC/yg4agQYtU66u9Cy4m+E8=", "effects.js": "sha256-ZECwSj7k7aGd7sjRETAm5k2DgBhgWuOl+EeKPfDOS4E=", "eight.css": "sha256-P/VKBs+vE+cDVV3k07PJp2YhTWDVBDeyN3uZ2afdiXk=", "eight.js": "sha256-twGdH7u+NtJnOLN0QlfhLB692qqKdntp/4OHcVeEPNQ=", "eleven.js": "sha256-i+W9tb9JLrijBPLVtTzgkjV99eQ8r2S1Gg+GXHYMl0g=", "essential-art.js": "sha256-VsHXtpP6xWZNB4t8IIsTWS9T482Rp/P99nkBUHMjLWU=", "essential.js": "sha256-dEz+4UAJHM64TLkoYYc7ELktR39CHSmmVuD3CIVimvg=", "examples9.js": "sha256-ExVdTciERsyVMpYx0OLbk/y7KnTuRNPcVe0uw1Yko/8=", "focus.css": "sha256-jtG5jtOZvoYCLTQQBC3eTShpKGMjoBCoBQ+KIc7c3es=", "fsrs.js": "sha256-fa/pAF66c2EkLzgMJnrIJXCh2028c6VxAtn/Clrowyw=", "handwriting.js": "sha256-/ny6Y9bPi7FBXaljXm90Hso0GROwvmPbw93NF07L4s4=", "hints.js": "sha256-emFPdn+xyfjfFOsidFnzzJVt4AyAR2Dh5CLA+zKLbd8=", "icon180.png": "sha256-IwUfKj7Xhn8NDidx0vzkaIIkMfPXaEbxToV9pI4cq8o=", "icon192.png": "sha256-2+hfl9mNXtw7INS94jfIjPIaOOjqxjxBuICvDBZ2hFk=", "icon512.png": "sha256-RAvCndjchpkgghlw7yze/13CkoVhet/C3RsZSF9sQ/s=", "index.html": "sha256-ZPwzIzeU7ogC5CVaaIbfKYs7oBIzD2KCM0nuv6bT0Ws=", "kana-paths.js": "sha256-JqsVFjgvvCZ2UFuZxug6G4weTUEyqyab9rFnWjRdtkY=", "learning.js": "sha256-KTa5s7SHnc+hDS82jJwTt36Yx0KuYfCf8ExIQwhufBw=", "lessons8.js": "sha256-Bo2MBncqrCebCTbsowpNbw1NIO6Jrsy/12VHX4G9K2Q=", "lex11.js": "sha256-IJ3sUHrjQixgcQUbiFYeLj/zOQx86SsP5nf7r/nKCpU=", "library13.css": "sha256-2mO6c7ujuscfhlG56XFDRfoVyx6as+wdQxeYLmKQSo0=", "library7.js": "sha256-/tIRB0gZzwGY3ys5TVv/9EczkCfaxi/ZX7ssdgnO190=", "listen.mp3": "sha256-kLgbO8hi473VyHZPO8NEChzvUkVfWPyEhHWv2tv2lLA=", "manifest.webmanifest": "sha256-Q0jRzCDdmk/DcxWt4mGHZS8+mXQq8btqwtvqWah61XE=", "mark-sounds.js": "sha256-0n3Sw7xWC+bvaBy7w+T9Gw9iYMRSlbLE/hcXB2ef3nU=", "more9.js": "sha256-QBWeexi8OoM62jzhmX42QKTlnXP0Vpso68ZHHhleU80=", "motion.js": "sha256-wMvvCJ+IB7c5rLv/SRGcx0m8+pVn9zrR9o3y5RMuP/Y=", "native-audio.js": "sha256-5qkKp7ISt8vnTzMhDi6sqeBJ0RQLVZ2dxhUfXwsOalI=", "nine.css": "sha256-YBvsJNKuQgP4Y/MmfWSYz6Bfvpg4UrYyn6mpq64ZUiw=", "nine.js": "sha256-7hZEsdKpr1HZn76Chps1TvoyhZILc7hnzyPKlH48TIM=", "number-lesson.js": "sha256-IHv7RAywzPmwxBs7Cps6jvKvqu5jVvSXfUESnIWrDVU=", "number-sounds.js": "sha256-/2lHC4venAzkgVoab1xGPS3W308VezZ2W+VXOW2WBEI=", "numbers.js": "sha256-0kEnX0RcEKhOzRdTAePVo+Q3jctcAfyFcHuLf8r3lFM=", "nunito-latin-wght-normal.woff2": "sha256-ujREUeqyWyF6FlNjsZggSKXlgwoNrzZXeXOVWgTKx5M=", "nunito-vietnamese-wght-normal.woff2": "sha256-YeWVjPPHMUI0VrMXOapFQxfqO9yyBd2HCQ6U9jLDZCs=", "ocr9.js": "sha256-AAwn2c0N72Vfd7NscqOJwKsTeTqjHLTXqrVtCcCvvH4=", "ocrpack9.js": "sha256-ebDojtiaNn//q3Xa0OAkl2FD9DmMoA2ARva5bae/m6M=", "offline.js": "sha256-hUBvU/8FxRbbQl1a0nquvVeg5DryL85r945Jn/MikrQ=", "pictures.js": "sha256-dqbbco/Y8e4lNQqS75l1bPn3nbTIH3RUYbChBA5VcEI=", "playroom.js": "sha256-MWp00f0mG7JryoLUt+FjRt4Pd7uHhXxaS2AzQlNbGZY=", "practice.js": "sha256-zZ5+x3cFTY9aYoHJlyvCMjMk2gWgeHhTsXsswiGjZOs=", "pronunciations.js": "sha256-78c9hGOQkjmZUKwjO0I0RBsDQEdUK4ZB2mx3jsbTGo0=", "quiz-cards.svg": "sha256-FLWZMNgOeZ6kTx5f9bfP/O6DR0/SjiI/R+D1HcCINzw=", "schedule9.js": "sha256-4r2DOtkl5m4bKWgudNqS66MXZ7FUSJYhRtE9dQP5d48=", "session13.css": "sha256-0Mrwk9c6Lus4q8LXU32QrG8gDUQuhZS/o4WZAsjGT2c=", "settings.js": "sha256-vw7KD0+qEIwUiGeV64XfOd+GUt11XNLmmmF6++w0ex0=", "seven.css": "sha256-fCjTPYNck4MspONtnzDqDKed76Q8/OOU4gaenHP2Qlc=", "seven.js": "sha256-f+kyARLHmkc3SIv6iZ7h8dIDBdMmL9yDJBzJusObumE=", "six-data.js": "sha256-fqJChBW1vpA7bZwJz+37kW131UprSC+PUY3/F54g1FY=", "six-paths.js": "sha256-Xfl74pe4jSFx8w4jhlZL81nykC8M3pLA57mghq9epW8=", "six-sounds.js": "sha256-xLMmT6Xmr7IdBHtDUZKp8FchoN/K260DUhkxdBn+GJE=", "sounds7.js": "sha256-/qZkHT4Gwob/6aKGlRwQj9VooRJXxu89Q4/R1CDE4Bk=", "spring.webp": "sha256-NpeWfCvQgcH77C+KI55/AGV9dMmqR8zSuCKJGxP0Otc=", "storage.js": "sha256-VnkIRAzir0X3tTcGFEIg7cVvXzvosMdb3LowFe69BRc=", "studio.js": "sha256-oOkrdKcLxfK5tLvAu1TbBtbn/jthphE0w30DFj+RmKs=", "study-tips.js": "sha256-AB5Y1ucZbjhw6vYPGjTcmv8ku7hoVQwUh/yv0WHydkA=", "style.css": "sha256-BnQ0vS58dnJDk9K+W5r4Y7oFkTtRK5zaAIffnFEJMfk=", "syllable-sounds.js": "sha256-Qc1o1lCNiuge49K9FqiSgkqrjlewpE4ZemfaWZfIcKA=", "syllables.js": "sha256-WKdfcsG39ESIqncWzUrxOuj2G+1xMmOVJO6wPTVGg1Y=", "sync.js": "sha256-FxHZBzJXemspzIptXf0TqMQox7dSVNqBCkY+9dBCrpA=", "ten.js": "sha256-UOTHlWEdB/cq1M1tMK/xTquIeqKueyZpuWSlfkQNF4E=", "theory.js": "sha256-dqgg2PT1PfDOvFyr1g2aAtrLWp11fk5BXK3lxa0szL8=", "tools9.js": "sha256-xof09at7l+b624nCfxodJPyvH5oBgdnvW1suy9LZnP0=", "trainer.js": "sha256-xTENvEJrruqpl4lbv1pLB0gkzGTbYKpIZc8wlU/wTq0=", "voice.js": "sha256-8Mi7msEcCcWpG5wLl//uhNZmwrnuoAEhryOezybxFq8=", "words.js": "sha256-LrC5tPSlSj0WomFN/fxt4p3jbL7lx3Nus4whZENGRoI=", "workspace.css": "sha256-I38CYFYbSoqWttXDPwEDe6XvuamVkZQneYSEW4+UVV8=", "workspace.js": "sha256-62WmvlEKvC6+ghTNfEspafvZxEBLyBZ40kuP55g+eTw=", "writing13.css": "sha256-TpERTFXPfCD82FceZn9jyWbqIdjYEbKPF6TJhk5YoGw="}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 try{
  for(let i=0;i<files.length;i+=2){
   const batch=files.slice(i,i+2)
   for(let attempt=0;;attempt++){
    try{
     await cache.addAll(batch.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload',integrity:integrity[file]})))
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
 event.respondWith(caches.open(CACHE).then(async cache=>{
  const cached=await cache.match(root+file)
  if(!cached)return fetch(event.request)
  // Safari seeks in audio using byte ranges, including when offline.
  const range=event.request.headers.get('Range')
  if(file!=='listen.mp3'||!range)return cached
  const m=/^bytes=(\d+)-(\d*)$/.exec(range)
  if(!m)return cached
  const data=await cached.arrayBuffer(),n=data.byteLength
  const start=Number(m[1]),end=m[2]?Math.min(n-1,Number(m[2])):n-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})
  return new Response(data.slice(start,end+1),{status:206,headers:{
   'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+n,
   'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
  }})
 }))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const url=new URL('app.html',self.registration.scope).href
  const tab=(await self.clients.matchAll({type:'window'})).find(c=>c.url===url)
  return tab?tab.focus():self.clients.openWindow(url)
 })())
})
