const alphabet=`あ a あめ ame mưa
い i いぬ inu chó
う u うみ umi biển
え e えき eki nhà ga
お o おに oni quỷ
か ka かさ kasa ô
き ki き ki cây
く ku くも kumo mây
け ke けむり kemuri khói
こ ko こえ koe giọng nói
さ sa さかな sakana cá
し shi しお shio muối
す su すし sushi sushi
せ se せかい sekai thế giới
そ so そら sora bầu trời
た ta たこ tako bạch tuộc
ち chi ちり chiri địa lý
つ tsu つき tsuki mặt trăng
て te て te bàn tay
と to とり tori chim
な na なつ natsu mùa hè
に ni にく niku thịt
ぬ nu ぬの nuno vải
ね ne ねこ neko mèo
の no のり nori rong biển
は ha はな hana hoa
ひ hi ひと hito người
ふ fu ふね fune thuyền
へ he へや heya phòng
ほ ho ほし hoshi ngôi sao
ま ma まつ matsu cây thông
み mi みみ mimi tai
む mu むし mushi côn trùng
め me め me mắt
も mo もも momo quả đào
や ya やま yama núi
ゆ yu ゆき yuki tuyết
よ yo よる yoru đêm
ら ra らいねん rainen năm sau
り ri りす risu sóc
る ru るす rusu vắng nhà
れ re れもん remon chanh vàng
ろ ro ろく roku số sáu
わ wa わに wani cá sấu
を wo ほんをよむ hon-o-yomu đọc sách
ん n ほん hon sách`.split('\n').map(line=>line.split(' '))
const paths={
home:'M3 10l9-7 9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2z',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2c0-7 16-7 16 0v2z',
headset:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h3q2 0 2 2v4q0 2-2 2H5q-2 0-2-2zm18 0h-3q-2 0-2 2v4q0 2 2 2h1q2 0 2-2z',
pen:'M4 16L16 4q2-2 4 0t0 4L8 20l-6 2zM14 6l4 4M4 16l4 4M14 21h7',
chat:'M4 17Q2 14 2 11a9 8 0 0 1 18 0q0 8-10 8H8l-5 2zM7 11h.1m4 0h.1m4 0h.1',
swap:'M3 7h17l-4-4M21 17H4l4 4',
keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12.5h.1M10 12.5h.1M14 12.5h.1M18 12.5h.1M9 16h6',
select:'M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h9M8 11l4 4 9-11',
target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 6-6m-1 1V4l3-3v3h3l-3 3z',
trend:'M3 20l6-7 4 3 8-10m-6 0h6v6',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2zM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5',
route:'M8 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm14 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM8 5h9a3.5 3.5 0 1 1 0 7H7a3.5 3.5 0 1 0 0 7h9',
note:'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2zM2 8h4m-4 8h4m4-8h6m-6 4h4',
arrow:'M3 12h17m-7-7 7 7-7 7',

gear:'M10 2h4l.6 2.5 2 .9L19 4.2l2.8 3-1.3 2.2.7 1.6 1.8.5v3l-2.4.6-.9 1.8.9 2-2.7 2.3-2.1-1.1-1.7.6-.6 2.1H10l-.6-2.4-1.9-.8-2.2 1-2.5-2.7L4 15.7l-.7-1.8L1 13.3V10l2.5-.6.8-1.8-1-2.1 2.8-2.3 2.1 1.2 1.4-.4z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
wave:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
spark:'M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9z M19 2v6m-3-3h6',
restart:'M3 4v6h6M4 9a8.5 8.5 0 1 1 0 7',
muted:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
slow:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 6v6l4 2',
speaker:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
lookup:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zM15 15l6 6',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
cards:'M8 5h12v16H8z M5 17L2 4l12-2',
chart:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
quiz:'M3 9l9-5 9 5-9 5z M6 11v6q6 5 12 0v-6 M21 9v7',
shuffle:'M3 6h2c6 0 8 12 14 12h2l-3-3m3 3-3 3 M3 18h2q2 0 4-3 M15 8q2-2 4-2h2l-3-3m3 3-3 3',
star:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z',
flip:'M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6 M21 14a9 9 0 0 1-16 4l-2-3m0 6v-6h6',
left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',yes:'M4 12l5 5L20 6'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const art='<img class="art" src="spring.webp" alt="" draggable="false">'
const main=document.querySelector('main'),nav=document.querySelector('nav')
// Keep these ordered separately from the original deck so its saved IDs stay stable.
const voiced=`が ga がくふ gakufu bản nhạc
ぎ gi ぎんか ginka đồng xu bạc
ぐ gu ぐんて gunte găng tay lao động
げ ge げんき genki khỏe mạnh
ご go ごはん gohan cơm
ざ za ざる zaru rổ tre
じ ji じかん jikan thời gian
ず zu みず mizu nước
ぜ ze かぜ kaze gió
ぞ zo ぞう zou voi
だ da だんご dango bánh viên dango
ぢ ji はなぢ hanaji chảy máu mũi
づ zu みかづき mikazuki trăng lưỡi liềm
で de でんわ denwa điện thoại
ど do どようび doyoubi thứ Bảy
ば ba ばら bara hoa hồng
び bi びん bin chai
ぶ bu ぶた buta lợn
べ be べんとう bentou cơm hộp
ぼ bo ぼうし boushi mũ`.split('\n').map(line=>line.split(' '))
const semiVoiced=`ぱ pa ぱん pan bánh mì
ぴ pi ぴんく pinku màu hồng
ぷ pu ぷりん purin bánh flan
ぺ pe ぺん pen bút
ぽ po ぽすと posuto hòm thư`.split('\n').map(line=>line.split(' '))
const hiraDecks=[
 {key:'kana1',name:'Cơ bản',prefix:'k',cards:alphabet},
 {key:'dakuten1',name:'Âm đục',prefix:'d',cards:voiced,bases:'かきくけこさしすせそたちつてとはひふへほ',mark:'゛'},
 {key:'handakuten1',name:'Âm bán đục',prefix:'p',cards:semiVoiced,bases:'はひふへほ',mark:'゜'},
 {key:'yoon1',name:'Âm ghép',prefix:'y',cards:glides,columns:3},
 {key:'choon1',name:'Trường âm',prefix:'l',cards:longVowels,columns:2},
 {key:'sokuon1',name:'Âm ngắt',prefix:'s',cards:stops,columns:2}
]

// Each combined card retains its original artwork, row, hint and daily identity.
const origin=new Map()
const allCards=[]
for(const deck of hiraDecks){
 deck.cards.forEach((card,index)=>{
  origin.set(card,{deck,index})
  allCards.push(card)
 })
}
hiraDecks.push({key:'allKana1',name:'Toàn bộ',cards:allCards})

// Preserve k0…k103 and use the matching Hiragana spelling for recorded audio.
const toKata=text=>text.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
const kataDecks=hiraDecks.slice(0,4).map(({key,name,cards,columns})=>{
 const deck={key:'kata-'+key,name,columns,kata:true}
 deck.cards=cards.map(([h,rom],index)=>{
  const item=[toKata(h),rom,h]
  origin.set(item,{deck,index})
  return item
 })
 return deck
})
const kataCards=kataDecks.flatMap(d=>d.cards)
kataDecks.push({key:'allKata1',name:'Toàn bộ',kata:true,cards:kataCards})
// This quiz-only collection shares card references and never replaces letterDeck.
const counterparts=new Map()
const hiraByFace=new Map(allCards.map(card=>[card[0],card]))
for(const kata of kataCards){
 const hira=hiraByFace.get(kata[2])
 counterparts.set(hira,kata[0])
 counterparts.set(kata,hira[0])
}
const blendKey='bothKana1'
const blendDecks=kataDecks.map(({name,cards},i)=>({
 name,cards:[...(i===kataDecks.length-1?allCards:hiraDecks[i].cards),...cards]
}))
const blended=()=>storageKey===blendKey
const isKata=item=>!!origin.get(item)?.deck.kata
const scriptName=item=>isKata(item)?'Katakana':'Hiragana'
const registeredDecks=[...hiraDecks,...kataDecks]
const decksFor=key=>key===blendKey?blendDecks:kataDecks.some(d=>d.key===key)?kataDecks:hiraDecks
let kanaDecks=decksFor(records.get('letterDeck'))
function openAlphabet(kata){
 kanaDecks=kata?kataDecks:hiraDecks
 letters=kanaDecks[0]
 records.put('letterDeck',letters.key)
 filter=0
 loadDeck(false)
 openMode(1)
}
const deckSamples=decks=>decks===kataDecks?['ア','ガ','パ','キャ','全']:['あ','が','ぱ','きゃ','ああ','っ','全']

const roman=Object.fromEntries([...alphabet,...voiced,...semiVoiced,...glides].map(([letter,sound])=>[letter,sound]))
function romanize(word){
 // Keep long vowels in kana spelling so learners can type them (ou, uu, ei).
 let result=''
 for(let i=0;i<word.length;i++){
  const ch=word[i],next=word[i+1]
  if(ch==='っ'){
   const following=roman[next]
   result+=following.startsWith('ch')?'t':following[0]
  }else if(ch==='ん'&&next&&'あいうえおやゆよ'.includes(next))result+="n'"
  else if(next&&'ゃゅょ'.includes(next)){result+=roman[ch+next];i++}
  else result+=roman[ch]
 }
 return result
}
const wordGroups=['Toàn bộ','Cơ bản','Âm đục','Âm bán đục','Âm ghép','Trường âm','Âm ngắt']
let group=Number(records.get('wordGroup'))||0
if(!wordGroups[group])group=0
const wordIds=words.map((_,i)=>i)
const groupIds=wordGroups.map((_,g)=>wordIds.filter(i=>g===0||g===(i<500?1:2+Math.floor((i-500)/100))))
let wordState
function chooseWords(g){
 if(group===g)return
 group=g
 records.put('wordGroup',String(group))
 topic='';filter=0
 loadDeck(true)
 openMode(mode)
}
function wordOptions(){
 const samples=['全','あ','が','ぱ','きゃ','ああ','っ']
 const known=new Set(wordState.known)
 return wordGroups.map((name,g)=>{
  const part=groupIds[g]
  return `<button aria-pressed="${g===group}" onclick="deckBox.close();chooseWords(${g})">
  <span class="sample" lang="ja">${samples[g]}</span><span>${name}<small>Đã nhớ ${part.filter(i=>known.has(i)).length} / ${part.length} từ</small></span><span class="radio"></span></button>`
 }).join('')
}
let vocab,data,ids,s,storageKey,deckSnapshot
let letters=kanaDecks.find(deck=>deck.key===records.get('letterDeck'))||kanaDecks[0]
function chooseLetters(index){
 if(letters===kanaDecks[index])return
 letters=kanaDecks[index]
 records.put('letterDeck',letters.key)
 filter=0
 loadDeck(false)
 openMode(mode)
}
const deckBox=document.getElementById('decks')
deckBox.addEventListener('click',e=>{
 if(e.target!==deckBox)return
 const r=deckBox.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)deckBox.close()
})
function deckOptions(){
 if(vocab)return wordOptions()
 const samples=deckSamples(kanaDecks)
 return kanaDecks.map((deck,i)=>{
  const known=records.deck(deck.key,deck.cards.length)?.known?.length||0
  return `<button aria-pressed="${letters===deck}" onclick="deckBox.close();chooseLetters(${i})">
   <span class="sample" lang="ja">${samples[i]}</span><span>${deck.name}<small>Đã nhớ ${known} / ${deck.cards.length} thẻ</small></span>
   <span class="radio"></span></button>`
 }).join('')
}
function openDecks(){
 if(mode===2&&(writing?mixedPen():matchDirection||quizGroups)){openTestSetup();return}
 if(writing){openPenPicker();return}
 deckBox.classList.toggle('vocab',vocab)
 deckBox.querySelector('h2').textContent=vocab?'Chọn nhóm từ vựng':'Chọn bộ học'
 deckBox.querySelector('.deck-picker').innerHTML=deckOptions()
 deckBox.showModal()
 deckBox.querySelector('[aria-pressed=true]').focus()
}
function brand(){
 const name='<strong>'+(typingQuiz(matchDirection)?'Nhập Romaji':romanQuiz(matchDirection)?'Chọn Kana':matchDirection?'Ghép chữ':blended()?'Trộn':(writing?!penWords():!vocab)&&letters.kata?'Katakana':'Hiragana')+'</strong>'
 const label=isRowQuiz(quizGroups)?quizGroups.length+' hàng · '+(writing?penIds.length+' thẻ':q.length+' câu'):matchDirection?({h:'あ → ア',k:'ア → あ',both:'あ ↔ ア','roman-h':'a → あ','roman-k':'a → ア','roman-both':'あ / ア','type-h':'あ → a','type-k':'ア → a','type-both':'あ / ア'})[matchDirection]+' · '+q.length+' câu':blended()?'あ + ア · '+(writing?penIds.length+' thẻ':q.length+' câu'):writing?penName()+' · '+penIds.length+(penWords()?' từ':penCategory()===0?' chữ':' thẻ'):mode===2&&quizGroups?quizGroups.length+' nhóm · '+q.length+' câu':vocab?wordGroups[group]+' · '+ids.length+' từ':letters.name+' · '+ids.length+' thẻ'
 return `<h1><button class="deck-back" aria-label="Quay lại" onclick="campus.academy.backFromDeck()">${icon('left')}</button><button class="deck-trigger" aria-haspopup="dialog" aria-controls="${mode===2&&(writing?mixedPen():matchDirection||quizGroups)?'test-setup':writing?'pen-picker':'decks'}" onclick="openDecks()">${name}<span>${label} ${icon('right')}</span></button></h1>`
}
function kanaTip(i){
 const {deck,index}=origin.get(data[i])
 if(deck.kata){
  const [c,small]=data[i][0],base=c.normalize('NFD')[0]
  if(small)return c+' + '+small+' nhỏ · Đọc liền một nhịp'
  if(c!==base)return base+' + '+(c.normalize('NFD')[1]==='\u3099'?'゛':'゜')+' → '+c
  return ({シ:'Hai nét ngắn bên trái, nét dài đi lên',ツ:'Hai nét ngắn phía trên, nét dài đi xuống',ソ:'Nét dài đi xuống từ bên phải',ン:'Nét dài đi lên từ bên trái',ヲ:'Thường đọc là “o”'})[c]||'Cùng âm với '+data[i][2]
 }
 if(deck.cards===glides){
  const [base,small]=data[i][0]
  return base+' + '+small+' · Đọc liền trong một nhịp'
 }
 if(deck.columns===2)return data[i][3]
 if(!deck.mark)return letterHints[index]
 const [letter]=letters.cards[i]
 const extra=letter==='ぢ'?' · Đọc như じ':letter==='づ'?' · Đọc như ず':''
 return `<span class="formula" lang="ja">${deck.bases[index]} + ${deck.mark} → ${letter}</span>${extra}`
}
function loadDeck(useWords,blend=false){
 quizGroups=undefined
 matchDirection=undefined;matchRetry=false
 vocab=useWords
 data=blend?blendDecks.at(-1).cards:vocab?words:letters.cards
 ids=data.map((_,i)=>i)
 storageKey=blend?blendKey:vocab?'words1':letters.key
 records.put('activeDeck',storageKey)
 s=records.deck(storageKey,ids.length)||{deck:ids.slice(),pos:0,stars:[],known:[]}
 deckSnapshot=records.get(storageKey)
 if(typeof s.random!=='boolean')s.random=s.deck.some((id,i)=>id!==i)
 // Older versions kept mastered cards in the saved deck.
 const nextActive=s.deck.slice(s.pos).concat(s.deck.slice(0,s.pos)).find(i=>!s.known.includes(i))
 s.deck=s.deck.filter(i=>!s.known.includes(i))
 s.pos=Math.max(0,s.deck.indexOf(nextActive))
 if(vocab){
  wordState=s
  ids=groupIds[group]
  if(group){
   const inGroup=new Set(ids)
   const only=i=>inGroup.has(i)
   const current=s.deck[s.pos]
   const deck=s.deck.filter(only)
   s={...s,deck,known:s.known.filter(only),stars:s.stars.filter(only),pos:Math.max(0,deck.indexOf(current))}
  }
 }
}
// A group is a view over the same 1,000 IDs. Keep other groups in place.
// Merge changes made in another tab relative to the last deck we saw.
function reconcileDeck(){
 if(records.get(storageKey)===deckSnapshot)return
 const latest=records.deck(storageKey,data.length)
 if(!latest)return
 const before=records.parse(deckSnapshot)
 const active=new Set(ids)
 for(const field of ['stars','known']){
  const previous=new Set(before?.[field]||[]),local=new Set(s[field])
  const merged=new Set(latest[field].filter(i=>active.has(i)))
  for(const i of previous)if(!local.has(i))merged.delete(i)
  for(const i of local)if(!previous.has(i))merged.add(i)
  s[field]=[...merged]
 }
 const known=new Set(s.known),current=s.deck[s.pos]
 s.deck=s.deck.filter(i=>!known.has(i))
 const remaining=new Set(s.deck)
 for(const id of ids)if(!known.has(id)&&!remaining.has(id))s.deck.push(id)
 s.pos=Math.max(0,s.deck.indexOf(current))
 if(vocab)wordState=group?latest:s
}
function saveStudy(){
 reconcileDeck()
 if(!vocab||!group){
  records.write(storageKey,s)
  deckSnapshot=records.get(storageKey)
  return
 }
 const active=new Set(ids)
 const outside=i=>!active.has(i)
 let n=0
 const deck=[]
 for(const id of wordState.deck){
  if(outside(id))deck.push(id)
  else if(n<s.deck.length)deck.push(s.deck[n++])
 }
 deck.push(...s.deck.slice(n))
 const current=wordState.deck[wordState.pos]
 wordState={...wordState,deck,pos:Math.max(0,deck.indexOf(s.deck[s.pos]??current)),random:s.random,
  stars:wordState.stars.filter(outside).concat(s.stars),known:wordState.known.filter(outside).concat(s.known)}
 records.write(storageKey,wordState)
 deckSnapshot=records.get(storageKey)
}
loadDeck(records.get('activeDeck')==='words1',records.get('activeDeck')===blendKey)
function switchDeck(useWords,page=0){
 if(blended()||vocab!==useWords){lookupQuery='';loadDeck(useWords);filter=0}
 openMode(page)
}
const resetBox=document.getElementById('reset-progress')
let mode=0,filter=0,back=false,q=[],step=0,score=0,choice=null
function shuffle(list){
 let a=list.slice()
 for(let j=a.length-1;j>0;j--){
  let k=Math.floor(Math.random()*(j+1))
  ;[a[j],a[k]]=[a[k],a[j]]
 }
 return a
}
function change(list,i,add){
 if(add&&!list.includes(i))list.push(i)
 if(!add&&list.includes(i))list.splice(list.indexOf(i),1)
}
function openMode(m,keepRound=false){
 if(!keepRound){
  rounds.clear()
  if(mode!==2||m!==2)listening=writing=false
 }

 if(m!==2){fullQuiz=false;quizGroups=undefined;matchDirection=undefined}
 mode=m;back=false;window.scrollTo(0,0)
 if(m===2){
  // A finished deck remains available for quizzes without resetting study progress.
  matchRetry=false;typedAnswer=''
  q=quizGroups?mixedRound(fullQuiz,true):fullQuiz?shuffle(ids):learning.shortRound()
  options=[];quizMissed=[]
  step=score=0
  choice=null
 }
 if(writing)beginWriting()
 render()
 enterPage()
 if(listening)playQuestion()
}
window.goBack=()=>{
 const menu=document.querySelector('#topic-menu[open]')
 if(numberLesson.open)numberLesson.close()
 else if(theoryBox.open)backTheory()
 else if(tipsBox.open)tipsBox.close()
 else if(testSetup.open)testSetup.close()
 else if(resetBox.open)resetBox.close()
 else if(settingsBox.open)settingsBox.close()
 else if(campus.box.open)return campus.back()
 else if(penBox.open)penBox.close()
 else if(practiceBox.open)practiceBox.close()
 else if(main.querySelector('#pen-tools-dialog[open]'))main.querySelector('#pen-tools-dialog').close()
 else if(deckBox.open)deckBox.close()
 else if(menu)menu.close()
 else if(back){back=false;render()}
 else campus.academy.backFromDeck()
 return true
}
// Count a card once per local calendar day, even after revisiting it.
const dailyIds=new Set(wordIds.map(i=>'words1-'+i))
for(const {deck,index} of origin.values())dailyIds.add(deck.key+'-'+index)
function todayCards(){
 const log=records.read('practiceDay',x=>typeof x?.date==='string'&&Array.isArray(x.cards)&&
    new Set(x.cards).size===x.cards.length&&x.cards.every(c=>dailyIds.has(c)),
  x=>({date:x?.date===new Date().toDateString()?x.date:'',cards:Array.isArray(x?.cards)?[...new Set(x.cards.filter(c=>dailyIds.has(c)))]:[]}))
 const date=new Date().toDateString()
 return log&&log.date===date?log:{date,cards:[]}
}
function recordPractice(index){
 const log=todayCards()
 const source=origin.get(data[index])
 change(log.cards,vocab?storageKey+'-'+index:source.deck.key+'-'+source.index,true)
 records.write('practiceDay',log)
}
function move(n,known,release){
 if(!s.deck.length)return
 if(known!==undefined){
  cue(known?'right':'left')
  const current=s.deck[s.pos]
  recordPractice(current)
  learning.record(learning.key(data[current]),'self',known,'Thẻ cần ôn',known?2:0)
  s.deck=s.deck.slice(s.pos+1).concat(s.deck.slice(0,s.pos))
  s.pos=0
  if(known)s.known.push(current)
  else {
   // Leave at least one intervening card whenever possible.
   const delay=s.deck.length?1+Math.floor(Math.random()*s.deck.length):0
   s.deck.splice(delay,0,current)
  }
 }else if(s.random && n===1 && s.pos===s.deck.length-1)newRound()
 else s.pos=(s.pos+n+s.deck.length)%s.deck.length
 back=false
 if(known===undefined)render()
 else cardChange('swipe',known?1:-1,release)
 if(known){
  main.querySelector('.track').classList.add('earned')
  const finish=main.querySelector('.finish h2')
  celebrate(finish||main.querySelector('.actions button:last-child'),!!finish)
 }
}
function select(i){
 if(s.known.includes(i)){campus.review([learning.key(data[i])]);return}
 if(s.deck.includes(i)){s.pos=s.deck.indexOf(i);openMode(0)}
}
function newRound(){
 const first=s.deck[s.pos]
 s.deck=shuffle(s.deck);s.pos=0
 if(s.deck[0]===first)s.deck.reverse()
}
function mix(){
 s.random=!s.random
 if(s.random)newRound()
 else {
  const current=s.deck[s.pos]
  s.deck.sort((a,b)=>a-b)
  s.pos=Math.max(0,s.deck.indexOf(current))
 }
 if(mode){saveStudy();return}
 back=false
 if(settingsBox.open)render()
 else cardChange('shuffle',1)
}
function clearProgress(){
 s.known=[];s.deck=ids.slice();s.pos=0
 if(resetBox.open && resetBox.querySelector('input').checked)s.stars=[]
 if(s.random)newRound()
 else s.pos=0
 if(resetBox.open)resetBox.close()
 openMode(0)
}
function star(){
 let i=s.deck[s.pos];change(s.stars,i,!s.stars.includes(i));render()
 pop(main.querySelector('.star'))
 if(s.stars.includes(i))celebrate(main.querySelector('.star'))
}
function progress(label,n,total){
 const metric=mode===2&&q.length?'Đúng · '+score+'/'+q.length:'Hôm nay · '+todayCards().cards.length+' thẻ'
 return `<div class="row progress"><span>${label} <b>${n}</b> / ${total}</span><button class="daily" onclick="campus.home()" aria-label="${metric} · Về Hôm nay">${icon(mode===2?'yes':'target')} ${metric}</button></div>
 <div class="track" role="progressbar" aria-label="${label}" aria-valuenow="${n}" aria-valuemax="${total}"><div style="width:${n*100/total}%"></div></div>`
}
function complete(){
 return progress('Đã nhớ',ids.length,ids.length)+`<div class="panel finish">${art}<h2>Bạn đã nhớ đủ ${ids.length} ${vocab?'từ':'thẻ'}!</h2>
 <small>Học lại để luyện thêm một lượt.</small>
 <button class="primary" onclick="clearProgress()">Học lại</button></div>`
}
function askReset(){
 resetBox.querySelector('input').checked=false
 resetBox.querySelector('p').textContent=vocab?`Đặt lại ${ids.length} từ trong nhóm ${wordGroups[group]}. Tiến độ được dùng chung với danh sách 1.000 từ.`:`Tiến độ ${vocab?'Từ vựng':letters.name} sẽ về 0/${ids.length}. Các bộ khác vẫn giữ nguyên.`
 resetBox.showModal()
}
function highlightSound(kana,category){
 const patterns={
  'Âm đục':/[がぎぐげござじずぜぞだぢづでどばびぶべぼ]/g,
  'Âm bán đục':/[ぱぴぷぺぽ]/g,
  'Âm ghép':/.[ゃゅょ]/g,
  'Âm ngắt':/っ/g,
  'Trường âm':/[かがさざただなはばぱまやらわあ]あ|[きぎしじちにひびぴみりい]い|[くぐすずつぬふぶぷむゆるうゅ]う|[けげせぜてでねへべぺめれえ][いえ]|[こごそぞとどのほぼぽもよろおょ][うお]/g
 }
 return patterns[category]?kana.replace(patterns[category],'<mark>$&</mark>'):kana
}
function wordFace(kana,meaning,category){
 const size=Math.min(76,76/kana.length)
 return `<span class="term" lang="ja" style="font-size:min(${size}vw,${size*4.8}px,13vh)">${meaning?highlightSound(kana,category):kana}</span>`+
 (meaning?`<strong class="reading">${campus.academy.reveal('w'+words.findIndex(w=>w[0]===kana),romanize(kana))}</strong><span class="meaning">${meaning}</span>`:'' )
}
function picture(i){
 const alt=vocab?words[i][1]:data[i].slice(4).join(' ')
 const source=origin.get(data[i])
 if(source?.deck.kata){
  const glyphs=[...data[i][0]]
  const strokes=glyphs.map((c,j)=>'<g transform="translate('+109*j+' 0)">'+handwriting.paths(c).map((d,n)=>'<path stroke="'+['#bd4058','#168674','#9462ba','#bd7924'][n%4]+'" d="'+d+'"/>').join('')+'</g>').join('')
  return '<svg class="picture kana-model" aria-hidden="true" viewBox="0 0 '+109*glyphs.length+' 109" fill="none" stroke-width="5" stroke-linecap="round">'+strokes+'</svg>'
 }
 const image=vocab?'w'+i:source.deck.prefix+source.index
 return `<img class="picture" draggable="false" alt="${alt}" src="${pictures[image]}">`
}
// Start playback only from a tap. Rendering a bookmark or a new card stays silent.
let activeSound=null
function stopSound(){
 if(activeSound){
  activeSound.pause()
  activeSound=null
 }
 const button=main.querySelector('.listen.playing')
 if(button)button.classList.remove('playing')
}
function pronounce(slow=false){
 if(!soundEnabled || mode || !back || !s.deck.length)return
 playItem(data[s.deck[s.pos]],slow)
}
function playItem(item,slow){
 stopSound()
 const native=learning.recording(learning.get(learning.key(item)))
 const audio=origin.get(item)?.deck.kata?item[2]:item[0]
 const clip=native||(origin.get(item)?.deck.columns?syllableAudio[audio]:pronunciations[audio])
 const sound=new Audio()
 const selector=slow?'.listen.slow':'.listen.normal'
 sound.defaultPlaybackRate=slow?0.65:1
 sound.preservesPitch=true
 activeSound=sound
 function finish(failed){
  if(activeSound!==sound)return
  stopSound()
  const label=main.querySelector(selector+' span')
  if(label)label.textContent=failed?'Thử lại':slow?'Nghe chậm':'Nghe lại'
 }
 sound.onended=()=>finish(false)
 sound.onerror=()=>finish(true)
 main.querySelector(selector).classList.add('playing')
 sound.src='data:audio/mpeg;base64,'+clip
 sound.playbackRate=sound.defaultPlaybackRate
 sound.play().catch(()=>finish(true))
}
function flipCard(){
 cue('flip')
 back=!back
 cardChange('flip',back?1:-1)
 if(back&&preferences.autoRead)pronounce()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSound()})
