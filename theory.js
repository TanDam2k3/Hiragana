// Each chapter uses recordings already bundled with the study decks.
const theoryBox=document.getElementById('theory')
const chapters=[
 {
  title:'Một thẻ chữ cho biết gì?',symbol:'あ',
  aim:"Nhìn thẻ, bạn cần nhớ điều gì?",
  intro:"Hãy tưởng tượng bạn thấy một con mèo. Người Nhật gọi nó là neko. Bây giờ chạm vào thẻ, nghe rồi nhìn xem âm ấy được ghi thế nào.",
  examples:[['ねこ','neko','mèo']],
  heading:"Một từ có ba phần cần nhớ",
  parts:[
   ["ねこ · chữ viết", "ね ghi âm ne, こ ghi âm ko. Đọc từ trái sang phải. Từng chữ ở đây giúp ghi âm, còn cả từ mới gọi tên con vật."],
   ["neko · cách đọc", "Đây là rōmaji, cách dùng chữ cái La-tinh để ghi âm tiếng Nhật. Khi quên cách đọc, bạn có thể nhìn dòng này để kiểm tra."],
   ["mèo · nghĩa", "Khi nghe neko, hãy hình dung con mèo. Khi nhìn thấy mèo, thử gọi tên bằng tiếng Nhật trước khi lật thẻ."],
  ],
  deeper:["Vì sao có cả ねこ, ネコ và 猫?", "ねこ viết bằng Hiragana, ネコ bằng Katakana. Hai hệ này ghi âm. 猫 là Kanji, một chữ gắn với nghĩa. Trong ví dụ này cả ba đều chỉ con mèo và đều đọc neko. Bạn có thể học cách đọc ねこ trước, rồi nhận ra 猫 sau."],
  note:"Che lần lượt từng dòng. Nhìn ねこ và nói “neko, mèo”. Sau đó nhìn “mèo”, nói neko và thử viết ねこ.",
  hint:"Đề hỏi về nghĩa hay cách đọc? Nghĩ đến con vật nếu đề hỏi nghĩa.",
  apply:["Thẻ ghi いぬ · inu · chó. Nếu được hỏi “đọc thế nào?”, bạn trả lời gì?", ["chó", "inu"], 1, "inu ghi âm của いぬ. “Chó” trả lời cho câu hỏi về nghĩa."],
  ask:'Nếu đề hỏi nghĩa của ねこ, bạn chọn gì?',answers:['neko','mèo'],right:1,why:'neko cho biết cách đọc. “Mèo” cho biết từ đó có nghĩa gì.',
  practice:'Mở Học tập → Thẻ từ, thử đoán nghĩa rồi lật một thẻ. Tìm dòng chữ Nhật, dòng phiên âm và dòng nghĩa.'
 },
 {
  title:'Năm âm đầu tiên',symbol:'い',
  aim:"Nghe năm âm và giữ đều nhịp",
  intro:"Hãy chạm từng ô từ trái sang phải. Nghe một lần, nhìn vị trí môi của mình trong gương rồi đọc lại. Chưa cần đọc nhanh.",
  examples:[['あ','a'],['い','i'],['う','u'],['え','e'],['お','o']],
  heading:"Đặt miệng và nghe lại",
  parts:[
   ["あ a · い i", "Mở miệng tự nhiên cho あ. Sang い, đưa lưỡi lên gần vòm miệng phía trước và kéo nhẹ hai khóe môi."],
   ["う u", "Khép môi gần nhau, ít chu môi hơn khi nói “u” tiếng Việt. Thử đổi い → う vài lần, giữ âm ngắn, gọn."],
   ["え e · お o", "Khi chuyển từ い sang え, hạ hàm thêm một chút. Với お, làm tròn môi. Nghe lại え・お rồi đọc theo đúng thứ tự."],
  ],
  deeper:["Một nhịp là bao lâu?", "Nhịp, hay mora, là đơn vị để đếm độ dài âm trong tiếng Nhật. Dấu ・ giúp tách nhịp khi tập, không cần viết dấu này trong từ. Thử gõ tay hai lần khi nói い・え (ie, nhà). Nói liền nhưng để cả hai âm đều nghe rõ. Nếu chỉ còn え (e, tranh), bạn đã mất nhịp đầu và đổi từ."],
  note:"Gõ tay khi đọc あ・い (ai, tình yêu) rồi あ・お (ao, màu xanh). Cả hai cùng hai nhịp, chỉ đổi âm thứ hai.",
  hint:"Đọc từng chữ theo thứ tự từ trái qua phải. い ghi i, え ghi e.",
  apply:["Từ あお bắt đầu bằng âm nào và có bao nhiêu nhịp?", ["a, hai nhịp", "o, hai nhịp"], 0, "あ đứng đầu nên đọc a trước. Sau đó là お, thêm một nhịp o."],
  ask:'Hai chữ nào ghép thành i-e?',answers:['いえ','えい'],right:0,why:'Đọc từ trái sang phải trong bài này. い là i, え là e.',
  practice:'Vào Học tập → Hiragana → Cơ bản. Che phiên âm ở hàng đầu rồi đọc lại cả năm chữ.'
 },
 {
  title:'Hiểu bảng 46 chữ',symbol:'か',
  aim:"Tìm một chữ chưa thuộc trong bảng",
  intro:"Nếu đã thuộc a, i, u, e, o, bạn có thể tự tìm nhiều chữ khác. Nghe hàng k rồi thử chỉ vào chữ đọc là ku.",
  examples:[['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko']],
  heading:"Dùng bảng như một bản đồ",
  parts:[
   ["Cột · あ い う え お", "Đếm từ trái qua phải. Cột 1 là a, cột 2 là i, cột 3 là u, cột 4 là e, cột 5 là o."],
   ["Hàng · か き く け こ", "Bạn đang học 46 chữ Hiragana cơ bản. Giữ âm đầu k và đi theo năm cột. Bạn có ka, ki, ku, ke, ko. Âm ku nằm ở cột 3 nên viết く."],
   ["Thử đổi hàng · な に ぬ ね の", "Giữ cột 3, chuyển sang hàng n. Âm u vẫn còn, âm đầu đổi thành n. Bạn tìm được ぬ (nu)."],
  ],
  deeper:["Vì sao có ô trống và âm đọc khác dự đoán?", "Hàng y có や, ゆ, よ ở cột a, u, o. Hàng w còn わ (wa) và を (thường đọc o khi làm trợ từ). ん có một nhịp riêng. Hãy học bằng tai các ô し (shi), ち (chi), つ (tsu), ふ (fu). Chữ か đã ghi đủ ka. Viết かあ sẽ kéo dài a."],
  note:"Đọc dọc một cột để ôn. Với cột e, thử lần lượt え・け・せ・て・ね (e, ke, se, te, ne).",
  hint:"Đếm cột theo thứ tự a, i, u, e, o.",
  apply:["Hàng n có な に ぬ ね の. Chữ nào ở cùng cột với き?", ["ぬ", "ね", "に"], 2, "き là ki, ở cột i. Hàng n tại cột i là に (ni)."],
  ask:'Hàng k, cột e là chữ nào?',answers:['き','け','こ'],right:1,why:'Cột thứ tư là e. Âm k đi với e thành ke, viết là け.',
  practice:'Mở Học tập → Thẻ chữ → Cơ bản. Đọc từng hàng trước, sau đó bật Xáo thẻ trong Cài đặt.'
 },
 {
  title:'Ghép chữ thành từ',symbol:'家',
  aim:"Đọc một từ mới theo từng phần",
  intro:"Bạn gặp いぬ trên thẻ. Trước khi lật, hãy thử hai việc riêng biệt. Đọc thành tiếng rồi tự hỏi mình vừa gọi tên con gì.",
  examples:[['いえ','i · e','nhà'],['いぬ','i · nu','chó'],['かさ','ka · sa','ô che mưa']],
  heading:"Từ hình chữ đến hình ảnh",
  parts:[
   ["い・ぬ → inu", "Chỉ vào い và đọc i, sang ぬ đọc nu. Đọc lại liền hai nhịp, không thêm khoảng nghỉ dài."],
   ["いぬ → chó", "Hình dung một con chó. Lần sau nghe inu, thử nhớ hình ảnh này trước khi nhìn bản dịch."],
   ["い・え → ie", "Vẫn bắt đầu bằng い nhưng kết thúc bằng え. Lúc này cả từ nghĩa là nhà. Âm đầu giống nhau chưa đủ để nhận ra một từ."],
  ],
  deeper:["Nếu nghe đúng mà vẫn chọn sai nghĩa?", "Đó có thể là hai từ đồng âm. Ví dụ 川 (sông) và 革 (da thuộc) cùng ghi かわ, kawa. Trong câu có nước chảy, hãy nghĩ đến sông. Khi nói về vật liệu làm túi, hãy nghĩ đến da. Học kèm một hình ảnh hoặc một cụm từ."],
  note:"Đảo chiều sau mỗi lượt. Nhìn いぬ và nói nghĩa, rồi che chữ, nhìn “chó” và viết lại từ.",
  hint:"Nghe âm cuối. ぬ ghi nu, còn え ghi e.",
  apply:["Bạn nghe kawa trong câu nói về nước chảy. Nghĩa nào hợp hơn?", ["sông", "da thuộc"], 0, "Nước chảy là manh mối để chọn 川. Chỉ nghe hai âm ka-wa thì chưa đủ."],
  ask:'Bạn nghe “inu”. Từ nào phù hợp?',answers:['いえ','かさ','いぬ'],right:2,why:'い ghi i và ぬ ghi nu. Ghép lại thành いぬ, nghĩa là chó.',
  practice:'Vào Học tập → Tra từ → Tất cả chủ đề → Động vật. Tìm いぬ và ねこ rồi đọc trước khi xem nghĩa.'
 },
 {
  title:'Âm đục và âm bán đục',symbol:'ぱ',
  aim:"Nhìn góc phải để đổi âm đầu",
  intro:"Hãy nhìn phần góc trên bên phải của ba chữ. Chạm は, ば, ぱ theo thứ tự rồi nghe ngược lại. Chú ý âm đầu, giữ nguyên a.",
  examples:[['は','ha'],['ば','ba'],['ぱ','pa']],
  heading:"Hai dấu nhỏ làm thay đổi gì?",
  parts:[
   ["か → が · さ → ざ", "Hai nét nhỏ ゛ gọi là dakuten, dấu tạo âm đục. Hàng k chuyển sang g, hàng s sang z. Thử ka → ga, sa → za. Riêng し → じ đọc shi → ji."],
   ["た → だ · は → ば", "Hàng t chuyển sang d, hàng h sang b. So sánh て (te) và で (de), ほ (ho) và ぼ (bo). ち → ぢ thường đọc chi → ji, つ → づ đọc tsu → zu."],
   ["は → ぱ", "Vòng tròn ゜ gọi là handakuten, dấu tạo âm bán đục. Với hàng h, âm đầu chuyển thành p. Đọc ぱ・ぴ・ぷ・ぺ・ぽ (pa, pi, pu, pe, po)."],
  ],
  deeper:["Hai âm giống nhau có viết thay nhau được không?", "Trong cách đọc phổ thông, じ và ぢ thường cùng đọc ji, ず và づ cùng đọc zu. Khi viết, nhớ nguyên từ. Ví dụ ちぢむ (chijimu, co lại) có ぢ, còn みず (mizu, nước) có ず."],
  note:"Thử bịt góc phải của ば và ぱ. Cả hai trở về は. Mở ra, hai nét cho ba, vòng tròn cho pa.",
  hint:"Âm p cần một vòng tròn nhỏ ở góc trên bên phải.",
  apply:["Bạn muốn đổi ho thành po. Chọn chữ nào?", ["ぼ", "ぽ", "ほ"], 1, "Giữ ほ rồi thêm vòng tròn ゜. Hai nét ゛ sẽ cho ぼ (bo)."],
  ask:'Muốn viết pa, bạn chọn chữ nào?',answers:['ぱ','ば','は'],right:0,why:'Vòng tròn là dấu chuyển ha thành pa. Hai nét nhỏ tạo ba.',
  practice:'Trong Học tập → Thẻ chữ, đổi giữa Âm đục và Âm bán đục. So sánh ば・ぱ, び・ぴ và ぶ・ぷ.'
 },
 {
  title:'Chữ nhỏ tạo âm ghép',symbol:'ゃ',
  aim:"Khi nào hai chữ chỉ có một nhịp?",
  intro:"Đặt きや và きゃ cạnh nhau. Khi や viết nhỏ thành ゃ, cách đọc và số lần gõ tay thay đổi. Âm ghép dưới đây dùng chữ ở cột i như き, し, ち đi cùng ゃ, ゅ hoặc ょ nhỏ.",
  examples:[['きゃ','kya'],['しゅ','shu'],['ちゃ','cha']],
  heading:"Ghép âm theo ba bước",
  parts:[
   ["き + や → き・や", "や lớn đứng riêng. Gõ hai lần và đọc ki rồi ya. Đây là hai nhịp."],
   ["き + ゃ → きゃ", "ゃ nhỏ đi cùng き. Bắt đầu bằng âm k, chuyển ngay sang ya và đọc gọn kya trong một nhịp. Không chen thêm một nhịp i."],
   ["きゃ · きゅ · きょ", "Đổi chữ nhỏ để đổi phần cuối thành kya, kyu, kyo. Cũng có しゃ (sha), しゅ (shu), しょ (sho) và ちゃ (cha), ちゅ (chu), ちょ (cho)."],
  ],
  deeper:["Khi nào một chữ nhỏ đổi hẳn nghĩa?", "Bạn muốn nói bệnh viện. Hãy nói びょ trong một nhịp rồi giữ o thêm một nhịp. Nếu tách び và よ thành hai nhịp, người nghe có thể hiểu là tiệm làm tóc. Khi viết, nhìn lại cỡ chữ ngay sau び."],
  note:"Khoanh cặp có ゃ, ゅ, ょ nhỏ trước, rồi đếm nhịp. Quy tắc gộp này không áp dụng cho っ nhỏ.",
  hint:"So kích thước chữ thứ hai. Chữ nhỏ đi cùng chữ trước.",
  apply:["りょこう (ryokō, chuyến du lịch) có bao nhiêu nhịp?", ["Hai", "Ba", "Bốn"], 1, "りょ・こ・う có ba nhịp. りょ đi cùng nhau, còn う kéo dài o thêm một nhịp."],
  ask:'Cách viết nào chỉ có một nhịp?',answers:['きや','きゃ'],right:1,why:'Chữ ゃ nhỏ ghép với き thành một nhịp kya.',
  practice:'Chọn Âm ghép trong Học tập → Hiragana. Đọc ngang bộ ba きゃ, きゅ, きょ rồi nghe từng thẻ.'
 },
 {
  title:'Trường âm là gì?',symbol:'う',
  aim:"Kéo dài âm mà vẫn đọc liền",
  intro:"Thử nói “bà” và “cô, dì” trong tiếng Nhật. Điểm khác là bạn giữ âm a bao lâu. Nghe おばあさん rồi gõ tay đều theo từng nhịp.",
  examples:[['おばあさん','o · ba · a · sa · n','bà'],['おとうさん','o · to · u · sa · n','bố']],
  heading:"Nhìn chữ nào để biết cần kéo dài?",
  parts:[
   ["あ・い・う", "Thường thêm nguyên âm cùng hàng. Ví dụ おばあさん (obāsan, bà), おじいさん (ojīsan, ông), くうき (kūki, không khí). Giữ nguyên chất âm thêm một nhịp."],
   ["え + い · お + う", "Trong nhiều từ, せい nghe như sē và とう nghe như tō. Ví dụ せんせい (sensei, giáo viên) và おとうさん (otōsan, bố). Khi viết, vẫn giữ い hoặc う."],
   ["お + お · え + え", "Có từ viết khác như こおり (kōri, nước đá) và おねえさん (onēsan, chị gái). Hãy học cách viết cùng từ thay vì đoán theo tai."],
  ],
  deeper:["Tại sao có cả ō, ou và oo?", "Dấu gạch trên ā, ī, ū, ē, ō báo nguyên âm dài. Khi bám sát chữ kana, bạn có thể gặp ou cho おう hoặc oo cho おお. Không phải mọi cặp nguyên âm đều tự động nhập lại. Hãy nghe nguyên từ, nhất là khi hai phần của từ gặp nhau."],
  note:"おばさん (obasan, cô hoặc dì) có bốn nhịp. おばあさん (obāsan, bà) có năm. Giữ a lâu hơn, không cần tăng âm lượng.",
  hint:"Tìm chữ あ đứng ngay sau ば.",
  apply:["おじさん là chú, おじいさん là ông. Muốn gọi ông, bạn cần làm gì?", ["Giữ i thêm một nhịp", "Đọc じ to hơn"], 0, "お・じ・い・さ・ん có năm nhịp. い kéo dài âm i của じ."],
  ask:'Từ nào có âm a dài?',answers:['おばあさん','おばさん'],right:0,why:'Chữ あ sau ば kéo dài âm a thêm một nhịp.',
  practice:'Chọn Học tập → Thẻ chữ → Trường âm. Lật thẻ và gõ tay theo các nhịp được tô màu.'
 },
 {
  title:'Âm ngắt và nhịp khi nghe',symbol:'っ',
  aim:"Nhận ra nhịp っ ngay cả khi không nghe tiếng",
  intro:"Hãy so sánh つ lớn trong つき (tsuki, mặt trăng) với っ nhỏ trong きって (kitte, tem thư). Chỉ chữ lớn mới được đọc thành tsu riêng. Dấu ・ dùng để tách nhịp khi tập.",
  examples:[['つ','tsu'],['きって','kitte','tem thư'],['がっこう','gakkō','trường học']],
  heading:"Thử nói chậm rồi tăng tốc",
  parts:[
   ["き · っ · て", "Gõ lần một và nói ki. Lần hai đặt lưỡi vào tư thế phát âm t, giữ hơi lại. Lần ba mới bật ra te. Bạn nghe hai phần có nguyên âm nhưng gõ ba nhịp."],
   ["が · っ · こ · う", "Chuẩn bị k ở nhịp hai. Đến nhịp ba đọc ko, nhịp bốn giữ o. Trong gakkō có cả phụ âm kéo dài lẫn nguyên âm dài."],
   ["い · っ · しょ", "いっしょ (issho) nghĩa là cùng nhau. Với sh, kéo dài tiếng xát trước khi vào o. Bạn vẫn đếm một nhịp cho っ dù không im lặng hoàn toàn."],
  ],
  deeper:["Vì sao có hai chữ t trong kitte?", "Khi ghi bằng chữ La-tinh, phụ âm viết đôi thường báo hiệu っ. Ví dụ きて (kite, đến đây) và きって (kitte, tem). Muốn tự kiểm tra, ghi âm rồi nghe xem nhịp ở giữa có bị nuốt mất không."],
  note:"Nhìn trước một chữ để chuẩn bị miệng. Gặp っ thì giữ phụ âm phía sau, gặp trường âm thì giữ nguyên âm phía trước.",
  hint:"Đừng bỏ qua っ khi gõ nhịp, dù bạn không nghe âm tsu.",
  apply:["Tách ざっし (zasshi, tạp chí) thế nào?", ["ざ・し", "ざ・つ・し", "ざ・っ・し"], 2, "っ giữ thêm một nhịp cho âm xát sh. Đọc thành tsu sẽ tạo ra âm khác."],
  ask:'きって có bao nhiêu nhịp?',answers:['Hai','Ba','Bốn'],right:1,why:'き, っ và て mỗi chữ chiếm một nhịp, dù っ không phát ra âm tsu.',
  practice:'Trong Kiểm tra → Tùy chọn bài kiểm tra → Luyện nghe, chọn Âm ngắt. Nghe chậm để đếm nhịp rồi nghe lại ở tốc độ thường.'
 },
 {
  title:'Viết một chữ từ các nét',symbol:'あ',
  aim:"Nhìn điểm đặt bút trước khi nhìn cả chữ",
  intro:"Một nét kéo dài từ lúc đặt bút đến lúc nhấc bút. Trong mỗi ô, chấm màu đánh dấu nơi bắt đầu, nét màu là phần vừa thêm. Hãy thử dùng ngón tay viết あ trong không khí.",
  strokes:true,examples:[['あ','a']],
  heading:"Viết あ bằng ba lần đặt bút",
  parts:[
   ["Nét 1 · ngang", "Bắt đầu ở phía trái, phía trên tâm ô. Kéo sang phải, hơi chếch lên. Nhấc bút. Để trống phần dưới cho nét vòng."],
   ["Nét 2 · dọc cong", "Đặt bút phía trên nét ngang. Đi xuống, cắt qua nét ngang rồi cong nhẹ sang phải ở dưới. Nhấc bút lần nữa."],
   ["Nét 3 · vòng", "Bắt đầu bên phải nét dọc, dưới nét ngang. Đi xuống về trái, vòng lên, lượn sang phải rồi kết thúc ở phần dưới. Theo đường màu để giữ nét này liền mạch."],
  ],
  deeper:["Vì sao nhìn giống mẫu mà vẫn khó viết lại?", "Có thể bạn nhớ đường viền nhưng quên điểm bắt đầu. Chọn một chữ, chỉ vào từng chấm theo thứ tự rồi che mẫu và viết. Khi so lại, kiểm tra lần lượt số nét, hướng đi và vị trí giao nhau. Mỗi lần chỉ sửa một điểm."],
  note:"Thử ba lượt với cùng một chữ. Lượt đầu tô theo mẫu, lượt hai nhìn mẫu đặt bên cạnh, lượt ba tự viết từ trí nhớ.",
  hint:"Đếm số lần đặt bút, kể cả khi hai nét cắt nhau.",
  apply:["Bạn viết xong nét ngang đầu của あ. Tiếp theo làm gì?", ["Vẽ vòng ngay", "Nhấc bút, đặt lại phía trên nét ngang"], 1, "Nét thứ hai đi từ trên xuống và cắt nét ngang. Phần vòng để cuối."],
  ask:'Để viết あ theo mẫu, cần mấy nét?',answers:['Một','Hai','Ba'],right:2,why:'Nét ngang, nét dọc cong và nét vòng là ba nét riêng.',
  practice:'Vào Thực hành → Luyện viết → Cơ bản → Bắt đầu. Nhấn Chọn chữ, chọn a rồi thử viết. Chấm bài chỉ là gợi ý để bạn so với mẫu.'
 },
 {
  title:'Từ một từ đến một câu',symbol:'す',
  aim:"Giới thiệu đồ vật rồi đặt câu hỏi",
  intro:"Cầm một cuốn sách. Bạn biết ほん (hon) là sách. Nếu muốn nói “Đây là sách” với người đối diện, hãy thêm phần chỉ đồ vật và phần kết câu.",
  examples:[['ねこ','neko','mèo'],['いぬ','inu','chó']],
  heading:"Ghép câu theo từng khối",
  parts:[
   ["これ + は", "これ (kore) chỉ vật gần người nói. は đánh dấu điều bạn sắp nói tới, gọi là chủ đề. Khi làm trợ từ, は viết bằng chữ ha nhưng đọc wa."],
   ["ほん + です", "ほん cho biết vật đó là gì. です (desu) giúp kết câu lịch sự. Ghép cả câu thành これは ほんです。 (Kore wa hon desu.) Đây là sách."],
   ["それ · あれ", "Đổi chữ đầu theo vị trí. それ (sore) chỉ vật gần người nghe. あれ (are) chỉ vật xa cả hai. Giữ nguyên phần は ほんです."],
  ],
  deeper:["Trả lời thế nào nếu đoán sai đồ vật?", "Nếu được hỏi これは ほんですか。 (Đây là sách phải không?), bạn có thể nói はい、そうです。 (Hai, sō desu. Vâng, đúng vậy.) Hoặc いいえ、ノートです。 (Iie, nōto desu. Không, đó là vở.) Có thể bỏ phần chủ đề khi hai người đã biết đang nói đến vật nào."],
  note:"Giơ đồ vật lên và nói một câu. Đổi đồ vật, chỉ thay danh từ. Sau đó giữ nguyên câu và thêm か để hỏi. Khoảng trắng trong bài giúp bạn thấy ranh giới từ.",
  hint:"Nhìn chữ ngay trước は. Chủ đề これ đã kết thúc ở đó.",
  apply:["Chiếc ô ở gần người đang nghe, xa bạn. Nói “Đó là ô” thế nào?", ["それは かさです。", "これは かさです。"], 0, "それ chỉ vật gần người nghe. かさ (kasa) là ô. これ dùng cho vật gần bạn."],
  ask:'Trong これは, chữ は đọc thế nào?',answers:['wa','ha'],right:0,why:'は làm trợ từ chỉ chủ đề nên đọc wa. Trong bảng chữ, は đứng riêng đọc ha.',
  practice:'Mở Học tập → Thẻ từ, chọn một thẻ đồ vật và thử thay vào mẫu これは 〜です。 Sau đó kiểm tra nghĩa bằng bài Đọc.'
 },
 {
  title:'Ghép số theo từng hàng',symbol:'十',
  aim:"Đọc một số bằng cách chia theo hàng",
  intro:"Chạm nghe 10, 20 và 21. Hãy tìm phần じゅう (jū, mười) xuất hiện trong cả ba số. Vị trí của các chữ còn lại cho biết số chục và số đơn vị.",
  examples:[['じゅう','jū','10'],['にじゅう','nijū','20'],['にじゅういち','nijūichi','21']],
  heading:"Từ mười đến hàng nghìn",
  parts:[
   ["1–5 · 6–10", "いち (ichi), に (ni), さん (san), よん (yon), ご (go). Tiếp theo là ろく (roku), なな (nana), はち (hachi), きゅう (kyū), じゅう (jū)."],
   ["十二 ↔ 二十", "12 là mười cộng hai, じゅうに (jūni). 20 là hai lần mười, にじゅう (nijū). Với một chục, đọc thẳng じゅう. Không cần thêm いち trước nó."],
   ["205 → 200 + 5", "百 là trăm. 200 là にひゃく (nihyaku). Hàng chục bằng 0 nên bỏ qua, thêm ご. Cả số đọc にひゃくご (nihyakugo)."],
  ],
  deeper:["Vì sao 300 không đọc giống 200?", "Một số tổ hợp đổi âm khi ghép. Với 百 (hyaku), nhớ 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく. Với 千 (sen, nghìn), nhớ 3.000 さんぜん và 8.000 はっせん. Sang 10.000, tiếng Nhật dùng đơn vị 万, 一万 đọc いちまん (ichiman)."],
  note:"Đọc từ hàng lớn xuống hàng nhỏ và bỏ qua hàng có số 0. Khi đọc số điện thoại, hãy đọc từng chữ số riêng. Số 0 thường đọc ゼロ (zero).",
  hint:"Xem số nào đứng bên trái 十, số nào ở bên phải.",
  apply:["Số 305 đọc thế nào?", ["さんじゅうご", "さんびゃくご"], 1, "305 gồm 300 và 5. さんじゅうご chỉ là 35."],
  ask:'二十一 được ghép như thế nào?',answers:['10 + 2 + 1','2 × 10 + 1'],right:1,why:'二 đứng trước 十 nên có hai chục, thêm 一 là 21.',
  practice:'Mở Học tập → Số đếm và tuổi → Số đếm. Nhập lần lượt 12, 20, 21. Thử đọc trước rồi nhấn loa.'
 },
 {
  title:'Hỏi và nói tuổi',symbol:'歳',
  aim:"Nói tuổi mà không nhầm với số đếm",
  intro:"Muốn nói tuổi, lấy số rồi thêm 歳 (さい, sai). Hãy nghe ba trường hợp đặc biệt trước. Khi nói tuổi của mình, thêm です để trả lời lịch sự.",
  examples:[['いっさい','issai','1 tuổi'],['じゅっさい','jussai','10 tuổi'],['はたち','hatachi','20 tuổi']],
  heading:"Chọn cách đọc theo phần cuối",
  parts:[
   ["2, 4, 7 và 9 tuổi", "にさい (nisai), よんさい (yonsai), ななさい (nanasai), きゅうさい (kyūsai). Đây là các mẫu dễ dùng khi mới học. Ví dụ 24 tuổi là にじゅうよんさい."],
   ["1, 8 và 10 tuổi", "いち → いっさい (issai), はち → はっさい (hassai). 10 tuổi là じゅっさい (jussai) hoặc じっさい (jissai). っ giữ một nhịp cho âm s. 30 tuổi có thể đọc さんじゅっさい."],
   ["20 tuổi ↔ 21 tuổi", "Đúng 20 tuổi dùng はたち (hatachi), không thêm さい sau はたち. Sang 21 tuổi, quay lại cách ghép thông thường, にじゅう + いっさい."],
  ],
  deeper:["Tập một lượt hỏi và đáp", "なんさいですか。 (Nansai desu ka?) Bạn bao nhiêu tuổi? Cách hỏi nhẹ nhàng hơn là おいくつですか。 (Oikutsu desu ka?) Nếu bạn 19 tuổi, đáp じゅうきゅうさいです。 (Jūkyūsai desu.) Với người mới gặp, nên cân nhắc xem có cần hỏi tuổi không."],
  note:"Trước tiên kiểm tra xem có đúng 20 không. Nếu không, nhìn phần cuối của số để biết có cần っ không. Thử 18, 20, 21 rồi đổi sang tuổi thật của bạn.",
  hint:"Kiểm tra lại xem tuổi cần nói có đúng bằng 20 hay không.",
  apply:["Bạn 31 tuổi. Chọn câu trả lời phù hợp.", ["さんじゅういっさいです。", "さんじゅういちさいです。"], 0, "30 là さんじゅう. Phần cuối 1 tuổi đọc いっさい nên phải có っ."],
  ask:'21 tuổi đọc thế nào?',answers:['にじゅういっさい','はたちいっさい'],right:0,why:'はたち chỉ dùng riêng cho 20 tuổi. 21 tuổi đọc nijū issai.',
  practice:'Trong Học tập → Số đếm và tuổi → Nói tuổi, nhập tuổi của bạn. Nghe mẫu, thêm です rồi tự trả lời câu hỏi.'
 }
]

