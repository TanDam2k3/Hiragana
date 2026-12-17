const durations6=[3,5,10,15,20,30,60]
function validCoach(x){
 const n=v=>Number.isSafeInteger(v)&&v>=0
 const s=x.run6
 return (!('minutes6' in x)||durations6.includes(x.minutes6))&&
 (!('sets6' in x)||Array.isArray(x.sets6)&&x.sets6.length<=50&&x.sets6.every(a=>typeof a?.name==='string'&&a.name.trim()&&a.name.length<=40&&Array.isArray(a.ids)&&a.ids.length<=2000&&a.ids.every(k=>/^[wv]\d{1,3}$/.test(k)&&learning.get(k))))&&
 (!('run6' in x)||s===null||n(s?.day)&&n(s.at)&&n(s.hit)&&s.hit<=s.at&&Array.isArray(s.items)&&s.items.length>0&&s.items.length<=100&&s.at<=s.items.length&&s.items.every(t=>typeof t?.id==='string'&&learning.get(t.id)&&
 (['read','listen','speak','self'].includes(t.skill)||t.skill==='talk'&&learning.get(t.id).group==='dialog'||t.skill==='write'&&/^[hwkj]/.test(t.id)||t.skill==='pair'&&t.id.startsWith('h')&&learning.contrasts.some(([v])=>[...v].includes(learning.get(t.id).face))||t.skill==='grammar'&&n(t.i)&&course5.grammar[t.i]||t.skill==='scene'&&n(t.i)&&sixData.scenes[t.i])))
}
function makeCoach(ctx){
 const {area,L,btn,row,mainBtn,jp,esc,page,home,drill,state,save,saveDay,listen,buttons,note,wide,status,feedback,show,learn,practiceMenu,personal,preferencesPage,notebook}=ctx
 const {db,get,groups,skillNames,day}=L
 const minutes=()=>state().minutes6||15
 function dueTasks(){
  const now=day(),tasks=[]
  for(const id of L.due()){
   const card=db.cards[id]
   if(!card.practice)tasks.push({id,skill:'self',rank:0})
   else for(const [skill,p] of Object.entries(card.practice)){
    if(p.next<=now)tasks.push({id,skill,rank:Math.min(p.miss,5)*2+now-p.next+(p.memory?(100-schedule9.recall(p.memory,now))/10:0)})
   }
  }
  return tasks.sort((a,b)=>b.rank-a.rank)
 }
 function reviewDue(){
  L.refresh()
  if(!soundEnabled&&dueTasks().length&&dueTasks().every(t=>t.skill==='listen'))return page('Ôn nghe',home,()=>note('Các bài nghe vẫn được giữ đến khi bạn bật âm thanh.')+mainBtn('Bật âm thanh',()=>{toggleSound();reviewDue()}))
  const tasks=dueTasks().filter(t=>soundEnabled||t.skill!=='listen').slice(0,15)
  if(tasks.length)return drill(tasks,home)
  ctx.review(shuffle(groups.hiragana).slice(0,10))
 }
 const seven=ctx.seven=makeSeven(ctx)
 const eight=makeEight(ctx)
 const nine=ctx.nine=makeNine(ctx,eight)
 const ten=ctx.ten=makeTen(ctx,eight)
 const eleven=ctx.eleven=makeEleven(ctx,eight,ten)
 const studio=makeStudio(ctx),playroom=makePlayroom(ctx)
 function plan(){
  const goal=state().goal,scale=eight.pace(minutes()),items=[],now=day()
  const queue=dueTasks().filter(t=>soundEnabled||t.skill!=='listen'),errors=L.errors().filter(e=>e.open)
  const last=Math.max(0,...Object.keys(db.days).filter(k=>db.days[k].total&&+k<now).map(Number))
  const returning=last&&now-last>=7&&!db.days[now]?.total
  const hard=t=>{
   const p=db.cards[t.id]?.practice?.[t.skill]
   return t.rank+(db.errors[t.skill+':'+t.id]?.open?10:0)+Math.min(4,p?.hints||0)+(p?.ms>({write:25000,speak:18000}[t.skill]||7000)?2:0)
  }
  queue.sort((a,b)=>(returning?-1:1)*(hard(b)-hard(a)))
  for(const t of queue){
   if(!items.some(q=>q.id===t.id))items.push({skill:t.skill,id:t.id})
   if(items.length>=(returning?4:scale*3-1))break
  }
  const range=[[...nine.suggestions(),...seven.path(),...groups.extended],groups.kata,groups.dialog,groups.kanji,eleven.goal(4),eleven.goal(5),groups.extended.filter(id=>vocab8[+id.slice(1)][3]===4)][goal]
  const blocked=new Set([...errors,...queue].map(t=>t.id))
  const newIds=[...new Set([...range,...groups.words,...groups.extended])].filter(id=>!db.cards[id]&&!blocked.has(id))
  const fresh=newIds.slice(0,eleven.rest()||nine.rest()||queue.length>=scale*4?0:returning?1:errors.length>=4||queue.some(t=>hard(t)>5)?Math.min(2,scale):scale+1)
  // Revisit missing skills in the active chapter before expanding the pool.
  if(!returning&&goal===0&&queue.length<scale*3){
   for(const id of nine.suggestions()){
    if(!db.cards[id]||items.some(x=>x.id===id))continue
    const skill=['read','listen'].find(k=>!db.cards[id].practice?.[k]&&(k!=='listen'||soundEnabled))
    if(skill)items.push({id,skill})
    if(items.length>=scale)break
   }
  }
  if(!fresh.length&&!items.length)items.push({id:(eleven.rest()&&Object.keys(db.cards)[0])||range[0],skill:'read'})
  // Alternate new prompts with due reviews, leaving space before recall.
  for(const [i,id] of fresh.entries())items.splice(Math.min(1+i*2,items.length),0,{id,skill:'self'})
  for(const id of fresh)items.push({id,skill:'read'})
  const target=fresh.find(x=>/^[hkj]/.test(x))||groups.hiragana[now%46]
  if(!eleven.rest()&&queue.length<scale*4&&minutes()>3&&!returning&&!items.some(t=>t.skill==='write'||t.id===target&&db.cards[target]))items.push({id:target,skill:'write'})
  if(soundEnabled)for(const id of fresh.slice(0,scale))items.push({id,skill:'listen'})
  if(!returning&&fresh.length&&(goal>1||seven.current()>=7)){
  const g=course5.grammar.findIndex((_,i)=>!state().done['cg'+i]&&!state().done['g'+i])
  items.push({id:fresh[0],skill:'grammar',i:g<0?day()%36:g})
  if(scale>1)items.push({id:fresh[0],skill:'speak'})
  const order=goal===4?[9,8,11,10]:goal===5?[3,4,5,6,7]:sixData.scenes.map((_,i)=>i)
  items.push({id:fresh[0],skill:'scene',i:order.find(i=>!state().done['branch'+i])??order[day()%order.length]})
  }
  for(const id of shuffle(fresh).slice(0,Math.min(3,scale)))items.push({id,skill:'read'})
  if(soundEnabled&&!eleven.rest()&&!returning&&!queue.length&&items.length<2)items.push({id:groups.hiragana[now%46],skill:'listen'})

  return {day:day(),at:0,hit:0,items:items.slice(0,minutes()===3?5:100)}
 }
 function start(){
  const prev=state().run6
  if(!prev||prev.day!==day()||prev.at===prev.items.length){state().run6=plan();save()}
  run()
 }
 function run(){
  const s=state().run6
  if(!s||s.day!==day())return home()
  const t=s.items[s.at]
  if(!t)return page('Hoàn thành buổi học',home,()=>'<div class="hub-panel hub-face">'+s.hit+' / '+s.items.length+'<small>Mục hoàn thành không cần mẫu hoặc thử lại</small></div>'+note('Hãy quay lại vào ngày mai để thử nhớ lại. Các mục tô mẫu vẫn cần tự viết.')+nine.after()+eight.summary()+wide('Xem tiến bộ',()=>report())+wide('Về Hôm nay',home))
  const title=(s.at+1)+'/'+s.items.length+' · '+({scene:'Giao tiếp',grammar:'Ngữ pháp'}[t.skill]||skillNames[t.skill])
  let locked=false
  function answer(ok,hint=false){
   if(locked||state().run6!==s||s.items[s.at]!==t)return
   locked=true;s.at++;if(ok&&!hint)s.hit++;ten.advance();save()
  }
  if(t.skill==='scene')return studio.scene(t.i,0,[],ok=>{answer(ok);run()},home)
  if(t.skill==='grammar'){
   const g=course5.grammar[t.i]
   return page(title,home,()=>'<div class="hub-panel">'+jp(g.text)+'</div>'+listen(g.text)+shuffle([g,...shuffle(course5.grammar.filter(x=>x!==g)).slice(0,2)]).map(x=>wide(x.vi,b=>{
    if(locked)return
    answer(x===g);saveDay(x===g,'cg'+t.i,'grammar')
    b.classList.add(x===g?'mint':'rose')
    show(note(g.vi+' · '+g.rule)+mainBtn('Tiếp tục',run))
   })).join('')+feedback)
  }
  drill([t],home,null,{title,answer,next:run})
 }
 function hero(){
  ten.advance()
  const s=state().run6,active=s?.day===day(),busy=active&&s.at<s.items.length
  const due=dueTasks(),weak=L.errors().filter(e=>e.open),next=busy?s.items[s.at]:null
  const title=next?({scene:'Giao tiếp',grammar:'Ngữ pháp'}[next.skill]||skillNames[next.skill])+' · '+(s.at+1)+'/'+s.items.length:
   [seven.stageTitle(),'Katakana','Giao tiếp','Luyện N5','Đi làm','Du lịch','Luyện N4'][state().goal]
  return `<section class="coach-six">
   <svg class="fuji" viewBox="0 0 180 112" aria-hidden="true">
    <circle cx="121" cy="44" r="31" fill="#ffac8e"/>
    <path fill="#ffe2c7" d="M57 30h53q0-6-11-5-8-15-17-2-10-3-12 4H57zM137 52h43V40q-12-6-19 5-11-3-12 4h-12z"/>
    <path fill="#779adb" d="M0 108Q49 91 85 43h17q33 40 78 49v20H0z"/>
    <path fill="#f7faff" d="M57 74q15-13 28-31h17l26 27-24-12 8 14-19-18-12 17 4-12z"/>
    <path fill="#4869a1" d="M0 112q62-23 91-58l-5 31 14-21q12 18 80 32v16z"/>
    <path fill="#254776" d="M0 112q40-26 86-14t94-32v46z"/>
   </svg>
   <div><small>Buổi học · ${minutes()} phút</small><h3>${title}</h3></div>
   ${mainBtn(busy?'Tiếp tục buổi học':active?'Học thêm một buổi':'Bắt đầu học hôm nay',start)}</section>`+
   eleven.timerLabel()+
   '<div class="study-pair">'+
   btn('<b>'+ (due.length?due.length+' mục cần ôn':'Ôn 10 thẻ')+'</b><small>'+(due[0]?skillNames[due[0].skill]+' · '+jp(get(due[0].id).face):'Hiragana ngẫu nhiên')+'</small>',()=>reviewDue())+
   btn('<b>'+(weak.length?weak.length+' lỗi cần sửa':'Luyện viết')+'</b><small>'+(weak.length?'Xem theo kỹ năng':'Tập theo nét')+'</small>',weak.length?()=>notebook():()=>studio.letters('hiragana',home))+'</div>'+
   seven.homeLinks()+nine.today()+'<details class="fold"><summary>Buổi học gồm những gì?</summary>'+eight.nudge()+seven.preview()+wide('Ôn nhanh 3 phút',ten.quick)+wide('Đổi thời lượng',()=>preferencesPage(home))+'</details>'
 }
 const reportLink=(up=personal)=>row('↗','Bản đồ kiến thức','7 ngày qua và kế hoạch tuần tới',()=>report(up))
 function report(up=personal){
  const week=Object.entries(db.days).filter(([d])=>+d<=day()&&+d>day()-7)
  const sum=k=>week.reduce((a,[,v])=>a+(v[k]||0),0)
  const weak=L.errors().filter(e=>e.open).sort((a,b)=>b.count-a.count)
  const levels=(id,k)=>db.cards[id]?.practice?.[k]?.step||0
  const bar=(name,n,max)=>'<div class="hub-summary"><b>'+name+'</b><span>'+n+' / '+max+'</span></div><progress max="'+max+'" value="'+n+'"></progress>'
  const bands=[['hiragana','Hiragana'],['kata','Katakana'],['words','Từ vựng cơ bản'],['extended','Từ vựng mở rộng'],['kanji','Kanji'],['dialog','Hội thoại']]
  const entries=Object.entries(db.cards).filter(([,v])=>v.practice)
  const focus=weak[0]?.skill||['read','listen','write'].sort((a,b)=>(db.skills[a]?.hits||0)-(db.skills[b]?.hits||0))[0]
  const count=k=>entries.filter(([id])=>levels(id,k)>=3).length
  page('Bản đồ kiến thức',typeof up==='function'?up:personal,()=>'<div class="hub-panel"><b>7 ngày gần nhất</b><p>'+sum('total')+' lượt · '+Math.floor(sum('seconds')/60)+' phút · '+sum('missed')+' lần sai trên thẻ</p>'+sum('newSkills')+' cặp thẻ và kỹ năng mới</div>'+
   note('Tuần tới · Mỗi ngày '+minutes()+' phút. Ưu tiên '+skillNames[focus].toLowerCase()+(weak.length?' với '+weak.slice(0,3).map(x=>jp(get(x.id).face)).join(' · '):'. Thử thêm một bài mới.') )+
   mainBtn('Bắt đầu học',start)+'<h3>Đọc vững</h3>'+bands.map(([k,name])=>bar(name,groups[k].filter(id=>levels(id,'read')>=3).length,groups[k].length)).join('')+
   bar('Ngữ pháp đã luyện',course5.grammar.filter((_,i)=>state().done['g'+i]||state().done['cg'+i]).length,36)+
   bar('Tình huống đã hoàn thành',sixData.scenes.filter((_,i)=>state().done['branch'+i]).length,12)+
   note('Vững khi tự nhớ đúng qua ít nhất 3 buổi cách nhau theo lịch. Dữ liệu từng kỹ năng tính từ bản 6.0.')+
   '<h3>Nghe vững · '+count('listen')+'　Viết vững · '+count('write')+'</h3>'+
   weak.slice(0,5).map(e=>row('!',jp(get(e.id).face),skillNames[e.skill]+' · '+e.count+' lần sai',()=>drill([e],report))).join('')+
   '<div id="skill-table"></div>')
  function render(i){
   area.querySelector('#skill-table').innerHTML=entries.slice(i,i+20).map(([id,c])=>'<div class="hub-panel">'+jp(get(id).face)+' · '+esc(get(id).answer)+'<br>'+Object.entries(c.practice).map(([k,p])=>'<small>'+skillNames[k]+' · '+p.hits+'/'+p.tries+' đúng · '+p.hints+' có mẫu · '+eight.retention(p)+' · '+(p.next<=day()?'Ôn ngay':'Ôn sau '+(p.next-day())+' ngày')+'</small>').join('<br>')+'</div>').join('')+buttons(i?btn('Trước',()=>render(i-20)):'',i+20<entries.length?btn('Sau',()=>render(i+20)):'')
  }
  render(0)
 }
 return {eleven,ten,nine,eight,seven,minutes,hero,reviewDue,plan,start,run,report,reportLink,...studio,playroom}
}
