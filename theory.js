// Each chapter uses recordings already bundled with the study decks.
const theoryBox=document.getElementById('theory')
const chapters=[
 {
  title:'Một thẻ chữ cho biết gì?',symbol:'あ',
  intro:'Bạn có thể bắt đầu dù chưa biết chữ Nhật nào. Hãy nhìn ba cách ghi cùng một từ dưới đây.',
  examples:[['ねこ','neko','mèo']],
  text:'<b>ねこ</b> là chữ Nhật. Hai chữ ね (ne) và こ (ko) ghép lại thành một từ. <b>neko</b> là cách ghi âm bằng chữ cái La-tinh, gọi là rōmaji. <b>Mèo</b> là nghĩa tiếng Việt.',
  note:'Tiếng Nhật dùng ba hệ chữ chính. Hiragana (ねこ) và Katakana (ネコ) ghi âm. Kanji (猫) là chữ mang nghĩa. Cả ba cách viết này đều đọc là neko. Trong app, bạn học Hiragana trước.',
  ask:'Nếu đề hỏi nghĩa của ねこ, bạn chọn gì?',answers:['neko','mèo'],right:1,why:'neko cho biết cách đọc. “Mèo” cho biết từ đó có nghĩa gì.',
  practice:'Mở Từ vựng, thử đoán nghĩa rồi lật một thẻ. Tìm dòng chữ Nhật, dòng phiên âm và dòng nghĩa.'
 },
 {
  title:'Năm âm đầu tiên',symbol:'い',
  intro:'Nguyên âm là âm bạn có thể phát ra riêng. Tiếng Nhật có năm nguyên âm. Chạm từng ô và đọc theo từ trái sang phải.',
  examples:[['あ','a'],['い','i'],['う','u'],['え','e'],['お','o']],
  text:'Bắt đầu với あ, miệng mở tự nhiên. Với い, kéo nhẹ hai khóe môi. Khi đọc う, môi ít tròn hơn khi đọc “u” tiếng Việt. Nghe mẫu để phân biệt え và お.',
  note:'Gõ một nhịp cho mỗi chữ trong hàng này. Dấu ・ chỉ chỗ tách nhịp trong bài học. Ví dụ い・え (i-e) có hai nhịp và nghĩa là nhà.',
  ask:'Hai chữ nào ghép thành i-e?',answers:['いえ','えい'],right:0,why:'Đọc từ trái sang phải trong app. い là i, え là e.',
  practice:'Vào Bảng chữ → Cơ bản. Che phiên âm ở hàng đầu rồi đọc lại cả năm chữ.'
 },
 {
  title:'Hiểu bảng 46 chữ',symbol:'か',
  intro:'Mỗi cột ứng với một nguyên âm theo thứ tự a, i, u, e, o. Nhiều hàng dùng chung âm đầu. Hàng k là ví dụ dễ nhìn nhất.',
  examples:[['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko']],
  text:'か đã ghi trọn âm ka. Bạn không cần viết thêm あ. Một số ô có cách đọc riêng, như し (shi), ち (chi), つ (tsu) và ふ (fu).',
  note:'Hàng y chỉ có や (ya), ゆ (yu), よ (yo). Hàng w có わ (wa) và を (thường đọc o khi làm trợ từ). ん (n) đứng riêng và chiếm một nhịp. Các ô trống là có chủ ý.',
  ask:'Hàng k, cột e là chữ nào?',answers:['き','け','こ'],right:1,why:'Cột thứ tư là e. Âm k đi với e thành ke, viết là け.',
  practice:'Mở Học chữ → Cơ bản. Đọc từng hàng trước, sau đó bật Xáo thẻ trong Cài đặt.'
 },
 {
  title:'Ghép chữ thành từ',symbol:'家',
  intro:'Đọc lần lượt từ trái sang phải. Bắt đầu với từ có hai chữ. Đọc từng phần rồi nối lại, giữ nhịp đều.',
  examples:[['いえ','i · e','nhà'],['いぬ','i · nu','chó'],['かさ','ka · sa','ô che mưa']],
  text:'Chữ い có cùng cách đọc trong いえ và いぬ. Chữ theo sau khác nhau nên từ và nghĩa cũng khác. Đọc được âm là bước đầu, sau đó bạn cần học nghĩa của cả từ.',
  note:'Thử nghe かさ rồi tự viết lại. Bạn cần hai chữ か và さ. Khi nói liền, không dừng lâu giữa hai nhịp.',
  ask:'Bạn nghe “inu”. Từ nào phù hợp?',answers:['いえ','かさ','いぬ'],right:2,why:'い ghi i và ぬ ghi nu. Ghép lại thành いぬ, nghĩa là chó.',
  practice:'Vào Tra từ → Tất cả chủ đề → Động vật. Tìm いぬ và ねこ rồi đọc trước khi xem nghĩa.'
 },
 {
  title:'Âm đục và âm bán đục',symbol:'ぱ',
  intro:'Hai nét nhỏ ゛ hoặc vòng tròn ゜ ở góc trên bên phải làm đổi cách đọc. Quan sát cùng một chữ gốc は.',
  examples:[['は','ha'],['ば','ba'],['ぱ','pa']],
  text:'Dấu ゛ tạo <b>âm đục</b>. Các hàng k, s, t, h thường chuyển thành g, z, d, b. Ví dụ か (ka) → が (ga), さ (sa) → ざ (za), た (ta) → だ (da).',
  note:'Vòng tròn ゜ tạo <b>âm bán đục</b> ở hàng h, cho âm đầu p. Hãy nhớ thêm じ và ぢ thường cùng đọc ji, ず và づ thường cùng đọc zu. Cần nhìn cách viết của từng từ.',
  ask:'Muốn viết pa, bạn chọn chữ nào?',answers:['ぱ','ば','は'],right:0,why:'Vòng tròn là dấu chuyển ha thành pa. Hai nét nhỏ tạo ba.',
  practice:'Trong Học chữ, đổi giữa Âm đục và Âm bán đục. So sánh ば・ぱ, び・ぴ và ぶ・ぷ.'
 },
 {
  title:'Chữ nhỏ tạo âm ghép',symbol:'ゃ',
  intro:'Trong các âm ghép dưới đây, chữ có vần i đi cùng ゃ, ゅ hoặc ょ nhỏ. Hai chữ được đọc gọn trong một nhịp.',
  examples:[['きゃ','kya'],['しゅ','shu'],['ちゃ','cha']],
  text:'き (ki) kết hợp với ゃ nhỏ thành きゃ (kya). Khi や có kích thước bình thường, きや được tách thành き・や (ki-ya), hai nhịp.',
  note:'Để ý cả dấu và cỡ chữ. きゃ là kya, còn ぎゃ là gya vì き có thêm hai nét. Trong ô luyện viết, vẫn viết き và ゃ ở hai vị trí riêng.',
  ask:'Cách viết nào chỉ có một nhịp?',answers:['きや','きゃ'],right:1,why:'Chữ ゃ nhỏ ghép với き thành một nhịp kya.',
  practice:'Chọn Âm ghép trong Bảng chữ. Đọc ngang bộ ba きゃ, きゅ, きょ rồi nghe từng thẻ.'
 },
 {
  title:'Trường âm là gì?',symbol:'う',
  intro:'Trường âm là nguyên âm được giữ dài thêm một nhịp. Độ dài có thể làm đổi nghĩa. Gõ tay chậm theo từng phần.',
  examples:[['おばあさん','o · ba · a · sa · n','bà'],['おとうさん','o · to · u · sa · n','bố']],
  text:'おばさん (obasan) là cô hoặc dì. おばあさん (obāsan) là bà. Trong từ thứ hai, giữ âm a của ば qua hai nhịp, không ngắt giọng ở giữa.',
  note:'Dấu ngang trong ā, ī, ū, ē, ō báo âm dài. Âm o dài thường viết với う như trong とう, đôi khi với お như こおり (nước đá). App cũng dùng ou để giúp bạn nhớ cách viết.',
  ask:'Từ nào có âm a dài?',answers:['おばあさん','おばさん'],right:0,why:'Chữ あ sau ば kéo dài âm a thêm một nhịp.',
  practice:'Chọn Học chữ → Trường âm. Lật thẻ và gõ tay theo các nhịp được tô màu.'
 },
 {
  title:'Âm ngắt và nhịp khi nghe',symbol:'っ',
  intro:'つ lớn đọc là tsu. っ nhỏ dành một nhịp để chuẩn bị cho phụ âm tiếp theo. Với k, bạn giữ lại một nhịp trước khi bật âm k.',
  examples:[['つ','tsu'],['きって','kitte','tem thư'],['がっこう','gakkō','trường học']],
  text:'Ở き・っ・て, đọc ki, giữ một nhịp rồi đọc te. Phụ âm viết đôi trong kitte giúp bạn nhận ra っ. Đọc きて (kite) sẽ mất nhịp ở giữa.',
  note:'が・っ・こ・う có bốn nhịp. Nhịp thứ hai là âm ngắt, hai nhịp cuối là âm o dài. Đây là lý do bạn thấy cả gakkō và gakkou.',
  ask:'きって có bao nhiêu nhịp?',answers:['Hai','Ba','Bốn'],right:1,why:'き, っ và て mỗi chữ chiếm một nhịp, dù っ không phát ra âm tsu.',
  practice:'Trong Kiểm tra → Luyện nghe, chọn Âm ngắt. Nghe chậm để đếm nhịp rồi nghe lại ở tốc độ thường.'
 },
 {
  title:'Viết một chữ từ các nét',symbol:'あ',
  intro:'Một nét bắt đầu khi đặt bút xuống và kết thúc khi nhấc bút lên. Hãy xem cách ba nét hợp thành chữ あ. Nét mới có màu đỏ, chấm đỏ là điểm đặt bút. Bạn có thể chọn chữ khác để xem từng nét.',
  strokes:true,examples:[['あ','a']],
  text:'Với <b>あ</b>, nét 1 đi ngang từ trái sang phải. Nét 2 bắt đầu phía trên, đi xuống cắt nét ngang. Nét 3 bắt đầu bên phải, vòng xuống dưới rồi uốn qua thân chữ.',
  note:'Khi viết trên màn hình, nhấc ngón tay giữa hai nét. Dấu ゛ có hai nét ngắn, dấu ゜ là một vòng. Chữ nhỏ vẫn cần giữ đúng hình.',
  ask:'Để viết あ theo mẫu, cần mấy nét?',answers:['Một','Hai','Ba'],right:2,why:'Nét ngang, nét dọc cong và nét vòng là ba nét riêng.',
  practice:'Vào Kiểm tra → Luyện viết → Cơ bản → Bắt đầu. Nhấn Chọn chữ, chọn a rồi thử viết. Chấm bài chỉ là gợi ý để bạn so với mẫu.'
 },
 {
  title:'Từ một từ đến một câu',symbol:'す',
  intro:'Một từ như ねこ (mèo) gọi tên sự vật. Bạn có thể ghép từ với mẫu câu 〜です để giới thiệu sự vật một cách lịch sự.',
  examples:[['ねこ','neko','mèo'],['いぬ','inu','chó']],
  text:'<b>これは ねこです。</b> (Kore wa neko desu.) nghĩa là “Đây là con mèo”. これ là “cái này”, は đánh dấu chủ đề đang nói đến. Ở đây は đọc là wa. Dấu 。 kết thúc câu.',
  note:'Thay ねこ bằng いぬ sẽ có これは いぬです。 (Đây là con chó). Thêm か vào cuối để hỏi これは いぬですか。 (Đây có phải là con chó không?). Khoảng trắng ở đây giúp bạn tách từ khi học.',
  ask:'Trong これは, chữ は đọc thế nào?',answers:['wa','ha'],right:0,why:'は làm trợ từ chỉ chủ đề nên đọc wa. Trong bảng chữ, は đứng riêng đọc ha.',
  practice:'Mở Từ vựng, chọn một thẻ đồ vật và thử thay vào mẫu これは 〜です。 Sau đó kiểm tra nghĩa bằng bài Đọc.'
 },
 {
  title:'Ghép số theo từng hàng',symbol:'十',
  intro:'Bắt đầu với 1 đến 5 là いち (ichi), に (ni), さん (san), よん (yon), ご (go). Tiếp theo là ろく (roku), なな (nana), はち (hachi), きゅう (kyū), じゅう (jū).',
  examples:[['じゅう','jū','10'],['にじゅう','nijū','20'],['にじゅういち','nijūichi','21']],
  text:'Số đứng trước 十 (10) cho biết có mấy chục. Số đứng sau cho biết thêm mấy đơn vị. 十二 là 10 + 2, đọc jūni. 二十 là 2 × 10, đọc nijū.',
  note:'百 (hyaku) là 100, 千 (sen) là 1.000, 一万 (ichiman) là 10.000. Có trường hợp đổi âm như 300 đọc さんびゃく (sanbyaku). Hãy tra từng số lớn trong bài Số đếm.',
  ask:'二十一 được ghép như thế nào?',answers:['10 + 2 + 1','2 × 10 + 1'],right:1,why:'二 đứng trước 十 nên có hai chục, thêm 一 là 21.',
  practice:'Mở Tra từ → Số &amp; tuổi → Số đếm. Nhập lần lượt 12, 20, 21. Thử đọc trước rồi nhấn loa.'
 },
 {
  title:'Hỏi và nói tuổi',symbol:'歳',
  intro:'Khi nói tuổi, thêm 歳 (さい, sai) sau số. Ví dụ 2 tuổi là にさい (nisai). Hãy nghe vài trường hợp đổi âm.',
  examples:[['いっさい','issai','1 tuổi'],['じゅっさい','jussai','10 tuổi'],['はたち','hatachi','20 tuổi']],
  text:'Tuổi tận cùng bằng 1 hoặc 8 thường kết thúc bằng いっさい hoặc はっさい. 10 tuổi đọc じゅっさい hoặc じっさい. Riêng 20 tuổi đọc はたち. Sang 21 tuổi, ghép にじゅう + いっさい.',
  note:'<b>なんさいですか。</b> (Nansai desu ka?) nghĩa là “Bạn bao nhiêu tuổi?”. Cách hỏi lịch sự hơn là おいくつですか。 (Oikutsu desu ka?). Nếu bạn 20 tuổi, trả lời はたちです。 (Hatachi desu.)',
  ask:'21 tuổi đọc thế nào?',answers:['にじゅういっさい','はたちいっさい'],right:0,why:'はたち chỉ dùng riêng cho 20 tuổi. 21 tuổi đọc nijū issai.',
  practice:'Trong Tra từ → Số &amp; tuổi → Nói tuổi, nhập tuổi của bạn. Nghe mẫu, thêm です rồi tự trả lời câu hỏi.'
 }
]

