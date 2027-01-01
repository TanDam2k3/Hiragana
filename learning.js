// Stable IDs connect the original, combined and filtered decks without changing their order.
const learning=(()=>{
 const catalog=new Map(),refs=new Map(),groups={}
 const skillNames={self:'Thẻ tự đánh giá',read:'Đọc',listen:'Nghe',write:'Viết',pair:'Phân biệt',talk:'Hội thoại',speak:'Phát âm · tự đánh giá'}
 function add(id,group,face,answer,audio,detail=''){
  catalog.set(id,{id,group,face,answer,audio,detail})
  ;(groups[group]??=[]).push(id)
  return id
 }
 for(const [i,item] of allCards.entries()){
  const deck=origin.get(item).deck
  refs.set(item,add('h'+i,'hiragana',item[0],item[1],item[0],deck.columns===2?item[4]:item[2]+' · '+item.slice(4).join(' ')))
 }
 for(const [i,item] of words.entries())refs.set(item,add('w'+i,'words',item[0],item[1],item[0],romanize(item[0])))
 for(const [i,item] of kataCards.entries()){
  refs.set(item,add('k'+i,'kata',item[0],item[1],item[2],item[2]))
 }
 const kanji=`日 ひ ngày
月 つき mặt trăng
人 ひと người
口 くち miệng
目 め mắt
耳 みみ tai
手 て tay
足 あし chân
山 やま núi
川 かわ sông
木 き cây
花 はな hoa
水 みず nước
火 ひ lửa
土 つち đất
金 かね tiền
雨 あめ mưa
犬 いぬ chó
猫 ねこ mèo
本 ほん sách
車 くるま xe
駅 えき nhà ga
田 た ruộng lúa
中 なか bên trong
上 うえ bên trên
下 した bên dưới
右 みぎ bên phải
左 ひだり bên trái
大きい おおきい lớn
小さい ちいさい nhỏ
一 いち một
二 に hai
三 さん ba
四 よん bốn
五 ご năm
六 ろく sáu
七 なな bảy
八 はち tám
九 きゅう chín
十 じゅう mười`.split('\n')
 kanji.concat(course5.extra).forEach((line,i)=>{
  const [face,k,...meaning]=line.split(' ')
  add('j'+i,'kanji',face,meaning.join(' '),k,k+' · '+romanize(k))
 })
 for(const age of [false,true])for(let i=age?1:0;i<=100;i++){
  const r=japaneseNumbers.read(i,age)
  add((age?'a':'n')+i,age?'age':'number',i+(age?' tuổi':''),r.kana,r.kana,romanize(r.kana))
 }
 for(const n of [300,600,800,1000,3000,8000,10000]){
  const k=japaneseNumbers.read(n).kana
  add('n'+n,'number',String(n),k,k,romanize(k))
 }
 conversations.forEach(([title,...lines],i)=>lines.forEach(([jp,k,rom,vi],j)=>add('c'+i+'-'+j,'dialog',jp,vi,k,rom)))
 vocab8.forEach(([face,kana,vi],i)=>add('v'+i,'extended',face,vi,kana,kana+' · '+latin8(kana)))
 const essential=essentialPages.map(([number,title,rows])=>({
  number,title,ids:rows.map(([face,reading,meaning,note])=>{
   const kana=reading||face
   const sound=kana.replaceAll('～','').replaceAll(' / ','、')
   const id=add('must-'+number+'-'+face,'essential',face,meaning,sound,[reading,note].filter(Boolean).join(' · '))
   catalog.get(id).reading=reading
   return id
  })
 }))
 const plan=[]
 function lesson(title,items,tip){plan.push({title,items,tip})}
 const h=groups.hiragana
 const split=[0,5,10,15,20,25,30,35,38,43,46,61,71,83,95,104,114,124]
 const titles=['Năm nguyên âm','Hàng K','Hàng S','Hàng T','Hàng N','Hàng H','Hàng M','Hàng Y','Hàng R','Hàng W và ん','Âm đục · G, Z, D','Phân biệt B và P','Âm ghép · K, S, T, N','Âm ghép · H, M, R, G','Âm ghép · J, B, P','Trường âm','Âm ngắt']
 titles.forEach((title,i)=>lesson(title,h.slice(split[i],split[i+1]),i===0?'Nghe rồi nhắc lại từng nguyên âm. Mỗi chữ là một nhịp.':i<10?'Đọc từng chữ rồi tìm nguyên âm trong cách đọc.':i<12?'Nhìn kỹ hai nét nhỏ và vòng tròn ở góc trên bên phải.':i<15?'Đọc chữ trước cùng ゃ, ゅ hoặc ょ nhỏ trong một nhịp.':i===15?'Giữ âm dài thêm một nhịp.':'Dừng một nhịp ở chữ っ nhỏ.'))
 lesson('Số từ 0 đến 10',groups.number.slice(0,11),'Thử đếm từ 0 đến 10 rồi đọc ngược lại.')
 lesson('Hàng chục và hàng trăm',[12,20,21,30,50,100,300,600,800].map(n=>'n'+n),'Số trước 十 chỉ hàng chục. Chú ý cách đọc 300, 600 và 800.')
 lesson('Nói tuổi',[1,4,7,8,10,18,20,21,24,30].map(n=>'a'+n),'20 tuổi là はたち. 21 tuổi trở lại cách ghép số với tuổi.')
 for(let i=0;i<10;i++){
  const topic=words[i*25][2]
  lesson('Từ vựng · '+topic,groups.words.slice(i*25,i*25+8),'Đọc từ trước khi xem nghĩa. Thử đặt một câu với từ vừa học.')
 }
 // Keep legacy lesson and card IDs stable on upgrade.
 for(const [group,title] of [['words','Từ'],['kata','Katakana'],['kanji','Kanji']]){
  const list=groups[group]
  for(let i=0;i<list.length;i+=10){
   const end=Math.min(i+10,list.length)
   const label=group==='words'?[...new Set(words.slice(i,end).map(w=>w[2]))].join(' và '):title
   lesson(label+' · '+(i+1)+'–'+end,list.slice(i,end),group==='words'?'Nhìn từ đoán nghĩa, rồi đổi chiều và tự nói tiếng Nhật.':group==='kata'?'So âm với Hiragana, rồi che phiên âm và đọc lại.':'Nhớ cả cách đọc và nghĩa trong ví dụ, rồi tự tra một từ ghép.')
  }
 }
 const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
 const contrasts=[
  ['あお','あ có vòng lớn ở giữa. お có nét ngắn tách rời bên phải.',[2,2]],
  ['ぬめ','Tìm vòng nhỏ ở đuôi ぬ. Đuôi め mở.',[1,1]],
  ['ねれわ','Nhìn nét cuối. ね có vòng nhỏ, れ kéo đuôi ra, わ ôm cong vào trong.',[1,1,1]],
  ['はほ','ほ có thêm nét ngang phía trên bên phải.',[1,1]],
  ['るろ','る có vòng nhỏ ở cuối, ろ không có vòng.',[0,0]],
  ['さき','さ có một nét ngang, き có hai.',[0,1]],
  ['しつ','し đi xuống rồi móc lên. つ đi ngang rồi cong về trái.',[0,0]],
  ['ちら','ち có nét ngang dài trên đầu, ら có một nét ngắn nghiêng.',[0,0]]
 ]
 // Validate nested records before trusting the primary copy. Salvage intact
 // entries when both copies are damaged.
 const count=n=>Number.isSafeInteger(n)&&n>=0
 const map=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const validators={
  cards:(id,c)=>catalog.has(id)&&count(c?.level)&&c.level<=5&&count(c.due)&&(!Object.hasOwn(c,'practice')||map(c.practice)&&Object.entries(c.practice).every(([s,p])=>
   Object.hasOwn(skillNames,s)&&schedule9.valid(p?.memory)&&
   (p?.gaps===undefined||Array.isArray(p.gaps)&&p.gaps.length<=8&&p.gaps.every(g=>Array.isArray(g)&&g.length===3&&count(g[0])&&count(g[1])&&typeof g[2]==='boolean'))&&(p?.stability===undefined||Number.isFinite(p.stability)&&p.stability>=0&&p.stability<=365)&&(p?.ms===undefined||count(p.ms))&&
   (s!=='write'||/^[hwkj]/.test(id))&&(s!=='talk'||id.startsWith('c'))&&
   (s!=='pair'||id.startsWith('h')&&contrasts.some(([v])=>[...v].includes(catalog.get(id).face)))&&['next','last','start','step','hits','tries','miss','hints'].every(f=>count(p?.[f]))&&p.hits<=p.tries&&p.step<=5)),
  errors:(key,e)=>catalog.has(e?.id)&&Object.hasOwn(skillNames,e.skill)&&key===e.skill+':'+e.id&&
   (e.recall===undefined||count(e.recall))&&count(e.count)&&count(e.when)&&typeof e.open==='boolean'&&typeof e.wrong==='string'&&
   (e.skill!=='pair'||catalog.get(e.id).group==='hiragana'&&contrasts.some(([letters])=>letters.includes(catalog.get(e.id).face)))&&
   (e.skill!=='talk'||catalog.get(e.id).group==='dialog')&&
   (e.skill!=='write'||['hiragana','words','kata','kanji'].includes(catalog.get(e.id).group)),
  skills:(k,x)=>Object.hasOwn(skillNames,k)&&count(x?.hits)&&count(x.tries)&&x.hits<=x.tries,
  days:(k,x)=>/^\d+$/.test(k)&&count(x?.seconds)&&count(x.total)&&Object.values(x).every(count),
  passed:(k,x)=>Array.isArray(plan[k]?.items)&&x===true,
  sessions:(k,x)=>{
   const ids=plan[k]?.items
   const task=t=>ids.includes(t?.id)&&['read','listen'].includes(t.skill)
   return Array.isArray(ids)&&Array.isArray(x?.items)&&x.items.length>0&&x.items.length<=ids.length&&
    x.items.every(task)&&count(x.at)&&x.at<=x.items.length&&Array.isArray(x.wrong)&&
    x.wrong.length<=x.at&&x.wrong.every(task)&&typeof x.retest==='boolean'
  }
 }
 const sections=Object.keys(validators)
 const valid=x=>x?.v===1&&sections.every(k=>map(x[k])&&Object.entries(x[k]).every(([id,item])=>validators[k](id,item)))
 function repair(x){
  const result={v:1,imported:x?.imported===true}
  for(const k of sections)result[k]=Object.fromEntries(Object.entries(map(x?.[k])?x[k]:{}).filter(([id,item])=>validators[k](id,item)))
  return result
 }
 function mastery(card){
  const skills=Object.entries(card.practice||{})
  const tested=skills.filter(([k])=>k!=='self')
  return skills.length?Math.min(...(tested.length?tested:skills).map(([,p])=>p.step)):card.level
 }
 function normalizeLevels(){
  for(const card of Object.values(db.cards))card.level=mastery(card)
 }
 const db=records.read('study4',valid,repair)||repair(null)
 // Another tab can finish a review while this tab is idle.
 normalizeLevels()
 let snapshot=records.get('study4')
 function refresh(){
  const raw=records.get('study4')
  if(snapshot===raw)return
  const latest=records.read('study4',valid,repair)
  if(latest){Object.assign(db,latest);normalizeLevels()}
  snapshot=records.get('study4')
 }
 function save(){
  records.write('study4',db)
  snapshot=records.get('study4')
  window.autoBackup9?.()
 }
 window.addEventListener('storage',e=>{if(e.key==='study4')refresh()})
 // A kana spelling alone cannot distinguish homophones such as 花 and 鼻.
 function recording(card){
  if(!card)return
  const kana=card.group==='hiragana'||card.group==='kata'
  const entry=jpRecordings[kana?card.audio:card.id]
  if(!entry||entry[1]!==card.audio)return
  if(!kana&&card.group!=='words'&&entry[2]!==card.face)return
  return jpClips[entry[0]]
 }
 const key=item=>refs.get(item)
 if(!db.imported){
  let count=0
  for(const deck of [...registeredDecks,{key:'words1',cards:words}]){
   const old=records.parse(records.get(deck.key))
   if(!Array.isArray(old?.known))continue
   for(const i of old.known){
    const id=key(deck.cards[i])
    if(id&&!db.cards[id])db.cards[id]={due:day()+Math.min(29,Math.floor(count++/10)),level:1}
   }
  }
  const old=todayCards()
  if(old.cards.length)db.days[day()]={seconds:0,total:old.cards.length}
  db.imported=true
  save()
 }
 function today(){return db.days[day()]??={seconds:0,total:0}}
 function streak(){
  let n=0,d=day()
  if(!db.days[d]?.total)d--
  while(db.days[d--]?.total)n++
  return n
 }
 let last=Date.now(),active=0
 function tick(){
  const now=Date.now()
  if(active){
   if(now<last)last=now
   const seconds=Math.min(60,Math.floor((now-last)/1000))
   if(seconds>=1){
    refresh()
    const midnight=new Date(now).setHours(0,0,0,0)
    const current=Math.min(seconds,Math.floor((now-midnight)/1000))
    today().seconds+=current
    if(current<seconds){
     const previous=db.days[day()-1]??={seconds:0,total:0}
     previous.seconds+=seconds-current
    }
    last=now-(now-last)%1000
    save()
   }
  }
  if(document.hidden)active=0
 }
 function touch(){
  if(active)tick()
  if(!active)last=Date.now()
  active=1
 }
 for(const event of ['pointerdown','keydown'])document.addEventListener(event,touch,{passive:true})
 window.addEventListener('pagehide',tick)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){tick();active=0}})
 // An answer can be graded objectively or self-rated after revealing a card.
 function record(id,skill,ok,wrong='',rating=null,hint=false,elapsed=0){
  if(!catalog.has(id))return
  refresh()
  const card=db.cards[id]??={level:0,due:day()}
  const now=day(),skills=card.practice??={}
  const p=skills[skill]??={step:0,next:now,start:now,last:0,hits:0,tries:0,miss:0,hints:0}
  if(elapsed>0&&elapsed<90000)p.ms=Math.round(((p.ms||elapsed)+elapsed)/2)
  if(p.tries&&now-p.last>=7){
   const gaps=p.gaps??=[]
   gaps.push([now,now-p.last,ok&&!hint]);gaps.splice(0,Math.max(0,gaps.length-8))
  }
  p.tries++
  if(ok)p.hits++
  if(hint)p.hints++
  if(!ok){p.memory=schedule9.review(p.memory,now,1);p.stability=0;p.miss++;p.step=0;p.next=now}
  else if(hint){p.next=p.step?Math.min(now+1,Math.max(now,p.next)):now}
  else if(now>=p.next||p.last>now){
   p.step=Math.min(5,p.step+1)
   const slow=elapsed>(skill==='write'?25000:skill==='speak'?18000:7000)
   p.memory=schedule9.review(p.memory,now,rating==null?(slow?2:3):rating)
   p.stability=p.memory[2]
   p.next=now+p.stability
  }
  // An early independent recall on another day advances display mastery only.
  // Leave FSRS due dates unchanged until the scheduled review.
  else if(now>p.last)p.step=Math.min(5,p.step+1)
  p.last=now
  card.level=mastery(card)
  card.due=Math.min(...Object.values(skills).map(x=>x.next))
  const stat=db.skills[skill]??={hits:0,tries:0}
  stat.tries++;if(ok)stat.hits++
  const token=skill+':'+id
  if(!ok){
   const err=db.errors[token]??={id,skill,count:0}
   delete err.recall;err.count++;err.open=true;err.when=Date.now();err.wrong=wrong
  }else if(!hint&&db.errors[token]?.open){
   const e=db.errors[token]
   if(Number.isSafeInteger(e.recall)&&e.recall<now)e.open=false
   else e.recall=now
  }
  const log=today()
  if(ok&&!hint)log.correct=(log.correct||0)+1
  if(p.tries===1)log.newSkills=(log.newSkills||0)+1
  if(!ok)log.missed=(log.missed||0)+1
  log.total++;log[skill]=(log[skill]||0)+1
  save()
 }
 function due(){
  return Object.keys(db.cards).filter(id=>catalog.has(id)&&db.cards[id].due<=day()).sort((a,b)=>db.cards[a].due-db.cards[b].due)
 }
 function shortRound(){
  const priority=new Map(due().map((key,i)=>[key,i]))
  const index=i=>priority.get(key(data[i]))
  const dueIds=ids.filter(i=>index(i)!==undefined).sort((a,b)=>index(a)-index(b))
  const pool=s.deck.length?s.deck:ids
  return shuffle([...dueIds,...shuffle(pool.filter(i=>index(i)===undefined))].slice(0,10))
 }
 const errors=()=>Object.values(db.errors).filter(e=>catalog.has(e.id)).sort((a,b)=>b.when-a.when)
 function pending(){
  const i=plan.findIndex((l,i)=>!db.passed[i])
  return i<0?plan.length:i
 }
 return {essential,recording,mastery,valid,contrasts,db,refresh,save,shortRound,day,today,streak,tick,record,due,errors,pending,plan,skillNames,key,groups,get:id=>catalog.get(id)}
})()
