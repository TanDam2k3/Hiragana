function conjugate6(v,group){
 const last=v.at(-1),base=v.slice(0,-1),i='うくぐすつぬぶむる'.indexOf(last)
 let stem,neg,te,past
 if(group==='3'){
  const come=v==='くる'
  stem=come?'き':v.slice(0,-2)+'し'
  neg=come?'こ':stem
  te=stem+'て'
 }else if(group==='2'){stem=neg=base;te=base+'て'}
 else{
  stem=base+'いきぎしちにびみり'[i]
  neg=base+'わかがさたなばまら'[i]
  te=v==='いく'?'いって':base+['って','いて','いで','して','って','んで','んで','んで','って'][i]
 }
 past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た')
 return [v,stem+'ます',neg+'ない',stem+'ません',past,stem+'ました',neg+'なかった',stem+'ませんでした',te,stem+'たい']
}
function makeStudio(ctx){
 const {area,L,btn,row,mainBtn,jp,esc,page,drill,state,save,saveDay,listen,buttons,note,wide,status,feedback,show,learn,practiceMenu,grammarPage,play,audio,cleanup,speakClip}=ctx
 const {get,groups}=L,{sounds,scenes:stories,verbs}=sixData
 const picture=id=>'<img class="vignette" alt="" src="'+(typeof pictures==='undefined'?'pics/'+id+'.svg':pictures[id])+'">'
 const list=(a,fn)=>a.map(fn).join('')
 function letters(group='hiragana',up=learn){
  page('Xưởng luyện chữ',up,()=>buttons(...['hiragana','kata','kanji'].map((k,i)=>btn(['Hiragana','Katakana','Kanji'][i],()=>letters(k,up),group===k?'picked':'')))+
   '<details class="fold"><summary>Lịch sử viết trên máy</summary><div class="ink10">'+
   (readInk10().map(([letter,strokes,time])=>'<div><svg viewBox="0 0 1024 1024" style="stroke-width:20" aria-hidden="true">'+strokes.map(line=>'<polyline points="'+line.join(' ')+'"/>').join('')+'</svg><br>'+jp(letter)+' · '+new Date(time).toLocaleDateString('vi-VN')+'</div>').join('')||'Chưa có mẫu viết.')+'</div>'+
   btn('Xóa lịch sử viết',()=>{if(confirm('Xóa mẫu viết trên máy?')){records.write('ink10',[]);letters(group,up)}},'hub-wide')+'</details>'+
   '<div class="six-grid">'+list(groups[group],id=>btn(jp(get(id).face),()=>ink(id,0,up)))+'</div>')
 }
 function ink(id,mode=0,up=learn){
  const c=get(id),index=+id.slice(1),h=c.group==='hiragana',kan=c.group==='kanji'
  const base=c.audio[0].normalize('NFD')[0],pos=alphabet.findIndex(x=>x[0]===base)
  const example=words.findIndex(w=>w[0].includes(c.audio))
  const pair=L.contrasts.find(([v])=>[...v].includes(base))
  const alt=pair&&[...pair[0]].find(x=>x!==base)
  const imageIndex=words.findIndex(w=>w[0]===c.audio&&c.answer===w[1])
  const photo=kan?(imageIndex>=0?picture('w'+imageIndex):''):pos>=0?picture('k'+pos):''
  const tip=ch=>sixHints[ch.normalize('NFD')[0]]
  const shape=kan?[...c.face].filter(tip).map(ch=>ch+' · '+tip(ch)).join('<br>'):!h?(tip(c.face[0])+' · Âm '+c.audio):
   (h?'':'Liên hệ âm '+c.audio+' · ')+(letterHints[pos]||c.detail)
  page('Tập viết · '+c.answer,()=>letters(c.group,up),()=>'<div class="six-mode">'+buttons(...['Tô mẫu','Mẫu mờ','Tự viết'].map((s,i)=>btn(s,()=>ink(id,i,up),i===mode?'picked':'')))+'</div>'+
   '<div class="trainer"></div>'+feedback+audio(id)+
   '<details class="fold"><summary>Liên tưởng và ví dụ</summary><div class="hub-panel">'+photo+jp(c.face)+' · '+shape+'<br>'+
   (kan?c.detail:example>=0?jp(words[example][0])+' · '+words[example][1]:c.detail)+'</div>'+
   (alt&&!kan?row(jp(base+' / '+alt),pair[1],'So sánh nét',()=>ink((h?'h':'k')+alphabet.findIndex(x=>x[0]===alt),0,up)):'')+'</details>')
  mountTrainer(area.querySelector('.trainer'),c.face,(ok,wrong,hint)=>{
   L.record(id,'write',ok,wrong,null,hint)
   show(note(ok?hint?'Đã theo đúng mẫu. Thử viết lại khi ẩn mẫu.':'Đã tự viết đúng.':esc(wrong))+
    buttons(btn('Viết lại',()=>ink(id,mode,up)),btn('Xem mẫu',()=>ink(id,0,up)),btn('Tiếp',()=>ink(groups[c.group][(index+1)%groups[c.group].length],mode,up))))
  },mode,kan?c.audio:c.answer)
 }
 function pronounce(i=0){
  const [title,guide,a,b]=sounds[i],target=shuffle([a,b])[0]
  page(title,practiceMenu,()=>'<select class="entry" aria-label="Bài phát âm">'+list(sounds,([name],j)=>'<option '+(i===j?'selected':'')+'>'+name+'</option>')+'</select>'+
   note(guide)+buttons(...[a,b].map(x=>btn('▶ '+jp(x),()=>speakClip(x))))+status+voice.markup()+
   mainBtn('Nghe và chọn âm',()=>speakClip(target))+buttons(...[a,b].map(x=>btn(jp(x),()=>show(note(x===target?'Đúng rồi!':'Âm mẫu · '+target)+wide('Thử lại',()=>pronounce(i))))))+feedback+
   wide('Bài tiếp theo',()=>pronounce((i+1)%sounds.length)))
  area.querySelector('select').onchange=e=>pronounce(e.target.selectedIndex)
  voice.bind(area)
 }
 function scenes(){page('Đóng vai',practiceMenu,()=>list(stories,(s,i)=>row(state().done['branch'+i]?'✓':i+1,s.title,'3 lượt · Hai hướng trả lời',()=>scene(i))))}
 const compact=x=>x.normalize('NFKC').replace(/[\s。、？！,.!?]/gu,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
 function scene(i,index=0,log=[],finish=null,up=scenes,first=true){
  const s=stories[i],p=s.lines[index],choices=[p[2],p[4]]
  let recognizer,live=true
  const speech=window.SpeechRecognition||window.webkitSpeechRecognition
  const native=location.href.startsWith('file:///android_asset/')
  function accept(k){
   if(!live)return
   const next=[...log,[p[0],choices[k],p[3+k*2]]]
   if(index!==3)return scene(i,index===0?1+k:3,next,finish,up,first)
   saveDay(true,'branch'+i,'talk')
   page('Đã hoàn thành',up,()=>list(next,([q,r,v])=>'<div class="hub-panel">'+jp(q)+'<br>↳ '+jp(r)+' · '+v+'</div>')+mainBtn(finish?'Tiếp tục':'Đổi vai trả lời',finish?()=>finish(first):()=>scene(i))+wide('Về danh sách',up))
  }
  function match(value){
   if(!live)return
   const exact=choices.findIndex(x=>compact(value)===compact(x))
   const k=exact>=0?exact:choices.findIndex(x=>sameReply8(compact(value),compact(x)))
   if(k>=0)return accept(k)
   first=false
   show(note('Chưa khớp hai câu mẫu. Câu khác vẫn có thể đúng. Hãy sửa lời nhập hoặc chọn câu gần nghĩa.'))
  }
  const input=()=>area.querySelector('.reply-six')
  const receive=text=>{
   if(!live)return
   if(!text)return show(note('Chưa nhận được giọng nói. Bạn có thể gõ hoặc chọn đáp án.'))
   input().value=text.slice(0,120)
   show(note('Kiểm tra lời nhận dạng rồi nhấn Gửi.'))
  }
  function mic(){
   if(native){window.receiveSix=receive;location.href='hiragana://speech';return}
   try{
    if(recognizer)recognizer.abort()
    recognizer=new speech();recognizer.lang='ja-JP'
    recognizer.onresult=e=>receive(e.results[0][0].transcript)
    recognizer.onerror=()=>receive('')
    recognizer.start()
   }catch{receive('')}
  }
  page(s.title,up,()=>'<small>Lượt '+(log.length+1)+' / 3</small>'+list(log,([q,r])=>'<p class="six-log">'+jp(q)+' → '+jp(r)+'</p>')+
   '<div class="hub-panel jp-model">'+jp(p[0])+'</div>'+listen(p[0])+'<details><summary>Xem nghĩa</summary>'+p[1]+'</details>'+
   '<input class="entry reply-six" placeholder="Gõ câu trả lời bằng kana" maxlength="120" aria-label="Lời đáp">'+
   buttons(btn('Gửi',()=>match(input().value)),native||speech?btn('Nói tiếng Nhật',mic):'')+feedback+
   (native||speech?'<small>Nhận dạng giọng nói có thể dùng dịch vụ trực tuyến của thiết bị.</small>':'<small>Thiết bị chưa hỗ trợ nhận dạng. Bạn có thể gõ hoặc chọn.</small>')+
   list(choices,(x,k)=>row('↳',jp(x),p[3+k*2],()=>accept(k)))+buttons(...choices.map((x,k)=>btn('▶ Mẫu '+(k+1),()=>speakClip(x)))))
  cleanup(()=>{live=false;if(window.receiveSix===receive)delete window.receiveSix;recognizer?.abort()})
 }
 const labels=['Nguyên mẫu','Lịch sự','Phủ định','Phủ định lịch sự','Quá khứ','Quá khứ lịch sự','Quá khứ phủ định','Quá khứ phủ định lịch sự','Thể て','Mong muốn']
 const sets=()=>state().sets6??=[]
 function dictionary(value='',offset=0,y=0){
  if(typeof value!=='string')value=''
  page('Từ điển cá nhân',learn,()=>'<input class="entry" type="search" placeholder="Kana, Kanji, Romaji hoặc nghĩa" aria-label="Tra từ">'+
   buttons(btn('Bộ từ của tôi',()=>mySets()),btn('Chia động từ',()=>verbPage(0)))+'<div id="six-results"></div>')
  function search(q,offset=0){
   const norm=s=>compact(s).toLowerCase()
   const query=norm(q)
   const results=groups.words.concat(groups.extended).filter(id=>[get(id).face,get(id).answer,get(id).detail].some(v=>norm(v).includes(query)))
   const matches=verbs.flatMap((v,i)=>v.slice(0,3).some(x=>norm(x).includes(query))?[i]:[])
   const target=area.querySelector('#six-results')
   function render(n){
    area.scrollTop=0
    target.innerHTML='<small>'+results.length+' từ · '+matches.length+' động từ</small>'+
     (n?'':list(matches.slice(0,query?21:2),i=>row('動',jp(verbs[i][0]),verbs[i][2],()=>verbPage(i))))+
     list(results.slice(n,n+10),id=>row(jp(get(id).face),get(id).answer,get(id).detail,()=>{const y=area.scrollTop;wordPage(id,()=>dictionary(q,n,y))}))+
     buttons(n?btn('Trước',()=>render(n-10)):'',results.length>n+10?btn('Sau',()=>render(n+10)):'')
   }
   render(offset)
  }
  area.querySelector('input').oninput=e=>search(e.target.value)
  area.querySelector('input').value=value
  search(value,offset);area.scrollTop=y
 }
 function wordPage(id,up=dictionary){
  if(id.startsWith("v"))return campus.academy.coach.eight.word(id,up)
  const c=get(id),index=+id.slice(1),topic=words[index][2]
  const i=verbs.findIndex(v=>v[1]===c.face||conjugate6(v[1],v[3]).includes(c.face))
  const example=course5.grammar.find(g=>g.parts.includes(c.face))
  page('Tra từ',up,()=>'<div class="hub-panel hub-face">'+picture(id)+jp(c.face)+'<small>'+c.detail+' · '+c.answer+'</small></div>'+audio(id)+
   ctx.nine.wordPanel(id)+ctx.seven.context(id)+(example?note(jp(example.text)+' · '+example.vi)+listen(example.text):'')+
   mainBtn('Thêm vào bộ từ',()=>mySets(id))+(i<0?'':wide('Chia động từ',()=>verbPage(i)))+
   '<h3>'+topic+'</h3>'+list(groups.words.filter(k=>k!==id&&words[+k.slice(1)][2]===topic).slice(0,4),k=>row('→',jp(get(k).face),get(k).answer,()=>wordPage(k))))
 }
 function mySets(id=null){
  const up=()=>id?wordPage(id):dictionary()
  page(id?'Thêm '+get(id).face:'Bộ từ của tôi',up,()=>'<input class="entry" maxlength="40" placeholder="Tên bộ từ" aria-label="Tên bộ từ">'+mainBtn('Tạo bộ từ',()=>{
   const name=area.querySelector('input').value.trim()
   if(!name||sets().length>=50||sets().some(a=>a.name===name))return show(note('Cần tên mới, tối đa 50 bộ.'))
   sets().push({name,ids:id?[id]:[]});save();mySets()
  })+feedback+list(sets(),(s,i)=>row(s.ids.length,esc(s.name),id?s.ids.includes(id)?'Đã có':'Thêm từ':'Mở bộ từ',()=>{
   if(id&&!s.ids.includes(id)){s.ids.push(id);save()}
   setPage(i)
  })))
 }
 function setPage(i){
  const s=sets()[i]
  page(s.name,()=>mySets(),()=> (s.ids.length?mainBtn('Luyện bộ từ',()=>drill(shuffle(s.ids).map(id=>({id,skill:'read'})),()=>setPage(i))):'')+
   wide('Tra thêm từ',dictionary)+list(s.ids,id=>buttons(btn(jp(get(id).face),()=>wordPage(id)),btn('Gỡ từ',()=>{s.ids=s.ids.filter(k=>k!==id);save();setPage(i)})))+
   wide('Xóa bộ từ',()=>{if(confirm('Xóa bộ từ này? Tiến độ học vẫn giữ nguyên.')){sets().splice(i,1);save();mySets()}}))
 }
 const subject=[['わたし','Tôi'],['あね','Chị tôi'],['ともだち','Bạn tôi']]
 const particle={'は':'Chủ đề · đọc wa','が':'Chủ thể hoặc đối tượng của sở thích','を':'Đối tượng · đọc o','へ':'Hướng · đọc e','で':'Nơi hành động hoặc phương tiện','に':'Thời điểm, đích hoặc nơi tồn tại','も':'Cũng','の':'Liên kết danh từ','と':'Cùng với','から':'Từ hoặc vì','まで':'Đến','か':'Câu hỏi','より':'Mốc so sánh'}
 function analyze(i){
  const g=course5.grammar[i]
  page('Phân tích câu',sentences,()=>'<div class="six-chips">'+list(g.parts,(w,j)=>btn(jp(w),b=>{
   const tooth=i===33&&j===2
   const role=tooth?'Danh từ · răng':particle[w]?'Trợ từ · '+particle[w]:w==='です'?'Kết câu lịch sự':courseGloss[w]
   for(const x of b.parentElement.children)x.classList.toggle('picked',x===b)
   show(note(jp(w)+' · '+role+'<br>'+g.rule))
  }))+'</div>'+note(g.vi)+listen(g.text)+feedback+wide('Xem lý thuyết',()=>grammarPage(i))+wide('Tạo câu khác',()=>verbPage(0))+
   mainBtn('Câu tiếp theo',()=>analyze((i+1)%36)))
 }
 function sentences(){
  page('Phòng ghép câu',learn,()=>mainBtn('Tạo câu và đổi thì',()=>verbPage(0))+buttons(btn('Dịch Việt → Nhật',()=>translate(true)),btn('Dịch Nhật → Việt',()=>translate(false)))+
   '<details><summary>So sánh các trợ từ</summary>'+list(Object.entries(particle),([w,v])=>row(jp(w),v,'Xem ví dụ',()=>analyze(course5.grammar.findIndex(g=>g.parts.includes(w)))))+'</details>'+
   list(course5.grammar,(g,i)=>row(i+1,g.title,jp(g.text),()=>analyze(i))))
 }
 function translate(reverse){
  const a=shuffle(course5.grammar).slice(0,4),g=a[0]
  let locked=false
  page(reverse?'Dịch sang tiếng Nhật':'Dịch sang tiếng Việt',sentences,()=>'<div class="hub-panel">'+(reverse?g.vi:jp(g.text))+'</div>'+list(shuffle(a),x=>wide(reverse?jp(x.text):x.vi,b=>{
   if(locked)return
   locked=true
   const ok=x===g
   b.classList.add(ok?'mint':'rose')
   saveDay(ok,'translation'+course5.grammar.indexOf(g),'grammar')
   show(note(jp(g.text)+' · '+g.vi+'<br>'+g.rule)+listen(g.text)+mainBtn('Tiếp tục',()=>translate(reverse)))
  }))+feedback)
 }
 function verbPage(i,form=1,who=0,obj=0){
  const v=verbs[i],forms=conjugate6(v[1],v[3])
  const other=[['りんご','táo'],['おちゃ','trà'],['しんぶん','báo'],['なまえ','tên'],['テレビ','tivi'],['パン','bánh mì'],['ラジオ','radio'],['ビデオ','video'],['バス','xe buýt'],['えいご','tiếng Anh'],['えいご','tiếng Anh'],['えき','ga'],['がっこう','trường'],['くに','quê hương'],['うち','nhà'],['しちじ','bảy giờ'],['うみ','biển'],['うち','nhà'],null,['そうじ','việc dọn dẹp'],['みせ','cửa hàng']][i]
  const noun=obj&&other?other:v.slice(4,6)
  const part=['いく','くる','かえる','おきる'].includes(v[1])?'に':['ねる','およぐ','あそぶ','はたらく'].includes(v[1])?'で':'を'
  const phrase=subject[who][0]+'は'+(other?noun[0]+part:'')+forms[form]
  const choose=(a,index)=>'<select class="entry">'+list(a,(name,j)=>'<option '+(index===j?'selected':'')+'>'+name+'</option>')+'</select>'
  page('Chia động từ',sentences,()=>choose(verbs.map(x=>x[0]+' · '+x[2]),i)+listen(v[1])+
   '<div class="hub-panel">'+jp(v[1])+' · Nhóm '+v[3]+'<p class="jp-model">'+jp(phrase)+'</p>'+labels[form]+(form===8?' · Dùng để nối câu':'')+'</div>'+
   buttons(btn(subject[who][1],()=>verbPage(i,form,(who+1)%3,obj)),other?btn(noun[1]+' · Đổi',()=>verbPage(i,form,who,1-obj)):'')+
   list(labels,(label,j)=>btn(label+' · '+jp(forms[j]),()=>verbPage(i,j,who,obj),'hub-wide '+(form===j?'picked':'')))+
   (groups.words.some(k=>get(k).face===v[1])?wide('Lưu vào bộ từ',()=>mySets(groups.words.find(k=>get(k).face===v[1]))):''))
  area.querySelector('select').onchange=e=>verbPage(e.target.selectedIndex,form,who)
 }
 return {letters,ink,pronounce,scenes,scene,dictionary,sets,mySets,setPage,wordPage,analyze,sentences,translate,verbPage}
}
