// Additional turns. The learner plays B. Columns: A, cue, B, closing.
const follow9=`何と呼べばいいですか|Cứ gọi mình là Đam|ダムと呼んでください|はい、ダムさん
どの町ですか|Hà Nội|ハノイです|いつか行きたいです
誕生日はいつですか|Tháng ba|三月です|もうすぐですね
どんな本が好きですか|Thích tiểu thuyết|小説が好きです|私もです
何時にしましょうか|Đề xuất 9 giờ|九時はどうですか|いいですね
氷を入れますか|Không cần đá|氷は要りません|かしこまりました
辛さはどうしますか|Bình thường|普通でお願いします|はい、普通ですね
何時からですか|Từ 7 giờ|七時からです|七時にお待ちしています
お箸は何膳ですか|Một đôi|一膳お願いします|どうぞ
お支払いはどうしますか|Tiền mặt|現金でお願いします|こちらでお願いします
レシートは要りますか|Cần hóa đơn|はい、お願いします|どうぞ
色はいかがですか|Muốn thử màu xanh|青も着てみたいです|お持ちします
こちらはどうですか|Vừa vặn|ちょうどいいです|よかったです
二千円です|Lấy cái này|これにします|ありがとうございます
一括ですか|Trả một lần|一括でお願いします|どうぞ
何枚ですか|Hai vé|二枚お願いします|二枚ですね
駅まで歩きますか|Đi bộ|はい、歩きます|十分くらいですよ
どのホテルですか|Khách sạn Sakura|さくらホテルです|分かりました
次は何線ですか|Tuyến Yamanote|山手線です|三番線ですよ
どこで降りますか|Cửa đông|東口で降ります|次ですよ
週に何日働けますか|5 ngày|五日です|分かりました
明日は来られますか|Sẽ liên lạc tối nay|今夜連絡します|お大事に
場所はどこですか|Phòng họp số 2|第二会議室です|ありがとう
今どこですか|Ở ga|駅にいます|気をつけてください
いつまでですか|Trong hôm nay|今日中にお願いします|分かりました
聞こえますか|Nghe được|はい、聞こえます|では、続けます
金曜日までです。できますか|Có thể|はい、できます|頑張ってください
いつ返しますか|Ngày mai|明日返します|お願いします
来週はどうですか|Thứ bảy thì được|土曜日なら大丈夫です|では、土曜日に
例文も必要ですか|Xin một câu|一つお願いします|黒板を見てください
何曜日がいいですか|Thứ hai|月曜日がいいです|十時にどうぞ
熱はありますか|Không sốt|熱はありません|分かりました
誰が使いますか|Tôi dùng|私が使います|少々お待ちください
お名前は何ですか|Tên là An|アンです|アンさんですね
食欲はありますか|Một chút|少しあります|そうですか
何人で住みますか|Một mình|一人です|こちらはいかがですか
時間指定はありますか|Buổi sáng|午前中でお願いします|かしこまりました
ここでいいですか|Đúng rồi|はい、そこです|では、失礼します
何ごみですか|Rác cháy được|燃えるごみです|火曜日です
何枚ですか|Ba chiếc|三枚ください|どうぞ
ご予約のお名前は|Tên An|アンです|鍵をどうぞ
お荷物を預けますか|Gửi đến trưa|昼までお願いします|はい、どうぞ
縦がいいですか|Xin chụp ngang|横でお願いします|はい、チーズ
何時に来ますか|Khoảng 10 giờ|十時ごろです|お待ちしています
便名は何ですか|Chuyến 101|百一便です|五番ゲートです
何色ですか|Màu đen|黒です|確認します
どこへ行きたいですか|Bưu điện|郵便局です|あの角を右です
どうしましたか|Không đọc được biển|看板が読めません|一緒に見ましょう
場所はどこですか|Trước ga|駅の前です|分かりました
何かありましたか|Rơi chìa khóa|鍵を落としました|交番はあちらです`.split('\n').map(s=>s.split('|'))
const compare9=`は／が|私はアンです。／私がアンです。|は giới thiệu chủ đề. が xác định ai trong số những người ở đây là An.
に／で|公園にいます。／公園で遊びます。|に chỉ nơi tồn tại. で chỉ nơi diễn ra hoạt động.
へ／まで|駅へ行きます。／駅まで歩きます。|へ nói hướng đi. まで nhấn mạnh điểm cuối.
を／が|水を飲みます。／水が好きです。|を đi với hành động tác động lên vật. Với 好き, thứ mình thích thường đi với が.
と／や|本とペン／本やペン|と liệt kê đủ các món đang nói. や chỉ nêu ví dụ.
から／ので|暑いから休む。／暑いので休みます。|Cùng chỉ lý do. ので thường làm lời giải thích nhẹ hơn.
たい／ほしい|水を飲みたい。／水がほしい。|Bỏ ます rồi thêm たい để nói muốn làm. Dùng danh từ + がほしい khi muốn có vật.
ある／いる|机があります。／猫がいます。|ある cho đồ vật, いる cho người và động vật.
ている／た|今食べています。／もう食べました。|Trong ví dụ này, một hành động đang diễn ra và một hành động đã xong.
てもいい／てはいけない|入ってもいいです。／入ってはいけません。|Một bên cho phép vào, bên kia cấm vào.`.split('\n').map(x=>x.split('|'))
compare9.push(['もう／まだ','もう食べました。／まだ食べていません。','もう nói đã xong. まだ đi cùng phủ định để nói chưa làm.'],['あげる／もらう','友達に本をあげます。／友達に本をもらいます。','あげる nhìn từ người cho. もらう nhìn từ người nhận.'])
const intro9=[
 ['Lần đầu gặp','はじめまして。アンです。ベトナムから来ました。よろしくお願いします。','Xin chào, mình là An, đến từ Việt Nam. Mong được giúp đỡ.'],
 ['Trong lớp','リンです。学生です。日本語を勉強しています。一緒に練習しましょう。','Mình là Linh, là sinh viên đang học tiếng Nhật. Cùng luyện nhé.'],
 ['Công sở','ナムと申します。今日からこちらで働きます。どうぞよろしくお願いいたします。','Tôi tên Nam, hôm nay bắt đầu làm ở đây. Mong mọi người giúp đỡ.'],
 ['Sở thích','マイです。趣味は旅行です。京都に行きたいです。','Mình là Mai. Mình thích du lịch và muốn đến Kyoto.'],
 ['Hàng xóm','隣に引っ越してきたハンです。家族は三人です。よろしくお願いします。','Tôi là Hạnh mới chuyển đến cạnh nhà. Gia đình có ba người. Mong được làm quen.']]
