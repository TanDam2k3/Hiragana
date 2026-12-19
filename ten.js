// Only derived reports and new activities live here. Keep the existing card IDs and FSRS memory.
function validTen(x){
 const index=(n,end)=>Number.isInteger(n)&&n>=0&&n<end
 return x===undefined||!!x&&index(x.mode,3)&&Array.isArray(x.notes)&&x.notes.length<=500&&
 x.notes.every(a=>Array.isArray(a)&&a.length===3&&a.every(t=>typeof t==='string'&&t.length<=250))&&
 Array.isArray(x.seen)&&x.seen.length<=3000&&x.seen.every(k=>typeof k==='string'&&k.length<45)&&
 (x.talk==null||index(x.talk,30))&&(x.timer==null||[0,5,10,20].includes(x.timer))&&
 (x.read==null||index(x.read,8))&&(x.hide==null||typeof x.hide==='boolean')
}
function mergeTen(x,y){
 if(!y)return x
 if(!x)return y
 const notes=new Map([...x.notes,...y.notes].map(a=>[JSON.stringify(a),a]))
 if(notes.size>500)throw Error('notes')
 return {...x,notes:[...notes.values()],seen:[...new Set([...y.seen,...x.seen])].slice(-3000)}
}
function makeTen(ctx,eight){
 const {area,L,btn,row,mainBtn,jp,esc,page,home,drill,state,save,saveDay,buttons,note,wide,status,feedback,show,cleanup,personal,learn,practiceMenu,tests,seven,nine}=ctx
 const {db,get,groups:G,day,skillNames}=L
 const data=()=>state().ten??={mode:1,notes:[],seen:[]}
 const panel=x=>'<section class="hub-panel ten-panel">'+x+'</section>'
 const fold=(t,x)=>'<details class="fold"><summary>'+t+'</summary>'+x+'</details>'
 const all=(a,f)=>a.map(f).join('')
 const input=(label='Nhập câu tiếng Nhật')=>'<input class="entry answer10" autocomplete="off" maxlength="200" aria-label="'+label+'" placeholder="'+label+'">'
 const norm=s=>s.normalize('NFKC').replace(/[\s。、.?!？！…]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 const hide=()=>data().hide??(data().mode===2)
 const hint=t=>hide()?fold('Xem nghĩa',note(esc(t))):note(esc(t))
 const hear=(s,t='Nghe mẫu')=>wide(t,()=>seven.say(s))
 const store=(a,b,source)=>btn('Lưu vào sổ',el=>{
  const item=[a,b,source].map(x=>String(x).slice(0,250))
  if(data().notes.some(n=>JSON.stringify(n)===JSON.stringify(item)))el.textContent='Đã lưu'
  else if(data().notes.length>=500)el.textContent='Sổ đầy · 500 mục'
  else{data().notes.unshift(item);save();el.textContent='Đã lưu'}
 },'hub-wide')
 function notes(){
  page('Sổ tay',personal,()=>input('Tìm trong sổ tay')+wide('Thêm ghi chú',()=>editNote())+
   (data().notes.length?mainBtn('Tự kiểm tra',()=>reviewNote(0)):note('Lưu từ, câu và mẫu ngữ pháp khi đang học.'))+
   all(data().notes,(a,i)=>'<div class="memo10">'+panel(jp(a[0])+note(esc(a[1])+' · '+esc(a[2]))+buttons(btn('Nghe',()=>seven.say(a[0])),btn('Sửa',()=>editNote(i)),btn('Xóa',()=>{if(confirm('Xóa ghi chú này?')){data().notes.splice(i,1);save();notes()}})))+'</div>')+status)
  area.querySelector('input').oninput=e=>area.querySelectorAll('.memo10').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()))
 }
 function editNote(i){
  const old=data().notes[i]
  page('Ghi chú',notes,()=>input('Từ hoặc câu')+input('Ý nghĩa')+mainBtn('Lưu',()=>{
   const [a,b]=[...area.querySelectorAll('input')].map(el=>el.value.trim())
   if(!a||!b||(!old&&data().notes.length>=500))return show(note('Điền đủ hai ô và đảm bảo sổ còn chỗ.'))
   if(old)data().notes[i]=[a,b,old[2]];else data().notes.unshift([a,b,'Cá nhân'])
   save();notes()
  })+feedback)
  if(old)area.querySelectorAll('input').forEach((el,n)=>{el.maxLength=250;el.value=old[n]})
 }
 function reviewNote(i){
  const a=data().notes[i]
  if(!a)return notes()
  page('Ôn sổ tay',notes,()=>panel(jp(a[0]))+hear(a[0])+status+mainBtn('Xem nghĩa',()=>show(note(esc(a[1]))+mainBtn('Tiếp tục',()=>reviewNote(i+1))))+feedback)
 }
 const ready=id=>{const p=db.cards[id]?.practice;return p?.read?.step>=2&&p.listen?.step>=1&&!Object.entries(p).some(([k,s])=>k!=='self'&&s.step===0)}
 function advance(){
  const s=state(),d=s.nine
  if(!d)return
  const start=d.at
  while(d.at<90){
   const k='day9'+(d.at+1)
   if(!s.done[k]&&!nine.batch(d.at+1).ids.every(ready))break
   s.done[k]=true
   if(d.resume===d.at+1)delete d.resume
   d.at++
  }
  if(start!==d.at)save()
 }
 function roadmap(){
  const d=state().nine?.resume||Math.min(90,(state().nine?.at||0)+1),ids=nine.batch(d).ids
  const matches=L.plan.map((l,i)=>[l,i,l.items.filter(id=>ids.includes(id)).length]).filter(a=>a[2]).sort((a,b)=>b[2]-a[2])
  const stage=[0,1,4,5,7,2,6,9,10,10][[1,7,14,21,30,40,55,70,80,90].findIndex(n=>d<=n)]
  page('Kế hoạch của tôi',home,()=>panel('<b>Ngày '+d+' · '+nine.batch(d).title+'</b>'+note(ids.filter(ready).length+' / '+ids.length+' mục đã đọc đúng ở hai lượt ôn và nghe đúng. Qua ngày bằng bài kiểm tra 80% hoặc tự động khi đủ từng mục và không còn kỹ năng ở mức 0.'))+
   mainBtn('Học ngày '+d,()=>nine.daily(d))+wide('Xem 90 ngày',nine.journey)+
   row('歩','Chặng '+(stage+1)+' / 12',seven.stageTitle(stage),()=>seven.stage(stage))+
   fold('Bài bổ trợ',all(matches.slice(0,3),([l,i])=>row(i+1,l.title,db.passed[i]?'Đã qua':'Bài liên quan',()=>ctx.lesson(i)))+
   wide('Lộ trình 151 bài',()=>ctx.route(roadmap)))+wide('Đánh giá đầu vào',()=>ctx.exam('placement'))+wide('Đổi mục tiêu',()=>ctx.preferencesPage(roadmap)))
 }
 function modes(){
  const names=['Người mới','Thông thường','Nâng cao']
  return '<h3>Cách học</h3>'+buttons(...names.map((name,i)=>btn(name,()=>{
   data().mode=i;delete data().hide;state().romaji=['on','auto','off'][i];save();ctx.preferencesPage(modes.up)
  },data().mode===i?'picked':'','aria-pressed="'+(data().mode===i)+'"')))+note(['Có gợi ý và phiên âm.','Tự giảm gợi ý khi đã nhớ.','Ẩn phiên âm và gợi ý dịch trong bài thực hành mới.'][data().mode])
 }
 function quick(){
  const weak=L.errors().filter(e=>e.open&&(soundEnabled||e.skill!=='listen'))
  const ids=[...new Set([...weak.map(e=>e.id),...L.due(),...nine.suggestions(),...G.hiragana])].slice(0,5)
  drill(ids.map(id=>({id,skill:weak.find(e=>e.id===id)?.skill||'read'})),home)
 }
 function report(){
  const rows=[],today=day(),days=Object.entries(db.days).filter(([d])=>today-d>=0&&today-d<7)
  for(const [id,c] of Object.entries(db.cards))for(const [skill,p] of Object.entries(c.practice||{}))rows.push({id,skill,p})
  const score=p=>p.memory?schedule9.recall(p.memory,today):null
  const retention=n=>{
   const attempts=rows.flatMap(({p})=>(p.gaps||[]).filter(([date,g])=>today>=date&&today-date<7&&g>=n&&g<(n===7?14:45)))
   return attempts.length?attempts.filter(x=>x[2]).length+'/'+attempts.length:'Chưa đủ dữ liệu'
  }
  const weak=L.errors().filter(x=>x.open).sort((a,b)=>b.count-a.count)
  const groups=[...Object.entries(skillNames).map(([k,t])=>[t,rows.filter(r=>r.skill===k)]),...['hiragana','kata','kanji','words'].map((k,i)=>[['Hiragana','Katakana','Kanji','Từ vựng'][i],rows.filter(r=>get(r.id).group===k||k==='words'&&get(r.id).group==='extended')])]
  page('Tuần của tôi',personal,()=>panel('<b>'+days.reduce((n,[,v])=>n+v.total,0)+' lượt trong 7 ngày</b>'+note(rows.filter(r=>today-r.p.start>=0&&today-r.p.start<7).length+' mục kỹ năng mới · '+weak.length+' lỗi đang ôn'))+
   (weak.length?mainBtn('Luyện điểm yếu',()=>drill(weak.slice(0,6),report)):wide('Đánh giá bằng câu mới',()=>freshTest()))+
   note('Tự nhớ sau 7–13 ngày · '+retention(7)+'<br>Sau 30–44 ngày · '+retention(30)+'<br>Lượt có gợi ý hoặc đoán không tính là tự nhớ.')+
   '<h3>Khả năng nhớ ước tính</h3>'+note('Trung bình FSRS của các mục đã ôn, không phải điểm thi. Mở từng dòng để xem kỹ năng và lịch ôn.')+
   all(groups,([title,list])=>{
    const scores=list.map(r=>score(r.p)).filter(Number.isFinite)
    if(!list.length)return ''
    return fold(title+' · '+(scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length)+'%':'Chưa ước tính'),all(list.sort((a,b)=>a.p.next-b.p.next).slice(0,10),({id,skill,p})=>row(jp(get(id).face),skillNames[skill]+' · '+(score(p)??'—')+(p.memory?'%':''),p.next<=today?'Đến hạn':'Sau '+(p.next-today)+' ngày',()=>drill([{id,skill}],report))))
   })+fold('Kế hoạch 7 ngày tới',all(Array.from({length:7},(_,i)=>i+1),n=>note('Sau '+n+' ngày · '+rows.filter(r=>r.p.next===today+n).length+' lượt đến hạn')))+
   fold('Hay nhầm',all(weak.slice(0,8),e=>row(jp(get(e.id).face),esc(e.wrong||skillNames[e.skill]),e.count+' lần',()=>drill([e],report)))||note('Không có lỗi đang mở.'))+wide('Xem bản đồ kiến thức',()=>ctx.seven.map()))
 }


 function challenge(){
  const done=i=>state().done['talk10-'+i],next=turns10.findIndex((_,i)=>!done(i))
  const n=data().talk??Math.max(0,next)
  page('30 ngày giao tiếp',practiceMenu,()=>panel('<b>'+turns10.filter((_,i)=>done(i)).length+' / 30 tình huống</b>'+note('Mỗi ngày thử một tình huống. Bạn có thể luyện lại cả hai vai trả lời.'))+
   mainBtn('Ngày '+(n+1)+' · '+turns10[n][0],()=>talk(n))+
   fold('Tùy chỉnh',note('Thời gian phản xạ · giây')+buttons(...[0,5,10,20].map(v=>btn(v||'Tắt',()=>{data().timer=v;save();challenge()},(data().timer||0)===v?'picked':'')))+wide(hide()?'Hiện nghĩa tiếng Việt':'Ẩn nghĩa tiếng Việt',()=>{data().hide=!hide();save();challenge()}))+
   all(turns10,([t],i)=>row(done(i)?'✓':i+1,t,done(i)?'Đã tập':'Thử trả lời',()=>talk(i))))
 }
 function talk(i,branch=null){
  const [title,q,vi,a,av,ax,b,bv,bx]=turns10[i],d=data()
  d.talk=i;save()
  let live=true,rec,timer
  function submit(s){
   if(!live)return
   const k=i===4&&['一枚ください','袋をください'].includes(norm(s))?0:i===4&&['いいえ結構です','袋はいりません'].includes(norm(s))?1:[a,b].findIndex(t=>norm(t)===norm(s))
   if(k<0){show(note(s?'Chưa khớp hai mẫu trong bài. Cách diễn đạt khác vẫn có thể đúng.':'Chưa nhận được giọng nói. Hãy nhập hoặc chọn câu.'));return}
   if(timer)clearInterval(timer)
   talk(i,k)
  }
  page(title,challenge,()=>panel(jp(q)+hint(vi)+hear(q))+status+(branch!==null?
   panel(jp(branch?b:a)+note('↳ '+jp(branch?bx:ax))+hear(branch?bx:ax,'Nghe lời đáp')+store(q,branch?b:a,title))+
   mainBtn('Hoàn thành',()=>{delete d.talk;saveDay(true,'talk10-'+i,'talk');challenge()})+wide('Thử cách khác',()=>talk(i)):
   input()+buttons(btn('Trả lời',()=>submit(area.querySelector('input').value)),btn('Nói',()=>{rec=seven.recognize(submit)}))+
   feedback+'<p class="clock10"></p>'+fold('Chọn câu mẫu',wide(jp(a)+(hide()?'':' · '+av),()=>submit(a))+wide(jp(b)+(hide()?'':' · '+bv),()=>submit(b)))+
   note('Nhận dạng giọng nói có thể cần mạng. Để tự luyện ngoại tuyến, nhập câu hoặc chọn mẫu.')))
  if(branch===null&&d.timer){
   const el=area.querySelector('.clock10'),end=Date.now()+d.timer*1000
   timer=setInterval(()=>{const n=Math.ceil((end-Date.now())/1000);el.textContent=n>0?'Còn '+n+' giây':'Hết giờ · Bạn có thể xem mẫu rồi thử lại.';if(n<=0){clearInterval(timer);area.querySelector('details').open=true}},250)
  }
  cleanup(()=>{live=false;clearInterval(timer);rec?.abort?.()})
 }
 function ear(i=0,slow=false){
  const x=sounds10[i],k=Math.random()<.5?0:2
  const listen=()=>seven.say(x[k],slow?.7:1)
  let done=false
  page('Nghe âm dễ nhầm',practiceMenu,()=>note((i+1)+' / '+sounds10.length+' · Nghe rồi chọn âm. Âm dài và っ đều cần thêm một nhịp.')+
   mainBtn('Nghe lại',listen)+wide(slow?'Tốc độ thường':'Nghe chậm',b=>{slow=!slow;b.textContent=slow?'Tốc độ thường':'Nghe chậm';listen()})+status+
   buttons(...[0,2].map(j=>btn(jp(x[j]),()=>{
    if(done)return
    done=true;saveDay(j===k,'ear10-'+i,'listen')
    if(j!==k)seven.say(x[k],.7)
    show(panel('<b>'+(j===k?'Đúng':'Nghe lại')+' · '+x[k]+'</b>'+note(x[0]+' · '+x[1]+'<br>'+x[2]+' · '+x[3]))+mainBtn(j===k?'Cặp tiếp theo':'Thử lại',()=>ear(j===k?(i+1)%sounds10.length:i,slow)))
   })))+feedback+voice.markup()+fold('Luyện thêm',all(sounds10,([a,,b],n)=>wide(a+' / '+b,()=>ear(n,slow)))+wide('Nghe theo cụm',seven.books)+wide('Nghe rảnh tay',seven.radio)))
  voice.bind(area);listen()
 }
 function shelf(){
  const rank=t=>[t[6],t[8]].filter(s=>known(s)).length
  const order=texts10.map((t,i)=>[i,rank(t)]).sort((a,b)=>Number(!!state().done['text10-'+a[0]])-Number(!!state().done['text10-'+b[0]])||b[1]-a[1])
  const next=data().read??order[0][0]
  page('Đọc trong đời sống',learn,()=>mainBtn('Đọc tiếp · '+texts10[next][1],()=>read(next))+
   wide('Tạo bài từ từ đã học',generate)+all(order,([i,r])=>row(texts10[i][0],texts10[i][1],(state().done['text10-'+i]?'✓ ':'')+r+'/2 từ khóa quen thuộc',()=>read(i))))
 }
 const ids=[...G.words,...G.extended]
 const lookup=new Map()
 ids.forEach((id,i)=>{for(const text of [get(id).face,get(id).audio,examples9[i]?.[0]])if(text&&!lookup.has(text))lookup.set(text,id)})
 const known=s=>db.cards[lookup.get(s)]?.level>0
 function read(i){
  const [symbol,title,a,av,b,bv,c,cv,d,dv,q,wrong]=texts10[i]
  data().read=i;save()
  const reading=['ねこ','き','ほん','あめ','えき','あした','おちゃ','ていしょく','じてんしゃ','きんし','さんびゃくえん','パン','きょうと','おおさか','しりょう','かいぎ']
  const label=w=>state().seven?.ruby===false?jp(w):'<ruby lang="ja">'+w+'<rt>'+reading[2*i+Number(w===d)]+'</rt></ruby>'
  const tokens=t=>t.split(new RegExp('('+c+'|'+d+')')).map(w=>w===c||w===d?btn(label(w),()=>show(panel(jp(w)+' · '+(w===c?cv:dv)+hear(w)+store(w,w===c?cv:dv,title))),'token7'):jp(w)).join('')
  const line=(t,v)=>panel('<div class="line10">'+tokens(t)+'</div>'+hint(v)+hear(t))
  let marked=false
  page(title,shelf,()=>note('Chạm vào từ được tô màu để tra nghĩa.')+line(a,av)+line(b,bv)+status+feedback+
   fold('Đọc hiểu',note(q)+buttons(...shuffle([c,wrong]).map(w=>btn(w,()=>{
    if(marked)return
    marked=true;if(w===c)delete data().read;saveDay(w===c,'text10-'+i,'read')
    show(note((w===c?'Đúng · ':'Đáp án · ')+c+' · '+cv)+mainBtn(w===c?'Chọn bài tiếp':'Đọc lại',w===c?shelf:()=>read(i)))
   }))))+wide(state().seven?.ruby===false?'Hiện Furigana':'Ẩn Furigana',()=>{seven.current();state().seven.ruby=!state().seven.ruby;save();read(i)})+wide(hide()?'Hiện bản dịch':'Ẩn bản dịch',()=>{data().hide=!hide();read(i)}))
 }
 function generate(){
  const pool=phrases10.filter(t=>known(t[0])||known(t[1])||known(t[7]))
  const [a,b]=shuffle(pool.length>=2?pool:phrases10)
  const lines=[['朝、私は'+a[7]+'を'+a[3]+'。','Buổi sáng tôi '+a[2]+' '+a[8]+'.'],['午後、友達は'+b[7]+'を'+b[3]+'。','Buổi chiều bạn tôi '+b[2]+' '+b[8]+'.']]
  page('Bài đọc cá nhân',shelf,()=>note(pool.length>=2?'Dựa trên cụm bạn đã ôn.':'Chưa đủ hai cụm quen thuộc. Hãy thử bài mẫu.')+all(lines,([t,v])=>panel(jp(t)+hint(v)+hear(t)+store(t,v,'Bài đọc')))+status+wide('Tạo bài khác',generate))
 }
 function word(id){
  const c=get(id),n=ids.indexOf(id),entry=examples9[n]
  if(!entry)return ''
  return fold('Tự nhớ và lưu từ',store(c.face,c.answer,'Từ vựng')+wide('Việt → Nhật',()=>recall(id,true))+wide('Nhật → Việt',()=>recall(id,false))+
   (entry[2]?.some(([t])=>t.includes(entry[0]))?wide('Điền từ vào câu',()=>recall(id,true,true)):''))
 }
 function recall(id,reverse,blank=false){
  const c=get(id),entry=examples9[ids.indexOf(id)],target=reverse?c.face:c.answer
  const example=entry[2]?.find(([t])=>t.includes(entry[0]))?.[0]
  const title=blank&&example?example.replaceAll(entry[0],'＿＿')+' · '+c.answer:reverse?c.answer:c.face
  page('Tự nhớ từ',learn,()=>panel(esc(title))+input(reverse?'Nhập từ tiếng Nhật':'Nhập nghĩa tiếng Việt')+mainBtn('Đối chiếu',b=>{
   const value=norm(area.querySelector('input').value.trim().toLowerCase())
   if(!value)return show(note('Nhập câu trả lời trước.'))
   b.disabled=true
   const ok=(reverse?[target,c.audio,entry[0]]:[target]).some(t=>norm(t.toLowerCase())===value)
   const finish=pass=>{L.record(id,'read',pass,'Tự nhớ từ');recall(shuffle(ids)[0],!reverse)}
   show(panel((ok?'Khớp mẫu':'Hãy đối chiếu')+' · '+jp(c.face)+' · '+esc(c.answer)+hear(c))+
    (ok?mainBtn('Đúng · Tiếp tục',()=>finish(true)):buttons(btn('Cần ôn',()=>finish(false)),btn('Cùng nghĩa',()=>finish(true)))))
  })+feedback+status)
 }


 const rules=[
 ['は / が','は đặt chủ đề đã biết. が có thể chỉ ra ai hoặc cái gì, như khi trả lời だれが来ますか。','私が行きます。','Tôi là người đi.'],
 ['に / で','に chỉ đích đến hoặc nơi tồn tại. で chỉ nơi diễn ra hành động.','学校に行きます。学校で勉強します。','Tới trường. Học ở trường.'],
 ['を / へ','を đánh dấu đối tượng của hành động hoặc nơi đi qua. へ chỉ hướng và đọc là e.','道を歩きます。駅へ行きます。','Đi bộ trên đường. Đi về phía ga.']
 ]
 function language(){
  page('Từ đến câu',learn,()=>mainBtn('Phân tích câu của tôi',()=>tutor(language))+row('辞','Từ điển ngoại tuyến','Tìm từ, mẫu câu hoặc cách đọc',()=>seven.search(false,language))+
   fold('So sánh trợ từ',all(rules,([t,why,s,v])=>panel('<b>'+t+'</b>'+note(why)+jp(s)+hint(v)+hear(s)+store(s,v,t))))+
   fold('Gần nghĩa và trái nghĩa',all(['食べる · いただく (ăn, cách nói khiêm nhường)','きれい · 美しい (đẹp)','大きい ↔ 小さい (lớn ↔ nhỏ)','暑い ↔ 寒い (nóng ↔ lạnh)','入る ↔ 出る (vào ↔ ra)'],t=>note(t)))+
   note('Chọn động từ để xem cách chia, phân tích và tự ghép câu.')+all(phrases10,([v,r,m],i)=>row(i+1,v,r+' · '+m,()=>phrase(i)))+status)
 }
 function phrase(i,form=0){
  const [v,r,m,pol,neg,past,te,obj,o,x,y]=phrases10[i]
  const endings=[pol,pol.slice(0,-1)+'せん',pol.slice(0,-1)+'した',pol+'か']
  const parts=['私','は',obj,'を',endings[form]],s=parts.join('')+(form===3?'？':'。')
  const vi=['Tôi '+m+' '+o+'.','Tôi không '+m+' '+o+'.','Tôi đã '+m+' '+o+'.','Tôi có '+m+' '+o+' không?'][form]
  const why=['Tôi · chủ đề','Đánh dấu chủ đề, đọc là wa',o+' · đối tượng','Đánh dấu đối tượng, đọc là o',m+' · động từ ở cuối câu']
  let pool=shuffle(parts),out=[]
  function render(){
   page(v,language,()=>panel('<b>'+v+' · '+r+' · '+m+'</b>'+note(([0,4].includes(i)?'Nhóm 2 · Bỏ る, thêm ます.':i===7?'Bất quy tắc · する → します.':'Nhóm 1 · Đổi âm cuối sang hàng i rồi thêm ます.')+'<br>Lịch sự · '+pol+'<br>Phủ định · '+neg+'<br>Quá khứ · '+past+'<br>Thể て · '+te)+hear(v))+
    buttons(...['Khẳng định','Phủ định','Quá khứ','Câu hỏi'].map((t,k)=>btn(t,()=>phrase(i,k),k===form?'picked':'')))+
    note('Chạm từng phần để xem vai trò.')+'<div class="tokens7">'+all(parts,(t,k)=>btn(jp(t),()=>{area.querySelector('.role10').textContent=why[k]},'token7'))+'</div><p class="role10" role="status"></p>'+hint(vi)+buttons(btn('Nghe',()=>seven.say(s)),store(s,vi,'Ngữ pháp'))+status+
    mainBtn('Tự ghép câu',()=>build())+fold('Cụm thường dùng',hear(x,x)+hear(y,y)))
  }
  function build(){
   function move(k){
    out.push(pool.splice(k,1)[0]);build()
   }
   page('Ghép câu',()=>phrase(i,form),()=>note(vi)+'<div class="hub-panel drop10">'+jp(out.join('')||'…')+'</div><div class="tokens7">'+all(pool,(t,k)=>btn(t,()=>move(k),'token7','draggable="true" data-index="'+k+'"'))+'</div>'+
    (pool.length?note('Chạm hoặc kéo từng từ vào ô trên.')+wide('Hoàn tác',()=>{if(out.length)pool.push(out.pop());build()}):
     (out.join('')===parts.join('')?note('Đúng mẫu · '+s)+mainBtn('Câu tiếp',()=>phrase((i+1)%phrases10.length)):note('So lại vị trí trợ từ. Mẫu bài này là '+s)+mainBtn('Thử lại',()=>{pool=shuffle(parts);out=[];build()}))))
   const drop=area.querySelector('.drop10')
   let drag=null
   drop.ondragover=e=>e.preventDefault()
   drop.ondrop=e=>{e.preventDefault();if(drag!==null)move(drag)}
   for(const el of area.querySelectorAll('[draggable]')){
    el.ondragstart=e=>{drag=Number(el.dataset.index);e.dataTransfer.setData('text/plain',el.textContent)}
    el.ontouchend=e=>{const t=e.changedTouches[0];if(drop.contains(document.elementFromPoint(t.clientX,t.clientY))){e.preventDefault();move(Number(el.dataset.index))}}
   }
  }
  render()
 }
 function tutor(up=practiceMenu,value=''){
  page('Hỏi trợ giảng',up,()=>input('Câu Nhật hoặc cặp trợ từ')+mainBtn('Phân tích',()=>{
   const s=area.querySelector('input').value.trim()
   if(!s)return show(note('Thử nhập 私は日本語を勉強します。 hoặc に và で.'))
   const tips=[]
   if(/私わ|わたしわ/.test(s))tips.push('Đọc wa nhưng viết は khi đánh dấu chủ đề.')
   if(/昨日|きのう/.test(s)&&/ます[。]?$/.test(s))tips.push('Khi kể việc đã xảy ra hôm qua, dùng ました.')
   if(/で行き|でいき/.test(s)&&/学校で|駅で/.test(s))tips.push('Với đích đến dùng に hoặc へ. Ví dụ 学校へ行きます。')
   if(/に(?:勉強し|食べ)/.test(s)&&/学校に|家に/.test(s))tips.push('Nơi diễn ra hành động dùng で. Ví dụ 家で食べます。')
   const verbs=phrases10.map((a,i)=>[a,i]).filter(([a])=>[a[0],a[1],a[3].slice(0,-2),...a.slice(4,7)].some(v=>s.includes(v)))
   const matches=rules.filter(([t])=>t.split(' / ').some(c=>s.includes(c)))
   const found=ids.filter((id,i)=>[get(id).face,examples9[i]?.[0]].some(t=>t&&t.length>1&&s.includes(t))).slice(0,6)
   show(note('Đối chiếu theo mẫu ngoại tuyến. Các gợi ý chưa xác nhận toàn bộ câu.')+
    all(tips,t=>panel(t))+all(verbs,([a,i])=>row('文',a[0],a[2]+' · Xem cấu trúc',()=>phrase(i)))+
    all(matches,([t,why])=>panel('<b>'+t+'</b>'+note(why)))+
    all(found,id=>wide(jp(get(id).face)+' · '+esc(get(id).answer),()=>seven.say(get(id))))+
    (!found.length&&!matches.length&&!verbs.length?note('Chưa nhận ra mẫu này. Thử tra một cụm ngắn.'):'' )+
    hear(s)+store(s,'Tự phân tích','Trợ giảng')+wide('Tra từ trong câu',()=>seven.search(false,()=>tutor(up,s),s)))
  })+status+feedback+wide('Gợi ý viết và AI trên máy',nine.tools.tutor)+wide('Tạo hội thoại theo chủ đề',challenge)+wide('Tạo bài đọc',generate)+
   fold('Hỏi AI trực tuyến',note('Tùy chọn. Chỉ khi bấm Mở, câu trong ô và yêu cầu giải thích sẽ được chuyển sang ChatGPT bằng đường dẫn có thể lưu trong lịch sử trình duyệt. Không nhập dữ liệu riêng tư.')+wide('Mở ChatGPT',()=>{
    const s=area.querySelector('input').value.trim()
    if(!s)return show(note('Hãy nhập câu trước.'))
    const q='Hãy giải thích ngữ pháp và nghĩa bằng tiếng Việt, sửa lỗi nếu có và tạo một bài tập ngắn từ câu tiếng Nhật sau: '+s
    if(location.href.startsWith('file:///android_asset/'))location.href='hiragana://tutor?q='+encodeURIComponent(q)
    else window.open('https://chatgpt.com/?q='+encodeURIComponent(q),'_blank','noopener,noreferrer')
   })))
  area.querySelector('input').value=value
 }
 function freshTest(n=5,kind='read'){
  const pool=G.extended.filter(id=>vocab8[+id.slice(1)][3]===n)
  const seen=new Set(data().seen)
  const list=shuffle(pool).filter(id=>!seen.has(kind+id)&&!db.cards[id]?.practice?.[kind]).slice(0,10)
  if(!list.length)return page('Đánh giá mới',tests,()=>note('Đã luyện hết nhóm này. Chọn kỹ năng khác hoặc ôn đề tổng hợp.')+wide('Đề tổng hợp',nine.testing))
  const qs=list.map(id=>nine.question(id,kind==='listen'))
  nine.quiz(qs,tests,score=>{
   data().seen=[...new Set([...data().seen,...list.map(k=>kind+k)])].slice(-3000)
   eight.data().results.unshift([day(),'Mới N'+n+' · '+kind,score,list.length]);eight.data().results.splice(100);save()
   return note('Đề luyện riêng trong app, không phải điểm thi JLPT.')
  })
 }
 function testMenu(){
  return fold(icon('note')+'Đánh giá bằng câu mới',note('Loại mục đã luyện ở kỹ năng tương ứng. Đề tổng hợp có thêm ngữ pháp và đọc hiểu.')+all([5,4],n=>buttons(btn('Đọc N'+n,()=>freshTest(n)),btn('Nghe N'+n,()=>freshTest(n,'listen'))))+wide('Đề tổng hợp',nine.testing))
 }
 return {advance,roadmap,modes,report,challenge,talk,ear,shelf,read,generate,word,recall,language,phrase,tutor,freshTest,testMenu,notes,quick}
}


