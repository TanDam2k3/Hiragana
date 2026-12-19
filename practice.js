// Reading and listening keep independent rounds while switching practice tabs.
let listening=false,writing=false
let matchDirection,matchRetry=false,testDirection,testScript
const romanQuiz=dir=>['roman-h','roman-k','roman-both'].includes(dir)
const typingQuiz=dir=>['type-h','type-k','type-both'].includes(dir)
const bothScripts=dir=>dir==='both'||dir==='roman-both'||dir==='type-both'
let typedAnswer=''
const readingVariants={
 'し':['si'],'ち':['ti'],'つ':['tu'],'ふ':['hu'],'じ':['zi'],'ぢ':['di','zi'],'づ':['du'],
 'しゃ':['sya'],'しゅ':['syu'],'しょ':['syo'],'ちゃ':['tya','cya'],'ちゅ':['tyu','cyu'],'ちょ':['tyo','cyo'],
 'じゃ':['zya','jya'],'じゅ':['zyu','jyu'],'じょ':['zyo','jyo']
}
function correctReading(item,raw){
 const value=raw.normalize('NFKC').trim().toLowerCase()
 const hira=isKata(item)?item[2]:item[0]
 return value===item[1]||!!readingVariants[hira]?.includes(value)
}
function validTypedAnswer(x,item){
 if(x.options.length||typeof x.typed!=='string'||x.typed.length>24)return false
 if(x.choice===null)return true
 return !!x.typed.trim()&&x.choice===(correctReading(item,x.typed)?x.q[x.step]:-1)
}
const matchingAnswer=item=>romanQuiz(matchDirection)?item[0]:counterparts.get(item)
const rounds=new Map()
const practiceNames=['Đọc','Nghe chọn chữ','Viết có chấm']
const practiceBox=document.getElementById('practice-box')
function practicePicker(){
 // The title already opens the same setup in both Kana and Romaji matching.
 if(matchDirection)return ''
 const current=writing?2:listening?1:0
 return `<button class="practice-picker" aria-haspopup="dialog" aria-controls="practice-box" onclick="openPractice()" aria-label="${practiceNames[current]}"><span class="picker-full">${practiceNames[current]}</span><span class="picker-mini">${['Đọc','Nghe','Viết'][current]}</span>${icon('right')}</button>`
}
function openPractice(){
 const current=writing?2:listening?1:0
 practiceBox.innerHTML=practiceNames.map((name,i)=>
  `<button aria-pressed="${i===current}" onclick="practiceBox.close();practice(${i})">${name}${i===current?icon('yes'):''}</button>`).join('')
 practiceBox.insertAdjacentHTML('beforeend','<button onclick="practiceBox.close();openMatching()">Ghép chữ</button><button onclick="practiceBox.close();openRomanQuiz()">Chọn Kana</button><button onclick="practiceBox.close();openTypingQuiz()">Nhập Romaji</button>')
 practiceBox.showModal()
 positionPractice()
 practiceBox.querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
function positionPractice(){
 if(!practiceBox.open)return
 const rect=main.querySelector('.practice-picker').getBoundingClientRect()
 practiceBox.style.left=Math.max(6,rect.right-practiceBox.offsetWidth)+'px'
 practiceBox.style.top=Math.max(4,Math.min(rect.bottom+6,innerHeight-practiceBox.offsetHeight-5))+'px'
}
practiceBox.onclick=e=>{if(e.target===practiceBox)practiceBox.close()}
window.addEventListener('resize',positionPractice)
function practice(kind){
 if(kind===2){
  if(!writing&&quizGroups&&step===q.length){writing=true;openMode(2,true);return}
  if(!writing){window.scrollTo(0,0);writing=true;beginWriting();render()}
  return
 }
 writing=false
 if(listening!==(kind===1)){
  rounds.set(listening,{q,step,score,choice,options,quizMissed})
  listening=kind===1
  const round=rounds.get(listening)
  if(!round){openMode(2,true);return}
  ;({q,step,score,choice,options,quizMissed}=round)
 }
 window.scrollTo(0,0)
 render()
 if(listening&&choice===null)playQuestion()
}
function playQuestion(slow=false){
 if(mode!==2||!listening||writing||!soundEnabled||step>=q.length)return
 playItem(data[q[step]],slow)
}
function soundKey(i){
 return romanize(isKata(data[i])?data[i][2]:data[i][0]).replace(/wo/g,'o').replace(/ou/g,'oo').replace(/ei/g,'ee')
}
function listeningPanel(){
 return `<div class="panel question ear">${art}
 <button class="listen normal" onclick="playQuestion()">${icon('speaker')}<span>Nghe lại</span></button>
 <button class="listen slow" onclick="playQuestion(true)">${icon('slow')}<span>Nghe chậm</span></button>
 <button class="enable-audio" onclick="toggleSound()">Bật âm thanh để nghe</button></div>`
}
function nextQuestion(){
 typedAnswer=''
 choice=null;options=[];step++
 render();window.scrollTo(0,0);enterPage()
 if(listening)playQuestion()
}

// Writing uses its own collection, leaving the active quiz and study deck alone.
let writeIndex=0,character=0,guide=false,ink=[]
let penFull=false,penGroup=0,penIds=[],penData=[],penLines=new Map()
// Saved vocabulary drafts start at 7, regardless of the selected alphabet.
const wordOffset=7
const penWords=()=>penGroup>=wordOffset
const penCategory=()=>penWords()?2:penGroup<3?0:1
const penName=()=>mixedPen()?quizGroups.length+' nhóm':penWords()?wordGroups[penGroup-wordOffset]:kanaDecks[penGroup].name
const penBox=document.getElementById('pen-picker')
function penSource(g){
 penGroup=g
 penData=blended()?data:penWords()?words:kanaDecks[g].cards
 penIds=mixedPen()?quizPool():penWords()?groupIds[g-wordOffset]:penData.map((_,i)=>i)
}
function studySource(){return blended()?blendDecks.length-1:vocab?wordOffset+group:kanaDecks.indexOf(letters)}
function penRound(pool){
 if(mixedPen())return mixedRound(penFull,false)
 const order=shuffle(pool)
 return penFull?order:order.slice(0,10)
}
// A manually chosen letter outside a short round replaces the current slot.
function penPosition(id,slot){
 const found=penIds.indexOf(id)
 if(found>=0)return found
 penIds[slot]=id
 return slot
}
function beginWriting(){
 penFull=fullQuiz
 penLines.clear()
 penSource(studySource())
 penIds=penRound(penIds)
 writeIndex=0
 guide=false;character=0;ink=[]
}
function switchPen(g,index){
 if(penBox.open)penBox.close()
 if(g===penGroup){
  if(index===undefined||index===penIds[writeIndex])return
  writeIndex=penPosition(index,writeIndex);ink=[];selectCharacter(0)
  return
 }
 penLines.delete(penGroup)
 penLines.set(penGroup,{writeIndex,character,ink,penIds})
 penSource(g)
 const previous=penLines.get(g)
 penIds=previous?previous.penIds:penRound(penIds)
 if(previous&&(index===undefined||index===penIds[previous.writeIndex])){
  ;({writeIndex,character,ink}=previous)
 }else{
  writeIndex=index===undefined?0:penPosition(index,previous?.writeIndex??0)
  character=0;ink=[]
 }
 guide=false
 render()
}
function penTab(kind){
 if(kind===penCategory())return
 const options=[...penLines.keys()].reverse()
 const last=options.find(i=>kind===0?i<3:kind===1?i>=3&&i<wordOffset:i>=wordOffset)
 switchPen(last??[0,3,wordOffset+group][kind])
}
function openPenPicker(){
 const category=penCategory()
 const entries=category===0?kanaDecks.slice(0,3):category===1?kanaDecks.slice(3):wordGroups
 penBox.querySelector('h2').textContent=['Chọn chữ','Chọn bộ âm','Chọn nhóm từ'][category]
 penBox.querySelector('.pen-list').innerHTML=entries.map((item,i)=>{
  const g=i+[0,3,wordOffset][category]
  if(category!==0){
   const label=category===1?item.name:item
   const count=category===1?item.cards.length:groupIds[i].length
   return `<button class="pen-deck" aria-pressed="${g===penGroup}" onclick="switchPen(${g})">${label}<small>${count} thẻ</small></button>`
  }
  return `<h3>${item.name} · ${item.cards.length}</h3><div class="pen-grid">${item.cards.map((card,j)=>
   `<button aria-pressed="${g===penGroup&&j===penIds[writeIndex]}" onclick="switchPen(${g},${j})">${penReading(card)}</button>`).join('')}</div>`
 }).join('')
 penBox.showModal()
 const active=penBox.querySelector('[aria-pressed=true]')
 active.focus({preventScroll:true})
 active.scrollIntoView({block:'nearest'})
}
function penReading(card){
 const row={'ジ':'Z','ズ':'Z','ヂ':'D','ヅ':'D','じ':'Z','ず':'Z','ぢ':'D','づ':'D'}[card[0]]
 return row?card[1]+' · '+row:card[1]
}
penBox.onclick=e=>{if(e.target===penBox)penBox.close()}
// A hint is never restored with the ink.
function saveWriting(){
 if(!writing)return
 const draft={key:storageKey,group:vocab?group:null,source:penGroup,groups:quizGroups,penFull,order:penIds,id:penIds[writeIndex],character,ink,helped:hintedDraft.has(ink),graded:checkedDraft.has(ink)}
 const raw=JSON.stringify(draft)
 records.put('activeWriting',raw.length<=250000?raw:JSON.stringify({...draft,ink:[],graded:false}))
}
function validInk(d,count){
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
 const valid=a=>a===null||Array.isArray(a)&&a.every(line=>Array.isArray(line)&&line.length&&line.every(point))
 return Number.isInteger(d.character)&&d.character>=0&&d.character<count&&
    Array.isArray(d.ink)&&d.ink.length<=count&&d.ink.every(valid)
}
function restoreWriting(){
 const raw=records.get('activeWriting')
 if(!raw||raw.length>250000)return
 const d=records.parse(raw)
 if(d?.key!==storageKey||d.group!==(vocab?group:null))return
 const source=d.source??studySource()
 if(blended()&&source!==studySource())return
 if(!Number.isInteger(source)||source<0||source>=wordOffset+wordGroups.length||source<wordOffset&&!kanaDecks[source])return
 if(d.groups!==undefined){
  if(!mixedPool(d.groups,storageKey)||JSON.stringify(d.groups)!==JSON.stringify(quizGroups))return
 }else if(quizGroups)return
 penSource(source)
 if(!penIds.includes(d.id))return
 const pool=new Set(penIds)
 // Older drafts always used the whole writing collection.
 penFull=d.penFull!==false
 const countIds=penFull?pool.size:Math.min(10,pool.size)
 if(Array.isArray(d.order)&&d.order.length===countIds&&new Set(d.order).size===countIds&&
    d.order.includes(d.id)&&d.order.every(id=>pool.has(id)))penIds=d.order
 else if(d.groups)return
 else if(!penFull)penIds=[d.id,...shuffle(penIds.filter(id=>id!==d.id)).slice(0,countIds-1)]
 const count=penData[d.id][0].length
 if(!validInk(d,count))return
 if(mode!==2){mode=2;q=shuffle(s.deck.length?s.deck:ids).slice(0,10)}
 writing=true;writeIndex=penIds.indexOf(d.id);character=d.character;ink=d.ink
 if(d.helped===true)hintedDraft.add(ink)
 if(d.graded===true)checkedDraft.add(ink)
}
function writingPad(){
 const item=penData[penIds[writeIndex]],text=item[0]
 const chars=[...text].map((_,i)=>`<button aria-label="Chữ thứ ${i+1}" aria-pressed="${i===character}" onclick="selectCharacter(${i})">${i+1}</button>`).join('')
 return `<section class="pen-tools">
  ${blended()||isRowQuiz(quizGroups)?`<div class="pen-modes blend-instruction">Viết bằng ${scriptName(item)}</div>`:`<div class="pen-modes" role="group" aria-label="Nội dung luyện viết">${['Từng chữ',penGroup===kanaDecks.length-1?'Tổng hợp':'Cụm âm','Từ vựng'].map((label,i)=>`<button aria-pressed="${i===penCategory()}" onclick="penTab(${i})">${label}</button>`).join('')}</div>`}
  <div class="pen-title"><strong>${penWords()?romanize(text):penReading(item)}</strong>
  ${penCategory()===0?`<button class="pick-letter" onclick="openPenPicker()">Chọn chữ ${icon('chart')}</button>`:''}<small>${writeIndex+1} / ${penIds.length}</small></div>
  ${text.length>1?`<div class="pen-chars" role="group" aria-label="Vị trí chữ">${chars}</div>`:''}</section>
 <div class="pen-work"><div class="paper"><div class="pad"><span class="trace" aria-hidden="true" lang="ja" hidden></span>
 <canvas width="1024" height="1024" aria-label="Ô tập viết, chữ thứ ${character+1}"></canvas></div></div>
 <div class="pen-feedback"><output id="pen-result" aria-live="polite"></output>
 <small class="pen-hint" role="status"></small></div></div>
 <div class="pen-next">
  <button id="pen-tools-open" aria-controls="pen-tools-dialog" aria-haspopup="dialog">${icon('pen')}Công cụ</button>
  <button id="grade" onclick="gradeWriting()">Chấm bài</button>
  <button id="pen-forward" onclick="advancePen(1)">${character+1<text.length?'Chữ tiếp':writeIndex+1===penIds.length?'Về đầu':penCategory()===0?'Chữ tiếp':'Thẻ tiếp'} ${icon('right')}</button>
 </div>
 <dialog id="pen-tools-dialog" aria-labelledby="pen-tools-heading">
  <div class="row"><h2 id="pen-tools-heading">Công cụ viết</h2>
   <button aria-label="Đóng công cụ" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
  </div>
  <div class="pen-buttons">
   <button id="guide" aria-pressed="false" onclick="toggleGuide()">${icon('spark')}<span>Gợi ý</span></button>
   ${eraserButton()}
   <button id="undo" onclick="undoInk()">${icon('restart')}Hoàn tác</button>
   <button id="erase" onclick="clearInk()"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>Xóa hết</button>
  </div>
  <button id="pen-previous">${icon('left')}${character>0||penCategory()===0?'Chữ trước':'Thẻ trước'}</button>
 </dialog>`
}
function bindPenTools(){
 const dialog=main.querySelector('#pen-tools-dialog')
 main.querySelector('#pen-tools-open').onclick=()=>dialog.showModal()
 dialog.onclick=e=>{
  const button=e.target.closest('button')
  if(button){
   dialog.close()
   if(button.id==='pen-previous')advancePen(-1)
  }else if(e.target===dialog){
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
 }
}
function syncPenActions(){
 const graded=checkedDraft.has(ink)
 const panel=main.querySelector('.pen-next')
 panel.classList.toggle('graded',graded)
 panel.querySelector('#grade').disabled=!ink.some(lines=>lines?.length)
}
function stopPenEraser(){
 main.querySelector('.pen-buttons .ink-eraser[aria-pressed="true"]')?.click()
}
const checkedDraft=new WeakSet(),hintedDraft=new WeakSet()
function resetGrade(){
 checkedDraft.delete(ink)
 syncPenActions()
 const result=main.querySelector('#pen-result')
 result.textContent=''
 result.removeAttribute('data-state')
 for(const button of main.querySelectorAll('.pen-chars [data-state]'))button.removeAttribute('data-state')
}
function gradeWriting(){
 stopPenEraser()
 const text=penData[penIds[writeIndex]][0]
 const results=[...text].map((letter,i)=>handwriting.feedback(letter,ink[i]))
 const wrong=results.findIndex((error,i)=>error&&ink[i]?.length)
 const focus=wrong>=0?wrong:results.findIndex(Boolean)
 if(focus>=0&&focus!==character)selectCharacter(focus)
 const output=main.querySelector('#pen-result')
 main.querySelectorAll('.pen-chars button').forEach((button,i)=>{
  button.dataset.state=!ink[i]?.length?'empty':results[i]?'wrong':'right'
 })
 const inspection=wrong>=0?handwriting.inspect(text[wrong],ink[wrong]):null
 const uncertain=inspection?.close&&inspection.reordered<0&&!/chiều viết|Khép vòng/.test(results[wrong])
 if(!uncertain&&(wrong>=0||focus<0)){
  const item=penData[penIds[writeIndex]]
  if(!checkedDraft.has(ink)){
   for(const [i,letter] of [...text].entries())if(ink[i]?.length)saveInk10(letter,ink[i])
   learning.record(learning.key(item),'write',focus<0,wrong>=0?'Chữ '+(wrong+1)+' · '+results[wrong]:'',null,hintedDraft.has(ink))
   checkedDraft.add(ink)
   saveWriting()
  }
 }
 syncPenActions()
 const count=results.filter(error=>!error).length
 output.dataset.state=wrong>=0?'wrong':focus>=0?'empty':'right'
 if(focus<0)output.textContent=text.length===1?'✓ Đúng rồi!':'✓ Đúng cả '+text.length+' chữ!'
 else if(text.length===1)output.textContent=results[focus]
 else output.textContent=wrong>=0?'Chữ '+(focus+1)+' · '+results[focus]:count+' / '+text.length+' đúng · Viết chữ '+(focus+1)
 if(wrong>=0){
  const info=inspection
  if(info){
   paintInk(info.index)
   if(uncertain)output.textContent='Chưa tính sai · '+output.textContent
   if(info.position)output.textContent+=' · Nét '+(info.index+1)+' '+info.position
  }
 }
}
let freeCorrection=false
function toggleGuide(){
 stopPenEraser()
 freeCorrection=false
 guide=!guide
 if(guide){hintedDraft.add(ink);saveWriting()}
 const trace=main.querySelector('.trace')
 trace.textContent=guide?penData[penIds[writeIndex]][0][character]:''
 trace.hidden=!guide
 // Show the same pen paths used for grading, including separated strokes.
 if(guide){
  const letter=trace.textContent
  trace.innerHTML=letter+penModel(letter)
  animateStroke(trace.querySelector('svg'),ink[character]?.length||0)
 }
 const button=main.querySelector('#guide')
 button.setAttribute('aria-pressed',guide)
 penHint()
 button.querySelector('span').textContent=guide?'Ẩn mẫu':'Gợi ý'
}
function selectCharacter(i){
 guide=false;character=i;render()
}
function advancePen(dir){
 const next=character+dir
 if(next>=0&&next<penData[penIds[writeIndex]][0].length){selectCharacter(next);return}
 writeIndex=(writeIndex+dir+penIds.length)%penIds.length
 ink=[]
 selectCharacter(dir>0?0:penData[penIds[writeIndex]][0].length-1)
}
function refreshTrace(){
 if(guide)animateStroke(main.querySelector('.pen-model'),freeCorrection?Infinity:ink[character]?.length||0)
}
// Split polylines at the edge of the eraser, including long segments between sparse pen samples.
function eraseCircle(lines,x,y,r){
 const out=[],r2=r*r
 let changed=false
 for(const line of lines){
  const inside=([u,v])=>(u-x)**2+(v-y)**2<=r2
  let part=inside(line[0])?[]:[line[0]],cut=!part.length
  for(let i=1;i<line.length;i++){
   const [u,v]=line[i-1],p=line[i],dx=p[0]-u,dy=p[1]-v
   const len=dx*dx+dy*dy
   if(!len)continue
   const t=((x-u)*dx+(y-v)*dy)/len
   const h2=r2-(u+dx*t-x)**2-(v+dy*t-y)**2
   if(h2<=0){part.push(p);continue}
   const h=Math.sqrt(h2/len),a=t-h,b=t+h
   if(b<=0||a>=1){part.push(p);continue}
   cut=true
   if(a>0)part.push([u+a*dx,v+a*dy])
   if(part.length>1)out.push(part)
   part=b<1?[[u+b*dx,v+b*dy],p]:[]
  }
  if(!cut)out.push(line)
  else{changed=true;if(part.length>1)out.push(part)}
 }
 return changed?out:lines
}

// One drag is one undo step. Untouched strokes share their original point arrays.
const erasedInk=new WeakMap()
function replaceInk(lines,next){
 const history=erasedInk.get(lines)||[]
 history.push({before:lines.slice(),length:next.length})
 if(history.length>20)history.shift()
 erasedInk.set(lines,history)
 lines.splice(0,lines.length,...next)
}
function undoStroke(lines){
 const history=erasedInk.get(lines)
 if(history?.at(-1)?.length===lines.length)lines.splice(0,lines.length,...history.pop().before)
 else lines.pop()
}
function eraserButton(){
 return '<button type="button" class="ink-eraser" aria-label="Gôm" aria-pressed="false" title="Chạm hoặc kéo để gôm"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 14 14 3a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3L10 21H8l-5-5a2 2 0 0 1 0-2ZM8 9l8 8M9 21h12"/></svg>Gôm</button>'
}
function bindEraser(canvas,button,read,preview,commit,busy){
 const cursor=document.createElement('span')
 cursor.className='eraser-ring';cursor.hidden=true
 canvas.after(cursor)
 let active=false,drag=null
 button.onclick=()=>{
  if(drag||busy())return
  active=!active
  button.setAttribute('aria-pressed',String(active))
  button.title=active?'Chạm lại để viết':'Chạm hoặc kéo để gôm'
  canvas.classList.toggle('erasing',active)
  if(main.contains(canvas))penHint()
  cursor.hidden=true
 }
 function move(e){
  const rect=canvas.getBoundingClientRect()
  if(!rect.width||!rect.height)return
  const x=(e.clientX-rect.left)*1024/rect.width,y=(e.clientY-rect.top)*1024/rect.height
  const radius=Math.min(96,Math.max(42,14*1024/rect.width))
  cursor.hidden=false
  cursor.style.cssText='left:'+x/10.24+'%;top:'+y/10.24+'%;width:'+2*radius/10.24+'%'
  if(!drag)return
  const dx=x-(drag.x??x),dy=y-(drag.y??y)
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(radius*.6)))
  for(let i=steps-1;i>=0&&drag.lines.length;i--){
   const u=x-i*dx/steps,v=y-i*dy/steps
   if(u>=-radius&&v>=-radius&&u<=1024+radius&&v<=1024+radius)drag.lines=eraseCircle(drag.lines,u,v,radius)
  }
  drag.x=x;drag.y=y
  preview(drag.lines)
 }
 function handle(e){
  if(!active)return
  e.stopImmediatePropagation()
  if(e.type==='pointerdown'){
   if(drag||busy()||e.button!==0)return
   const lines=read()
   drag={id:e.pointerId,lines,original:lines}
   canvas.setPointerCapture(e.pointerId)
   move(e)
  }else if(drag&&drag.id===e.pointerId){
   if(e.type==='pointermove')return move(e)
   if(e.type==='pointerup')move(e)
   const {original,lines}=drag
   cursor.hidden=true;drag=null
   if(e.type==='pointerup'&&original===read()&&original!==lines){
    replaceInk(original,lines);commit()
   }else preview(read())
  }else if(!drag&&e.type==='pointermove'&&!e.buttons)move(e)
 }
 for(const name of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,handle,true)
 canvas.addEventListener('pointerleave',()=>{if(!drag)cursor.hidden=true})
}