const signs9=[
 ['入口','いりぐち','Lối vào','Cửa để đi ra','出口'],['出口','でぐち','Lối ra','Lối vào','入口'],['準備中','じゅんびちゅう','Chưa phục vụ','Đang mở cửa','営業中'],['売り切れ','うりきれ','Hết hàng','Đang bán','販売中'],['現金のみ','げんきんのみ','Chỉ tiền mặt','Có thể dùng thẻ','カード可'],['禁煙','きんえん','Cấm hút thuốc','Khu hút thuốc','喫煙所'],['各駅停車','かくえきていしゃ','Dừng mọi ga','Tàu nhanh','快速'],['立入禁止','たちいりきんし','Cấm vào','Mời vào','どうぞ'],['本日休業','ほんじつきゅうぎょう','Hôm nay nghỉ','Hoạt động cả năm','年中無休'],['税込','ぜいこみ','Đã gồm thuế','Chưa gồm thuế','税別'],['大盛り無料','おおもりむりょう','Tăng khẩu phần miễn phí','Thêm tiền','追加料金'],['非常口','ひじょうぐち','Lối thoát hiểm','Cửa chính','正面玄関']]
const chapters9=['Chào hỏi','Con người','Đồ vật','Nơi chốn','Thời gian','Đếm và tuổi','Ăn uống','Mua sắm','Đi lại','Sinh hoạt','Trường học','Công việc','Hẹn gặp','Sức khỏe','Du lịch','Sự cố']
const topics9=[[0,1],[2,3],[10,11,12],[16,35],[4,22],[7,15],[5,6,8,9],[13,14,39],[17,18,19],[36,37,38],[25,26,27,28,29],[20,21,23,24],[42],[30,31,32,33,34],[40,41,43,44],[45,46,47,48,49]]