chapters.push(
 {
  title:'Katakana dùng khi nào?',symbol:'ア',
  aim:"Dùng Hiragana đã biết để đọc Katakana",
  intro:"Bạn đã biết あ, か và り. Chạm ba ô dưới đây. Cách ghi thay đổi nhưng âm vẫn là a, ka và ri. Bạn có thể ghép hai bảng theo âm quen thuộc.",
  examples:[['ア','a','あ','あ'],['カ','ka','か','か'],['リ','ri','り','り']],
  heading:"Từ chữ rời đến tên đồ vật",
  parts:[
   ["カ + メ + ラ → カメラ", "カ (ka), メ (me), ラ (ra) ghép thành kamera, máy ảnh. Đọc đủ ba nhịp. Katakana thường dùng cho từ mượn và tên nước ngoài."],
   ["マ + イ → マイ", "マ (ma) và イ (i) ghép thành Mai. Vì tên được ghi theo âm, hãy nghe cách người mang tên đó tự giới thiệu trước khi viết."],
   ["コ + ー + ヒ + ー", "コーヒー (kōhī) là cà phê. Dấu ー sau コ giữ o, dấu ー sau ヒ giữ i. Mỗi dấu thêm một nhịp, tổng cộng bốn."],
  ],
  deeper:["Làm sao phân biệt シ và ツ?", "シ (shi) có hai nét ngắn xếp dọc về bên trái, nét dài đi từ dưới trái lên. ツ (tsu) có hai nét ngắn xếp gần ngang phía trên, nét dài đi từ trên phải xuống. Thử viết từng chữ bằng tay để nhớ hướng nét."],
  note:"Đọc một từ Katakana như từ tiếng Nhật, giữ đủ nhịp của chữ nhỏ ッ và dấu ー. Từ mượn có thể nghe khác cách phát âm trong ngôn ngữ gốc.",
  hint:"Hãy tìm chữ đọc ka bằng cách nghe từng ô trên.",
  apply:["Trong ケーキ (kēki, bánh ngọt), dấu ー giữ âm nào?", ["i của キ", "e của ケ"], 1, "Dấu ー kéo dài nguyên âm ngay trước nó. ケ・ー・キ có ba nhịp."],
  ask:'Chữ Katakana nào cùng âm với か?',answers:['ア','カ','リ'],right:1,why:'か và カ đều đọc ka. Bạn chỉ đổi hệ chữ.',
  practice:'Mở Học tập → Chữ và từ vựng → Katakana. Tìm hàng a rồi ghép từng chữ với Hiragana.'
 },
 {
  title:'Đọc Kanji theo từ',symbol:'山',
  aim:"Chọn cách đọc Kanji bằng cả từ",
  intro:"Bạn nhìn thấy 山 trên biển chỉ đường. Khi đứng riêng, chữ này thường đọc やま (yama, núi). Khi gặp nó trong từ dài hơn, hãy đọc cả từ trước khi đoán âm của từng chữ.",
  examples:[['山','yama','núi','やま'],['川','kawa','sông','かわ'],['学生','gakusei','học sinh, sinh viên','がくせい']],
  heading:"Học một chữ qua hai từ",
  parts:[
   ["山 → やま", "Hãy nghĩ đến hình ngọn núi và đọc yama. Đây là một âm kun, cách đọc gắn với từ có sẵn trong tiếng Nhật."],
   ["火山 → かざん", "火 gợi lửa và 山 gợi núi. Cả từ là núi lửa, đọc kazan. 山 trong từ này đọc ざん, một biến thể của âm on さん có nguồn gốc Hán."],
   ["山道 → やまみち", "山 (núi) và 道 (đường) tạo thành yamamichi, đường núi. Dù là từ ghép, 山 vẫn đọc やま. Chỉ đếm số chữ sẽ không cho bạn đáp án chắc chắn."],
  ],
  deeper:["Tra từ thế nào để lần sau nhớ được?", "Tra cả cụm trước, ví dụ 火山. Đọc chữ nhỏ ghi cách phát âm bên trên Kanji, gọi là furigana. Tự làm thẻ với mặt trước là 火山, mặt sau ghi かざん và “núi lửa”. Thêm hình ảnh hoặc câu ngắn bạn có thể hình dung."],
  note:"Nhớ một bộ ba gồm mặt chữ, cách đọc của cả từ và nghĩa. Khi gặp cách đọc mới, tạo thêm một ví dụ riêng thay vì nối tất cả âm đọc thành một danh sách.",
  hint:"火山 là một từ ghép có cách đọc riêng. Hãy nhớ cả từ.",
  apply:["Trong 山道 (đường núi), 山 được đọc thế nào?", ["ざん", "やま"], 1, "山道 đọc やまみち. Cùng chữ 山 nhưng trong 火山 mới đọc ざん."],
  ask:'Khi gặp 火山, nên ghi gì lên thẻ?',answers:['火山 · かざん','火山 · ひやま'],right:0,why:'Tên gọi núi lửa là かざん. Ghép hai cách đọc riêng lẻ có thể ra sai từ.',
  practice:'Mở Học tập → Chữ và từ vựng → Kanji. Chọn một chữ, đọc một từ chứa chữ đó rồi đặt thẻ che cách đọc.'
 },
 {
  title:'Trợ từ giúp hiểu câu',symbol:'を',
  aim:"Đọc trợ từ để biết ai làm gì, ở đâu",
  intro:"Hãy thử hiểu わたしは いえで ほんを よみます。 (Watashi wa ie de hon o yomimasu.) Tôi đọc sách ở nhà. Tìm hành động ở cuối câu trước, rồi đọc ngược lại từng cụm.",
  examples:[['ほん','hon','sách'],['いえ','ie','nhà']],
  heading:"Tách câu bằng ba câu hỏi",
  parts:[
   ["Làm gì? · よみます", "よみます (yomimasu) nghĩa là đọc. Động từ thường nằm ở cuối câu. Thử dùng nó làm mốc để tìm các phần còn lại."],
   ["Đọc gì? · ほんを", "ほん là sách. を đánh dấu thứ chịu tác động của hành động đọc. Trợ từ đặt sau danh từ nên ほんを là một cụm. を ở đây đọc o."],
   ["Ở đâu? · いえで", "いえ là nhà. で đánh dấu nơi diễn ra hành động. わたしは (watashi wa) cho biết người đang được nói đến là tôi. Nếu đã rõ ai đọc, có thể bỏ わたしは."],
  ],
  deeper:["Khi nào dùng に, で hay へ?", "So sánh がっこうに います (gakkō ni imasu, có mặt ở trường) với がっこうで べんきょうします (gakkō de benkyō shimasu, học ở trường). Nơi có mặt dùng に, nơi diễn ra việc học dùng で. Khi nói đi đến trường, có thể dùng に hoặc へ sau がっこう."],
  note:"Hãy nhớ trợ từ cùng một cụm. ほんを よみます là đọc sách. Trong vai trò trợ từ, は đọc wa, へ đọc e và を đọc o. Trong はな (hoa), は vẫn đọc ha.",
  hint:"Hỏi “đọc cái gì?”. Chỗ này cần trợ từ chỉ đối tượng.",
  apply:["Muốn nói “Tôi đang ở nhà”, điền vào いえ＿います。", ["を", "で", "に"], 2, "います diễn tả sự có mặt. Nơi có mặt được đánh dấu bằng に. Nếu đọc sách tại nhà thì dùng いえで."],
  ask:'Điền vào ほん＿よみます để nói “đọc sách”.',answers:['で','へ','を'],right:2,why:'Sách là thứ được đọc nên đặt を sau ほん.',
  practice:'Mở Thực hành → Đọc và viết → Ghép câu. Tìm động từ trước rồi xác định cụm nào trả lời “ở đâu” và “làm gì”.'
 },
 {
  title:'Động từ lịch sự',symbol:'飲',
  aim:"Từ dạng từ điển đến lời nói lịch sự",
  intro:"Tra “uống”, bạn thấy のむ (nomu). Khi nói với người mới gặp, bạn thường nghe のみます (nomimasu). Để tự đổi dạng, hãy xem động từ thuộc nhóm nào rồi tìm phần sẽ đứng trước ます.",
  examples:[['のむ','nomu','uống'],['みる','miru','xem']],
  heading:"Ba cách tìm phần đứng trước ます",
  parts:[
   ["Nhóm 1 · のむ → のみます", "Đổi âm cuối từ cột u sang cột i cùng hàng. む (mu) đổi thành み (mi). Tương tự, よむ (đọc) → よみます, かく (viết) → かきます, はなす (nói) → はなします."],
   ["Nhóm 2 · みる → みます", "Bỏ る cuối rồi thêm ます. たべる (taberu, ăn) thành たべます (tabemasu). Không phải cứ tận cùng bằng る là nhóm 2. Ví dụ かえる (về) thuộc nhóm 1 nên thành かえります."],
   ["Bất quy tắc · する và くる", "Học theo cặp. する (làm) → します, くる (đến) → きます. Trong べんきょうする (học), chỉ đổi phần する, được べんきょうします."],
  ],
  deeper:["Chọn đuôi nào để nói về hôm qua?", "Giữ のみ rồi chọn đuôi theo hai câu hỏi. Việc đã xảy ra chưa? Có thực hiện hay không? Bình thường hoặc sắp tới dùng のみます (uống) và のみません (không uống). Quá khứ dùng のみました (đã uống) và のみませんでした (đã không uống)."],
  note:"きのう (kinō) là hôm qua, あした (ashita) là ngày mai. ます có thể nói về thói quen hoặc tương lai. Khi học động từ mới, ghi cả dạng từ điển và dạng ます bên cạnh nhau.",
  hint:"Hành động đã xảy ra. Tìm đuôi lịch sự chỉ quá khứ.",
  apply:["よむ (đọc) thuộc nhóm 1. Nói “hôm qua đã đọc” thế nào?", ["きのう よみました。", "きのう よむました。", "きのう よみます。"], 0, "Đổi む thành み rồi ghép ました cho hành động đã xảy ra. Không gắn ました trực tiếp vào よむ."],
  ask:'Cách nói lịch sự của “đã uống” là gì?',answers:['のみました','のみません','のみます'],right:0,why:'ました cho biết việc uống đã xảy ra. ません là phủ định ở hiện tại hoặc tương lai.',
  practice:'Vào Học tập → Từ điển ngoại tuyến. Tra のむ rồi đọc to bốn dạng lịch sự. Làm lại với みる.'
 },
 {
  title:'Miêu tả bằng tính từ',symbol:'好',
  aim:"Nối từ miêu tả với danh từ",
  intro:"“Con mèo dễ thương” là một cụm từ. “Con mèo này dễ thương” là một câu. Khi chọn đuôi, hãy nhìn xem ngay sau tính từ là danh từ hay phần kết câu.",
  examples:[['かわいい','kawaii','dễ thương'],['すき','suki','thích'],['ねこ','neko','mèo']],
  heading:"Đặt hai nhóm cạnh nhau",
  parts:[
   ["Nhóm い · かわいい", "Giữ nguyên い trước danh từ. かわいい ねこ (kawaii neko) là con mèo dễ thương. Để nhận xét về nó, nói この ねこは かわいいです (kono neko wa kawaii desu)."],
   ["Nhóm な · しずか", "Trước danh từ, chèn な. しずかな へや (shizuka na heya) là căn phòng yên tĩnh. Khi kết câu bằng です, nói へやは しずかです (heya wa shizuka desu)."],
   ["Nhóm な · すき", "すきな ほん (suki na hon) là cuốn sách yêu thích. Muốn nói “Tôi thích mèo”, dùng ねこが すきです (neko ga suki desu). が đánh dấu thứ bạn thích."],
  ],
  deeper:["Vì sao きれい lại cần な?", "Âm i ở cuối từ chưa đủ để xác định nhóm. きれい (kirei, đẹp hoặc sạch) thuộc nhóm な. Hãy học nguyên cặp きれいな へや (căn phòng đẹp) và へやは きれいです (phòng đẹp). Đây cũng là cách kiểm tra khi bạn tra từ mới."],
  note:"Học tính từ kèm một danh từ cụ thể. Nhớ かわいい ねこ và しずかな へや, rồi thay ねこ hoặc へや bằng từ khác.",
  hint:"Ngay sau すき là một danh từ. Nhớ cách nối nhóm な.",
  apply:["Chọn câu lịch sự có nghĩa là “Căn phòng yên tĩnh”.", ["へやは しずかなです。", "へやは しずかです。"], 1, "Sau しずか là です nên không thêm な. Chỉ dùng な trước danh từ trong cụm しずかな へや."],
  ask:'“Cuốn sách yêu thích” viết thế nào?',answers:['すき ほん','すきな ほん'],right:1,why:'すき cần な để nối với danh từ ほん.',
  practice:'Chọn ba đồ vật quanh bạn. Thử nói một cụm có かわいい và một cụm có すきな.'
 },
 {
  title:'Tự giới thiệu lần đầu',symbol:'私',
  aim:"Tự giới thiệu và đáp lại người mới gặp",
  intro:"Bạn đến lớp tiếng Nhật lần đầu. Mục tiêu là nói được tên, thêm một thông tin về mình rồi nhường lời cho bạn cùng lớp. Hãy dùng tên thật của bạn khi tập.",
  examples:[['がくせい','gakusei','học sinh, sinh viên'],['せんせい','sensei','thầy, cô giáo']],
  heading:"Một lượt nói của Mai",
  parts:[
   ["はじめまして。", "Hajimemashite. Rất vui được gặp bạn lần đầu. Chỉ dùng lúc mới làm quen. Lần sau gặp lại, có thể chào こんにちは (konnichiwa)."],
   ["マイです。ベトナムから きました。", "Mai desu. Betonamu kara kimashita. Mình là Mai. Mình đến từ Việt Nam. から chỉ nơi xuất phát, きました là “đã đến”. Nếu muốn, thêm 学生です (gakusei desu, mình là sinh viên)."],
   ["よろしく おねがいします。", "Yoroshiku onegaishimasu. Đây là lời kết lịch sự khi làm quen, có thể hiểu là “Mong được bạn giúp đỡ”. Nói xong, dừng lại để người kia giới thiệu."],
  ],
  deeper:["Nếu bạn là người nghe trước thì sao?", "Một người chào bạn bằng câu “はじめまして。マイです。” Bạn có thể đáp はじめまして。アンです。よろしく おねがいします。 (Hajimemashite. An desu. Yoroshiku onegaishimasu.) Nếu người kia đã nói よろしく おねがいします, bạn có thể đáp こちらこそ、よろしく おねがいします (Kochira koso, yoroshiku onegaishimasu), nghĩa là “Mình cũng vậy, mong được bạn giúp đỡ”."],
  note:"Không thêm さん sau tên mình khi tự giới thiệu. Khi gọi Mai, có thể dùng マイさん. Khi cả hai đã hiểu đang nói về bạn, chỉ cần tên và です.",
  hint:"Đây là lần đầu hai người gặp nhau, chưa phải lúc đi ngủ.",
  apply:["Bạn gặp lại Mai vào trưa hôm sau. Chào thế nào?", ["はじめまして。", "こんにちは、マイさん。"], 1, "Hai người đã quen nhau. こんにちは dùng để chào ban ngày, còn はじめまして dành cho lần đầu."],
  ask:'Lần đầu gặp bạn mới, mở lời thế nào?',answers:['はじめまして','おやすみなさい'],right:0,why:'はじめまして dùng khi lần đầu gặp mặt. おやすみなさい là lời chúc ngủ ngon.',
  practice:'Vào Thực hành → Giao tiếp → Giới thiệu bản thân. Thay tên, đọc từng câu rồi thử nói liền mà không nhìn mẫu.'
 }
)

