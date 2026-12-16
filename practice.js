// Reading and listening keep independent rounds while switching practice tabs.
let listening=false,writing=false
const rounds=new Map()
const practiceNames=['Đọc','Luyện nghe','Luyện viết']
const practiceBox=document.getElementById('practice-box')
function practicePicker(){
 const current=writing?2:listening?1:0
 return `<button class="practice-picker" aria-haspopup="dialog" aria-controls="practice-box" onclick="openPractice()">${practiceNames[current]}${icon('right')}</button>`
}
function openPractice(){
 const current=writing?2:listening?1:0
 practiceBox.innerHTML=practiceNames.map((name,i)=>
  `<button aria-pressed="${i===current}" onclick="practiceBox.close();practice(${i})">${name}${i===current?icon('yes'):''}</button>`).join('')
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
  if(!writing){window.scrollTo(0,0);writing=true;beginWriting();render()}
  return
 }
 writing=false
 if(listening!==(kind===1)){
  rounds.set(listening,{q,step,score,choice,options})
  listening=kind===1
  const round=rounds.get(listening)
  if(!round){openMode(2,true);return}
  ;({q,step,score,choice,options}=round)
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
 return romanize(data[i][0]).replace(/wo/g,'o').replace(/ou/g,'oo').replace(/ei/g,'ee')
}
function listeningPanel(){
 return `<div class="panel question ear">${art}
 <button class="listen normal" onclick="playQuestion()">${icon('speaker')}<span>Nghe lại</span></button>
 <button class="listen slow" onclick="playQuestion(true)">${icon('slow')}<span>Nghe chậm</span></button>
 <button class="enable-audio" onclick="toggleSound()">Bật âm thanh để nghe</button></div>`
}
function nextQuestion(){
 choice=null;options=[];step++
 render();window.scrollTo(0,0);enterPage()
 if(listening)playQuestion()
}

// Normalized coordinates preserve the ink when rotating the device.
let writeIndex=0,character=0,guide=false,ink=[]
function beginWriting(){
 writeIndex=Math.max(0,ids.indexOf(s.deck[s.pos]))
 guide=false;character=0;ink=[]
}
// Save only the active card. A hint is never restored with the ink.
function saveWriting(){
 if(!writing)return
 const draft={key:storageKey,group:vocab?group:null,id:ids[writeIndex],character,ink}
 const raw=JSON.stringify(draft)
 records.put('activeWriting',raw.length<=250000?raw:JSON.stringify({...draft,ink:[]}))
}
function restoreWriting(){
 const raw=records.get('activeWriting')
 if(!raw||raw.length>250000)return
 const d=records.parse(raw)
 if(d?.key!==storageKey||d.group!==(vocab?group:null)||!ids.includes(d.id))return
 const count=data[d.id][0].length
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
 const valid=a=>a===null||Array.isArray(a)&&a.every(line=>Array.isArray(line)&&line.length&&line.every(point))
 if(!Number.isInteger(d.character)||d.character<0||d.character>=count||
    !Array.isArray(d.ink)||d.ink.length>count||!d.ink.every(valid))return
 if(mode!==2){mode=2;q=shuffle(s.deck.length?s.deck:ids).slice(0,10)}
 writing=true;writeIndex=ids.indexOf(d.id);character=d.character;ink=d.ink
}
function writingPad(){
 const item=data[ids[writeIndex]],text=item[0]
 const chars=[...text].map((_,i)=>`<button aria-label="Chữ thứ ${i+1}" aria-pressed="${i===character}" onclick="selectCharacter(${i})">${i+1}</button>`).join('')
 return `<section class="pen-tools">
  <div class="pen-title"><strong>${vocab?romanize(text):item[1]}</strong><small>Thẻ ${writeIndex+1} / ${ids.length}</small></div>
  ${text.length>1?`<div class="pen-chars" role="group" aria-label="Vị trí chữ">${chars}</div>`:''}</section>
 <div class="paper"><div class="pad"><span class="trace" aria-hidden="true" lang="ja" hidden></span>
 <canvas width="1024" height="1024" aria-label="Ô tập viết, chữ thứ ${character+1}"></canvas></div></div>
 <div class="pen-buttons">
  <button id="guide" aria-pressed="false" onclick="toggleGuide()"><svg viewBox="0 0 24 24"><path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"/></svg><span>Gợi ý</span></button>
  <button id="undo" onclick="undoInk()">Hoàn tác</button>
  <button id="erase" onclick="clearInk()">Xóa hết</button>
 </div>
 <div class="pen-next"><button onclick="advancePen(-1)">Quay lại</button>
 <button class="primary" onclick="advancePen(1)">${character+1<text.length?'Chữ tiếp':writeIndex+1===ids.length?'Về đầu':'Thẻ tiếp'} ${icon('right')}</button></div>`
}
function toggleGuide(){
 guide=!guide
 const trace=main.querySelector('.trace')
 trace.textContent=guide?data[ids[writeIndex]][0][character]:''
 trace.hidden=!guide
 const button=main.querySelector('#guide')
 button.setAttribute('aria-pressed',guide)
 button.querySelector('span').textContent=guide?'Ẩn mẫu':'Gợi ý'
}
function selectCharacter(i){
 guide=false;character=i;render()
}
function advancePen(dir){
 const next=character+dir
 if(next>=0&&next<data[ids[writeIndex]][0].length){selectCharacter(next);return}
 writeIndex=(writeIndex+dir+ids.length)%ids.length
 ink=[]
 selectCharacter(dir>0?0:data[ids[writeIndex]][0].length-1)
}
function undoInk(){ink[character]?.pop();paintInk();saveWriting()}
function clearInk(){ink[character]=[];paintInk();saveWriting()}
function paintInk(){
 const canvas=main.querySelector('.pad canvas'),ctx=canvas.getContext('2d')
 const strokes=ink[character]||[]
 ctx.clearRect(0,0,1024,1024)
 ctx.lineWidth=24;ctx.strokeStyle=ctx.fillStyle='#263964'
 ctx.lineCap=ctx.lineJoin='round'
 for(const points of strokes){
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
 main.querySelector('#undo').disabled=main.querySelector('#erase').disabled=!strokes.length
}
function bindInk(){
 guide=false
 const canvas=main.querySelector('.pad canvas')
 let pointer=null,stroke,frame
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
 canvas.onpointerup=e=>{if(e.pointerId===pointer){capture(e);pointer=null;saveWriting()}}
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;saveWriting()}}
 paintInk()
}
