// Each model sentence is segmented into draggable units. Alternative word
// orders are indices into the same bank, with omitted subjects allowed.
const course5=(()=>{
 const grammar=`A は B です|わたし は がくせい です|Tôi là sinh viên.|は nêu chủ đề, đọc là wa. です kết thúc câu danh từ lịch sự.|Đừng đọc trợ từ は là ha. Khi đã rõ người nói, có thể bỏ わたしは.|23
Phủ định danh từ|わたし は せんせい ではありません|Tôi không phải giáo viên.|Đặt ではありません sau danh từ. Trong hội thoại cũng dùng じゃありません.|Không đặt thêm です sau ありません.|23
Câu hỏi với か|これ は なん です か|Đây là cái gì?|Thêm か sau です để hỏi. なん là gì.|Không cần đảo trật tự từ như trong tiếng Anh.
の chỉ sở hữu|これ は わたし の ほん です|Đây là sách của tôi.|Người sở hữu đứng trước の, đồ vật đứng sau.|わたしのほん và ほんのわたし không cùng nghĩa.
も nghĩa là cũng|わたし も がくせい です|Tôi cũng là sinh viên.|も thay は khi thông tin giống người vừa nhắc.|Không ghép はも ở mẫu này.
を và động từ|わたし は みず を のみます|Tôi uống nước.|を đọc là o, đứng sau vật chịu tác động. Động từ đặt ở cuối.|Không đặt を trước みず. Có thể lược chủ đề đã rõ.|234
が và sở thích|ねこ が すき です|Tôi thích mèo.|すき diễn đạt sự yêu thích. Đối tượng yêu thích đi với が.|Không dùng を như với động từ ăn uống.
に chỉ thời điểm|しちじ に おきます|Tôi thức dậy lúc bảy giờ.|Đặt に sau thời điểm cụ thể như giờ hẹn.|きょう và あした thường không cần に.
へ chỉ hướng|あした がっこう へ いきます|Ngày mai tôi đến trường.|Đọc へ là e khi chỉ hướng. に cũng có thể chỉ đích đến.|Không đọc trợ từ này là he.|1203
で chỉ địa điểm|としょかん で べんきょうします|Tôi học ở thư viện.|Nơi diễn ra hành động đứng trước で.|Phân biệt với に chỉ nơi tồn tại.
で chỉ phương tiện|バス で えき に いきます|Tôi đến ga bằng xe buýt.|Phương tiện đi trước で, đích đến đi trước に.|Đi bộ thường nói あるいて, không ghép で sau あるいて.|23014
と chỉ người cùng làm|ともだち と えいが を みます|Tôi xem phim cùng bạn.|Người cùng làm đi trước と.|Đừng nhầm と với を chỉ đối tượng.|23014
から và まで|くじ から ごじ まで はたらきます|Tôi làm việc từ chín giờ đến năm giờ.|から là mốc bắt đầu, まで là mốc kết thúc.|Đừng đổi chỗ hai mốc.
Đồ vật tồn tại|つくえ の うえ に ほん が あります|Có sách trên bàn.|Nơi chốn に, vật が, rồi あります.|Với người hoặc thú nuôi thường dùng います.|4501236
Người và vật sống|へや に ねこ が います|Có mèo trong phòng.|います dùng cho người và động vật đang ở một nơi.|Không dùng あります cho con mèo sống.|23014
Hiện tại phủ định|あさごはん を たべません|Tôi không ăn sáng.|Đổi đuôi lịch sự ます thành ません.|Không ghép ない ngay sau ます.
Quá khứ khẳng định|きのう パン を たべました|Hôm qua tôi đã ăn bánh mì.|Đổi ます thành ました để kể việc đã xảy ra.|きのう là hôm qua nên cần chú ý thì.|1203
Quá khứ phủ định|きのう は はたらきませんでした|Hôm qua tôi không làm việc.|ます chuyển thành ませんでした.|Không ghép ました sau ません.
Tính từ い|この りんご は あかい です|Quả táo này màu đỏ.|Giữ い trước danh từ hoặc trước です.|Không thêm な sau あかい.
Phủ định tính từ い|きょう は あつくない です|Hôm nay trời không nóng.|Bỏ い cuối của あつい, thêm くない.|Riêng いい đổi thành よくない.
Tính từ な|ここ は しずかな まち です|Đây là một thị trấn yên tĩnh.|Thêm な khi しずか bổ nghĩa trực tiếp cho danh từ.|Khi kết câu nói しずかです, bỏ な.
Quá khứ tính từ い|きのう は さむかった です|Hôm qua trời lạnh.|Bỏ い của さむい rồi thêm かった.|Không nói さむいでした.
Thể て và yêu cầu|ここ に なまえ を かいて ください|Xin viết tên vào đây.|かく đổi thành かいて, rồi thêm ください.|Không nối nguyên dạng từ điển với ください.|230145
Hành động đang diễn ra|いま ごはん を たべて います|Tôi đang ăn cơm.|Thể て nối với います diễn tả việc đang làm.|Đừng bỏ て giữa hai phần.|12034
Xin phép|ここ で しゃしん を とっても いいですか|Tôi chụp ảnh ở đây được không?|Dùng thể て cộng もいいですか để xin phép.|とる trở thành とって, có っ nhỏ.|230145
Điều bị cấm|ここ で たばこ を すっては いけません|Không được hút thuốc ở đây.|Dùng thể て cộng はいけません để nêu điều cấm.|すう chuyển thành すって.|230145
Muốn làm gì|にほん に いきたい です|Tôi muốn đi Nhật.|Thay ます bằng たい để nói điều mình muốn làm.|Không dùng いくたい.
Lời mời|いっしょに おちゃ を のみませんか|Bạn uống trà cùng tôi nhé?|Dùng ませんか để mời một cách nhẹ nhàng.|Tuy có dạng phủ định, đây có thể là lời mời.|1203
Cùng làm nhé|いっしょに かえりましょう|Chúng ta cùng về nhé.|Đổi ます thành ましょう để đề nghị cùng làm.|かえる là về, khác với いく là đi.
Nối hai hành động|あさごはん を たべて がっこう へ いきます|Tôi ăn sáng rồi đi học.|Động từ đầu ở thể て, động từ cuối thể hiện thì.|Đừng dùng ます ở giữa chuỗi này.
So sánh với より|でんしゃ は バス より はやい です|Tàu điện nhanh hơn xe buýt.|Mốc so sánh đứng trước より.|Đổi vị trí hai phương tiện sẽ đổi nghĩa.|230145
Vì và kết quả|あめ です から いきません|Vì trời mưa nên tôi không đi.|Đặt lý do trước から và kết quả sau đó.|Phân biệt với から chỉ thời điểm bắt đầu.
Thể từ điển và sở thích|ほん を よむ こと が すき です|Tôi thích đọc sách.|Động từ dạng từ điển cộng こと biến hành động thành một cụm danh từ.|Dùng よむ, không dùng よみます trước こと.
Trước khi làm|ねる まえに は を みがきます|Tôi đánh răng trước khi ngủ.|Dùng động từ dạng từ điển trước まえに.|は trong はをみがきます là răng, đọc ha.|23014
Đã từng hay chưa|にほん に いった こと が あります|Tôi đã từng đến Nhật.|Thể た cộng ことがあります nói về trải nghiệm.|いく đổi thành いった.
Chưa làm|まだ ひるごはん を たべていません|Tôi vẫn chưa ăn trưa.|まだ đi với ていません khi việc chưa xảy ra.|Phân biệt với もう là đã rồi.`.split('\n').map(line=>{
  const [title,sentence,vi,rule,tip,alt]=line.split('|')
  const parts=sentence.split(' ')
  return {title,parts,vi,rule,tip,alt,text:parts.join('')}
 })
 const topics=`Giờ và phút|Giờ dùng 時, phút dùng 分. Nói giờ trước phút, thêm 半 để chỉ rưỡi.|4 giờ đọc よじ. Đừng nhầm 7 giờ しちじ và 9 giờ くじ.|1 giờ:いちじ,4 giờ:よじ,7 giờ:しちじ,9 giờ:くじ,12 giờ:じゅうにじ,1 phút:いっぷん,2 phút:にふん,3 phút:さんぷん,4 phút:よんぷん,5 phút:ごふん,6 phút:ろっぷん,8 phút:はっぷん,10 phút:じゅっぷん,7 giờ rưỡi:しちじはん,2 tiếng:にじかん,30 phút:さんじゅっぷん
Thứ và ngày tháng|Đọc từ lớn đến nhỏ theo năm, tháng, ngày. Ngày sinh là たんじょうび.|Tháng 4, 7, 9 lần lượt là しがつ, しちがつ, くがつ. Nhớ riêng mùng một và ngày 20.|Thứ hai:げつようび,Thứ ba:かようび,Thứ tư:すいようび,Thứ năm:もくようび,Thứ sáu:きんようび,Thứ bảy:どようび,Chủ nhật:にちようび,Tháng tư:しがつ,Tháng bảy:しちがつ,Tháng chín:くがつ,Mùng một:ついたち,Mùng hai:ふつか,Mùng ba:みっか,Mùng bốn:よっか,Mùng năm:いつか,Mùng sáu:むいか,Mùng bảy:なのか,Mùng tám:ようか,Mùng chín:ここのか,Mùng mười:とおか,Ngày 14:じゅうよっか,Ngày 20:はつか,Ngày 24:にじゅうよっか,Năm 2026:にせんにじゅうろくねん,Ngày sinh:たんじょうび
Tiền và thanh toán|Đặt えん sau số tiền. Khi hỏi giá, dùng いくらですか.|10.000 yên là một vạn. Khi trả tiền, hãy nhắc lại số tiền và kiểm tra tiền thừa.|Giá bao nhiêu?:いくらですか,100 yên:ひゃくえん,300 yên:さんびゃくえん,600 yên:ろっぴゃくえん,800 yên:はっぴゃくえん,1000 yên:せんえん,10000 yên:いちまんえん,Tiền mặt:げんきん,Thẻ:カード,Tiền thừa:おつり,Tính tiền giúp tôi:おかいけいをおねがいします,Trả bằng thẻ được không?:カードでいいですか
Trợ số từ|Người dùng 人, con vật nhỏ dùng 匹, vật dài như chai dùng 本, vật mỏng dùng 枚.|Học theo nhóm âm biến đổi. Một và hai người có cách gọi riêng. Đồ vật thông thường có thể dùng つ đến chín.|1 người:ひとり,2 người:ふたり,3 người:さんにん,4 người:よにん,1 con:いっぴき,2 con:にひき,3 con:さんびき,6 con:ろっぴき,8 con:はっぴき,10 con:じゅっぴき,1 chai:いっぽん,2 chai:にほん,3 chai:さんぼん,6 chai:ろっぽん,8 chai:はっぽん,10 chai:じゅっぽん,1 tờ:いちまい,2 tờ:にまい,3 tờ:さんまい,1 cái:ひとつ,2 cái:ふたつ,3 cái:みっつ,4 cái:よっつ,5 cái:いつつ,6 cái:むっつ,7 cái:ななつ,8 cái:やっつ,9 cái:ここのつ,10 cái:とお
Gia đình và xưng hô|Khi kể về người nhà mình với người ngoài dùng ちち, はは. Khi hỏi về gia đình người khác dùng おとうさん, おかあさん.|Khi gọi trực tiếp bố mẹ mình cũng có thể dùng おとうさん, おかあさん.|Bố mình:ちち,Mẹ mình:はは,Bố bạn:おとうさん,Mẹ bạn:おかあさん,Anh trai mình:あに,Chị gái mình:あね,Anh trai bạn:おにいさん,Chị gái bạn:おねえさん,Em trai mình:おとうと,Em gái mình:いもうと
Vị trí và phương hướng|Dùng địa điểm の vị trí に để nói một vật nằm ở đâu.|Hình dung đang đứng trước nhà ga rồi đổi lần lượt trái và phải.|Trên:うえ,Dưới:した,Trước:まえ,Sau:うしろ,Trái:ひだり,Phải:みぎ,Bên cạnh:となり,Bên trong:なか,Bên ngoài:そと,Gần:ちかく,Trước ga:えきのまえ
Màu sắc|Một số màu có dạng tính từ い. Màu dạng danh từ dùng の trước vật được mô tả.|Nói あかいかばん nhưng みどりのかばん. Thử gọi màu của ba đồ vật quanh bạn.|Đỏ:あか,Trắng:しろ,Đen:くろ,Xanh lam:あお,Xanh lá:みどり,Vàng:きいろ,Túi đỏ:あかいかばん,Túi xanh lá:みどりのかばん
Thời tiết|Nói きょうは rồi thêm thời tiết và です. Với mưa đang rơi dùng ふっています.|Phân biệt trời nóng あつい và trời lạnh さむい qua cặp câu đối lập.|Nắng:はれ,Mưa:あめ,Tuyết:ゆき,Nhiều mây:くもり,Gió:かぜ,Nóng:あつい,Lạnh:さむい,Mát mẻ:すずしい,Ấm áp:あたたかい,Trời đang mưa:あめがふっています
Văn hóa giao tiếp|Gọi tên người khác kèm さん, tránh thêm さん vào tên mình. Khi tới nhà người khác nên hỏi trước khi bước vào.|Hãy luyện thành cặp theo tình huống thay vì dịch từng chữ.|Xin phép vào nhà:おじゃまします,Trước khi ăn:いただきます,Sau khi ăn:ごちそうさまでした,Xin phép về trước:おさきにしつれいします,Lời chào đồng nghiệp sau khi làm việc:おつかれさまです,Xin lỗi khi làm phiền:すみません,Hân hạnh làm quen:はじめまして
Chia động từ|Nhóm 1 thay âm cuối theo hàng. Với thể て, đuôi う・つ・る thành って, む・ぶ・ぬ thành んで, く thành いて, ぐ thành いで, す thành して. Nhóm 2 bỏ る thêm て.|Ngoại lệ いく thành いって. Nhóm 3 có する và くる. Thể quá khứ ngắn thay て bằng た và で bằng だ.|Ăn (từ điển):たべる,Ăn lịch sự:たべます,Không ăn:たべない,Đã ăn:たべた,Ăn thể て:たべて,Viết thể て:かいて,Uống thể て:のんで,Mua thể て:かって,Đi thể て:いって,Làm thể て:して,Đến thể て:きて,Không đi:いかない,Không đến:こない,Đã đọc:よんだ
Tính từ い và な|Tính từ い đổi đuôi để chia thì. Tính từ な dùng な trước danh từ và です ở cuối câu lịch sự.|きれい kết thúc bằng い nhưng thuộc nhóm な. Nhớ qua cụm きれいなはな.|Cao:たかい,Không cao:たかくない,Đã từng cao:たかかった,Đã không cao:たかくなかった,Hoa đẹp:きれいなはな,Yên tĩnh:しずかです,Không yên tĩnh:しずかじゃありません,Đã yên tĩnh:しずかでした
Trợ từ qua ví dụ|は nêu chủ đề, が nêu chủ ngữ, を chỉ đối tượng. に chỉ đích hoặc thời điểm, で chỉ nơi thực hiện hoặc phương tiện.|Đọc は là wa, へ là e và を là o khi làm trợ từ. Đọc cả cụm để nhớ vai trò của từng từ.|Tôi thì:わたしは,Có mèo:ねこがいます,Ăn cơm:ごはんをたべます,Đến ga:えきにいきます,Học ở nhà:いえでべんきょうします,Hướng đến Nhật:にほんへいきます,Cùng với bạn:ともだちと,Tôi cũng vậy:わたしも,Sách của tôi:わたしのほん`.split('\n').map(line=>{
  const [title,rule,tip,items]=line.split('|')
  return {title,rule,tip,items:items.split(',').map(x=>x.split(':'))}
 })
 const extra=`父 ちち bố
母 はは mẹ
兄 あに anh trai
姉 あね chị gái
弟 おとうと em trai
妹 いもうと em gái
友 とも bạn
男 おとこ nam giới
女 おんな nữ giới
子 こ đứa trẻ
先生 せんせい giáo viên
学生 がくせい học sinh
学校 がっこう trường học
大学 だいがく đại học
日本 にほん Nhật Bản
国 くに đất nước
外 そと bên ngoài
家 いえ ngôi nhà
店 みせ cửa hàng
道 みち con đường
電車 でんしゃ tàu điện
自転車 じてんしゃ xe đạp
前 まえ phía trước
後ろ うしろ phía sau
東 ひがし đông
西 にし tây
南 みなみ nam
北 きた bắc
空 そら bầu trời
天気 てんき thời tiết
今日 きょう hôm nay
明日 あした ngày mai
昨日 きのう hôm qua
今 いま bây giờ
朝 あさ buổi sáng
昼 ひる buổi trưa
夜 よる ban đêm
毎日 まいにち mỗi ngày
年 とし năm
時間 じかん thời gian
百 ひゃく một trăm
千 せん một nghìn
一万 いちまん mười nghìn
円 えん yên
名前 なまえ tên
白い しろい trắng
赤い あかい đỏ
青い あおい xanh lam
高い たかい cao
安い やすい rẻ
食べる たべる ăn
飲む のむ uống
見る みる xem
聞く きく nghe
書く かく viết
読む よむ đọc
話す はなす nói
行く いく đi
来る くる đến
帰る かえる trở về`.split('\n')
 const stories=[
 ['Ngày đầu ở lớp','わたし:tôi は:chủ_đề アン:An です:là 。 ベトナム:Việt_Nam から:từ きました:đã_đến 。 まいにち:mỗi_ngày にほんご:tiếng_Nhật を:đối_tượng べんきょうします:học 。','Tôi là An. Tôi đến từ Việt Nam. Ngày nào tôi cũng học tiếng Nhật.',['An đến từ đâu?','Việt Nam','Nhật Bản','Hàn Quốc'],['An học tiếng Nhật khi nào?','Mỗi ngày','Chỉ thứ bảy','Chỉ chủ nhật']],
 ['Buổi sáng','ろくじ:6_giờ に:lúc おきます:thức_dậy 。 パン:bánh_mì を:đối_tượng たべます:ăn 。 しちじ:7_giờ に:lúc バス:xe_buýt で:bằng がっこう:trường へ:đến いきます:đi 。','Tôi dậy lúc sáu giờ, ăn bánh mì và đi học bằng xe buýt lúc bảy giờ.',['Mấy giờ người kể thức dậy?','6 giờ','7 giờ','8 giờ'],['Người kể đi học bằng gì?','Xe buýt','Tàu điện','Xe đạp']],
 ['Ở cửa hàng','りんご:táo は:chủ_đề ひとつ:một_quả ひゃくえん:100_yên です:là 。 みっつ:ba_quả かいました:đã_mua 。 みず:nước も:cũng かいました:đã_mua 。','Táo giá 100 yên một quả. Tôi mua ba quả và mua cả nước.',['Riêng tiền táo là bao nhiêu?','300 yên','100 yên','200 yên'],['Người kể còn mua gì?','Nước','Trà','Sữa']],
 ['Hẹn gặp','あした:ngày_mai は:chủ_đề にちようび:chủ_nhật です:là 。 ともだち:bạn と:cùng じゅうじ:10_giờ に:lúc えき:ga の:của まえ:phía_trước で:tại あいます:gặp 。 それから:sau_đó えいが:phim を:đối_tượng みます:xem 。','Mai là chủ nhật. Tôi hẹn bạn lúc mười giờ trước nhà ga. Sau đó chúng tôi xem phim.',['Hai bạn gặp ở đâu?','Trước ga','Trong lớp','Sau ga'],['Họ làm gì sau khi gặp?','Xem phim','Đi học','Về nhà']],
 ['Ngày mưa','きのう:hôm_qua は:chủ_đề あめ:mưa でした:đã_là 。 だから:vì_vậy こうえん:công_viên に:đến いきませんでした:đã_không_đi 。 いえ:nhà で:tại あね:chị_gái と:cùng ほん:sách を:đối_tượng よみました:đã_đọc 。','Hôm qua trời mưa nên tôi không đi công viên. Tôi ở nhà đọc sách cùng chị gái.',['Vì sao không đi công viên?','Trời mưa','Trời nóng','Phải đi làm'],['Ai đọc sách cùng người kể?','Chị gái','Bố','Bạn học']],
 ['Giờ mở cửa','としょかん:thư_viện は:chủ_đề くじ:9_giờ から:từ ごじ:5_giờ まで:đến です:là 。 どようび:thứ_bảy は:chủ_đề じゅうにじ:12_giờ まで:đến です:là 。 にちようび:chủ_nhật は:chủ_đề やすみ:nghỉ です:là 。','Thư viện mở từ 9 giờ đến 5 giờ chiều. Thứ bảy chỉ mở đến trưa. Chủ nhật nghỉ.',['Thứ bảy đóng cửa lúc nào?','12 giờ','17 giờ','9 giờ'],['Ngày nào thư viện đóng cửa cả ngày?','Chủ nhật','Thứ bảy','Thứ hai']]
 ].map(([title,raw,vi,...questions])=>{
  const tokens=raw.split(' ').map(w=>w.replaceAll('_',' ').split(':'))
  return {title,tokens,vi,questions,text:tokens.map(t=>t[0]).join('')}
 })
 const scenarios=[
 ['Gọi món','ごちゅうもんは','Quý khách gọi món gì?','カレーをください','Cho tôi cà ri.','おのみものは','Quý khách uống gì?','おちゃをおねがいします','Cho tôi trà.','かしこまりました','Vâng, tôi xin nhận món.'],
 ['Gặp bạn mới','おなまえは','Bạn tên gì?','アンです','Tôi là An.','どこからきましたか','Bạn đến từ đâu?','ベトナムからきました','Tôi đến từ Việt Nam.','よろしくおねがいします','Rất vui được làm quen.'],
 ['Phỏng vấn','どんなしごとがしたいですか','Bạn muốn làm công việc gì?','プログラマーになりたいです','Tôi muốn làm lập trình viên.','いつからはたらけますか','Khi nào bạn có thể bắt đầu?','らいげつからはたらけます','Tôi có thể làm từ tháng sau.','わかりました','Tôi hiểu rồi.'],
 ['Đi siêu thị','ふくろはいりますか','Bạn cần túi không?','はい、ひとつください','Vâng, cho tôi một túi.','おしはらいは','Bạn thanh toán thế nào?','げんきんでおねがいします','Tôi trả tiền mặt.','ありがとうございます','Xin cảm ơn.'],
 ['Đi tàu điện','どこまでですか','Bạn đi đến đâu?','とうきょうまでです','Đến Tokyo.','なんまいですか','Bạn mua mấy vé?','にまいください','Cho tôi hai vé.','こちらがきっぷです','Đây là vé của bạn.'],
 ['Đặt phòng','なんめいさまですか','Quý khách có mấy người?','ふたりです','Hai người.','なんぱくですか','Quý khách ở mấy đêm?','いっぱくです','Một đêm.','ごよやくをうけたまわりました','Chúng tôi đã nhận đặt phòng.'],
 ['Tại phòng khám','どうしましたか','Bạn thấy sao?','あたまがいたいです','Tôi đau đầu.','いつからですか','Từ khi nào?','けさからです','Từ sáng nay.','こちらでおまちください','Xin đợi ở đây.'],
 ['Đi học','しゅくだいをしましたか','Em làm bài tập chưa?','はい、しました','Dạ em làm rồi.','どこがむずかしかったですか','Phần nào khó?','かんじがむずかしかったです','Phần chữ Hán khó.','いっしょにれんしゅうしましょう','Cùng luyện tập nhé.'],
 ['Hỏi đường','どこへいきたいですか','Bạn muốn đi đâu?','えきへいきたいです','Tôi muốn đến ga.','あのしんごうがみえますか','Bạn thấy đèn giao thông kia không?','はい、みえます','Vâng, tôi thấy.','そこでみぎにまがってください','Hãy rẽ phải ở đó.'],
 ['Tại công ty','かいぎはなんじですか','Cuộc họp lúc mấy giờ?','さんじです','Lúc ba giờ.','ばしょはどこですか','Địa điểm ở đâu?','にかいのかいぎしつです','Phòng họp tầng hai.','では、またあとで','Vậy lát gặp lại.'],
 ['Gọi điện','もしもし、たなかさんですか','A lô, có phải anh Tanaka không?','はい、たなかです','Vâng, tôi là Tanaka.','いま、おはなしできますか','Giờ anh nói chuyện được không?','はい、だいじょうぶです','Vâng, được.','ありがとうございます','Cảm ơn anh.']
 ]
 const profile=[
 ['Quốc tịch','ベトナムじん','にほんじん','かんこくじん','ちゅうごくじん','アメリカじん'],
 ['Nghề nghiệp','がくせい','プログラマー','かいしゃいん','せんせい','エンジニア','だいがくせい'],
 ['Nơi ở','ホーチミン','ハノイ','ダナン','とうきょう','おおさか'],
 ['Sở thích','ゲーム','どくしょ','りょこう','サッカー','おんがく','りょうり']
 ]
 const samples=['ナム','アン','マイ','リン','ミン','ハイ','ラン','ユキ','ホア','フン']
 const everyday=[
  ['Giờ','じ',12,{4:'よじ',7:'しちじ',9:'くじ'}],
  ['Phút','ふん',59,{1:'いっぷん',3:'さんぷん',4:'よんぷん',6:'ろっぷん',8:'はっぷん',10:'じゅっぷん'}],
  ['Tháng','がつ',12,{4:'しがつ',7:'しちがつ',9:'くがつ'}],
  ['Ngày','にち',31,{1:'ついたち',2:'ふつか',3:'みっか',4:'よっか',5:'いつか',6:'むいか',7:'なのか',8:'ようか',9:'ここのか',10:'とおか',14:'じゅうよっか',17:'じゅうしちにち',19:'じゅうくにち',20:'はつか',24:'にじゅうよっか',27:'にじゅうしちにち',29:'にじゅうくにち'}],
  ['Người','にん',10,{1:'ひとり',2:'ふたり',4:'よにん'}],
  ['Con vật','ひき',10,{1:'いっぴき',3:'さんびき',6:'ろっぴき',8:'はっぴき',10:'じゅっぴき'}],
  ['Chai','ほん',10,{1:'いっぽん',3:'さんぼん',6:'ろっぽん',8:'はっぽん',10:'じゅっぽん'}],
  ['Tờ','まい',10,{}]
 ].map(([label,unit,max,special])=>{
  const num=['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう','じゅう']
  const values=Array.from({length:max},(_,i)=>{
   const n=i+1,last=n%10,tens=Math.floor(n/10)
   if(special[n])return special[n]
   const head=tens?(tens>1?num[tens]:'')+'じゅう':''
   if(unit==='ふん'&&tens&&!last)return num[tens]+'じゅっぷん'
   return head+((unit==='ふん'&&special[last])||num[last]+unit)
  })
  return {label,values}
 })

 const clips=['えん',...everyday.flatMap(x=>x.values),...grammar.map(g=>g.text),...topics.flatMap(t=>t.items.map(x=>x[1])),...extra.map(x=>x.split(' ')[1]),...stories.map(x=>x.text),...scenarios.flatMap(x=>x.filter((_,i)=>i%2)),...samples.map(s=>s+'です'),'です','はじめまして','よろしくおねがいします',...profile.flatMap(([, ...opts],i)=>opts.map(x=>['','', '', 'しゅみは'][i]+x+(i===2?'にすんでいます':'です')))]
 return {everyday,grammar,topics,extra,stories,scenarios,profile,samples,clips}
})()
const courseGloss=Object.fromEntries(`わたし:tôi
がくせい:học sinh
せんせい:giáo viên
ではありません:không phải
これ:cái này
なん:gì
ほん:sách
みず:nước
のみます:uống
ねこ:mèo
すき:thích
しちじ:7 giờ
おきます:thức dậy
あした:ngày mai
がっこう:trường
いきます:đi
としょかん:thư viện
べんきょうします:học
バス:xe buýt
えき:ga
ともだち:bạn
えいが:phim
みます:xem
くじ:9 giờ
ごじ:5 giờ
はたらきます:làm việc
つくえ:bàn
うえ:trên
あります:có, cho vật
へや:phòng
います:có, cho người và thú hoặc đang
あさごはん:bữa sáng
たべません:không ăn
きのう:hôm qua
パン:bánh mì
たべました:đã ăn
はたらきませんでした:đã không làm việc
この:này
りんご:táo
あかい:đỏ
きょう:hôm nay
あつくない:không nóng
ここ:ở đây
しずかな:yên tĩnh
まち:thị trấn
さむかった:đã lạnh
なまえ:tên
かいて:viết (thể て)
ください:xin hãy
いま:bây giờ
ごはん:cơm
たべて:ăn (thể て)
しゃしん:ảnh
とっても:chụp + も
いいですか:được không
たばこ:thuốc lá
すっては:hút + は
いけません:không được
にほん:Nhật Bản
いきたい:muốn đi
いっしょに:cùng nhau
おちゃ:trà
のみませんか:cùng uống nhé
かえりましょう:cùng về nhé
でんしゃ:tàu điện
より:so với
はやい:nhanh
あめ:mưa
いきません:không đi
よむ:đọc
こと:việc
ねる:ngủ
まえに:trước khi
みがきます:đánh, chải
いった:đã đi
まだ:vẫn chưa
ひるごはん:bữa trưa
たべていません:chưa ăn`.split('\n').map(s=>s.split(':')))