// Place, past action, intention and Vietnamese glosses for paired reading exercises.
const diary9=`公園|公園で犬と遊びました|花の写真を撮ります|Công viên|chơi với chó|chụp ảnh hoa
図書館|本を二冊借りました|新聞を読みます|Thư viện|mượn hai cuốn sách|đọc báo
駅|切符を買いました|友達を迎えます|Nhà ga|mua vé|đón bạn
学校|漢字を習いました|先生に質問します|Trường học|học Kanji|hỏi thầy cô
海|貝を拾いました|泳ぎます|Biển|nhặt vỏ sò|bơi
喫茶店|紅茶を飲みました|ケーキを食べます|Quán cà phê|uống trà đen|ăn bánh
本屋|漫画を買いました|辞書を探します|Hiệu sách|mua truyện tranh|tìm từ điển
花屋|母にバラを買いました|花の名前を聞きます|Tiệm hoa|mua hoa hồng cho mẹ|hỏi tên hoa
スーパー|野菜を買いました|牛乳を買います|Siêu thị|mua rau|mua sữa
郵便局|手紙を出しました|荷物を送ります|Bưu điện|gửi thư|gửi bưu kiện
銀行|お金を下ろしました|口座を作ります|Ngân hàng|rút tiền|mở tài khoản
美術館|絵を見ました|はがきを買います|Bảo tàng mỹ thuật|xem tranh|mua bưu thiếp
動物園|キリンを見ました|パンダを見ます|Sở thú|xem hươu cao cổ|xem gấu trúc
水族館|魚を見ました|イルカのショーを見ます|Thủy cung|xem cá|xem cá heo biểu diễn
映画館|映画を見ました|ポップコーンを買います|Rạp phim|xem phim|mua bỏng ngô
空港|父を見送りました|妹を迎えます|Sân bay|tiễn bố|đón em gái
会社|資料を作りました|会議に出ます|Công ty|chuẩn bị tài liệu|dự họp
大学|友達と話しました|研究室に行きます|Đại học|trò chuyện với bạn|đến phòng nghiên cứu
体育館|バスケットボールをしました|バレーをします|Nhà thể chất|chơi bóng rổ|chơi bóng chuyền
プール|少し泳ぎました|泳ぎ方を習います|Bể bơi|bơi một chút|học cách bơi
レストラン|カレーを食べました|魚を注文します|Nhà hàng|ăn cà ri|gọi món cá
パン屋|食パンを買いました|クロワッサンを買います|Tiệm bánh mì|mua bánh mì gối|mua bánh sừng bò
市場|果物を買いました|値段を聞きます|Chợ|mua trái cây|hỏi giá
山|日の出を見ました|鳥を探します|Núi|ngắm bình minh|tìm chim
川|釣りをしました|石を集めます|Sông|câu cá|nhặt đá
湖|ボートに乗りました|夕日を見ます|Hồ|đi thuyền|ngắm hoàng hôn
森|散歩しました|木の名前を調べます|Rừng|đi dạo|tra tên cây
庭|木を植えました|花に水をやります|Vườn|trồng cây|tưới hoa
港|船を見ました|写真を撮ります|Cảng|xem tàu|chụp ảnh
神社|お守りを買いました|おみくじを引きます|Đền Thần đạo|mua bùa hộ mệnh|rút quẻ
お寺|古い建物を見ました|庭を見ます|Chùa|xem tòa nhà cổ|xem vườn
コンビニ|おにぎりを買いました|コピーを取ります|Cửa hàng tiện lợi|mua cơm nắm|photocopy
デパート|服を買いました|靴を試着します|Trung tâm bách hóa|mua quần áo|thử giày
ホテル|朝ご飯を食べました|部屋を予約します|Khách sạn|ăn sáng|đặt phòng
温泉|ゆっくり休みました|お風呂に入ります|Suối nước nóng|nghỉ ngơi thư thả|tắm
工場|機械を見ました|作り方を習います|Nhà máy|xem máy móc|học cách làm
交番|道を聞きました|落とし物を届けます|Đồn cảnh sát|hỏi đường|giao đồ nhặt được
美容院|髪を切りました|髪を染めます|Tiệm làm tóc|cắt tóc|nhuộm tóc
屋上|星を見ました|月を見ます|Sân thượng|ngắm sao|ngắm trăng
食堂|うどんを食べました|友達と昼ご飯を食べます|Nhà ăn|ăn mì udon|ăn trưa cùng bạn
大阪|たこ焼きを食べました|大阪城を見ます|Osaka|ăn takoyaki|tham quan thành Osaka
京都|お茶を飲みました|着物を着ます|Kyoto|uống trà|mặc kimono
奈良|鹿を見ました|お寺に行きます|Nara|xem hươu|đi chùa
東京|電車に乗りました|買い物をします|Tokyo|đi tàu điện|đi mua sắm
北海道|雪で遊びました|スキーをします|Hokkaido|chơi với tuyết|trượt tuyết
沖縄|海を見ました|船に乗ります|Okinawa|ngắm biển|đi tàu thủy
横浜|夜景を見ました|中華料理を食べます|Yokohama|ngắm cảnh đêm|ăn món Hoa
札幌|ラーメンを食べました|時計台を見ます|Sapporo|ăn mì ramen|xem tháp đồng hồ
名古屋|友達に会いました|科学館に行きます|Nagoya|gặp bạn|đến bảo tàng khoa học
福岡|屋台で食べました|海辺を歩きます|Fukuoka|ăn ở quầy ven đường|đi bộ bên biển`.split('\n').map(s=>s.split('|'))
const story9=diary9.flatMap(([place,past,next,title,did,will],i)=>{
 const who=['妹','兄','姉','友達','父'][i%5],vi=['em gái','anh trai','chị gái','bạn','bố'][i%5]
 const ride=['電車','バス','自転車','車'][i%4],how=['tàu điện','xe buýt','xe đạp','ô tô'][i%4]
 const when=['昨日','先週','日曜日','先月'][i%4],date=['Hôm qua','Tuần trước','Chủ nhật','Tháng trước'][i%4]
 return [
  [title+' · Nhật ký',when+'、'+who+'と'+place+'に行きました。'+past+'。',date+', tôi cùng '+vi+' đến '+title+'. Tôi đã '+did+'.','Tôi đã làm gì?',did,will],
  [title+' · Kế hoạch','明日は'+ride+'で'+place+'に行きます。そこで'+next+'。'+(i%2?'夕方、家に帰ります。':'帰りはバスに乗りません。'),'Ngày mai tôi sẽ đến '+title+' bằng '+how+'. Tôi sẽ '+will+' ở đó. '+(i%2?'Chiều tối tôi về nhà.':'Lúc về tôi sẽ không đi xe buýt.'),'Lúc đi dùng phương tiện gì?',how,['xe máy','tàu điện','ô tô','xe đạp'][i%4]]
 ]
})
const followKana9='だむとよんでください はのいです さんがつです しょうせつがすきです くじはどうですか こおりはいりません ふつうでおねがいします しちじからです いちぜんおねがいします げんきんでおねがいします はいおねがいします あおもきてみたいです ちょうどいいです これにします いっかつでおねがいします にまいおねがいします はいあるきます さくらほてるです やまのてせんです ひがしぐちでおります いつかです こんやれんらくします だいにかいぎしつです えきにいます きょうじゅうにおねがいします はいきこえます はいできます あしたかえします どようびならだいじょうぶです ひとつおねがいします げつようびがいいです ねつはありません わたしがつかいます あんです すこしあります ひとりです ごぜんちゅうでおねがいします はいそこです もえるごみです さんまいください あんです ひるまでおねがいします よこでおねがいします じゅうじごろです ひゃくいちびんです くろです ゆうびんきょくです かんばんがよめません えきのまえです かぎをおとしました'.split(' ')
