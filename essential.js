// Append pages here. The printed page and headword identify a card across updates.
// Rows contain headword, reading (empty if identical), meaning and optional usage.
const essentialPages=[
 [18,'Quốc gia, nghề nghiệp và món ăn',[
  ['ベトナム','','Việt Nam'],
  ['日本','にほん','Nhật Bản'],
  ['中国','ちゅうごく','Trung Quốc'],
  ['韓国','かんこく','Hàn Quốc'],
  ['タイ','','Thái Lan'],
  ['～人','～じん','người ～','Thêm じん sau tên quốc gia để nói quốc tịch.'],
  ['ベトナム人','ベトナムじん','người Việt Nam'],
  ['日本人','にほんじん','người Nhật'],
  ['中国人','ちゅうごくじん','người Trung Quốc'],
  ['韓国人','かんこくじん','người Hàn Quốc'],
  ['タイ人','タイじん','người Thái'],
  ['私','わたし','tôi'],
  ['医者','いしゃ','bác sĩ'],
  ['教師','きょうし','giáo viên, giảng viên','Dùng để nói về nghề nghiệp.'],
  ['先生','せんせい','thầy, cô giáo'],
  ['銀行員','ぎんこういん','nhân viên ngân hàng'],
  ['会社員','かいしゃいん','nhân viên công ty'],
  ['学生','がくせい','học sinh, sinh viên'],
  ['（お）名前','おなまえ / なまえ','tên, họ tên'],
  ['料理','りょうり','món ăn, việc nấu ăn'],
  ['ベトナム料理','ベトナムりょうり','món ăn Việt Nam'],
  ['日本料理','にほんりょうり','món ăn Nhật Bản'],
  ['ビール','','bia'],
  ['コーヒー','','cà phê']
 ]],
 [19,'Từ chỉ thị và lời chào',[
  ['ジュース','','nước hoa quả'],
  ['これ','','cái này'],
  ['それ','','cái đó'],
  ['あれ','','cái kia'],
  ['こちら','','đây','Có thể dùng để chỉ người.'],
  ['そちら','','đó','Có thể dùng để chỉ người.'],
  ['あちら','','kia','Có thể dùng để chỉ người.'],
  ['はい','','vâng, có'],
  ['いいえ','','không','Dùng để phủ định.'],
  ['いえいえ','','không sao, không có gì','Đáp lại một cách khiêm tốn khi được xin lỗi, cảm ơn hoặc khen ngợi.'],
  ['おはようございます','','chào buổi sáng'],
  ['こんにちは','','chào buổi trưa, chiều'],
  ['こんばんは','','chào buổi tối'],
  ['すみません','','xin lỗi, cảm ơn','Cũng dùng để cảm ơn khi thấy áy náy vì đã phiền người khác giúp mình.'],
  ['はじめまして','','rất vui được gặp anh/chị','Chào khi gặp ai đó lần đầu.'],
  ['よろしくお願いします','よろしくおねがいします','rất mong được anh/chị giúp đỡ'],
  ['そうです','','đúng vậy'],
  ['そうですか','','vậy à, thế à?'],
  ['失礼しました','しつれいしました','xin lỗi','Dùng khi trót nói hoặc làm điều thất lễ với người nghe.'],
  ['大丈夫です','だいじょうぶです','không sao đâu'],
  ['ええと…','ええと','ờ, ờm…','Dùng khi đang nghĩ xem tiếp theo sẽ nói gì.'],
  ['あっ','','A!','Thể hiện sự ngạc nhiên hoặc xúc động.']
 ]],
 [28,'Thời gian, địa điểm và chữ viết',[
  ['今','いま','bây giờ'],
  ['朝','あさ','sáng sớm, buổi sáng'],
  ['夜','よる','buổi tối'],
  ['午前','ごぜん','A.M. / sáng'],
  ['午後','ごご','P.M. / chiều'],
  ['今日','きょう','hôm nay'],
  ['明日','あした','ngày mai'],
  ['明後日','あさって','ngày kia'],
  ['休み','やすみ','nghỉ, không làm việc'],
  ['（お）仕事','しごと / おしごと','công việc','Dùng お仕事 khi hỏi về công việc của người khác.'],
  ['学校','がっこう','trường học'],
  ['図書館','としょかん','thư viện'],
  ['郵便局','ゆうびんきょく','bưu điện'],
  ['病院','びょういん','bệnh viện'],
  ['銀行','ぎんこう','ngân hàng'],
  ['会社','かいしゃ','công ty'],
  ['漢字','かんじ','chữ Hán'],
  ['ひらがな','','chữ hiragana'],
  ['カタカナ','','chữ katakana'],
  ['レストラン','','nhà hàng'],
  ['スーパー','','siêu thị']
 ]],
 [29,'Ngôn ngữ, giờ phút và giao tiếp',[
  ['フランス','','nước Pháp'],
  ['～語','～ご','tiếng ～','Thêm ご sau tên quốc gia để chỉ ngôn ngữ.'],
  ['日本語','にほんご','tiếng Nhật'],
  ['中国語','ちゅうごくご','tiếng Trung'],
  ['韓国語','かんこくご','tiếng Hàn'],
  ['英語','えいご','tiếng Anh','Ngoại lệ của cách ghép tên quốc gia với 語.'],
  ['タイ語','タイご','tiếng Thái'],
  ['ベトナム語','ベトナムご','tiếng Việt'],
  ['フランス語','フランスご','tiếng Pháp'],
  ['～時','～じ','～ giờ'],
  ['何時','なんじ','mấy giờ'],
  ['～分','～ふん / ～ぷん','～ phút'],
  ['何分','なんぷん','mấy phút'],
  ['あの（ー）','あの / あのー','xin lỗi, xin hỏi…','Dùng để gọi hoặc bắt chuyện với ai đó. Khác với từ chỉ thị あの.'],
  ['違います','ちがいます','nhầm rồi, sai rồi, không phải'],
  ['ありがとうございます','','cảm ơn'],
  ['もしもし','','alo']
 ]],
 [38,'Đồ dùng, địa điểm, thứ và tiền tệ',[
  ['辞書','じしょ','từ điển'],
  ['かばん','','cặp, túi'],
  ['手帳','てちょう','sổ tay'],
  ['電子辞書','でんしじしょ','kim từ điển'],
  ['市役所','しやくしょ','tòa thị chính'],
  ['交番','こうばん','đồn cảnh sát'],
  ['大使館','たいしかん','đại sứ quán'],
  ['電話番号','でんわばんごう','số điện thoại'],
  ['月曜日','げつようび','thứ Hai'],
  ['火曜日','かようび','thứ Ba'],
  ['水曜日','すいようび','thứ Tư'],
  ['木曜日','もくようび','thứ Năm'],
  ['金曜日','きんようび','thứ Sáu'],
  ['土曜日','どようび','thứ Bảy'],
  ['日曜日','にちようび','Chủ nhật'],
  ['何曜日','なんようび','thứ mấy'],
  ['何','なん','cái gì'],
  ['いくら','','bao nhiêu tiền'],
  ['～円','～えん','yên','Đơn vị tiền tệ của Nhật Bản.'],
  ['～ドン','','đồng','Đơn vị tiền tệ của Việt Nam.'],
  ['本当だ','ほんとうだ','đúng thật, thật này','Dùng khi nhận ra lời người kia nói đúng với sự thật.'],
  ['じゃ','','vậy thì, thế thì…'],
  ['えっ','','Ồ!','Thể hiện sự ngạc nhiên.'],
  ['ああ','','thán từ thể hiện sự ngại ngùng, bối rối, xấu hổ']
 ]]
]

