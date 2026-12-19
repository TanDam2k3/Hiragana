// Reference paths use KanjiVG coordinates (109 square); ink uses the existing 1024 pad.
function penModel(letter){
 const small='ゃゅょっ'.includes(letter)
 const paths=handwriting.paths(letter)
 const transform=small?'translate(23 25) scale(.7)':''
 return `<svg viewBox="0 0 109 109" class="pen-model" aria-hidden="true"><g transform="${transform}">${paths.map(d=>`<path class="pen-dash" d="${d}"/>`).join('')}<path class="pen-demo"/><path class="pen-arrow" d="M-4 -3L0 0L-4 3"/></g></svg>`
}
function animateStroke(svg,index){
 const demo=svg.querySelector('.pen-demo'),arrow=svg.querySelector('.pen-arrow')
 const target=svg.querySelectorAll('.pen-dash')[index]
 if(!target){svg.querySelectorAll('.dot8').forEach(n=>n.remove());demo.style.display=arrow.style.display='none';return}
 demo.style.display=arrow.style.display=''
 demo.setAttribute('d',target.getAttribute('d'))
 const len=demo.getTotalLength()
 demo.style.strokeDasharray=len+' '+len
 for(const dot of svg.querySelectorAll('.dot8'))dot.remove()
 for(const [offset,color] of [[0,'#138362'],[len,'#c04c57']]){
  const p=demo.getPointAtLength(offset),dot=document.createElementNS(svg.namespaceURI,'circle')
  dot.setAttribute('class','dot8');dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y)
  dot.setAttribute('r',1.7);dot.setAttribute('fill',color);dot.setAttribute('stroke','none')
  demo.parentNode.append(dot)
 }
 const start=performance.now()
 function frame(time){
  if(!svg.isConnected||demo.dataset.start!==String(start))return
  const f=motionAllowed()?Math.min(1,(time-start)/Math.max(620,len*9)):1
  const pos=demo.getPointAtLength(f*len),prev=demo.getPointAtLength(Math.max(0,f*len-2))
  arrow.setAttribute('transform',`translate(${pos.x} ${pos.y}) rotate(${Math.atan2(pos.y-prev.y,pos.x-prev.x)*180/Math.PI})`)
  demo.style.strokeDashoffset=len*(1-f)
  if(f<1)requestAnimationFrame(frame)
 }
 demo.dataset.start=String(start)
 requestAnimationFrame(frame)
}
function checkTrace(svg,index,points){
 const path=svg.querySelectorAll('.pen-dash')[index]
 if(!path)return 'Thừa nét'
 const small=!!path.parentNode.getAttribute('transform')
 const length=path.getTotalLength()
 const target=Array.from({length:31},(_,i)=>{
  const p=path.getPointAtLength(length*i/30)
  return small?[23+.7*p.x,25+.7*p.y]:[p.x,p.y]
 })
 const input=points.map(([x,y])=>[x*109/1024,y*109/1024])
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 const start=target[0],end=target[30]
 const tolerance=Math.min(12,length*.32+3)
 if(distance(input[0],start)>tolerance)return distance(input[0],end)<tolerance?'Ngược hướng, bắt đầu ở đầu kia':'Xem lại điểm đặt bút'
 if(distance(input[input.length-1],end)>tolerance)return 'Xem lại điểm kết thúc'
 let travel=0
 for(let i=1;i<input.length;i++)travel+=distance(input[i],input[i-1])
 if(travel<length*(small ? .35 : .55)||travel>length*2.1)return 'Nét quá ngắn hoặc quá dài'
 const far=(a,b)=>a.some(p=>!b.some(q=>distance(p,q)<tolerance))
 return far(input,target)||far(target,input)?'Tô sát đường đứt hơn':''
}
function mountTrainer(host,text,done,mode=0,label){
 let isolated=null
 let part=0,stage=0,lines=[],tracing=mode===0,faded=mode===1,helped=mode!==2
 function draw(){
  const letter=text[part]
  host.innerHTML=`<div class="hub-summary"><b>${label||romanize(text)}${text.length>1?' · '+(part+1)+'/'+text.length:''}</b><button class="toggle-trace">${tracing?'Tự viết':'Tô theo mẫu'}</button></div>
   <div class="trainer-pad">${penModel(letter)}<canvas width="1024" height="1024" aria-label="Tập viết từng nét"></canvas></div>
   <p role="status">${tracing?'Nét 1 · Đi theo mũi tên':'Viết từ trí nhớ rồi chấm bài'}</p>
   <div class="hub-buttons ink-tools">${isolated===null?eraserButton()+'<button class="ink-undo">Hoàn tác</button>':''}<button class="demo">Xem nét</button><button class="rub">Viết lại</button><button class="judge">Chấm bài</button></div>`
  const svg=host.querySelector('svg'),canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d'),status=host.querySelector('p')
  if(label!==undefined&&host.closest('.campus-body')?.querySelector('.six-mode')){
   host.querySelector('.toggle-trace').hidden=true
   host.querySelector('.demo').hidden=!tracing
  }
  svg.style.visibility=tracing||faded?'visible':'hidden'
  svg.style.opacity=faded?'.45':'1'
  if(tracing)for(const [i,path] of [...svg.querySelectorAll('.pen-dash')].entries()){
   const pt=path.getPointAtLength(0),n=document.createElementNS(svg.namespaceURI,'text')
   n.setAttribute('x',Math.max(2,Math.min(99,pt.x-5)));n.setAttribute('y',Math.max(7,pt.y-2))
   n.setAttribute('fill','#a6294a');n.setAttribute('stroke','none');n.setAttribute('font-size','6');n.textContent=i+1
   path.parentNode.append(n)
  }
  const count=handwriting.paths(letter).length
  if(isolated!==null){
   stage=isolated
   status.textContent='Tập riêng nét '+(stage+1)+' · Theo mũi tên'
   host.querySelector('.toggle-trace').hidden=true
   host.querySelector('.rub').hidden=true
  }
  if(tracing)animateStroke(svg,stage)
  function restart(){isolated=null;stage=0;lines=[];draw()}
  host.querySelector('.toggle-trace').onclick=()=>{faded=false;tracing=!tracing;helped||=tracing;restart()}
  host.querySelector('.rub').onclick=restart
  host.querySelector('.demo').onclick=()=>{
   if(!tracing){helped=true;faded=false;tracing=true;restart();return}
   animateStroke(svg,stage%count)
  }
  function paint(wrong=-1,strokes=lines){
   const undo=host.querySelector('.ink-undo')
   if(undo)undo.disabled=canvas.style.pointerEvents==='none'||(!strokes.length&&!erasedInk.get(strokes)?.length)
   ctx.clearRect(0,0,1024,1024)
   ctx.strokeStyle='#243869';ctx.lineWidth=22;ctx.lineCap=ctx.lineJoin='round'
   for(const [index,line] of strokes.entries()){
    ctx.strokeStyle=index===wrong?"#be2745":"#243869"
    ctx.beginPath()
    for(const [x,y] of line)ctx.lineTo(x,y)
    ctx.stroke()
   }
  }
  let pointer=null
  function add(e){
   const r=canvas.getBoundingClientRect()
   lines[lines.length-1].push([(e.clientX-r.x)*1024/r.width,(e.clientY-r.y)*1024/r.height])
   paint()
  }
  canvas.onpointerdown=e=>{
   if(pointer!==null||stage>=count&&tracing)return
   pointer=e.pointerId;canvas.setPointerCapture(pointer);lines.push([]);add(e)
  }
  canvas.onpointermove=e=>{if(pointer===e.pointerId)add(e)}
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(pointer===e.pointerId){pointer=null;lines.pop();paint()}}
  canvas.onpointerup=e=>{
   if(pointer!==e.pointerId)return
   pointer=null;add(e)
   if(!tracing)return
   const problem=checkTrace(svg,stage,lines.at(-1))
   if(problem){lines.pop();paint();status.textContent='Nét '+(stage+1)+' · '+problem}
   else if(isolated!==null){
    status.textContent='Đúng nét · Viết lại cả chữ khi sẵn sàng'
    lines=[]
    return
   }
   else{stage++;status.textContent=stage===count?'Đủ nét · Nhấn Chấm bài':'Đúng · Viết nét '+(stage+1)}
   animateStroke(svg,stage)
  }
  if(isolated!==null){
   const exit=host.querySelector('.judge')
   exit.textContent='Cả chữ';exit.onclick=restart
   return
  }
  const undo=host.querySelector('.ink-undo')
  undo.disabled=true
  undo.onclick=()=>{
   if(pointer!==null)return
   undoStroke(lines)
   if(tracing){stage=lines.length;animateStroke(svg,stage)}
   status.textContent=tracing?'Viết nét '+(stage+1):'Đã hoàn tác'
   paint()
  }
  bindEraser(canvas,host.querySelector('.ink-eraser'),()=>lines,next=>paint(-1,next),()=>{
   if(tracing){
    // A partially erased stroke no longer corresponds to a numbered trace.
    tracing=false;faded=true;svg.style.opacity='.45';animateStroke(svg,count)
    host.querySelector('.toggle-trace').textContent='Tô theo mẫu'
   }
   paint();status.textContent='Đã gôm · Chạm Gôm lần nữa để viết'
  },()=>pointer!==null)
  host.querySelector('.judge').onclick=()=>{
   if(!lines.length){status.textContent='Hãy viết trước khi chấm.';return}
   if(pointer!=null)return
   const error=handwriting.feedback(letter,lines)
   if(error||part===text.length-1){
    const wrong=error?.match?.(/^Nét (\d+)/)
    if(wrong)paint(Number(wrong[1])-1)
    else if(error?.includes?.('vòng'))paint(lines.length-1)
    for(const b of host.querySelectorAll('button'))b.disabled=true
    canvas.style.pointerEvents='none'
    const info=handwriting.inspect(letter,lines)
    saveInk10(letter,lines)
    if(error&&info){
     paint(info.index)
     svg.style.visibility='visible';svg.style.opacity='.55'
     animateStroke(svg,info.index)
     const practice=document.createElement('button')
     practice.className='hub-wide';practice.textContent='Tập riêng nét '+(info.index+1)
     practice.onclick=()=>{isolated=info.index;tracing=helped=true;lines=[];draw()}
     host.append(practice)
    }
    status.textContent=error&&info?(info.close?'Cần đối chiếu · ':'')+error+
     (info.position?' Nét '+(info.index+1)+' '+info.position+'.':'')+
     (info.reordered>=0?' So lại thứ tự với nét '+(info.reordered+1)+'.':''):error||'Hoàn thành'
    const replay=document.createElement('button')
    replay.className='hub-wide replay8'
    replay.textContent='Xem lại nét của tôi'
    replay.onclick=()=>{
     replay.disabled=true
     svg.style.visibility='visible';svg.style.opacity='.55'
     animateStroke(svg,count)
     let i=0
     ctx.clearRect(0,0,1024,1024)
     function next(){
      if(!canvas.isConnected)return
      ctx.beginPath()
      for(const [x,y] of lines[i++])ctx.lineTo(x,y)
      ctx.stroke()
      if(i<lines.length)setTimeout(next,motionAllowed()?360:0)
      else replay.disabled=false
     }
     next()
    }
    host.append(replay)
    if(info){
     const detail=document.createElement('details')
     detail.className='fold'
     const previous=readInk10().slice(1).find(x=>x[0]===letter)
     const last=previous&&handwriting.inspect(letter,previous[1])
     detail.innerHTML='<summary>Đối chiếu nét · '+info.score+' / 100</summary><p>Độ giống mẫu ước tính'+(last?' · Lần trước '+last.score+'/100':'')+'</p><p>Tỉ lệ · '+info.proportions+'<br>Đường cong · '+info.curve+'<br>Giao điểm ước tính · '+info.crossings+' (mẫu '+info.expected+')</p>'
     const zoom=document.createElement('button')
     zoom.textContent='Phóng to mẫu';zoom.className='hub-wide'
     zoom.onclick=()=>{const pad=host.querySelector('.trainer-pad');pad.classList.toggle('zoom11');zoom.textContent=pad.classList.contains('zoom11')?'Thu nhỏ':'Phóng to mẫu';svg.style.visibility='visible';svg.style.opacity='.55'}
     detail.append(zoom);host.append(detail)
     if(error&&info.close&&info.reordered<0&&!/chiều viết|Khép vòng/.test(error)){
      const uncertain=document.createElement('button')
      uncertain.className='hub-wide'
      uncertain.textContent='Tự xác nhận đúng · Có hỗ trợ'
      uncertain.onclick=()=>{uncertain.disabled=true;done(true,'',true)}
      host.append(uncertain)
      const retry=document.createElement('button')
      retry.className='hub-wide';retry.textContent='Viết lại để chấm';retry.onclick=restart;host.append(retry)
      return
     }
    }
    done(!error,error?'Chữ '+(part+1)+' · '+error:'',helped)
   }else{part++;restart()}
  }
 }
 draw()
}

// Keep a small local-only gallery. Do not send handwriting to a server.
function saveInk10(letter,lines){
 try{
  const strokes=lines.slice(0,32).map(line=>line.filter((_,i)=>i%Math.ceil(line.length/36)===0||i===line.length-1).map(p=>p.map(Math.round)))
  const old=readInk10()
  records.write('ink10',[[letter,strokes,Date.now()],...old].slice(0,16))
 }catch{}
}
function readInk10(){
 const a=records.parse(records.get('ink10'))
 return Array.isArray(a)?a.slice(0,16).filter(v=>Array.isArray(v)&&typeof v[0]==='string'&&v[0].length<=2&&Number.isFinite(v[2])&&Array.isArray(v[1])&&v[1].length<=32&&v[1].every(line=>Array.isArray(line)&&line.length<=37&&line.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))):[]
}