function commitInkEdit(){
 resetGrade();paintInk();saveWriting();refreshTrace()
}
function undoInk(){
 if(!ink[character])return
 undoStroke(ink[character]);commitInkEdit()
}
function clearInk(){
 if(!ink[character]?.length)return
 replaceInk(ink[character],[]);commitInkEdit()
}
function paintInk(highlight=-1,strokes=ink[character]||[]){
 const canvas=main.querySelector('.pad canvas'),ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,1024,1024)
 ctx.lineWidth=24;ctx.strokeStyle=ctx.fillStyle='#263964'
 ctx.lineCap=ctx.lineJoin='round'
 for(const [i,points] of strokes.entries()){
  ctx.strokeStyle=i===highlight?"#bc334e":"#263964"
  ctx.beginPath()
  const [start,...rest]=points
  if(!rest.length){ctx.arc(...start,12,0,2*Math.PI);ctx.fill();continue}
  ctx.moveTo(...start)
  for(let i=1;i<rest.length;i++){
   const [x,y]=rest[i-1],end=rest[i]
   ctx.quadraticCurveTo(x,y,(x+end[0])/2,(y+end[1])/2)
  }
  ctx.lineTo(...rest[rest.length-1])
  ctx.stroke()
 }
 main.querySelector('#undo').disabled=!strokes.length&&!erasedInk.get(strokes)?.length
 main.querySelector('#erase').disabled=!strokes.length
}
function penHint(){
 const hint=main.querySelector('.pen-hint')
 if(!hint)return
 const erasing=main.querySelector('.pad canvas').classList.contains('erasing')
 main.querySelector('#pen-tools-open').classList.toggle('using-tool',erasing||guide)
 hint.textContent=erasing?'Kéo để xóa · Vào Công cụ để tắt Gôm':guide&&!freeCorrection?'Tô theo từng nét trên mẫu':'Viết vào ô rồi chạm Chấm bài'
}
function bindInk(){
 bindPenTools()
 syncPenActions()
 guide=false
 penHint()
 const canvas=main.querySelector('.pad canvas')
 let pointer=null,stroke,frame
 bindEraser(canvas,main.querySelector('.ink-eraser'),()=>ink[character]||[],lines=>paintInk(-1,lines),()=>{
  freeCorrection=guide
  penHint()
  commitInkEdit()
 },()=>pointer!==null)
 function capture(e){
  const r=canvas.getBoundingClientRect()
  stroke.push([Math.round((e.clientX-r.left)*1024/r.width),Math.round((e.clientY-r.top)*1024/r.height)])
  if(!frame)frame=requestAnimationFrame(()=>{frame=null;if(canvas.isConnected)paintInk()})
 }
 canvas.onpointerdown=e=>{
  if(pointer!==null||e.button!==0)return
  pointer=e.pointerId
  canvas.setPointerCapture(pointer)
  stroke=[]
  if(!ink[character])ink[character]=[]
  ink[character].push(stroke)
  capture(e)
 }
 canvas.onpointermove=e=>{if(e.pointerId===pointer)capture(e)}
 canvas.onpointerup=e=>{
  if(e.pointerId!==pointer)return
  capture(e);pointer=null
  if(guide&&!freeCorrection){
   const index=ink[character].length-1
   const error=checkTrace(main.querySelector('.pen-model'),index,stroke)
   if(!error)resetGrade()
   const out=main.querySelector('#pen-result')
   out.textContent='Nét '+(index+1)+' · '+(error||'Đúng hướng')
   out.dataset.state=error?'wrong':'right'
   if(error){ink[character].pop();paintInk()}
   refreshTrace()
  }else resetGrade()
  saveWriting()
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;ink[character].pop();paintInk();saveWriting()}}
 paintInk()
}