// One worked contrast, a recall prompt and a second application per chapter.
const theorySteps=[
 ['Tách mặt chữ, âm đọc và nghĩa','ねこ → ne + ko → mèo','Thử với từ khác. いぬ gồm い (i) và ぬ (nu). Bạn đọc inu, nghĩa là chó. Nếu ai hỏi nghĩa, trả lời “chó”.','Nếu chỉ thấy “neko”, bạn đã biết điều gì?','Bạn biết cách đọc. Muốn hiểu từ, cần nhớ thêm nghĩa “mèo”.','猫 và ネコ khác nhau ở đâu?',['Cách viết','Cách đọc'],0,'Cả hai đều đọc neko, cùng chỉ con mèo.'],
 ['Đọc đúng thứ tự nguyên âm','あお → a · o → màu xanh','Đọc あ rồi chuyển sang お. Bây giờ đổi あ thành い để tự nghe sự khác nhau ở âm đầu. Dùng ngón tay gõ hai lần để giữ đủ nhịp.','Không nhìn hàng mẫu, đọc từ nguyên âm thứ năm về thứ nhất.','お・え・う・い・あ (o, e, u, i, a).','いえ có mấy nhịp?',['Một','Hai','Ba'],1,'い và え đều là nguyên âm riêng trong từ này.'],
 ['Tìm chữ theo hàng và cột','か・き・く・け・こ','Giữ âm đầu k, lần lượt thay a, i, u, e, o. Muốn tìm ku, lấy hàng k và cột thứ ba.','Hãy điền hai ô trống trong か・＿・く・＿・こ.','き (ki) và け (ke). Dùng hai âm i và e làm gợi ý.','Âm nào phải nhớ cách đọc riêng ở hàng t?',['た (ta)','と (to)','つ (tsu)'],2,'つ đọc tsu, không ghép máy móc thành tu khi phát âm.'],
 ['Đổi một âm để nhận ra từ','かさ (kasa) ↔ かた (kata)','Giữ か, thay さ bằng た. Từ “ô che mưa” chuyển thành “vai” (肩). Đừng đoán nghĩa chỉ từ âm đầu.','Nói “nhà” rồi “chó”. Âm nào được giữ lại?','いえ và いぬ cùng bắt đầu bằng い.','Từ nào ghép từ ka và sa?',['かた','かさ'],1,'Chữ thứ hai là さ (sa), nên từ cần tìm là かさ.'],
 ['Nhận dấu trước khi đọc','ひ → び → ぴ','Nhìn góc trên bên phải. Không dấu là hi, hai nét là bi, vòng tròn là pi. Làm tương tự với へ, べ và ぺ.','Từ ふ (fu), viết bu rồi pu.','ぶ (bu) có hai nét nhỏ. ぷ (pu) có vòng tròn.','Thêm ゛ vào か được gì?',['が','ぱ','ざ'],0,'Giữ hình か và thêm hai nét để chuyển ka thành ga.'],
 ['Đếm nhịp khi gặp chữ nhỏ','びょういん ↔ びよういん','びょ・う・い・ん (byōin, bệnh viện) có bốn nhịp. び・よ・う・い・ん (biyōin, tiệm làm tóc) có năm. Hãy nhìn cỡ chữ よ trước khi đọc.','Đọc しゅ và しゆ, rồi gõ tay theo nhịp.','しゅ (shu) một nhịp. し・ゆ (shi-yu) hai nhịp.','きょう (kyō, hôm nay) có mấy nhịp?',['Ba','Một','Hai'],2,'きょ gộp một nhịp. う kéo dài thêm một nhịp.'],
 ['Nghe độ dài để phân biệt nghĩa','ゆき (yuki) ↔ ゆうき (yūki)','ゆ・き là tuyết. ゆ・う・き là lòng dũng cảm. Hãy giữ âm u qua hai lần gõ tay trong từ thứ hai.','Phân tích おとうさん thành từng nhịp.','お・と・う・さ・ん có năm nhịp. Giữ âm o của と qua nhịp う.','Từ nào có ba nhịp?',['ゆうき','ゆき'],0,'ゆ và う tạo âm u dài nhưng vẫn chiếm hai nhịp, thêm き là ba.'],
 ['Giữ một nhịp cho っ','きて (kite) ↔ きって (kitte)','きて có thể là lời gọi “đến đây”. Với きって (tem), đặt lưỡi chuẩn bị âm t, giữ một nhịp rồi bật ra て.','Gõ bốn nhịp cho がっこう. Nhịp nào cần giữ?','Nhịp hai giữ phụ âm k, nhịp ba và bốn kéo dài âm o.','Chữ nào đọc thành tsu riêng?',['っ','つ'],1,'つ lớn có âm riêng. っ nhỏ báo kéo dài phụ âm kế tiếp.'],
 ['Nhớ điểm nhấc bút','り → nét trái rồi nét phải','Chọn り ở ô trên. Nét trái ngắn, cuối nét hơi hất lên. Nhấc bút rồi viết nét phải dài hơn, cong về trái ở cuối.','Nhắm mắt hình dung り. Bạn nhấc bút ở đâu?','Sau nét ngắn bên trái, trước khi viết nét dài bên phải.','Khi viết り theo mẫu, bạn bắt đầu bên nào?',['Bên phải','Bên trái'],1,'Nét bên trái trước. Chấm màu trên mẫu đánh dấu điểm bắt đầu từng nét.'],
 ['Đổi câu kể thành câu hỏi','これは ほんですか。','Kore wa hon desu ka? Đây có phải là sách không? Giữ câu kể これは ほんです và thêm か ở cuối.','Thay ほん bằng ねこ để hỏi “Đây có phải là mèo không?”','これは ねこですか。Kore wa neko desu ka?','Từ nào biến câu kể lịch sự trên thành câu hỏi?',['か','は','これ'],0,'か ở cuối câu đánh dấu câu hỏi. は đánh dấu chủ đề.'],
 ['Tách hàng chục và đơn vị','34 → 3 × 10 + 4','Đọc 3 là さん, thêm じゅう cho hàng chục rồi よん cho 4. Nói liền thành さんじゅうよん (sanjūyon).','Đọc 14 và 41. Số nào đứng trước 十?','十四 là じゅうよん. 四十一 là よんじゅういち, có 四 đứng trước 十.','よんじゅうに là số nào?',['24','402','42'],2,'よんじゅう là bốn chục, thêm に là hai.'],
 ['Phân biệt tuổi tròn và tuổi lẻ','20 → はたち · 28 → にじゅうはっさい','Với 28, giữ にじゅう cho 20 rồi ghép はっさい cho 8 tuổi. Chỉ dùng はたち khi đúng 20 tuổi.','Bạn 18 tuổi. Hãy trả lời なんさいですか。','じゅうはっさいです。Jūhassai desu. Chú ý っ trước さ.','Nói 8 tuổi thế nào?',['はちさい','はっさい'],1,'はち đổi thành はっ khi đứng trước さい.'],
 ['Chuyển hệ chữ, giữ nguyên âm','かり → カリ','Đổi từng chữ theo âm. か thành カ, り thành リ. Chữ り viết tay có nét trái hất lên, リ thường thẳng hơn.','Hãy đổi あか thành Katakana.','アカ. Âm vẫn là a-ka.','Trong コーヒー có mấy nhịp?',['Hai','Ba','Bốn'],2,'コ・ー・ヒ・ー. Mỗi dấu ー giữ thêm một nhịp.'],
 ['Nhìn nghĩa và âm cùng lúc','学生 → がくせい → học sinh','学 gợi việc học. Nhìn cả từ 学生 và đọc がくせい (gakusei). Chữ nhỏ ghi cách đọc bên trên Kanji được gọi là furigana.','Tự viết hai cách đọc của 山 trong 山 và 火山.','山 đọc やま. Trong 火山, phần 山 đọc ざん.','Dòng がくせい cạnh 学生 cho biết gì?',['Nghĩa tiếng Việt','Cách đọc'],1,'がくせい ghi âm của cả từ, còn “học sinh” là nghĩa.'],
 ['Phân biệt nơi đến và nơi làm việc','がっこうへ いきます。','Gakkō e ikimasu. Tôi đi đến trường. Đổi thành がっこうで よみます (gakkō de yomimasu) là đọc ở trường. へ chỉ hướng, で chỉ nơi hành động diễn ra.','Trong hai câu trên, chữ nào viết he nhưng đọc e?','Trợ từ へ sau がっこう.','Chọn trợ từ trong “đọc sách ở nhà” → いえ＿ほんを よみます。',['で','を','へ'],0,'いえ là nơi đọc nên dùng で. ほん đã là đối tượng của hành động.'],
 ['Đổi đuôi để kể chuyện','みます → みました','みます (xem) và みません (không xem) dùng cho hiện tại hoặc tương lai. Đổi sang quá khứ thành みました (đã xem) và みませんでした (đã không xem).','Hôm qua tôi không uống. Đổi のみます thế nào?','きのう のみませんでした。Kinō nomimasen deshita.','Chọn “ngày mai sẽ xem”.',['あした みました','あした みます'],1,'あした là ngày mai nên dùng みます.'],
 ['Tìm từ đứng ngay sau tính từ','しずかな へや → しずかです','しずかな へや (shizuka na heya) là căn phòng yên tĩnh. へやは しずかです (heya wa shizuka desu) là căn phòng thì yên tĩnh. Không phải mọi từ kết thúc bằng âm i đều thuộc nhóm い. Ví dụ きれい (đẹp, sạch) thuộc nhóm な.','Nói “con mèo dễ thương” bằng tiếng Nhật.','かわいい ねこ. Giữ nguyên đuôi い trước ねこ.','Cụm nào nghĩa là “căn phòng đẹp”?',['きれいな へや','きれい へや'],0,'きれい thuộc nhóm な nên cần な trước へや.'],
 ['Ghép tên và thông tin cá nhân','マイです。学生です。','Mai desu. Gakusei desu. Mình là Mai. Mình là sinh viên. Muốn nói quê quán, có thể thêm ベトナムから きました (Betonamu kara kimashita, mình đến từ Việt Nam).','Nói ba câu gồm chào lần đầu, tên và lời kết.','はじめまして。マイです。よろしく おねがいします。Hãy thay マイ bằng tên của bạn.','Khi giới thiệu mình là Mai, bạn chọn câu nào?',['マイさんです。','マイです。'],1,'Dùng さん sau tên người khác để thể hiện sự lịch sự.']
]

