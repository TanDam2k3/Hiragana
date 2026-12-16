// Each line has a prompt and two replies. The first reply chooses the next scene.
const sixData=(()=>{
 const scenes=`Giới thiệu bản thân|おなまえはなんですか|Bạn tên gì?|アンです|Tôi là An|ミンです|Tôi là Minh
アンさん、どこからきましたか|An đến từ đâu?|ハノイからきました|Tôi đến từ Hà Nội|フエからきました|Tôi đến từ Huế
ミンさん、がくせいですか|Minh là sinh viên à?|はい、そうです|Đúng vậy|いいえ、かいしゃいんです|Không, tôi là nhân viên công ty
よろしくおねがいします|Mong được giúp đỡ|こちらこそ|Tôi cũng vậy|よろしくおねがいします|Mong được giúp đỡ
Làm quen|なにがすきですか|Bạn thích gì?|えいががすきです|Tôi thích phim|おんがくがすきです|Tôi thích nhạc
どんなえいががすきですか|Bạn thích phim gì?|アニメです|Hoạt hình|コメディーです|Phim hài
よくうたいますか|Bạn có hay hát không?|はい、よくうたいます|Có, tôi hay hát|あまりうたいません|Tôi ít hát
またはなしましょう|Hôm khác nói chuyện tiếp nhé|はい、ぜひ|Vâng, nhất định rồi|またあした|Hẹn mai
Tuổi và công việc|おいくつですか|Bạn bao nhiêu tuổi?|はたちです|Tôi 20 tuổi|にじゅういっさいです|Tôi 21 tuổi
だいがくせいですか|Bạn học đại học à?|はい、そうです|Đúng vậy|いいえ、はたらいています|Không, tôi đi làm
おしごとはなんですか|Bạn làm nghề gì?|エンジニアです|Tôi là kỹ sư|がくせいです|Tôi là sinh viên
しゅみはなんですか|Sở thích của bạn là gì?|どくしょです|Đọc sách|りょうりです|Nấu ăn
Cửa hàng tiện lợi|ふくろはいりますか|Bạn cần túi không?|はい、おねがいします|Vâng, cho tôi xin|いいえ、けっこうです|Không cần đâu
おおきいふくろでいいですか|Túi lớn được chứ?|はい、だいじょうぶです|Vâng, được|ちいさいのをください|Cho tôi túi nhỏ
シールをはってもいいですか|Tôi dán tem nhé?|はい、おねがいします|Vâng, nhờ bạn|そのままでいいです|Cứ để vậy cũng được
おしはらいはどうしますか|Bạn thanh toán thế nào?|カードでおねがいします|Bằng thẻ|げんきんでおねがいします|Bằng tiền mặt
Gọi món|ごちゅうもんは|Bạn gọi món gì?|うどんをください|Cho tôi mì udon|カレーをください|Cho tôi cà ri
あたたかいうどんですか|Bạn muốn mì nóng à?|はい、そうです|Đúng rồi|つめたいのをください|Cho tôi mì lạnh
からさはどうしますか|Độ cay thế nào?|あまくちでおねがいします|Cho tôi vị dịu|からくちでおねがいします|Cho tôi vị cay
おのみものは|Còn đồ uống?|おちゃをください|Cho tôi trà|みずをください|Cho tôi nước
Hỏi đường và đi tàu|どこまでいきますか|Bạn đi đến đâu?|とうきょうまでです|Đến Tokyo|きょうとまでです|Đến Kyoto
とうきょうえきでおりますか|Bạn xuống ga Tokyo à?|はい、そうです|Đúng rồi|しながわでおります|Tôi xuống ở Shinagawa
きょうとまでしんかんせんですか|Đi tàu cao tốc đến Kyoto à?|はい、そうです|Đúng rồi|バスでいきます|Tôi đi xe buýt
ほかにしつもんはありますか|Bạn còn câu hỏi gì không?|のりばはどこですか|Chỗ lên xe ở đâu?|いいえ、ありがとうございます|Không, cảm ơn
Khách sạn|ごよやくはありますか|Bạn đã đặt phòng chưa?|はい、あります|Tôi đặt rồi|いいえ、ありません|Tôi chưa đặt
おなまえをおねがいします|Xin cho biết tên|アンです|Tôi là An|ミンです|Tôi là Minh
なんぱくですか|Bạn ở mấy đêm?|いっぱくです|Một đêm|にはくです|Hai đêm
ちょうしょくはつけますか|Bạn có dùng bữa sáng không?|はい、おねがいします|Vâng|いいえ、けっこうです|Không cần
Đi khám|どうしましたか|Bạn thấy thế nào?|あたまがいたいです|Tôi đau đầu|せきがでます|Tôi bị ho
いつからいたいですか|Đau từ khi nào?|きのうからです|Từ hôm qua|けさからです|Từ sáng nay
のどもいたいですか|Bạn cũng đau họng à?|はい、いたいです|Có đau|いいえ、いたくないです|Không đau
ねつはありますか|Bạn có sốt không?|はい、あります|Có|いいえ、ありません|Không
Phỏng vấn|どんなけいけんがありますか|Bạn có kinh nghiệm gì?|はんばいのけいけんがあります|Tôi có kinh nghiệm bán hàng|まだけいけんがありません|Tôi chưa có kinh nghiệm
なんねんはたらきましたか|Bạn đã làm mấy năm?|いちねんです|Một năm|にねんです|Hai năm
なにをべんきょうしましたか|Bạn đã học gì?|けいえいです|Quản trị|にほんごです|Tiếng Nhật
いつからはたらけますか|Khi nào bạn đi làm được?|あしたからです|Từ ngày mai|らいげつからです|Từ tháng sau
Tại công ty|しりょうはできましたか|Tài liệu đã xong chưa?|はい、できました|Xong rồi|まだです|Vẫn chưa
メールでおくれますか|Có thể gửi qua email không?|はい、おくります|Vâng, tôi sẽ gửi|あとでおくります|Tôi sẽ gửi sau
いつできますか|Khi nào xong?|ごごできます|Chiều nay xong|あしたできます|Ngày mai xong
かいぎにでますか|Bạn tham gia họp chứ?|はい、でます|Có|すみません、でられません|Xin lỗi, tôi không tham gia được
Xin phép và cảm ơn|なにかおこまりですか|Bạn gặp khó khăn gì à?|でんわをかりてもいいですか|Tôi mượn điện thoại được không?|ここにすわってもいいですか|Tôi ngồi đây được không?
はい、つかってください|Vâng, cứ dùng đi|ありがとうございます|Cảm ơn|すみません、たすかります|Cảm ơn, may quá
すみません、ここはよやくせきです|Xin lỗi, chỗ này đã đặt|わかりました|Tôi hiểu rồi|すみませんでした|Tôi xin lỗi
ほかにありますか|Còn gì nữa không?|いいえ、だいじょうぶです|Không, ổn rồi|いいえ、ありがとうございます|Không, cảm ơn
Gọi điện thoại|もしもし、どなたですか|A lô, ai vậy ạ?|アンです|Tôi là An|ミンです|Tôi là Minh
アンさん、たなかにごようですか|An cần gặp Tanaka à?|はい、おねがいします|Vâng, nhờ bạn|いいえ、すずきさんです|Không, tôi cần gặp Suzuki
ミンさん、やまだにごようですか|Minh cần gặp Yamada à?|はい、そうです|Đúng vậy|いいえ、すずきさんです|Không, tôi cần gặp Suzuki
いま、せきをはずしています|Hiện người đó đi vắng|またかけます|Tôi sẽ gọi lại|でんごんをおねがいします|Cho tôi nhắn lại`.split('\n').reduce((a,line,i)=>{
 const p=line.split('|')
 if(i%4===0)a.push({title:p.shift(),lines:[]})
 a.at(-1).lines.push(p)
 return a
 },[])
 const sounds=`Âm し và ち|し là luồng hơi liên tục, với ち hãy chặn hơi ngắn rồi nhả. Đừng đọc し thành si.|し|ち
Âm つ|Chạm đầu lưỡi gần lợi trên rồi nhả thành ts, môi thả nhẹ. Đừng tách thành hai nhịp.|つ|す
Âm ふ|Thổi nhẹ qua hai môi gần nhau. Tránh cắn môi dưới như khi đọc f.|ふ|ほ
Hàng ら|Đầu lưỡi chạm nhanh một lần gần lợi trên. Tránh rung kéo dài hoặc giữ như l.|ら|だ
Trường âm|Giữ thêm một nhịp cho あ thứ hai. おばさん là cô hoặc dì, おばあさん là bà.|おばさん|おばあさん
Âm ngắt|Ngưng một nhịp trước t trong きって (tem). きて (hãy đến) chỉ có hai nhịp.|きて|きって
Nhịp âm|Gõ tay mỗi nhịp. きょ・う là hai nhịp, き・よ・う là ba. Đừng tách よ nhỏ thành nhịp riêng.|きょう|きよう
Ngữ điệu|Cùng câu hỏi xác nhận, nghe đuôi câu lên và so với câu kể. Tránh gán thanh điệu tiếng Việt vào từng âm.|そうです|そうですか
Cao độ Tokyo|あめ nghĩa là mưa thường cao rồi thấp. Với nghĩa kẹo, thấp rồi cao. So sánh cả trợ từ が phía sau. Giọng vùng khác có thể thay đổi.|雨が|飴が`.split('\n').map(x=>x.split('|'))
 const verbs=`食べる たべる ăn 2 パン bánh_mì
飲む のむ uống 1 みず nước
読む よむ đọc 1 ほん sách
書く かく viết 1 てがみ thư
見る みる xem 2 えいが phim
買う かう mua 1 りんご táo
聞く きく nghe 1 おんがく nhạc
撮る とる chụp 1 しゃしん ảnh
待つ まつ đợi 1 ともだち bạn
話す はなす nói 1 にほんご tiếng_Nhật
勉強する べんきょうする học 3 にほんご tiếng_Nhật
行く いく đi 1 がっこう trường
来る くる đến 3 えき ga
帰る かえる về 1 うち nhà
寝る ねる ngủ 2 へや phòng
起きる おきる dậy 2 ろくじ sáu_giờ
泳ぐ およぐ bơi 1 プール hồ_bơi
遊ぶ あそぶ chơi 1 こうえん công_viên
死ぬ しぬ chết 1 - -
する する làm 3 しゅくだい bài_tập
働く はたらく làm_việc 1 かいしゃ công_ty`.split('\n').map(x=>x.split(' ').map(y=>y.replaceAll('_',' ')))
 const clips=[...scenes.flatMap(s=>s.lines.flatMap(p=>[p[0],p[2],p[4]])),...sounds.flatMap(p=>p.slice(2)),...verbs.map(v=>v[1])]
 return {scenes,sounds,verbs,clips}
})()
const sixHints={"ア": "Cánh tay gập dưới mái hiên", "イ": "Người nghiêng mình chào", "ウ": "Giọt mưa trên mái che", "エ": "Hai tầng kệ sách", "オ": "Cánh buồm căng gió", "カ": "Người kéo xe đẩy", "キ": "Hai chiếc que xiên qua trục", "ク": "Góc mỏ chim đang mở", "ケ": "Cành cây vươn lên", "コ": "Hộp mở bên trái", "サ": "Hai ăng-ten trên mái", "シ": "Hai giọt bên trái, nét dài đi lên", "ス": "Người bước sải chân", "セ": "Tay áo móc trên dây", "ソ": "Giọt nhỏ phía trên, nét dài đi xuống", "タ": "Cánh diều có thanh ngang", "チ": "Cánh quạt nghiêng", "ツ": "Hai giọt trên cao, nét dài đi xuống", "テ": "Chiếc ô có mái kép", "ト": "Cột cờ với cành ngắn", "ナ": "Cành cây có một nhánh", "ニ": "Hai đường ray", "ヌ": "Nút dây bắt chéo", "ネ": "Chùm pháo hoa", "ノ": "Một vệt chém chéo", "ハ": "Hai mái lều tách nhau", "ヒ": "Chiếc ghế xoay sang phải", "フ": "Mái trượt dài", "ヘ": "Đỉnh núi", "ホ": "Cây thông có hai nhánh", "マ": "Dây treo tạo góc nhọn", "ミ": "Ba gợn sóng", "ム": "Núi nhỏ có chân đế", "メ": "Hai thanh kiếm chéo nhau", "モ": "Hai giá treo trên móc", "ヤ": "Cung tên kéo căng", "ユ": "Cái ghế trên sàn", "ヨ": "Kệ ba tầng", "ラ": "Chiếc bát có nắp", "リ": "Hai sợi dây rủ xuống", "ル": "Hai chân, chân phải gập lên", "レ": "Chiếc thước gập", "ロ": "Ô cửa vuông", "ワ": "Mái nhà với chân ngắn bên trái", "ヲ": "Mái nhà có thêm xà ngang", "ン": "Một chấm bên trái, nét dài đi lên", "日": "☀️ Mặt trời qua ô cửa", "月": "🌙 Trăng cong có hai vệt mây", "人": "🚶 Hai chân đang bước", "口": "👄 Miệng mở thành ô vuông", "目": "👁️ Con mắt dựng đứng", "耳": "👂 Vành tai nhiều nếp", "手": "✋ Các ngón tay xòe trên cổ tay", "足": "🦶 Bàn chân dưới đầu gối", "山": "⛰️ Ba đỉnh núi", "川": "🏞️ Ba dòng nước song song", "木": "🌳 Thân cây và hai cành", "花": "🌸 Cỏ trên đầu, hoa nở bên dưới", "水": "💧 Tia nước bắn sang hai bên", "火": "🔥 Hai đốm lửa quanh ngọn chính", "土": "🪴 Mầm cây trên mặt đất", "金": "🪙 Hai hạt vàng dưới mái che", "雨": "🌧️ Bốn giọt mưa dưới mây", "犬": "🐕 Thêm chấm tai vào 大", "猫": "🐈 Con vật bên trái, ruộng 田 bên phải", "本": "📖 Đánh dấu gốc cây 木 bằng một nét ngang", "車": "🚗 Trục bánh xe chạy dọc", "駅": "🚉 Ngựa 馬 dừng ở trạm", "田": "🌾 Bốn thửa ruộng nhỏ", "中": "🎯 Nét dọc xuyên giữa ô", "上": "⬆️ Nét ngắn nằm trên mặt đất", "下": "⬇️ Nét ngắn nằm dưới trần", "右": "👉 Tay phải đưa lên miệng 口", "左": "👈 Tay trái cầm dụng cụ 工", "大": "👐 Người dang tay thật lớn", "小": "🤏 Hai chấm nhỏ bên cạnh", "一": "1️⃣ Một vạch", "二": "2️⃣ Hai vạch", "三": "3️⃣ Ba vạch", "四": "4️⃣ Bốn cạnh ô cửa", "五": "5️⃣ Đường gấp giữa hai thanh", "六": "6️⃣ Mái che trên hai chân", "七": "7️⃣ Số bảy lật ngược", "八": "8️⃣ Hai nét mở rộng", "九": "9️⃣ Móc cong như số chín", "十": "🔟 Hai que bắt chéo", "父": "👨 Hai tay bắt chéo", "母": "👩 Hai chấm trong khung nghiêng", "兄": "👦 Miệng 口 trên hai chân", "姉": "👧 Chị gái 女 đi chợ 市", "弟": "🧒 Em ôm cây cung 弓", "妹": "👧 Em gái 女 còn nhỏ 未", "友": "🤝 Hai tay cùng nắm", "男": "👨 Người dùng sức 力 ở ruộng 田", "女": "👩 Hình người khoanh tay", "子": "🧒 Em bé dang hai tay", "先": "🧑‍🏫 Hai chân bước lên trước", "学": "🎓 Đứa trẻ 子 dưới mái trường", "校": "🏫 Cây 木 nơi học sinh gặp nhau", "国": "🗾 Viên ngọc 玉 trong đường biên", "外": "🚪 Bước ra ngoài vào chiều 夕", "家": "🏠 Mái nhà 宀 che phía trên", "店": "🏪 Quầy hàng dưới mái nghiêng", "道": "🛣️ Con đường uốn ở dưới", "電": "🚆 Mưa 雨 phía trên dòng điện", "自": "🚲 Như mắt 目 có nét trên đầu", "前": "⏩ Hai dấu nhỏ nhìn về trước", "後": "👣 Người bước phía sau", "東": "🌅 Mặt trời 日 giữa thân cây", "西": "🌇 Mặt trời lặn trong khung", "南": "🧭 Kim chỉ nam dưới dấu cộng", "北": "🧭 Hai người xoay lưng", "空": "🌌 Khoảng trống trên 工", "天": "☁️ Một nét trời trên 大", "今": "⏱️ Kim đồng hồ dưới mái", "昨": "📅 Ngày 日 ở bên trái", "朝": "🌄 Mặt trăng 月 còn thấy buổi sáng", "昼": "🌞 Mặt trời 日 trên đường chân trời", "夜": "🌃 Buổi tối 夕 dưới mái", "毎": "🔁 Khung 母 có mũ phía trên", "年": "📆 Trục xuyên qua các mốc năm", "時": "⏰ Mặt trời 日 bên ngôi chùa 寺", "百": "💯 Một nét trên 白", "千": "🔢 Nét xiên trên 十", "円": "💴 Mép đồng tiền có vạch giữa", "名": "🏷️ Miệng 口 gọi tên lúc chiều 夕", "白": "⚪ Tia sáng trên mặt trời 日", "赤": "🔴 Lửa đỏ dưới đất 土", "青": "🔵 Màu trời trên trăng 月", "高": "🏢 Tòa tháp nhiều tầng", "安": "🏷️ Người dưới mái nhà 宀", "食": "🍙 Thức ăn dưới nắp đậy", "飲": "🥤 Bát thức ăn bên trái người đang uống", "見": "👀 Mắt 目 có đôi chân", "聞": "👂 Tai 耳 giữa cánh cổng 門", "書": "✍️ Cây bút trên trang giấy", "読": "📚 Lời nói 言 ở phía trái", "話": "💬 Lời nói 言 và lưỡi 舌", "行": "🛣️ Hai bên đường mở lối", "来": "🚶 Người đến qua hai nhánh", "帰": "🏡 Mang chổi về nhà"}
