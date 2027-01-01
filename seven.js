function validSeven(x){
 const num=n=>Number.isSafeInteger(n)&&n>=0
 return x===undefined||!!x&&[90,100,120,140].includes(x.size)&&[1,2,3,4,5].includes(x.hide)&&
 typeof x.ruby==='boolean'&&Array.isArray(x.stars)&&x.stars.every(k=>typeof k==='string'&&k.length<120)&&
 Array.isArray(x.events)&&x.events.length<=3000&&x.events.every(t=>Array.isArray(t)&&num(t[0])&&typeof t[1]==='string'&&t[1].length<500&&typeof t[2]==='boolean'&&typeof t[3]==='string')&&
 num(x.stage)&&x.stage<12&&num(x.book)&&x.book<50&&num(x.line)&&x.line<2
}
function makeSeven(ctx){
 const {area,box,L,btn,row,mainBtn,jp,esc,page,home,drill,state,save,saveDay,buttons,note,wide,status,feedback,show,cleanup,personal,learn,practiceMenu,tests}=ctx
 const {get,groups:G,day,db}=L
 const data=()=>state().seven??={stage:0,book:0,line:0,size:100,ruby:true,hide:2,stars:[],events:[]}
 const coach=()=>campus.academy.coach
 const all=(xs,f)=>xs.map(f).join('')
 const panel=t=>'<div class="hub-panel">'+t+'</div>'
 const strip=(...xs)=>'<div class="strip7">'+xs.join('')+'</div>'
 const tile=(label,fn)=>btn(label,()=>fn(),'tile7')
 const field=(name='Nhập tiếng Nhật')=>'<input class="entry input7" autocomplete="off" maxlength="120" placeholder="'+name+'" aria-label="'+name+'">'
 const input=()=>area.querySelector('.input7')
 const clean=t=>t.normalize('NFKC').replace(/[\s、。！？.!?]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 const glyph=id=>data().ruby&&id.startsWith('j')?'<ruby lang="ja">'+esc(get(id).face)+'<rt>'+esc(get(id).audio)+'</rt></ruby>':jp(get(id).face)
 const track=(k,ok,kind)=>{const log=data().events;log.push([day(),k,ok,kind]);if(log.length>3000)log.shift()}
 const star=(k,changed)=>btn(data().stars.includes(k)?'★ Đã lưu':'☆ Lưu',b=>{
  const s=data().stars,i=s.indexOf(k)
  if(i<0)s.push(k);else s.splice(i,1)
  b.textContent=i<0?'★ Đã lưu':'☆ Lưu';save();changed?.()
 },'tile7')
 const stages=[
 ['Phát âm','Đọc đều năm âm a, i, u, e, o. Nghe rồi nhắc lại từng nhịp.',G.hiragana.slice(0,5)],
 ['46 chữ Hiragana','Mỗi hàng đổi phụ âm. Đọc か・き・く・け・こ rồi che phiên âm.',G.hiragana.slice(0,46)],
 ['Âm đục và âm ghép','Thêm ゛ để đổi か thành が. は thêm ゜ thành ぱ. Đọc きゃ trong một nhịp.',G.hiragana.slice(46,104)],
 ['Trường âm và âm ngắt','おばさん và おばあさん khác độ dài. Với きって, ngừng một nhịp trước て.',G.hiragana.slice(104)],
 ['Katakana','ア có cùng âm với あ. Tìm các từ vay mượn như テレビ và đọc theo nhịp.',G.kata],
 ['Số, tuổi và thời gian','20 tuổi đọc はたち. Ngày mồng một đọc ついたち. Bốn giờ đọc よじ.',[...['a20','w397','n4','a1','a8'],...G.number,...G.age,...G.words.slice(350,400)]],
 ['Từ dùng hằng ngày','Học theo cụm. Nói みずをのみます khi uống nước. Đổi nước thành trà.',G.words],
 ['Câu và trợ từ','は nêu chủ đề, を chỉ đối tượng của hành động. Động từ thường đứng cuối câu.',G.dialog.slice(0,18)],
 ['Động từ và tính từ','よむ → よみます khi nói lịch sự. Với tính từ い, đổi い thành くない để phủ định như たかくない.',G.words.slice(400,490)],
 ['100 Kanji','Nhớ hình, cách đọc trong từ và nghĩa. 山 đọc やま khi đứng riêng với nghĩa núi.',G.kanji],
 ['Hội thoại và đọc hiểu','Nghe cả câu, tìm người và hành động rồi trả lời bằng lời của mình.',G.dialog],
 ['Ôn N5','Đọc câu hỏi trước. Khi nghe, chú ý giờ, giá và từ phủ định như ません.',[...G.kanji,...G.dialog,...G.words]]]
 const current=()=>{
  let i=data().stage

  return i
 }
 const stageTitle=(i=current())=>stages[i][0]
 const path=()=>stages.slice(current()).flatMap(x=>x[2])
 const pool=()=>stages[current()][2]
 const roadmap=()=>page('12 chặng học',learn,()=>note('Có thể chọn bất kỳ chặng nào. Đúng ít nhất 80% và ôn đủ độ phủ để chuyển chặng.')+all(stages,([t,,ids],i)=>row(state().done['stage'+i]?'✓':i+1,t,(i===current()?'Đang học · ':'')+new Set(ids).size+' mục',()=>stage(i)))+wide('Toàn bộ '+L.plan.length+' bài',()=>ctx.route(roadmap)))
 function stage(i){
  const [title,tip,list]=stages[i],ids=[...new Set(list)]
  const grammarStage=i===7||i===8
  const bank=grammarStage?course5.grammar.map((_,j)=>'g'+j).slice(i===7?0:8,i===7?8:36):ids
  const mastered=id=>id.startsWith('g')?!!(state().done[id]||state().done['c'+id]):(db.cards[id]?.practice?.read?.step||0)>=2
  const coverage=()=>bank.filter(mastered).length
  const needed=Math.ceil(bank.length*.8)
  const sample=shuffle(ids).sort((a,b)=>Number(mastered(a))-Number(mastered(b))).slice(0,5),up=()=>stage(i)
  const examItems=shuffle(bank).sort((a,b)=>Number(mastered(a))-Number(mastered(b))).slice(0,10)
  const train=(set,skill)=>drill(set.map(id=>({id,skill})),up)
  const lessons=L.plan.flatMap((p,n)=>p.items.some(id=>ids.includes(id))?[n]:[])
  page(title,roadmap,()=>panel(tip+note('Đủ điều kiện · '+coverage()+' / '+needed+' mục cần đạt. '+(grammarStage?'Tự trả lời đúng từng mẫu.':'Nhớ đúng khi đọc ở hai kỳ ôn khác nhau.')))+all(sample.slice(0,2),id=>panel(glyph(id)+' · '+esc(get(id).answer)+ctx.audio(id)))+
   strip(tile('Học có mẫu',()=>train(sample,'self')),tile('Tự nhớ',()=>train(sample,'read')),tile('Nghe',()=>train(sample,'listen')))+
   (i===11?wide('Thi thử N5',()=>ctx.exam('n5')):i===10?wide('Đọc và nói',books):[7,8].includes(i)?wide('Mẫu câu',()=>ctx.grammarPage(i===7?0:8)):i===5?wide('Giờ và ngày',()=>campus.academy.topicPage(0)):'')+
   mainBtn('Kiểm tra chặng',()=>quiz(examItems,up,score=>{
    const pass=score>=examItems.length*.8&&coverage()>=needed
    saveDay(pass,'stage'+i,'stage')
    if(pass&&i===current()){data().stage=Math.min(i+1,11);save()}
    return pass?'Đã đạt chặng này.':'Cần đúng 80% và đủ độ phủ. Hiện đạt '+coverage()+' / '+needed+' mục.'
   }))+wide('Ôn mục yếu',()=>train(ids.sort((a,b)=>(db.cards[a]?.level||0)-(db.cards[b]?.level||0)).slice(0,5),'read'))+
   wide('Chọn chặng này cho Hôm nay',()=>{data().stage=i;state().goal=0;save();home()})+
   '<details><summary>'+lessons.length+' bài liên quan</summary>'+all(lessons,n=>wide(L.plan[n].title,()=>ctx.lesson(n)))+'</details>')
 }
 function quiz(ids,up,finish){
  let at=0,score=0
  function next(){
   if(at===ids.length){const message=finish(score);return page('Kết quả',up,()=>panel(score+' / '+ids.length+' · Điểm luyện tập nội bộ'+(typeof message==='string'?note(message):''))+mainBtn('Quay lại',up))}
   const id=ids[at],g=id.startsWith('g')?course5.grammar[+id.slice(1)]:null
   const c=g?{face:g.text,answer:g.vi}:get(id)
   const others=g?shuffle(course5.grammar).map(x=>x.vi):shuffle(G[c.group]).filter(k=>get(k).face!==c.face).map(k=>get(k).answer)
   const options=[...new Set([c.answer,...others])].slice(0,4)
   page('Câu '+(at+1)+' / '+ids.length,up,()=>panel(jp(c.face))+all(shuffle(options),v=>wide(esc(v),()=>{
    area.querySelectorAll('.hub-wide').forEach(b=>b.disabled=true)
    const ok=v===c.answer
    if(ok)score++
    if(g)saveDay(ok,id,'grammar')
    else L.record(id,'read',ok,v)
    at++
    show(panel((ok?'Đúng · ':'Xem lại · ')+jp(c.face)+' · '+esc(c.answer)+(g?note(g.rule):''))+mainBtn('Tiếp tục',next))
   }))+feedback)
  }
  next()
 }
 function classify(id,skill,wrong=''){
  const c=get(id),pair=L.contrasts.find(([s])=>s.includes(c.face))
  if(skill==='write')return /thứ tự|hướng/i.test(wrong)?'Thứ tự và hướng nét':/thiếu|thừa|số nét/i.test(wrong)?'Số nét':'Hình chữ'
  if(c.audio.includes('っ'))return 'Âm ngắt'
  if(/([あいうえお])\1|おう|こう|きゅう|ょう|ー/.test(c.audio))return 'Âm dài'
  return pair?'Chữ dễ nhầm':skill==='listen'?'Nghe':c.group==='words'?'Nghĩa của từ':L.skillNames[skill]
 }
 function explain(id,skill,wrong){
  const c=get(id),kind=classify(id,skill,wrong)
  return note(kind+' · '+esc(L.contrasts.find(([s])=>s.includes(c.face))?.[1]||({'Âm ngắt':'Dừng một nhịp ở っ.','Âm dài':'Giữ nguyên âm thêm một nhịp.'}[kind])||(skill==='write'?wrong:c.detail)||c.audio))
 }
 function mistakes(){
  const groups={}
  for(const t of L.errors().filter(e=>e.open))(groups[classify(t.id,t.skill,t.wrong)]??=[]).push(t)
  const grammar=course5.grammar.flatMap((g,i)=>['g'+i,'cg'+i].some(k=>{
   const events=data().events.filter(e=>e[1]==='g'+i||e[1]==='cg'+i),last=events.findLastIndex(e=>!e[2])
   return state().mistakes[k]&&new Set(events.slice(last+1).filter(e=>e[2]).map(e=>e[0])).size<2
  })?[i]:[])
  page('Sửa lỗi theo nhóm',practiceMenu,()=>note('Tự nhớ đúng vào hai ngày khác nhau để khép lỗi. Dùng mẫu chưa tính.')+
   all(Object.entries(groups),([kind,ts])=>wide(kind+' · '+ts.length+' mục · '+ts.filter(t=>t.recall!=null).length+' đã đúng một ngày',()=>drill(ts,mistakes)))+
   all(grammar,i=>wide((/[をはにへで]/.test(course5.grammar[i].text)?'Trợ từ':'Cấu trúc câu')+' · '+course5.grammar[i].title,()=>ctx.grammarPage(i)))+
   (!grammar.length&&!Object.keys(groups).length?panel('Chưa có lỗi cần ôn.'):''))
 }

 const android=location.href.startsWith('file:///android_asset/')
 let serial=0,speaking=false
 function stop(){
  serial++;stopSound()
  if(speaking){
   if(android)location.href='hiragana://read'
   else window.speechSynthesis?.cancel()
  }
  speaking=false
 }
 function say(text,rate=1,next,vi=false,second=false){
  stop()
  const ticket=serial
  const message=area.querySelector('.hub-status')
  const finish=ok=>{
   if(ticket!==serial)return
   serial++;speaking=false
   if(message)message.textContent=ok?'':'Không phát được. Kiểm tra giọng '+(vi?'Việt':'Nhật')+' trên máy.'
   if(!document.hidden&&box.open)next?.(ok)
  }
  if(!soundEnabled)toggleSound()
  const card=typeof text==='object'&&text?.id?text:null
  if(card)text=card.audio
  const key=text.replaceAll(' ','').replace(/。$/,'')
  const clip=!vi&&(L.recording(card)||sounds7[key]||pronunciations[key]||academySounds[key]||courseSounds[key]||sixSounds[key]||syllableAudio[key]||numberSounds[key])
  if(clip){
   const player=activeSound=new Audio('data:audio/mpeg;base64,'+clip)
   player.preservesPitch=true;player.playbackRate=rate
   player.onended=()=>finish(true);player.onerror=()=>finish(false)
   player.play().catch(()=>finish(false));return
  }
  speaking=true
  if(android){
   window.spoken7=(id,ok)=>{if(id===ticket)finish(ok)}
   location.href='hiragana://read?id='+ticket+'&lang='+(vi?'vi':'ja')+'&speed='+rate+'&text='+encodeURIComponent(text)
  }else if(window.speechSynthesis){
   const u=new SpeechSynthesisUtterance(text)
   u.lang=vi?'vi-VN':'ja-JP';u.rate=rate
   const voices=speechSynthesis.getVoices()
   const matches=voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===(vi?'vi':'ja'))
   matches.sort((a,b)=>Number(b.localService)-Number(a.localService))
   if(matches.length)u.voice=matches[second&&!vi&&matches.length>1?1:0]
   else if(voices.length)return finish(false)
   u.onend=()=>finish(true);u.onerror=()=>finish(false);speechSynthesis.speak(u)
  }else finish(false)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 const pairs='おおきい ちいさい|たかい ひくい|おもい かるい|ひろい せまい|とおい ちかい|はやい おそい|あたらしい ふるい|つよい よわい|すき きらい|あける しめる|うる かう|かす かりる|あかるい くらい|あつい さむい|うれしい かなしい|あさ よる|きのう あした|いく くる|おきる ねる|おとこ おんな|みぎ ひだり|うえ した'.split('|').map(s=>s.split(' '))
 const word=t=>G.words.find(id=>get(id).face===t)
 function example(id){
  const i=+id.slice(1),{face:w,answer:v}=get(id)
  const match=library7.find(x=>x[1].split(/[ 。]/).includes(w))
  if(match){
   const j=match[1].split('。').findIndex(s=>s.split(' ').includes(w))
   return [match[1].split('。')[j],match[2].split(/(?<=[.?]) /)[j],'Dùng trong bài “'+match[0]+'”.']
  }
  const make=(sentence,vi,tip)=>[sentence.replace('@',w),vi.replace('@',v),tip]
  if(i>=25&&i<50)return make('@ について はなします','Chúng ta nói về @.','について đặt sau chủ đề.')
  if(i>=200&&i<225)return make('@ の なまえ です','Đây là tên của @.','の biểu thị quan hệ sở hữu.')
  if(i>=250&&i<300&&i!==287)return make('@ は どこ です か','@ ở đâu?','は nêu vật muốn tìm.')
  if(i>=300&&i<325)return make('@ について おしえて ください','Hãy cho tôi biết về @.','について đi sau nội dung cần tìm hiểu.')
  if([352,353,354,356,357,358,359,360,361,362,363,364,365,366,367,368,370].includes(i))return make('@ べんきょうします','Tôi học vào thời điểm này — @.','Từ chỉ thời gian tương đối thường không cần に.')
  if(i>=375&&i<400)return make('こたえ は @ です','Đáp án là @.','Đặt số, tuổi hoặc ngày trước です.')
  if(i>=490&&i<=491)return make('これ が @ です','Tôi @ cái này.','Dùng が để đánh dấu điều thích hoặc ghét.')
  if([509,575,620,621,817,821,966,982].includes(i))return make('@ まえ に はなします','Tôi nói chuyện trước khi @.','Đặt động từ dạng từ điển trước まえに.')
  if([616,617].includes(i))return make('これ は @ です','Cái này @.','Dùng tính từ い để tả vị.')
  if([571,574,581,587,609,666].includes(i))return make('@ は どこ です か','@ ở đâu?','どこ hỏi vị trí.')
  if(i<25||i>=100&&i<125)return make('@ が みえます','Có thể nhìn thấy @.','が đánh dấu thứ nhìn thấy.')
  if(i>=50&&i<100)return make('@ の しゃしん です','Đây là ảnh @.','の nối hai danh từ.')
  if(i>=125&&i<175)return make('@ を ください','Cho tôi @.','をください dùng để gọi món hoặc mua hàng.')
  if(i>=175&&i<200)return make('@ の え を かきます','Tôi vẽ hình @.','の bổ nghĩa cho え.')
  if(i>=225&&i<250)return make('@ に なりたい です','Tôi muốn trở thành @.','に なりたい diễn tả nghề mong muốn.')
  if(i>=325&&i<350)return make('@ は どこ です か','@ ở đâu?','は nêu địa điểm muốn hỏi.')
  if(i>=400&&i<450)return make('@ まえ に しらべます','Tôi tìm hiểu trước khi @.','Dùng động từ dạng từ điển trước まえに.')
  if(i>=450&&i<490||i>=808&&i<=813)return make('ほんとうに @ です','Thật sự @.','ほんとうに nhấn mạnh đặc điểm hoặc cảm xúc.')
  if(i>=667&&i<=672)return make('@ かかります','Mất @.','Đặt khoảng thời gian trước かかります.')
  if(i>=637&&i<=639)return make('ねこ が @ います','Có @ mèo.','Đếm động vật nhỏ với ひき, chú ý biến âm.')
  if(i>=643&&i<=645)return make('えんぴつ が @ あります','Có @ bút chì.','Đếm vật dài với ほん, chú ý biến âm.')
  if(i>=950&&i<966)return make('「@」 を つかって ください','Hãy dùng từ “@”.','Tập thay trạng từ, chú ý っ ngắt một nhịp.')
  if([658,659,660,661,662,663,665,690,691,692,693,694,695,696,906,912,919,922,930,935,946,953,954,955,956,957,958,959,960,961,962,963,964,965,972].includes(i))return make('「@」 の いみ を おしえて ください','Hãy giải thích từ “@”.','の liên kết từ cần học với いみ (nghĩa).')
  if(i>=500&&i<950||i>=967)return make('@ について はなします','Tôi nói về @.','について nêu chủ đề muốn nói.')
  return make('「@」 と よみます','Đọc là “'+w+'”, nghĩa là @.','と trích dẫn cách đọc. '+words[i][2]+' · Đọc thành '+[...w].filter(k=>!'ゃゅょ'.includes(k)).length+' nhịp.')
 }
 const gloss={'は':'nêu chủ đề, đọc wa','が':'đánh dấu chủ ngữ','を':'đánh dấu đối tượng, đọc o','に':'đích hoặc thời điểm','で':'nơi hành động diễn ra hoặc phương tiện','の':'nối danh từ','と':'cùng với hoặc trích dẫn','です':'kết câu lịch sự','か':'hỏi','も':'cũng','から':'từ','まで':'đến','ください':'xin hãy','あります':'có, dùng cho đồ vật','います':'có, dùng cho người và động vật','のみます':'uống','たべます':'ăn','いきます':'đi','みます':'xem','よみます':'đọc','します':'làm','かいます':'mua','かきます':'viết hoặc vẽ','について':'về','ほんとうに':'thật sự','なりたい':'muốn trở thành','みえます':'có thể thấy','しらべます':'tra cứu','はなします':'nói','どこ':'đâu','これ':'cái này','あれ':'cái kia','わたし':'tôi','ここ':'ở đây','かかります':'mất thời gian'}
 Object.assign(gloss,Object.fromEntries(`あおい xanh
あかい đỏ
あげました đã tặng
ある có
あるいて đi bộ
あるきたい muốn đi bộ
あるきます đi bộ
いきました đã đi
いしゃ bác sĩ
いそがしかった đã bận
いったら nếu đi
いって đi
いました đã có, đã ở
うえ phía trên
うた bài hát
おきます thức dậy
おくりました đã gửi
おくります gửi
おそく muộn
おちゃ trà
おべんとう cơm hộp
おぼえます ghi nhớ
およぎます bơi
およげます có thể bơi
およげませんでした trước đây chưa biết bơi
おわって kết thúc rồi
おわります kết thúc
おんがく âm nhạc
かいました đã mua
かばん túi
かぶって đội mũ
かよって đi lại thường xuyên
かりました đã mượn
くじ chín giờ
くるま ô tô
くろい đen
けんこう sức khỏe
こえ giọng nói
ことば từ ngữ
ごひゃくえん 500 yên
さき trước
しごと công việc
して làm, dạng て của する
しまいました lỡ làm
じ chữ
じゅうじ mười giờ
じゅっさい mười tuổi
すこし một chút
そこで tại đó
そば mì soba
それから sau đó
たかかった đã đắt
たくさん nhiều
たべて ăn, dạng て
たべました đã ăn
ため vì, để
たんじょうび sinh nhật
だいじょうぶ ổn, được
だして phát ra
ちかくて gần nên
つぎ tiếp theo
つくりました đã làm
つくります làm, nấu
てがみ lá thư
でました đã rời đi
でます ra khỏi
でも nhưng
としょかん thư viện
ともだち bạn bè
とりたい muốn chụp
とりました đã chụp
ななじ bảy giờ
なら nếu là
なります trở thành
にさつ hai quyển
にちようび Chủ nhật
には ở, nhấn mạnh địa điểm
にほん Nhật Bản
にほんご tiếng Nhật
にほんじん người Nhật
にまい hai tấm, hai vé
ねぼう ngủ quên
ので vì, do
のります lên xe hoặc tàu
はしって chạy
はたらきます làm việc
はなしたい muốn nói chuyện
はなしました đã nói
ひっこします chuyển nhà
ふっています đang rơi
まちましょう cùng đợi nhé
まって chờ
みぎ bên phải
みず nước
みませんか cùng xem nhé
もう đã
もって mang theo
やすかった đã rẻ
やすみ ngày nghỉ
やすみます nghỉ
やめて thôi, dừng
よんで đọc
らいげつ tháng sau
りんご táo
ろくじ sáu giờ
わすれました đã quên
つかって sử dụng
え bức tranh
しゃしん ảnh
ために để
きいて nghe
ちがいます khác
いみ ý nghĩa
おしえて chỉ cho, dạy
べんきょうします học`.split('\n').map(s=>[s.split(' ')[0],s.slice(s.indexOf(' ')+1)])))
 const tokens=(s,vi)=>'<div class="tokens7">'+all(s.split(' '),t=>btn(jp(t),()=>{
  const k=t.replace(/[「」]/g,''),id=word(k)
  const out=area.querySelector('.lookup7')
  out.innerHTML=panel(jp(k)+' · '+esc(gloss[k]||get(id)?.answer||'Trong câu này — '+vi)+strip(tile('Nghe',()=>say(k)),id?star(id):star(':'+k),id?tile('Tra từ',()=>coach().wordPage(id)):'',id?tile('Thêm vào bộ',()=>coach().mySets(id)):''))
  out.scrollIntoView({block:'nearest'})
 },'token7'))+'</div>'
 function context(id){
  const [s,vi,tip]=example(id),w=get(id).face
  const opposite=pairs.find(p=>p.includes(w))?.find(t=>t!==w)
  const similar=({あした:'あす',あす:'あした',きょねん:'さくねん',さくねん:'きょねん',ともだち:'ゆうじん',ゆうじん:'ともだち'})[w]
  return panel(tokens(s,vi)+esc(vi)+'<div class="lookup7"></div>'+note(tip)+
   all([opposite,similar],(t,i)=>t&&word(t)?wide((i?'Gần nghĩa · ':'Đối chiếu · ')+jp(t)+' · '+get(word(t)).answer,()=>coach().wordPage(word(t))):'')+
   strip(tile('Nghe câu',()=>say(s.replace(/[ 「」]/g,''))),star(id),tile('Tự đặt câu',()=>compose(id))))
 }
 function compose(id){
  const [s,vi,tip]=example(id),target=clean(s.replace(/[「」]/g,''))
  page('Đặt câu',()=>coach().wordPage(id),()=>panel(esc(vi))+field()+mainBtn('Đối chiếu',()=>{
   if(!input().value.trim())return show(note('Hãy gõ câu trước.'))
   const ok=clean(input().value)===target
   show(panel((ok?'Trùng mẫu':'Có thể có cách diễn đạt khác')+' · '+jp(s)+note(tip)))
  })+feedback+note('Gõ bằng kana, có thể bỏ khoảng trắng và dấu câu.'))
 }
 function recognize(fn){
  if(android){window.receiveSix=fn;location.href='hiragana://speech';return}
  try{
   const r=new (window.SpeechRecognition||window.webkitSpeechRecognition)()
   r.lang='ja-JP';r.onresult=e=>fn(e.results[0][0].transcript);r.onerror=()=>fn('');r.start()
   return r
  }catch{fn('')}
 }
 function books(){
  page('Thư viện đọc',learn,()=>mainBtn('Đọc tiếp · '+library7[data().book][0],()=>read(data().book,data().line))+
   all([0,1,2,3,4],level=>{
    const start=level*10,entries=library7.slice(start,start+10)
    const count=entries.filter((_,j)=>state().done['book'+(start+j)]).length
    return '<details class="fold" '+(Math.floor(data().book/10)===level?'open':'')+'><summary>Mức '+(level+1)+' · '+count+'/10 bài</summary>'+
     all(entries,([title],j)=>row(state().done['book'+(start+j)]?'✓':start+j+1,title,'',()=>read(start+j)))+'</details>'
   }))
 }
 function read(i,line=0){
  const [title,text,vi,q,yes,no]=library7[i],lines=text.split('。').filter(Boolean),tr=vi.split(/(?<=[.?]) /)
  const s=lines[line],parts=s.split(' ')
  Object.assign(data(),{book:i,line});save()
  let rate=1,timer,live=true,r,turn=0
  function run(xs,repeat=false){
   area.querySelector('.hub-status').textContent=''
   clearTimeout(timer)
   const id=++turn
   function step(j){
    if(!live||id!==turn||document.hidden)return
    area.querySelectorAll('.token7').forEach((b,n)=>b.classList.toggle('active7',xs===parts&&n===j))
    if(j>=xs.length){area.querySelector('.hub-status').textContent='';return}
    const start=Date.now()
    say(xs[j],rate,ok=>{
     if(!ok||!live||id!==turn)return
     if(repeat)area.querySelector('.hub-status').textContent='Đến lượt bạn'
     timer=setTimeout(()=>step(j+1),repeat?Math.max(900,Date.now()-start):220)
    })
   }
   step(0)
  }
  function compare(value){
   if(!live)return
   let left=clean(value||'')
   if(!left)return show(note('Chưa nhận được giọng nói. Có thể gõ lại bằng kana.'))
   const diff=all(parts,t=>{
    const n=left.indexOf(t)
    if(n<0)return '<mark>'+t+'</mark> '
    left=left.slice(0,n)+left.slice(n+t.length);return t+' '
   })
   show(panel(diff+note('Tô màu phần chưa khớp. Chữ Kanji do máy nhận dạng có thể khác kana. Đây là đối chiếu văn bản.')))
  }
  page(title,books,()=>strip(...[0,1].map(j=>btn('Câu '+(j+1),()=>read(i,j),'tile7 '+(line===j?'picked':''),'aria-pressed="'+(j===line)+'"')),star('b'+i))+
   panel('<div class="model7">'+tokens(s,tr[line])+'</div><div class="lookup7"></div>'+
   '<details><summary>Romaji</summary>'+parts.map(t=>({は:'wa',を:'o'}[t]||romanize(t))).join(' ')+'</details><details><summary>Nghĩa</summary>'+esc(tr[line])+'</details>')+
   strip(btn('Ẩn mẫu',b=>{const m=area.querySelector('.model7');m.hidden=!m.hidden;b.textContent=m.hidden?'Hiện mẫu':'Ẩn mẫu'},'tile7'),tile('Nghe câu',()=>run([s])),tile('Cả bài',()=>run(lines)),btn('Dừng',()=>{turn++;clearTimeout(timer);stop();area.querySelector('.hub-status').textContent='';area.querySelectorAll('.active7').forEach(el=>el.classList.remove('active7'))},'tile7 stop-playback'))+
   '<details class="fold"><summary>Tốc độ và luyện theo cụm</summary>'+strip(...[.75,1,1.25].map(v=>btn(v+'×',b=>{rate=v;for(const el of b.parentNode.children)el.classList.toggle('picked',el===b)},v===1?'tile7 picked':'tile7')))+
   strip(tile('Theo cụm',()=>run(parts,true)),tile('Lặp 3 lần',()=>run([s,s,s],true)))+'</details>'+status+
   '<details class="fold"><summary>Thu giọng và đối chiếu</summary>'+voice.markup()+(android?'':wide('Nghe mẫu rồi nghe bản thu',()=>{
    const a=area.querySelector('.voice-box audio')
    if(!a?.src)return show(note('Cần bản thu trong trình duyệt. Trên Android hãy nghe lại trong cửa sổ thu âm.'))
    say(s,rate,()=>a.play().catch(()=>{}))
   }))+field('Gõ lại câu vừa nghe')+strip(tile('So khớp',()=>compare(input().value)),tile('Nói thử',()=>{r?.abort();r=recognize(compare)}))+feedback+
   note('Nhận dạng giọng nói có thể dùng mạng.')+'</details>'+
   (line===0?mainBtn('Câu tiếp theo',()=>read(i,1)):panel(q+all(shuffle([yes,no]),v=>wide(v,b=>{
    for(const el of b.parentNode.querySelectorAll('button'))el.disabled=true
    saveDay(v===yes,'book'+i,'reading');b.parentNode.insertAdjacentHTML('beforeend',note((v===yes?'Đúng · ':'Đáp án · ')+yes+' — '+vi)+mainBtn('Bài tiếp',()=>read((i+1)%50)))
   })))))
  voice.bind(area)
  const cancel=()=>{turn++;clearTimeout(timer);stop()}
  area.querySelector('.voice-box').addEventListener('click',cancel,true)
  document.addEventListener('visibilitychange',cancel)
  cleanup(()=>{live=false;document.removeEventListener('visibilitychange',cancel);stop();clearTimeout(timer);r?.abort();if(window.receiveSix===compare)delete window.receiveSix})
 }

 const missions=[
 ['🏪','Cửa hàng tiện lợi','Mua cơm hộp','おべんとうをください','あたためますか','Có hâm nóng không?','おはしはいりますか','Cần đũa không?'],
 ['🍜','Nhà hàng','Gọi mì soba','そばをください','おおもりにしますか','Lấy phần lớn không?','おちゃはいかがですか','Dùng trà nhé?'],
 ['🚉','Nhà ga','Mua vé đi Tokyo','とうきょうまでおねがいします','おうふくですか','Vé khứ hồi à?','きゅうこうにのりますか','Đi tàu nhanh không?'],
 ['🏨','Khách sạn','Xin phòng đơn','ひとりべやをおねがいします','いっぱくですか','Ở một đêm à?','ちょうしょくはつけますか','Thêm bữa sáng không?'],
 ['🏫','Trường học','Xin nhắc lại','もういちどおねがいします','ゆっくりよみますか','Đọc chậm nhé?','かきましょうか','Viết ra nhé?'],
 ['💼','Công ty','Xin nghỉ ngày mai','あしたやすんでもいいですか','ようじがありますか','Bạn có việc riêng à?','あさってはこられますか','Ngày kia đến được chứ?'],
 ['🏠','Thuê nhà','Tìm phòng gần ga','えきのちかくがいいです','ひとりですか','Bạn ở một mình à?','へやをみますか','Xem phòng nhé?'],
 ['📞','Điện thoại','Xin gặp Tanaka','たなかさんはいますか','おいそぎですか','Bạn cần gấp à?','でんごんはありますか','Bạn có lời nhắn không?'],
 ['🛒','Siêu thị','Tìm táo','りんごはどこですか','あかいりんごですか','Táo đỏ à?','ふくろはいりますか','Cần túi không?'],
 ['📅','Đặt lịch','Hẹn thứ bảy','どようびにおねがいします','ごぜんですか','Buổi sáng à?','くじはどうですか','Chín giờ được chứ?']]
 function situations(){page('Tình huống',practiceMenu,()=>all(missions,([emoji,name,task],i)=>row(emoji,name,(state().done['mission'+i]?'✓ ':'')+task,()=>mission(i))))}
 function mission(i,n=0,log=[]){
  const [emoji,title,task,model,a,av,b,bv]=missions[i],q=n===1?a:n===3?'では、'+b:b
  const opts=n?['はい','いいえ']:[model,missions[(i+1)%10][3]]
  let live=true,r
  function reply(v){
   if(!live)return
   const intent=clean(v)
   const exact=opts.findIndex(t=>intent===clean(t))
   const k=exact>=0?exact:n&&/^(いいえ|いりません|けっこうです|ちがいます)/.test(intent)?1:n&&/^(はい|ええ|おねがいします|そうです|いいですとも)$/.test(intent)?0:opts.findIndex(t=>sameReply8(intent,clean(t))||(!n&&intent.endsWith(clean(t))))
   if(k<0)return show(note('Chưa khớp mẫu. Bạn có thể sửa câu hoặc xem các lựa chọn.'))
   if(n===0&&k)return show(note('Câu này phù hợp với tình huống '+missions[(i+1)%10][1]+'. Thử lại nhé.'))
   const next=log.concat([n?q:task,v.slice(0,120)])
   if(!n)return mission(i,1,next)
   if(n===1)return mission(i,k?3:2,next)
   saveDay(true,'mission'+i,'talk')
   page('Hoàn thành nhiệm vụ',situations,()=>panel(all(next,t=>jp(t)+'<br>'))+note('Nhánh đã chọn · '+(n===3?'Từ chối':'Đồng ý')+' → '+(k?'Không':'Có'))+mainBtn('Thử lại',()=>mission(i)))
  }
  page(title,situations,()=>panel(emoji+' '+task+' · '+(log.length/2+1)+'/3'+(n?'<h3>'+jp(q)+'</h3>'+wide('Nghe',()=>say(q))+'<details><summary>Dịch</summary>'+(n===1?av:bv)+'</details>':''))+status+
   field()+strip(tile('Gửi',()=>reply(input().value)),tile('Nói',()=>{r?.abort();r=recognize(v=>{if(live)input().value=v||''})}))+feedback+
   '<details><summary>Gợi ý câu trả lời</summary>'+all(shuffle(opts),t=>wide(jp(t),()=>reply(t)))+'</details>'+note('Có thể gõ ngoại tuyến. Nhận dạng giọng nói có thể dùng mạng.'))
  cleanup(()=>{live=false;r?.abort();if(android)delete window.receiveSix})
 }
 const modes=['Nhật → Việt','Nghe → nghĩa','Việt → Nhật','Nhìn tranh và gõ','Nghe và viết tay','Nói tiếng Nhật','Đáp lời tự do']
 let seconds=0
 function reactions(){page('Phản xạ',practiceMenu,()=>note('Giới hạn mỗi câu · giây')+strip(...[0,3,5,10].map(t=>btn(t||'Tắt',()=>{seconds=t;reactions()},'tile7 '+(seconds===t?'picked':''))))+all(modes,(m,i)=>row(i+1,m,i>=5?'Tự đối chiếu':'Thử ngay',()=>react(i))))}
 function react(m){
  const id=shuffle(m===4?G.hiragana.slice(0,46):m===6?G.dialog:G.words.slice(0,m===3?175:1000))[0],c=get(id)
  const prompt=[jp(c.face),'♪',esc(c.answer),'<img class="vignette" alt="Tranh gợi ý" src="'+(typeof pictures==='undefined'?'pics/'+id+'.svg':pictures[id])+'">','♪',esc(c.answer),''][m]
  const situation=shuffle(missions)[0]
  const label=x=>m===2?get(x).face:get(x).answer
  const choices=[id]
  for(const k of shuffle(G.words)){
   if(choices.some(x=>get(k).face===get(x).face||get(k).answer===get(x).answer))continue
   choices.push(k)
   if(choices.length===4)break
  }
  let live=true,timer,locked=false
  const started=Date.now()
  function mark(ok,wrong='',hint=false){
   if(locked||!live)return
   locked=true;clearInterval(timer);stop();voice.stop()
   area.querySelectorAll('.campus-body button').forEach(b=>b.disabled=true)
   if(m===6)saveDay(ok,'response'+missions.indexOf(situation),'talk')
   else L.record(id,['read','listen','read','read','write','speak'][m],ok,wrong,null,hint,Date.now()-started)
   show(panel((ok?'Đạt':'Thử lại')+' · '+(m===6?jp(situation[3]):jp(c.face)+' · '+esc(c.answer)))+mainBtn('Câu tiếp',()=>react(m)))
  }
  page(modes[m],reactions,()=>panel('<b id="timer7"></b><h3>'+ (m===6?situation[2]:prompt)+'</h3>')+status+
   ([1,4].includes(m)?wide('Nghe lại',()=>say(c,1,ok=>{if(ok)start()})):'')+
   (m<=2?all(shuffle(choices),k=>wide(esc(label(k)),()=>mark(k===id,label(k)))):
   m===3?field()+mainBtn('Kiểm tra',()=>mark(clean(input().value)===c.face,input().value)):
   m===4?'<div class="trainer"></div>':voice.markup()+wide('Xem mẫu',b=>b.outerHTML=panel(jp(m===6?situation[3]:c.face))+strip(tile('Cần ôn',()=>mark(false)),tile('Đã nói được',()=>mark(true)))))+feedback)
  if(m===4)mountTrainer(area.querySelector('.trainer'),c.face,mark,2)
  if(m>=5)voice.bind(area)
  function start(){
   if(!live||locked||!seconds||timer)return
   const end=Date.now()+seconds*1000
   const tick=()=>{
    const left=Math.ceil((end-Date.now())/1000)
    area.querySelector('#timer7').textContent=Math.max(0,left)+' giây'
    if(left<=0)mark(false,'Hết giờ')
   }
   timer=setInterval(tick,200);tick()
  }
  if([1,4].includes(m))say(c,1,ok=>{if(ok)start()});else start()
  cleanup(()=>{live=false;stop();clearInterval(timer)})
 }
 function radio(){
  const weak=[...new Set(L.errors().filter(e=>e.open&&e.id.startsWith('w')).map(e=>e.id))]
  let ids=G.words,at=0,active=false,delay,deadline,version=0
  const select=(label,list)=>'<label>'+label+'<select class="entry">'+all(list,x=>'<option>'+x+'</option>')+'</select></label>'
  function pause(){
   active=false;version++;clearTimeout(delay);clearTimeout(deadline);stop()
  }
  function start(){
   pause()
   const [mode,source,speed,gap,reps,time]=[...area.querySelectorAll('select')].map(e=>e.value)
   ids=source==='Từ yếu'?weak:G.words
   const out=area.querySelector('#playing7')
   if(!ids.length){out.textContent='Chưa có từ yếu. Chọn toàn bộ để nghe.';return}
   active=true
   const v=version
   if(+time)deadline=setTimeout(()=>{pause();out.textContent='Đã hết giờ nghe.'},+time*60000)
   function play(){
    if(!active||version!==v)return
    const id=ids[at%ids.length],c=get(id),[s,vi]=example(id)
    out.innerHTML=panel(jp(c.face)+' · '+esc(c.answer)+'<br>'+jp(s)+'<br>'+esc(vi))
    const seq=Array(+reps).fill([c,false])
    if(mode==='Song ngữ')seq.push([c.answer,true])
    seq.push([s.replace(/[ 「」]/g,''),false])
    if(mode==='Song ngữ')seq.push([vi,true])
    function next(){
     if(!active||version!==v)return
     if(!seq.length){at++;play();return}
     const [t,isVi]=seq.shift()
     say(t,+speed,ok=>{if(!ok){pause();return}delay=setTimeout(next,+gap*1000)},isVi)
    }
    next()
   }
   play()
  }
  page('Nghe rảnh tay',practiceMenu,()=>'<div id="playing7"></div>'+status+strip(tile('Phát',start),tile('Dừng',pause),tile('Tiếp',()=>{at++;start()}))+
   '<div class="radio7">'+select('Ngôn ngữ',['Song ngữ','Tiếng Nhật'])+select('Danh sách',['Toàn bộ','Từ yếu'])+select('Tốc độ',[1,.75,1.25])+select('Nghỉ · giây',[2,1,3,5])+select('Lặp từ',[1,2,3])+select('Hẹn giờ · phút',[0,10,20,30])+'</div>'+note('Nhấn Phát để áp dụng. 0 là không hẹn giờ. Cần giọng Nhật và Việt của máy cho câu mới. Tự dừng khi ẩn ứng dụng.'))
  document.addEventListener('visibilitychange',pause)
  cleanup(()=>{pause();document.removeEventListener('visibilitychange',pause)})
 }

 function map(){
  const log=data().events,now=day()
  const rows=['Hiragana','Katakana','Từ vựng','Kanji','Ngữ pháp','Nghe','Đọc hiểu','Giao tiếp','Viết'].map(()=>[])
  for(const [id,c] of Object.entries(db.cards)){
   const index=(id.startsWith('v')||get(id).group==='essential')?2:['hiragana','kata','words','kanji'].indexOf(get(id).group)
   for(const [skill,p] of Object.entries(c.practice||{})){
    const k=({listen:5,speak:7,talk:7,write:8})[skill]??(id.startsWith('c')?7:index)
    if(k>=0)rows[k].push([id,p.step,p.start])
   }
   if(index>=0&&!c.practice)rows[index].push([id,c.level,0])
  }
  for(const [d,k,ok,type] of log){
   const index=({grammar:4,reading:6,talk:7})[type]
   if(index==null)continue
   const row=rows[index]
   let item=row.find(x=>x[0]===k)
   if(!item){item=[k,0,d];row.push(item)}
   if(!ok)item[1]=0
   else if(item[3]!==d){item[1]++;item[3]=d}
  }
  const names=['Hiragana','Katakana','Từ vựng','Kanji','Ngữ pháp','Nghe','Đọc hiểu','Giao tiếp','Viết']
  const stats=rows.map(list=>{
   const unique=new Map()
   for(const item of list)if(!unique.has(item[0])||unique.get(item[0])[1]<item[1])unique.set(item[0],item)
   const values=[...unique.values()]
   const recent=d=>values.filter(x=>x[2]>now-d-7&&x[2]<=now-d).length
   return [values.length,...[1,2,3].map(n=>values.filter(x=>x[1]>=n).length),recent(0),recent(0)-recent(7)]
  })
  const weak=stats.reduce((a,x,i)=>x[3]<stats[a][3]?i:a,0)
  const actions=[()=>stage(1),()=>stage(4),()=>stage(6),()=>stage(9),()=>ctx.grammarPage(0),()=>react(1),books,situations,()=>react(4)]
  page('9 kỹ năng',personal,()=>mainBtn('Luyện ngay · '+names[weak],actions[weak])+
   all(stats,([a,b,c,d,n,delta],i)=>row(a?d:'–',names[i],a?d+' vững trong '+a+' mục · '+n+' mục mới tuần này':'Chưa luyện',actions[i]))+
   '<details class="fold"><summary>Chi tiết 7 ngày qua</summary>'+
   all(stats,([a,b,c,d,n,delta],i)=>'<p><b>'+names[i]+'</b><br>Đã gặp '+a+' · Luyện đúng '+b+' · Nhớ '+c+' · Vững '+d+'<br>'+n+' mục mới · '+(delta===0?'Bằng tuần trước':(delta>0?'Tăng ':'Giảm ')+Math.abs(delta)+' so với tuần trước')+'</p>')+'</details>'+
   '<h3>Kiểm tra định kỳ</h3>'+all([7,14,30],n=>{
    const last=log.filter(e=>e[3]==='period'+n).at(-1)
    return wide(n+' ngày · '+(last?last[1]+' · '+(now-last[0]>=n?'Đến hạn':'Còn '+(n-now+last[0])+' ngày'):'Làm lần đầu'),()=>{
     const pools=[G.hiragana,G.kata,G.words,G.kanji,G.dialog,course5.grammar.map((_,i)=>'g'+i),G.age].map(a=>shuffle(a))
     const ids=Array.from({length:n},(_,j)=>pools[j%pools.length].pop())
     quiz(ids,map,score=>{track(score+'/'+n,true,'period'+n);save()})
    })
   })+note('Điểm luyện tập trong app, không quy đổi thành điểm JLPT.'))
 }
 function search(stars=false,up=home,value='',offset=0,scroll=0){
  let restore

  const records=[...Object.entries({path:'Giáo trình cá nhân',desk:'Góc học của tôi',role:'100 tình huống',life:'Sống ở Nhật',listenLab:'Nghe từng câu',ink:'Viết từ trí nhớ',exam:'Thi thử theo giờ'}).map(([k,s])=>['new11'+k,s,'',()=>coach().eleven[k]()]),...coach().nine.search(()=>restore()),...Object.values(G).flat().map(id=>[id,get(id).face,get(id).answer+' '+get(id).detail,()=>id.startsWith('v')?coach().eight.word(id,restore):id.startsWith('w')?coach().wordPage(id,restore):drill([{id,skill:'self'}],restore)]),
   ...coach().eight.search(()=>restore()),
   ...library7.map(([title,s,v],i)=>['b'+i,title,s.replaceAll(' ','')+' '+v,()=>read(i)]),
   ...course5.grammar.map((g,i)=>['g'+i,g.title,g.text+' '+g.vi,()=>ctx.grammarPage(i)]),
   ...L.plan.map((p,i)=>['p'+i,p.title,p.tip,()=>ctx.lesson(i)]),
   ...missions.map((m,i)=>['m'+i,m[1],m[2],()=>mission(i)]),
   ...data().stars.filter(k=>k.startsWith(':')).map(k=>[k,k.slice(1),gloss[k.slice(1)]||'Nghe lại',()=>say(k.slice(1))])]
  page(stars?'Đã lưu':'Tìm trong ứng dụng',up,()=>'<div class="search13">'+icon('lookup')+field(stars?'Tìm trong mục đã lưu':'Từ, nghĩa, Romaji hoặc bài học')+'</div>'+status+'<div id="results7"></div>')
  const results=area.querySelector('#results7')
  const suggestions=stars?'':'<h3 class="section13">Thử tìm</h3><div class="search-examples13">'+
   all(['nước','ねこ','Hiragana','N5'],term=>btn(term,()=>{input().value=term;draw();input().focus({preventScroll:true})},'example13'))+'</div>'
  function empty(title,detail){
   results.innerHTML='<section class="empty13"><h3>'+title+'</h3><p>'+detail+'</p></section>'+suggestions
   area.scrollTop=0
  }
  const normalize=t=>t.toLowerCase().replaceAll('đ','d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC')
  function draw(start=0){
   const original=input().value,query=normalize(original.trim())
   if(!query&&!stars){
    results.innerHTML=suggestions+'<h3 class="section13">Khám phá</h3>'+
     row(icon('book'),'Giáo trình cá nhân','',()=>coach().eleven.path())+
     row(icon('headset'),'Phòng nghe và gõ','',()=>coach().eight.lab())+
     row(icon('star'),'Đã lưu','',()=>search(true,()=>search(false,up)))
    area.scrollTop=0
    return
   }
   const found=records.filter(([k,t,v])=>(!stars||data().stars.includes(k))&&normalize(t+' '+v).includes(query))
   if(!found.length){
    if(stars&&!query)return empty('Chưa có mục đã lưu','Chạm vào ngôi sao cạnh một từ hoặc bài đọc để lưu tại đây.')
    return empty(stars?'Không có trong mục đã lưu':'Không tìm thấy kết quả',
     stars?'Xóa bớt từ khóa để tìm lại.':'Thử một từ ngắn hơn, cách đọc Romaji hoặc nghĩa tiếng Việt.')
   }
   if(query)found.sort((a,b)=>Number(normalize(b[1])===query)-Number(normalize(a[1])===query))
   start=Math.min(start,Math.max(0,Math.floor((found.length-1)/12)*12))
   results.innerHTML='<p class="found13" role="status">'+found.length+' kết quả</p>'+all(found.slice(start,start+12),([k,t,v,fn])=>'<div class="result7">'+wide(esc(t)+'<small>'+esc(v)+'</small>',()=>{const y=area.scrollTop;restore=()=>search(stars,up,original,start,y);fn()})+star(k,stars?()=>draw(start):null)+'</div>')+strip(start?tile('Trước',()=>draw(start-12)):'',start+12<found.length?tile('Sau',()=>draw(start+12)):'')
   area.scrollTop=0
  }
  if(!stars)area.insertAdjacentHTML('beforeend',wide('Tra từ ngoại tuyến · Viết tay',()=>{const q=input().value.trim().slice(0,60),y=area.scrollTop;coach().eleven.lookup(q,0,()=>search(false,up,q,offset,y))}))
  input().type='search';input().value=value;input().oninput=()=>draw();draw(offset);area.scrollTop=scroll
 }
 function settings(){
  const s=data()
  function set(k,v){s[k]=v;save();ctx.theme();settings()}
  page('Cách hiển thị',personal,()=>panel(glyph('j8')+' · '+jp('やま'))+
   '<h3>Cỡ chữ Nhật</h3>'+strip(...[90,100,120,140].map(n=>btn(n+'%',()=>set('size',n),'tile7 '+(n===s.size?'picked':''))))+
   wide((s.ruby?'✓ ':'')+'Furigana ở bài học',()=>set('ruby',!s.ruby))+
   note('Khi bật Romaji tự động, ẩn từ mức')+strip(...[1,2,3,4,5].map(n=>btn(n,()=>set('hide',n),'tile7 '+(n===s.hide?'picked':''))))+
   focusButton()+wide('Mục tiêu và giao diện',ctx.preferencesPage)+wide('Sao lưu và khôi phục',ctx.backup))
 }
 function guide(){
  page('Cách dùng ứng dụng',home,()=>note('Mới bắt đầu? Hãy học 5 nguyên âm trước. Chạm vào từng mục dưới đây để thử ngay.')+
   row('あ','Học 5 nguyên âm','Nghe cách đọc rồi làm bài với あ い う え お.',()=>ctx.lesson(0,guide))+
   row('本','Học bằng thẻ','Chạm thẻ để lật. Chọn Ôn lại hoặc Đã nhớ.',()=>ctx.openFree(()=>switchDeck(false)))+
   row('筆','Tập viết','Chọn nhóm chữ và bấm Bắt đầu. Viết vào ô rồi bấm Chấm bài.',()=>ctx.configureTest(true))+
   row('音','Luyện nghe','Chọn Nghe và chép chính tả để gõ lại từ vừa nghe.',()=>coach().eight.lab())+
   row('試','Tự kiểm tra','Chọn đọc, nghe hoặc viết. Chạm từng nhóm để chọn hoặc bỏ chọn.',()=>ctx.configureTest())+
   row('⚙','Chọn mục tiêu','Đổi thời lượng, cỡ chữ hoặc nền tối.',()=>ctx.preferencesPage(guide))+
   note('Dùng thanh dưới để đổi mục. Chạm dấu + hoặc mũi tên xuống để mở thêm lựa chọn.')+
   wide('Xem 12 chặng',roadmap)+mainBtn('Bắt đầu học hôm nay',()=>coach().start()))
 }
 function history(){
  const host=document.createElement('div')
  area.append(host)
  openArchive(store=>{
   store.getAll().onsuccess=e=>{
    if(!host.isConnected)return
    host.innerHTML='<h3>Bản tự lưu trên máy</h3>'+all(e.target.result.reverse(),x=>wide(new Date(x.at).toLocaleString('vi-VN'),()=>ctx.importText(x.text)))+note('Giữ tối đa 3 ngày có bản sao. Xóa dữ liệu ứng dụng cũng xóa các bản này.')
   }
  },()=>{host.textContent='Máy không hỗ trợ tự lưu. Hãy xuất tệp thủ công.'})
 }
 function openArchive(fn,fail=()=>{}){
  try{
   const req=indexedDB.open('hiragana7',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('history',{keyPath:'day'})
   req.onerror=fail
   req.onsuccess=()=>{
    const db=req.result
    try{const tx=db.transaction('history','readwrite');tx.onabort=fail;fn(tx.objectStore('history'))}finally{db.close()}
   }
  }catch{fail()}
 }
 let archived=-1
 function snapshot(){
  if(archived===day())return
  if(!records.get('study4'))L.save()
  const text=ctx.exportText()
  try{ctx.parseBackup(text)}catch{return}
  archived=day()
  const date=archived
  openArchive(store=>{
   store.getAllKeys().onsuccess=e=>{
    const keys=e.target.result
    if(keys.includes(date))return
    store.put({day:date,at:Date.now(),text})
    for(const k of keys.slice(0,Math.max(0,keys.length-2)))store.delete(k)
   }
  },()=>{archived=-1})
 }
 function preview(){
  const run=state().run6
  const resume=run?.day===day()&&run.at<run.items.length
  const list=resume?run.items.slice(run.at):coach().plan().items
  const ids=[...new Set(list.map(t=>t.id))]
  const fresh=ids.filter(id=>!db.cards[id]).length
  const counts={}
  for(const t of list){
   const name=L.skillNames[t.skill]||({grammar:'Ngữ pháp',scene:'Giao tiếp'})[t.skill]
   counts[name]=(counts[name]||0)+1
  }
  return '<details class="preview7"><summary>'+(resume?'Còn ':'')+list.length+' lượt · '+(ids.length-fresh)+' mục ôn · '+fresh+' mục mới</summary>'+note(Object.entries(counts).map(([k,v])=>k+' × '+v).join(' · '))+'</details>'
 }
 function homeLinks(){
  snapshot()
  return (box.classList.contains('focus7')?focusButton(true):'')+
   row('?', 'Cách dùng ứng dụng','Học từ đầu, lật thẻ, nghe và tập viết',guide)
 }
 function focusButton(onHome=false){
  return wide(box.classList.contains('focus7')?'Thoát chế độ tập trung':'Bật chế độ tập trung',b=>{
   const enabled=box.classList.toggle('focus7')
   if(enabled)document.documentElement.requestFullscreen?.().catch(()=>{})
   else if(document.fullscreenElement===document.documentElement)document.exitFullscreen()
   if(onHome&&!enabled)home()
   else b.textContent=enabled?'Thoát chế độ tập trung':'Bật chế độ tập trung'
  })
 }
 box.addEventListener('close',()=>{
  if(box.classList.contains('focus7')&&document.fullscreenElement===document.documentElement)document.exitFullscreen()
  box.classList.remove('focus7')
 })
 return {say,recognize,preview,path,stageTitle,homeLinks,history,context,track,explain,pool,current,roadmap,stage,books,read,mission,situations,react,reactions,radio,map,search,settings,guide,mistakes,example,compose,quiz,snapshot,stop}
}