const theoryBody=theoryBox.querySelector('.theory-body')
let chapterIndex=-1
function openTheory(){
 stopSound()
 menuScroll=0
 showReadingPage(theoryBox)
 theoryMenu()
}
function backTheory(){
 if(chapterIndex>=0)theoryMenu()
 else theoryBox.close()
}
const reviewDays=[1,3,7,14,30]
function validTheoryLog(log){
 return !!log&&typeof log==='object'&&!Array.isArray(log)&&Object.entries(log).every(([key,x])=>
  /^(0|[1-9]\d*)$/.test(key)&&+key<chapters.length&&Number.isInteger(x?.day)&&x.day>=0&&x.day<100000&&
  Number.isInteger(x.level)&&x.level>=0&&x.level<reviewDays.length)
}
const theoryLog=()=>records.read('theoryReview',validTheoryLog,()=>({}))||{}
const dueDate=x=>x.day+reviewDays[x.level]
let menuScroll=0,reviewOnly=false,missed=false
function theoryMenu(){
 stopTheorySound()
 chapterIndex=-1
 const last=chapters.findIndex(c=>c.title===records.get('theoryChapter'))
 const index=Math.max(0,last),log=theoryLog(),day=learning.day()
 const due=Object.keys(log).filter(k=>dueDate(log[k])<=day).sort((a,b)=>dueDate(log[a])-dueDate(log[b]))
 const groups={0:'Làm quen với chữ Nhật',4:'Dấu và nhịp đọc',8:'Viết và dùng từ',10:'Số đếm và tuổi',12:'Katakana và Kanji',14:'Ghép câu và giao tiếp'}
 const count=Object.keys(log).length
 theoryBody.innerHTML=`<button class="theory-resume" data-lesson="${index}"><span><small>${last<0?'Mới học tiếng Nhật? Bắt đầu ở đây':'Đọc tiếp · Bài '+(index+1)}</small>${chapters[index].title}</span>${icon('right')}</button>
 <div class="theory-progress">Đã làm bài tập · ${count}/${chapters.length}<progress max="${chapters.length}" value="${count}" aria-label="Số bài đã làm"></progress></div>
 ${due.length?`<button class="review-now" data-review="${due[0]}">Ôn ngay · ${due.length} bài đến hạn ${icon('right')}</button>`:''}
 ${chapters.map((c,i)=>`${groups[i]?`<h3>${groups[i]}</h3>`:''}
 <button class="theory-row" data-lesson="${i}"><span lang="ja">${c.symbol}</span><b>${i+1}. ${c.title}${log[i]?`<small>${dueDate(log[i])<=day?'Đến hạn ôn':'✓ Đã làm · Ôn sau '+(dueDate(log[i])-day)+' ngày'}</small>`:''}</b>${icon('right')}</button>`).join('')}`
 theoryBody.scrollTop=menuScroll
}
function theoryItem(i,n){
 const c=chapters[i]
 if(!n)return [c.ask,c.answers,c.right,c.why]
 return reviewOnly?c.apply:theorySteps[i].slice(5)
}
function theoryQuestion(i,n){
 const [ask,answers]=theoryItem(i,n)
 return `<div class="lesson-check" data-question="${n}"><b>Tự kiểm tra · ${n+1}/2</b><p>${ask}</p><div>${answers.map((a,j)=>`<button data-pick="${j}">${a}</button>`).join('')}</div><output aria-live="polite"></output></div>`
}
function answerTheory(b){
 const check=b.closest('.lesson-check')
 if(!check||b.disabled)return
 const i=chapterIndex,c=chapters[i],n=+check.dataset.question
 const [,,right,why]=theoryItem(i,n)
 const ok=+b.dataset.pick===right
 const out=check.querySelector('output')
 for(const option of check.querySelectorAll('button')){
  option.disabled=ok
  option.classList.toggle('incorrect',!ok&&option===b)
  option.classList.toggle('correct',ok&&option===b)
 }
 const firstTry=!out.textContent
 if(!ok)missed=true
 out.textContent=ok?'Đúng rồi! '+why:!n&&firstTry?'Thử lại nhé. '+c.hint:'Chưa đúng. '+why
 if(ok&&!n)check.insertAdjacentHTML('afterend',theoryQuestion(i,1))
 if(ok&&n){
  const log=theoryLog(),old=log[i],day=learning.day()
  // Extra attempts on the same day never advance the review interval.
  if(missed||!old||day>=dueDate(old)||day<old.day){
   const level=missed||!old||day<old.day?0:Math.min(old.level+1,reviewDays.length-1)
   log[i]={level,day}
   records.write('theoryReview',log)
  }
  const wait=dueDate(log[i])-day
  const next=Object.keys(log).find(k=>dueDate(log[k])<=day)
  check.insertAdjacentHTML('afterend',`<div class="theory-done" role="status">${missed?'Bạn đã sửa đúng.':'Hoàn thành cả hai câu.'} Ôn lại ${wait===1?'vào ngày mai':'sau '+wait+' ngày'}.${reviewOnly&&next?`<button class="review-now" data-review="${next}">Ôn bài tiếp theo</button>`:''}</div>`)
 }
 out.scrollIntoView({block:'nearest'})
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
function showChapter(i,review=false){
 if(!Number.isInteger(i)||!chapters[i])return
 if(chapterIndex<0)menuScroll=theoryBody.scrollTop
 reviewOnly=review
 missed=false
 const [goal,example,explain,prompt,solution]=theorySteps[i]
 stopTheorySound()
 const c=chapters[i]
 chapterIndex=i
 if(!review)records.put('theoryChapter',c.title)
 theoryBody.innerHTML=`<div class="lesson-top"><button data-menu>${icon('left')} Mục lục</button><span>Bài ${i+1} / ${chapters.length}</span></div>
 <h3 tabindex="-1">${c.title}</h3>
 ${review?`<p>Thử trả lời trước khi xem lại lý thuyết.</p>${theoryQuestion(i,0)}<button class="review-now" data-lesson="${i}">Đọc lại bài này</button>`:`
 <p class="theory-aim">${c.aim}</p><p>${c.intro}</p>
 ${c.strokes?`<div class="stroke-picker"><label>Chọn chữ<select aria-label="Chọn chữ xem từng nét">${alphabet.map(([kana,rom])=>`<option value="${kana}">${kana} · ${rom}</option>`).join('')}</select></label><button ${soundEnabled?'':'disabled'}>${icon('speaker')}</button></div><div class="stroke-preview"></div>`:`<div class="lesson-samples ${c.examples.length===5?'vowels':''}">${c.examples.map(([jp,rom,meaning,clip=jp])=>`<button data-clip="${clip}" ${soundEnabled?'':'disabled'}><strong lang="ja">${jp}</strong><b>${rom}</b>${meaning?`<small>${meaning}</small>`:''}${icon('speaker')}</button>`).join('')}</div>`}
 <small class="lesson-sound" role="status">${soundEnabled?(c.strokes?'Chạm loa để nghe chữ đã chọn.':'Chạm vào ví dụ để nghe.'):'Bật âm thanh trong Cài đặt để nghe.'}</small>
 <section class="theory-parts"><h4>${c.heading}</h4><ol>${c.parts.map(([label,reason])=>`<li><strong>${label}</strong><p>${reason}</p></li>`).join('')}</ol></section>
 <details class="theory-more"><summary>${c.deeper[0]}</summary><p>${c.deeper[1]}</p></details>
 <section class="theory-worked"><h4>${goal}</h4><strong lang="ja">${example}</strong><p>${explain}</p></section>
 <p class="lesson-note"><b>Ghi nhớ</b><br>${c.note}</p>
 <details class="theory-recall"><summary><b>Che phần trên và tự trả lời</b>${prompt}<span>Xem đáp án</span></summary><p>${solution}</p></details>
 ${theoryQuestion(i,0)}
 <h4>Luyện ngay</h4><p>${c.practice}</p>`}
 <div class="lesson-nav"><button ${i?'data-lesson="'+(i-1)+'"':'data-menu'}>${i?'Bài trước':'Mục lục'}</button><button ${i+1<chapters.length?'data-lesson="'+(i+1)+'"':'data-menu'}>${i+1<chapters.length?'Bài tiếp':'Mục lục'} ${icon('right')}</button></div>`
 theoryBody.scrollTop=0
 if(c.strokes&&!review){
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
 const item=k.length===1?alphabet.find(a=>a[0]===k):words.find(w=>w[0]===k)
 const clip=learning.recording(learning.get(learning.key(item)))||syllableAudio[k]||numberSounds[k]||pronunciations[k]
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
 if(b.hasAttribute('data-review'))showChapter(+b.dataset.review,true)
 if(b.hasAttribute('data-pick'))answerTheory(b)
}
