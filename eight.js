const hira8=s=>s.normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
function latin8(s){
 const a=hira8(s),extra={'ふぁ':'fa','ふぃ':'fi','ふぇ':'fe','ふぉ':'fo','ちぇ':'che','しぇ':'she','てぃ':'ti','でぃ':'di','じぇ':'je','うぃ':'wi','うぇ':'we','うぉ':'wo'}
 let r=''
 for(let i=0;i<a.length;i++){
  const c=a[i],two=a.slice(i,i+2),v=extra[two]||roman[two]
  if(v){r+=v;i++}
  else if(c==='ー')r+=r.slice(-1)
  else if(c==='っ')r+=(roman[a[i+1]]||'')[0]||''
  else if(c==='ん'&&/[あいうえおやゆよ]/.test(a[i+1]||''))r+="n'"
  else r+=roman[c]||c
 }
 return r
}
function sameReply8(a,b){
 const form=s=>hira8(s).replace(/[\s。！？、,.!?]/g,'').replace(/^お?水/,'みず').replace(/^おみず/,'みず').replace(/(を)?(ください|下さい|おねがいします|お願いします|いただけますか)$/,'ください').replace(/^はい(?=.{3})/,'')
 return form(a)===form(b)
}
function validExam8(e){
 if(e===undefined)return true
 const list=(a,n,check)=>Array.isArray(a)&&a.length===n&&new Set(a).size===n&&a.every(check)
 return !!e&&Number.isSafeInteger(e.until)&&e.until>0&&Number.isInteger(e.at)&&e.at>=0&&e.at<=20&&
  list(e.ids,14,id=>typeof id==='string'&&/^v\d{1,3}$/.test(id)&&learning.get(id)&&vocab8[+id.slice(1)]?.[3]===4)&&
  list(e.grammar,6,i=>Number.isInteger(i)&&!!patterns8[i])&&Array.isArray(e.misses)&&
  list(e.misses,e.misses.length,n=>Number.isInteger(n)&&n>=0&&n<e.at)
}
function validEight(d){
 const text=(s,l)=>typeof s==='string'&&s.length<=l
 return d===undefined||!!d&&validExam8(d.exam)&&typeof d.simple==='boolean'&&Array.isArray(d.cards)&&d.cards.length<=500&&d.cards.every(x=>Array.isArray(x)&&x.length===2&&x.every(v=>text(v,120)&&v.trim()))&&Array.isArray(d.entries)&&d.entries.length<=180&&d.entries.every(x=>Array.isArray(x)&&Number.isSafeInteger(x[0])&&text(x[1],600))&&Array.isArray(d.results)&&d.results.length<=100&&d.results.every(x=>Array.isArray(x)&&Number.isSafeInteger(x[0])&&text(x[1],60)&&Number.isSafeInteger(x[2])&&Number.isSafeInteger(x[3])&&x[2]>=0&&x[2]<=x[3]&&x[3]<=40)
}
function makeEight(ctx){
 const {area,L,btn,row,wide,buttons,mainBtn,jp,esc,page,home,drill,state,save,saveDay,note,feedback,status,show,cleanup,personal,learn,tests,practiceMenu,seven}=ctx
 const {db,groups,get,day}=L
 const data=()=>state().eight??={simple:false,cards:[],entries:[],results:[]}
 const native=location.href.startsWith('file:///android_asset/')
 const panel=s=>'<div class="hub-panel box8">'+s+'</div>'
 const fold=(title,s)=>'<details class="fold"><summary>'+title+'</summary>'+s+'</details>'
 const all=(a,f)=>a.map(f).join('')
 const input=(label,limit=120)=>'<input class="entry field8" maxlength="'+limit+'" placeholder="'+label+'" aria-label="'+label+'" autocomplete="off">'
 const hear=(s,label='Nghe')=>wide(label,()=>seven.say(s))
 const normalize=s=>hira8(s).toLowerCase().replace(/[\s。！？、,.!?]/g,'')
 const kanaMode=(text,reading)=>state().seven?.ruby===false||text===reading?jp(text):'<ruby lang="ja">'+esc(text)+'<rt>'+esc(reading)+'</rt></ruby>'
 const toggleRuby=again=>wide(state().seven?.ruby===false?'Hiện Furigana':'Ẩn Furigana',()=>{seven.current();state().seven.ruby=!state().seven.ruby;save();again()})
 function retention(p){
  if(p.step&&p.memory)return 'Ước tính nhớ '+schedule9.recall(p.memory,day())+'%'
  if(!p.step)return 'Chưa vững'
  const stability=p.stability||Math.max(1,p.next-p.last)
  return 'Ước tính nhớ '+Math.round(100/(1+Math.max(0,day()-p.last)/(9*stability)))+'%'
 }
 function pace(minutes){
  const times=Object.values(db.cards).flatMap(c=>Object.entries(c.practice||{}).filter(([k,p])=>k==='read'&&p.ms>0).map(([,p])=>p.ms)).sort((a,b)=>a-b)
  const factor=times.length<5?1:Math.max(.5,Math.min(1.35,6000/times[Math.floor(times.length/2)]))
  return Math.max(1,Math.min(8,Math.round(minutes/5*factor)))
 }
 const coach=()=>campus.academy.coach
 const nudge=()=>{
  const e=L.errors().find(e=>e.open)
  return e?note('Ưu tiên '+L.skillNames[e.skill].toLowerCase()+' · '+jp(get(e.id).face)+' · '+e.count+' lần cần ôn'):!Object.keys(db.cards).length?wide('Đã từng học? Thử 12 câu đầu vào',()=>ctx.exam('placement')):''
 }
 const summary=()=>nudge()+mainBtn('Ôn nhanh 3 phút',quick)
 function quick(){
  const ids=[...new Set([...L.errors().filter(e=>e.open).map(e=>e.id),...L.due(),...shuffle(seven.pool())])].slice(0,5)
  drill(ids.map(id=>({id,skill:'read'})),home)
 }
 function paths(){
  page('Học từng bước',learn,()=>panel('<b>'+seven.stageTitle()+'</b>'+note('Học có mẫu, tự nhớ, rồi quay lại kiểm tra sau một ngày.')+mainBtn('Học tiếp',()=>seven.stage(seven.current())))+wide('Ôn nhanh 3 phút',quick)+wide('Kiểm tra đầu vào',()=>ctx.exam('placement'))+wide(data().simple?'Hiện đầy đủ thư viện':'Thu gọn cho người mới',()=>{data().simple=!data().simple;save();learn()}))
 }
 const profileTop=()=>row('★','Thành tích và bài đã lưu','Nhật ký, thẻ tự tạo và huy hiệu',personalSpace)
 const testTop=()=>row('週','Đánh giá định kỳ','Ôn tuần, tháng và luyện N4',assessment)
 function library(){
  page('Từ và Kanji',learn,()=>mainBtn('Tìm trong 2.000 mục từ',()=>seven.search(false,library))+row('山','500 Kanji','Âm đọc, bộ thủ và tập viết',characters)+row('★','Thẻ của tôi',data().cards.length+' thẻ',custom)+note('Bộ cũ giữ nguyên thứ tự. Chọn nhóm để đọc, nghe hoặc ôn từ mở rộng.')+all([5,4,3],n=>fold(n===3?'Đọc thêm':'Tham khảo N'+n,all(groups.extended.filter(id=>vocab8[+id.slice(1)][3]===n).filter((_,i)=>i%20===0),id=>{
   const start=+id.slice(1),ids=groups.extended.slice(start,start+20).filter(k=>vocab8[+k.slice(1)][3]===n)
   return wide(get(id).face+' → '+get(ids.at(-1)).face+' · '+ids.length,()=>collection(ids))
  }))))
 }
 function collection(ids){
  const back=()=>collection(ids)
  page('Nhóm từ',library,()=>buttons(...['read','listen','self'].map(k=>btn(L.skillNames[k],()=>drill(ids.map(id=>({id,skill:k})),back))))+all(ids,id=>row('語',jp(get(id).face),get(id).answer,()=>word(id,back))))
 }
 function word(id,back=library){
  const c=get(id),[x,y,vi,,group]=vocab8[+id.slice(1)],v=group||sixData.verbs.find(t=>t[1]===y)?.[3]
  const again=()=>word(id,back)
  const related=kanji9.filter(([ch])=>x.includes(ch))
  const rom=state().romaji==='off'||state().romaji!=='on'&&db.cards[id]?.level>=(state().seven?.hide||2)?'':latin8(y)
  const samples=patterns8.filter(t=>t[1].replace(/[\[\]]/g,'').split(' ').includes(y)&&y.length>1).slice(0,2)
  const situations=scenes8.filter(t=>t.slice(3).some(line=>line.includes(x))&&x.length>1)
  const sentence=contexts8[x]?.split('|')[0]||situations[0]?.slice(3).find(line=>line.includes(x))||samples[0]?.[1].replace(/[\[\] ]/g,'')||'「'+x+'」はどういう意味ですか。'
  const meaning=contexts8[x]?contexts8[x].split('|')[1]:situations.length?'Tình huống · '+situations[0][0]:samples[0]?.[2]||'“'+x+'” có nghĩa là gì?'
  page('Học từ',back,()=>panel('<div class="big8">'+kanaMode(x,y)+'</div>'+note(rom)+'<b>'+esc(vi)+'</b>')+ctx.audio(id)+mainBtn('Tự nhớ',()=>drill([{id,skill:'read'}],again))+buttons(btn('Lưu thẻ',()=>addCard(x,vi)),btn('Gõ lại',()=>typing(id,again)))+status+
   ctx.nine.wordPanel(id)+(contexts8[x]?panel(jp(sentence)+note(esc(meaning))+hear(sentence,'Nghe câu')):'')+
   wide('Thêm vào bộ từ',()=>coach().mySets(id))+
   (v?fold('Chia động từ',all(conjugate6(y,v),(f,i)=>wide(['Từ điển','Lịch sự','Phủ định','Phủ định lịch sự','Quá khứ','Quá khứ lịch sự','Quá khứ phủ định','Quá khứ phủ định lịch sự','Thể て','Mong muốn'][i]+' · '+f,()=>seven.say(f)))):'')+
   all(related,t=>row(t[0],t[1],t[3],()=>character(t,again)))+toggleRuby(again))
 }
 function characters(){page('500 Kanji',library,()=>all(kanji9,t=>row(t[0],esc(t[1]),esc(t[2]),()=>character(t))))}
 function character(t,back=characters){
  const [ch,hv,vi,rad,on,kun,paths]=t,again=()=>character(t,back)
  const examples=groups.extended.concat(groups.kanji).filter(id=>get(id).face.includes(ch))
  const similar=kanji9.filter(x=>x!==t&&x[3].split(' ')[1]===rad.split(' ')[1])
  const tips={休:'Một người 亻 tựa cây 木 để nghỉ.',明:'Mặt trời 日 và trăng 月 cùng tỏa sáng.',林:'Hai cây 木 đứng cạnh nhau thành rừng thưa.',好:'Nhớ hai phần 女 và 子 cạnh nhau.',男:'Dùng sức 力 trên ruộng 田.',森:'Ba cây 木 tạo rừng rậm.'}
  page('Kanji · '+ch,back,()=>panel('<div class="big8">'+ch+'</div><b>'+esc(hv)+'</b> · '+paths.length+' nét'+note(esc(vi))+'Bộ '+esc(rad)+note('On · '+on.map(s=>s.replace(/[ぁ-ん]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))).join('、')+'<br>Kun · '+kun.join('、'))+note(tips[ch]||'Tìm bộ '+rad.split(' ')[1]+' trong mẫu rồi che chữ và viết lại.'))+mainBtn('Viết từng nét',()=>ink(ch,again))+ctx.nine.components(ch)+all(examples.slice(0,5),id=>wide(jp(get(id).face)+' · '+get(id).audio+' · '+get(id).answer,()=>seven.say(get(id))))+status+fold('So sánh cùng bộ',all(similar.slice(0,4),s=>wide(s[0]+' · '+s[1],()=>character(s,again)))))
 }
 function ink(ch,up,mode=0){
  page('Viết · '+ch,up,()=>buttons(btn('Tô mẫu',()=>ink(ch,up)),btn('Tự viết',()=>ink(ch,up,2)))+'<div class="trainer"></div>'+feedback)
  mountTrainer(area.querySelector('.trainer'),ch,(ok,error,hint)=>{
   saveDay(ok&&!hint,'ink8'+ch,'writing')
   show(note(esc(error)||(hint?'Đã tập theo mẫu':'Đã tự viết'))+mainBtn('Thử lại',()=>ink(ch,up,2)))
  },mode,ch)
 }
 const search=back=>[...kanji9.map((t,i)=>['kan8'+i,t[0],t[1]+' '+t[2]+' '+t[4].join(' '),()=>character(t,back)]),...patterns8.map(([title,s,v],i)=>['pat8'+i,title,s+' '+v,()=>pattern(i,back)]),...scenes8.map(([title,q,t],i)=>['sc8'+i,title,q+' '+t,()=>scene(i,0,back)])]
 function grammar(){
  page('80 mẫu ngữ pháp',learn,()=>note('Bắt đầu từ câu danh từ. Chạm từng mẫu, đọc ví dụ rồi thử điền phần còn thiếu.')+fold('Cơ bản · 36 mẫu',all(course5.grammar,(g,i)=>wide(g.title,()=>ctx.grammarPage(i))))+all(['Trợ từ và tính chất','Thứ tự, ý định và khả năng','Yêu cầu và hành động','Điều kiện và sắc thái'],(name,j)=>fold(name,all(patterns8.slice(j*11,j*11+11),([title],k)=>wide((state().done['p8'+(j*11+k)]?'✓ ':'')+title,()=>pattern(j*11+k))))))
 }
 function pattern(i,back=grammar){
  const [title,s,v,rule,bad]=patterns8[i],text=s.replace(/[\[\] ]/g,''),target=s.match(/\[(.*?)\]/)[1]
  page(title,back,()=>panel('<b>'+esc(v)+'</b><p lang="ja">'+s.replace(/\[.*?\]/,' ＿＿ ')+'</p>')+buttons(...shuffle([target,bad]).map(x=>btn(jp(x),b=>{
   b.parentElement.querySelectorAll('button').forEach(el=>el.disabled=true)
   saveDay(x===target,'p8'+i,'grammar')
   show(panel((x===target?'Đúng rồi':'Xem lại')+' · '+jp(text)+note(rule))+hear(text)+mainBtn('Mẫu tiếp theo',()=>pattern((i+1)%patterns8.length,back))+wide('Thử lại',()=>pattern(i,back)))
  })))+status+feedback+fold('Xem lý thuyết',note(rule)+jp(text)))
 }
 function situations(){
  page('50 tình huống',practiceMenu,()=>mainBtn('Hội thoại dài',ctx.nine.dialogs)+note('Chọn một vai để nghe và đáp. Nhận dạng giọng nói tùy thiết bị, có thể cần mạng.')+all(['Làm quen','Ăn uống','Mua sắm','Di chuyển','Đi làm','Đi học','Phòng khám','Sinh hoạt','Du lịch','Cần giúp đỡ'],(t,i)=>fold(t,all(scenes8.slice(i*5,i*5+5),([name],j)=>wide((state().done['life'+(i*5+j)]?'✓ ':'')+name,()=>scene(i*5+j))))))
 }
 function scene(i,m=0,back=situations){
  const [title,q,task,a,b,x,y]=scenes8[i],choices=[a,b]
  let active=true,mic,solved=false,first=true
  function answer(v){
   if(!active||solved)return
   const exact=choices.findIndex(t=>normalize(t)===normalize(v))
   const kana=readings8[i].indexOf(normalize(v))
   const k=exact>=0?exact:kana>=0?kana:choices.findIndex((t,j)=>sameReply8(t,v)||sameReply8(readings8[i][j],v))
   if(k<0){
    first=false
    show(note('Chưa khớp mẫu. Câu khác vẫn có thể đúng. Hãy kiểm tra lại chữ máy nhận được.')+wide('Xem hai cách đáp',()=>show(panel(jp(a)+'<br>'+jp(b)))))
    return
   }
   solved=true
   if(m&&first&&!area.querySelector('details')?.open)saveDay(true,'life'+i,'talk')
   const response=[x,y][k]
   show(panel('Bạn · '+jp(v)+note('Đối phương · '+jp(response))+note(first&&m?'Khớp lời đáp. Máy chỉ kiểm tra văn bản.':'Đã tập theo mẫu. Thử lại khi ẩn gợi ý.'))+hear(response,'Nghe phản hồi')+wide('Thử cách khác',()=>scene(i,m,back))+mainBtn('Tình huống tiếp',()=>scene((i+1)%50,m,back)))
   seven.say(response)
  }
  const field=()=>area.querySelector('.field8')
  page(title,back,()=>buttons(...['Có mẫu','Tự đáp','Thực chiến'].map((s,k)=>btn(s,()=>scene(i,k,back),k===m?'picked':'')))+panel(note(task)+(m===2?'':jp(q+'。'))+hear(q,'Nghe đối phương'))+status+
    (m?input('Nhập lời đáp')+buttons(btn('Nói',()=>{
     mic?.abort()
     mic=seven.recognize(text=>{
      if(!active||solved)return
      if(!text)return show(note('Chưa nghe được. Bạn có thể gõ lời đáp.'))
      field().value=text.slice(0,120)
     })
    }),btn('Gửi',()=>answer(field().value.trim()),'mint')):all(choices,(v,j)=>wide(kanaMode(v,readings8[i][j]),()=>answer(v))))+feedback+fold('Đối chiếu',jp(q)+'<br>'+kanaMode(a,readings8[i][0])+'<br>'+kanaMode(b,readings8[i][1])))
  cleanup(()=>{active=false;mic?.abort()})
  if(m===2)seven.say(q)
 }
 const sounds=[['し','ち','shi / chi'],['す','つ','su / tsu'],['じ','ぢ','じかん · はなぢ. Thường đồng âm, phân biệt qua chính tả.'],['ず','づ','みず · つづく. Thường đồng âm, xem từ gốc.'],['きて','きって','Đến đây / tem'],['おばさん','おばあさん','Cô, dì / bà'],['びょういん','びよういん','Bệnh viện / thẩm mỹ viện'],['あめ','あめ','Tokyo · 雨 (mưa) cao–thấp, 飴 (kẹo) thấp–cao. Nghe cao độ minh họa bằng hai tiếng bíp.']]
 function lab(){
  const group=(symbol,title,content)=>'<details class="lab-group13"><summary>'+icon(symbol)+'<span>'+title+'</span>'+icon('right')+'</summary><div>'+content+'</div></details>'
  page('Phòng nghe và gõ',practiceMenu,()=>
   '<section class="lab-start13">'+icon('headset')+'<h3>Nghe và chép chính tả</h3><p>Nghe một từ rồi gõ lại bằng tiếng Nhật.</p>'+
   mainBtn('Bắt đầu nghe '+icon('arrow'),()=>typing(shuffle(groups.words)[0],lab,true))+'</section>'+
   '<h3 class="section13">Luyện thêm</h3>'+
   row(icon('keyboard'),'Gõ bằng bàn phím Nhật','Nhìn từ và tập gõ',()=>typing(shuffle(groups.extended)[0],lab))+
   row(icon('book'),'Đọc và nói đuổi','Luyện đọc theo từng câu',seven.books)+
   group('wave','Phân biệt âm dễ nhầm',note('Chạm từng cặp để nghe. Chữ nhỏ ゃ ゅ ょ nối với chữ trước. っ và ん mỗi chữ giữ một nhịp.')+
    all(sounds,([a,b,t],i)=>row(icon('speaker'),jp(a)+' / '+jp(b),t,()=>contrast(i))))+
   group('speaker','Nghe rảnh tay',wide('Chọn nội dung và hẹn giờ',seven.radio)+
    (native?wide('Nghe khi tắt màn hình',()=>location.href='hiragana://background')+wide('Dừng nghe nền',()=>location.href='hiragana://silence'):
     '<section class="hub-panel listen15"><b>Nghe khi tắt màn hình</b><small>20 câu giao tiếp · Nghe rồi nhắc lại. Phát nền tùy trình duyệt.</small><audio aria-label="20 câu giao tiếp" controls preload="none" src="./listen.mp3"></audio></section>')))
 }
 function contrast(i){
  const [a,b,t]=sounds[i]
  let audio,source
  async function tone(index,rate){
   try{
    audio??=new AudioContext()
    await audio.resume()
    if(!audio||audio.state!=='running')return
    for(let j=0;j<2;j++){
     const o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+j*.3/rate
     o.frequency.value=j===index?284:205
     g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.08,start+.02)
     g.gain.linearRampToValueAtTime(0,start+.28/rate)
     o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+.29/rate)
    }
   }catch{if(area.querySelector('.hub-status'))area.querySelector('.hub-status').textContent='Chưa phát được âm minh họa.'}
  }
  const beats=s=>s.match(/.[ゃゅょ]?/gu).join(' ・ ')
  page('Nghe từng nhịp',lab,()=>note(t)+all([a,b],(s,j)=>panel('<b>'+jp(beats(s))+(i===7?(j?' 飴 ↗':' 雨 ↘'):'')+'</b>'+buttons(...[.65,.85,1].map(r=>btn(r+'×',()=>i===7?tone(j,r):seven.say(s,r))))))+status+wide('Bật / tắt tiếng nền nhẹ',async()=>{
   if(source){source.stop();source=null;return}
   try{
    audio??=new AudioContext()
    await audio.resume()
    if(!audio||audio.state!=='running'||source)return
    const buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),d=buf.getChannelData(0)
    for(let j=0;j<d.length;j++)d[j]=(Math.random()-.5)*.024
    source=audio.createBufferSource();source.buffer=buf;source.loop=true;source.connect(audio.destination);source.start()
   }catch{area.querySelector('.hub-status').textContent='Thiết bị chưa hỗ trợ tiếng nền.'}
  })+voice.markup()+wide('Cặp tiếp theo',()=>contrast((i+1)%sounds.length)))
  voice.bind(area)
  const stop=()=>{source?.stop();source=null;audio?.close();audio=null}
  document.addEventListener('visibilitychange',stop)
  cleanup(()=>{document.removeEventListener('visibilitychange',stop);stop()})
 }
 function typing(id,back,blind=false){
  const c=get(id)
  let checked=false
  function check(){
   const value=area.querySelector('.field8').value.trim()
   if(!value||checked)return
   checked=true
   const ok=normalize(value)===normalize(c.audio)||normalize(value)===normalize(c.face)
   if(blind)L.record(id,'listen',ok,ok?'':'Chính tả')
   else saveDay(ok,'type'+id,'typing')
   show(panel((ok?'Đúng rồi':'Gõ lại theo mẫu')+' · '+jp(c.audio)+' · '+esc(c.answer))+mainBtn('Từ tiếp theo',()=>typing(shuffle(groups[c.group])[0],back,blind))+wide('Làm lại',()=>typing(id,back,blind)))
  }
  page(blind?'Nghe và chép':'Luyện gõ',back,()=>panel(blind?'♪':jp(c.audio)+' · '+esc(c.answer))+ctx.audio(id)+input('Gõ bằng kana')+mainBtn('Kiểm tra',check)+feedback+note('Chuyển bàn phím sang tiếng Nhật. Gõ kyo để ra きょ, gõ kitte để ra きって.'))
  area.querySelector('.field8').onkeydown=e=>{if(!e.isComposing&&e.key==='Enter')check()}
 }
 function personalSpace(){
  const d=data(),n=Object.keys(state().done),achievements=[['Bước đầu',Object.keys(db.cards).length,1],['Đều đặn',L.streak(),7],['Tác giả',d.entries.length,3],['Đi Nhật',n.filter(x=>x.startsWith('life')).length,10],['Thử sức',d.results.length,5]]
  page('Thành tích và bài đã lưu',personal,()=>row('日','Nhật ký tiếng Nhật',d.entries.length+' bài',journal)+row('字','Thẻ tự tạo',d.cards.length+' thẻ',custom)+row('↔','Đồng bộ tiến độ','Ghép dữ liệu qua tệp cá nhân',ctx.backup)+note('Huy hiệu của bạn')+all(achievements,([t,x,y])=>panel((x>=y?'🏅 ':'☆ ')+t+' · '+Math.min(x,y)+' / '+y)))
 }
 function journal(){
  const d=data()
  page('Nhật ký tiếng Nhật',personalSpace,()=>ctx.nine.journalTools()+note('Hôm nay bạn đã làm gì? Thử bắt đầu bằng きょうは…')+'<textarea class="entry field8" maxlength="600" aria-label="Viết nhật ký" rows="4"></textarea>'+mainBtn('Lưu bài viết',()=>{
   const s=area.querySelector('textarea').value.trim()
   if(!s||d.entries.length>=180)return show(note('Nhập nội dung. Tối đa 180 bài, hãy sao lưu trước khi xóa.'))
   d.entries.unshift([day(),s]);save();journal()
  })+status+feedback+note('Nhật ký và thẻ cá nhân có trong tệp sao lưu.')+all(d.entries,([date,s],i)=>fold(new Date(date*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC'})+' · '+esc(s.slice(0,24)),panel(jp(s))+buttons(btn('Nghe',()=>seven.say(s.slice(0,280))),btn('Xóa',()=>{if(confirm('Xóa bài viết này?')){d.entries.splice(i,1);save();journal()}})))))
 }
 function addCard(a,b){
  const d=data(),el=[...area.querySelectorAll('.hub-status')].at(-1)
  if(!a||!b||a.length>120||b.length>120||d.cards.length>=500||d.cards.some(([x,y])=>x===a&&y===b)){
   el.textContent='Điền cả hai mặt, tránh trùng thẻ. Tối đa 500 thẻ.'
   return false
  }
  d.cards.unshift([a,b]);save();el.textContent='Đã lưu vào Thẻ của tôi.'
  return true
 }
 function custom(){
  const d=data()
  page('Thẻ tự tạo',personalSpace,()=>ctx.nine.customPanel()+input('Mặt trước · tiếng Nhật')+input('Mặt sau · nghĩa')+wide('Thêm thẻ',()=>{
   if(addCard(...Array.from(area.querySelectorAll('.field8'),el=>el.value.trim())))custom()
  })+status+(d.cards.length?mainBtn('Ôn '+d.cards.length+' thẻ',()=>reviewCustom(shuffle(d.cards)))+all(d.cards,([a,b],i)=>fold(jp(a),panel(esc(b))+buttons(btn('Nghe',()=>seven.say(a)),btn('Xóa',()=>{if(confirm('Xóa thẻ này?')){d.cards.splice(i,1);if(state().nine)state().nine.reviews=state().nine.reviews.filter(r=>r[0]!==JSON.stringify([a,b]));save();custom()}})))):''))
 }
 function reviewCustom(list,at=0){
  const [a,b]=list[at]
  page('Thẻ '+(at+1)+' / '+list.length,custom,()=>panel(jp(a))+hear(a)+status+mainBtn('Lật thẻ',el=>{
   el.outerHTML=panel(esc(b))+buttons(btn('Ôn lại',()=>{list.push(list[at]);reviewCustom(list,at+1)}),btn('Đã nhớ',()=>at+1===list.length?custom():reviewCustom(list,at+1)))
  }))
 }
 function assessment(){
  const d=data(),weak=L.errors().filter(e=>e.open)
  page('Đánh giá định kỳ',tests,()=>note('Điểm luyện tập trong app. Đề rút gọn không quy đổi thành điểm JLPT.')+mainBtn(d.exam?'Tiếp tục N4 · '+d.exam.at+' / 20':'Luyện N4 · 20 câu · 15 phút',()=>test(0))+all([7,14,30],n=>wide('Nhớ sau '+n+' ngày · '+(n===7?'ôn tuần':n===30?'ôn tháng':'giữa tháng'),()=>test(n)))+(weak.length?wide('Luyện lại '+weak.length+' lỗi',seven.mistakes):'')+wide('Xem 9 kỹ năng',seven.map)+all(d.results.slice(0,12),([date,label,ok,size])=>note(new Date(date*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC'})+' · '+esc(label)+' · '+ok+'/'+size)))
 }
 function test(days){
  const label=days?'Ôn '+days+' ngày':'Luyện N4'
  const pool=days?Object.keys(db.cards).filter(id=>db.cards[id].practice?.read?.last<=day()-days):groups.extended.filter(id=>vocab8[+id.slice(1)][3]===4)
  if(!pool.length)return page(label,assessment,()=>note('Chưa có thẻ đọc cách đây ít nhất '+days+' ngày. Hãy học một buổi trước.')+mainBtn('Học hôm nay',home))
  if(!days&&!data().exam){
   data().exam={until:Date.now()+900000,at:0,misses:[],ids:shuffle(pool).slice(0,14),grammar:shuffle(patterns8.map((_,i)=>i)).slice(0,6)}
   save()
  }
  const run=days?null:data().exam
  const questions=(run?.ids||shuffle(pool).slice(0,10)).map(id=>{
   const c=get(id)
   const opts=shuffle(groups[c.group]).filter(k=>get(k).face!==c.face).map(k=>get(k).answer)
   return {id,q:c.face,a:c.answer,opts:[...new Set([c.answer,...opts])].slice(0,4),why:c.audio}
  }).filter(x=>x.opts.length>1)
  if(run)for(const i of run.grammar){
   const [,s,v,why,bad]=patterns8[i],a=s.match(/\[(.*?)\]/)[1]
   questions.push({i,q:s.replace(/\[.*?\]/,'＿')+' · '+v,a,opts:[a,bad],why})
  }
  const end=run?.until,wrong=run?run.misses.map(n=>questions[n]):[]
  let at=run?.at||0,hits=at-wrong.length,finished=false
  function finish(){
   if(finished)return
   finished=true
   const d=data()
   if(run)delete d.exam
   d.results.unshift([day(),label,hits,questions.length]);d.results.length=Math.min(d.results.length,100);save()
   const retry=wrong.filter(x=>x.id).map(x=>({skill:'read',id:x.id}))
   page('Kết quả · '+label,assessment,()=>panel(hits+' / '+questions.length+note('Chưa làm · '+(questions.length-at)))+(retry.length?mainBtn('Ôn từ vừa sai',()=>drill(retry,assessment)):'')+all(wrong,q=>panel(esc(q.q)+' → '+esc(q.a)+note(esc(q.why))+(q.id?'':wide('Ôn mẫu',()=>pattern(q.i,assessment)))))+wide('Xem tiến độ',assessment))
  }
  function next(){
   if(at===questions.length||!days&&Date.now()>=end)return finish()
   const q=questions[at]
   let locked=false
   page(label,assessment,()=>note((at+1)+' / '+questions.length+' <b class="clock8"></b>')+panel(jp(q.q))+all(shuffle(q.opts),v=>wide(esc(v),()=>{
    if(locked||finished)return
    if(!days&&Date.now()>=end)return finish()
    locked=true
    const ok=v===q.a
    if(ok)hits++;else wrong.push(q)
    if(q.id)L.record(q.id,'read',ok,ok?'':v)
    else saveDay(ok,'p8'+q.i,'grammar')
    if(run){
     if(!ok)run.misses.push(at)
     run.at=at+1;save()
    }
    at++;next()
   })))
   if(!days){
    const tick=()=>{
     const left=Math.ceil((end-Date.now())/1000)
     if(left<=0)return finish()
     area.querySelector('.clock8').textContent=' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
    }
    const timer=setInterval(tick,500);cleanup(()=>clearInterval(timer));tick()
   }
  }
  next()
 }
 // Only explicit text selections inside a lesson are used. Never send queries to a server.
 const pop=document.createElement('aside')
 pop.className='lookup8';pop.hidden=true;pop.setAttribute('aria-live','polite')
 ctx.box.append(pop)
 const dismiss=()=>{pop.hidden=true;pop.replaceChildren()}
 const watcher=new MutationObserver(dismiss)
 watcher.observe(area,{childList:true})
 ctx.box.addEventListener('close',dismiss)
 document.addEventListener('selectionchange',()=>{
  const sel=window.getSelection()
  const q=sel?.toString().trim()
  if(!q||q.length>30||!area.contains(sel.anchorNode)||!area.contains(sel.focusNode)||!/[ぁ-んァ-ヶ一-龥]/.test(q))return
  explainSelection(q)
 })
 function explainSelection(q){
  const matched=[...groups.words,...groups.extended,...groups.kanji,...groups.hiragana,...groups.kata].map(get).find(c=>c.face===q||c.audio===q)
  const sign=kanji9.find(t=>t[0]===q)
  const other=!matched&&!sign&&ctx.eleven.search(q).find(x=>x.a===q||x.b===q)
  const meaning=other?other.b+' · '+(other.id?'':'EN · ')+other.c:matched?matched.audio+' · '+matched.answer:sign?sign[1]+' · '+sign[2]:'Chưa có trong bộ từ. Chọn riêng một từ hoặc nghe cả cụm.'
  pop.replaceChildren()
  const label=document.createElement('strong')
  label.textContent=q+' · '+meaning
  pop.append(label)
  for(const [name,fn] of [['Nghe',()=>seven.say(q)],['Đóng',dismiss]]){
   const el=document.createElement('button')
   el.textContent=name;el.onclick=fn;pop.append(el)
  }
  pop.hidden=false
 }
 // Pointer gesture on non-interactive Japanese text. Keep scrolling and selection available.
 let hold
 const cancelHold=()=>{clearTimeout(hold?.timer);hold=null}
 area.addEventListener('pointerdown',e=>{
  cancelHold()
  const node=e.target.closest('[lang=ja]')
  if(!node||node.closest('button,summary,a,textarea,[contenteditable]')||!e.isPrimary)return
  const q=node.textContent.trim()
  if(!q||q.length>30||!/[ぁ-んァ-ヶ一-龥]/.test(q))return
  hold={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{if(area.contains(node))explainSelection(q);cancelHold()},540)}
 })
 area.addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>9)cancelHold()})
 for(const name of ['pointercancel','pointerup','scroll'])area.addEventListener(name,cancelHold,{passive:true})
 const syncLink=()=>fold('Đồng bộ qua tệp',note('Xuất bản sao trên máy thứ nhất. Chuyển tệp riêng tư sang máy này rồi chọn ghép. Giữ cài đặt và bài đang làm trên máy này, lấy lần ôn mới nhất của từng kỹ năng. Không tự gửi dữ liệu lên mạng.')+'<label class="merge8"><input type="checkbox" id="merge8"> Ghép tiến độ khi mở tệp</label>')
 return {data,profileTop,testTop,pace,nudge,summary,retention,quick,paths,library,word,characters,character,grammar,pattern,situations,scene,lab,contrast,typing,personalSpace,custom,journal,assessment,test,syncLink,search}
}

// Merge validated snapshots conservatively. Reimporting the same snapshot never doubles counts.
function mergeEight(local,incoming){
 const result={...local},a=JSON.parse(local.study4),b=JSON.parse(incoming.study4)
 const localCards={...a.cards}
 for(const [id,c] of Object.entries(b.cards)){
  const own=a.cards[id]
  if(!own){a.cards[id]=c;continue}
  for(const [skill,p] of Object.entries(c.practice||{})){
   const set=own.practice??={},old=set[skill],key=skill+':'+id
   if(!old||p.last>old.last||p.last===old.last&&p.tries>old.tries){
    set[skill]=p
    if(b.errors[key])a.errors[key]=b.errors[key]
    else delete a.errors[key]
   }
  }
  const metrics=Object.values(own.practice||{})
  if(metrics.length){own.level=learning.mastery(own);own.due=Math.min(...metrics.map(p=>p.next))}
 }
 for(const [key,e] of Object.entries(b.errors))if(!localHas(e))a.errors[key]=e
 function localHas(e){return Object.hasOwn(localCards,e.id)}
 a.passed={...b.passed,...a.passed}
 for(const k of ['days','skills'])for(const [id,v] of Object.entries(b[k]))if(!a[k][id]||(v.total??v.tries)>(a[k][id].total??a[k][id].tries))a[k][id]=v
 result.study4=JSON.stringify(a)
 const x=JSON.parse(local.academy5),y=JSON.parse(incoming.academy5)
 if(!x)result.academy5=incoming.academy5
 else if(y){
  for(const k of ['done','saved'])x[k]={...y[k],...x[k]}
  if(y.eight&&!x.eight)x.eight=y.eight
  else if(y.eight)for(const k of ['entries','cards','results']){
   const items=x.eight[k],known=new Set(items.map(v=>JSON.stringify(v)))
   for(const v of y.eight[k])if(!known.has(JSON.stringify(v)))items.push(v)
  }
  if(y.nine&&!x.nine)x.nine=y.nine
  if(y.nine&&x.nine){
   const recent=new Map(x.nine.reviews.map(r=>[r[0],r]))
   for(const r of y.nine.reviews){
    const old=recent.get(r[0])
    if(!old||old[1][6]<r[1][6]||old[1][6]===r[1][6]&&old[1][3]<r[1][3])recent.set(r[0],r)
   }
   const kept=new Set((x.eight?.cards||[]).map(t=>JSON.stringify(t)))
   x.nine.reviews=[...recent.values()].filter(r=>kept.has(r[0]))
   while(x.nine.at<90&&x.done['day9'+(x.nine.at+1)])x.nine.at++
  }
  if(y.seven&&!x.seven)x.seven=y.seven
  if(y.seven&&x.seven)x.seven.stars=[...new Set(x.seven.stars.concat(y.seven.stars))]
  if(y.eleven)x.eleven=mergeEleven(x.eleven,y.eleven)
  if(y.ten)x.ten=mergeTen(x.ten,y.ten)
  result.academy5=JSON.stringify(x)
 }
 return result
}
