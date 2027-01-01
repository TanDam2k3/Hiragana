const campus=(()=>{
 const box=document.getElementById('campus'),area=box.querySelector('.campus-body')
 const L=learning,{get,groups,db,skillNames}=L
 let actions=[],parent=null,dispose=null
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const btn=(label,fn,cls='',extra='')=>`<button class="${cls}" data-act="${actions.push(fn)-1}" ${extra}>${label}</button>`
 // Menu destinations use their own defaults. Only direct button handlers need the pressed element.
 const row=(symbol,title,hint,fn)=>btn(`<i>${symbol}</i><span><b>${title}</b>${hint?`<small>${hint}</small>`:''}</span>${icon('right')}`,()=>fn(),'hub-row')
 const mainBtn=(text,fn)=>btn(text,fn,'hub-action')
 const scroll7=new Map(),menuStates=new Map()
 const jp=s=>`<span lang="ja">${esc(s)}</span>`
 function clean(){
  dispose?.();dispose=null
  academy.coach.seven.stop()
  stopSound();voice.reset()
  actions=[]
 }
 function page(title,up,content){
  const heading=box.querySelector('h2').textContent

  const menus=[...L.essential.map(p=>'Trang '+p.number),'Giáo trình cá nhân','100 tình huống','Góc học của tôi','Sống ở Nhật','Viết từ trí nhớ','Nghe từng câu','Hành trình 90 ngày','Giáo trình','Tủ sách','Hội thoại dài','Trạm thực hành','500 Kanji','Nhóm từ','Từ và Kanji','80 mẫu ngữ pháp','50 tình huống','Phòng nghe và gõ','Mục tiêu và giao diện','Cách hiển thị','Lộ trình '+L.plan.length+' bài','Phòng ghép câu','Xưởng luyện chữ','Vượt ải','Ngữ pháp N5','Hôm nay','Học tập','Thực hành','Kiểm tra','Cá nhân','12 chặng học','Thư viện đọc','Tình huống']
  if(menus.includes(heading)){
   scroll7.set(heading,area.scrollTop)
   menuStates.set(heading,{
    query:area.querySelector('.list-filter')?.value,
    shown:area.querySelectorAll(':scope > .hub-row:not([hidden])').length,
    open:[...area.querySelectorAll(':scope > details')].map(el=>el.open)
   })
  }
  clean();parent=up
  box.querySelector('h2').textContent=title
  area.dataset.view=title
  area.innerHTML=content()
  const rows=[...area.querySelectorAll(':scope > .hub-row')]
  if(rows.length>=15&&!['Thực hành','Học tập','Cá nhân'].includes(title)){
   const search=document.createElement('input')
   search.type='search';search.className='entry list-filter'
   search.placeholder='Tìm trong '+rows.length+' mục'
   search.setAttribute('aria-label',search.placeholder)
   const empty=document.createElement('p')
   empty.textContent='Không có kết quả. Thử từ khóa khác.'
   empty.hidden=true
   const more=document.createElement('button')
   more.className='hub-wide';more.type='button';more.hidden=true
   area.prepend(search,empty);area.append(more)
   const norm=s=>s.toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
   search.oninput=()=>{
    const q=norm(search.value.trim())
    const found=rows.filter(r=>norm(r.textContent).includes(q))
    empty.hidden=found.length>0
    for(const r of rows)r.hidden=true
    let shown=0
    function reveal(){
     const end=Math.min(shown+20,found.length)
     for(;shown<end;shown++)found[shown].hidden=false
     more.hidden=shown===found.length
     more.textContent='Xem thêm · '+shown+' / '+found.length
    }
    more.onclick=reveal
    reveal()
   }
   search.oninput()
  }
  const saved=menuStates.get(title)
  if(saved){
   const filter=area.querySelector('.list-filter')
   if(filter&&saved.query){filter.value=saved.query;filter.oninput()}
   if(filter){const more=area.lastElementChild;for(let i=20;i<saved.shown&&!more.hidden;i+=20)more.click()}
   if(title!=='Thư viện đọc')area.querySelectorAll(':scope > details').forEach((el,i)=>{if(saved.open[i]!=null)el.open=saved.open[i]})
  }
  academy.syncTabs(title)
  // Keep system Back active. Focus mode hides the tab bar, so it still needs a way home.
  box.querySelector('.hub-back').hidden=!up||(area.classList.contains('tab-screen')&&!box.classList.contains('focus7'))
  academy.coach.nine.applyView(title)
  area.scrollTop=scroll7.get(title)||0
  if(!box.open){
   box.open=true;area.scrollTop=scroll7.get(title)||0
   box.querySelector('h2').focus({preventScroll:true})
  }
 }
 function backHub(){
  if(!parent)return false
  parent()
  return true
 }
 box.querySelector('.hub-back').onclick=backHub
 // The dashboard is the root screen. Escape must never expose the deck below it.
 box.oncancel=e=>{e.preventDefault();backHub()}
 box.onclose=()=>{if(!box.open)clean()}
 area.onclick=e=>{
  const pressed=e.target.closest('[data-act]')
  if(pressed&&!pressed.disabled)actions[+pressed.dataset.act]?.(pressed)
 }
 function play(id,slow=false,done){
  const c=get(id)
  if(!soundEnabled){area.querySelector('.hub-status').textContent='Âm thanh đang tắt. Bật trong Cài đặt để nghe.';return}
  voice.stop()
  stopSound()
  if(c.group==='extended'||c.group==='essential')return academy.coach.seven.say(c,slow?.7:1,ok=>done?.(!ok))
  const k=c.audio
  const clip=L.recording(c)||courseSounds[k]||syllableAudio[k]||numberSounds[k]||pronunciations[k]||academySounds[k]
  const a=new Audio('data:audio/mpeg;base64,'+clip)
  activeSound=a
  a.playbackRate=slow ? .7 : 1
  const finish=failed=>{
   if(activeSound!==a)return
   stopSound()
   const status=area.querySelector('.hub-status')
   if(status)status.textContent=failed?'Không phát được âm thanh. Thử lại.':''
   done?.(failed)
  }
  a.onended=()=>finish(false)
  a.onerror=()=>finish(true)
  a.play().catch(()=>finish(true))
 }
 const audio=(id,label='Nghe mẫu')=>`<div class="hub-buttons">${btn(icon('speaker')+label,()=>play(id))}${btn(icon('slow')+'Chậm',()=>play(id,true))}</div><small class="hub-status" role="status"></small>`
 function home(){
  L.tick()
  page('Hôm nay',null,()=>{
   const n=L.pending(),done=n===L.plan.length,miss=L.errors().filter(e=>e.open)
   const log=L.today(),minutes=Math.floor(log.seconds/60)
   const weak=miss.slice().sort((a,b)=>b.count-a.count)[0]
   const preview=done?'Ôn tổng hợp':L.plan[n].title
   const chars=done?'おめでとう':L.plan[n].items.slice(0,5).map(id=>get(id).face).join('  ')
   const total=groups.hiragana.slice(0,46).filter(id=>db.cards[id]?.level>0).length
   return `<div class="hub-summary"><b>${L.streak()?'🔥 '+L.streak()+' ngày liên tiếp':'Mục tiêu học tập'}</b><span>${minutes>=academy.coach.minutes()?minutes+' phút · Đạt mục tiêu':minutes+' / '+academy.coach.minutes()+' phút'}</span></div>
   <progress max="${academy.coach.minutes()*60}" value="${Math.min(log.seconds,academy.coach.minutes()*60)}" aria-label="Thời gian học hôm nay"></progress>
   ${academy.coach.hero()}<details class="more-six fold"><summary>${icon('route')}Lộ trình và bài tự chọn</summary>${academy.coach.reportLink(home)}<div class="hub-hero"><div><small>${done?'Hoàn thành lộ trình':`BÀI ${n+1} / ${L.plan.length}`}</small><h3>${preview}</h3><div lang="ja">${chars}</div></div>
    ${btn(done?'Ôn lại':db.sessions[n]?'Tiếp tục bài':'Vào học ngay',()=>done?review(groups.hiragana):lesson(n),'hero-start')}
    ${btn('Lộ trình',()=>route(),'hero-route')}</div>

   <div class="hub-summary"><b>Hiragana cơ bản</b><span>${total} / 46 chữ nhớ được</span></div>
   <progress max="46" value="${total}"></progress>
   <div class="hub-tiles">
    ${btn(icon('speaker')+'Luyện nghe',()=>drill(todaySet().map(id=>({id,skill:'listen'})),home),'blue')}
    ${btn('<b>あ</b>Luyện viết',()=>drill(writingSet().map(id=>({id,skill:'write'})),home), 'gold')}
   </div>
   ${weak?row('!', 'Ôn ngay · '+jp(get(weak.id).face),skillNames[weak.skill]+' · Đã sai '+weak.count+' lần',()=>drill([weak],home)):''}
   ${row('★','Đã lưu','Mở lại các mục đã đánh dấu',()=>academy.coach.seven.search(true))}
   ${row('あ','Học thẻ tự do','Thẻ chữ, thẻ từ và bảng chữ',academy.learn)}
   <details class="fold"><summary>5 hoạt động tự chọn</summary>${academy.today()}</details>
   <label class="hub-pref"><input type="checkbox" ${records.get('openToday')!=='off'?'checked':''}>Mở Hôm nay khi vào app</label></details>`
  })
  area.querySelector('.hub-pref input').onchange=e=>records.put('openToday',e.target.checked?'on':'off')
 }
 const todaySet=()=>[...new Set([...L.errors().filter(e=>e.open&&e.skill==='listen').map(e=>e.id),...L.plan[Math.min(L.plan.length-1,L.pending())].items])].slice(0,5)
 const writingSet=()=>[...new Set([...L.errors().filter(e=>e.open&&e.skill==='write').map(e=>e.id),...todaySet().filter(id=>['hiragana','words'].includes(get(id).group)),...groups.hiragana.slice(0,5)])].slice(0,5)
 let routeParent=home
 function route(up=home){
  routeParent=typeof up==='function'?up:home
  page('Lộ trình '+L.plan.length+' bài',routeParent,()=>`<p>Đúng 80% để qua bài. Bạn có thể luyện lại các câu sai.</p>`+
   (L.pending()<L.plan.length?mainBtn('Tiếp tục · Bài '+(L.pending()+1),()=>lesson(L.pending())):'')+
   academy.chapters())
 }
 function lesson(n,from){
  const l=L.plan[n]
  const backTo=box.querySelector('h2').textContent==='Lộ trình '+L.plan.length+' bài'?routeParent:home
  page('Bài '+(n+1)+' · '+l.title,typeof from==='function'?from:()=>route(backTo),()=>{
   const start=()=>drill(l.items.map((id,i)=>({id,skill:i%2&&soundEnabled?'listen':'read'})),()=>lesson(n),n)
   const theory=[1,2,2,2,2,2,2,2,2,2,4,4,5,5,5,6,7,10,10,11][n]??9
   return `<p>${l.tip}</p><div class="hub-buttons">${n>=130?btn('Mở bảng chữ',()=>library(n<141?'kata':'kanji')):btn('Xem lý thuyết',()=>{openTheory();showChapter(theory)})}${btn('Nghe & nhắc lại',()=>speak(l.items,0,()=>lesson(n)))}</div>
   <small class="hub-status" role="status"></small>
   ${l.items.map(id=>{const c=get(id);return row(jp(c.face),c.answer,academy.detail(id)||'Chạm để nghe',()=>play(id))}).join('')}
   ${mainBtn(db.sessions[n]?'Tiếp tục luyện':'Kiểm tra bài này',start)}
   ${(n<17||n>=20&&n<130)?btn('Viết từng chữ',()=>drill(l.items.map(id=>({id,skill:'write'})),()=>lesson(n)),'hub-wide'):''}
   ${n>=17&&n<=19?btn('Mở Số & tuổi',openNumbers,'hub-wide'):''}
   ${n>=20&&n<28?btn('Hội thoại · '+conversations[n-20][0],()=>conversation(n-20,0),'hub-wide'):''}
   ${n>=28&&n<30?btn(n===28?'Làm quen Katakana':'Làm quen Kanji',()=>library(n===28?'kata':'kanji'),'hub-wide'):''}`
  })
 }
 function stats(){
  page('Tiến bộ của bạn',academy.personal,()=>`<p>Tỉ lệ đúng theo lượt trả lời. Thẻ tự đánh giá và phát âm dựa trên lựa chọn của bạn.</p>`+
   Object.entries(skillNames).map(([name,title])=>{
    const {hits=0,tries=0}=db.skills[name]||{}
    return `<div class="hub-panel"><div class="hub-summary"><b>${title}</b><span>${tries?Math.round(100*hits/tries)+'%':'Chưa luyện'}</span></div>
    <progress max="${tries||1}" value="${hits}"></progress><small>${hits} / ${tries} lượt đúng · ${L.errors().filter(e=>e.open&&e.skill===name).length} lỗi cần ôn</small></div>`
   }).join('')+`<h3>7 ngày gần đây</h3>`+
   Array.from({length:7},(_,i)=>{
    const log=db.days[L.day()-i]||{}
    const d=new Date((L.day()-i)*86400000)
    return `<div class="hub-summary"><b>${i?d.getUTCDate()+'/'+(d.getUTCMonth()+1):'Hôm nay'}</b><span>${log.total||0} lượt · ${Math.floor((log.seconds||0)/60)} phút</span></div>`
   }).join('')+mainBtn('Xem sổ lỗi sai',()=>notebook('all',false,stats)))
 }
 function notebook(filter='all',history=false,up=home){
  const errors=L.errors().filter(e=>(history||e.open)&&(filter==='all'||e.skill===filter))
  page('Sổ lỗi sai',up,()=>`<div class="hub-buttons">${btn(history?'Chỉ lỗi chưa sửa':'Cả lịch sử',()=>notebook(filter,!history,up))}
  <select aria-label="Lọc kỹ năng"><option value="all">Mọi kỹ năng</option>${Object.entries(skillNames).map(([k,v])=>`<option value="${k}" ${filter===k?'selected':''}>${v}</option>`).join('')}</select></div>
  ${errors.length?mainBtn('Luyện lại · '+errors.length+' mục',()=>drill(errors,()=>notebook(filter,history,up))):'<p>Chưa có lỗi ở mục này. Các câu sai sẽ tự xuất hiện ở đây.</p>'}
  ${errors.map(e=>{
   const c=get(e.id)
   return row(e.open?'!':'✓',jp(c.face)+' · '+esc(c.answer),skillNames[e.skill]+' · '+e.count+' lần sai'+(e.wrong?' · '+esc(e.wrong):''),()=>drill([e],()=>notebook(filter,history,up)))
  }).join('')}`)
  area.querySelector('select').onchange=e=>notebook(e.target.value,history,up)
 }
 // Daily lessons and independent reviews share one face and reveal interaction.
 function essentialFlash(c,ratings){
  const flip=b=>{
   const back=b.getAttribute('aria-pressed')!=='true'
   b.setAttribute('aria-pressed',back)
   b.querySelector('.flash-front').hidden=back
   b.querySelector('.flash-back').hidden=!back
   const controls=b.closest('.recall13').querySelector('.reveal-controls')
   if(!controls.children.length)controls.innerHTML=ratings()
   controls.hidden=!back
  }
  const front='<span class="flash-front"><small>TIẾNG NHẬT</small>'+essentialArt(c.face)+
   '<strong lang="ja">'+esc(c.face)+'</strong><span>'+icon('flip')+' Chạm để lật thẻ</span></span>'
  const back='<span class="flash-back" hidden><small>NGHĨA TIẾNG VIỆT</small>'+essentialArt(c.face)+
   '<b>'+esc(c.answer)+'</b>'+jp(c.face)+(c.detail?'<span>'+esc(c.detail)+'</span>':'')+
   '<span>'+icon('flip')+' Lật lại</span></span>'
  return '<div class="recall13 essential-flash">'+btn(front+back,flip,'recall-face','aria-pressed="false"')+
   audio(c.id)+'<div class="reveal-controls" hidden></div><div class="hub-feedback" role="status"></div></div>'
 }
 function recallFace(id,ratings){
  const c=get(id)
  if(c.group==='essential')return essentialFlash(c,ratings)
  const size=[...String(c.face)].length
  const text=esc(c.face)
  const hint=c.group==='hiragana'||c.group==='kata'?'Đọc chữ này':'Nhớ lại trước khi lật thẻ'
  return `<div class="recall13">
   <div class="recall-face"><span>${hint}</span>
    <strong lang="ja" class="${size<2?'single':size<=4?'short':'long'}">${text}</strong>
    <div class="recall-detail" aria-live="polite"></div>
   </div>
   ${audio(id)}
   <div class="reveal-controls">${mainBtn('Xem đáp án '+icon('flip'),b=>{
    const body=b.closest('.recall13')
    const extra=academy.detail(id)
    body.querySelector('.recall-detail').innerHTML='<b>'+esc(c.answer)+'</b>'+(extra&&extra!==c.answer?'<span>'+esc(extra)+'</span>':'')
    body.querySelector('.reveal-controls').innerHTML=ratings()
    body.querySelector('.reveal-controls button')?.focus({preventScroll:true})
   })}</div>
   <div class="hub-feedback" role="status"></div>
  </div>`
 }
 function review(ids){
  const list=[...ids]
  function show(){
   if(!list.length){
    page('Ôn tập',home,()=>'<p>Không còn thẻ đến hạn trong lượt này. Bạn vẫn có thể ôn tự do mà không cần đặt lại tiến độ.</p>'+mainBtn('Ôn 10 thẻ bất kỳ',()=>review(shuffle(groups.hiragana).slice(0,10)))+btn('Về Hôm nay',home,'hub-wide'))
    return
   }
   const id=list[0]
   page('Ôn tập · '+list.length+' thẻ',home,()=>recallFace(id,()=>`<div class="hub-tiles">${['Quên · ôn lại','Khó','Nhớ','Dễ'].map((label,i)=>btn(label,()=>{
      L.record(id,'self',i>0,'Tự đánh giá',i+1)
      list.shift()
      if(!i)list.splice(2,0,id)
      show()
     },i===0?'rose':'mint')).join('')}</div>`))
  }
  show()
 }
 function library(group){
  const kata=group==='kata',pool=groups[group]
  const chunks=kata?[[0,46,'Cơ bản'],[46,71,'Âm có dấu'],[71,104,'Âm ghép']]:[[0,8,'Cơ thể và tự nhiên'],[8,17,'Thiên nhiên'],[17,24,'Đời sống'],[24,30,'Vị trí và kích thước'],[30,40,'Số đếm'],...[ 'Gia đình','Trường học','Đi lại','Thời gian','Số và màu','Động từ'].map((v,i)=>[40+10*i,50+10*i,v])]
  function section(start,end,name){
   const ids=pool.slice(start,end)
   page(name,()=>library(group),()=>`<div class="hub-buttons">${btn('Học thẻ',()=>review(ids))}${btn('Kiểm tra',()=>drill(shuffle(ids).slice(0,10).map(id=>({id,skill:'read'})),()=>section(start,end,name)))}</div>
    <p>Chạm từng ô để nghe mẫu.</p><small class="hub-status" role="status"></small>
    <div class="hub-grid">${ids.map(id=>{
     const c=get(id)
     return btn(`${jp(c.face)}<b>${c.answer}</b><small>${academy.detail(id)}</small>`,()=>play(id))
    }).join('')}</div>`)
  }
  page(kata?'Katakana':'Kanji đầu tiên',academy.learn,()=>`<p>${kata?'Katakana thường dùng để ghi từ mượn. ア có cùng âm a với あ. Ví dụ カメラ (kamera) là máy ảnh. Dấu ー kéo dài âm trước nó, như コーヒー (cà phê).':'Kanji gợi nghĩa và có thể có nhiều cách đọc. Mỗi ô giới thiệu một cách dùng. Ví dụ 山 đọc là やま khi đứng riêng, nghĩa là núi.'}</p>`+
  chunks.map(([a,b,name])=>row(pool[a]?jp(get(pool[a]).face):'',name,(b-a)+' thẻ · '+pool.slice(a,b).filter(id=>db.cards[id]?.level).length+' đã nhớ',()=>section(a,b,name))).join(''))
 }
 const contrasts=L.contrasts
 const letterId=k=>L.key(alphabet.find(a=>a[0]===k))
 function pairs(){
  page('Chữ dễ nhầm',academy.practiceMenu,()=>contrasts.map(([letters,hint],i)=>row(i+1,jp([...letters].join('   ')),hint,()=>compare(i))).join(''))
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
  const groups=[['phrases','Câu giao tiếp cơ bản','話'],['intro','Tự giới thiệu','私'],['dialog','Hội thoại hai vai','会']]
  const section=([kind,title,symbol])=>'<h3>'+title+'</h3>'+[...speakingLessons].filter(([,m])=>m.kind===kind).map(([i,m])=>{
   const [name,...lines]=conversations[i]
   return row(symbol,name,lines.length+' câu · '+(m.roles.join(' và ')||lines[0][0]),()=>kind==='phrases'?conversation(i,0):scriptPage(i))
  }).join('')
  page('Hội thoại & phát âm',academy.practiceMenu,()=>groups.map(section).join('')+'<h3>Ôn theo chủ đề</h3>'+
   conversations.map(([name,...lines],i)=>speakingLessons.has(i)?'':row(i+1,name,lines.length+' câu · '+lines[0][0],()=>conversation(i,0))).join(''))
 }
 function scriptPage(i,role=-1){
  const [name,...lines]=conversations[i],{roles,tip}=speakingLessons.get(i)
  const intro=!roles.length
  const id=j=>'c'+i+'-'+j
  const up=()=>scriptPage(i,role)
  function sentence(text,rom){
   const split=text.replace(/^(はじめまして|ゆきです|いいですね|はい)(?=.)/,'$1。').replace(/^(すみません|せんせい|じゃあ)(?=.)/,'$1、')
   return jp(split+(rom.endsWith('?')?'？':'。'))
  }
  const passage=()=>'<details class="hub-panel intro-text"><summary>Đọc liền cả bài</summary><p>'+lines.map(([text,,rom])=>sentence(text,rom)).join(' ')+'</p><strong>'+lines.map(l=>esc(l[2])).join(' ')+'</strong><p>'+lines.map(l=>esc(l[3])).join(' ')+'</p></details>'
  let playing=false
  function stop(){
   playing=false
   stopSound()
   const control=area.querySelector('.play-script')
   if(control)control.textContent='Nghe cả bài'
   area.querySelector('.speaking-now')?.classList.remove('speaking-now')
  }
  function listen(j){
   if(j===lines.length||!soundEnabled||document.hidden||!box.open){
    stop()
    if(!soundEnabled)area.querySelector('.hub-status').textContent='Bật âm thanh trong Cài đặt để nghe.'
    return
   }
   playing=true
   area.querySelector('.play-script').textContent='Dừng nghe'
   area.querySelector('.speaking-now')?.classList.remove('speaking-now')
   const bubble=area.querySelectorAll('.talk-line')[j]
   bubble.classList.add('speaking-now')
   if(bubble.getBoundingClientRect().bottom>area.getBoundingClientRect().bottom||bubble.getBoundingClientRect().top<area.getBoundingClientRect().top+56)bubble.scrollIntoView({block:'center'})
   play(id(j),false,failed=>failed?stop():listen(j+1))
  }
  page(name,talks,()=>'<p>'+tip+'</p>'+
   '<div class="hub-buttons talk-control">'+(role<0?btn('Nghe cả bài',()=>playing?stop():listen(0),'play-script')+btn('Tập nói',()=>scriptPage(i,0),'picked'):
   btn('Xem mẫu',()=>scriptPage(i))+(intro?'':roles.map((r,k)=>btn(r,()=>scriptPage(i,k),role===k?'picked':'')).join('')))+'</div>'+
   '<small class="hub-status" role="status"></small>'+
   (intro&&role<0?passage():'')+
   (role<0?'':'<p class="hub-note">'+(intro?'Tự giới thiệu theo từng gợi ý bằng thông tin của bạn.':'Bạn đóng vai '+roles[role]+'. Nghe vai kia, tự đáp rồi mở câu mẫu.')+'</p>')+
   lines.map(([jpText,,rom,vi],j)=>{
    const hidden=role>=0&&(intro||j%2===role)
    return '<section class="talk-line '+(!intro&&j%2?'reply':'')+'"><small>'+(intro?'Câu '+(j+1):roles[j%2])+'</small>'+
     '<div '+(hidden?'hidden':'')+'>'+sentence(jpText,rom)+'<strong>'+esc(rom)+'</strong></div><p>'+esc(vi)+'</p>'+
     '<footer>'+btn(hidden?'Xem câu mẫu':'Nghe',b=>{
      stop()
      const block=b.closest('section').querySelector('div')
      if(block.hidden){block.hidden=false;b.textContent='Nghe'}
      play(id(j))
     },'blue')+btn('Học câu này',()=>conversation(i,j,up))+'</footer></section>'
   }).join('')+mainBtn('Luyện nói từng câu',()=>speak(lines.map((_,j)=>id(j)),0,up))+
   btn('Kiểm tra nghĩa',()=>drill(lines.map((_,j)=>({id:id(j),skill:'talk'})),up),'hub-wide'))
  const pause=()=>{if(document.hidden)stop()}
  document.addEventListener('visibilitychange',pause)
  dispose=()=>{document.removeEventListener('visibilitychange',pause);stop()}
 }
 function conversation(i,j,up=talks){
  const [name,...lines]=conversations[i],line=lines[j],id='c'+i+'-'+j
  const meta=speakingLessons.get(i)
  page(name,up,()=>`<div class="hub-buttons">${lines.map((l,k)=>btn(String(k+1),()=>conversation(i,k,up),k===j?'picked':'')).join('')}</div>
  <div class="hub-panel">${meta?.roles.length?'<b>'+meta.roles[j%2]+'</b>':''}<div class="sentence">${line.slice(5).map(piece=>{
   const [w,meaning]=piece.split('|')
   return btn(jp(w),b=>{
    for(const el of b.parentElement.children)el.classList.toggle('picked',el===b)
    area.querySelector('.gloss').textContent=w+' · '+meaning
   })
  }).join('')}</div><p class="gloss" role="status">Chạm một từ để xem nghĩa</p><strong>${line[2]}</strong><p>${line[3]}</p></div>
  ${audio(id)}<p class="hub-note">${line[4]}</p>${meta?.kind==='phrases'&&j===0?'<p>'+meta.tip+'</p>':''}
  ${voice.markup()}
  ${mainBtn(j+1<lines.length?'Câu tiếp theo':'Kiểm tra chủ đề',()=>j+1<lines.length?conversation(i,j+1,up):drill(lines.map((_,k)=>({id:'c'+i+'-'+k,skill:'talk'})),()=>conversation(i,0,up)))}
  ${btn('Luyện nói từng câu',()=>speak(lines.map((_,k)=>'c'+i+'-'+k),0,up),'hub-wide')}`)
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
 function drill(tasks,up,n=null,session=null){
  const routeMode=n!==null
  const old=routeMode&&db.sessions[n]
  const validTask=t=>get(t?.id)&&['read','listen'].includes(t.skill)
  const state=old&&Array.isArray(old.items)&&old.items.length&&old.items.every(validTask)&&
   Number.isInteger(old.at)&&old.at>=0&&old.at<=old.items.length&&Array.isArray(old.wrong)&&old.wrong.every(validTask)?old:{items:tasks.map(({id,skill,pool,mode})=>({id,skill,pool,mode})),at:0,wrong:[],retest:false}
  const persist=()=>{if(routeMode){L.refresh();db.sessions[n]=state;L.save()}}
  function commitResult(){
   const missed=state.wrong,passed=routeMode&&(state.retest?!missed.length:missed.length<=state.items.length*.2)
   if(routeMode){
    L.refresh()
    if(passed){db.passed[n]=true;delete db.sessions[n]}
    else db.sessions[n]={items:missed,at:0,wrong:[],retest:true}
    L.save()
   }
   return passed
  }
  function finish(){
   const missed=state.wrong,passed=commitResult()
   const special=get(state.items[0]?.id)?.group==='essential'
   const caption=special&&state.items[0].skill==='self'?'thẻ đã nhớ':routeMode?(passed?'Đã qua bài '+(n+1):'Ôn lại các mục sai để qua bài'):'câu đúng'
   const retry=()=>drill(missed,up,passed?null:n)
   page('Kết quả',up,()=>`<section class="result13">
    ${resultSummary(state.items.length-missed.length,state.items.length,caption)}
    ${missed.length?mainBtn('Luyện lại '+missed.length+' mục sai',retry):''}
    ${passed&&n+1<L.plan.length?btn('Bài tiếp theo',()=>lesson(n+1),missed.length?'hub-wide':'hub-action'):''}
    ${special?btn('Quay lại',up,'hub-wide'):btn('Về Hôm nay',home,'hub-wide')}
    </section>
    ${missed.length?'<h3 class="section13">Chọn từng mục để ôn</h3>':''}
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
   const position=session?.position??state.at+1,total=session?.total??state.items.length
   const title=session?.title??((c.group==='essential'&&skill==='self'?'Flashcard':task.mode==='reverse'?'Việt → Nhật':skill==='self'?'Tự ôn':skillNames[skill])+' · '+position+' / '+total)
   const meter=`<progress class="round-meter" aria-label="Tiến độ bài học" value="${position}" max="${total}"></progress>`
   let locked=false
   let began=performance.now(),paused=0,away=0,guessed=false
   const onVisibility=()=>{
    if(document.hidden)paused=performance.now()
    else if(paused){away+=performance.now()-paused;paused=0}
   }
   function mark(ok,wrong='',hint=false){
    if(locked)return
    locked=true
    if(!ok)state.wrong.push(task)
    hint=hint||guessed
    L.record(id,skill,ok,wrong,null,hint,Math.max(0,performance.now()-began-away))
    state.at++
    if(session)session.answer(ok,hint)
    if(state.at===state.items.length)commitResult();else persist()
    stopSound()
    cue(ok?'correct':'wrong')
    if(c.group==='essential'&&skill==='self'&&!session){
     run()
     return
    }
    const feedback=area.querySelector('.hub-feedback')
    // Old actions must not look actionable after an answer has been recorded.
    if(skill==='self')area.querySelector('.reveal-controls').hidden=true
    if(skill==='speak')feedback.previousElementSibling.hidden=true
    for(const el of area.querySelectorAll('.guess11,.guess11+.hub-wide'))el.hidden=true
    const illustration=c.group==='essential'&&!area.querySelector('.round-face .essential-art')?essentialArt(c.face):''
    feedback.innerHTML=illustration+`<p class="${ok?'hub-good':'hub-bad'}">${skill==='self'?(ok?'Đã nhớ thẻ này':'Sẽ ôn lại'):(ok?'Đúng rồi!':'Ôn lại')+' · '+jp(c.face)+' — '+esc(c.answer)+(c.reading?' · '+jp(c.reading):'')}</p>${ok?"":academy.coach.seven.explain(id,skill,wrong)}${mainBtn(state.at===state.items.length?(session?'Tiếp tục':'Xem kết quả'):'Tiếp theo',session?session.next:run)}`
    feedback.querySelector('.hub-action')?.focus({preventScroll:true})
    feedback.scrollIntoView({block:'nearest'})
   }
   if(skill==='self'){
    page(title,up,()=>meter+recallFace(id,()=>`<div class="hub-buttons">${btn('Còn quên',()=>mark(false,'Tự đánh giá'),'rose')}${btn('Đã nhớ',()=>mark(true),'mint')}</div>`))
    return
   }
   if(skill==='speak'){
    page(title,up,()=>meter+`<div class="hub-panel">${jp(c.face)} · ${c.answer}</div>${audio(id)}${voice.markup()}<p>Tự đánh giá sau khi đọc to.</p><div class="hub-buttons">${btn('Chưa đạt',()=>mark(false),'rose')}${btn('Đã đọc được',()=>mark(true),'mint')}</div><div class="hub-feedback"></div>`)
    voice.bind(area);return
   }
   if(skill==='write'){
    page(title,up,()=>meter+'<div class="trainer"></div><div class="hub-feedback"></div>')
    dispose=mountTrainer(area.querySelector('.trainer'),c.face,mark,db.cards[id]?.practice?.write?.tries?2:0,c.group==='kanji'?c.audio:undefined)
    return
   }
   const pair=skill==='pair',listen=skill==='listen'&&soundEnabled
   if(task.mode==='type'){
    page('Gõ cách đọc · '+position+' / '+total,up,()=>meter+
     '<div class="hub-panel hub-face round-face">'+essentialArt(c.face)+'<b>'+esc(c.answer)+'</b></div>'+
     '<input class="entry essential-input" maxlength="64" lang="ja" aria-label="Cách đọc" placeholder="Nhập Hiragana hoặc Katakana" autocomplete="off">'+
     mainBtn('Kiểm tra',()=>check(false))+btn('Xem đáp án',()=>check(true),'hub-wide')+
     '<div class="hub-feedback" role="status"></div>')
    const input=area.querySelector('.essential-input')
    const normalize=s=>hira8(s).replace(/[~〜～…。.\s]/g,'')
    function check(skip){
     if(locked)return
     const answer=normalize(input.value)
     if(!skip&&!answer){input.focus();return}
     const ok=!skip&&c.audio.split('、').some(s=>normalize(s)===answer)
     input.disabled=true
     for(const b of area.querySelectorAll('button'))b.hidden=true
     mark(ok,skip?'Cần xem đáp án':'Đã gõ '+input.value.slice(0,60),skip)
    }
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();check(false)}}
    return
   }
   const reverse=listen||pair||task.mode==='reverse'
   const label=x=>reverse?x.face:x.answer
   const sameSound=x=>latin8(x.audio).replace(/wo/g,'o').replace(/ou/g,'oo').replace(/ei/g,'ee')
   const pairList=pair?task.pool||[...contrasts.find(a=>a[0].includes(c.face))[0]].map(letterId):null
   const topicPool=skill==='talk'?groups.dialog.filter(key=>key.split('-')[0]===id.split('-')[0]):null
   const candidates=pairList||topicPool||(c.group==='essential'&&task.pool)||(routeMode&&L.plan[n].items.length>=4?L.plan[n].items:groups[c.group])
   const pool=shuffle(candidates)
   const choices=[id],seen=new Set([label(c)])
   for(const candidate of pool){
    const other=get(candidate)
    if(seen.has(label(other))||other.face===c.face||listen&&sameSound(c)===sameSound(other))continue
    choices.push(candidate);seen.add(label(other))
    if(choices.length>=4)break
   }
   page(title,up,()=>meter+`<div class="hub-panel hub-face round-face${!reverse&&[...String(c.face)].length===1?' single':''}">${listen?'♪':pair?c.answer:task.mode==='reverse'?essentialArt(c.face)+'<b>'+esc(c.answer)+'</b>':jp(c.face)}<small>${listen?'Chọn nội dung vừa nghe':pair?'Chọn chữ tương ứng':skill==='listen'?'Âm thanh tắt · Bật để luyện nghe':'Chọn đáp án đúng'}</small></div>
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
    <label class="guess11"><input type="checkbox"> Tôi đang đoán</label>
    ${btn('Chưa chắc · Xem đáp án',b=>{
     if(locked)return
     area.querySelectorAll('.hub-choices button').forEach(el=>el.disabled=true)
     b.disabled=true;mark(false,'Cần xem đáp án',true)
    },'hub-wide')}
    <div class="hub-feedback" role="status"></div>`)
   const guessedInput=area.querySelector('.guess11 input')
   if(guessedInput){
    guessedInput.onchange=()=>{guessed=guessedInput.checked}
    document.addEventListener('visibilitychange',onVisibility)
    dispose=()=>document.removeEventListener('visibilitychange',onVisibility)
   }
   if(listen)play(id)
  }
  run()
 }
 const academy=createAcademy({area,box,L,btn,row,mainBtn,jp,esc,page,home,lesson,route,library,drill,review,talks,stats,notebook,pairs,play,audio,cleanup:fn=>{dispose=fn}})
 return {academy,home,back:backHub,box,notebook,drill,lesson,review,stats,pairs,talks,library}
})()

render()
if(!mode&&records.get('openToday')!=='off')campus.home()
