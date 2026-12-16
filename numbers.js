// A phrase is split only at place-value boundaries for offline playback.
const japaneseNumbers=(()=>{
 const digits=['れい','いち','に','さん','よん','ご','ろく','なな','はち','きゅう']
 const units=['','じゅう','ひゃく','せん','まん']
 const changes={300:'さんびゃく',600:'ろっぴゃく',800:'はっぴゃく',3000:'さんぜん',8000:'はっせん'}
 const kanji='零一二三四五六七八九'
 function read(n,age=false){
  if(!Number.isInteger(n)||n<(age?1:0)||n>(age?100:10000))return null
  let written='',parts=[]
  for(let place=4;place>=0;place--){
   const power=10**place,digit=Math.floor(n/power)%10
   if(!digit)continue
   const implicit=digit===1&&place>0&&place<4
   written+=(implicit?'':kanji[digit])+' 十百千万'[place].trim()
   parts.push(changes[digit*power]||((implicit?'':digits[digit])+units[place]))
  }
  if(!n){written=kanji[0];parts=[digits[0]]}
  let kana=parts.join('')
  if(age){
   written+='歳'
   kana=n===20?'はたち':kana.replace(/いち$|はち$/,(s)=>s[0]+'っ').replace(/じゅう$/,'じゅっ')+'さい'
  }
  if(age||n<=100)parts=[kana]
  return {written,kana,parts}
 }
 return {read,changes}
})()