// Configure a new round without disturbing the current one until Start.
// Persist row names, never re-number the existing study cards or quiz groups.
const kanaRows=new Map()
for(const [section,lines] of [
 ['Cơ bản',['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','やゆよ','らりるれろ','わを','ん']],
 ['Âm đục',['がぎぐげご','ざじずぜぞ','だぢづでど','ばびぶべぼ']],
 ['Âm bán đục',['ぱぴぷぺぽ']],
 ['Âm ghép',[...'きしちにひみりぎじびぴ'].map(c=>['ゃ','ゅ','ょ'].map(s=>c+s))]
]){
 for(const line of lines){
  const chars=[...line]
  kanaRows.set('row-'+chars[0],{section,chars})
 }
}
const isRowQuiz=groups=>Array.isArray(groups)&&kanaRows.has(groups[0])
function rowPool(key,family){
 const chars=kanaRows.get(key).chars
 return family.at(-1).cards.flatMap((card,i)=>chars.includes(isKata(card)?card[2]:card[0])?[i]:[])
}
// A short row may need extra distractors. Keep questions and writing strictly in the selection.
function optionPool(pool,groups,key,index){
 if(!isRowQuiz(groups)||!pool?.includes(index))return pool
 const cards=decksFor(key).at(-1).cards
 const kata=isKata(cards[index])
 const same=pool.filter(i=>isKata(cards[i])===kata)
 if(new Set(same.map(i=>cards[i][1])).size>=4)return same
 const deck=origin.get(cards[index]).deck
 return deck.cards.map(c=>cards.indexOf(c)).concat(same.filter(i=>origin.get(cards[i]).deck!==deck))
}
let rowSelection=new Set(),byRow=false
const choosingRows=()=>byRow&&(testKind>=3||!testWords)
function rowMultiplier(){
 if(testKind<3)return testFamily===blendDecks?2:1
 return bothScripts(testKind===3?testDirection:testScript)?2:1
}
function openRowPractice(){
 openTestSetup()
 byRow=true
 testFull=true
 showTestGroups()
}
function showRows(){
 const both=rowMultiplier()===2
 const kata=testKind===3?testDirection==='k':testKind>=4?testScript==='roman-k':testFamily===kataDecks
 const sections=new Map()
 for(const [id,row] of kanaRows){
  if(!sections.has(row.section))sections.set(row.section,[])
  const hira=row.chars.join(' '),sample=kata?toKata(hira):hira
  sections.get(row.section).push(`<button data-kana-row="${id}" aria-pressed="${rowSelection.has(id)}"><span lang="ja">${sample}${both?'<br>'+toKata(hira):''}</span></button>`)
 }
 const selected=new Set([...rowSelection].map(id=>kanaRows.get(id).section))
 testSetup.querySelector('.row-sections').innerHTML=[...sections].map(([title,buttons],i)=>{
  const open=selected.size?selected.has(title):i===0
  return `<details ${open?'open':''}><summary>${title}<span></span></summary><div class="row-grid">${buttons.join('')}</div></details>`
 }).join('')
}
function syncRows(){
 let total=0
 for(const b of testSetup.querySelectorAll('[data-kana-row]')){
  const id=b.dataset.kanaRow,on=rowSelection.has(id)
  b.setAttribute('aria-pressed',String(on))
  if(on)total+=kanaRows.get(id).chars.length*rowMultiplier()
 }
 for(const section of testSetup.querySelectorAll('.row-sections details')){
  const n=section.querySelectorAll('[aria-pressed=true]').length
  section.querySelector('summary span').textContent=n?' · '+n+' hàng':''
 }
 testSetup.querySelector('[data-clear-rows]').disabled=!total
 testSetup.querySelector('.row-summary').textContent=total?rowSelection.size+' hàng đã chọn':'Chọn một hoặc nhiều hàng'
 return total
}

