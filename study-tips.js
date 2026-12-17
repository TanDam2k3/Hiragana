const tipsBox=document.getElementById('study-tips')
const guideTopics={
 letters:['Học chữ','あ',
  'Chạm tên bộ dưới chữ Hiragana, chọn <b>Cơ bản</b>. Học từng hàng 5 chữ. Đọc to rồi chạm thẻ để xem cách đọc, hình minh họa và mẹo nhớ.',
  'Vuốt trái để <b>Ôn lại</b>, vuốt phải khi <b>Đã nhớ</b>. Chạm sao trước khi vuốt nếu bạn muốn tìm lại thẻ.'],
 chart:['Bảng chữ','表',
  'Mở <b>Bảng chữ</b> và chạm tên bộ ở trên cùng để đổi nhóm. Chọn <b>Toàn bộ</b> để xem 124 thẻ. Dùng <b>Cần ôn</b> để lọc thẻ chưa nhớ, hoặc <b>Đã đánh dấu</b> để tìm thẻ có sao.',
  'Che dòng phiên âm bằng ngón tay rồi đọc từng ô. Chạm một ô chưa nhớ để mở thẻ đó.'],
 sounds:['Dấu và âm ghép','ぱ',
  'Trong <b>Học chữ</b>, đổi giữa Cơ bản, Âm đục và Âm bán đục. So sánh は (ha), ば (ba) và ぱ (pa). Nhìn kỹ hai nét nhỏ ゛ và vòng tròn ゜.',
  'Với <b>Âm ghép</b>, so sánh きゃ (kya, một nhịp) và きや (ki-ya, hai nhịp). Chữ ゃ nhỏ ghép với chữ trước.'],
 rhythm:['Trường âm và âm ngắt','っ',
  'Trong <b>Học chữ</b>, chọn Trường âm hoặc Âm ngắt. Lật thẻ và gõ tay theo từng nhịp được tách trên thẻ.',
  'Đọc お・ば・あ・さ・ん, kéo dài âm a thêm một nhịp. Với が・っ・こ・う, giữ một nhịp ở っ trước âm k. Đừng đọc っ thành tsu.'],
 words:['Từ vựng','本',
  'Nhìn từ trên thẻ, tự đọc và đoán nghĩa. Lật thẻ, kiểm tra hình và nghĩa rồi nhắc lại theo giọng mẫu.',
  'Thử học hai chiều với ねこ. Nhìn chữ và nói “mèo”, sau đó nhìn hình và tự nói neko. Đánh sao nếu bạn mới nhớ được một chiều.'],
 lookup:['Tra từ','引',
  'Chọn <b>Tra từ</b>. Để xem danh sách chủ đề, chọn nhóm <b>Toàn bộ</b> ở đầu màn hình rồi mở <b>Tất cả chủ đề</b>. Chạm một từ chưa nhớ để mở thẻ.',
  'Chọn một chủ đề quen thuộc, chẳng hạn Động vật. Nhớ lại 3 từ trước khi mở danh sách để kiểm tra.'],
 numbers:['Số đếm và nói tuổi','歳',
  'Mở <b>Tra từ → Số &amp; tuổi</b>. Nhập một số, đoán cách đọc rồi chạm loa. Chuyển sang <b>Nói tuổi</b> để thử cùng con số.',
  'So sánh 20 (にじゅう), 20 tuổi (はたち) và 21 tuổi (にじゅういっさい). Tự trả lời なんさいですか bằng tuổi của bạn rồi thử <b>Luyện nhanh · 5 câu</b>.'],
 read:['Kiểm tra đọc','読',
  'Mở <b>Kiểm tra → Đọc</b>, chọn bộ rồi nhấn <b>Bắt đầu</b>. Với Chữ &amp; âm, chọn cách đọc. Với Từ vựng, chọn nghĩa tiếng Việt.',
  'Tự trả lời trước khi nhìn 4 lựa chọn. Dùng <b>Tối đa 10 câu</b> để ôn nhanh. Chọn <b>Hết bộ</b> khi muốn kiểm tra cả những thẻ đã nhớ.'],
 listen:['Luyện nghe','耳',
  'Chọn <b>Kiểm tra → Luyện nghe</b>. Nghe một lần, nhắc lại thành tiếng rồi chọn chữ hoặc từ bạn vừa nghe. Nếu không nghe thấy, kiểm tra Âm thanh ứng dụng trong Cài đặt.',
  'Khi phân vân, nhấn <b>Nghe chậm</b> và đếm nhịp. Sau đó nhấn <b>Nghe lại</b> để nhận ra âm ở tốc độ thường.'],
 write:['Luyện viết','書',
  'Chọn <b>Kiểm tra → Luyện viết</b>. Thử viết từ trí nhớ. Nếu bí, bật <b>Gợi ý</b>, quan sát rồi ẩn mẫu và viết lại. Nhấc ngón tay sau mỗi nét.',
  'Với một từ, viết mỗi chữ vào một ô theo số thứ tự. Nhấn <b>Chấm bài</b> trước khi sang thẻ khác. Nếu sai, xem lại số nét, thứ tự và hình chữ. Kết quả chấm chỉ để tham khảo.']
}
function currentGuide(){
 if(mode===2)return writing?'write':listening?'listen':'read'
 if(mode===1)return vocab?topic==='Số đếm'?'numbers':'lookup':'chart'
 if(vocab)return 'words'
 if(letters.cards===longVowels||letters.cards===stops)return 'rhythm'
 return letters.mark||letters.cards===glides?'sounds':'letters'
}
function showTips(tab){
 for(const b of tipsBox.querySelectorAll('[data-tips]')){
  const selected=b.dataset.tips===tab
  b.setAttribute('aria-pressed',selected)
  tipsBox.querySelector('#tips-'+b.dataset.tips).hidden=!selected
 }
 tipsBox.querySelector('.tips-body').scrollTop=0
}
function openStudyTips(){
 const key=currentGuide()
 const [title]=guideTopics[key]
 tipsBox.querySelector('#current-tip').innerHTML=`<span><small>Mẹo cho màn hình này</small>${title}</span>${icon('right')}`
 const order=[key,...Object.keys(guideTopics).filter(k=>k!==key)]
 tipsBox.querySelector('#tips-guide').innerHTML=order.map(k=>{
  const [name,symbol,steps,trial]=guideTopics[k]
  return `<details data-guide="${k}" ${k===key?'open':''}><summary><span lang="ja">${symbol}</span>${name}</summary><p>${steps}</p><p>${trial}</p></details>`
 }).join('')
 showTips('plan')
 showReadingPage(tipsBox)
}
tipsBox.onclick=e=>{
 const tab=e.target.closest('[data-tips]')
 if(tab)showTips(tab.dataset.tips)
 if(e.target===tipsBox){
  const r=tipsBox.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)tipsBox.close()
 }
}