window.widget10=()=>{
 const L=learning,today=L.day(),due=L.due()
 const first=Object.values(L.db.cards).reduce((d,c)=>Math.min(d,c.due),Infinity)
 const recent=new Map(L.errors().filter(e=>e.open).map(e=>[e.id,e.when]))
 const cards=due.sort((a,b)=>(recent.get(b)||0)-(recent.get(a)||0)).map(L.get).filter(c=>c.face.length<=12&&c.answer.length<=24).slice(0,12).map(c=>[c.face,c.answer])
 const date=new Date();date.setHours(0,0,0,0)
 date.setDate(date.getDate()+Math.max(0,first-today))
 return {cards,count:due.length,next:Number.isFinite(date.getTime())?date.getTime():0}
}

// Optional private HTTPS storage. Passphrase and endpoint are never persisted.
async function vault10(raw,password,opening=false){
 if(password.length<12||!crypto.subtle)throw Error('passphrase')
 const utf=new TextEncoder(),api=crypto.subtle
 const source=await api.importKey('raw',utf.encode(password),'PBKDF2',false,['deriveKey'])
 const bytes=opening?Uint8Array.from(atob(raw),v=>v.charCodeAt(0)):crypto.getRandomValues(new Uint8Array(28))
 const key=await api.deriveKey({name:'PBKDF2',salt:bytes.slice(0,16),iterations:600000,hash:'SHA-256'},source,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const alg={name:'AES-GCM',iv:bytes.slice(16,28)}
 if(opening)return new TextDecoder().decode(await api.decrypt(alg,key,bytes.slice(28)))
 const cipher=new Uint8Array(await api.encrypt(alg,key,utf.encode(raw)))
 let result=String.fromCharCode(...bytes)
 for(let i=0;i<cipher.length;i+=8192)result+=String.fromCharCode(...cipher.subarray(i,i+8192))
 return btoa(result)
}
function cloud10(ctx){
 const {area,btn,note,exportText,parseBackup,importText}=ctx
 async function sync(b){
  const parent=b.closest('details'),out=parent.querySelector('output')
  const [url,password]=[...parent.querySelectorAll('input')].map(el=>el.value)
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),30000)
  b.disabled=true
  try{
   const u=new URL(url)
   if(u.protocol!=='https:'||u.username||u.password||u.hash||u.pathname.endsWith('/')||password.length<12||!crypto.subtle){
    out.textContent='Cần địa chỉ tệp HTTPS, Web Crypto và mật khẩu từ 12 ký tự.';return
   }
   const options={credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:ctrl.signal}
   out.textContent='Đang đọc bản sao…'
   const res=await fetch(u,options),etag=res.headers.get('ETag')
   const local=exportText()
   let combined=local
   parseBackup(local)
   if(res.ok){
    if(!etag||etag.startsWith('W/')){out.textContent='Máy chủ cần cung cấp ETag mạnh để tránh ghi đè.';return}
    if(Number(res.headers.get('Content-Length'))>16000000)throw Error()
    const raw=await res.text()
    if(raw.length>16000000)throw Error()
    const remote=parseBackup(await vault10(raw,password,true))
    const merged=mergeEight(parseBackup(local),remote)
    combined=JSON.stringify({app:'Hiragana',version:1,data:merged})
    parseBackup(combined)
   }else if(res.status!==404)throw Error()
   if(!b.isConnected||!confirm('Gửi bản sao đã mã hóa đến '+u.origin+'? Ghép tiến độ theo lần ôn gần nhất, giữ cài đặt máy này. Lưu mật khẩu riêng để có thể mở lại.'))return
   const body=await vault10(combined,password)
   if(!b.isConnected||local!==exportText()){out.textContent='Dữ liệu đã thay đổi. Hãy đồng bộ lại.';return}
   const r=await fetch(u,{...options,method:'PUT',body,headers:res.ok?{'If-Match':etag}:{'If-None-Match':'*'}})
   if(r.status===412){out.textContent='Máy khác vừa cập nhật. Hãy đồng bộ lại.';return}
   if(!r.ok)throw Error()
   out.textContent='Đã lưu bản mã hóa.'
   if(res.ok&&b.isConnected)importText(combined,true)
  }catch{out.textContent='Không đồng bộ được. Kiểm tra địa chỉ, mật khẩu, quyền đọc ghi và kết nối.'}
  finally{clearTimeout(timer);b.disabled=false}
 }
 return '<details class="fold"><summary>Đồng bộ hai máy qua HTTPS</summary>'+note('Tùy chọn cho máy chủ riêng hỗ trợ CORS, GET, PUT và ETag. Dùng cùng URL tệp riêng tư và mật khẩu trên hai máy. Đồng bộ máy A, máy B, rồi lại A. Không tự gửi dữ liệu. Nếu không có máy chủ, hãy ghép tệp qua thư mục đám mây.')+
 '<input class="entry" type="url" autocomplete="off" placeholder="https://…/hiragana.enc" aria-label="URL tệp riêng tư"><input class="entry" type="password" autocomplete="new-password" placeholder="Mật khẩu mã hóa" aria-label="Mật khẩu mã hóa" maxlength="250">'+btn('Đọc và ghép bản sao',sync,'hub-wide')+'<output role="status"></output></details>'
}
