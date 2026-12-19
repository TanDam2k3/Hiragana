// Version 11 shares the original catalog and review history.
function validEleven(d){
 if(d===undefined)return true
 const texts=(x,n,m)=>Array.isArray(x)&&x.length<=n&&x.every(v=>typeof v==='string'&&v.length<=m)
 return (d?.active===undefined||typeof d.active==='boolean')&&[30,90,180,365].includes(d?.days)&&texts(d.history,20,60)&&texts(d.seen,600,20)&&texts(d.star,500,100)&&
 ['contrast','eco'].every(k=>typeof d[k]==='boolean')&&['until','timer','updated'].every(k=>Number.isSafeInteger(d[k])&&d[k]>=0)&&
 Array.isArray(d.diary)&&d.diary.length<=365&&d.diary.every(a=>Array.isArray(a)&&a.length===2&&Number.isSafeInteger(a[0])&&typeof a[1]==='string'&&a[1].length<=1200)
}
function mergeEleven(a,b){
 if(!a)return b
 const [x,y]=a.updated>=b.updated?[a,b]:[b,a]
 const join=(k,n)=>[...new Set([...x[k],...y[k]])].slice(0,n)
 return {...x,history:join('history',20),seen:join('seen',600),star:join('star',500),diary:[...new Map([...y.diary,...x.diary])].sort((a,b)=>b[0]-a[0]).slice(0,365)}
}
function makeEleven(ctx,eight,ten){
 const {area,L,btn,row,mainBtn,jp,esc,page,home,drill,state,save,saveDay,buttons,note,wide,status,feedback,show,cleanup,personal,learn,practiceMenu,tests,seven,nine}=ctx
 const {db,get,groups:G,day,skillNames}=L
 const data=()=>state().eleven??={days:90,history:[],seen:[],star:[],diary:[],contrast:false,eco:false,until:0,timer:0,updated:0}
 const commit=()=>{data().updated=Date.now();save()}
 const all=(a,f)=>a.map(f).join(''),panel=x=>'<section class="hub-panel ten-panel lab11">'+x+'</section>',fold=(t,x)=>'<details class="fold"><summary>'+t+'</summary>'+x+'</details>'
 const field=(hint,value='')=>`<input class="entry input9 field11" maxlength="60" aria-label="${esc(hint)}" placeholder="${esc(hint)}" value="${esc(value)}">`
 const input=()=>area.querySelector('.field11').value.trim()
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[a-zÀ-ỹ]/gi,c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'')).replace(/đ/g,'d').replace(/[\s。?!？！、.,]/g,'')
 const hear=s=>wide('Nghe mẫu',()=>seven.say(s))
 const rest=()=>data().until>=day()
 function goal(g){
  const re=g===4?/công ty|công việc|nhân viên|cuộc họp|giám đốc|đi làm|văn phòng|đồng nghiệp/:/ga tàu|du lịch|khách sạn|sân bay|tàu điện|vé tàu|xe buýt/
  return [...G.words,...G.extended].filter(id=>re.test(get(id).answer)).concat(G.dialog.filter(id=>g===5?/^c[567]-/.test(id):/^c[13]-/.test(id)),G.dialog)
 }
 const stages=()=>[
 ['Nhập môn',G.dialog.slice(0,5),'Nghe câu chào, nhắc lại và tự nói trước khi mở nghĩa.'],
 ['Hiragana',G.hiragana,'Mỗi chữ ghi một nhịp. Đọc きゃ trong một nhịp, きや trong hai nhịp.'],
 ['Katakana',G.kata,'Dùng cho nhiều từ mượn. Dấu ー kéo dài nguyên âm thêm một nhịp.'],
 ['Số và đời sống',[...G.number,...G.age,...G.dialog.slice(5)],'Chọn lượng từ theo vật. Khi nói tuổi, 20 tuổi đọc là はたち.'],
 ['Nền tảng N5',[...G.words,...G.kanji,...G.extended.filter(id=>vocab8[+id.slice(1)][3]===5)],'Đặt động từ ở cuối. Trong 水を飲みます, を chỉ thứ được uống.'],
 ['Mở rộng N4',G.extended.filter(id=>vocab8[+id.slice(1)][3]!==5),'Nối các hành động bằng thể て. 朝ご飯を食べて、学校に行きます。']]
 let cached
 function schedule(n){
  if(cached?.length===n)return cached
  const s=stages(),count=s.reduce((t,x)=>t+x[1].length,0),plan=[]
  let total=0
  s.forEach(([title,list,tip],i)=>{
   total+=list.length
   const days=Math.round(total/count*(n-6))+i+1-plan.length
   for(let j=0;j<days;j++)plan.push({title,tip,ids:list.slice(Math.floor(j*list.length/days),Math.floor((j+1)*list.length/days))})
  })
  return cached=plan
 }
 const passed=id=>state().done['learn11'+id]
 function path(){
  const d=data(),p=schedule(d.days),at=p.findIndex(x=>x.ids.some(id=>!passed(id)))
  const done=p.filter(x=>x.ids.every(passed)).length
  const total=p.reduce((n,x)=>n+x.ids.length,0)
  function stage([t,ids],index){
   const n=ids.filter(passed).length,active=p[at]?.title===t,complete=n===ids.length
   const days=all(p,(x,i)=>x.title!==t?'':btn(
    '<b>Ngày '+(i+1)+'</b><small>'+x.ids.length+' mục</small>'+(x.ids.every(passed)?icon('yes'):icon('right')),
    ()=>lesson(i),'lesson13',i===at?'aria-current="step"':''))
   return `<details class="stage13 ${active?'current':complete?'complete':''}">
    <summary><span class="node13">${complete?icon('yes'):index+1}</span>
     <span class="label13">${t}<small>${n} / ${ids.length} mục${active?' · Đang học':''}</small></span>${icon('right')}
    </summary><div class="days13">${days}</div></details>`
  }
  page('Giáo trình cá nhân',learn,()=>
   `<section class="lesson-now13">
     <div class="plan-count13"><span>${icon('calendar')} ${at<0?'Hoàn thành':'Ngày '+(at+1)+' / '+p.length}</span><span>${done} ngày đã xong</span></div>
     <progress aria-label="Số ngày đã hoàn thành" max="${p.length}" value="${done}"></progress>
     <h3>${at<0?'Đã hoàn thành giáo trình':p[at].title}</h3>
     <p>${at<0?'Chọn một chặng bên dưới để ôn lại.':p[at].tip}</p>
     ${mainBtn((at<0?'Ôn từ đầu':at===0&&!p[0].ids.some(passed)?'Bắt đầu học':'Học tiếp')+icon('arrow'),()=>lesson(Math.max(0,at)))}
    </section>`+
    '<h3 class="section13">Các chặng học</h3>'+all(stages(),stage)+
    '<h3 class="section13">Kế hoạch học</h3>'+
    fold('Thời lượng · '+d.days+' ngày',note('Đổi thời lượng vẫn giữ các mục đã đạt. Mỗi lượt tối đa 8 mục.')+
     all([30,90,180,365],n=>btn(n+' ngày · khoảng '+Math.ceil(total/n)+' mục/ngày',()=>{d.days=n;d.active=true;commit();path()},'hub-wide'+(n===d.days?' picked':''),'aria-pressed="'+(n===d.days)+'"')))+
    wide('Hành trình 90 ngày',()=>{d.active=false;commit();nine.journey()}))
 }
 function current(){
  if(!state().eleven?.active)return null
  const plan=schedule(data().days),i=plan.findIndex(x=>x.ids.some(id=>!passed(id)))
  return i<0?{title:'✓ Hoàn thành giáo trình',ids:[]}:{title:'Ngày '+(i+1)+'/'+plan.length+' · '+plan[i].title,ids:plan[i].ids.filter(id=>!passed(id))}
 }
 function lesson(i){
  data().active=true;commit()
  const p=schedule(data().days),x=p[i]
  parts(i+1,x.ids,path,true,x.tip,i+1<p.length?()=>lesson(i+1):path)
 }
 function parts(d,ids,up,custom=false,tip='',next=up){
  const key='block11'+d+'-',ok=id=>state().done[custom?'learn11'+id:key+id]
  const groups=Array.from({length:Math.ceil(ids.length/8)},(_,i)=>ids.slice(i*8,i*8+8))
  function menu(){
   page('Ngày '+d,up,()=>note(tip||'Mỗi lượt đạt 80% để qua bài.')+all(groups,(g,i)=>wide((g.every(ok)?'✓ ':'')+'Lượt '+(i+1)+' · '+g.filter(ok).length+'/'+g.length,()=>run(g)))+(ids.every(ok)?mainBtn('Tiếp tục',next):''))
  }
  function run(g){
   const write=g.filter(id=>/^[hkj]/.test(id))
   page('Ngày '+d+' · '+g.length+' mục',menu,()=>note('Chạm để nghe. Thử nhớ nghĩa trước khi mở đáp án.')+all(g,id=>fold(jp(get(id).face),note(esc(get(id).answer))+hear(get(id))))+status+
   buttons(btn('Tự nhớ',()=>drill(g.map(id=>({id,skill:'self'})),()=>run(g))),btn('Nghe',()=>drill(g.map(id=>({id,skill:'listen'})),()=>run(g))))+
   (write.length?wide('Tập viết',()=>drill(write.map(id=>({id,skill:'write'})),()=>run(g))):'')+
   wide('Tập đặt câu',()=>build(0,()=>run(g)))+mainBtn('Kiểm tra nhanh',()=>nine.quiz(g.map((id,i)=>nine.question(id,soundEnabled&&i%2)),()=>run(g),score=>{
    if(score*5<g.length*4)return wide('Ôn lượt này',()=>run(g))
    for(const id of g)state().done[custom?'learn11'+id:key+id]=1
    if(!custom&&ids.every(ok)){saveDay(true,'day9'+d,'course');const n=state().nine;while(n.at<90&&state().done['day9'+(n.at+1)])n.at++;delete n.resume}
    commit()
    return mainBtn(ids.every(ok)?'Hoàn thành ngày':'Lượt tiếp theo',ids.every(ok)?next:menu)
   })))
  }
  menu()
 }
 function forms([word,v,,group]){
  const base=v.slice(0,-1),i='うくぐすつぬぶむる'.indexOf(v.at(-1))
  const e=base+'えけげせてねべめれ'[i],o=base+'おこごそとのぼもろ'[i]
  const extra=group==='3'?(v==='くる'?['こられる','こよう','くれば']:['できる','しよう','すれば']):group==='2'?[base+'られる',base+'よう',v.slice(0,-1)+'れば']:[e+'る',o+'う',e+'ば']
  const kana=[...conjugate6(v,group),...extra]
  return [...kana,...kana.map(s=>word==='来る'?'来'+s.slice(1):word==='する'?s:word.slice(0,-1)+s.slice(base.length))]
 }
 let index
 function search(q){
  const k=norm(q)
  if(!k||k.length>60)return []
  if(!index){
   const rows=[...G.words,...G.extended].map((id,i)=>[examples9[i]?.[0]||get(id).face,get(id).audio,get(id).answer,id])
   index=[...rows,...lex11.map(([a,b,c])=>[a,b,c,'']),...sixData.verbs.map(v=>[...v.slice(0,3),'verb',v])].map(([a,b,c,id,v])=>({a,b,c,id,v,keys:[a,b,c,latin8(norm(b)),...(v?forms(v):[])].map(norm)}))
  }
  const near=t=>{
   if(k.length<4||Math.abs(t.length-k.length)>1)return false
   let i=0,j=0,d=0
   while(i<k.length&&j<t.length){if(k[i]===t[j]){i++;j++;continue}if(++d>1)return false;if(k.length>=t.length)i++;if(t.length>=k.length)j++}
   return d+k.length-i+t.length-j===1
  }
  const buckets=[[],[],[],[]]
  for(const r of index){
   const n=r.keys.includes(k)?0:r.keys.some(t=>t.startsWith(k))?1:r.keys.some(t=>t.includes(k))?2:r.keys.some(near)?3:-1
   if(n>=0)buckets[n].push({...r,near:n===3})
  }
  return buckets.flat()
 }
 function lookup(q='',offset=0,back=learn){
  const d=data(),results=search(q),matches=results.slice(offset,offset+12)
  const go=t=>{if(!norm(t)||t.length>60)return;d.history=[t,...d.history.filter(x=>x!==t)].slice(0,20);commit();lookup(t,0,back)}
  page('Tra từ ngoại tuyến',back,()=>field('Kana, Kanji, romaji hoặc nghĩa',q)+mainBtn('Tra từ',()=>go(input()))+status+
   (q?note(results.length+' kết quả · EN là nghĩa tiếng Anh')+all(matches,({a,b,c,id,v,near})=>fold((near?'Gần đúng · ':'')+esc(a)+' · '+esc(b),note((id?'':'EN · ')+esc(c))+hear(get(id)||b)+
   (v?note('Khả năng · Ý chí · Điều kiện')+note(forms(v).slice(10,13).join(' · '))+note(forms(v).slice(0,10).join(' · ')):id?ten.word(id):'')+
   (a.length>100?'':wide(d.star.includes(a)?'Bỏ lưu':'Lưu từ',()=>{d.star=d.star.includes(a)?d.star.filter(x=>x!==a):[a,...d.star].slice(0,500);commit();lookup(q,offset,back)}))+
   all([...new Set([...a])],ch=>{const x=kanji9.find(k=>k[0]===ch);return x?wide(esc(ch)+' · '+esc(x[3])+' · Từ ghép',()=>go(ch)):''})))+
   buttons(offset?btn('Trước',()=>lookup(q,offset-12,back)):'',results.length>offset+12?btn('Tiếp',()=>lookup(q,offset+12,back)):'')+wide('Tra từ khác',()=>lookup('',0,back)):'')+
   buttons(btn('Viết Kanji',()=>draw(go)),btn('Từ ảnh',nine.tools.extract))+
   fold('Tra theo bộ',all([...new Set(kanji9.map(x=>x[3].split(' (+')[0]))],r=>fold(esc(r),all(kanji9.filter(x=>x[3].split(' (+')[0]===r),x=>wide(esc(x[0]+' · '+x[1]),()=>go(x[0]))))))+
   (d.star.length?fold('Đã lưu · '+d.star.length,all(d.star,t=>wide(esc(t),()=>go(t)))):'')+
   (d.history.length?fold('Gần đây',all(d.history,t=>wide(esc(t),()=>go(t)))):''))
  area.querySelector('.field11').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go(input())}
 }
 function draw(go){
  const lines=[]
  page('Viết Kanji',()=>lookup(),()=>note('Viết đủ nét theo thứ tự. So khớp trong 500 chữ đã có mẫu.')+'<canvas class="draw11" width="400" height="400"></canvas>'+buttons(btn('Hoàn tác',()=>{lines.pop();paint()}),btn('Xóa',()=>{lines.length=0;paint()}))+mainBtn('Tìm chữ',()=>{const r=lines.length?handwriting.rank(lines):[];show(r.length?all(r,c=>wide(c,()=>go(c))):note('Chưa có kết quả. Hãy thử viết lại.'))})+feedback)
  const c=area.querySelector('canvas'),p=c.getContext('2d')
  let pointer=null
  function paint(){p.clearRect(0,0,400,400);p.lineWidth=6;p.lineCap='round';for(const l of lines){p.beginPath();for(const [x,y] of l)p.lineTo(x,y);p.stroke()}}
  function move(e){if(e.pointerId!==pointer||!lines.length||lines.at(-1).length>=500)return;const b=c.getBoundingClientRect();lines.at(-1).push([(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*400/b.height]);paint()}
  c.onpointerdown=e=>{if(pointer!==null||lines.length>=32)return;pointer=e.pointerId;c.setPointerCapture(pointer);lines.push([]);move(e)}
  c.onpointermove=move;c.onlostpointercapture=()=>pointer=null
 }
 const examples=[
 ['Hôm qua tôi đi học bằng xe buýt','きのう|バスで|学校に|行きました。','Hôm qua|Bằng xe buýt · で chỉ phương tiện|Đến trường · に chỉ đích đến|Đã đi · kết thúc bằng quá khứ lịch sự'],
 ['Sáng nay tôi đọc sách ở nhà','今朝|家で|本を|読みました。','Sáng nay|Tại nhà · で chỉ nơi hành động diễn ra|Sách · を chỉ đối tượng|Đã đọc'],
 ['Ngày mai tôi đi làm bằng tàu','明日|電車で|会社に|行きます。','Ngày mai|Bằng tàu|Đến công ty|Đi · không dùng quá khứ'],
 ['Vì trời mưa nên tôi ở nhà','雨が|降っているので、|家に|います。','Mưa · が đánh dấu chủ thể|Vì đang rơi · ので nêu lý do|Ở nhà · に chỉ vị trí|Có mặt · dùng cho người'],
 ['Tôi đã nhận sách từ bạn','私は|友達に|本を|もらいました。','Tôi là chủ đề|Bạn là người cho|Sách là vật nhận|Nhận · đổi góc nhìn sang người cho thì dùng あげる']]
 function build(i=0,up=learn,step=0){
  const [vi,line,tips]=examples[i],a=line.split('|')
  page('Tự ghép câu',up,()=>panel(esc(vi)+note(jp(a.slice(0,step).join('')+(step<a.length?'＿':''))))+status+
   (step<a.length?note(tips.split('|')[step])+all(shuffle(a.slice(step)),s=>wide(s,()=>s===a[step]?build(i,up,step+1):show(note('Thử lại theo thứ tự gợi ý. '+tips.split('|')[step]))))+feedback:
    hear(a.join(''))+mainBtn('Câu tiếp',()=>build((i+1)%examples.length,up)))+fold('Chọn câu',all(examples,([v],j)=>wide(v,()=>build(j,up))))+wide('So sánh mẫu ngữ pháp',nine.compare))
 }
 const extra=`Gửi hành lý|荷物を預けますか|Gửi hành lý chứ?|はい、このかばんです|いいえ、持っていきます
Đổi tiền|いくら両替しますか|Đổi bao nhiêu?|一万円です|五千円です
Tiệm tóc|どのくらい切りますか|Cắt bao nhiêu?|少しだけお願いします|三センチお願いします
Khách sạn|朝食を付けますか|Thêm bữa sáng chứ?|はい、二人分お願いします|いいえ、結構です
Rạp phim|どの席がいいですか|Bạn thích ghế nào?|前の席がいいです|後ろがいいです
Trả hàng|レシートはありますか|Có hóa đơn không?|はい、これです|なくしました
Hẹn bác sĩ|いつ来られますか|Khi nào bạn đến được?|明日の朝です|金曜日です
Mất đồ|何をなくしましたか|Bạn mất gì?|財布です|鍵です
Sửa xe|どこが壊れましたか|Hỏng ở đâu?|ブレーキです|ライトです
Công ty|資料を送りましたか|Gửi tài liệu chưa?|はい、送りました|まだです
Gọi điện|伝言はありますか|Có lời nhắn không?|電話をくださいと伝えてください|いいえ、ありません
Làm thêm|週に何日働けますか|Làm mấy ngày một tuần?|週に三日です|毎日働けます
Đặt bàn|禁煙席でいいですか|Ghế không hút thuốc nhé?|はい、お願いします|外の席がいいです
Bưu kiện|いつ届けましょうか|Giao khi nào?|今日の夜お願いします|明日お願いします
Dã ngoại|何を持っていきますか|Mang gì theo?|お茶を持っていきます|おにぎりです
Thư viện|何冊借りますか|Mượn mấy quyển?|一冊です|二冊です
Giao hàng|何階ですか|Tầng mấy?|三階です|一階です
Thuê nhà|駅から何分ですか|Cách ga mấy phút?|歩いて五分です|バスで十分です
Đi tàu|どこで乗り換えますか|Đổi tàu ở đâu?|新宿です|東京駅です
Cà phê|砂糖を入れますか|Cho đường không?|少しお願いします|いいえ、入れません`.split('\n').map(s=>s.split('|'))
 const scenes=[...turns10,...scenes8.map(([t,q,v,a,b,x,y])=>[t,q,v,a,'',x,b,'',y]),...extra.map(([t,q,v,a,b])=>[t,q,v,a,'','わかりました。',b,'','そうですか。'])]
 function role(){
  page('100 tình huống',practiceMenu,()=>mainBtn('Thử một tình huống',()=>speak(Math.floor(Math.random()*scenes.length)))+wide('Tạo hội thoại ngắn',conversation)+all(Array.from({length:10}),(_,i)=>fold((i*10+1)+'–'+(i*10+10)+' · '+scenes[i*10][0],all(scenes.slice(i*10,i*10+10),([t],j)=>wide((state().done['role11'+(i*10+j)]?'✓ ':'')+t,()=>speak(i*10+j))))))
 }
 function speak(i,reverse=false){
  const [t,q,v,a,av,x,b,bv,y]=scenes[i],options=reverse?[q]:[a,b,...(i===4?['一枚ください','袋をください','いいえ、結構です','袋はいりません']:[])]
  let done=false,rec
  function check(s){
   if(done)return
   const j=options.findIndex(z=>norm(z)===norm(s))
   if(j<0)return show(note('Chưa khớp mẫu. Cách khác vẫn có thể đúng. Hãy thử lại hoặc xem gợi ý.'))
   done=true;saveDay(true,'role11'+i,'talk')
   const reply=reverse?a:[x,y,'はい、一枚ですね。','はい、どうぞ。',y,y][j]
   show(panel(jp(reverse?s:q)+note(jp(reverse?reply:s))+(reverse?'':jp(reply))+note('Đã hoàn thành · '+t))+hear(reply)+mainBtn('Tình huống tiếp',()=>speak((i+1)%scenes.length,reverse)))
  }
  page(t,role,()=>panel(reverse?'Đặt câu hỏi · '+v:jp(q)+note(v))+status+(reverse?'':hear(q))+field('Nhập câu tiếng Nhật')+buttons(btn('Trả lời',()=>check(input())),btn('Nói',()=>{rec?.abort();rec=seven.recognize(check)}))+
   fold('Gợi ý câu',all(options,(s,k)=>wide(jp(s)+(!reverse&&[av,bv][k]?' · '+[av,bv][k]:''),()=>check(s))))+feedback+wide('Đổi vai',()=>speak(i,!reverse))+(i>=30&&i<80?fold('Lượt tiếp theo',all(follow9[i-30],s=>note(esc(s)))):''))
  cleanup(()=>{done=true;rec?.abort();if(window.receiveSix===check)delete window.receiveSix})
 }
 const pools=()=>[G.hiragana.slice(0,46),G.hiragana.slice(46),G.words,G.dialog,G.extended.filter(id=>vocab8[+id.slice(1)][3]===5),G.extended.filter(id=>vocab8[+id.slice(1)][3]!==5)]
 function conversation(){
  const [v,,meaning,polite,,,,object,vi]=shuffle(phrases10.filter(x=>['食べる','飲む','見る','読む','買う'].includes(x[0])))[0]
  const lines=[['一緒に'+object+'を'+polite.slice(0,-2)+'ませんか。','Cùng '+meaning+' '+vi+' nhé?'],['いいですね。何時にしますか。','Hay đấy. Mấy giờ nhỉ?'],['三時はどうですか。','Ba giờ được không?'],['はい、大丈夫です。','Vâng, được ạ.']]
  page('Hẹn cùng bạn',role,()=>note('Luyện lời mời · '+v)+all(lines,([s,m],i)=>panel((i%2?'B · ':'A · ')+jp(s)+fold('Xem nghĩa',note(m))+hear(s)))+status+mainBtn('Tạo hội thoại khác',conversation))
 }
 function listenLab(){
  page('Nghe từng câu',practiceMenu,()=>note('Chọn mức để nghe, chép hoặc nhắc lại. Chế độ rảnh tay cần giọng Việt và Nhật trên máy.')+all(['Âm đơn','Nhóm âm','Từ cơ bản','Hội thoại','Từ N5','Từ N4'],(t,i)=>row('耳',(i+1)+' · '+t,pools()[i].length+' mục',()=>audio(i)))+wide('Bàn phím Kana',nine.tools.keys))
 }
 function audio(level,index=0,speed=1){
  const pool=pools()[level],id=pool[index],c=get(id),word=c.audio,vi=c.answer
  const canWrite=[...word].every(ch=>kanaPaths[ch.normalize('NFD')[0]]||sixPaths[ch])
  let live=true,timer,token=0
  function play(auto=false,repeat=1){
   clearTimeout(timer)
   const seq=++token
   function say(s,next,vi=false){if(live&&token===seq&&!document.hidden)seven.say(!vi&&s===word?c:s,speed,ok=>{if(ok&&live&&seq===token)next()},vi,level===3&&index%2)}
   const next=()=>{if(!live||token!==seq||document.hidden)return;audio(level,(index+1)%pool.length,speed);area.querySelector('.auto11')?.click()}
   say(word,()=>{
    if(auto)timer=setTimeout(()=>say(vi,()=>say(word,()=>{
     const ex=level>=2&&level!==3&&examples9[G.words.length*(level!==2)+(+id.slice(1))]?.[2]?.[0]?.[0]
     if(ex)say(ex,next);else next()
    }),true),3000)
    else if(repeat>1)timer=setTimeout(()=>play(false,repeat-1),1300)
   })
  }
  let scored=false
  page('Nghe · '+(index+1)+' / '+pool.length,listenLab,()=>panel(mainBtn('Nghe · '+speed+'×',()=>play())+buttons(...[.7,1,1.2].map(r=>btn(r+'×',()=>audio(level,index,r))))+buttons(btn('Lặp 3 lần',()=>play(false,3)),btn('Rảnh tay',()=>play(true),'auto11'),btn('Dừng',()=>{token++;clearTimeout(timer);seven.stop()})))+status+
   field('Chép lại bằng tiếng Nhật')+wide('Kiểm tra',()=>{
    const s=input();if(!norm(s))return show(note('Hãy nhập điều bạn nghe được.'))
    const ok=[word,c.face].some(v=>norm(v)===norm(s))
    if(!scored){L.record(id,'listen',ok,ok?'':s);scored=true}
    show(note(ok?'Đúng rồi':'Đối chiếu · '+esc(word)))
   })+feedback+(canWrite&&word.length<=12?wide('Viết bằng tay',()=>pad(word,vi,word,3,()=>audio(level,index,speed))):'')+fold('Phụ đề',jp(c.face)+fold('Cách đọc',jp(word)+' · '+esc(latin8(word)))+fold('Nghĩa',note(esc(vi))))+voice.markup()+mainBtn('Tiếp theo',()=>audio(level,(index+1)%pool.length,speed)))
  voice.bind(area);cleanup(()=>{live=false;clearTimeout(timer);seven.stop();voice.reset()})
 }
 const counters=`人|người|ひとり ふたり さんにん よにん ごにん ろくにん ななにん はちにん きゅうにん じゅうにん
本|vật dài|いっぽん にほん さんぼん よんほん ごほん ろっぽん ななほん はっぽん きゅうほん じゅっぽん
枚|vật mỏng|いちまい にまい さんまい よんまい ごまい ろくまい ななまい はちまい きゅうまい じゅうまい
匹|thú nhỏ|いっぴき にひき さんびき よんひき ごひき ろっぴき ななひき はっぴき きゅうひき じゅっぴき
台|máy móc, xe|いちだい にだい さんだい よんだい ごだい ろくだい ななだい はちだい きゅうだい じゅうだい
冊|sách|いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ ななさつ はっさつ きゅうさつ じゅっさつ
杯|ly, bát|いっぱい にはい さんばい よんはい ごはい ろっぱい ななはい はっぱい きゅうはい じゅっぱい
回|lần|いっかい にかい さんかい よんかい ごかい ろっかい ななかい はっかい きゅうかい じゅっかい
階|tầng|いっかい にかい さんがい よんかい ごかい ろっかい ななかい はっかい きゅうかい じゅっかい
歳|tuổi|いっさい にさい さんさい よんさい ごさい ろくさい ななさい はっさい きゅうさい じゅっさい
着|bộ quần áo|いっちゃく にちゃく さんちゃく よんちゃく ごちゃく ろくちゃく ななちゃく はっちゃく きゅうちゃく じゅっちゃく
足|đôi giày, tất|いっそく にそく さんぞく よんそく ごそく ろくそく ななそく はっそく きゅうそく じゅっそく`.split('\n').map(s=>s.split('|'))
 function life(){
  page('Sống ở Nhật',learn,()=>row('数','12 lượng từ','Nghe và phân biệt biến âm',()=>count(0))+row('時','Ngày và giờ','Tập đọc ngày tháng, giờ tàu',clock)+row('円','Tính tiền','Đọc hóa đơn và trả lại tiền',()=>shop())+
   row('名','Điền biểu mẫu','Tên, địa chỉ và điện thoại',form)+wide('Đọc biển báo',nine.signs)+fold('Ứng xử nơi làm việc',all([['お先に失礼します','Xin phép về trước. Dùng khi đồng nghiệp còn làm việc.'],['お疲れさまです','Chào hoặc ghi nhận công sức đồng nghiệp.'],['少々お待ちください','Xin chờ một lát. Lời nhờ lịch sự với khách.'],['失礼します','Xin phép khi vào phòng hoặc kết thúc cuộc gọi.']],([s,v])=>wide(jp(s)+' · '+v,()=>seven.say(s))))+status)
 }
 function count(i){
  const [c,t,line]=counters[i],a=line.split(' ')
  page('12 lượng từ',life,()=>fold('Đổi loại · '+c+' · '+t,all(counters,([ch,v],k)=>wide(ch+' · '+v,()=>count(k))))+status+all(a,(s,j)=>wide(j+1+c+' · '+s,()=>seven.say(s)))+(i===9?wide('20歳 · はたち',()=>seven.say('はたち')):'')+mainBtn('Kiểm tra cách đọc',()=>nine.quiz(shuffle(a.map((s,j)=>({q:j+1+c+' · '+t,a:s,b:a[(j+1)%10],why:j+1+c+' · '+s}))),()=>count(i))))
 }
 const num=n=>japaneseNumbers.read(n).kana
 function dateText(m,d,h,min){
  const month=({4:'し',7:'しち',9:'く'}[m]||num(m))+'がつ'
  const date=['','ついたち','ふつか','みっか','よっか','いつか','むいか','なのか','ようか','ここのか','とおか'][d]||({14:'じゅうよっか',17:'じゅうしちにち',19:'じゅうくにち',20:'はつか',24:'にじゅうよっか',27:'にじゅうしちにち',29:'にじゅうくにち'}[d]||num(d)+'にち')
  const hour=({0:'れい',4:'よ',7:'しち',9:'く',14:'じゅうよ',17:'じゅうしち',19:'じゅうく'}[h]||num(h))+'じ'
  const f=min%10,minutes=!min?'':!f?(min>=20?num(Math.floor(min/10)):'')+'じゅっぷん':(min>=10?num(min-f):'')+['','いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん'][f]
  return month+' '+date+' '+hour+minutes
 }
 function clock(){
  const now=new Date(),date=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  page('Ngày và giờ',life,()=>panel('東京行き · Tàu đi Tokyo'+`<input class="entry field11" type="date" aria-label="Ngày" value="${date}"><input class="entry field11" aria-label="Giờ" type="time" value="07:30">`)+status+mainBtn('Đọc giờ khởi hành',()=>{
   const t=area.querySelector('[type=time]').value
   if(!input()||!t)return show(note('Hãy chọn cả ngày và giờ.'))
   const s=dateText(...input().split('-').slice(1).map(Number),...t.split(':').map(Number))
   show(panel(s)+hear(s));seven.say(s)
  })+feedback)
 }
 function shop(){
  const price=100+Math.floor(Math.random()*25)*10,total=price*2+180,diff=1000-total
  page('Tính tiền',life,()=>panel('おにぎり · '+price+'円 × 2<br>お茶 · 180円<br>お預かり · 1,000円')+field('お釣り · Tiền thừa là bao nhiêu?')+mainBtn('Kiểm tra',()=>{
   if(!/^\d+$/.test(input()))return show(note('Nhập số yên nguyên.'))
   show(note((+input()===diff?'Đúng rồi. ':'Xem lại. ')+'1.000 − '+total+' = '+diff+'円')+hear(num(diff)+'えん')+wide('Hóa đơn khác',shop))
  })+status+feedback)
 }
 function form(){
  page('Điền biểu mẫu',life,()=>note('Dùng dữ liệu giả để luyện. Các ô này không được lưu.')+field('フリガナ · Tên Katakana')+field('住所 · Địa chỉ, ví dụ 東京都新宿区1-2-3')+field('電話番号 · Ví dụ 090-1234-5678')+mainBtn('Xem lại',()=>{
   const [a,b,c]=[...area.querySelectorAll('.field11')].map(e=>e.value.normalize('NFKC').trim())
   show(note(!/^[ァ-ヺー・ 　]+$/.test(a)?'Tên cần viết bằng Katakana.':!b?'Hãy thử nhập địa chỉ.':!/^0\d{9,10}$/.test(c.replace(/[- ]/g,''))?'Số điện thoại mẫu cần 10 hoặc 11 chữ số, bắt đầu bằng 0.':'Đã đủ ba mục theo định dạng bài tập.'))
  })+feedback+wide('Tên Việt sang Katakana',nine.tools.name))
 }
 function ink(){
  const prompts=[['ね','ne','ね'],['り','ri','り'],['みず','nước','みず'],['がっこう','trường học','がっこう'],['おちゃ','trà','おちゃ'],['わたしはがくせいです','Tôi là học sinh','わたしわがくせいです'],['あしたいきます','Ngày mai tôi sẽ đi','あしたいきます']]
  page('Viết từ trí nhớ',practiceMenu,()=>note('Chọn gợi ý, sau đó viết từng chữ theo thứ tự.')+all(prompts,([s,label,sound])=>fold(label,all(['Tô nét','Mẫu mờ','Nhìn rồi ẩn','Nghe chép','Tự nhớ'],(t,i)=>wide(t,()=>pad(s,label,sound,i)))))+wide('Luyện các chữ khác',()=>ctx.drill([{id:G.hiragana[day()%46],skill:'write'}],ink)))
 }
 function pad(s,label,sound,i,back=ink){
  let timer
  page('Tập viết',back,()=>status+(i===3?hear(sound):'')+'<div class="pad11"></div>'+feedback)
  const host=area.querySelector('.pad11')
  const start=()=>mountTrainer(host,s,(ok,msg,helped)=>{
   const id=[...G.hiragana,...G.words].find(id=>get(id).face===s)
   if(ok&&id)L.record(id,'write',true,'',null,helped||i===2)
   show(note(ok?'Hoàn thành · '+s:esc(msg)+' Hãy so lại mẫu trước khi tự đánh giá.')+(ok?'':wide('Chưa chắc · Bỏ qua',back)+wide('Cần ôn thêm',()=>{if(id)L.record(id,'write',false);back()}))+wide('Viết lại',()=>pad(s,label,sound,i,back))+wide('Quay lại bài',back))
  },Math.min(i,2),i===3?'Nghe chép':label)
  if(i===2){host.innerHTML=panel(jp(s));timer=setTimeout(start,2200)}else start()
  if(i===3)seven.say(sound)
  cleanup(()=>clearTimeout(timer))
 }
 function exam(){
  page('Thi thử theo giờ',tests,()=>note('10 câu trong 3 phút. Hết giờ sẽ tổng kết các câu đã làm. Đây là bài tự luyện.')+all([5,4],n=>panel('<b>N'+n+'</b>'+buttons(btn('Từ vựng',()=>timed(n,false)),btn('Nghe',()=>timed(n,true)),btn('Ngữ pháp',()=>timed(n,'grammar')))))+wide('Xem lại lỗi',seven.mistakes))
 }
 function timed(n,listen,limit=180){
  const grammar=listen==='grammar',kind=grammar?'grammar':listen?'listen':'read',d=data()
  const pool=grammar?(n===4?patterns8:course5.grammar).map((_,i)=>'g'+n+'-'+i):G.extended.filter(id=>vocab8[+id.slice(1)][3]===n)
  const fresh=shuffle(pool.filter(id=>!d.seen.includes(kind+id)))
  const ids=[...fresh,...shuffle(pool.filter(id=>d.seen.includes(kind+id)))].slice(0,10)
  const qs=ids.map(id=>{
   if(!grammar)return nine.question(id,listen)
   const j=+id.split('-')[1]
   if(n===4)return {...nine.grammarQ(patterns8[j]),id}
   const g=course5.grammar[j]
   return {q:g.text,a:g.vi,b:shuffle(course5.grammar).find(x=>x.vi!==g.vi).vi,why:g.rule,id,kind:'grammar'}
  }),miss=[]
  let i=0,score=0,finished=false
  const end=Date.now()+limit*1000
  function finish(){
   if(finished)return
   finished=true
   const r=eight.data().results
   r.unshift([day(),'N'+n+' · '+(grammar?'Ngữ pháp':skillNames[kind]),score,qs.length]);r.splice(100);commit()
   page('Kết quả',exam,()=>panel('Đúng '+score+'/'+qs.length+note('Đã trả lời '+i+' câu'))+all(miss.concat(qs.slice(i)),t=>fold(jp(grammar?t.q:t.why),note(esc(t.a))+(grammar?note(esc(t.why)):hear(get(t.id)))))+status+
    (miss.length?mainBtn('Luyện lại lỗi',()=>nine.quiz(grammar?miss.map(({id,...q})=>q):miss,exam)):'')+wide('Đề khác',exam))
  }
  function run(){
   if(i===qs.length||Date.now()>=end)return finish()
   const t=qs[i],start=Date.now(),index=i
   page('N'+n+' · '+(i+1)+' / '+qs.length,exam,()=>'<b class="time11"></b>'+panel(t.audio?hear(get(t.id)||t.audio):jp(t.q))+status+all(shuffle([t.a,t.b]),v=>wide(esc(v),()=>{
    if(finished||index!==i)return
    if(Date.now()>=end)return finish()
    if(v===t.a)score++;else miss.push(t)
    if(grammar)saveDay(v===t.a,'test11'+t.id,'grammar');else L.record(t.id,kind,v===t.a,v===t.a?'':v,null,false,Date.now()-start)
    d.seen=[kind+t.id,...d.seen.filter(k=>k!==kind+t.id)].slice(0,600);commit();i++;run()
   })))
   const tick=()=>{const left=Math.ceil((end-Date.now())/1000);if(left<=0)return finish();area.querySelector('.time11').textContent='Còn '+left+' giây'}
   const timer=setInterval(tick,500);cleanup(()=>clearInterval(timer));tick()
  }
  run()
 }
 function apply(){
  for(const k of ['contrast','eco'])document.documentElement.classList.toggle(k+'11',!!state().eleven?.[k])
 }
 apply()
 function desk(){
  const d=data(),weak=L.errors().filter(e=>e.open).slice(0,6)
  const mistakes=L.errors().filter(e=>e.open&&e.wrong?.startsWith('Đã chọn ')).slice(0,5)
  const rows=weak.length?weak:Object.keys(db.cards).slice(-5).reverse().map(id=>({id}))
  page('Góc học của tôi',personal,()=>panel('<b>Hôm nay · '+(db.days[day()]?.total||0)+' lượt</b>'+note(weak.length?'Ôn trước · '+skillNames[weak[0].skill]+' · '+esc(get(weak[0].id).face):'Tiếp tục từ chặng đang học.')+mainBtn(weak.length?'Ôn 5 mục':'Mở giáo trình',weak.length?ten.quick:path))+
   fold('Mức nhớ từng kỹ năng',note('0 chưa vững · 1 nhận ra · 2 nhớ lại · 3 luyện được · 4 nhớ qua nhiều lượt · 5 duy trì')+all(rows,({id})=>panel(jp(get(id).face)+all(Object.entries(db.cards[id]?.practice||{}),([k,p])=>note(skillNames[k]+' · '+p.step+'/5'+(p.ms?' · '+(p.ms/1000).toFixed(1)+' giây':'')))))+wide('Báo cáo tuần',ten.report))+
   (mistakes.length?fold('Những cặp hay nhầm',all(mistakes,e=>panel(jp(get(e.id).face)+note(esc(e.wrong)+' → '+esc(e.skill==='listen'?get(e.id).face:get(e.id).answer))+wide('Thử lại',()=>drill([{id:e.id,skill:e.skill}],desk))))):'')+
   row('日','Lịch học','Xem theo tháng',()=>calendar())+row('文','Nhật ký','Viết 3–5 câu và kiểm tra',journal)+row('時','Tập trung',d.timer>Date.now()?'Đang chạy':'5, 15 hoặc 25 phút',()=>focus())+
   fold('Thẻ và tài liệu',wide('Nhập bảng tính',importPage)+wide('Tạo phiếu tập viết',sheet)+wide('Từ ảnh',nine.tools.extract)+wide('Bộ thẻ riêng',eight.custom)+wide('Sao lưu',ctx.backup))+
   fold('Tùy chỉnh',all([['contrast','Tăng tương phản'],['eco','Giảm hiệu ứng']],([k,t])=>wide((d[k]?'✓ ':'')+t,()=>{d[k]=!d[k];commit();apply();desk()}))+wide(rest()?'Tiếp tục học từ mới':'Nghỉ từ mới 7 ngày',()=>{d.until=rest()?0:day()+6;commit();desk()})))
 }
 function calendar(offset=0){
  const date=new Date(),m=new Date(date.getFullYear(),date.getMonth()+offset,1),y=m.getFullYear(),month=m.getMonth()
  page('Lịch học',desk,()=>buttons(btn('Trước',()=>calendar(offset-1)),btn('Tháng này',()=>calendar()),btn('Sau',()=>calendar(offset+1)))+panel('Tháng '+(month+1)+' / '+y+'<div class="month11">'+all('2 3 4 5 6 7 CN'.split(' '),s=>'<b>'+s+'</b>')+'<i></i>'.repeat((m.getDay()+6)%7)+all(Array.from({length:new Date(y,month+1,0).getDate()}),(_,i)=>{
   const n=db.days[Date.UTC(y,month,i+1)/86400000]?.total||0
   return '<span class="'+(n?'studied11':'')+'">'+(i+1)+'<small>'+n+'</small></span>'
  })+'</div>'+note('Số nhỏ là số lượt học trong ngày.')))
 }
 function journal(){
  const d=data(),today=d.diary.find(x=>x[0]===day())?.[1]||''
  page('Nhật ký',desk,()=>note('Hôm nay bạn đi đâu, đã làm gì và muốn làm gì ngày mai? Viết 3–5 câu. Bản nháp tự lưu trên máy.')+'<textarea class="entry journal11" maxlength="1200" aria-label="Nhật ký">'+esc(today)+'</textarea>'+mainBtn('Kiểm tra câu',()=>{const s=area.querySelector('textarea').value.trim();if(s)ten.tutor(journal,s.slice(0,200));else show(note('Hãy viết một câu trước.'))})+feedback+wide('Gợi ý viết',nine.tools.tutor)+wide('Nhật ký trước đây',eight.journal)+all(d.diary.filter(x=>x[0]!==day()),([k,s])=>fold(new Date(k*86400000).toISOString().slice(0,10),note(esc(s)))))
  area.querySelector('textarea').oninput=e=>{d.diary=[[day(),e.target.value],...d.diary.filter(x=>x[0]!==day())].slice(0,365);commit()}
 }
 function focus(){
  const d=data()
  function start(n){d.timer=n?Date.now()+60000*n:0;commit();focus()}
  page('Tập trung',desk,()=>panel('<b class="time11"></b>'+buttons(...[5,15,25].map(n=>btn(n+' phút',()=>start(n))))+wide('Dừng',()=>start(0)))+mainBtn('Vào học',home))
  const tick=()=>{const s=Math.max(0,Math.ceil((d.timer-Date.now())/1000));area.querySelector('.time11').textContent=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):d.timer?'Đã xong · Nghỉ một chút':'Chọn thời lượng'}
  tick();const timer=setInterval(tick,1000);cleanup(()=>clearInterval(timer))
 }
 function sheet(){
  page('Phiếu tập viết',desk,()=>field('Tối đa 10 chữ','あいうえお')+mainBtn('In hoặc lưu PDF',()=>{
   const chars=[...input()].filter(c=>/[ぁ-ゖァ-ヶ一-龯]/.test(c)).slice(0,10)
   if(!chars.length)return show(note('Nhập chữ Nhật để tạo phiếu.'))
   document.querySelector('#print11')?.remove()
   const div=document.createElement('div');div.id='print11';div.innerHTML=all(chars,c=>'<p><b>'+esc(c)+'</b><i>'+esc(c)+'</i>'+'<span></span>'.repeat(6)+'</p>');document.body.append(div)
   if(location.href.startsWith('file:///android_asset/'))location.href='hiragana://print';else window.print()
  })+feedback)
  cleanup(()=>document.querySelector('#print11')?.remove())
 }
 function csv(s){
  const sep=s.includes('\t')?'\t':',',out=[]
  let row=[],cell='',quoted=false
  for(let i=0;i<s.length;i++){
   const c=s[i]
   if(c==='"'){if(quoted&&s[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
   else if(!quoted&&(c===sep||c==='\n')){row.push(cell);cell='';if(c==='\n'){out.push(row);row=[]}}
   else cell+=c
  }
  if(quoted)throw Error()
  out.push([...row,cell]);return out
 }
 async function xlsx(buf){
  const v=new DataView(buf),u=i=>v.getUint16(i,true),l=i=>v.getUint32(i,true),xml={}
  let end=buf.byteLength-22
  while(end>=0&&l(end)!==0x06054b50)end--
  if(end<0||u(end+10)>256)throw Error()
  let i=l(end+16)
  for(let j=0;j<u(end+10);j++){
   if(l(i)!==0x02014b50)throw Error()
   const name=new TextDecoder().decode(buf.slice(i+46,i+46+u(i+28)))
   if(['xl/worksheets/sheet1.xml','xl/sharedStrings.xml'].includes(name)){
    const a=l(i+42),b=a+30+u(a+26)+u(a+28)
    if(l(i+24)>1500000||![0,8].includes(u(i+10))||xml[name])throw Error()
    let stream=new Blob([buf.slice(b,b+l(i+20))]).stream()
    if(u(i+10))stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
    let size=0
    const s=await new Response(stream.pipeThrough(new TransformStream({transform(chunk,c){size+=chunk.length;if(size>1500000)throw Error();c.enqueue(chunk)}}))).text()
    if(/<!DOCTYPE/i.test(s))throw Error()
    xml[name]=new DOMParser().parseFromString(s,'application/xml')
   }
   i+=46+u(i+28)+u(i+30)+u(i+32)
  }
  const strings=[...(xml['xl/sharedStrings.xml']?.querySelectorAll('si')||[])].map(x=>x.textContent)
  return [...xml['xl/worksheets/sheet1.xml'].querySelectorAll('row')].map(r=>['A','B'].map(col=>{
   const el=r.querySelector('c[r="'+col+r.getAttribute('r')+'"]')
   if(!el||el.querySelector('f'))return ''
   return el.getAttribute('t')==='s'?strings[+el.textContent]||'':el.textContent
  }))
 }
 function importPage(){
  let live=true
  page('Nhập bảng tính',desk,()=>note('CSV, TSV hoặc XLSX tối đa 1 MB. Hai cột đầu tiên của trang đầu là mặt trước và sau, không có tiêu đề. Tối đa 500 thẻ.')+'<input type="file" class="field11" accept=".xlsx,.csv,.tsv,text/csv,text/tab-separated-values,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" aria-label="Chọn bảng tính">'+feedback)
  cleanup(()=>live=false)
  area.querySelector('input').onchange=async e=>{
   const f=e.target.files[0];if(!f)return
   show('')
   try{
    if(f.size>1000000||!/\.(xlsx|csv|tsv)$/i.test(f.name))throw Error()
    const rows=/xlsx$/i.test(f.name)?await xlsx(await f.arrayBuffer()):csv(await f.text())
    if(!live||e.target.files[0]!==f)return
    const cards=eight.data().cards,seen=new Set(cards.map(x=>JSON.stringify(x))),pending=[]
    for(const r of rows){
     const a=r.slice(0,2).map(x=>x.trim())
     if(a.length!==2||a.some(x=>!x||x.length>120||/^[=+@]/.test(x))||seen.has(JSON.stringify(a)))continue
     seen.add(JSON.stringify(a));pending.push(a);if(cards.length+pending.length>=500)break
    }
    if(!pending.length||cards.length>=500)throw Error()
    show(note(esc(pending[0].join(' → ')))+mainBtn('Thêm '+pending.length+' thẻ',()=>{cards.push(...pending);commit();eight.custom()}))
   }catch{if(live)show(note('Không có thẻ mới hoặc tệp chưa phù hợp. Thử CSV UTF-8 và kiểm tra giới hạn thẻ.'))}
  }
 }
 function timerLabel(){
  const d=state().eleven
  if(!d?.timer&&!rest())return ''
  const left=Math.ceil((d.timer-Date.now())/60000)
  return wide((d.timer?(left>0?'Tập trung · Còn '+left+' phút':'Đã xong · Nghỉ một chút'):'Đang nghỉ từ mới'),d.timer?()=>focus():desk)
 }
 return {timerLabel,current,goal,rest,path,lesson,parts,schedule,lookup,search,forms,draw,build,role,speak,scenes,listenLab,audio,life,count,clock,dateText,shop,form,ink,pad,exam,timed,desk,calendar,journal,focus,sheet,importPage,csv,xlsx,apply}
}
