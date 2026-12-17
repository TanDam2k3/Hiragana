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
 const duration=up=>'<h3>Thời gian mỗi ngày · phút</h3>'+buttons(...durations6.map(t=>btn(t,()=>{state().minutes6=t;save();preferencesPage(up)},minutes()===t?'picked':'')))+note('Áp dụng cho buổi mới. Bạn vẫn có thể tiếp tục buổi đang học.')
 function dueTasks(){
  const now=day(),tasks=[]
  for(const id of L.due()){
   const card=db.cards[id]
   if(!card.practice)tasks.push({id,skill:'self',rank:0})
   else for(const [skill,p] of Object.entries(card.practice)){
    if(p.next<=now)tasks.push({id,skill,rank:p.miss*3+now-p.next})
   }
  }
  return tasks.sort((a,b)=>b.rank-a.rank)
 }
 function reviewDue(){
  L.refresh()
  const tasks=dueTasks().slice(0,15)
  if(tasks.length)return drill(tasks,home)
  ctx.review([])
 }
 const seven=ctx.seven=makeSeven(ctx)
 const eight=makeEight(ctx)
 const nine=ctx.nine=makeNine(ctx,eight)
 const studio=makeStudio(ctx),playroom=makePlayroom(ctx)
 function plan(){
  const goal=state().goal,scale=eight.pace(minutes()),items=[],now=day()
  const queue=dueTasks(),errors=L.errors().filter(e=>e.open)
  const last=Math.max(0,...Object.keys(db.days).filter(k=>db.days[k].total&&+k<now).map(Number))
  const returning=last&&now-last>=7&&!db.days[now]?.total
  const hard=t=>{
   const p=db.cards[t.id]?.practice?.[t.skill]
   return t.rank+(db.errors[t.skill+':'+t.id]?.open?10:0)+(p?.hints||0)+(p?.ms>7000?2:0)
  }
  queue.sort((a,b)=>(returning?-1:1)*(hard(b)-hard(a)))
  for(const t of queue){
   if(!items.some(q=>q.id===t.id))items.push({skill:t.skill,id:t.id})
   if(items.length>=(returning?4:scale*3-1))break
  }
  const range=[[...nine.suggestions(),...seven.path(),...groups.extended],groups.kata,groups.dialog,groups.kanji,groups.dialog][goal]
  const blocked=new Set([...errors,...queue].map(t=>t.id))
  const newIds=[...new Set([...range,...groups.words,...groups.extended])].filter(id=>!db.cards[id]&&!blocked.has(id))
  const fresh=newIds.slice(0,nine.rest()||queue.length>=scale*4?0:returning?1:errors.length>=4||queue.some(t=>hard(t)>5)?Math.min(2,scale):scale+1)
  if(!fresh.length&&!items.length)items.push({id:range[0],skill:'read'})
  for(const id of fresh)items.push({id,skill:'self'})
  for(const id of fresh)items.push({id,skill:'read'})
  const target=fresh.find(x=>/^[hkj]/.test(x))||groups.hiragana[now%46]
  if(queue.length<scale*4&&minutes()>3&&!returning&&!items.some(t=>t.skill==='write'||t.id===target&&db.cards[target]))items.push({id:target,skill:'write'})
  for(const id of fresh.slice(0,scale))items.push({id,skill:'listen'})
  if(!returning&&fresh.length&&(goal>1||seven.current()>=7)){
  const g=course5.grammar.findIndex((_,i)=>!state().done['cg'+i]&&!state().done['g'+i])
  items.push({id:fresh[0],skill:'grammar',i:g<0?day()%36:g})
  if(scale>1)items.push({id:fresh[0],skill:'speak'})
  const order=goal===4?[9,8,11,10]:sixData.scenes.map((_,i)=>i)
  items.push({id:fresh[0],skill:'scene',i:order.find(i=>!state().done['branch'+i])??order[day()%order.length]})
  }
  for(const id of shuffle(fresh).slice(0,Math.min(3,scale)))items.push({id,skill:'read'})
  if(!returning&&!queue.length&&items.length<2)items.push({id:groups.hiragana[now%46],skill:'listen'})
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
   locked=true;s.at++;if(ok&&!hint)s.hit++;save()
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
  const s=state().run6,active=s?.day===day(),busy=active&&s.at<s.items.length
  const due=dueTasks(),weak=L.errors().filter(e=>e.open),next=busy?s.items[s.at]:null
  const title=next?({scene:'Giao tiếp',grammar:'Ngữ pháp'}[next.skill]||skillNames[next.skill])+' · '+(s.at+1)+'/'+s.items.length:
   [seven.stageTitle(),'Katakana','Giao tiếp','Luyện N5','Đi làm'][state().goal]
  return `<section class="coach-six"><div><small>BUỔI HỌC · ${minutes()} PHÚT</small><h3>${title}</h3></div>
  <span lang="ja">${['あ','ア','話','学','仕'][state().goal]}</span>
  ${mainBtn(busy?'Tiếp tục buổi học':active?'Học thêm một buổi':'Bắt đầu học hôm nay',start)}</section>`+
  nine.today()+eight.nudge()+seven.preview()+buttons(btn('Thời lượng · '+minutes()+' phút',()=>preferencesPage(home)),btn('Lộ trình',()=>ctx.route()))+
  row('復',due.length?due.length+' mục đến hạn ôn':'Ôn tự do',due[0]?skillNames[due[0].skill]+' · '+jp(get(due[0].id).face):'Chưa có thẻ đến hạn',reviewDue)+
  row('筆',weak.length?weak.length+' lỗi cần sửa':'Luyện viết',weak.length?'Xem lại theo kỹ năng':'Thử viết từ trí nhớ',weak.length?()=>notebook():studio.letters)+reportLink(home)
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
 const learnLinks=()=>row('筆','Xưởng luyện chữ','Từng nét · Liên tưởng · Tự viết',studio.letters)+row('辞','Từ điển cá nhân','Tra từ, chia động từ và tạo bộ thẻ',studio.dictionary)+row('文','Phòng ghép câu','Phân tích · Biến đổi · Dịch hai chiều',studio.sentences)
 const practiceLinks=()=>row('声','Phát âm cho người Việt','Khẩu hình, nhịp và cao độ',studio.pronounce)+row('会','Đóng vai theo tình huống','12 cuộc thoại · Chọn, gõ hoặc nói',studio.scenes)
 return {nine,eight,seven,minutes,duration,hero,reviewDue,plan,start,run,report,reportLink,learnLinks,practiceLinks,...studio,playroom}
}