const testSetup=document.getElementById('test-setup')
// Mixed questions use indices in the selected alphabet's combined deck.
const allIndex=(useWords,family=kanaDecks)=>useWords?0:family.length-1
function testPool(useWords,i,family=kanaDecks){
 if(useWords)return groupIds[i]
 if(kanaRows.has(i))return rowPool(i,family)
 return family[i].cards.map(c=>family.at(-1).cards.indexOf(c))
}
// Answer indices refer to prompt cards. Match by spelling, never by Romaji
// (じ and ぢ have the same reading but different counterparts).
function matchPool(groups,key,direction){
 const pool=mixedPool(groups,key)
 if(direction===undefined)return pool
 if(!pool||key!==blendKey||(!typingQuiz(direction)&&!romanQuiz(direction)&&!['h','k','both'].includes(direction)))return null
 return pool.filter(i=>{
  const item=blendDecks.at(-1).cards[i]
  return counterparts.has(item)&&(bothScripts(direction)||isKata(item)===(direction==='k'||direction==='roman-k'||direction==='type-k'))
 })
}
function validMatchRound(x,pool){
 if(x.direction===undefined)return !x.retry
 if(!pool||x.listening||!Array.isArray(x.q)||!Array.isArray(x.options)||!pool.includes(x.q[x.step]))return false
 const cards=blendDecks.at(-1).cards
 if(typingQuiz(x.direction)&&!validTypedAnswer(x,cards[x.q[x.step]]))return false
 const possible=optionPool(pool,x.groups,x.key,x.q[x.step])
 if(!x.options.every(i=>possible.includes(i)&&isKata(cards[i])===isKata(cards[x.q[x.step]])))return false
 if(romanQuiz(x.direction)&&new Set(x.options.map(i=>cards[i][1])).size!==4)return false
 const count=x.fullQuiz?pool.length:Math.min(10,pool.length)
 return x.retry===true?x.q.length>0&&x.q.length<=count:x.q.length===count
}
function mixedPool(groups,key){
 const useWords=key==='words1',family=decksFor(key)
 const size=useWords?wordGroups.length:family.length
 if(isRowQuiz(groups)){
  if((key!==blendKey&&key!==family.at(-1).key)||groups.length>kanaRows.size||new Set(groups).size!==groups.length||!groups.every(g=>kanaRows.has(g)))return null
  return groups.flatMap(g=>rowPool(g,family))
 }
 if(key===blendKey){
  if(!Array.isArray(groups)||!groups.length||new Set(groups).size!==groups.length)return null
  if(groups.length===1&&groups[0]===size-1)return family.at(-1).cards.map((_,i)=>i)
  if(!groups.every(i=>Number.isInteger(i)&&i>=0&&i<size-1))return null
  return groups.flatMap(i=>testPool(false,i,family))
 }
 if(!useWords&&key!==family.at(-1).key||!Array.isArray(groups)||groups.length<2||groups.length>=size||
    new Set(groups).size!==groups.length||!groups.every(i=>Number.isInteger(i)&&i>=0&&i<size&&i!==allIndex(useWords,family)))return null
 return groups.flatMap(i=>testPool(useWords,i,family))
}
let quizGroups
function quizPool(){return quizGroups?matchPool(quizGroups,storageKey,matchDirection):ids}
function mixedRound(useFull,prioritize){
 const pool=quizPool()
 if(useFull)return shuffle(pool)
 // Reserve one slot per group, then fill with due items and random cards.
 const rank=new Map((prioritize?learning.due():[]).map((k,i)=>[k,i]))
 const order=i=>rank.get(learning.key(data[i]))??Infinity
 const sorted=shuffle(pool).sort((a,b)=>order(a)-order(b))
 const groups=isRowQuiz(quizGroups)?shuffle(quizGroups):quizGroups
 if(blended()&&(!matchDirection||bothScripts(matchDirection))){
  // Include each chosen group in each script, keeping the due order within it.
  const half=kata=>{
   const candidates=sorted.filter(i=>isKata(data[i])===kata)
   const picks=new Set(groups.slice(0,5).map(g=>{
    const group=new Set(testPool(false,g,blendDecks))
    return candidates.find(i=>group.has(i))
   }))
   return [...new Set([...picks,...candidates])].slice(0,5)
  }
  return shuffle([...half(false),...half(true)])
 }
 const selected=new Set(groups.slice(0,10).map(i=>{
  const group=new Set(testPool(vocab,i,matchDirection?blendDecks:kanaDecks))
  return sorted.find(id=>group.has(id))
 }))
 for(const id of sorted){if(selected.size===10)break;selected.add(id)}
 return shuffle([...selected])
}
const mixedPen=()=>quizGroups&&penGroup===studySource()
let testFamily
const testTab=()=>testKind>=3?testKind+1:testWords?1:testFamily===blendDecks?3:testFamily===kataDecks?2:0
let testKind=0,testWords=false,testChoices=[],testFull=false,fullQuiz=false
function openMatching(){openTestSetup(3)}
function openRomanQuiz(){openTestSetup(4)}
function openTypingQuiz(){openTestSetup(5)}
function openTestSetup(requestedKind){
 byRow=isRowQuiz(quizGroups)
 rowSelection=new Set(byRow?quizGroups:[])
 const typing=typingQuiz(matchDirection),roman=romanQuiz(matchDirection)
 testDirection=!roman&&!typing&&matchDirection||'both'
 testScript=typing?matchDirection.replace('type-','roman-'):roman?matchDirection:!vocab&&letters.kata?'roman-k':'roman-h'
 testFull=writing?penFull:mode===2&&fullQuiz
 testKind=[0,1,2,3,4,5].includes(requestedKind)?requestedKind:mode===2?(typing?5:roman?4:matchDirection?3:writing?2:listening?1:0):0
 testWords=writing?penWords():vocab
 testFamily=blended()?blendDecks:kanaDecks
 testChoices=Array.from({length:7},(_,i)=>new Set([i===1?group:0]))
 testChoices[kanaDecks===kataDecks?2:0]=new Set([kanaDecks.indexOf(letters)])
 if(quizGroups&&!byRow)testChoices[typing?6:roman?5:matchDirection?4:blended()?3:vocab?1:kanaDecks===kataDecks?2:0]=new Set(quizGroups)
 if(testKind<3&&writing&&!mixedPen())testChoices[testTab()]=new Set([testWords?penGroup-wordOffset:penGroup])
 kindField.value=String(testKind)
 testSetup.showModal()
 showTestGroups()
 testSetup.querySelector('.setup-body').scrollTop=0
}
function showTestGroups(){
 const match=testKind>=3
 testSetup.querySelector('.scope-tabs').hidden=!match&&testWords
 testSetup.querySelector('.row-picker').hidden=!choosingRows()
 testSetup.querySelector('.setup-groups').hidden=choosingRows()
 for(const b of testSetup.querySelectorAll('[data-scope]'))b.setAttribute('aria-pressed',String((b.dataset.scope==='rows')===byRow))
 testSetup.querySelector('.setup-body').scrollTop=0
 testSetup.querySelector('[data-words]').parentElement.hidden=match
 testSetup.querySelector('.directions').hidden=testKind!==3
 const scripts=testSetup.querySelector('.roman-targets')
 scripts.hidden=testKind<4
 const typing=testKind===5
 scripts.setAttribute('aria-label',typing?'Bảng chữ hiển thị':'Bảng chữ cần chọn')
 const examples=typing?['あ → a','ア → a','あ / ア']:['a → あ','a → ア','あ / ア']
 scripts.querySelectorAll('span').forEach((el,i)=>el.textContent=examples[i])
 testSetup.querySelector('#content-label').textContent=typing?'Bảng chữ hiển thị':testKind===4?'Bảng chữ cần chọn':match?'Chiều ghép chữ':'Nội dung'
 if(choosingRows()){
  showRows()
  syncTestSetup()
  return
 }
 if(match){
  const samples=testKind===4?['a','ga','pa','kya','全']:['あア','がガ','ぱパ','きゃ','全']
  testSetup.querySelector('.setup-groups').innerHTML=kataDecks.map(({name,cards},i)=>
   `<button data-group="${i}" class="${i===4?'blend-all':''}"><span lang="ja">${samples[i]}</span><span>${name}<small>${testKind>=4?cards.length*(bothScripts(testScript)?2:1)+' câu':cards.length+' cặp'}</small></span></button>`).join('')
  syncTestSetup()
  return
 }
 const choices=testWords?wordGroups:testFamily.map(d=>d.name)
 const names=testWords?['全','あ','が','ぱ','きゃ','ああ','っ']:testFamily===blendDecks?['あア','がガ','ぱパ','きゃ','全']:deckSamples(testFamily)
 testSetup.querySelector('.setup-groups').innerHTML=choices.map((name,i)=>{
  const count=testWords?groupIds[i].length:testFamily[i].cards.length
  if(testFamily===blendDecks&&i===testFamily.length-1){
   return `<button class="blend-all" data-group="${i}"><span lang="ja">全</span><span>Toàn bộ · ${count} thẻ<small>Gồm cả trường âm và âm ngắt Hiragana</small></span></button>`
  }
  return `<button data-group="${i}"><span lang="ja">${names[i]}</span><span>${name}<small>${count} ${testWords?'từ':'thẻ'}</small></span></button>`
 }).join('')
 syncTestSetup()
}
function syncTestSetup(){
 const match=testKind>=3
 const two=bothScripts(testKind>=4?testScript:testDirection)
 for(const b of testSetup.querySelectorAll('[data-target-script]'))b.setAttribute('aria-pressed',String(b.dataset.targetScript===testScript))
 for(const b of testSetup.querySelectorAll('[data-direction]'))b.setAttribute('aria-pressed',String(b.dataset.direction===testDirection))
 for(const [key,value] of Object.entries({full:Number(testFull),words:testTab()})){
  testSetup.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset[key]===value)))
 }
 const selected=testChoices[testTab()]
 let total=0
 for(const b of testSetup.querySelectorAll('[data-group]')){
  const i=+b.dataset.group,on=selected.has(i)
  b.setAttribute('aria-pressed',String(on))
  if(on)total+=match?kataDecks[i].cards.length*(two?2:1):testWords?groupIds[i].length:testFamily[i].cards.length
 }
 if(choosingRows())total=syncRows()
 testSetup.querySelector('#test-count').textContent=choosingRows()?'':!total?'Chọn ít nhất 1 nhóm':selected.size>1?selected.size+' nhóm đã chọn':'Có thể chọn nhiều nhóm'
 testSetup.querySelector('#start-test').disabled=!total
 const unit=testKind===2?'thẻ':'câu'
 const shortSet=choosingRows()&&total<=10
 testSetup.querySelector('.quiz-length').hidden=shortSet
 testSetup.querySelector('#start-test').textContent=shortSet&&total?'Bắt đầu · '+total+' '+unit:'Bắt đầu'
 testSetup.querySelector('.quiz-length').setAttribute('aria-label',testKind===2?'Số thẻ luyện viết':'Số câu hỏi')
 testSetup.querySelector('[data-full="0"]').textContent=(testTab()===3||match&&two)&&(!choosingRows()||total>=10)?'5 + 5 '+unit:'Tối đa 10 '+unit
 testSetup.querySelector('[data-full="1"]').textContent='Hết bộ · '+total.toLocaleString('vi-VN')+' '+unit
}
const kindField=testSetup.querySelector('#quiz-kind')
kindField.onchange=()=>{
 testKind=Number(kindField.value)
 showTestGroups()
}
testSetup.onclick=e=>{
 const b=e.target.closest('button')
 if(!b){
  if(e.target===testSetup){
   const r=testSetup.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)testSetup.close()
  }
  return
 }
 if(b.hasAttribute('data-scope')){
  byRow=b.dataset.scope==='rows'
  showTestGroups()
  return
 }
 if(b.hasAttribute('data-kana-row')){
  const id=b.dataset.kanaRow
  if(rowSelection.has(id))rowSelection.delete(id)
  else rowSelection.add(id)
 }else if(b.hasAttribute('data-clear-rows'))rowSelection.clear()
 else if(b.hasAttribute('data-full'))testFull=!!+b.dataset.full
 else if(b.hasAttribute('data-target-script')){testScript=b.dataset.targetScript;showTestGroups();return}
 else if(b.hasAttribute('data-direction')){testDirection=b.dataset.direction;showTestGroups();return}
 else if(b.hasAttribute('data-words')){
  testWords=b.dataset.words==='1'
  if(!testWords)testFamily=b.dataset.words==='3'?blendDecks:b.dataset.words==='2'?kataDecks:hiraDecks
  showTestGroups()
  return
 }else if(b.hasAttribute('data-group')){
  const i=+b.dataset.group,all=testKind>=3?kataDecks.length-1:allIndex(testWords,testFamily),selected=testChoices[testTab()]
  if(selected.has(i))selected.delete(i)
  else{
   if(i===all)selected.clear()
   else selected.delete(all)
   selected.add(i)
  }
 }
 else return
 syncTestSetup()
}
function startTest(){
 const rows=choosingRows()
 const chosen=rows?[...rowSelection]:[...testChoices[testTab()]].sort((a,b)=>a-b)
 if(!chosen.length)return
 const index=!rows&&chosen.length===1?chosen[0]:allIndex(testWords,testFamily)
 testSetup.close()
 campus.academy.enterTest()
 const match=testKind>=3
 if(!match&&testWords){
  group=index
  records.put('wordGroup',String(group))
 }else if(!match&&testFamily!==blendDecks){
  kanaDecks=testFamily
  letters=kanaDecks[index]
  records.put('letterDeck',letters.key)
 }
 filter=0;topic=''
 loadDeck(!match&&testWords,match||testTab()===3)
 if(match)matchDirection=testKind===5?testScript.replace('roman-','type-'):testKind===4?testScript:testDirection
 if(rows||blended()||chosen.length>1)quizGroups=chosen
 rounds.clear()
 fullQuiz=testFull
 listening=testKind===1
 writing=testKind===2
 openMode(2,true)
}