window.addEventListener('pagehide',stopSound)
const wideStudy=matchMedia('(orientation:landscape) and (min-width:900px) and (min-height:650px)')
function showSidebar(){
 main.querySelector('.sidebar')?.remove()
 if(!wideStudy.matches||mode)return
 main.insertAdjacentHTML('beforeend',`<section class="sidebar"><h2>${vocab?'Nhóm từ vựng':'Bộ học'}</h2><div class="deck-picker">${deckOptions()}</div></section>`)
}
wideStudy.addEventListener('change',showSidebar)
function study(){
 if(!s.deck.length)return complete()
 return progress(vocab?'Từ đã nhớ':'Đã nhớ',s.known.length,ids.length)+`
 <div class="stage">${cardFace(s.deck[s.pos],back)}</div>
 <div class="actions"><button onclick="move(1,false)">Ôn lại</button><button onclick="move(1,true)">Đã nhớ</button></div>`
}
function cardFace(i,back){
 const [kana,rom,word,reading,...meaning]=data[i]
 const deck=origin.get(data[i])?.deck,columns=deck?.columns
 const beats=columns===2?word.split('・').map((c,j)=>{
  const focus=kana.includes('っ')?c==='っ':longBeats[kana].includes(j)
  return `<span class="${focus?'focus':''}">${c}</span>`
 }).join(''):''
 const kataBack=back&&deck?.kata?
  `<span class="pair"><span lang="ja">${kana}</span><strong class="answer">${rom}</strong></span><span class="example" lang="ja">${word}</span><small>Hiragana · ${[...kana].map(c=>handwriting.paths(c).length).join(' + ')} nét Katakana</small>`:''
 return `<div class="wrap"><button class="card ${back?'illustrated':''}" onclick="flipCard()">
 ${back?picture(i):''}
 ${kataBack||(beats?back?`<span class="term" lang="ja">${kana}</span><strong class="reading">${rom}</strong><small>${meaning.join(' ')}</small><span class="beats" lang="ja">${beats}</span>`:wordFace(kana):vocab?wordFace(kana,back?rom:null,word):back?`<span class="pair"><span lang="ja">${kana}</span><strong class="answer">${rom}</strong></span><span class="example" lang="ja">${word}</span><small>${reading.replace(/-/g,' ')} · ${meaning.join(' ')}</small>${i===44?'<small>Trợ từ を đọc là “o”</small>':''}`:`<span class="glyph" lang="ja">${kana}</span>`)}
 ${back?(vocab?'':`<span class="memory">${kanaTip(i)}</span>`):`<span class="hint">${icon('flip')} Chạm để lật thẻ</span>${art}<span class="petals" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`}</button>
 <div class="row cardtop"><div class="cardtools">${back?`<button class="listen normal ${activeSound&&activeSound.playbackRate===1?'playing':''}" onclick="pronounce()" aria-label="Nghe lại">${icon('speaker')}<span>Nghe lại</span></button>
 <button class="listen slow ${activeSound&&activeSound.playbackRate<1?'playing':''}" onclick="pronounce(true)" aria-label="Nghe chậm">${icon('slow')}<span>Nghe chậm</span></button>`:''}<button onclick="star()" class="star ${s.stars.includes(i)?'on':''}" aria-label="Đánh dấu" aria-pressed="${s.stars.includes(i)}">${icon('star')}</button></div></div></div>`
}
let lookupQuery=''
let topic=''
let topicNames=[]
function topicLabel(index,count){
 const name=topicNames[index]
 const image=index?'<img alt="" src="'+pictures['w'+words.findIndex(w=>w[2]===name)]+'">':icon('chart')
 return `<span class="topic-icon">${image}</span><span class="topic-name">${name||'Tất cả chủ đề'}</span><small>${count} từ</small>`
}
function topicPicker(list){
 topicNames=['',...new Set(ids.map(i=>words[i][2]))]
 const counts=topicNames.map(t=>t?list.filter(i=>words[i][2]===t).length:list.length)
 const current=topicNames.indexOf(topic)
 return `<button id="topic-trigger" aria-haspopup="dialog" aria-controls="topic-menu" aria-expanded="false" onclick="openTopics()">
 ${topicLabel(current,counts[current])}<span class="topic-arrow">${icon('right')}</span></button>
 <dialog id="topic-menu" aria-label="Chọn chủ đề">
 <div class="topic-scroll">${topicNames.map((t,i)=>`<button aria-pressed="${t===topic}" onclick="chooseTopic(${i})">${topicLabel(i,counts[i])}<span class="topic-check">${t===topic?icon('yes'):''}</span></button>`).join('')}</div></dialog>`
}
function positionTopics(menu=document.querySelector('#topic-menu[open]')){
 if(!menu)return
 const r=document.querySelector('#topic-trigger').getBoundingClientRect()
 const below=(matchMedia("(min-width: 960px)").matches?innerHeight:nav.getBoundingClientRect().top)-r.bottom-18
 const above=r.top-18
 const available=Math.max(above,below)
 const height=Math.max(1,Math.min(8,Math.floor((available-12)/54)))*54+12
 const top=below>=above?r.bottom+8:r.top-height-8
 menu.style.cssText=`left:${r.left}px;top:${top}px;width:${r.width}px;--menu-height:${height}px`
}
function openTopics(){
 const trigger=document.querySelector('#topic-trigger')
 const menu=document.querySelector('#topic-menu')
 const selected=menu.querySelector('[aria-pressed=true]')
 const scroller=menu.firstElementChild
 const y=scrollY
 trigger.setAttribute('aria-expanded','true')
 menu.onclose=()=>{
  trigger.setAttribute('aria-expanded','false')
  document.documentElement.classList.remove('choosing')
  if(trigger.isConnected)window.scrollTo(0,y)
 }
 menu.onclick=e=>{if(e.target===menu)menu.close()}
 menu.onkeydown=e=>{
  const items=[...scroller.children], i=items.indexOf(document.activeElement)
  const next={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:items.length-1}[e.key]
  if(next===undefined)return
  e.preventDefault()
  items[Math.max(0,Math.min(next,items.length-1))].focus()
 }
 document.documentElement.classList.add('choosing')
 // Give the dialog its final bounds before the browser focuses its first option.
 positionTopics(menu)
 menu.showModal()
 selected.focus({preventScroll:true})
 scroller.scrollTop=selected.offsetTop-(scroller.clientHeight-selected.offsetHeight)/2
}
function chooseTopic(i){
 const menu=document.querySelector('#topic-menu')
 menu.close()
 if(topic===topicNames[i])return
 topic=topicNames[i]
 render()
 document.querySelector('#topic-trigger').focus({preventScroll:true})
}
window.addEventListener('resize',()=>positionTopics())
function kanaGrid(list){
 if(!list.length)return filter===1?'Bạn đã nhớ cả '+ids.length+' thẻ!':'Chạm ngôi sao trên thẻ để lưu chữ vào đây.'
 const sections=new Map()
 for(const i of list){
  const {deck,index}=origin.get(data[i])
  if(!sections.has(deck))sections.set(deck,[])
  const column=!filter&&(deck.cards===alphabet||deck===kataDecks[0])?({36:3,37:5,44:5,45:1}[index]||'auto'):'auto'
  const known=s.known.includes(i)
  sections.get(deck).push(`<button ${known?'class="known"':''} onclick="select(${i})" style="grid-column:${column}"><span lang="ja">${data[i][0]}</span><small>${data[i][1]}</small>${s.stars.includes(i)?'<b>★</b>':''}</button>`)
 }
 return [...sections].map(([deck,buttons])=>`${letters===kanaDecks.at(-1)?'<h3>'+deck.name+'</h3>':''}<div class="grid cols-${deck.columns||5}">${buttons.join('')}</div>`).join('')
}
function kanaOption(deck,i){
 return `<button aria-pressed="${deck===letters}" onclick="chooseLetters(${i})">${deck.name}</button>`
}
function chart(){
 let list=ids.filter(i=>!filter||(filter===1?!s.known.includes(i):s.stars.includes(i)))
 return `${vocab?`<div class="row lookup-title"><h2>${group?wordGroups[group]:'Tra từ vựng'}</h2><button id="open-numbers" aria-haspopup="dialog" aria-controls="numbers" onclick="openNumbers()">Số &amp; tuổi ${icon('right')}</button></div>`:''}<div class="filters">${['Tất cả','Cần ôn','Đã đánh dấu'].map((t,j)=>`<button class="${j===filter?'selected':''}" onclick="filter=${j};render()">${t}</button>`).join('')}</div>
 ${vocab?`${group>1?'':topicPicker(list)}
 <input class="word-search" type="search" placeholder="Tìm kana, Romaji hoặc nghĩa" aria-label="Tìm trong bộ từ"><p class="word-empty" hidden>Không tìm thấy từ phù hợp.</p>
 <div class="wordlist">${list.filter(i=>!topic||data[i][2]===topic).map(i=>`<button ${s.known.includes(i)?'class="known"':''} onclick="select(${i})"><img loading="lazy" src="${pictures['w'+i]}" alt=""><span lang="ja">${data[i][0]}</span><small>${data[i][1]}</small><b>${s.stars.includes(i)?'★':''}${s.known.includes(i)?'✓':''}</b></button>`).join('')||'<p>Không có từ nào trong mục này.</p>'}</div><button type="button" class="more-words" hidden></button>`:''}
 ${vocab?'':'<button class="row-practice" onclick="openRowPractice()">'+icon('chart')+' Luyện theo hàng '+icon('right')+'</button><div class="kana-list">'+kanaGrid(list)+'</div>'}`
}
let options=[],quizMissed=[]
function retryMatching(){
 const missed=new Set(quizMissed.map(e=>e.id))
 q=shuffle(q.filter(i=>missed.has(learning.key(data[i]))))
 matchRetry=true;typedAnswer=''
 options=[];quizMissed=[];step=score=0;choice=null
 window.scrollTo(0,0);render();enterPage()
}
function typingQuestion(item){
 const graded=choice!==null,ok=choice===q[step]
 const feedback=graded?`<span>${ok?'Chính xác!':'Đáp án đúng:'} <b lang="ja">${item[0]}</b> · ${item[1]}</span>
 <button type="button" class="primary" onclick="nextQuestion()">${step===q.length-1?'Xem kết quả':'Câu tiếp theo'} ${icon('right')}</button>`:''
 return progress(scriptName(item),step+1,q.length)+`
 <div class="panel question">${art}<span class="glyph" lang="ja">${item[0]}</span></div>
 <form class="type-reading" autocomplete="off">
  <label for="romaji-input">Nhập cách đọc bằng Romaji</label>
  <input id="romaji-input" lang="en" inputmode="text" enterkeyhint="done" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" required placeholder="Gõ Romaji" ${graded?'readonly class="'+(ok?'right':'wrong')+'"':''}>
  ${graded?'':'<button class="primary" type="submit">Kiểm tra</button>'}
 </form>
 <div id="feedback" role="status">${feedback}</div>`
}
function saveQuiz(){
 records.put('activeQuiz',JSON.stringify({key:storageKey,groups:quizGroups,direction:matchDirection,retry:matchRetry||undefined,
  typed:typingQuiz(matchDirection)?typedAnswer:undefined,q,step,score,choice,options,listening,fullQuiz,missed:quizMissed}))
}
// On mobile the keyboard can shrink only the visual viewport.
function fitTypingViewport(){
 if(!main.querySelector('.type-reading'))return
 const view=window.visualViewport
 const compact=!!view&&view.scale===1&&innerHeight-view.height>100
 main.classList.toggle('typing-keyboard',compact)
 if(compact)main.style.setProperty('--typing-height',view.height+'px')
}
window.visualViewport?.addEventListener('resize',fitTypingViewport)
function bindTyping(){
 const input=main.querySelector('#romaji-input')
 if(!input)return
 input.value=typedAnswer
 if(choice!==null){
  main.querySelector('#feedback button').focus({preventScroll:true})
  return
 }
 const submit=input.form.querySelector('button')
 submit.disabled=!typedAnswer.trim()
 input.oninput=()=>{
  typedAnswer=input.value.slice(0,24)
  submit.disabled=!typedAnswer.trim()
  saveQuiz()
 }
 input.form.onsubmit=e=>{
  e.preventDefault()
  if(choice!==null||!input.value.trim())return
  typedAnswer=input.value.slice(0,24)
  answer(correctReading(data[q[step]],typedAnswer)?q[step]:-1)
 }
 input.focus({preventScroll:true})
}
function answer(i){
 if(choice!==null)return
 choice=i
 const skill=listening?'listen':'read',id=learning.key(data[q[step]])
 if(i!==q[step])quizMissed.push({id,skill})
 const response=typingQuiz(matchDirection)?'Đã nhập '+typedAnswer.normalize('NFKC').replace(/[^a-zA-Z ]/g,'').trim():
  'Đã chọn '+(matchDirection?matchingAnswer(data[i]):data[i][listening?0:1])
 learning.record(id,skill,i===q[step],response)
 cue(i===q[step]?'correct':'wrong')
 if(i===q[step])score++
 render()
 if(i===q[step]){
  pop(main.querySelector('.right'))
  celebrate(main.querySelector('.right'))
 }else animateUI(main.querySelector('.wrong'),[0,-6,5,-3,2,0].map(x=>({transform:'translateX('+x+'px)'})),300)
 const next=main.querySelector("#feedback button")
 next.focus({preventScroll:true})
 const overflow=next.getBoundingClientRect().bottom-innerHeight+16
 if(overflow>0)window.scrollBy(0,overflow)
}
// Keep the same answer order and any already-graded choice across process restarts.
function restoreQuiz(){
 const x=records.parse(records.get('activeQuiz'))
 const pool=x?.groups===undefined?ids:matchPool(x.groups,x.key,x.direction)
 if(!pool||x?.groups&&vocab&&group!==0)return
 const allowed=new Set(pool)
 const validIds=(a,set=allowed)=>Array.isArray(a)&&a.length<=set.size&&new Set(a).size===a.length&&a.every(i=>set.has(i))
 if(!x||blended()&&!x.groups||x.key!==storageKey||!validIds(x.q)||!validMatchRound(x,pool)||(!x.direction&&(x.fullQuiz===true?x.q.length!==pool.length:x.groups?x.q.length!==Math.min(10,pool.length):x.q.length>10))||
    !Number.isInteger(x.step)||x.step<0||x.step>=x.q.length||
    (!typingQuiz(x.direction)&&(!validIds(x.options,new Set(optionPool(pool,x.groups,x.key,x.q[x.step])))||x.options.length!==4||!x.options.includes(x.q[x.step])||
    (x.choice!==null&&!x.options.includes(x.choice))))||
    (x.listening!==undefined&&typeof x.listening!=='boolean')||
    (!typingQuiz(x.direction)&&new Set(x.options.map(i=>x.direction?counterparts.get(data[i]):x.listening?soundKey(i):data[i][1])).size!==4)||
    !Number.isInteger(x.score)||x.score<Number(x.choice===x.q[x.step])||x.score>x.step+Number(x.choice===x.q[x.step]))return
 const answered=new Set(x.q.slice(0,x.step+Number(x.choice!==null)).map(i=>vocab?'w'+i:isKata(data[i])?'k'+kataCards.indexOf(data[i]):'h'+allCards.indexOf(data[i])))
 quizMissed=Array.isArray(x.missed)?x.missed.filter(e=>e&&e.skill===(x.listening?'listen':'read')&&answered.delete(e.id)):[]
 matchDirection=x.direction;matchRetry=x.retry===true
 typedAnswer=typingQuiz(matchDirection)?x.typed:''
 quizGroups=x.groups
 fullQuiz=x.fullQuiz===true
 listening=x.listening===true
 ;({q,step,score,choice,options}=x)
 mode=2
}
function resultSummary(correct,total,caption='câu đúng'){
 const percent=Math.round(100*correct/Math.max(1,total))
 return `<div class="score13">
  <div class="score-ring${total>=100?' extended':''}" style="--score:${percent}%"><strong>${correct}<span>/${total}</span></strong></div>
  <p>${caption}</p>
 </div>`
}
function quizResult(){
 const missed=new Set(quizMissed.map(e=>e.id))
 const review=q.filter(i=>missed.has(learning.key(data[i])))
 const hint=review.length?'Ôn lại những câu còn nhầm trước khi chuyển bài.':'Bạn đã trả lời đúng tất cả các câu.'
 const retry=matchDirection?'retryMatching()':'campus.drill(quizMissed,()=>campus.box.close())'
 return `<section class="result13" aria-labelledby="result-title">
  <h2 id="result-title">Kết quả</h2>
  ${resultSummary(score,q.length)}
  <p>${hint}</p>
  ${review.length?'<button class="primary retry-errors" onclick="'+retry+'">Luyện lại '+review.length+' câu sai '+icon('arrow')+'</button>':''}
  <button class="${review.length?'secondary':'primary'}" onclick="openMode(2,true)">Làm lại</button>
  ${review.length?`<details><summary>Xem đáp án cần ôn</summary>
   ${review.map(i=>{
    const [face,reading]=data[i]
    const pair=matchDirection&&!romanQuiz(matchDirection)&&!typingQuiz(matchDirection)
    return `<div class="review-line"><b lang="ja">${face}</b><span>${pair?counterparts.get(data[i])+' · ':''}${reading}</span></div>`
   }).join('')}
  </details>`:''}
 </section>`
}
function quiz(){
 if(step===q.length)return writing?writingPad():quizResult()
 const i=q[step]
 if(typingQuiz(matchDirection))return typingQuestion(data[i])
 if(choice===null&&!options.includes(i)){
  const candidates=new Map()
  for(const j of optionPool(quizPool(),quizGroups,storageKey,i)){
   if(romanQuiz(matchDirection)){
    // Homophones such as じ and ぢ cannot be competing answers to "ji".
    if(isKata(data[j])===isKata(data[i])&&data[j][1]!==data[i][1])candidates.set(data[j][1],j)
    continue
   }
   if(matchDirection){
    if(j!==i&&isKata(data[j])===isKata(data[i]))candidates.set(counterparts.get(data[j]),j)
    continue
   }
   if(blended()&&listening&&isKata(data[j])!==isKata(data[i]))continue
   const key=listening?soundKey(j):data[j][1]
   if(key!==(listening?soundKey(i):data[i][1]))candidates.set(key,j)
  }
  options=shuffle([i,...shuffle([...candidates.values()]).slice(0,3)])
 }
 if(writing)return writingPad()
 const roman=romanQuiz(matchDirection)
 const prompt=roman?`<div class="panel question">${art}<span class="glyph roman-prompt">${data[i][1]}</span></div>`:listening?listeningPanel():`<div class="panel question">${art}${vocab||origin.get(data[i])?.deck.columns===2?wordFace(data[i][0]):`<span class="glyph" lang="ja">${data[i][0]}</span>`}</div>`
 const feedback=roman?(choice===i?'Đúng! ':'Đáp án: ')+data[i][1]+' → '+data[i][0]:matchDirection?(choice===i?'Đúng! ':'Đáp án: ')+data[i][0]+' → '+counterparts.get(data[i])+' · '+data[i][1]:choice===i?'Chính xác!':'Đáp án đúng là '+data[i][1]
 return progress(roman?'Chọn '+scriptName(data[i]):matchDirection?(isKata(data[i])?'Chọn Hiragana':'Chọn Katakana'):blended()&&listening?'Nghe · '+scriptName(data[i]):listening?'Nghe và chọn':vocab?'Chọn nghĩa tiếng Việt':'Chọn cách đọc',step+1,q.length)+prompt+`
 <div class="choices">${options.map(j=>`<button ${choice===null?'':'disabled'} class="${choice===null?'':j===i?'right':j===choice?'wrong':''}" onclick="answer(${j})">${matchDirection||listening?`<span lang="ja">${matchDirection?matchingAnswer(data[j]):data[j][0]}</span>`:data[j][1]}</button>`).join('')}</div>
 <div id="feedback" role="status">${choice===null?'':(listening?(choice===i?'Đúng! ':'Đáp án: ')+data[i][0]+' · '+data[i][1]:feedback)+ `<button class="primary" onclick="nextQuestion()">${step===q.length-1?'Xem kết quả':'Câu tiếp theo'} ${icon('right')}</button>`}</div>`
}
function bindSwipe(){
 const card=main.querySelector('.card'), wrap=card.parentElement
 const stage=wrap.parentElement
 const buttons=main.querySelectorAll('.actions button')
 let start,dragged=false,earlyControl=null
 stage.onpointerdown=e=>{
  if(e.target.closest(".cardtools"))return
  if(!e.isPrimary || e.button!==0)return
  const folding=wrap.classList.contains('folding')
  earlyControl=null
  const offset=returning && returning.playState==='running'?new DOMMatrixReadOnly(getComputedStyle(wrap).transform).m41:0
  returning=null
  stage.querySelectorAll('.under-card').forEach(el=>el.remove())
  if(wrap.getAnimations)wrap.getAnimations().forEach(effect=>effect.cancel())
  clearEffects()
  if(folding){
   wrap.classList.remove('folding')
   const hit=document.elementFromPoint(e.clientX,e.clientY)
   if(hit)earlyControl=hit.closest('.cardtools button')
  }
  dragged=false
  start={x:e.clientX-offset,y:e.clientY,id:e.pointerId,width:card.offsetWidth,
   last:offset,dx:offset,dy:0,velocity:0,time:e.timeStamp,motion:motionAllowed()}
  if(offset){revealNext();paint()}
  stage.setPointerCapture(e.pointerId)
 }
 stage.addEventListener('click',e=>{
  if(e.target.closest('.cardtools'))return
  if(e.target===stage && !dragged){
   if(earlyControl)earlyControl.click()
   else flipCard()
   return
  }
  if(dragged && e.detail){e.stopImmediatePropagation();e.preventDefault()}
 },true)
 let preview=null,frame=0,returning=null
 function revealNext(){
  if(preview||s.deck.length<2||!start.motion)return
  const next=s.deck[(s.pos+1)%s.deck.length]
  preview=document.createElement('div')
  preview.className='under-card'
  preview.setAttribute('aria-hidden','true')
  preview.inert=true
  preview.innerHTML=cardFace(next,false)
  stage.append(preview)
  fitFace(preview.querySelector(".wrap"))
 }
 function paint(){
  frame=0
  if(!start||!stage.isConnected)return
  const {dx,dy,width,motion,ready}=start
  const amount=Math.min(1,Math.abs(dx)/width)
  const tilt=motion?dx/width*10:0
  const lift=motion?Math.max(-22,Math.min(22,dy*.27))-amount*11:0
  wrap.style.transform=`translate3d(${dx}px,${lift}px,0) rotate(${tilt}deg)`
  if(preview){
   preview.style.transform=deckTransform(amount)
   preview.style.opacity=.74+.26*amount
  }
  buttons[0].classList.toggle('ready',ready && dx<0)
  buttons[1].classList.toggle('ready',ready && dx>0)
 }
 function drag(e){
  if(!start || start.id!==e.pointerId)return
  const x=e.clientX-start.x,y=e.clientY-start.y
  if(!dragged && Math.hypot(x,y)<7)return
  dragged=true
  if(!start.horizontal){
   if(Math.abs(x)<=Math.abs(y)*1.25)return
   start.horizontal=true
   revealNext()
  }
  const dt=e.timeStamp-start.time
  if(dt>0 && (x!==start.last || dt>55)){
   const speed=(x-start.last)/dt
   start.velocity=dt>95?0:start.velocity*.35+speed*.65
   start.last=x
   start.time=e.timeStamp
  }
  start.dx=x*(1-.07*Math.min(1,Math.abs(x)/start.width))
  start.dy=y
  start.ready=Math.abs(x)>=Math.min(80,start.width*.2)
  if(!frame)frame=requestAnimationFrame(paint)
 }
 function stop(){
  if(!start)return
  cancelAnimationFrame(frame)
  frame=0
  const previous=wrap.style.transform
  start=null
  wrap.style.transform=''
  buttons.forEach(b=>b.classList.remove('ready'))
  if(previous){
   returning=animateUI(wrap,[{transform:previous},{transform:'translate3d(0,0,0) rotate(0deg)'}],310,{easing:'cubic-bezier(.19,.91,.32,1.23)'})
  }
  if(preview){
   const below=preview
   preview=null
   const fade=animateUI(below,[{opacity:below.style.opacity},{opacity:0}],185)
   if(fade)fade.onfinish=()=>below.remove()
   else below.remove()
  }
 }
 stage.onpointermove=drag
 stage.onpointercancel=stop
 stage.onlostpointercapture=stop
 stage.onpointerup=e=>{
  if(!start || start.id!==e.pointerId)return
  drag(e)
  cancelAnimationFrame(frame)
  frame=0
  const {dx,velocity,width,ready}=start
  const speed=Math.max(0,Math.sign(dx)*velocity)
  if(ready || (Math.abs(dx)>Math.max(36,width*.11) && speed>.65)){
   paint()
   start=null
   move(1,dx>0,{dx,speed})
  }else stop()
 }
}
// Measure layout pixels, not animated bounding boxes while a card is rotating.
function shrinkText(nodes,ratio){
 if(ratio>=1)return
 for(const el of nodes){
  if(!el.dataset.fitted){
   el.dataset.fitted=el.style.getPropertyValue('font-size')||'auto'
   el.dataset.priority=el.style.getPropertyPriority('font-size')
  }
  el.style.setProperty('font-size',Math.max(9,parseFloat(getComputedStyle(el).fontSize)*ratio*.98)+'px','important')
 }
}
function fitFace(wrap){
 const card=wrap.querySelector('.card'), tools=wrap.querySelector('.cardtop')
 const controls=tools.querySelector('.cardtools')
 tools.classList.remove('tight')
 const needed=()=>controls.scrollWidth
 if(needed()>tools.clientWidth)tools.classList.add('tight')
 for(let pass=0;pass<3&&needed()>tools.clientWidth;pass++){
  const fixed=tools.querySelector('.star').offsetWidth+52
  shrinkText(tools.querySelectorAll('.listen span'),(tools.clientWidth-fixed)/(needed()-fixed))
 }
 const space=tools.offsetTop+tools.offsetHeight-card.offsetTop+3
 card.style.setProperty('--tools-space',space+'px')
 const label=card.querySelector('.term,.glyph')
 if(label)fitJapanese(label)
 if(card.classList.contains('illustrated')){
  const picture=card.querySelector('.picture')
  const labels=[...card.querySelectorAll('.beats,.pair,.answer,.example,small,.memory,.formula,.term,.reading,.meaning')]
  const available=card.clientHeight-space
  const used=card.scrollHeight-space-picture.offsetHeight
  if(picture.offsetHeight<48||card.scrollHeight>card.clientHeight+1){
   shrinkText(labels,Math.min(.9,(available-48)/Math.max(1,used)))
  }
 }
}
function fitJapanese(label){
 const panel=label.parentElement
 const split=panel.classList.contains('illustrated')&&getComputedStyle(panel).display==='grid'
 const width=split?(panel.clientWidth-30)*.68:panel.clientWidth-28
 const art=panel.querySelector('.art')
 const height=art?panel.clientHeight-art.offsetHeight-(panel.classList.contains('card')?74:14):Infinity
 const factor=Math.min(width/label.offsetWidth,Math.max(54,height)/label.offsetHeight)
 shrinkText([label],factor)
}
function fitLayout(){
 for(const el of main.querySelectorAll('[data-fitted]')){
  const size=el.dataset.fitted
  el.style.setProperty('font-size',size==='auto'?'':size,el.dataset.priority)
  delete el.dataset.fitted
 }
 const header=main.querySelector('header')
 if(!header)return
 const title=header.querySelector('h1'),tools=header.querySelector('.tools')
 header.classList.toggle('compact',header.clientWidth-tools.offsetWidth<(mode===0?168:mode===2?181:139))
 const available=header.clientWidth-tools.offsetWidth-title.querySelector('.deck-back').offsetWidth-18
 for(const el of title.querySelectorAll('strong,.deck-trigger span')){
  const arrow=el.querySelector('svg')?19:0
  shrinkText([el],(available-arrow)/(el.offsetWidth-arrow))
 }
 const progress=main.querySelector('.progress')
 if(progress){
  const [label,daily]=progress.children
  shrinkText([label,label.querySelector('b'),daily],(progress.clientWidth-26)/(label.offsetWidth+daily.offsetWidth-18))
 }
 const wrap=main.querySelector('.stage>.wrap')
 if(wrap)fitFace(wrap)
 const result=main.querySelector('.finish .answer')
 if(result)shrinkText([result],(result.parentElement.clientWidth-28)/result.scrollWidth)
 const question=main.querySelector('.question .term,.question .glyph')
 if(question)fitJapanese(question)
}
window.addEventListener('resize',fitLayout)
if(document.fonts)document.fonts.ready.then(fitLayout)
function render(){
 clearEffects()
 if(!back || mode)stopSound()
 if(mode!==2)saveStudy()
 main.classList.toggle('vocab',vocab)
 main.dataset.page=writing?'writing':['study','chart','quiz'][mode]
 main.classList.toggle('listening',listening&&!writing)
 main.classList.toggle('matching',!!matchDirection)
 main.classList.remove('typing-keyboard')
 const kanaChart=mode===1&&!vocab
 main.classList.toggle('kana-chart',kanaChart)
 main.innerHTML=`<header>${brand()}<div class="tools">${kanaChart?kanaOption(kanaDecks.at(-1),kanaDecks.length-1):''}${mode===2?practicePicker():''}<button class="settings-trigger" aria-label="Cài đặt" aria-haspopup="dialog" aria-controls="settings" onclick="openSettings()">${icon('gear')}</button></div></header>`+[study,chart,quiz][mode]()
 if(mode===2&&step<q.length)saveQuiz()
 else if(records.get('activeQuiz')!==null)records.put('activeQuiz',null)
 if(typingQuiz(matchDirection)){bindTyping();fitTypingViewport()}
 const search=main.querySelector('.word-search')
 if(search){
  const normalize=t=>t.toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
  const rows=[...main.querySelectorAll('.wordlist button')].map(b=>[b,normalize(b.textContent+' '+romanize(b.querySelector('span').textContent))])
  search.oninput=()=>{
   lookupQuery=search.value
   const q=normalize(lookupQuery.trim())
   const results=rows.filter(([,label])=>label.includes(q))
   const more=main.querySelector('.more-words')
   for(const [b] of rows)b.hidden=true
   let visible=0
   function reveal(){
    const end=Math.min(visible+30,results.length)
    for(;visible<end;visible++)results[visible][0].hidden=false
    more.hidden=visible>=results.length
    more.textContent='Xem thêm · '+visible+' / '+results.length+' từ'
   }
   more.onclick=reveal
   reveal()
   main.querySelector('.word-empty').hidden=!rows.length||results.length>0
  }
  search.value=lookupQuery;search.oninput()
 }else lookupQuery=''
 showSidebar()
 syncSoundControls()
 fitLayout()
 if(writing){bindInk();saveWriting()}
 else if(records.get('activeWriting')!==null)records.put('activeWriting',null)
 if(!mode && s.deck.length)bindSwipe()
 campus.academy.syncDeck()
}
restoreQuiz()
if(blended()&&mode!==2)loadDeck(false)
restoreWriting()
// campus.js renders after the learning preferences are loaded.
