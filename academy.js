// New activities share the original review catalog, navigation stack and audio.
function createAcademy({area,box,L,btn,row,mainBtn,jp,esc,page,home,lesson,route,library,drill,review,talks,stats,notebook,pairs,play,audio,cleanup}){
 const {grammar,topics,stories,scenarios,profile,samples}=course5
 const {groups,db,get}=L
 const goals=['Mới bắt đầu','Đã thuộc Hiragana','Giao tiếp','Luyện N5','Đi làm','Du lịch','Luyện N4']
 const map=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const natural=x=>Number.isSafeInteger(x)&&x>=0
 const text=x=>typeof x==='string'&&x.length<500
 const safeProfile=p=>Array.isArray(p)&&p.length===6&&/^[ぁ-んァ-ヶー・]{1,24}$/.test(p[0])&&natural(p[1])&&p[1]>=1&&p[1]<=100&&profile.every((list,i)=>natural(p[i+2])&&p[i+2]<list.length-1)
 const safeExam=e=>['daily','placement','n5'].includes(e?.kind)&&text(e.label)&&natural(e.until)&&
  Array.isArray(e.questions)&&e.questions.length===({daily:5,placement:12,n5:55})[e.kind]&&natural(e.at)&&e.at<=e.questions.length&&
  Array.isArray(e.answers)&&e.answers.length===e.at&&e.answers.every((a,i)=>a===null||text(a)&&Array.isArray(e.questions[i]?.options)&&e.questions[i].options.includes(a))&&
  e.questions.every((q,i)=>text(q?.prompt)&&text(q.correct)&&text(q.section)&&text(q.explain)&&
   q.part===(e.kind==='n5'?Math.floor(i/20):0)&&q.minutes===(e.kind==='n5'?[20,40,30][q.part]:0)&&
   (q.id==null||typeof q.id==='string'&&!!get(q.id))&&(q.audio==null||text(q.audio)&&q.audio===get(q.id)?.audio)&&
   Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=4&&q.options.every(x=>text(x)&&x.trim())&&new Set(q.options).size===q.options.length&&q.options.includes(q.correct))
 const valid=x=>x?.v===1&&validEleven(x.eleven)&&validTen(x.ten)&&validNine(x.nine)&&validCoach(x)&&validEight(x.eight)&&validSeven(x.seven)&&Number.isInteger(x.goal)&&!!goals[x.goal]&&['done','mistakes','saved','days'].every(k=>map(x[k]))&&
  Object.values(x.mistakes).every(natural)&&Object.values(x.days).every(day=>natural(day?.count)&&natural(day.hits))&&
  Object.keys(x.saved).every(k=>{
   const [i,j]=k.split('-')
   return /^\d+-\d+$/.test(k)&&!!stories[i]?.tokens[j]?.[1]&&x.saved[k]===true
  })&&(!x.profile||safeProfile(x.profile))&&(!x.exam||safeExam(x.exam))&&
  Array.isArray(x.history)&&x.history.every(h=>text(h?.label)&&natural(h.score)&&natural(h.size))
 let state=records.read('academy5',valid,()=>null)||{v:1,goal:0,done:{},mistakes:{},saved:{},days:{},history:[],romaji:'auto'}
 let lastSaved=records.get('academy5')
 function save(){
  records.write('academy5',state)
  lastSaved=records.get('academy5')
  window.autoBackup9?.()
 }
 // A background WebView can miss storage events even when the new value is readable.
 function refreshAcademy(){
  const raw=records.get('academy5')
  if(raw===lastSaved)return
  lastSaved=raw
  const latest=records.parse(raw)
  if(valid(latest)){
   const changed=JSON.stringify(latest.exam)!==JSON.stringify(state.exam)
   if(!changed&&state.exam)latest.exam=state.exam
   state=latest;theme()
   if(changed&&box.open&&area.querySelector('#countdown'))tests()
  }
 }
 window.addEventListener('storage',e=>{if(e.key==='academy5')refreshAcademy()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAcademy()})
 const status='<small class="hub-status" role="status"></small>'
 const note=s=>`<p class="hub-note">${s}</p>`
 const buttons=(...list)=>'<div class="hub-buttons">'+list.join('')+'</div>'
 const wide=(text,fn)=>btn(text,fn,'hub-wide')
 const feedback='<div class="hub-feedback" role="status"></div>'
 const show=html=>{const el=area.querySelector('.hub-feedback');el.innerHTML=html;el.scrollIntoView({block:'nearest'})}
 const saveDay=(ok,key,kind)=>{
  const day=state.days[L.day()]??={count:0,hits:0}
  day.count++;if(ok){day.hits++;state.done[key]=true;day[kind]=true}
  else state.mistakes[key]=(state.mistakes[key]||0)+1
  coach.seven.track(key,ok,kind)
  L.refresh();L.today().total++;L.save();save()
 }
 const reveal=(id,rom)=>state.romaji==='off'||state.romaji!=='on'&&db.cards[id]?.level>=(state.seven?.hide||2)?'':rom
 function detail(id){
  const c=get(id)
  if(c.group==='extended'||c.group==='words'||c.group==='dialog')return reveal(id,c.detail)
  if(['kanji','age','number'].includes(c.group)&&!reveal(id,'x'))return c.audio
  return c.detail
 }
 let appliedTheme
 function theme(){
  for(const k of ['contrast','eco'])document.documentElement.classList.toggle(k+'11',!!state.eleven?.[k])
  document.documentElement.style.setProperty('--jp7',(state.seven?.size||100)+'%')
  const dark=!!state.dark
  document.documentElement.classList.toggle('night',dark)
  document.querySelector('meta[name=theme-color]').content=dark?'#141c30':'#f5f7fa'
  // Android reads the initial theme at page load. Notify it only on subsequent changes.
  if(appliedTheme!==undefined&&appliedTheme!==dark&&location.href.startsWith('file:///android_asset/'))
   location.href='hiragana://theme/'+(dark?'dark':'light')
  appliedTheme=dark
  document.documentElement.classList.toggle('large-text',!!state.large)
 }
 theme()
 const coach=makeCoach({area,box,L,review,btn,row,mainBtn,jp,esc,page,home,lesson,route,drill,play,audio,cleanup,
  configureTest,openFree,exam,backup,exportText,importText,parseBackup,theme,tests,state:()=>state,save,saveDay,listen:text=>listen(text),buttons,note,wide,status,feedback,show,speakClip,learn,practiceMenu,personal,grammarPage,preferencesPage,notebook})
 const tabNames=['Hôm nay','Học tập','Thực hành','Kiểm tra','Cá nhân']
 const tabActions=[home,learn,practiceMenu,tests,personal]
 const tabs=box.querySelector('#academy-tabs')
 // Both surfaces use the same destinations, icons and active state.
 const symbols=['home','book','headset','quiz','user']
 for(const bar of [tabs,nav]){
  bar.innerHTML=tabNames.map((name,i)=>'<button>'+icon(symbols[i])+name+'</button>').join('')
  ;[...bar.children].forEach((el,i)=>el.onclick=()=>tabActions[i]())
 }
 function selectTab(bar,active){
  for(const [i,el] of [...bar.children].entries())el.setAttribute('aria-pressed',i===active)
 }
 const searchTab=document.createElement('button')
 searchTab.className='hub-search'
 searchTab.setAttribute('aria-label','Tìm kiếm')
 searchTab.innerHTML=icon('lookup')
 box.querySelector('.hub-header').append(searchTab)
 function syncTabs(title){
  const active=tabNames.indexOf(title)
  if(active>=0){progress.onTab();window.webUpdate15?.()}
  area.classList.toggle('tab-screen',active>=0)
  searchTab.hidden=tabs.hidden=active<0
  searchTab.onclick=()=>coach.seven.search(false,tabActions[active])
  selectTab(tabs,active)
 }
 let testOrigin=3
 function syncDeck(){selectTab(nav,mode===2?testOrigin:1)}
 function backFromDeck(){tabActions[mode===2?testOrigin:1]()}
 function openFree(fn){box.close();fn()}
 function configureTest(fromPractice=false){
  openTestSetup(fromPractice?2:undefined)
 }
 function enterTest(){
  if(box.open){
   testOrigin=area.dataset.view==='Thực hành'?2:3
   box.close()
  }
 }
 function resumeTest(){
  return mode===2&&(writing||step<q.length)?wide('Tiếp tục · '+(typingQuiz(matchDirection)?'Nhập Romaji':romanQuiz(matchDirection)?'Chọn Kana':matchDirection?'Ghép chữ':writing?'Viết có chấm':listening?'Nghe chọn chữ':'Đọc chữ')+(writing?'':' · '+(step+1)+'/'+q.length),()=>box.close()):''
 }
 // Each main tab has direct actions and progressively disclosed groups.
 const groupTitle=t=>'<h3 class="group-title">'+t+'</h3>'
 const menuHint=title=>'<div class="section-heading">'+groupTitle(title)+btn('Mở tất cả',()=>{
  const open=!!area.querySelector(':scope > details.category:not([open])')
  for(const el of area.querySelectorAll(':scope > details.category'))el.open=open
  updateExpand()
 },'expand15','aria-expanded="false"')+'</div>'
 const glyph=k=>Object.hasOwn(paths,k)?icon(k):'<span lang="ja">'+k+'</span>'
 const shortcuts=(items,cls='')=>'<div class="shortcuts '+cls+'">'+items.map(([key,name,fn,hint])=>
  btn('<i aria-hidden="true">'+glyph(key)+'</i><span><b>'+name+'</b></span>',()=>fn(),'shortcut','title="'+esc(hint)+'"')).join('')+'</div>'
 function updateExpand(){
  const toggle=area.querySelector('.expand15')
  if(!toggle)return
  const open=!area.querySelector(':scope > details.category:not([open])')
  toggle.setAttribute('aria-expanded',String(open))
  toggle.textContent=open?'Thu gọn':'Mở tất cả'
 }
 area.addEventListener('toggle',e=>{if(e.target.matches('details.category'))updateExpand()},true)
 const category=(key,title,hint,body)=>'<details class="category"><summary><i aria-hidden="true">'+glyph(key)+'</i><span><b>'+title+'</b></span></summary><div>'+(hint?'<small>'+hint+'</small>':'')+body+'</div></details>'
 const remembered=id=>{
  const card=db.cards[id]
  return card?.level>0&&card.practice?.self?.step!==0
 }
 const essentialProgress=ids=>ids.filter(remembered).length+' / '+ids.length+' thẻ đã nhớ'
 function essentialPractice(section,up,limit=10){
  const ids=section?.ids||groups.essential
  const back=()=>essentialPractice(section,up,count)
  const start=(mode,count)=>drill(shuffle(ids).slice(0,count).map(id=>({
   id,skill:mode==='listen'?'listen':'read',mode,pool:ids
  })),back)
  let count=Math.min(limit,ids.length)
  page('Luyện từ phải thuộc',up,()=>
   '<div class="hub-panel"><b>Phạm vi</b><select class="entry essential-scope" aria-label="Phạm vi">'+
   [null,...L.essential].map(p=>'<option '+(p===section?'selected':'')+'>'+(p?'Trang '+p.number+' · '+p.ids.length+' thẻ':'Tất cả · '+groups.essential.length+' thẻ')+'</option>').join('')+
   '</select><b>Số câu</b><select class="entry essential-count" aria-label="Số câu">'+
   [...new Set([5,10,20,ids.length])].filter(n=>n<=ids.length).map(n=>'<option '+(n===count?'selected':'')+' value="'+n+'">'+(n===ids.length?'Tất cả · ':'')+n+' câu</option>').join('')+'</select></div>'+
   row('読','Nhật → Việt','Nhìn từ tiếng Nhật, chọn nghĩa',()=>start('read',count))+
   row('訳','Việt → Nhật','Nhìn nghĩa và hình, chọn từ',()=>start('reverse',count))+
   row('耳','Nghe chọn từ','Nghe giọng Nhật và chọn cách viết',()=>start('listen',count))+
   row('字','Gõ cách đọc','Nhập Hiragana hoặc Katakana theo nghĩa',()=>start('type',count)))
  area.querySelector('.essential-scope').onchange=e=>essentialPractice(L.essential[e.target.selectedIndex-1]||null,up,count===ids.length?Infinity:count)
  area.querySelector('.essential-count').onchange=e=>{count=+e.target.value}
 }
 function essential(section){
  const ids=section?.ids||groups.essential
  const remaining=ids.filter(id=>!remembered(id))
  const back=()=>essential(section)
  const run=(list,skill='self')=>drill(list.map(id=>({id,skill,pool:ids})),back)
  page(section?'Trang '+section.number:'Từ phải thuộc',section?()=>essential():learn,()=>
   '<div class="hub-panel"><b>'+esc(section?.title||'Từ vựng đặc biệt phải thuộc')+'</b>'+
   '<progress class="round-meter" aria-label="Đã nhớ" value="'+(ids.length-remaining.length)+'" max="'+ids.length+'"></progress>'+
   '<small>'+essentialProgress(ids)+'</small></div>'+
   mainBtn(icon('cards')+' Flashcard · '+ids.length,()=>run(ids))+
   buttons(btn('Xáo thẻ',()=>run(shuffle(ids))),btn('Luyện tập',()=>essentialPractice(section||null,back)))+
   (remaining.length&&remaining.length<ids.length?wide('Ôn thẻ chưa nhớ · '+remaining.length,()=>run(remaining)):'')+
   wide('Kiểm tra nghĩa · '+Math.min(10,ids.length)+' câu',()=>run(shuffle(ids).slice(0,10),'read'))+
   (section?ids.map(id=>{
    const c=get(id)
    return row(essentialArt(c.face),(remembered(id)?'✓ ':'')+jp(c.face),esc([c.reading,c.answer].filter(Boolean).join(' · ')),()=>run([id]))
   }).join(''):L.essential.map(p=>row(essentialArt(get(p.ids[0]).face),'Trang '+p.number+' · '+esc(p.title),essentialProgress(p.ids),()=>essential(p))).join('')))
 }
 function learn(){
  const compact=state.eight?.simple
  page('Học tập',home,()=>btn('<span><b>Giáo trình cá nhân</b><small>Học theo lộ trình '+icon('arrow')+'</small></span>',()=>coach.eleven.path(),'course-banner')+groupTitle('Bảng chữ cái')+shortcuts([
   ['あ','Hiragana',()=>openFree(()=>openAlphabet(false)),'Xem bảng chữ'],['ア','Katakana',()=>openFree(()=>openAlphabet(true)),'Xem bảng chữ']
   ],'alphabet13')+groupTitle('Tự học')+shortcuts([
   ['cards','Thẻ chữ',()=>openFree(()=>switchDeck(false)),'Lật thẻ xem âm'],['book','Thẻ từ',()=>openFree(()=>switchDeck(true)),'Đoán nghĩa'],
   ['lookup','Tra từ',()=>openFree(()=>switchDeck(true,1)),'Tìm theo chủ đề'],['pen','Học từng nét',coach.letters,'Học từng nét']
   ])+row('必','Từ vựng đặc biệt phải thuộc',essentialProgress(groups.essential),()=>essential())+
   category('lookup','Tra cứu và hướng dẫn','',buttons(btn('Lý thuyết',openTheory),btn('Mẹo học',openStudyTips),btn('Số đếm và tuổi',openNumbers))+row('辞','Từ điển ngoại tuyến','Tra nghĩa, chia động từ và viết tay',coach.eleven.lookup))+
  (compact?mainBtn('Tiếp tục bài học',()=>coach.seven.stage(coach.seven.current()))+wide('Hiện toàn bộ thư viện',()=>{state.eight.simple=false;save();learn()}):
   menuHint('Thư viện')+
   category('ア','Chữ và từ vựng','Katakana, Kanji, từ điển và tập viết',
    row('ア','Katakana','Bảng chữ và 11 bài học',()=>library('kata'))+
    row('山','Kanji','100 chữ cơ bản',()=>library('kanji'))+
    row('辞','Từ và Kanji','2.000 mục từ và 500 Kanji',coach.eight.library)+
    row('筆','Xưởng luyện chữ','Học từng nét và tự viết',coach.letters)+
    row('本','Từ điển cá nhân','Chia động từ và tạo bộ thẻ',coach.dictionary))+
   category('book','Ngữ pháp và đời sống','Mẫu câu, trợ từ và giờ giấc',
    row('数','Sống ở Nhật','Đếm đồ vật, xem giờ và mua sắm',coach.eleven.life)+row('文','Tự ghép câu','Từng bước từ tiếng Việt',coach.eleven.build)+row('文','Từ đến câu','Trợ từ, chia động từ và tự đặt câu',coach.ten.language)+
    row('文','Ngữ pháp từ đầu','80 mẫu có giải thích',coach.eight.grammar)+
    row('N5','Ngữ pháp N5','36 mẫu câu và bài tập',()=>catalog(false))+
    row('句','Phòng ghép câu','Phân tích và dịch hai chiều',coach.sentences)+
    row('時','Tiếng Nhật hằng ngày','Giờ giấc, ngày tháng và sinh hoạt',()=>catalog(true)))+
   category('route','Lộ trình và hướng dẫn','Các chặng học, bài đọc và mẹo ghi nhớ',
    coach.nine.top(1)+row('道','Học từng bước',coach.seven.stageTitle(),coach.eight.paths)+row('道','Lộ trình '+L.plan.length+' bài','Tiếp tục theo thứ tự',()=>route(learn))+
    row('歩','12 chặng','Theo dõi từng kỹ năng',coach.seven.roadmap)+
    row('読','Đọc trong đời sống','Tin nhắn, hóa đơn, truyện và biển báo',coach.ten.shelf)+
    row('読','50 bài đọc','Luyện đọc từng câu',coach.seven.books))))
 }
 function practiceMenu(){
  page('Thực hành',home,()=>resumeTest()+groupTitle('Luyện theo hoạt động')+shortcuts([
   ['headset','Nghe và gõ',coach.eight.lab,'Nghe và gõ'],['pen','Viết có chấm',()=>configureTest(true),'Viết và chấm'],
   ['chat','Hội thoại',coach.nine.dialogs,'Tập đối đáp'],['spark','Trò chơi',coach.playroom.menu,'Ôn qua trò chơi']
  ])+row('必','Luyện từ phải thuộc','Đọc, nghe, dịch và gõ cách đọc',()=>essentialPractice(null,practiceMenu))+
  menuHint('Luyện theo kỹ năng')+
  category('speaker','Nghe và phát âm','Chép chính tả, thu âm và luyện theo mẫu',
   row('耳','Nghe từng câu','6 mức · Nghe, nhắc lại và chép',coach.eleven.listenLab)+row('音','Nghe âm dễ nhầm','Âm dài, âm ghép và âm ngắt',()=>coach.ten.ear())+
   row('耳','Nghe chép chính tả','4 mức độ và bàn phím Kana',dictation)+
   row('声','Hội thoại và phát âm','Nghe và thu giọng theo vai',talks)+
   row('音','Nghe rảnh tay','Chọn danh sách và hẹn giờ',coach.seven.radio)+
   row('口','Phát âm cho người Việt','Khẩu hình, nhịp và cao độ',coach.pronounce))+
  category('wave','Giao tiếp','Tự giới thiệu, đóng vai và phản xạ',row('話','100 tình huống','Đổi vai và tập phản xạ',coach.eleven.role)+
   row('話','30 ngày giao tiếp','Trả lời theo vai, có giới hạn giờ tùy chọn',coach.ten.challenge)+
   row('私','Giới thiệu bản thân','Tạo bài theo thông tin của bạn',intro)+
   row('会','Giao tiếp hằng ngày','50 tình huống ngắn',coach.eight.situations)+
   row('話','Đóng vai theo tình huống','12 cuộc thoại',coach.scenes)+
   row('言','Phản xạ hội thoại','Chọn lời đáp trong 11 tình huống',dialogs)+
   buttons(btn('Phản xạ',()=>coach.seven.reactions()),btn('Tình huống',()=>coach.seven.situations())))+
  category('book','Đọc và viết','Ghép câu, đọc hiểu và phân biệt chữ',row('筆','Viết từ trí nhớ','Nghe, xem nhanh hoặc nhớ nghĩa',coach.eleven.ink)+
   row('問','Hỏi trợ giảng','Phân tích câu và tạo bài luyện',()=>coach.ten.tutor())+
   row('文','Ghép câu','Xếp từ theo đúng thứ tự',()=>assemble(nextGrammar()))+
   row('読','Đọc hiểu','6 đoạn văn có chú giải',readMenu)+
   row('★','Từ trong bài đọc',Object.keys(state.saved).length+' mục đã lưu',savedWords)+
   row('ぬ','Chữ dễ nhầm','So sánh hình và nét viết',pairs))+
  category('restart','Sửa lỗi và luyện thêm','',
  row('筆','Sửa lỗi','Luyện lại những câu hay nhầm',()=>coach.seven.mistakes())+
  row('写','Trạm thực hành','Nghe lặp, học từ ảnh và tập gõ',coach.nine.practice)))
 }

 function chapters(){
  const sections=[[0,17,'Hiragana'],[17,30,'Số, tuổi và từ đầu tiên'],...Array.from({length:10},(_,i)=>[30+10*i,40+10*i,'Từ '+(i*100+1)+'–'+(i*100+100)]),[130,141,'Katakana'],[141,151,'Kanji']]
  const active=L.pending()
  return sections.map(([a,b,title])=>{
   const items=L.plan.slice(a,b)
   return `<details class="hub-panel" ${active>=a&&active<b?'open':''}><summary>${title} · ${items.filter((_,i)=>db.passed[a+i]).length}/${b-a}</summary>${items.map((l,i)=>row(db.passed[i+a]?'✓':i+a+1,l.title,db.sessions[i+a]?'Đang học':l.items.length+' thẻ',()=>lesson(i+a))).join('')}</details>`
  }).join('')
 }
 function nextGrammar(){return Math.max(0,grammar.findIndex((_,i)=>!state.done['g'+i]))}
 function recommendation(){
  const error=L.errors().filter(e=>e.open).sort((a,b)=>b.count-a.count)[0]
  if(error)return ['Ôn '+get(error.id).face+' · '+L.skillNames[error.skill],()=>drill([error],home)]
  const first=(a,b)=>{const i=L.plan.findIndex((_,j)=>j>=a&&j<b&&!db.passed[j]);return ()=>lesson(i<0?a:i)}
  const lastTopic=scenarios.findIndex((_,i)=>!state.done['s'+i+'-1'])
  const topic=lastTopic<0?0:lastTopic
  const work=[2,9,10,4,1,3].find(i=>!state.done['s'+i+'-1'])??9
  if(state.goal===5)return ['Du lịch · Trả lời ở ga',()=>coach.ten.talk(11)]
  if(state.goal===6)return ['Đánh giá N4',()=>coach.nine.assessment(4)]
  if(state.goal===0&&L.plan.slice(0,17).every((_,i)=>db.passed[i]))return ['Học số và từ vựng',first(17,130)]
  if(state.goal===1&&L.plan.slice(130,141).every((_,i)=>db.passed[130+i]))return ['Học Kanji tiếp theo',first(141,151)]
  if(state.goal===3&&grammar.every((_,i)=>state.done['g'+i]))return ['Thử sức với đề N5',()=>exam('n5')]
  return [['Học chữ tiếp theo',first(0,17)],['Tiếp tục Katakana',first(130,141)],[scenarios[topic][0],()=>scenario(topic)],['Ngữ pháp · '+grammar[nextGrammar()].title,()=>grammarPage(nextGrammar())],[scenarios[work][0],()=>scenario(work)]][state.goal]
 }
 function today(){
  const [name,action]=recommendation()
  const day=state.days[L.day()]||{},reviewed=L.today().self
  const tasks=[['Ôn thẻ',reviewed,coach.reviewDue],
   ['5 từ',day.words,()=>dailyWords()],['Ngữ pháp',day.grammar,()=>grammarPage(nextGrammar())],
   ['Nghe nói',day.talk||L.today().listen||L.today().speak,()=>scenario(state.goal===4?9:L.day()%scenarios.length)],['Tự kiểm tra',day.test,()=>exam('daily')]]
  return `<div class="daily-plan"><div class="hub-summary">${btn(goals[state.goal]+' ›',preferencesPage)}<b>${tasks.filter(x=>x[1]).length}/5 · ${coach.minutes()} phút</b></div>
  <div class="daily-steps">${tasks.map(([label,done,fn],i)=>btn('<b>'+(done?'✓':i+1)+'</b>'+label,fn,done?'mint':'')).join('')}</div>
  <small>Hoạt động tự chọn</small>${wide('Gợi ý · '+name,action)}</div>`
 }
 function dailyWords(){
  const pool=groups.words.filter(k=>!db.cards[k]?.level)
  const ids=(pool.length?pool:groups.words).slice(0,5)
  miniQuiz('Từ hôm nay',ids.map(id=>cardQuestion(id,groups.words)),home,'words','dailyWords')
 }
 function speakClip(text,slow=false,next){
  const message=area.querySelector('.hub-status')
  if(!soundEnabled){if(message)message.textContent='Âm thanh đang tắt. Bật trong Cài đặt để nghe.';return}
  voice.stop();stopSound()
  const clip=sixSounds[text]||academySounds[text]||numberSounds[text]||courseSounds[text]||pronunciations[text]
  if(!clip){if(message)message.textContent='Chưa có âm thanh cho mục này.';return}
  const a=activeSound=new Audio('data:audio/mpeg;base64,'+clip)
  a.playbackRate=slow ? .75 : 1
  const end=bad=>{
   if(activeSound!==a)return
   stopSound()
   if(message)message.textContent=bad?'Không phát được âm thanh. Hãy thử lại.':''
   if(!bad&&box.open&&!document.hidden)next?.()
  }
  a.onended=()=>end(false);a.onerror=()=>end(true);a.play().catch(()=>end(true))
 }
 const listen=text=>{
  const hear=slow=>{if(!soundEnabled)toggleSound();speakClip(text,slow)}
  return buttons(btn(soundEnabled?'Nghe mẫu':'Bật âm thanh và nghe',()=>hear(false)),btn(soundEnabled?'Nghe chậm':'Bật và nghe chậm',()=>hear(true)))+status
 }
 function catalog(practical){
  const list=practical?topics:grammar
  page(practical?'Tiếng Nhật hằng ngày':'Ngữ pháp N5',learn,()=>list.map((x,i)=>row(state.done[(practical?'t':'g')+i]?'✓':i+1,x.title,practical?x.items.length+' ví dụ':x.text,()=>practical?topicPage(i):grammarPage(i))).join(''))
 }
 function lookup(i){
  const list=course5.everyday.slice(...[[0,2],[2,4],[],[4,8]][i])
  const up=()=>topicPage(i)
  if(i===2){
   page('Thanh toán bằng yên',up,()=>'<p>Nhập số tiền từ 1 đến 10.000 yên.</p><label>Giá hàng<input type="number" class="entry" value="680"></label><label>Khách đưa<input type="number" class="entry" value="1000"></label>'+
    mainBtn('Tính tiền thừa',()=>{
     const [price,paid]=[...area.querySelectorAll('input')].map(x=>+x.value)
     if(![price,paid].every(x=>Number.isInteger(x)&&x>=1&&x<=10000))return show(note('Nhập hai số nguyên từ 1 đến 10.000.'))
     const diff=paid-price
     const cash=(n,label)=>{
      const {kana,parts}=japaneseNumbers.read(n)
      return row('♪',n+' 円 · '+label,kana+'えん',()=>{
       const clips=[...parts,'えん']
       const next=()=>{if(clips.length)speakClip(clips.shift(),false,next)}
       next()
      })
     }
     show(status+cash(price,'Giá hàng')+cash(paid,'Khách đưa')+(diff?cash(Math.abs(diff),diff>0?'Trả lại':'Còn thiếu'):note('Vừa đủ · ちょうどです')))
    })+feedback+wide('Luyện tính tiền',()=>{
     const qs=Array.from({length:5},(_,j)=>{
      const paid=[500,1000,2000,5000,10000][j],change=100+Math.floor(Math.random()*25)*10
      return {prompt:'Giá '+(paid-change)+' 円 · Khách đưa '+paid+' 円. Trả lại bao nhiêu?',correct:change+' 円',options:[change+10,change-50,change+100].map(x=>x+' 円'),explain:paid+' − '+(paid-change)+' = '+change+' 円'}
     })
     miniQuiz('Tiền thừa',qs,up,'topic','change')
    }))
   return
  }
  function update(){
   const [category,num]=area.querySelectorAll('select'),t=list[category.selectedIndex],n=+num.value
   const output=area.querySelector('.lookup')
   output.innerHTML=note(t.label+' · '+n+'<br><b class="jp-model">'+jp(t.values[n-1])+'</b>')
  }
  function refill(){
   const [category,num]=area.querySelectorAll('select')
   num.innerHTML=list[category.selectedIndex].values.map((v,j)=>'<option>'+(j+1)+'</option>').join('')
   update()
  }
  page('Tra cách đọc',up,()=>'<label>Loại<select class="entry">'+list.map(t=>'<option>'+t.label+'</option>').join('')+'</select></label><label>Số<select class="entry"></select></label><div class="lookup"></div>'+mainBtn('Nghe cách đọc',()=>{
   const [category,num]=area.querySelectorAll('select')
   speakClip(list[category.selectedIndex].values[num.selectedIndex])
  })+status+note(topics[i].tip))
  const [category,num]=area.querySelectorAll('select')
  category.onchange=refill;num.onchange=update;refill()
 }

 function topicPage(i){
  const t=topics[i]
  page(t.title,()=>catalog(true),()=>'<p>'+t.rule+'</p>'+note(t.tip)+status+
   (i<4?wide(i===2?'Tính và luyện tiền thừa':'Tra cách đọc theo số',()=>lookup(i)):'')+
   mainBtn('Làm bài tập',()=>miniQuiz(t.title,shuffle(t.items).slice(0,5).map(([vi,j])=>({prompt:vi,correct:j,options:t.items.map(x=>x[1]),audio:j,explain:t.tip})),()=>topicPage(i),'topic','t'+i))+
   t.items.map(([vi,j])=>row('♪',jp(j),vi,()=>speakClip(j))).join(''))
 }
 const particle={'は':'chủ đề','を':'đối tượng','に':'đích, nơi hoặc lúc','も':'cũng','の':'liên kết danh từ','へ':'hướng','と':'cùng với','から':'từ hoặc vì','まで':'đến','で':'nơi làm hoặc phương tiện','が':'chủ ngữ hoặc đối tượng thích','です':'kết câu lịch sự','か':'hỏi'}
 function grammarPage(i){
  const g=grammar[i]
  page(g.title,()=>catalog(false),()=>`<p>${g.rule}</p><div class="hub-panel"><div class="jp-model">${jp(g.text)}。</div>${g.vi}</div>${listen(g.text)}
  <h3>Tách câu</h3>${g.parts.map((w,j)=>`<div class="hub-summary"><b>${jp(w)}</b><span>${i===33&&j===2?'răng':particle[w]||courseGloss[w]||'cụm từ'}</span></div>`).join('')}
  ${note(g.tip)}${wide('Chạm để phân tích câu',()=>coach.analyze(i))}${mainBtn('Thử ghép câu',()=>assemble(i))}${wide('Bài tiếp theo',()=>grammarPage((i+1)%grammar.length))}`)
 }
 function assemble(i){
  const g=grammar[i],bank=shuffle(g.parts.map((_,k)=>k)),chosen=[]
  const variants=[g.parts,g.alt&&[...g.alt].map(n=>g.parts[+n])].filter(Boolean)
  let finished=false,lastTry=null
  page('Ghép câu · '+(i+1),practiceMenu,()=>`<h3>${g.vi}</h3><p>Chạm từng mảnh để ghép. Chạm lại mảnh đã chọn để gỡ.</p><div class="tokens target"></div><div class="tokens bank">${bank.map(k=>btn(jp(g.parts[k]),()=>{if(!finished){chosen.push(k);paint()}})).join('')}</div>${buttons(btn('Làm lại',()=>assemble(i)),btn('Kiểm tra',check,'picked'))}${feedback}${wide('Xem lý thuyết',()=>grammarPage(i))}`)
  function paint(){
   area.querySelector('.target').innerHTML=chosen.map((n,k)=>`<button data-remove="${k}">${jp(g.parts[n])}</button>`).join('')
   area.querySelectorAll('.bank button').forEach((el,k)=>el.disabled=chosen.includes(bank[k]))
   area.querySelector('.hub-feedback').innerHTML=''
  }
  area.querySelector('.target').onclick=e=>{
   const b=e.target.closest('button')
   if(b&&!finished){chosen.splice(+b.dataset.remove,1);paint()}
  }
  function check(){
   if(finished)return
   const a=chosen.map(n=>g.parts[n])
   const matches=v=>v.findIndex((x,k)=>a[k]!==x)
   const ok=variants.some(v=>a.length===v.length&&matches(v)<0)
   if(!a.length)return show(note('Hãy chọn một mảnh trước.'))
   if(lastTry!==a.join(''))saveDay(ok,'g'+i,'grammar')
   lastTry=a.join('')
   finished=ok
   if(ok)show(note('Đúng rồi! '+g.text+'。')+listen(g.text)+mainBtn('Câu tiếp theo',()=>assemble((i+1)%grammar.length)))
   else{
    const k=Math.max(...variants.map(matches))
    show(`<p class="hub-bad">${k<0?'Kiểm tra mảnh thừa.':'Xem vị trí '+(k+1)+'. Gợi ý · '+variants.find(v=>matches(v)===k)[k]}<br>${g.rule}</p>`)
   }
  }
 }

 function options(q){
  const pool=[...new Set(q.options)].filter(x=>x!==q.correct)
  return shuffle([q.correct,...shuffle(pool).slice(0,3)])
 }
 function cardQuestion(id,pool,listening=false){
  const c=get(id)
  return {id,prompt:listening?'Nghe và chọn nghĩa':c.face,correct:c.answer,
   options:pool.map(get).filter(x=>x.face!==c.face&&(!listening||x.audio!==c.audio)).map(x=>x.answer),
   explain:c.face+' · '+c.answer,audio:listening?c.audio:null}
 }
 function recordQuestion(q,ok,choice){
  if(q.id)L.record(q.id,q.audio?'listen':'read',ok,'Đã chọn '+choice)
 }
 function miniQuiz(title,questions,up,kind,key){
  let at=0,score=0
  const missed=[]
  function run(){
   const q=questions[at]
   if(!q){
    if(score>=Math.ceil(questions.length*.8)){state.done[key]=true;(state.days[L.day()]??={count:0,hits:0})[kind]=true;save()}
    page('Kết quả',up,()=>note(title+' · '+score+'/'+questions.length)+
     (missed.length?mainBtn('Ôn câu sai',()=>miniQuiz(title,missed,up,kind,key)):mainBtn('Hoàn tất',up))+
     missed.map(m=>'<p>'+esc(m.prompt)+' · '+esc(m.correct)+'</p>').join(''))
    return
   }
   let locked=false
   page(title,up,()=>`<small>${at+1} / ${questions.length}</small><h3>${esc(q.prompt)}</h3>
    ${q.id&&q.audio?listen(q.audio):''}<div class="hub-choices">${options(q).map(x=>btn(esc(x),b=>{
     if(locked)return
     locked=true
     const ok=x===q.correct
     for(const el of b.parentElement.children){el.disabled=true;if(el.textContent===q.correct)el.classList.add('mint')}
     if(!ok){b.classList.add('rose');missed.push(q)}else score++
     recordQuestion(q,ok,x)
     if(!q.id)saveDay(ok,key+'-'+at,'practice')
     else{const day=state.days[L.day()]??={count:0,hits:0};day.count++;if(ok)day.hits++;save()}
     at++
     show(note((ok?'Đúng rồi! ':'Đáp án · '+q.correct+' · ')+esc(q.explain||''))+(q.audio?listen(q.audio):'')+mainBtn(at===questions.length?'Kết quả':'Tiếp theo',run))
    })).join('')}</div>${feedback}`)
  }
  run()
 }
 function readMenu(){
  page('Đọc hiểu',practiceMenu,()=>stories.map((s,i)=>row(state.done['r'+i]?'✓':i+1,s.title,'2 câu hỏi · '+s.tokens.length+' phần',()=>story(i))).join('')+wide('Từ đã lưu',savedWords))
 }
 function story(i){
  const s=stories[i]
  page(s.title,readMenu,()=>'<p>Chạm vào một từ để tra nghĩa. Hãy thử trả lời trước khi mở bản dịch.</p><div class="passage">'+s.tokens.map(([w,v],j)=>v?btn(jp(w),()=>{
   const key=i+'-'+j
   function paint(){
    area.querySelector('.lookup').innerHTML=note(jp(w)+' · '+v.replaceAll('_',' '))+wide(state.saved[key]?'Bỏ lưu':'★ Lưu từ',()=>{
     if(state.saved[key])delete state.saved[key];else state.saved[key]=true
     save();paint()
    })
   }
   paint()
  }):w).join('')+'</div><div class="lookup"></div>'+listen(s.text)+'<details class="hub-panel"><summary>Dịch cả đoạn</summary>'+s.vi+'</details>'+
  mainBtn('Trả lời câu hỏi',()=>miniQuiz(s.title,s.questions.map(([prompt,correct,...opts])=>({prompt,correct,options:opts,explain:s.vi})),()=>story(i),'reading','r'+i)))
 }
 function savedWords(){
  page('Từ đã lưu',practiceMenu,()=>Object.keys(state.saved).map(key=>{
   const [i,j]=key.split('-').map(Number),s=stories[i],token=s?.tokens[j]
   return token?row(jp(token[0]),token[1]||'',s.title,()=>story(i)):''
  }).join('')||note('Chạm vào một từ trong bài đọc rồi chọn Lưu từ.')+mainBtn('Mở bài đọc',readMenu))
 }
 function dialogs(){
  page('Phản xạ hội thoại',practiceMenu,()=>scenarios.map(([title],i)=>row(state.done['s'+i+'-1']?'✓':i+1,title,'Nghe và chọn lời đáp',()=>scenario(i))).join('')+wide('Đóng vai và thu âm',talks))
 }
 function scenario(i,turn=0){
  const lines=scenarios[i],k=1+turn*4,correct=lines[k+2]
  const pool=scenarios.filter((_,j)=>j!==i).map(s=>s[k+2])
  const opts=shuffle([correct,...shuffle(pool).slice(0,2)])
  let answered=false
  page(lines[0],dialogs,()=>`<small>Lượt ${turn+1} / 2</small>${turn?note('Bạn · '+jp(lines[3])):''}
   <div class="hub-panel jp-model">${jp(lines[k])}？</div>${listen(lines[k])}
   <details><summary>Xem nghĩa câu hỏi</summary>${lines[k+1]}</details><h3>Bạn đáp thế nào?</h3>
   ${opts.map(x=>wide(jp(x),b=>{
    if(answered||b.disabled)return
    answered=x===correct
    saveDay(answered,'s'+i+'-'+turn,'talk')
    b.disabled=true
    b.classList.add(answered?'mint':'rose')
    if(!answered){
     const other=scenarios.find(s=>s[k+2]===x)
     show('<p class="hub-bad">Bạn vừa nói “'+other[k+3]+'” Hãy thử lại cho đúng tình huống.</p>')
     return
    }
    show(note(lines[k+3])+listen(correct)+(turn?'<h3>'+jp(lines[9])+'</h3>'+lines[10]+wide('Nghe người đối diện',()=>speakClip(lines[9]))+mainBtn('Tình huống tiếp theo',()=>scenario((i+1)%scenarios.length)):mainBtn('Tiếp tục',()=>scenario(i,1))))
    speakClip(correct)
   })).join('')}${feedback}`)
 }
 function dictation(){
  page('Nghe chép chính tả',practiceMenu,()=>['Nghe và chọn từ','Điền chữ còn thiếu','Ghép câu vừa nghe','Gõ toàn bộ câu'].map((label,i)=>row(i+1,label,i<2?'Từ vựng':'Câu ngắn',()=>dictate(i))).join('')+note('Ở mức 4, gõ đúng trợ từ は, を, へ theo chính tả. Có thể dùng bàn phím của máy.'))
 }
 function dictate(level){
  const word=level<2
  const id=word?shuffle(groups.words.filter(k=>get(k).face.length>=2))[0]:null
  const g=word?null:shuffle(grammar.filter(g=>!/[ァ-ンー]/.test(g.text)))[0]
  const text=word?get(id).face:g.text
  const at=Math.floor(Math.random()*text.length)
  const answer=level===1?text[at]:text
  const letters='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゃゅょっ'
  let locked=false
  function check(value){
   if(locked)return
   const normalized=value.normalize('NFKC').replace(/[\s。、！？!?.,]/g,'')
   if(!normalized)return show(note('Hãy nhập câu trả lời.'))
   locked=true
   const ok=normalized===answer
   if(word)L.record(id,'listen',ok,'Đã nhập '+normalized.slice(0,80))
   else saveDay(ok,'d'+level+'-'+text,'talk')
   show(`<div class="${ok?'hub-good':'hub-bad'}">${ok?'Đúng rồi!':'Đáp án'} · ${jp(text)}<br>${word?get(id).answer:g.vi}</div>`+mainBtn('Nghe câu tiếp',()=>dictate(level)))
  }
  const tokens=level===2?shuffle(g.parts):[...letters]
  page('Chính tả · Mức '+(level+1),dictation,()=>{
   const head=listen(text)
   if(!level)return head+'<div class="hub-choices">'+shuffle([text,...shuffle([...new Set(words.map(w=>w[0]))].filter(w=>w!==text)).slice(0,3)]).map(w=>btn(jp(w),()=>check(w))).join('')+'</div>'+feedback
   return head+(level===1?'<h3>'+jp(text.slice(0,at)+'＿'+text.slice(at+1))+'</h3>':'')+
    '<input class="entry" lang="ja" aria-label="Câu trả lời" maxlength="90" autocomplete="off" placeholder="Nhập tiếng Nhật">'+
    buttons(btn('Xóa',()=>{const input=area.querySelector('input');input.value=input.value.slice(0,-1)}),btn('Chấm bài',()=>check(area.querySelector('input').value),'picked'))+feedback+
    '<div class="tokens '+(level===2?'':'keyboard')+'">'+tokens.map(t=>btn(jp(t),()=>{const input=area.querySelector('input');if(!locked&&input.value.length<90)input.value+=t})).join('')+'</div>'
  })
  speakClip(text)
 }
 function intro(){
  const labels=[['Việt Nam','Nhật Bản','Hàn Quốc','Trung Quốc','Mỹ'],['Học sinh','Lập trình viên','Nhân viên công ty','Giáo viên','Kỹ sư','Sinh viên'],['TP.HCM','Hà Nội','Đà Nẵng','Tokyo','Osaka'],['Chơi game','Đọc sách','Du lịch','Bóng đá','Âm nhạc','Nấu ăn']]
  const alias=['Nam','An','Mai','Linh','Minh','Hải','Lan','Yuki','Hoa','Hùng']
  const data=Array.isArray(state.profile)?state.profile:['ナム',22,0,1,0,0]
  page('Tự giới thiệu',practiceMenu,()=>`<p>Gõ tên mẫu như Nam, An, Mai, Linh hoặc nhập kana. Tên mẫu có sẵn âm thanh ngoại tuyến. Tên khác dùng giọng Nhật của thiết bị nếu có.</p>
   <label>Tên<input class="entry" maxlength="24" list="names" value="${esc(data[0])}"></label>
   <datalist id="names">${samples.map((n,i)=>'<option value="'+alias[i]+'">'+n+'</option>').join('')}</datalist>
   <label>Tuổi (1–100)<input class="entry" type="number" min="1" max="100" value="${esc(data[1])}"></label>
   ${profile.map(([label,...items],i)=>'<label>'+label+'<select class="entry">'+items.map((s,j)=>'<option '+(data[i+2]===j?'selected':'')+'>'+labels[i][j]+' · '+s+'</option>').join('')+'</select></label>').join('')}
   ${mainBtn('Tạo bài của tôi',()=>{
    const [input,age]=[...area.querySelectorAll('input')].map(x=>x.value.trim())
    const name=samples[alias.findIndex(n=>n.toLowerCase()===input.toLowerCase())]||input.normalize('NFKC')
    if(!/^[ぁ-んァ-ヶー・]{1,24}$/.test(name)||!Number.isInteger(+age)||age<1||age>100)return show(note('Nhập tên bằng kana và tuổi từ 1 đến 100.'))
    state.profile=[name,+age,...[...area.querySelectorAll('select')].map(s=>s.selectedIndex)];save();personalSpeech()
   })}${feedback}${wide('Xóa thông tin',()=>{delete state.profile;save();intro()})}`)
 }
 function personalSpeech(hidden=false){
  const [name,age,...indices]=state.profile
  const [country,job,city,hobby]=profile.map((p,i)=>p[indices[i]+1])
  const lines=['はじめまして',name+'です',country+'です',japaneseNumbers.read(age,true).kana,job+'です',city+'にすんでいます','しゅみは'+hobby+'です','よろしくおねがいします']
  const hints=['Chào lần đầu','Tên','Quốc tịch','Tuổi','Công việc','Nơi ở','Sở thích','Lời kết']
  let running=false
  function stop(){running=false;stopSound();window.speechSynthesis?.cancel()}
  function playLine(i,all=false){
   if(!soundEnabled){area.querySelector('.hub-status').textContent='Bật âm thanh trong Cài đặt để nghe.';return}
   if(i===lines.length||!box.open||document.hidden){stop();return}
   const next=()=>{if(all&&running)playLine(i+1,true)}
   if(i===1&&!samples.includes(name)){
    if(!window.speechSynthesis){area.querySelector('.hub-status').textContent='Tên tùy chỉnh cần giọng Nhật của máy. Bạn hãy tự nói tên.';next();return}
    const utterance=new SpeechSynthesisUtterance(lines[i])
    utterance.lang='ja-JP';utterance.rate=.8
    utterance.onend=next;utterance.onerror=()=>{area.querySelector('.hub-status').textContent='Không đọc được tên. Thử chọn tên mẫu.';next()}
    window.speechSynthesis.speak(utterance)
   }else if(i===3)speakClip(lines[i],false,()=>speakClip('です',false,next))
   else speakClip(lines[i],false,next)
  }
  page('Bài giới thiệu của tôi',intro,()=>buttons(btn('Nghe cả bài',()=>{stop();running=true;playLine(0,true)}),btn('Dừng',stop))+
   status+lines.map((s,i)=>row(i+1,hidden?hints[i]:jp(s+(i===3?'です':'')+'。'),hidden?'Chạm để nghe':hints[i],()=>{stop();playLine(i)})).join('')+
   mainBtn(hidden?'Hiện bài mẫu':'Ẩn bài để tự nói',()=>personalSpeech(!hidden))+voice.markup())
  voice.bind(area)
  cleanup(stop)
 }

 function tests(){
  refreshAcademy()
  page('Kiểm tra',home,()=>resumeTest()+
   (state.exam?mainBtn('Tiếp tục · '+esc(state.exam.label),()=>runExam(state.exam))+row('5','Kiểm tra nhanh','5 câu · Khoảng 3 phút',()=>exam('daily')):
    btn('<span><b>Kiểm tra nhanh</b><small>5 câu · Khoảng 3 phút</small></span>'+icon('arrow'),()=>exam('daily'),'quick-exam'))+
   groupTitle('Chọn dạng câu hỏi')+shortcuts([
    ['あ','Đọc chữ',()=>openTestSetup(0),'Chọn cách đọc'],
    ['headset','Nghe chọn chữ',()=>openTestSetup(1),'Nghe và chọn chữ'],
    ['pen','Viết có chấm',()=>openTestSetup(2),'Viết và chấm'],
    ['swap','Ghép chữ',openMatching,'Hiragana ↔ Katakana'],
    ['select','Chọn Kana',openRomanQuiz,'Nhìn Romaji và chọn chữ'],
    ['keyboard','Nhập Romaji',openTypingQuiz,'Nhìn chữ và gõ cách đọc']
   ])+groupTitle('Đánh giá')+
   category('chart','Trình độ và tiến bộ','',row('初','Kiểm tra đầu vào','12 câu để tìm điểm bắt đầu',()=>exam('placement'))+
   coach.nine.top(3)+coach.eight.testTop())+
   category('quiz','Đề thi thử','N5 và N4 · Luyện có tính giờ',
    row('時','Thi thử theo giờ','N5 và N4 · Chữa từng câu',coach.eleven.exam)+
    row('N5','Thi thử N5','3 phần có đồng hồ · 90 phút',()=>exam('n5')))+coach.ten.testMenu()+
   (state.history.length?category('slow','Lịch sử gần đây','Xem kết quả các bài đã làm',state.history.slice(0,10).map(h=>'<p>'+esc(h.label)+' · '+h.score+'/'+h.size+' · '+esc(h.date)+'</p>').join('')):''))
 }
 function exam(kind){
  const label={placement:'Đầu vào',daily:'Kiểm tra nhanh',n5:'Thi thử N5'}[kind]
  const size=kind==='daily'?5:kind==='placement'?12:55
  page(label,tests,()=>`<section class="brief13">
   <div class="exam-cover"><b>${size} câu hỏi</b><small>${kind==='daily'?'Khoảng 3 phút':kind==='placement'?'Tìm điểm bắt đầu':'90 phút'}</small></div>
   <h3>${kind==='daily'?'Chữ cái, từ vựng và ngữ pháp':kind==='placement'?'Đánh giá trình độ':'Cấu trúc đề thi'}</h3>`+note(kind==='n5'?'Đề tự luyện gồm 20 câu từ vựng (20 phút), 20 câu ngữ pháp và đọc hiểu (40 phút), 15 câu nghe (30 phút). Điểm là số câu đúng. Đồng hồ vẫn chạy khi rời bài.':'Chọn một đáp án cho mỗi câu. Bạn có thể xem giải thích sau khi nộp.')+
   (state.exam?'<p>Bắt đầu bài mới sẽ thay thế bài đang làm dở.</p>':'')+mainBtn('Bắt đầu',()=>{
    const cards=(pool,n,sound=false)=>shuffle(pool).slice(0,n).map(id=>cardQuestion(id,pool,sound))
    // Only use gap exercises with hand-selected distractors.
    const gaps={
     1:[3,'です','でした','はありません'],3:[3,'を','で','へ'],4:[1,'を','の','へ'],
     5:[3,'の','へ','と'],7:[1,'を','の','が'],9:[1,'を','の','へ'],
     10:[1,'を','へ','が'],11:[1,'を','の','へ'],13:[3,'を','で','の'],
     14:[4,'あります','します','いきます'],16:[3,'たべます','たべません','のみました'],
     17:[2,'はたらきます','はたらきました','はたらきません'],
     19:[2,'あつい','あついない','あつかった'],20:[2,'しずか','しずかい','しずかの'],
     21:[2,'さむい','さむくない','さむくなかった'],22:[4,'かく','かきます','かきて'],
     23:[3,'たべる','たべます','たべた'],26:[2,'いくたい','いってたい','いきました'],
     29:[2,'たべる','たべます','たべた'],32:[2,'よみます','よんで','よみたいです']
    }
    const gram=shuffle(grammar.map((g,i)=>{
     const explain=g.text+' · '+g.rule
     if(!gaps[i])return {prompt:g.text,correct:g.vi,options:grammar.map(x=>x.vi),explain}
     const [k,...options]=gaps[i]
     return {prompt:g.parts.map((p,j)=>j===k?'（　）':p).join('')+' · '+g.vi,correct:g.parts[k],options,explain}
    }))
    const reading=stories.flatMap(s=>s.questions.map(([prompt,correct,...options])=>({prompt:s.text+' · '+prompt,correct,options,explain:s.vi})))
    const parts=kind==='n5'?
     [['Từ vựng',20,[...cards(groups.words.slice(0,500),12),...cards(groups.kanji,8)]],['Ngữ pháp và đọc',40,[...gram.slice(0,12),...shuffle(reading).slice(0,8)]],['Nghe',30,[...cards(groups.words.slice(0,500),10,true),...cards(groups.dialog,5,true)]]]:
     [[label,0,kind==='daily'?[...cards(groups.hiragana,1),...cards(groups.words,2),...gram.slice(0,2)]:[...cards(groups.hiragana.slice(0,46),4),...cards(groups.kata,2),...cards(groups.words,2),...gram.slice(0,3),reading[0]]]]
    const questions=parts.flatMap(([section,minutes,qs],part)=>qs.map(q=>({...q,options:options(q),section,part,minutes})))
    const e={kind,label,questions,at:0,answers:[],until:Date.now()+parts[0][1]*60000}
    state.exam=e;save();runExam(e)
   })+'</section>')
 }
 function runExam(e){
  const qs=e.questions
  const result=()=>{
   refreshAcademy()
   if(state.exam!==e)return tests()
   const wrong=qs.filter((q,j)=>q.correct!==e.answers[j])
   const score=qs.length-wrong.length
   const label=e.label
   state.history.unshift({label,score,size:qs.length,date:new Date().toLocaleDateString('vi-VN')})
   state.history.length=Math.min(state.history.length,30)
   const suggestion=score<5?0:score<9?1:3
   delete state.exam
   saveDay(true,'exam-'+e.kind,'test')
   const sections=[...new Set(qs.map(q=>q.section))]
   page('Kết quả',tests,()=>'<section class="result13"><h3>'+esc(label)+'</h3>'+resultSummary(score,qs.length)+
    (sections.length>1?sections.map(name=>'<div class="review-line">'+esc(name)+'<b>'+qs.filter((q,j)=>q.section===name&&q.correct===e.answers[j]).length+'/'+qs.filter(q=>q.section===name).length+'</b></div>').join(''):'')+
    (e.kind==='placement'?mainBtn('Áp dụng gợi ý · '+goals[suggestion],()=>{state.goal=suggestion;save();home()}):'')+
    (wrong.length?mainBtn('Luyện lại '+wrong.length+' câu',()=>miniQuiz('Ôn sau kiểm tra',wrong,tests,'test','retest')):'')+
    wide('Về Hôm nay',home)+
    (wrong.length?'<details><summary>Đáp án và giải thích</summary>'+wrong.map(q=>'<article><p>'+esc(q.prompt)+'</p><b>'+esc(q.correct)+'</b><p>'+esc(q.explain)+'</p></article>').join('')+'</details>':'')+'</section>')
  }
  function step(){
   refreshAcademy()
   if(state.exam!==e)return tests()
   while(qs[e.at]?.minutes&&Date.now()>=e.until){
    const part=qs[e.at].part
    while(qs[e.at]?.part===part)e.answers[e.at++]=null
    if(qs[e.at])e.until+=qs[e.at].minutes*60000
    save()
   }
   if(e.at===qs.length){result();return}
   const q=qs[e.at]
   let locked=false
   function answer(value){
    refreshAcademy()
    if(state.exam!==e)return tests()
    if(locked)return
    locked=true
    if(!q.minutes||Date.now()<e.until){
     recordQuestion(q,q.correct===value,value)
     e.answers[e.at++]=value
     // Finishing early starts a full new section. Timeouts instead advance from the old deadline.
     const next=qs[e.at]
     if(next&&next.part!==q.part)e.until=Date.now()+next.minutes*60000
     save()
    }
    step()
   }
   page(e.label,tests,()=>`<section class="exam13"><div class="hub-summary">${q.section===e.label?'Câu':esc(q.section)+' ·'} ${e.at+1}/${qs.length}<b id="countdown"></b></div><progress value="${e.at}" max="${qs.length}"></progress>
   <h3 class="${[...q.prompt].length<4?'short':''}">${esc(q.prompt)}</h3>${q.audio?listen(q.audio):''}<div class="hub-choices">${q.options.map(x=>btn(esc(x),()=>answer(x))).join('')}</div>${wide('Nộp bài sớm',()=>{if(confirm('Nộp ngay? Câu chưa làm sẽ tính sai.'))result()})}</section>`)
   if(q.minutes){
    function tick(){
     refreshAcademy()
     if(state.exam!==e)return
     const t=Math.ceil((e.until-Date.now())/1000)
     if(t<=0){step();return}
     area.querySelector('#countdown').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
    }
    const timer=setInterval(tick,500)
    cleanup(()=>clearInterval(timer));tick()
   }
  }
  step()
 }
 function personal(){
  const total=Object.values(db.days).reduce((n,x)=>n+x.total,0)
  const badges=[['Khởi động',total,1],['Đều đặn',L.streak(),3],['Nhớ mặt chữ',groups.hiragana.slice(0,46).filter(k=>db.cards[k]?.level).length,46],['Ghép câu',grammar.filter((_,i)=>state.done['g'+i]).length,10],['Mọt sách',stories.filter((_,i)=>state.done['r'+i]).length,6],['Thi thử',Number(!!state.done['exam-n5']),1]]
  page('Cá nhân',home,()=>shortcuts([
   ['star','Đã lưu',()=>coach.seven.search(true,personal),'Từ và bài học'],['note','Sổ lỗi sai',()=>notebook('all',false,personal),'Ôn câu sai'],
   ['trend','9 kỹ năng',coach.seven.map,'Xem tiến độ'],['gear','Hiển thị',coach.seven.settings,'Chữ Nhật, tập trung']
  ])+
   groupTitle('Thiết lập')+
   row(icon('target'),'Mục tiêu và giao diện',coach.minutes()+' phút mỗi ngày · Màu nền và cỡ chữ',preferencesPage)+
   row(icon('gear'),'Cài đặt ứng dụng','Âm thanh, cập nhật và bộ thẻ',openSettings)+
   category('flip','Đồng bộ và sao lưu','',row('↻','Đồng bộ tiến độ','Web và Android',progress.settings)+row('↓','Sao lưu và khôi phục','Lưu và chuyển tiến độ học',backup))+
   groupTitle('Hoạt động')+category('book','Nhật ký học tập','',buttons(btn('Sổ tay',coach.ten.notes),btn('Tuần của tôi',coach.ten.report))+row('日','Góc học của tôi','Lịch, tập trung và tài liệu',coach.eleven.desk))+
   category('trend','Tiến độ và huy hiệu',total+' lượt học · '+L.streak()+' ngày liên tiếp',coach.reportLink()+coach.eight.profileTop()+
   row('↗','Tiến độ theo kỹ năng',total+' lượt học',stats)+
   '<details class="fold"><summary>Huy hiệu</summary><div class="hub-tiles">'+badges.map(([title,v,max])=>'<div class="hub-panel">'+(v>=max?'🏅 ':'')+title+'<progress max="'+max+'" value="'+Math.min(max,v)+'"></progress><small>'+v+'/'+max+'</small></div>').join('')+'</div></details>'+
   (L.errors().length?'<h3>Hay nhầm nhất</h3>':'')+L.errors().sort((a,b)=>b.count-a.count).slice(0,5).map(err=>row(err.count,jp(get(err.id).face),L.skillNames[err.skill]+' · '+(err.open?'Cần ôn':'Đã sửa'),()=>drill([err],personal))).join('')+
   grammar.map((g,i)=>[i,state.mistakes['g'+i]||0]).sort((a,b)=>b[1]-a[1]).slice(0,3).filter(x=>x[1]).map(([i,v])=>row(v,grammar[i].title,'Ôn ngữ pháp',()=>assemble(i))).join('')+
   (!L.errors().length?note('Sau mỗi bài, những câu sai sẽ được ghi lại để bạn luyện thêm.'):''))+
   category('gear','Công cụ nâng cao','',coach.nine.top(4)))
 }
 const android=location.href.startsWith('file:///android_asset/')
 function preferencesPage(from){
  const up=typeof from==='function'?from:personal
  coach.ten.modes.up=up
  const picker=(name,label,options,current)=>'<label class="pref-choice">'+label+'<select class="entry" name="'+name+'">'+options.map(([v,t])=>'<option value="'+v+'" '+(v===current?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
  page('Mục tiêu và giao diện',up,()=>
   '<section class="pref13"><h3>Kế hoạch</h3>'+picker('goal','Mục tiêu',goals.map((g,i)=>[i,g]),state.goal)+
   picker('duration','Thời lượng mỗi ngày',durations6.map(t=>[t,t+' phút']),coach.minutes())+
   note('Áp dụng thời lượng mới từ buổi học tiếp theo.')+'</section>'+
   '<details class="fold"><summary>Cách học và phiên âm</summary>'+coach.ten.modes()+'<h3>Phiên âm Romaji</h3>'+
   buttons(...['auto','on','off'].map((k,i)=>btn(['Tự động','Hiện','Ẩn'][i],()=>{state.romaji=k;save();preferencesPage(up)},state.romaji===k?'picked':'','aria-pressed="'+(state.romaji===k)+'"')))+
   (state.romaji==='auto'?note('Tự ẩn phiên âm từ mức '+(state.seven?.hide||2)+'.'):'')+
   '</details><section class="pref13"><h3>Giao diện</h3>'+
   buttons(...['dark','large'].map((k,i)=>btn(['Chế độ tối','Chữ lớn'][i],()=>{state[k]=!state[k];theme();save();preferencesPage(up)},state[k]?'picked':'','aria-pressed="'+!!state[k]+'"')))+
   '</section><details class="fold"><summary>Nhắc học mỗi ngày</summary><label>Giờ nhắc trong Lịch<input class="entry" type="time" value="20:00"></label>'+
   mainBtn('Thêm vào lịch',calendar)+(android?buttons(btn('Nhắc khi đến hạn',()=>{
    const t=area.querySelector('[type=time]').value
    if(t){const [h,m]=t.split(':').map(Number);location.href='hiragana://reminder?minute='+(h*60+m)}
   }),btn('Tắt nhắc ôn',()=>location.href='hiragana://reminder?minute=-1'))+note('Android có thể dời giờ nhắc để tiết kiệm pin.'):
   buttons(btn('Nhắc khi đến hạn',()=>window.remind15?.(area.querySelector('[type=time]').value||null)),btn('Tắt nhắc ôn',()=>window.remind15?.('')))+note('Web nhắc khi trang đang chạy. Thêm vào lịch để được nhắc cả khi đóng trình duyệt.')+'<output id="remind15" role="status"></output>')+status+'</details>'+
   wide('Kiểm tra đầu vào',()=>exam('placement')))
  area.querySelector('[name=goal]').onchange=e=>{state.goal=Number(e.target.value);save()}
  area.querySelector('[name=duration]').onchange=e=>{state.minutes6=Number(e.target.value);save()}
 }
 function calendar(){
  const time=area.querySelector('input').value
  if(!time)return
  const start=new Date()
  const [h,m]=time.split(':').map(Number)
  start.setHours(h,m,0,0)
  if(start<Date.now())start.setDate(start.getDate()+1)
  const minutes=coach.minutes()
  if(android){location.href='hiragana://calendar?start='+start.getTime()+'&minutes='+minutes;return}
  const stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
  const local=new Date(+start-start.getTimezoneOffset()*60000)
  download('Hiragana.ics','text/calendar',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hiragana//VN//VI','BEGIN:VEVENT','UID:study-'+time.replace(':','')+'@hiragana.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(local).slice(0,-1),'DURATION:PT'+minutes+'M','RRULE:FREQ=DAILY','SUMMARY:Học tiếng Nhật '+minutes+' phút','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Đến giờ học Hiragana','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'))
 }
 function download(name,type,text){
  const link=document.createElement('a')
  link.download=name;link.href=URL.createObjectURL(new Blob([text],{type}))
  document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }

 const keys=[...registeredDecks.map(x=>x.key),'words1','study4','academy5','practiceDay','letterDeck','activeDeck','wordGroup','openToday','motion','autoRead','effects','soundEnabled','theoryChapter','theoryReview','activeQuiz','activeWriting']
 function exportText(){
  const data=Object.fromEntries(keys.map(k=>[k,records.get(k)]))
  data.target9=records.get('target9')
  return JSON.stringify({app:'Hiragana',version:1,data})
 }
 function parseBackup(text){
  const obj=JSON.parse(text)
  if(text.length>3000000||obj?.app!=='Hiragana'||obj.version!==1||!obj.data)throw Error()
  const data=obj.data
  for(const deck of kataDecks)data[deck.key]??=null
  if(data.theoryReview===undefined)data.theoryReview=null
  if(data.theoryReview!==null&&!validTheoryLog(records.parse(data.theoryReview)))throw Error()
  if(data.target9!=null&&!['80','85','90','95'].includes(data.target9))throw Error()
  for(const k of keys)if(data[k]!==null&&typeof data[k]!=='string')throw Error()
  if(!L.valid(records.parse(data.study4)))throw Error()
  const unique=(a,check)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(check)
  const deckSize=key=>key===blendKey?blendDecks.at(-1).cards.length:key==='words1'?words.length:registeredDecks.find(d=>d.key===key)?.cards.length
  if(data.practiceDay!==null){
   const d=records.parse(data.practiceDay)
   if(typeof d?.date!=='string'||!unique(d.cards,id=>dailyIds.has(id)))throw Error()
  }
  if(data.activeQuiz!==null){
   const q=records.parse(data.activeQuiz),size=deckSize(q?.key)
   const mixed=q?.groups===undefined?null:matchPool(q.groups,q.key,q.direction)
   if(!q||!validMatchRound(q,mixed)||q.key===blendKey&&!mixed||q.direction&&data.activeWriting!==null)throw Error()
   if(q?.groups!==undefined&&(!mixed||!q.direction&&q.q?.length!==(q.fullQuiz?mixed.length:Math.min(10,mixed.length))))throw Error()
   const allowed=id=>natural(id)&&id<size&&(!mixed||mixed.includes(id))
   const choices=isRowQuiz(q.groups)?optionPool(mixed,q.groups,q.key,q.q?.[q.step]):null
   if(!size||!unique(q.q,allowed)||!natural(q.step)||q.step>=q.q.length||
      (!typingQuiz(q.direction)&&(!unique(q.options,choices?id=>choices.includes(id):allowed)||q.options.length!==4||!q.options.includes(q.q[q.step])||
      (q.choice!==null&&!q.options.includes(q.choice))))||!natural(q.score)||q.score>q.step+Number(q.choice===q.q[q.step]))throw Error()
  }
  if(data.activeWriting!==null){
   const w=records.parse(data.activeWriting)
   if(!deckSize(w?.key)||!natural(w.id)||!natural(w.source)||data.activeWriting.length>250000)throw Error()
   const family=decksFor(w.key==='words1'?data.letterDeck:w.key)
   const kana=family[w.source]?.cards
   const mixed=w.groups===undefined?null:mixedPool(w.groups,w.key)
   if(w.key===blendKey&&(!mixed||w.source!==family.length-1||records.parse(data.activeQuiz)?.key!==blendKey))throw Error()
   if(w.groups!==undefined&&(!mixed||JSON.stringify(w.groups)!==JSON.stringify(records.parse(data.activeQuiz)?.groups)))throw Error()
   const pool=mixed&&w.source===(w.key==='words1'?wordOffset:family.length-1)?mixed:kana?kana.map((_,i)=>i):groupIds[w.source-wordOffset]
   if(!pool?.includes(w.id)||!unique(w.order,id=>pool.includes(id))||!w.order.includes(w.id)||
      w.order.length!==(w.penFull===false?Math.min(10,pool.length):pool.length)||
      !validInk(w,(kana||words)[w.id][0].length))throw Error()
  }
  if(data.academy5){
   const a=records.parse(data.academy5)
   if(!valid(a))throw Error()
  }
  for(const deck of [...registeredDecks,{key:'words1',cards:words}]){
   if(!data[deck.key])continue
   const s=JSON.parse(data[deck.key]),size=deck.cards.length
   if(!natural(s.pos)||s.pos>=Math.max(1,s.deck.length)||s.known.length+s.deck.length!==size||![s.known,s.deck,s.stars].every(a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<size))||new Set([...s.known,...s.deck]).size!==size)throw Error()
  }
  return data
 }
 function importText(text,forceMerge=false){
  const output=area.querySelector('.hub-status')
  if(!box.open||!area.querySelector('#restore-file'))return
  try{
   let data=parseBackup(text)
   const merge=forceMerge===true||area.querySelector('#merge8')?.checked
   if(merge){
    const local=parseBackup(exportText())
    const here=JSON.parse(local.study4),there=JSON.parse(data.study4)
    let conflicts=0
    for(const [id,c] of Object.entries(there.cards))for(const [skill,p] of Object.entries(c.practice||{})){
     const old=here.cards[id]?.practice?.[skill]
     if(old&&JSON.stringify(old)!==JSON.stringify(p))conflicts++
    }
    if(conflicts&&!confirm(conflicts+' kỹ năng khác nhau giữa hai máy. Ưu tiên lần ôn mới hơn, sau đó số lượt cao hơn. Nếu bằng nhau, giữ máy này. Tiếp tục?'))return
    const combined=mergeEight(local,data)
    const log=records.parse(local.theoryReview)||{}
    for(const [key,x] of Object.entries(records.parse(data.theoryReview)||{})){
     const prev=log[key]
     if(!prev||prev.day<x.day||prev.day===x.day&&prev.level<x.level)log[key]=x
    }
    combined.theoryReview=JSON.stringify(log)
    data=parseBackup(JSON.stringify({app:'Hiragana',version:1,data:combined}))
   }
   if(!confirm(merge?'Ghép kỹ năng, thẻ cá nhân và nhật ký từ bản sao?':'Thay tiến độ trên máy bằng bản sao đã chọn?'))return
   const changes=new Map()
   if(data.target9&&!merge)changes.set('target9',data.target9)
   for(const k of keys){
    changes.set(k,data[k])
    if(['study4','academy5','words1','practiceDay','theoryReview',...registeredDecks.map(d=>d.key)].includes(k))changes.set(k+'.backup',data[k])
   }
   const old=[...changes.keys()].map(k=>[k,localStorage.getItem(k)])
   const put=([k,v])=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
   try{changes.forEach((v,k)=>put([k,v]))}
   catch(e){for(const k of changes.keys())localStorage.removeItem(k);old.forEach(put);throw e}
   L.refresh()
   location.reload()
  }catch{output.textContent='Không thể khôi phục. Kiểm tra tệp sao lưu và dung lượng còn trống.'}
 }
 function backup(){
  page('Sao lưu tiến độ',personal,()=>note('Tệp chứa tiến độ, nhật ký, thẻ tự tạo, mục tiêu và thông tin tự giới thiệu của bạn. Hãy giữ tệp ở nơi riêng tư. Không kèm bản ghi âm.')+
   wide('Đồng bộ tự động giữa Web và App',progress.settings)+cloud10({area,btn,note,exportText,parseBackup,importText})+coach.eight.syncLink()+mainBtn('Xuất bản sao',()=>{
    if(android)location.href='hiragana://export'
    else download('Hiragana.json','application/json',exportText())
   })+wide('Chọn tệp khôi phục',()=>{
    if(android)location.href='hiragana://import'
    else area.querySelector('#restore-file').click()
   })+'<input id="restore-file" type="file" accept=".json,application/json" hidden>'+status)
  coach.seven.history()
  area.querySelector('#restore-file').onchange=async e=>{
   const f=e.target.files[0]
   if(!f)return
   try{importText(f.size<=6000000?await f.text():'')}catch{importText('')}
   e.target.value=''
  }
 }
 const progress=progressSync({area,box,page,personal,wide,mainBtn,note,esc,exportText,parseBackup,refresh(){
  L.refresh();refreshAcademy()
  const i=tabNames.indexOf(area.dataset.view)
  if(i>=0)tabActions[i]()
 }})
 return {progress,coach,today,syncTabs,syncDeck,backFromDeck,enterTest,detail,reveal,chapters,learn,practiceMenu,tests,personal,preferencesPage,lookup,grammarPage,topicPage,assemble,scenario,dictate,story,intro,exam,exportText,parseBackup,importText,backup}
}
