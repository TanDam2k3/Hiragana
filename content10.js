// Original practice scripts. Each branch carries its own follow-up.
const turns10=`Làm quen|お名前は何ですか|Bạn tên gì?|アンです|Mình là An|アンさん、よろしくお願いします|リンです|Mình là Linh|リンさん、はじめまして
Quê quán|どちらから来ましたか|Bạn đến từ đâu?|ベトナムから来ました|Việt Nam|ベトナムのどこですか|ハノイから来ました|Hà Nội|ハノイは暑いですか
Sở thích|何が好きですか|Bạn thích gì?|音楽が好きです|Âm nhạc|何を聞きますか|本が好きです|Sách|どんな本を読みますか
Kết bạn|一緒に行きませんか|Cùng đi nhé?|はい、行きましょう|Đồng ý|では、駅で会いましょう|今日はちょっと…|Hôm nay hơi khó|また今度ですね
Cửa hàng|袋はご利用ですか|Bạn có cần túi không?|はい、お願いします|Có|一枚でいいですか|大丈夫です|Không cần|では、このままどうぞ
Thanh toán|お支払いはどうしますか|Bạn thanh toán thế nào?|カードでお願いします|Dùng thẻ|ここに入れてください|現金で払います|Tiền mặt|千円お預かりします
Quần áo|サイズはいかがですか|Kích cỡ thế nào?|ちょうどいいです|Vừa|よかったです|少し小さいです|Hơi nhỏ|大きいサイズを持ってきます
Gọi món|何にしますか|Bạn dùng món gì?|うどんをください|Mì udon|温かいうどんですか|カレーをください|Cà ri|辛くてもいいですか
Đồ uống|何を飲みますか|Bạn uống gì?|水をください|Nước lọc|氷は要りますか|お茶をお願いします|Trà|温かいお茶ですか
Đặt bàn|何名様ですか|Có mấy khách?|一人です|Một người|カウンターへどうぞ|二人です|Hai người|テーブルへどうぞ
Hỏi đường|どこへ行きたいですか|Bạn muốn đi đâu?|駅へ行きたいです|Ga tàu|まっすぐ行ってください|病院を探しています|Bệnh viện|右に曲がってください
Mua vé|どこまでですか|Đi tới đâu?|大阪までです|Osaka|新幹線ですか|京都までです|Kyoto|片道ですか
Đi tàu|この電車に乗りますか|Bạn lên tàu này không?|はい、乗ります|Có|急ぎましょう|次の電車に乗ります|Đi chuyến sau|では、待ちましょう
Taxi|どちらまでですか|Đến đâu ạ?|空港までお願いします|Sân bay|高速を使いますか|ここで降ります|Xuống ở đây|ここで止めますね
Khách sạn|ご予約はありますか|Bạn đã đặt phòng chưa?|はい、アンです|Đã đặt tên An|パスポートをお願いします|いいえ、まだです|Chưa đặt|何泊ですか
Thuê nhà|どんな部屋がいいですか|Bạn muốn phòng thế nào?|駅に近い部屋です|Gần ga|こちらは駅から五分です|静かな部屋です|Yên tĩnh|公園の近くはどうですか
Chuyển nhà|いつ引っ越しますか|Khi nào chuyển nhà?|来月です|Tháng sau|来月の何日ですか|まだ決めていません|Chưa quyết định|決まったら教えてください
Khám bệnh|どうしましたか|Bạn thấy sao?|頭が痛いです|Đau đầu|いつからですか|熱があります|Bị sốt|何度ですか
Nhà thuốc|お薬手帳はありますか|Có sổ thuốc không?|持っています|Có mang|見せてください|忘れました|Quên rồi|次回お願いします
Phỏng vấn|いつから働けますか|Khi nào bắt đầu làm được?|来週から働けます|Tuần sau|月曜日はどうですか|明日から働けます|Ngày mai|九時に来られますか
Công ty|会議は何時ですか|Họp lúc mấy giờ?|十時です|10 giờ|もうすぐですね|午後二時です|14 giờ|昼ご飯の後ですね
Nhờ giúp|手伝いましょうか|Để tôi giúp nhé?|お願いします|Nhờ bạn|何をしましょうか|一人でできます|Tự làm được|わかりました
Xin nghỉ|いつ休みたいですか|Bạn muốn nghỉ khi nào?|明日休みたいです|Ngày mai|一日ですか|金曜日です|Thứ sáu|申請をお願いします
Báo trễ|今どこですか|Giờ bạn ở đâu?|まだ駅です|Vẫn ở ga|何分ぐらいかかりますか|会社の前です|Trước công ty|中に入ってください
Điện thoại|田中さんはいますか|Anh Tanaka có đó không?|席を外しています|Đang rời chỗ|後でかけます|はい、います|Có|お願いします
Bưu điện|何で送りますか|Muốn gửi bằng gì?|航空便でお願いします|Đường hàng không|重さを量ります|船便でお願いします|Đường biển|時間がかかりますよ
Hẹn bạn|何曜日がいいですか|Thứ mấy thì tiện?|土曜日がいいです|Thứ bảy|朝はどうですか|日曜日がいいです|Chủ nhật|午後にしましょう
Thất lạc|何をなくしましたか|Bạn mất gì?|財布をなくしました|Ví|何色ですか|鍵をなくしました|Chìa khóa|どこで見ましたか
Khẩn cấp|何がありましたか|Có chuyện gì vậy?|火事です|Cháy|場所はどこですか|事故です|Tai nạn|けが人はいますか
Chia tay|また会えますか|Có thể gặp lại không?|もちろんです|Tất nhiên|楽しみです|来年会いましょう|Gặp lại năm sau|それまで元気でね`.split('\n').map(x=>x.split('|'))
const texts10=`📖|Chú mèo nhỏ|朝、公園で猫を見ました。|Buổi sáng tôi thấy một con mèo ở công viên.|猫は木の下で寝ました。|Mèo ngủ dưới gốc cây.|猫|Mèo|木|Cây|Con gì ngủ?|犬
📓|Nhật ký|今日は雨です。|Hôm nay trời mưa.|家で本を読みました。|Tôi đọc sách ở nhà.|本|Sách|雨|Mưa|Tôi đọc gì?|新聞
💬|Tin nhắn|明日、駅で会いましょう。|Mai gặp nhau ở ga nhé.|九時に行きます。|Tôi sẽ đến lúc 9 giờ.|駅|Ga|明日|Ngày mai|Gặp ở đâu?|学校
🍵|Thực đơn|定食は八百円です。|Suất cơm giá 800 yên.|お茶は無料です。|Trà miễn phí.|お茶|Trà|定食|Suất ăn|Món gì miễn phí?|水
🚲|Biển báo|ここは駐輪禁止です。|Cấm đỗ xe đạp tại đây.|自転車は駅の前に止めてください。|Hãy đỗ xe đạp trước ga.|自転車|Xe đạp|禁止|Cấm|Biển này áp dụng cho xe gì?|車
🧾|Hóa đơn|パンは百円です。|Bánh mì giá 100 yên.|合計は三百円です。|Tổng cộng 300 yên.|三百円|300 yên|パン|Bánh mì|Tổng tiền?|百円
🚆|Lịch tàu|京都行きは八時発です。|Chuyến đi Kyoto khởi hành lúc 8 giờ.|大阪行きは九時発です。|Chuyến đi Osaka khởi hành lúc 9 giờ.|京都|Kyoto|大阪|Osaka|Chuyến lúc 8 giờ đi đâu?|大阪
📌|Thông báo công ty|金曜日に会議があります。|Thứ sáu có cuộc họp.|資料を持ってきてください。|Vui lòng mang theo tài liệu.|資料|Tài liệu|会議|Cuộc họp|Cần mang gì?|傘`.split('\n').map(x=>x.split('|'))
const sounds10=['おばさん|cô, dì|おばあさん|bà','きて|hãy đến|きって|tem thư','びょういん|bệnh viện|びよういん|tiệm làm tóc','ゆき|tuyết|ゆうき|dũng khí','まち|thị trấn|まっち|diêm','りょこう|du lịch|りょうこう|tốt, thuận lợi'].map(x=>x.split('|'))
const phrases10=`食べる|たべる|ăn|食べます|食べない|食べた|食べて|ご飯|cơm|朝ご飯を食べる|一緒に食べる
飲む|のむ|uống|飲みます|飲まない|飲んだ|飲んで|水|nước|お茶を飲む|薬を飲む
読む|よむ|đọc|読みます|読まない|読んだ|読んで|本|sách|新聞を読む|声に出して読む
書く|かく|viết|書きます|書かない|書いた|書いて|手紙|thư|名前を書く|日記を書く
見る|みる|xem|見ます|見ない|見た|見て|映画|phim|テレビを見る|写真を見る
買う|かう|mua|買います|買わない|買った|買って|パン|bánh mì|切符を買う|服を買う
聞く|きく|nghe|聞きます|聞かない|聞いた|聞いて|音楽|nhạc|話を聞く|ラジオを聞く
勉強する|べんきょうする|học|勉強します|勉強しない|勉強した|勉強して|日本語|tiếng Nhật|漢字を勉強する|一人で勉強する`.split('\n').map(x=>x.split('|'))

