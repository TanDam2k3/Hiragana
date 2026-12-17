const numberLesson=document.getElementById('numbers')
const openNumbers=(()=>{
 const box=numberLesson,body=box.querySelector('.num-body')
 const values=[1,20]
 const sets=[[0,1,2,3,4,5,6,7,8,9,10,11,15,20,21,99,100,300,600,800,1000,3000,8000,10000],
             [1,2,3,4,5,6,7,8,9,10,11,18,19,20,21,24,28,30,40,100]]
 let age=false,round=null
 const current=()=>values[+age]
 const read=n=>japaneseNumbers.read(n,age)
 const unit=()=>age?' tuổi':''
 const soundButton=(key,label)=>`<button data-say="${key}" ${soundEnabled?"":"disabled"} aria-label="${label}">${icon('speaker')}</button>`
 function readingText(n){
  const result=read(n)
  if(age&&n>10&&n<100&&n%10){
   return romanize(japaneseNumbers.read(n-n%10).kana)+' '+romanize(read(n%10).kana)
  }
  return result.parts.map(romanize).join(' ')
 }
 function explain(n){
  if(age){
   if(n===20)return 'Riêng 20 tuổi đọc là はたち (hatachi), không thêm さい. Từ 21 tuổi, ghép như thường. Ví dụ 21 là にじゅう + いっさい.'
   if(n%10===1||n%10===8)return (n%10===1?'いち → いっさい':'はち → はっさい')+'. Tuổi có chữ số cuối là '+n%10+' cũng đổi âm như vậy. Ngắt một nhịp ở っ trước さ.'
   if(n%10===0&&n<100)return 'Khi tuổi tròn chục, じゅう đổi thành じゅっさい. Bạn cũng có thể nghe じっさい. Riêng 20 tuổi là はたち.'
   if([4,7,9].includes(n%10))return 'Khi nói tuổi, dùng よん (4), なな (7), きゅう (9) trước さい.'
   return 'Thêm 歳 (さい, sai) sau số. Bạn cũng có thể gặp cách viết 才 thay cho 歳.'
  }
  if(!n)return 'Số 0 đọc là れい (rei) hoặc ゼロ (zero). Trong số ghép, bỏ qua hàng có chữ số 0.'
  if(n===10000)return 'Một vạn là 一万 (いちまん). Khác với 十, 百 và 千, ở đây cần đọc cả いち.'
  if(n<10)return 'Khi đếm, 4, 7, 9 còn có cách đọc し, しち, く. Trong bài này dùng よん, なな, きゅう.'
  const pieces=[1000,100,10,1].map(p=>Math.floor(n/p)%10*p).filter(Boolean)
  const changed=pieces.filter(p=>japaneseNumbers.changes[p])
  return (pieces.length>1?pieces.join(' + ')+' → '+pieces.map(p=>read(p).kana).join(' + ')+'. ':'')+
   (changed.length?'Chú ý biến âm ở '+changed.join(' và ')+'.':'10, 100 và 1.000 đọc là じゅう, ひゃく, せん. Bỏ いち ở đầu mỗi hàng này.')
 }
 function stop(){
  stopSound()
  box.querySelector('.playing')?.classList.remove('playing')
 }
 function listen(button){
  stop()
  if(!soundEnabled)return
  const parts=button.dataset.say==='value'?read(current()).parts.slice():[button.dataset.say]
  button.classList.add('playing')
  function next(){
   if(!parts.length){stop();return}
   const a=new Audio('data:audio/mpeg;base64,'+numberSounds[parts.shift()])
   activeSound=a
   a.onended=()=>{if(activeSound===a)next()}
   a.onerror=()=>{if(activeSound===a){stop();button.textContent='Thử lại'}}
   a.play().catch(a.onerror)
  }
  next()
 }
 function update(n){
  stop()
  const result=read(n)
  const panel=body.querySelector('.num-answer')
  if(!result){
   panel.textContent=age?'Nhập tuổi từ 1 đến 100.':'Nhập số từ 0 đến 10.000.'
   return
  }
  values[+age]=n
  body.querySelector('[data-step="-1"]').disabled=!read(n-1)
  body.querySelector('[data-step="1"]').disabled=!read(n+1)
  body.querySelectorAll('[data-value]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.value===n))
  panel.innerHTML=`<div class="num-reading"><small lang="ja">${result.written}</small>
   <strong lang="ja">${result.kana}</strong><b>${readingText(n)}</b>
   ${soundButton('value','Nghe cách đọc')}</div>
   <p class="num-tip">${explain(n)}</p>
   ${age?`<div class="num-example"><b lang="ja">${result.kana}です。</b> Tôi ${n} tuổi.</div>`:''}`
 }
 function show(){
  stop()
  box.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.age===+age))
  body.scrollTop=0
  if(round){question();return}
  body.innerHTML=`<div class="num-input"><button data-step="-1" aria-label="Giảm một">−</button>
   <label><input inputmode="numeric" type="text" maxlength="8" aria-label="${age?'Nhập tuổi':'Nhập số'}" value="${current()}">${unit()}</label>
   <button data-step="1" aria-label="Tăng một">+</button></div>
   ${soundEnabled?'':'<p>Bật âm thanh trong Cài đặt để nghe cách đọc.</p>'}
   <div class="num-answer"  aria-live="polite"></div>
   <button class="num-start" data-start>Luyện nhanh · 5 câu ${icon('right')}</button>
   <h3>${age?'Các tuổi dễ nhầm':'Chạm để xem cách đọc'}</h3>
   <div class="num-choices">${sets[+age].map(n=>`<button data-value="${n}">${n}</button>`).join('')}</div>
   ${age?`<h3>Hỏi tuổi</h3>
   <div class="num-phrase"><div><b lang="ja">なんさいですか。</b><small>Nansai desu ka? · Bạn bao nhiêu tuổi?</small></div>${soundButton('なんさいですか','Nghe câu hỏi tuổi')}</div>
   <div class="num-phrase"><div><b lang="ja">おいくつですか。</b><small>Oikutsu desu ka? · Cách hỏi lịch sự hơn</small></div>${soundButton('おいくつですか','Nghe câu hỏi lịch sự')}</div>
   <p>Nhớ phân biệt 20 là にじゅう, 20 tuổi là はたち, còn ngày 20 là はつか.</p>`:
   '<h3>Nhớ các số biến âm</h3><p>300 · さんびゃく<br>600 · ろっぴゃく<br>800 · はっぴゃく<br>3.000 · さんぜん<br>8.000 · はっせん</p><p>Đếm người, đồ vật hay tuổi cần dùng từ đếm phù hợp. Ví dụ ひとり là một người, ひとつ là một cái và いっさい là một tuổi.</p>'}`
  const input=body.querySelector('input')
  input.onfocus=()=>input.select()
  input.onblur=()=>{
   input.value=current()
   if(!body.querySelector('.num-reading'))update(current())
  }
  input.oninput=()=>update(/^\d+$/.test(input.value)?Number(input.value):NaN)
  input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
  update(current())
 }
 function question(){
  const n=round.list[round.index]
  if(n===undefined){
   body.innerHTML=`<h3>Đúng ${round.score} / 5 câu</h3>${round.list.map(x=>`<p>${round.missed.includes(x)?'Ôn lại':'✓'} · ${x}${unit()} · <b lang="ja">${read(x).kana}</b></p>`).join('')}
    <button data-start class="num-start">Luyện lại</button><button data-learn>Về bài học</button>`
   return
  }
  const pool=sets[+age].filter(x=>x!==n)
  const answers=shuffle([n,...shuffle(pool).slice(0,3)])
  body.innerHTML=`<div class="row"><b>Câu ${round.index+1} / 5</b><button data-learn>Về bài học</button></div>
   <h3>Đọc ${n}${unit()} thế nào?</h3>
   ${answers.map(x=>`<button lang="ja" data-answer="${x}">${read(x).kana}</button>`).join('')}
   <div class="num-feedback" role="status"></div>`
 }
 box.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('close' in d){box.close();return}
  if('say' in d){listen(b);return}
  if('age' in d||'learn' in d){
   if('age' in d)age=!!+d.age
   round=null;show()
  }else if('value' in d||'step' in d){
   const n='value' in d?+d.value:current()+Number(d.step)
   body.querySelector('input').value=n
   update(n)
   if('value' in d)body.scrollTop=0
  }else if('start' in d){
   const pool=sets[+age]
   const focus=age?[1,8,10,20,21,28,30]:[300,600,800,3000,8000]
   const priority=age?[20,shuffle(focus.filter(x=>x!==20))[0]]:shuffle(focus).slice(0,2)
   round={index:0,list:shuffle([...priority,...shuffle(pool.filter(x=>!priority.includes(x))).slice(0,3)]),score:0,missed:[]}
   show()
  }else if('answer' in d&&!b.disabled){
   const n=round.list[round.index],ok=n===+d.answer
   learning.record((age?'a':'n')+n,'read',ok,'Đã chọn '+read(+d.answer).kana)
   if(ok)round.score++;else round.missed.push(n)
   cue(ok?'correct':'wrong')
   body.querySelectorAll('[data-answer]').forEach(btn=>{
    btn.disabled=true
    if(+btn.dataset.answer===n)btn.classList.add('right')
    else if(btn===b)btn.classList.add('wrong')
   })
   const feedback=body.querySelector('.num-feedback')
   feedback.innerHTML=`<p><b>${ok?'Đúng rồi!':'Đáp án đúng'} · ${read(n).kana} (${readingText(n)})</b><br>${explain(n)}</p><button class="num-start" data-next>${round.index===4?'Xem kết quả':'Câu tiếp'}</button>`
   body.scrollTop=body.scrollHeight
  }else if('next' in d){round.index++;show()}
 }
 box.onclose=stop
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&box.open)stop()})
 return ()=>{round=null;show();showReadingPage(box);body.scrollTop=0}
})()
