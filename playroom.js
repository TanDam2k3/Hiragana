function makePlayroom(ctx){
 const {L,page,area,btn,jp,row,mainBtn,wide,buttons,note,practiceMenu,saveDay,show,feedback,play,status,cleanup,drill,esc}=ctx
 const {get,groups}=L
 const names=['Ghép cặp','Nghe và bắt chữ','Chữ biến mất','Tìm chữ khác biệt','Xếp câu','Siêu thị Nhật Bản','Thử thách 60 giây','Vượt ải']
 const hints=['Ghép chữ với cách đọc hoặc nghĩa','Nghe âm rồi chọn chữ','Ghi nhớ trước khi thẻ biến mất','Chạm chữ khác trong nhóm','Đặt các mảnh vào đúng thứ tự','Nghe giá và trả lại tiền thừa','Trả lời nhanh trong một phút','Đọc, nghe và viết cuối bài']
 function menu(){page('Trò chơi ôn tập',practiceMenu,()=>names.map((x,i)=>row(i+1,x,hints[i],()=>game(i))).join(''))}
 function pool(){
  const items=[...L.errors().filter(e=>e.open).map(e=>e.id),...L.due(),...L.plan[Math.min(L.pending(),150)].items,...groups.hiragana]
  const used=new Set(),out=[]
  for(const id of items){
   const c=get(id)
   if(!['hiragana','kata','kanji','words'].includes(c.group)||used.has(c.answer)||used.has(c.face)||used.has(c.audio))continue
   used.add(c.face);used.add(c.answer);used.add(c.audio);out.push(id)
   if(out.length===10)break
  }
  return shuffle(out)
 }
 function game(kind){
  if([1,5].includes(kind)&&!soundEnabled)return page(names[kind],menu,()=>mainBtn('Bật âm thanh',()=>{toggleSound();game(kind)}))
  if(kind===7){
   const n=Math.min(L.pending(),150)
   return page(names[kind],menu,()=>L.plan.map((l,i)=>row(i+1,l.title,i===n?'Đang học':'Thử sức',()=>{
    const ids=shuffle(l.items).slice(0,6)
    drill([...ids.map((id,k)=>({id,skill:k%2?'listen':'read'})),{id:ids.find(id=>/^[hwjk]/.test(id))||'h0',skill:'write'}],menu)
   })).join(''))
  }
  const ids=pool(),until=Date.now()+60000
  let hits=0,at=0,over=false
  function finish(){
   if(over)return
   over=true
   saveDay(hits>0,'game'+kind,'game')
   page('Kết quả · '+names[kind],menu,()=>'<div class="hub-panel hub-face">'+hits+' / '+at+'<small>Lượt đúng</small></div>'+mainBtn('Chơi lại',()=>game(kind))+wide('Chọn trò khác',menu))
  }
  if(kind===0){
   const a=ids.slice(0,4)
   let chosen
   page(names[0],menu,()=>note(hints[0])+'<div class="six-pairs">'+[a,shuffle(a)].map((col,k)=>'<div>'+col.map(id=>btn(esc(k?get(id).answer:get(id).face),b=>{
    if(chosen?.k===k||!chosen){
     chosen?.b.classList.remove('picked')
     chosen={b,k,id};b.classList.add('picked');return
    }
    const ok=chosen.id===id
    L.record(k?chosen.id:id,'read',ok,'Ghép cặp')
    at++
    chosen.b.classList.remove('picked')
    if(ok){hits++;b.disabled=chosen.b.disabled=true;b.classList.add('mint');chosen.b.classList.add('mint')}
    chosen=null;show(note(ok?'Khớp rồi!':'Thử ghép lại nhé.'))
    if(hits===4)finish()
   },'hub-wide')).join('')+'</div>').join('')+'</div>'+feedback)
   return
  }
  function next(){
   const timed=kind===6
   if(timed?Date.now()>=until:at===5)return finish()
   const id=ids[at%ids.length],c=get(id)
   let lock=false,timer,auto
   const options=(items,fn)=>'<div class="hub-choices">'+shuffle(items).map(x=>btn(esc(x),b=>fn(x,b))).join('')+'</div>'
   function result(ok,answer,key=id,skill='read'){
    if(lock||over)return
    if(timed&&Date.now()>=until)return finish()
    lock=true;at++;if(ok)hits++
    if(key)L.record(key,skill,ok,'Trò chơi · '+names[kind])
    else saveDay(ok,'sort'+at,'grammar')
    show('<div class="'+(ok?'hub-good':'hub-bad')+'">'+(ok?'Đúng · ':'Đáp án · ')+esc(answer)+'</div>'+mainBtn('Tiếp',next))
    if(timed)auto=setTimeout(next,ok?320:850)
   }
   function content(){
    if(kind===3){
     const easy=L.contrasts.filter(([s])=>[...s].some(x=>L.errors().some(e=>e.open&&get(e.id).face===x)))
     const [v,hint]=shuffle(easy.length?easy:L.contrasts)[0],a=shuffle([...v]),odd=Math.floor(Math.random()*9)
     const key=groups.hiragana.find(k=>get(k).face===a[0])
     return '<div class="six-odd">'+Array.from({length:9},(_,i)=>btn(jp(a[i===odd?0:1]),()=>result(i===odd,hint,key,'pair'))).join('')+'</div>'
    }
    if(kind===4){
     const g=shuffle(course5.grammar)[0],seq=[]
     return note(g.vi)+'<div class="hub-panel" lang="ja" id="assembled">…</div><div class="six-chips">'+shuffle(g.parts).map(w=>btn(jp(w),b=>{
      if(lock)return
      b.disabled=true;seq.push([w,b]);area.querySelector('#assembled').textContent=seq.map(([x])=>x).join('')
     })).join('')+'</div>'+buttons(btn('Hoàn tác',()=>{
      if(lock||!seq.length)return
      seq.pop()[1].disabled=false;area.querySelector('#assembled').textContent=seq.map(([x])=>x).join('')||'…'
     }),btn('Chấm câu',()=>{
      const text=seq.map(([w])=>w).join('')
      if(!text)return
      const variants=[g.text,...(g.alt||'').split(',').map(order=>[...order].map(j=>g.parts[j]).join(''))]
      result(variants.includes(text),g.text,null)
     }))
    }
    if(kind===5){
     const price=shuffle([100,300,600,800,1000,3000,8000])[0],cash=price>=1000?10000:1000,change=cash-price
     return note('Khách đưa '+cash+' yên. Nghe giá món hàng rồi chọn tiền thừa.')+mainBtn('Nghe giá',()=>play('n'+price))+status+
     options([change,change+10,change-50,change+100],x=>result(x===change,cash+' − '+price+' = '+change+' yên','n'+price,'listen'))
    }
    const hearing=kind===1
    const answer=hearing?c.face:c.answer,choices=[answer]
    for(const k of shuffle(ids)){
     const d=get(k),x=hearing?d.face:d.answer
     if(!choices.includes(x)&&(!hearing||romanize(d.audio).replace(/wo/g,'o')!==romanize(c.audio).replace(/wo/g,'o')))choices.push(x)
     if(choices.length===4)break
    }
    if(kind===2)timer=setTimeout(()=>{
     area.querySelector('#memory-six').textContent='？';area.querySelector('.hub-choices').hidden=false
    },1800)
    return (hearing?mainBtn('Nghe âm',()=>play(id))+status:'<div id="memory-six" class="hub-panel hub-face">'+jp(c.face)+'</div>')+
     options(choices,x=>result(x===answer,c.face+' · '+c.answer,id,hearing?'listen':'read'))
   }
   page(names[kind],menu,()=>'<div class="hub-summary"><b>'+hits+' đúng</b><span id="six-clock">'+(timed?'60s':(at+1)+' / 5')+'</span></div>'+content()+feedback)
   if(kind===2)area.querySelector('.hub-choices').hidden=true
   if(kind===1)play(id)
   if(timed)timer=setInterval(()=>{
    if(Date.now()>=until)return finish()
    area.querySelector('#six-clock').textContent=Math.ceil((until-Date.now())/1000)+'s'
   },200)
   cleanup(()=>{clearTimeout(timer);clearTimeout(auto)})
  }
  next()
 }
 return {menu,game}
}