const theoryBody=theoryBox.querySelector('.theory-body')
let chapterIndex=-1
function openTheory(){
 stopSound()
 theoryBox.showModal()
 theoryMenu()
}
function backTheory(){
 if(chapterIndex>=0)theoryMenu()
 else theoryBox.close()
}
function theoryMenu(){
 stopTheorySound()
 chapterIndex=-1
 const saved=records.get('theoryChapter')
 const last=chapters.findIndex(c=>c.title===saved)
 const index=Math.max(0,last)
 const groups={0:'Làm quen với chữ Nhật',4:'Dấu và nhịp đọc',8:'Viết và dùng từ',10:'Số đếm và tuổi'}
 theoryBody.innerHTML=`<button class="theory-resume" data-lesson="${index}"><span><small>${last<0?'Mới học tiếng Nhật? Bắt đầu ở đây':'Đọc tiếp · Bài '+(index+1)}</small>${chapters[index].title}</span>${icon('right')}</button>
 ${chapters.map((c,i)=>`${groups[i]?`<h3>${groups[i]}</h3>`:''}
 <button class="theory-row" data-lesson="${i}"><span lang="ja">${c.symbol}</span><b>${i+1}. ${c.title}</b>${icon('right')}</button>`).join('')}`
 theoryBody.scrollTop=0
}
function strokeSteps(letter){
 const paths=handwriting.paths(letter)
 return '<div class="stroke-steps">'+paths.map((_,step)=>`<div><svg viewBox="0 0 109 109" aria-hidden="true">${paths.slice(0,step+1).map(d=>`<path d="${d}"/>`).join('')}</svg>Nét ${step+1}</div>`).join('')+'</div>'
}
function drawStrokes(letter){
 const preview=theoryBody.querySelector('.stroke-preview')
 preview.innerHTML=strokeSteps(letter)
 for(const svg of preview.querySelectorAll('svg')){
  const start=svg.querySelector('path:last-child').getPointAtLength(0)
  svg.insertAdjacentHTML('beforeend',`<circle cx="${start.x}" cy="${start.y}" r="4"/>`)
 }
 const speaker=theoryBody.querySelector('.stroke-picker button')
 speaker.dataset.clip=letter
 speaker.setAttribute('aria-label','Nghe chữ '+letter)
}
function showChapter(i){
 stopTheorySound()
 const c=chapters[i]
 chapterIndex=i
 records.put('theoryChapter',c.title)
 theoryBody.innerHTML=`<div class="lesson-top"><button data-menu>${icon('left')} Mục lục</button><span>Bài ${i+1} / ${chapters.length}</span></div>
 <h3 tabindex="-1">${c.title}</h3><p>${c.intro}</p>
 ${c.strokes?`<div class="stroke-picker"><label>Chọn chữ<select aria-label="Chọn chữ xem từng nét">${alphabet.map(([kana,rom])=>`<option value="${kana}">${kana} · ${rom}</option>`).join('')}</select></label><button ${soundEnabled?'':'disabled'}>${icon('speaker')}</button></div><div class="stroke-preview"></div>`:`<div class="lesson-samples ${c.examples.length===5?'vowels':''}">${c.examples.map(([jp,rom,meaning])=>`<button data-clip="${jp}" ${soundEnabled?'':'disabled'}><strong lang="ja">${jp}</strong><b>${rom}</b>${meaning?`<small>${meaning}</small>`:''}${icon('speaker')}</button>`).join('')}</div>`}
 <small class="lesson-sound" role="status">${soundEnabled?(c.strokes?'Chạm loa để nghe chữ đã chọn.':'Chạm vào ví dụ để nghe.'):'Bật âm thanh trong Cài đặt để nghe.'}</small>
 <p>${c.text}</p><p class="lesson-note">${c.note}</p>
 <div class="lesson-check"><b>Thử trả lời</b><p>${c.ask}</p><div>${c.answers.map((a,j)=>`<button data-pick="${j}">${a}</button>`).join('')}</div><output aria-live="polite"></output></div>
 <h4>Luyện trong app</h4><p>${c.practice}</p>
 <div class="lesson-nav"><button ${i?'data-lesson="'+(i-1)+'"':'data-menu'}>${i?'Bài trước':'Mục lục'}</button><button ${i+1<chapters.length?'data-lesson="'+(i+1)+'"':'data-menu'}>${i+1<chapters.length?'Bài tiếp':'Mục lục'} ${icon('right')}</button></div>`
 theoryBody.scrollTop=0
 if(c.strokes){
  const picker=theoryBody.querySelector('select')
  picker.onchange=()=>{stopTheorySound();drawStrokes(picker.value)}
  drawStrokes(picker.value)
 }
 theoryBody.querySelector('h3').focus({preventScroll:true})
}
function stopTheorySound(){
 const playing=theoryBody.querySelector('.playing')
 if(playing){stopSound();playing.classList.remove('playing')}
}
function hearExample(b){
 if(!soundEnabled)return
 stopTheorySound()
 stopSound()
 const k=b.dataset.clip
 const clip=syllableAudio[k]||numberSounds[k]||pronunciations[k]
 const audio=new Audio('data:audio/mpeg;base64,'+clip)
 activeSound=audio
 b.classList.add('playing')
 const finish=failed=>{
  if(activeSound!==audio)return
  stopTheorySound()
  if(failed)theoryBody.querySelector('.lesson-sound').textContent='Chạm để thử nghe lại.'
 }
 audio.onended=()=>finish(false)
 audio.onerror=()=>finish(true)
 audio.play().catch(()=>finish(true))
}
theoryBox.onclose=stopTheorySound
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTheorySound()})
theoryBox.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-menu'))theoryMenu()
 if(b.hasAttribute('data-lesson'))showChapter(+b.dataset.lesson)
 if(b.hasAttribute('data-clip'))hearExample(b)
 if(b.hasAttribute('data-pick')){
  const c=chapters[chapterIndex],ok=+b.dataset.pick===c.right
  const check=b.closest('.lesson-check')
  for(const option of check.querySelectorAll('button')){
   option.disabled=ok
   option.classList.toggle('incorrect',!ok&&option===b)
   option.classList.toggle('correct',ok&&option===b)
  }
  check.querySelector('output').textContent=(ok?'Đúng rồi! ':'Chưa đúng. ')+c.why
  check.querySelector('output').scrollIntoView({block:'nearest'})
 }
}
