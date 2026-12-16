const campus=(()=>{
 const box=document.getElementById('campus'),area=box.querySelector('.campus-body')
 const L=learning,{get,groups,db,skillNames}=L
 let actions=[],parent=null,dispose=null
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const btn=(label,fn,cls='',extra='')=>`<button class="${cls}" data-act="${actions.push(fn)-1}" ${extra}>${label}</button>`
 const row=(symbol,title,hint,fn)=>btn(`<i>${symbol}</i><span><b>${title}</b><small>${hint}</small></span>${icon('right')}`,fn,'hub-row')
 const mainBtn=(text,fn)=>btn(text,fn,'hub-action')
 const jp=s=>`<span lang="ja">${esc(s)}</span>`
 function clean(){
  dispose?.();dispose=null
  stopSound();voice.reset()
  actions=[]
 }
 function page(title,up,content){
  clean();parent=up
  box.querySelector('h2').textContent=title
  box.querySelector('.hub-back').hidden=!up
  area.innerHTML=content()
  area.scrollTop=0
  if(!box.open)box.showModal()
 }
 function backHub(){
  if(parent)parent()
  else box.close()
 }
 box.querySelector('.hub-back').onclick=backHub
 box.querySelector('.hub-close').onclick=()=>box.close()
 box.onclose=()=>{if(!box.open)clean()}
 area.onclick=e=>{
  const pressed=e.target.closest('[data-act]')
  if(pressed&&!pressed.disabled)actions[+pressed.dataset.act]?.(pressed)
 }
 function play(id,slow=false){
  const c=get(id)
  if(!soundEnabled){area.querySelector('.hub-status').textContent='Âm thanh đang tắt. Bật trong Cài đặt để nghe.';return}
  voice.stop()
  stopSound()
  const k=c.audio
  const clip=courseSounds[k]||syllableAudio[k]||numberSounds[k]||pronunciations[k]
  const a=new Audio('data:audio/mpeg;base64,'+clip)
  activeSound=a
  a.playbackRate=slow ? .7 : 1
  const finish=failed=>{
   if(activeSound!==a)return
   stopSound()
   const status=area.querySelector('.hub-status')
   if(status)status.textContent=failed?'Không phát được âm thanh. Thử lại.':''
  }
  a.onended=()=>finish(false)
  a.onerror=()=>finish(true)
  a.play().catch(()=>finish(true))
 }
 const audio=(id,label='Nghe mẫu')=>`<div class="hub-buttons">${btn(icon('speaker')+label,()=>play(id))}${btn(icon('slow')+'Chậm',()=>play(id,true))}</div><small class="hub-status" role="status"></small>`
 function home(){
  L.tick()
  page('Hôm nay',null,()=>{
   const n=L.pending(),done=n===L.plan.length,due=L.due(),miss=L.errors().filter(e=>e.open)
   const log=L.today(),minutes=Math.floor(log.seconds/60)
   const weak=miss.slice().sort((a,b)=>b.count-a.count)[0]
   const preview=done?'Ôn tổng hợp':L.plan[n].title
   const chars=done?'おめでとう':L.plan[n].items.slice(0,5).map(id=>get(id).face).join('  ')
   const total=groups.hiragana.slice(0,46).filter(id=>db.cards[id]?.level>0).length
   return `<div class="hub-summary"><b>🔥 ${L.streak()} ngày liên tiếp</b><span>${minutes} / 10 phút</span></div>
   <progress max="600" value="${Math.min(log.seconds,600)}" aria-label="Thời gian học hôm nay"></progress>
   <div class="hub-hero"><div><small>${done?'Hoàn thành 30 bài':`BÀI ${n+1} / 30`}</small><h3>${preview}</h3><div lang="ja">${chars}</div></div>
    ${btn(done?'Ôn lại':db.sessions[n]?'Tiếp tục bài':'Vào học ngay',()=>done?review(groups.hiragana):lesson(n),'hero-start')}
    ${btn('Lộ trình',route,'hero-route')}</div>
   <div class="hub-summary"><b>Hiragana cơ bản</b><span>${total} / 46 chữ nhớ được</span></div>
   <progress max="46" value="${total}"></progress>
   <div class="hub-tiles">
    ${btn(`<b>${due.length}</b>Đến hạn ôn`,()=>review(due),'mint')}
    ${btn(`<b>${miss.length}</b>Lỗi cần sửa`,()=>notebook(),'rose')}
    ${btn(icon('speaker')+'Luyện nghe',()=>drill(todaySet().map(id=>({id,skill:'listen'})),home),'blue')}
    ${btn('<b>あ</b>Luyện viết',()=>drill(writingSet().map(id=>({id,skill:'write'})),home), 'gold')}
   </div>
   ${weak?row('!', 'Ôn ngay · '+jp(get(weak.id).face),skillNames[weak.skill]+' · Đã sai '+weak.count+' lần',()=>drill([weak],home)):''}
   ${row('↗','Tiến bộ của bạn',log.total+' lượt luyện hôm nay',stats)}
   ${row('ぬ','Chữ dễ nhầm','So sánh nét và nghe từng chữ',pairs)}
   ${row('話','Hội thoại & phát âm','8 chủ đề · Thu và nghe lại giọng',talks)}
   ${row('ア','Katakana','46 chữ cơ bản · 58 âm mở rộng',()=>library('kata'))}
   ${row('山','Kanji đầu tiên','40 chữ qua từ quen thuộc',()=>library('kanji'))}
   ${row('あ','Học thẻ tự do','Chữ, từ vựng và bài kiểm tra',()=>box.close())}
   <label class="hub-pref"><input type="checkbox" ${records.get('openToday')!=='off'?'checked':''}>Mở Hôm nay khi vào app</label>`
  })
  area.querySelector('input').onchange=e=>records.put('openToday',e.target.checked?'on':'off')
 }
 const todaySet=()=>[...new Set([...L.errors().filter(e=>e.open&&e.skill==='listen').map(e=>e.id),...L.plan[Math.min(29,L.pending())].items])].slice(0,5)
 const writingSet=()=>[...new Set([...L.errors().filter(e=>e.open&&e.skill==='write').map(e=>e.id),...todaySet().filter(id=>['hiragana','words'].includes(get(id).group)),...groups.hiragana.slice(0,5)])].slice(0,5)
 function route(){
  page('Lộ trình 30 bài',home,()=>`<p>Mỗi ngày thử một bài. Đúng ít nhất 80% để qua bài. Nếu chưa đạt, chỉ cần luyện lại phần sai. Bạn có thể chọn bài khác bất cứ lúc nào.</p>`+
   L.plan.map((l,i)=>row(db.passed[i]?'✓':i+1,l.title,db.passed[i]?'Đã qua':db.sessions[i]?'Đang học':l.items.length+' thẻ',()=>lesson(i))).join(''))
 }
 function lesson(n){
  const l=L.plan[n]
  page('Bài '+(n+1)+' · '+l.title,route,()=>{
   const start=()=>drill(l.items.map((id,i)=>({id,skill:i%2&&soundEnabled?'listen':'read'})),()=>lesson(n),n)
   const theory=[1,2,2,2,2,2,2,2,2,2,4,4,5,5,5,6,7,10,10,11][n]??9
   return `<p>${l.tip}</p><div class="hub-buttons">${btn('Xem lý thuyết',()=>{openTheory();showChapter(theory)})}${btn('Nghe & nhắc lại',()=>speak(l.items,0,()=>lesson(n)))}</div>
   <small class="hub-status" role="status"></small>
   ${l.items.map(id=>{const c=get(id);return row(jp(c.face),c.answer,c.detail||'Chạm để nghe',()=>play(id))}).join('')}
   ${mainBtn(db.sessions[n]?'Tiếp tục luyện':'Kiểm tra bài này',start)}
   ${n<17?btn('Viết từng chữ',()=>drill(l.items.map(id=>({id,skill:'write'})),()=>lesson(n)),'hub-wide'):''}
   ${n>=17&&n<=19?btn('Mở Số & tuổi',openNumbers,'hub-wide'):''}
   ${n>=20&&n<28?btn('Hội thoại · '+conversations[n-20][0],()=>conversation(n-20,0),'hub-wide'):''}
   ${n>=28?btn(n===28?'Làm quen Katakana':'Làm quen Kanji',()=>library(n===28?'kata':'kanji'),'hub-wide'):''}`
  })
 }
 function stats(){
  page('Tiến bộ của bạn',home,()=>`<p>Tỉ lệ đúng theo lượt trả lời. Thẻ tự đánh giá và phát âm dựa trên lựa chọn của bạn.</p>`+
   Object.entries(skillNames).map(([name,title])=>{
    const {hits=0,tries=0}=db.skills[name]||{}
    return `<div class="hub-panel"><div class="hub-summary"><b>${title}</b><span>${tries?Math.round(100*hits/tries)+'%':'Chưa luyện'}</span></div>
    <progress max="${tries||1}" value="${hits}"></progress><small>${hits} / ${tries} lượt đúng · ${L.errors().filter(e=>e.open&&e.skill===name).length} lỗi cần ôn</small></div>`
   }).join('')+`<h3>7 ngày gần đây</h3>`+
   Array.from({length:7},(_,i)=>{
    const log=db.days[L.day()-i]||{}
    const d=new Date((L.day()-i)*86400000)
    return `<div class="hub-summary"><b>${i?d.getUTCDate()+'/'+(d.getUTCMonth()+1):'Hôm nay'}</b><span>${log.total||0} lượt · ${Math.floor((log.seconds||0)/60)} phút</span></div>`
   }).join('')+mainBtn('Xem sổ lỗi sai',()=>notebook()))
 }
 function notebook(filter='all',history=false){
  const errors=L.errors().filter(e=>(history||e.open)&&(filter==='all'||e.skill===filter))
  page('Sổ lỗi sai',home,()=>`<div class="hub-buttons">${btn(history?'Chỉ lỗi chưa sửa':'Cả lịch sử',()=>notebook(filter,!history))}
  <select aria-label="Lọc kỹ năng"><option value="all">Mọi kỹ năng</option>${Object.entries(skillNames).map(([k,v])=>`<option value="${k}" ${filter===k?'selected':''}>${v}</option>`).join('')}</select></div>
  ${errors.length?mainBtn('Luyện lại · '+errors.length+' mục',()=>drill(errors,()=>notebook(filter,history))):'<p>Chưa có lỗi ở mục này. Các câu sai sẽ tự xuất hiện ở đây.</p>'}
  ${errors.map(e=>{
   const c=get(e.id)
   return row(e.open?'!':'✓',jp(c.face)+' · '+esc(c.answer),skillNames[e.skill]+' · '+e.count+' lần sai'+(e.wrong?' · '+esc(e.wrong):''),()=>drill([e],()=>notebook(filter,history)))
  }).join('')}`)
  area.querySelector('select').onchange=e=>notebook(e.target.value,history)
 }
 function review(ids){
  const list=[...ids]
  function show(){
   if(!list.length){
    page('Ôn tập',home,()=>'<p>Không còn thẻ đến hạn trong lượt này. Bạn vẫn có thể ôn tự do mà không cần đặt lại tiến độ.</p>'+mainBtn('Ôn 10 thẻ bất kỳ',()=>review(shuffle(groups.hiragana).slice(0,10)))+btn('Về Hôm nay',home,'hub-wide'))
    return
   }
   const id=list[0],c=get(id)
   page('Ôn tập · '+list.length+' thẻ',home,()=>`<p>Tự đọc hoặc đoán nghĩa trước khi xem đáp án.</p>
    <div class="hub-panel hub-face">${jp(c.face)}</div>${audio(id)}
    ${mainBtn('Xem đáp án',b=>{
     b.outerHTML=`<div class="hub-panel"><b>${c.answer}</b> · ${c.detail}</div><div class="hub-tiles">${['Quên · ôn lại','Khó · 1 ngày','Nhớ · 3 ngày','Tốt · 7 ngày','Vững · 14 ngày','Rất vững · 30 ngày'].map((label,i)=>btn(label,()=>{
      L.record(id,'self',i>0,'Tự đánh giá',i)
      list.shift()
      if(!i)list.splice(2,0,id)
      show()
     },i===0?'rose':'mint')).join('')}</div>`
    })}`)
  }
  show()
 }
 function library(group){
  const kata=group==='kata',pool=groups[group]
  const chunks=kata?[[0,46,'Cơ bản'],[46,71,'Âm có dấu'],[71,104,'Âm ghép']]:[[0,8,'Cơ thể và tự nhiên'],[8,17,'Thiên nhiên'],[17,24,'Đời sống'],[24,30,'Vị trí và kích thước'],[30,40,'Số đếm']]
  function section(start,end,name){
   const ids=pool.slice(start,end)
   page(name,()=>library(group),()=>`<div class="hub-buttons">${btn('Học thẻ',()=>review(ids))}${btn('Kiểm tra',()=>drill(shuffle(ids).slice(0,10).map(id=>({id,skill:'read'})),()=>section(start,end,name)))}</div>
    <p>Chạm từng ô để nghe mẫu.</p><small class="hub-status" role="status"></small>
    <div class="hub-grid">${ids.map(id=>{
     const c=get(id)
     return btn(`${jp(c.face)}<b>${c.answer}</b><small>${c.detail}</small>`,()=>play(id))
    }).join('')}</div>`)
  }
  page(kata?'Katakana':'Kanji đầu tiên',home,()=>`<p>${kata?'Katakana thường dùng để ghi từ mượn. ア có cùng âm a với あ. Ví dụ カメラ (kamera) là máy ảnh. Dấu ー kéo dài âm trước nó, như コーヒー (cà phê).':'Kanji gợi nghĩa và có thể có nhiều cách đọc. Mỗi ô giới thiệu một cách dùng. Ví dụ 山 đọc là やま khi đứng riêng, nghĩa là núi.'}</p>`+
  chunks.map(([a,b,name])=>row(pool[a]?jp(get(pool[a]).face):'',name,(b-a)+' thẻ · '+pool.slice(a,b).filter(id=>db.cards[id]?.level).length+' đã nhớ',()=>section(a,b,name))).join(''))
 }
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
 const letterId=k=>L.key(alphabet.find(a=>a[0]===k))
 function pairs(){
  page('Chữ dễ nhầm',home,()=>contrasts.map(([letters,hint],i)=>row(i+1,jp([...letters].join('   ')),hint,()=>compare(i))).join(''))
 }
 function compare(i){
  const [letters,hint,accent]=contrasts[i],ids=[...letters].map(letterId)
  page('Nhìn và phân biệt',pairs,()=>`<p>${hint}</p><div class="hub-buttons compare">${ids.map((id,j)=>{
   const c=get(id)
   const paths=handwriting.paths(c.face)
   return btn(`<svg viewBox="0 0 109 109" aria-label="${c.face}">${paths.map((d,k)=>`<path stroke="${k===accent[j]?'#c53551':'#354477'}" d="${d}"/>`).join('')}</svg><b>${c.answer}</b>${icon('speaker')}`,()=>play(id))
  }).join('')}</div><small class="hub-status" role="status"></small>
  <p>Chạm chữ để nghe. Nét đỏ giúp bạn đối chiếu hai hình.</p>
  ${mainBtn('Thử nhận diện',()=>drill(shuffle([...ids,...ids]).map(id=>({id,skill:'pair',pool:ids})),()=>compare(i)))}
  ${btn('Tập viết từng chữ',()=>drill(ids.map(id=>({id,skill:'write'})),()=>compare(i)),'hub-wide')}`)
 }
 function talks(){
  page('Hội thoại & phát âm',home,()=>`<p>Chọn một chủ đề. Nghe câu mẫu, chạm vào từng từ rồi thu giọng của bạn để so sánh.</p>`+conversations.map(([name,...lines],i)=>row(i+1,name,lines.length+' câu · '+lines[0][0],()=>conversation(i,0))).join(''))
 }
 function conversation(i,j){
  const [name,...lines]=conversations[i],line=lines[j],id='c'+i+'-'+j
  page(name,talks,()=>`<div class="hub-buttons">${lines.map((l,k)=>btn(String(k+1),()=>conversation(i,k),k===j?'picked':'')).join('')}</div>
  <div class="hub-panel"><div class="sentence">${line.slice(5).map(piece=>{
   const [w,meaning]=piece.split('|')
   return btn(jp(w),b=>{
    for(const el of b.parentElement.children)el.classList.toggle('picked',el===b)
    area.querySelector('.gloss').textContent=w+' · '+meaning
   })
  }).join('')}</div><p class="gloss" role="status">Chạm một từ để xem nghĩa</p><strong>${line[2]}</strong><p>${line[3]}</p></div>
  ${audio(id)}<p class="hub-note">${line[4]}</p>
  ${voice.markup()}
  ${mainBtn(j+1<lines.length?'Câu tiếp theo':'Kiểm tra chủ đề',()=>j+1<lines.length?conversation(i,j+1):drill(lines.map((_,k)=>({id:'c'+i+'-'+k,skill:'talk'})),()=>conversation(i,0)))}
  ${btn('Luyện nói từng câu',()=>speak(lines.map((_,k)=>'c'+i+'-'+k),0,talks),'hub-wide')}`)
  voice.bind(area)
 }
 function speak(ids,i,up){
  const id=ids[i],c=get(id)
  page('Luyện phát âm',up,()=>`<div class="hub-panel hub-face">${jp(c.face)}<small>${c.answer}</small></div>${audio(id)}${voice.markup()}
   <p>Tự so sánh cách đọc, độ dài và nhịp với mẫu. Chọn kết quả sau khi đọc to.</p>
   <div class="hub-buttons">${['Cần luyện thêm','Đã đọc được'].map((label,k)=>btn(label,()=>{
    L.record(id,'speak',!!k,'Tự đánh giá')
    if(!k)speak(ids,i,up)
    else if(i+1===ids.length)up()
    else speak(ids,i+1,up)
   },k?'mint':'rose')).join('')}</div>`)
  voice.bind(area)
 }
 function drill(tasks,up,n=null){
  const routeMode=n!==null
  const old=routeMode&&db.sessions[n]
  const validTask=t=>get(t?.id)&&['read','listen'].includes(t.skill)
  const state=old&&Array.isArray(old.items)&&old.items.length&&old.items.every(validTask)&&
   Number.isInteger(old.at)&&old.at>=0&&old.at<=old.items.length&&Array.isArray(old.wrong)&&old.wrong.every(validTask)?old:{items:tasks.map(({id,skill,pool})=>({id,skill,pool})),at:0,wrong:[],retest:false}
  const persist=()=>{if(routeMode){db.sessions[n]=state;L.save()}}
  function commitResult(){
   const missed=state.wrong,passed=routeMode&&(state.retest?!missed.length:missed.length<=state.items.length*.2)
   if(routeMode){
    if(passed){db.passed[n]=true;delete db.sessions[n]}
    else db.sessions[n]={items:missed,at:0,wrong:[],retest:true}
    L.save()
   }
   return passed
  }
  function finish(){
   const missed=state.wrong,passed=commitResult()
   page('Kết quả',up,()=>`<div class="hub-panel hub-face">${state.items.length-missed.length} / ${state.items.length}<small>${routeMode?passed?'Đã qua bài '+(n+1):'Luyện lại các mục sai để qua bài':'Câu đúng'}</small></div>
    ${missed.length?mainBtn('Luyện lại '+missed.length+' mục sai',()=>drill(missed,up,passed?null:n)):''}
    ${passed&&n+1<L.plan.length?mainBtn('Bài tiếp theo',()=>lesson(n+1)):''}
    ${btn('Về Hôm nay',home,'hub-wide')}
    ${missed.map(t=>row('!',jp(get(t.id).face),get(t.id).answer,()=>drill([t],up))).join('')}`)
  }
  function run(){
   if(state.at>=state.items.length){finish();return}
   persist()
   const task=state.items[state.at],{id,skill}=task,c=get(id)
   if(skill==='listen'&&!soundEnabled){
    page('Luyện nghe',up,()=>'<p>Hãy bật âm thanh để tiếp tục luyện nghe.</p>'+mainBtn('Bật âm thanh',()=>{toggleSound();run()}))
    return
   }
   const title=skillNames[skill]+' · '+(state.at+1)+' / '+state.items.length
   let locked=false
   function mark(ok,wrong=''){
    if(locked)return
    locked=true
    if(!ok)state.wrong.push(task)
    L.record(id,skill,ok,wrong)
    state.at++
    if(state.at===state.items.length)commitResult();else persist()
    stopSound()
    cue(ok?'correct':'wrong')
    const feedback=area.querySelector('.hub-feedback')
    feedback.innerHTML=`<p class="${ok?'hub-good':'hub-bad'}">${ok?'Đúng rồi!':'Ôn lại'} · ${jp(c.face)} — ${esc(c.answer)}</p>${mainBtn(state.at===state.items.length?'Xem kết quả':'Tiếp theo',run)}`
    area.scrollTop=area.scrollHeight
   }
   if(skill==='self'){
    page('Tự ôn · '+(state.at+1)+' / '+state.items.length,up,()=>`<div class="hub-panel hub-face">${jp(c.face)}</div>${audio(id)}
     ${mainBtn('Xem đáp án',b=>{
      b.outerHTML=`<div class="hub-panel"><b>${c.answer}</b> · ${c.detail}</div><div class="hub-buttons">${btn('Còn quên',()=>mark(false,'Tự đánh giá'),'rose')}${btn('Đã nhớ',()=>mark(true),'mint')}</div>`
     })}<div class="hub-feedback"></div>`)
    return
   }
   if(skill==='speak'){
    page(title,up,()=>`<div class="hub-panel">${jp(c.face)} · ${c.answer}</div>${audio(id)}${voice.markup()}<p>Tự đánh giá sau khi đọc to.</p><div class="hub-buttons">${btn('Chưa đạt',()=>mark(false),'rose')}${btn('Đã đọc được',()=>mark(true),'mint')}</div><div class="hub-feedback"></div>`)
    voice.bind(area);return
   }
   if(skill==='write'){
    page(title,up,()=>'<div class="trainer"></div><div class="hub-feedback"></div>')
    dispose=mountTrainer(area.querySelector('.trainer'),c.face,mark)
    return
   }
   const pair=skill==='pair',listen=skill==='listen'&&soundEnabled
   const reverse=listen||pair
   const label=x=>reverse?x.face:x.answer
   const sameSound=x=>romanize(x.audio).replace(/wo/g,'o').replace(/ou/g,'oo').replace(/ei/g,'ee')
   const pairList=pair?task.pool||[...contrasts.find(a=>a[0].includes(c.face))[0]].map(letterId):null
   const candidates=pairList||(routeMode&&L.plan[n].items.length>=4?L.plan[n].items:groups[c.group])
   const pool=shuffle(candidates)
   const choices=[id],seen=new Set([label(c)])
   for(const candidate of pool){
    const other=get(candidate)
    if(seen.has(label(other))||other.face===c.face||listen&&sameSound(c)===sameSound(other))continue
    choices.push(candidate);seen.add(label(other))
    if(choices.length>=4)break
   }
   page(title,up,()=>`<div class="hub-panel hub-face">${listen?'♪':pair?c.answer:jp(c.face)}<small>${listen?'Chọn nội dung vừa nghe':pair?'Chọn chữ tương ứng':skill==='listen'?'Âm thanh tắt · Bật để luyện nghe':'Chọn đáp án đúng'}</small></div>
    ${listen?audio(id,'Nghe lại'):''}
    <div class="hub-choices">${shuffle(choices).map(x=>btn(esc(label(get(x))),b=>{
     if(locked)return
     for(const el of b.parentElement.children){
      el.disabled=true
      if(el.dataset.key===id)el.classList.add('mint')
      else if(el===b)el.classList.add('rose')
     }
     mark(id===x,'Đã chọn '+label(get(x)))
    },'',`data-key="${x}"`)).join('')}</div>
    <div class="hub-feedback" role="status"></div>`)
   if(listen)play(id)
  }
  run()
 }
 return {home,back:backHub,box,notebook,drill,lesson,review,stats,pairs,talks,library}
})()

if(!mode&&records.get('openToday')!=='off')campus.home()
