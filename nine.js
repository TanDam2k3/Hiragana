function validNine(x){
 return x===undefined||!!x&&Number.isInteger(x.at)&&x.at>=0&&x.at<=90&&typeof x.hand==='boolean'&&typeof x.focus==='boolean'&&Array.isArray(x.reviews)&&x.reviews.length<=500&&x.reviews.every(t=>Array.isArray(t)&&t.length===3&&typeof t[0]==='string'&&t[0].length<=500&&schedule9.valid(t[1])&&!!t[1]&&Number.isSafeInteger(t[2]))&&(!x.resume||Number.isInteger(x.resume)&&x.resume>0&&x.resume<=90)
}
function makeNine(ctx,eight){
 const {area,box,L,btn,row,wide,buttons,mainBtn,jp,esc,page,home,drill,state,save,saveDay,note,feedback,status,show,cleanup,personal,learn,tests,practiceMenu,seven}=ctx
 const {groups:G,get,day,db}=L,all=(a,f)=>a.map(f).join(''),fold=(t,x)=>'<details class="fold"><summary>'+t+'</summary>'+x+'</details>',panel=x=>'<section class="hub-panel box8 lesson9">'+x+'</section>'
 const data=()=>state().nine??={at:0,hand:false,focus:false,reviews:[]}
 const shuffle=a=>{a=a.slice();for(let n=a.length;n>1;n--){const i=Math.floor(Math.random()*n);[a[i],a[n-1]]=[a[n-1],a[i]]}return a}
 const hear=s=>wide('Nghe mẫu',()=>seven.say(s)),field='<input class="entry input9" autocomplete="off" maxlength="150" aria-label="Câu trả lời" placeholder="Nhập bằng tiếng Nhật">'
 const tools=tools9(ctx,eight,{panel,all,fold,hear,data,profile,study})
 const log=()=>state().seven?.events||[]
 function rest(){const a=log().slice(-3);return a.length===3&&a.every(([d,,ok])=>d===day()&&!ok)}
 const blocks=()=>[[7,'Hiragana',G.hiragana.slice(0,46)],[14,'Katakana',G.kata],[21,'Số và tuổi',[...G.number,...G.age]],[30,'Làm quen',G.dialog],[40,'Âm ghép và âm đục',G.hiragana.slice(46)],[55,'Từ trong đời sống',G.words],[70,'Kanji',G.kanji],[80,'Đọc hiểu',G.extended],[90,'Giao tiếp',G.dialog]]
 function batch(d){
  const a=blocks(),i=a.findIndex(([end])=>end>=d),[end,title,list]=a[i],start=a[i-1]?.[0]||0
  const boundary=n=>Math.ceil(n*list.length/(end-start)),offset=boundary(d-start-1),size=boundary(d-start)-offset
  return {title,ids:list.slice(offset,offset+size)}
 }
 const current=()=>Math.min(90,data().at+1),suggestions=()=>ctx.eleven?.current()?.ids||batch(current()).ids
 function today(){const custom=ctx.eleven.current();if(custom&&!data().focus)return wide(custom.title,ctx.eleven.path);return (data().focus?wide('Hiện đầy đủ',()=>{data().focus=false;save();home()}):'')+btn(icon('book')+(data().at===90?'✓ Ôn lại':rest()?'Nghỉ một chút · Ôn nhẹ':'Ngày '+(data().resume||current())+'/90')+' · '+batch(data().resume||current()).title+icon('right'),()=>rest()?remedy():ctx.ten.roadmap(),'hub-wide journey-link')}
 function after(){return L.errors().some(e=>e.open)?wide('Luyện lại lỗi vừa gặp',remedy):wide('Hành trình 90 ngày',journey)}
 function remedy(){const items=L.errors().filter(x=>x.open).slice(0,4).map(({id,skill})=>({id,skill}));drill(items.length?items:suggestions().slice(0,3).map(id=>({id,skill:'read'})),home)}
 function journey(){page('Hành trình 90 ngày',study,()=>mainBtn('Tiếp tục · Ngày '+current(),()=>daily(current()))+note('Tiến theo bài đã hoàn thành. Nghỉ vài ngày vẫn giữ nguyên vị trí.')+all(blocks(),([end,title],i,a)=>{
  const start=a[i-1]?.[0]||0
  return fold(title+' · '+(start+1)+'–'+end,all(Array.from({length:end-start},(_,j)=>start+j+1),d=>wide((state().done['day9'+d]?'✓ ':'')+'Ngày '+d,()=>daily(d))))
 }))}
 function daily(d){
  const {title,ids}=batch(d)
  data().resume=d;save()
  if(ids.length>8)return ctx.eleven.parts(d,ids,journey)
  page('Ngày '+d+' · '+title,journey,()=>note('Chạm để nghe rồi tự nhớ nghĩa. Đạt 80% ở lượt kiểm tra để qua bài.')+all(ids,id=>wide(jp(get(id).face)+' · '+esc(get(id).answer),()=>seven.say(get(id))))+status+mainBtn('Kiểm tra nhanh',()=>quiz(ids.map((id,i)=>question(id,soundEnabled&&i%2)),()=>daily(d),score=>{
   const pass=score*5>=ids.length*4
   saveDay(pass,'day9'+d,'course')
   while(data().at<90&&state().done['day9'+(data().at+1)])data().at++
   delete data().resume;save()
   return pass?mainBtn('Tiếp tục hành trình',journey):mainBtn('Ôn lại ngày '+d,()=>daily(d))
  }))+wide('Luyện thêm theo kỹ năng',()=>drill(ids.map(id=>({id,skill:/^[hk]/.test(id)?'write':id.startsWith('c')?'talk':'listen'})),()=>daily(d))))
 }
 const words9=[...G.words,...G.extended]
 function wordPanel(id){
  const i=+id.slice(1)+(id[0]==='v'?1000:0),t=examples9[i]
  if(!t)return ''
  const [form,pos,examples,pitch,phrase]=t,c=get(id),meaning=esc(c.answer)
  const related=words9.filter(k=>k!==id&&get(k).audio!==c.audio&&(get(k).audio.startsWith(c.audio.slice(0,2))||/[一-龥]/.test(form[0])&&get(k).face.includes(form[0]))).slice(0,4)
  const label=({接尾辞:'Hậu tố',連体詞:'Từ bổ nghĩa cho danh từ',接頭辞:'Tiền tố',名詞:'Danh từ',動詞:'Động từ',形容詞:'Tính từ đuôi い',形状詞:'Từ chỉ tính chất',副詞:'Phó từ',接続詞:'Liên từ',感動詞:'Thán từ',代名詞:'Đại từ'})[pos]||pos
  const mora=c.audio.match(/.[ゃゅょャュョァィゥェォ]?/gu)||[]
  const accent=pitch==null||pitch>mora.length?'':note('Cao độ · UniDic ['+pitch+']<br>'+mora.map((v,j)=>'<span class="tone9 '+((pitch===1?j===0:j>0&&(!pitch||j<pitch))?'high9':'')+'">'+jp(v)+'</span>').join('')+'<br>Gạch trên là âm cao, gạch dưới là âm thấp. '+(pitch?'Hạ giọng sau nhịp '+pitch+'.':'Không có điểm hạ trong từ.'))
  const usage=({接尾辞:'Đọc じょう sau danh từ để nói về một phương diện, như 安全上.',名詞:'Tìm trợ từ sau danh từ. Thử dùng từ này làm chủ đề với は.',動詞:'Tìm phần đuôi thay đổi khi chuyển sang thể lịch sự hoặc quá khứ.',形容詞:'Khi bổ nghĩa cho danh từ, giữ đuôi い.',形状詞:'Chú ý な trước danh từ và に khi bổ nghĩa hành động.',副詞:'Tìm hành động hoặc tính chất được bổ nghĩa.',接続詞:'Xem ý phía sau bổ sung hay đối lập với câu trước.',代名詞:'Xác định người hoặc vật được nhắc tới.',連体詞:'Đặt ngay trước danh từ.',接頭辞:'Phần này đứng trước từ chính.',感動詞:'Luyện nói theo tình huống và chú ý sắc thái.'})[pos]
  return ctx.ten.word(id)+fold('Cách dùng và ví dụ',panel(jp(form)+' · '+jp(c.audio)+(state().romaji==='off'||state().romaji!=='on'&&db.cards[id]?.level>=(state().seven?.hide||2)?'':' · '+esc(latin8(c.audio)))+note(esc(usage||''))+(phrase?note('Cụm từ · '+jp(phrase))+hear(phrase):'')+accent+note(esc(label||'Kiểm tra từ loại trong ngữ cảnh'))+note('Nhớ theo âm · '+jp(mora.join('・'))+' → '+meaning))+
   all(examples,([s,n,user])=>panel(jp(s)+hear(s)+note(n?'Tatoeba #'+n+' · '+esc(user)+' · CC BY 2.0 FR':'Câu luyện tập · Hiragana')))+
   (related.length?note('Gần âm hoặc cùng chữ')+all(related,k=>wide(jp(get(k).face)+' · '+esc(get(k).answer),()=>seven.say(get(k)))):'')+wide('Tự kiểm tra',()=>drill([{id,skill:'read'},{id,skill:'listen'}],learn)))
 }
 function components(ch){
  const parts=[...new Set([...(pieces9[ch]||'')])].filter(x=>x!==ch)
  const known=parts.map(c=>kanji9.find(t=>t[0]===c)).filter(Boolean)
  return parts.length?fold('Tách chữ · '+jp(parts.join(' + ')),note('Nhìn từng phần rồi ghép lại từ trí nhớ.')+all(known,t=>wide(jp(t[0])+' · '+esc(t[2]),()=>eight.character(t,()=>eight.character(kanji9.find(t=>t[0]===ch)))))):''
 }
 function study(){page('Giáo trình',learn,()=>row('日','Hành trình 90 ngày','Từ chữ cái đến giao tiếp',journey)+row('本','16 chương','Mẫu câu, hội thoại và bài tập',chapters)+row('比','12 cặp dễ nhầm','So sánh cách dùng',compare)+row('読','Tủ sách','150 bài đọc · Nhật ký và kế hoạch',books)+row('口','Giới thiệu bản thân','5 bài nói',intros)+row('駅','Đọc biển và thực đơn','12 tình huống thực tế',signs)+row('地','Khám phá Nhật Bản','Địa danh và nghề nghiệp',tools.map)+row('名','Tên Katakana','Gợi ý cách viết',tools.name))}
 function chapters(){page('16 chương',study,()=>all(chapters9,(name,i)=>row(i+1,name,'5 mẫu ngữ pháp · '+topics9[i].length+' hội thoại',()=>chapter(i))))}
 function chapter(i){page(chapters9[i],chapters,()=>note('Tình huống trong chương')+all(topics9[i],j=>wide(scenes8[j][0],()=>dialog(j,0,0,()=>chapter(i))))+note('Ngữ pháp theo thứ tự giáo trình')+all([0,1,2,3,4],k=>{const j=i*5+k;return wide((j+1)+' · '+(j<36?course5.grammar[j].title:patterns8[j-36][0]),()=>theory(j,()=>chapter(i)))}))}
 function theory(j,back){
  const g=course5.grammar[j],[name,s,v,r,bad]=g?[g.title,g.text,g.vi,g.rule,g.tip]:patterns8[j-36],text=s.replace(/[\[\]]/g,'')
  page('Mẫu '+(j+1),back,()=>panel('<b>'+esc(name)+'</b>'+note('Cách dùng · '+esc(r)))+panel('Cấu trúc'+note(jp(s))+hear(text)+note('Nghĩa · '+esc(v)))+panel('Lưu ý · '+esc(g?bad:'Tránh thay phần trong ngoặc bằng '+bad))+note('Che câu, tự nói lại từ nghĩa tiếng Việt. Đổi một từ rồi đọc lại.')+mainBtn('Làm bài',()=>g?ctx.grammarPage(j):eight.pattern(j,()=>theory(j,back)))+wide('So sánh mẫu dễ nhầm',compare)+status)
 }
 function compare(){page(compare9.length+' cặp dễ nhầm',study,()=>all(compare9,([t,s,r])=>fold(jp(t),panel(jp(s)+note(r))+all(s.split('／'),v=>wide(jp(v),()=>seven.say(v)))))+status)}
 function intros(){page('Giới thiệu bản thân',study,()=>all(intro9,([t,s,v])=>fold(t,panel(jp(s)+note(v))+hear(s)))+note('Thay tên và quê quán rồi ghi âm bài của bạn.')+status+voice.markup());voice.bind(area)}
 function signs(){quiz(shuffle(signs9).map(([q,k,a,b,c])=>({q,a,b,why:k+' · '+c+' = '+b})),study)}
 function books(){page('Tủ sách',study,()=>mainBtn('50 bài đọc gốc',seven.books)+note('100 bài ngắn · So sánh quá khứ và dự định')+all([0,1,2,3,4],j=>fold('Bài '+(51+j*20)+'–'+(70+j*20),all(story9.slice(j*20,j*20+20),([t],i)=>wide((state().done['story9'+(j*20+i)]?'✓ ':'')+t,()=>story(j*20+i)))))+note('Đọc thêm · Hội thoại')+all(scenes8,([t],i)=>row(i+1,t,'Hai góc nhìn',()=>read(i,0))))}
 function story(i){
  const [title,q,v,prompt,a,b]=story9[i]
  page(title,books,()=>panel(jp(q)+hear(q))+status+fold('Bản dịch',note(esc(v)))+mainBtn('Trả lời câu hỏi',()=>quiz([{q:prompt,a,b,why:v,kind:'story'}],()=>story(i),score=>{
   if(score){state().done['story9'+i]=true;save()}
   return i<99?wide('Bài tiếp theo',()=>story(i+1)):''
  })))
 }
 function read(i,v){
  const [t,q,task,a,b,x,y]=scenes8[i],[next,cue,reply,last]=follow9[i]
  const lines=v?[next,reply,last]:[q,a,x],right=v?cue:task,wrong=v?follow9[(i+1)%50][1]:scenes8[(i+1)%50][2]
  page(t,books,()=>panel(all(lines,(s,k)=>wide((k===1?'B':'A')+' · '+jp(s),()=>seven.say(s))))+status+mainBtn('B muốn nói gì?',()=>quiz([{q:lines[1],a:right,b:wrong}],()=>read(i,v)))+wide(v?'Phần trước':'Phần tiếp',()=>read(i,1-v)))
 }
 function dialogs(){page('Hội thoại dài',practiceMenu,()=>all(scenes8,([t,,task],i)=>row(i+1,t,task,()=>dialog(i))))}
 function dialog(i,m=0,step=0,up=dialogs,prior=0,clean=true){
  const [title,q,task,a,b,x,y]=scenes8[i],[next,cue,reply,last]=follow9[i]
  const prompt=step?next:q,target=step?reply:a
  let live=true,r,locked=false,help=m===0
  const submit=s=>{
   if(!live||locked)return
   if(!s.trim())return show(note('Chưa có câu trả lời. Thử gõ hoặc nói lại.'))
   const candidates=step?[reply,followKana9[i]]:[a,b,...readings8[i]]
   const norm=t=>hira8(t).replace(/[。、！？,.!? ]/g,'')
   const exact=candidates.findIndex(v=>norm(v)===norm(s))
   const k=exact>=0?exact:candidates.findIndex(v=>sameReply8(s,v))
   if(k<0){if(clean&&m!==0&&!help)saveDay(false,'long9'+i,'talk');clean=false;return show(note('Chưa khớp câu mẫu. Bạn có thể thử lại hoặc mở gợi ý.'))}
   locked=true
   const branch=step?prior:k%2
   if(step&&m!==0&&clean&&!help)saveDay(true,'long9'+i,'talk')
   show(panel(jp(step?last:branch?y:x)+hear(step?last:branch?y:x))+mainBtn(step?'Hoàn tất':'Tiếp tục',()=>step?up():dialog(i,m,1,up,branch,clean&&!help)))
  }
  page(title,up,()=>buttons(...['Có mẫu','Chọn','Gõ','Nói'].map((t,k)=>btn(t,()=>dialog(i,k,0,up),m===k?'picked':'')))+panel((step?note(jp(q)+' → '+jp(prior?b:a)+' → '+jp(prior?y:x)):'')+jp(prompt)+hear(prompt)+note(step?cue:task))+
   (m===0?wide(jp(target),()=>submit(target)):m===1?all(shuffle([...new Set([target,...(step?[]:[b]),scenes8[(i+7)%50][3]])]),s=>wide(jp(s),()=>submit(s))):field+buttons(btn('Trả lời',()=>submit(area.querySelector('.input9').value)),m===3?btn('Nói',()=>{r?.abort();r=seven.recognize(submit)}):''))+
   fold('Gợi ý',jp(target)+hear(target))+status+feedback)
  area.querySelector('details').ontoggle=e=>{if(e.target.open)help=true}
  cleanup(()=>{live=false;r?.abort()})
 }
 function question(id,audio=false){
  const c=get(id),other=shuffle(G[c.group]).map(get).find(t=>t.answer!==c.answer&&t.audio!==c.audio)
  return {q:audio?'Nghe rồi chọn nghĩa hoặc cách đọc':c.face,a:c.answer,b:other.answer,id,audio:audio?c.audio:'',why:c.face+' · '+c.audio,kind:audio?'listen':'read'}
 }
 function quiz(items,back,finish=()=>'',survival=false){
  if(!items.length)return page('Luyện tập',back,()=>note('Chưa có câu phù hợp.'))
  let score=0,miss=[]
  function run(i){
   const t=items[i]
   if(!t){
    page('Kết quả',back,()=>panel('<b>'+score+' / '+i+'</b>'+all(miss,m=>note(jp(m.audio||m.q)+' → '+esc(m.a))))+finish(score)+(miss.length?wide('Làm lại câu sai',()=>quiz(miss,back)):'')+wide('Quay lại',()=>back()))
    return
   }
   let done=false
   page('Câu '+(i+1)+' / '+items.length,back,()=>panel(jp(t.q)+(t.audio?hear(t.audio):''))+status+all(shuffle([t.a,t.b]),v=>wide(jp(v),()=>{
    if(done)return
    done=true
    const ok=v===t.a
    if(ok)score++;else miss.push(t)
    if(t.id)L.record(t.id,t.kind,ok,ok?'':v)
    saveDay(ok,'quiz9'+(t.id||t.q),t.kind||'quiz')
    show(panel((ok?'Đúng':'Đáp án · '+esc(t.a))+note(esc(t.why||'')))+mainBtn(i+1===items.length||survival&&!ok?'Kết quả':'Tiếp tục',()=>{if(survival&&!ok)items=items.slice(0,i+1);run(i+1)}))
   }))+feedback)
   if(t.audio)seven.say(get(t.id)||t.audio)
  }
  run(0)
 }
 const gameNames=['Trợ từ','Tìm bộ thủ','Đọc giờ','Gọi món','Sinh tồn','Từ vựng']
 function games(){page('Trò chơi nhanh',practice,()=>all(gameNames,(n,i)=>row(i+1,n,i===4?'Sai một câu là dừng':'5 câu',()=>game(i)))+wide('8 trò chơi khác',()=>campus.academy.coach.playroom.menu()))}
 function grammarQ([name,s,v,rule,bad]){return {q:s.replace(/\[.*?\]/,' ＿ ')+' · '+v,a:s.match(/\[(.*?)\]/)[1],b:bad,why:rule,kind:'grammar'}}
 function game(i){
  const list=[
   ()=>[
    ['','水 [を] 飲みます。','Tôi uống nước.','を đánh dấu đối tượng được uống.','で'],
    ['','学校 [で] 勉強します。','Tôi học ở trường.','で chỉ nơi thực hiện hành động.','を'],
    ['','机の上 [に] 本があります。','Trên bàn có sách.','に chỉ vị trí tồn tại.','で'],
    ['','友達 [と] 話します。','Tôi nói chuyện với bạn.','と chỉ người cùng trò chuyện.','が'],
    ['','私 [の] かばんです。','Đây là túi của tôi.','の nối người sở hữu và đồ vật.','へ'],
    ['','学校 [へ] 行きます。','Đi đến trường.','へ chỉ hướng đi.','が'],
    ['','私 [も] 学生です。','Tôi cũng là sinh viên.','も diễn tả ý cũng.','に']
   ].map(grammarQ),
   ()=>shuffle(kanji9).slice(0,5).map(([q,,,a])=>({q,a,b:shuffle(kanji9).find(t=>t[3]!==a)[3]})),
   ()=>['いち','に','さん','よ','ご','ろく','しち','はち','く','じゅう','じゅういち','じゅうに'].map((s,k,a)=>({q:(k+1)+':00',a:s+'じ',b:a[(k+1)%12]+'じ'})),
   ()=>[5,6,7,8,9].map(k=>({q:scenes8[k][2],a:scenes8[k][3],b:scenes8[k===9?5:k+1][3]})),
   ()=>shuffle(G.hiragana).slice(0,30).map((id,j)=>question(id,j%2)),
   ()=>shuffle(words9).slice(0,5).map(id=>question(id))
  ][i]()
  quiz(shuffle(list).slice(0,i===4?30:5),games,undefined,i===4)
 }
 function assessment(n){
  const pool=G.extended.filter(id=>vocab8[+id.slice(1)][3]===n)
  const ids=[...new Set([...L.errors().filter(e=>e.open&&pool.includes(e.id)).map(e=>e.id).slice(0,6),...shuffle(pool)])].slice(0,12)
  const grammar=n===4?shuffle(patterns8).slice(0,4).map(grammarQ):shuffle(course5.grammar).slice(0,4).map(g=>({q:g.text,a:g.vi,b:course5.grammar.find(h=>h.vi!==g.vi).vi,kind:'grammar',why:g.rule}))
  const read=shuffle(library7.slice(n===4?25:0,n===4?50:25)).slice(0,4).map(([,s,v,q,a,b])=>({q:s+' · '+q,a,b,why:v,kind:'story'}))
  quiz([...ids.map((id,i)=>question(id,i>=6)),...grammar,...read],testing,score=>{
   const r=eight.data().results;r.unshift([day(),'Tổng hợp N'+n,score,20]);r.splice(100);save()
   return note('Bài tự luyện, không quy đổi điểm JLPT.')
  })
 }
 function testing(){page('Kiểm tra theo kỹ năng',tests,()=>note('20 câu gồm từ vựng, nghe, ngữ pháp và đọc hiểu. Ưu tiên từ từng sai. Mức độ tham khảo.')+all([5,4],n=>wide('Luyện N'+n,()=>assessment(n)))+wide('Ôn lỗi đang mở',remedy)+wide('Xem báo cáo',report))}
 function report(){const events=log().filter(([d])=>day()-d<7),kinds={read:'Đọc',listen:'Nghe',grammar:'Ngữ pháp',story:'Đọc hiểu',writing:'Viết',talk:'Hội thoại',course:'Lộ trình',quiz:'Câu hỏi',custom:'Thẻ cá nhân'}
  page('Báo cáo kỹ năng',testing,()=>note('7 ngày gần nhất · lượt hoạt động đã ghi')+all(Object.entries(kinds),([k,v])=>{const xs=events.filter(t=>t[3]===k);return xs.length?panel(v+' · '+xs.filter(t=>t[2]).length+'/'+xs.length):''})+note('Tổng số lượt đúng theo thẻ')+all(Object.entries(db.skills),([k,x])=>panel(esc(L.skillNames[k]||k)+' · '+x.hits+'/'+x.tries))+wide('Luyện lại lỗi',remedy))}
 function practice(){page('Trạm thực hành',practiceMenu,()=>row('話','Hội thoại dài','50 tình huống · 4 cách tập',dialogs)+row('耳','Nghe lặp A–B','Tốc độ, hẹn giờ, ghi âm',()=>player())+row('遊','Trò chơi nhanh','Ôn bằng câu đố',games)+row('写','Học từ ảnh và văn bản','Tạo thẻ từ đoạn bạn đọc',tools.extract)+row('あ','Bàn phím Kana','Vuốt hoặc chạm',tools.keys)+row('文','Trợ giảng','Gợi ý cho bài viết',tools.tutor))}
 function player(i=0){
  const lines=i===50?eight.data().cards.map(t=>t[0]):[scenes8[i][1],scenes8[i][3],scenes8[i][5],follow9[i][0],follow9[i][2],follow9[i][3]]
  if(!lines.length)return eight.custom()
  let alive=true,timer,sleep,round=0
  const val=k=>+area.querySelector('#'+k).value
  const select=(k,label,xs,init)=>'<label class="choice9">'+label+'<select class="entry" id="'+k+'">'+all(xs,([n,v])=>'<option value="'+n+'" '+(n===init?'selected':'')+'>'+esc(v)+'</option>')+'</select></label>'
  const opts=lines.map((_,j)=>[j,j+1])
  function stop(){round++;clearTimeout(timer);clearTimeout(sleep);seven.stop();area.querySelectorAll('.line9').forEach(b=>b.classList.remove('picked'))}
  function start(){
   stop()
   const id=round,a=val('a9'),b=val('b9'),times=val('loop9')
   if(a>b)return show(note('Điểm A phải đứng trước hoặc trùng B.'))
   if(val('sleep9'))sleep=setTimeout(stop,val('sleep9')*60000)
   function next(j,n){
    if(!alive||round!==id||document.hidden)return
    area.querySelectorAll('.line9').forEach((x,k)=>x.classList.toggle('picked',k===j))
    seven.say(lines[j],val('speed9'),ok=>{
     if(!ok||round!==id||!alive)return
     if(j===b&&n===1)return stop()
     timer=setTimeout(()=>next(j===b?a:j+1,j===b?n-1:n),val('gap9')*1000)
    })
   }
   next(a,times)
  }
  page('Nghe lặp A–B',practice,()=>select('playlist9','Danh sách',scenes8.map(([s],j)=>[j,s]).concat([[50,'Thẻ của tôi']]),i)+'<div class="grid9">'+select('a9','A',opts,0)+select('b9','B',opts,lines.length-1)+all([['speed9','Tốc độ',[.5,.75,1,1.25,1.5],1],['loop9','Số lượt',[1,2,3,5,10],3],['gap9','Nghỉ (giây)',[0,1,2,4,6],2],['sleep9','Hẹn tắt (phút)',[0,5,10,20,30],0]],([k,l,a,d])=>select(k,l,a.map(v=>[v,v]),d))+'</div>'+buttons(btn('Phát',start,'picked'),btn('Dừng',stop))+feedback+status+all(lines,(s,j)=>btn((j+1)+' · '+jp(s),()=>{stop();seven.say(s,val('speed9'))},'hub-wide line9'))+voice.markup())
  area.querySelector('#playlist9').onchange=()=>player(val('playlist9'))
  document.addEventListener('visibilitychange',stop);voice.bind(area);area.querySelector(".voice-box").addEventListener("click",stop,true);cleanup(()=>{alive=false;stop();document.removeEventListener('visibilitychange',stop)})
 }
 function customPanel(){
  const cards=eight.data().cards,match=t=>data().reviews.find(r=>r[0]===JSON.stringify(t)),due=cards.filter(t=>(match(t)?.[2]||0)<=day())
  function review(i){
   if(!due[i])return eight.custom()
   const t=due[i],key=JSON.stringify(t)
   page('Ôn thẻ cá nhân',eight.custom,()=>panel(jp(t[0])+hear(t[0]))+status+mainBtn('Xem nghĩa',()=>show(panel(esc(t[1]))+buttons(...['Quên','Khó','Nhớ','Dễ'].map((s,k)=>btn(s,()=>{
    const mem=schedule9.review(match(t)?.[1],day(),k+1)
    data().reviews=[[key,mem,day()+(k?mem[2]:0)],...data().reviews.filter(r=>r[0]!==key)].slice(0,500)
    saveDay(k>0,'custom9','custom');review(i+1)
   })))))+feedback)
  }
  return due.length?wide('Ôn thẻ đến hạn · '+due.length,()=>review(0)):''
 }
 function profile(){page('Công cụ học',personal,()=>note('FSRS · Mức nhớ mong muốn. Mức cao cần ôn nhiều lần hơn. Áp dụng từ lần chấm kế tiếp.')+buttons(...[80,85,90,95].map(n=>btn(n+'%',()=>{records.write('target9',n);profile()},Number(records.get('target9')||90)===n?'picked':'')))+all([['hand','Một tay'],['focus','Trang chủ gọn']],([k,t])=>wide(t+' · '+(data()[k]?'Bật':'Tắt'),()=>{data()[k]=!data()[k];save();profile()}))+wide('Ôn thẻ tự tạo',eight.custom)+wide('Xuất Anki · '+(eight.data().cards.length||2000)+' thẻ',tools.anki)+wide('Sao lưu thư mục',tools.sync)+wide('Cài đặt hiển thị',()=>ctx.preferencesPage(profile))+status)}
 const links=[['本','Giáo trình','90 ngày · 16 chương · Bài đọc',study],['耳','Trạm thực hành','Hội thoại · Nghe lặp · Ảnh',practice],['試','Kiểm tra theo kỹ năng','N5 và N4 · Báo cáo',testing],['設','Công cụ học','FSRS · Xuất thẻ · Một tay',profile]]
 const top=i=>row(...links[i-1])
 const search=()=>[...links.map(([,t,s,f],i)=>['nine'+i,t,s,f]),...[[journey,'Hành trình 90 ngày'],[dialogs,'Hội thoại dài'],[player,'Nghe lặp A–B'],[tools.extract,'Học từ ảnh và văn bản'],[tools.keys,'Bàn phím Kana'],[tools.name,'Tên Katakana'],[intros,'Giới thiệu bản thân'],[compare,'12 cặp dễ nhầm'],[games,'Trò chơi nhanh'],[books,'Tủ sách']].map(([f,t],i)=>['nineTool'+i,t,'',()=>f()])]
 function applyView(title){
  box.classList.toggle('hand9',data().hand)
  box.classList.toggle('focus9',data().focus&&title==='Hôm nay')
 }
 let edge
 area.addEventListener('touchstart',e=>{const t=e.touches[0];edge=e.touches.length===1&&t.clientX<32&&!e.target.closest('canvas,input,textarea,select,button')?t:null},{passive:true})
 area.addEventListener('touchcancel',()=>{edge=null},{passive:true})
 area.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(edge&&t.clientX-edge.clientX>90&&Math.abs(t.clientY-edge.clientY)<40&&!box.querySelector('.hub-back').hidden)box.querySelector('.hub-back').click();edge=null},{passive:true})
 return {grammarQ,question,quiz,top,search,today,after,rest,suggestions,wordPanel,components,dialogs,customPanel,journalTools:()=>wide('Gợi ý viết',tools.tutor),applyView,tsv:tools.tsv,study,practice,profile,testing,journey,daily,chapter,chapters,compare,theory,signs,intros,books,story,read,player,games,game,report,assessment,dialog,tools,batch}
}