// Keep the scenes keyed by headword so reordering pages cannot move an illustration.
function essentialArt(face){
 const scene=essentialScenes[face]
 if(!scene)return ''
 const draw=(name,x,y,size)=>'<g transform="translate('+x+' '+y+') scale('+size/36+')">'+essentialIcons[name]+'</g>'
 const label=(x,y,size,value)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="'+size+'" fill="#243864">'+value+'</text>'
 const panel=(x,y,w,h,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+color+'"/>'
 let body=''
 const value=scene.slice(1)
 if(scene[0]==='#'){
  const x=[62,134,98][value%3],y=value%3===2?14:61
  body=draw('🧑',17,61,43)+draw('👩',170,61,43)+draw(+value<3?'🍎':'🧒',x,y,34)+
   '<path d="M'+(x+17)+' '+(y-1)+'l-7 -10h14z" fill="#ef6252"/>'+label(38,120,11,'Tôi')+label(191,120,11,'Bạn')
 }else if(scene[0]==='@'){
  body=[0,1,2].map(i=>panel(33+i*56,42,50,51,i===+value?'#ffcb63':'white')+label(58+i*56,76,24,12+i)).join('')+label(58,35,12,'Hôm nay')
 }else if(scene[0]==='%'){
  body=panel(68,19,94,90,'white')+panel(68,19,94,25,'#fb7264')+panel(86,11,7,19,'#435991')+panel(135,11,7,19,'#435991')+label(115,90,38,value)
 }else if(scene[0]==='$'){
  body=panel(74,21,82,86,'white')+label(115,85,57,value)
 }else{
  const [main,extra]=scene.split('+')
  body=draw(main,43,14,98)+'<circle cx="162" cy="81" r="34" fill="white"/>'+draw(extra,137,56,50)
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 130"><path fill="#def3f0" d="M15 72Q14 10 102 7T213 62Q229 119 133 122T15 72"/><ellipse cx="115" cy="109" rx="75" ry="6" fill="#234575" opacity=".09"/><path fill="#ffac37" d="M32 18l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM189 13l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'+body+'</svg>'
 return '<img class="essential-art" alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)+'">'
}
