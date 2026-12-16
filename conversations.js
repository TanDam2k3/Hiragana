// Text, natural reading for TTS, romaji, translation, grammar and vocabulary.
const conversations=[
 ['Chào hỏi',
 ['おはようございます','おはようございます','Ohayō gozaimasu.','Chào buổi sáng.','ございます làm lời chào lịch sự hơn. Với bạn thân, có thể nói おはよう.','おはよう|chào buổi sáng','ございます|phần thể hiện sự lịch sự'],
 ['こんにちは','こんにちわ','Konnichiwa.','Xin chào.','Dùng vào ban ngày. Chữ は ở cuối lời chào này đọc là wa.','こんにちは|xin chào'],
 ['こんばんは','こんばんわ','Konbanwa.','Chào buổi tối.','Dùng khi gặp nhau buổi tối. Chữ は cuối lời chào cũng đọc là wa.','こんばんは|chào buổi tối']],
 ['Giới thiệu bản thân',
 ['はじめまして','はじめまして','Hajimemashite.','Rất vui được gặp bạn.','Dùng khi gặp lần đầu, trước khi tự giới thiệu.','はじめまして|lời chào khi gặp lần đầu'],
 ['わたしはがくせいです','わたしわがくせいです','Watashi wa gakusei desu.','Tôi là học sinh hoặc sinh viên.','Mẫu A は B です giới thiệu A là B. Trợ từ は đọc là wa.','わたし|tôi','は|đánh dấu chủ đề','がくせい|học sinh, sinh viên','です|kết câu lịch sự'],
 ['よろしくおねがいします','よろしくおねがいします','Yoroshiku onegaishimasu.','Mong bạn giúp đỡ.','Câu thường dùng để kết thúc phần tự giới thiệu.','よろしく|mong được đối xử tốt','おねがいします|xin nhờ bạn']],
 ['Tên và tuổi',
 ['おなまえは','おなまえわ','Onamae wa?','Bạn tên gì?','Lược bỏ phần sau は khi ngữ cảnh đã rõ.','おなまえ|tên của bạn','は|nêu chủ đề'],
 ['ゆきです','ゆきです','Yuki desu.','Tôi là Yuki.','Khi người nghe biết bạn đang nói về mình, có thể bỏ わたしは.','ゆき|tên Yuki','です|kết câu lịch sự'],
 ['なんさいですか','なんさいですか','Nansai desu ka?','Bạn bao nhiêu tuổi?','か biến câu thành câu hỏi. Khi cần lịch sự hơn, dùng おいくつですか.','なんさい|bao nhiêu tuổi','です|lịch sự','か|hỏi'],
 ['はたちです','はたちです','Hatachi desu.','Tôi 20 tuổi.','20 tuổi có cách đọc riêng. Không thêm さい sau はたち.','はたち|20 tuổi','です|kết câu lịch sự']],
 ['Thời gian và ngày tháng',
 ['いまなんじですか','いまなんじですか','Ima nanji desu ka?','Bây giờ là mấy giờ?','Dùng なんじ để hỏi giờ.','いま|bây giờ','なんじ|mấy giờ','ですか|hỏi lịch sự'],
 ['しちじです','しちじです','Shichiji desu.','Bảy giờ.','Khi nói 7 giờ, dùng しちじ.','しち|bảy','じ|giờ','です|kết câu lịch sự'],
 ['きょうはなんにちですか','きょうわなんにちですか','Kyō wa nannichi desu ka?','Hôm nay là ngày mấy?','なんにち hỏi ngày trong tháng.','きょう|hôm nay','は|nêu chủ đề','なんにち|ngày mấy','ですか|hỏi lịch sự'],
 ['しがつついたちです','しがつついたちです','Shigatsu tsuitachi desu.','Ngày 1 tháng 4.','Nói tháng trước ngày. Mùng một đọc là ついたち.','しがつ|tháng tư','ついたち|ngày mùng một','です|kết câu lịch sự']],
 ['Gia đình',
 ['ごかぞくはなんにんですか','ごかぞくわなんにんですか','Gokazoku wa nannin desu ka?','Gia đình bạn có mấy người?','ご đi trước かぞく để nói lịch sự về gia đình người khác.','ごかぞく|gia đình bạn','は|nêu chủ đề','なんにん|mấy người','ですか|hỏi lịch sự'],
 ['よにんです','よにんです','Yonin desu.','Có bốn người.','Bốn người đọc là よにん. Một người và hai người là ひとり và ふたり.','よにん|bốn người','です|kết câu lịch sự'],
 ['あねがいます','あねがいます','Ane ga imasu.','Tôi có chị gái.','Dùng がいます để nói có người hoặc động vật.','あね|chị gái của mình','が|đánh dấu chủ ngữ','います|có, hiện diện']],
 ['Mua sắm và giá tiền',
 ['これはいくらですか','これわいくらですか','Kore wa ikura desu ka?','Cái này bao nhiêu tiền?','Thay これ bằng tên món đồ để hỏi giá.','これ|cái này','は|nêu chủ đề','いくら|bao nhiêu tiền','ですか|hỏi lịch sự'],
 ['さんびゃくえんです','さんびゃくえんです','Sanbyaku en desu.','Ba trăm yên.','300 đọc là さんびゃく. Thêm えん sau giá tiền.','さんびゃく|ba trăm','えん|yên','です|kết câu lịch sự'],
 ['これをください','これおください','Kore o kudasai.','Cho tôi cái này.','を đọc là o và đánh dấu món bạn muốn lấy.','これ|cái này','を|đánh dấu đối tượng','ください|xin cho tôi']],
 ['Ăn uống',
 ['なにをたべますか','なにおたべますか','Nani o tabemasu ka?','Bạn ăn gì?','なに thay cho tên món cần hỏi.','なに|gì','を|đánh dấu đối tượng','たべます|ăn','か|hỏi'],
 ['すしをたべます','すしおたべます','Sushi o tabemasu.','Tôi ăn sushi.','Trong câu này, món ăn đứng trước động từ.','すし|sushi','を|đánh dấu đối tượng','たべます|ăn'],
 ['みずをください','みずおください','Mizu o kudasai.','Cho tôi nước với.','Thay みず bằng tên đồ uống khác khi gọi món.','みず|nước','を|đánh dấu đối tượng','ください|xin cho tôi']],
 ['Hỏi đường',
 ['すみません','すみません','Sumimasen.','Xin phép làm phiền.','Dùng để thu hút sự chú ý trước khi hỏi đường.','すみません|xin lỗi, xin phép'],
 ['えきはどこですか','えきわどこですか','Eki wa doko desu ka?','Nhà ga ở đâu?','Thay えき bằng địa điểm cần tìm.','えき|nhà ga','は|nêu chủ đề','どこ|ở đâu','ですか|hỏi lịch sự'],
 ['みぎです','みぎです','Migi desu.','Ở bên phải.','Bên trái là ひだり, bên phải là みぎ.','みぎ|bên phải','です|kết câu lịch sự'],
 ['ありがとうございます','ありがとうございます','Arigatō gozaimasu.','Xin cảm ơn.','Dùng để cảm ơn lịch sự sau khi nhận được chỉ dẫn.','ありがとう|cảm ơn','ございます|phần thể hiện sự lịch sự']]
]

// Append only. Saved review cards refer to the original topic and line indices.
const speakingLessons=new Map()
function addSpeakingLesson(kind,title,tip,roles,rows){
 const index=conversations.length
 const lines=rows.map(([romaji,vi,note,...words])=>{
  const parts=words.map(word=>word.split('|')[0])
  const reading=parts.map(part=>({'は':'わ','を':'お','へ':'え'})[part]||part).join('')
  return [parts.join(''),reading,romaji,vi,note,...words]
 })
 speakingLessons.set(index,{kind,tip,roles})
 conversations.push([title,...lines])
}
addSpeakingLesson('phrases','Khi chưa nghe rõ','Thử nói câu đầu tiên khi người đối diện nói quá nhanh.',[],[
 ['Mō ichido onegaishimasu.','Làm ơn nói lại một lần nữa.','Bạn có thể thêm すみません ở đầu câu để xin phép.','もういちど|một lần nữa','おねがいします|làm ơn'],
 ['Yukkuri hanashite kudasai.','Xin hãy nói chậm lại.','Ngắt nhẹ ở chữ っ nhỏ trong ゆっくり.','ゆっくり|chậm rãi','はなして|nói','ください|xin hãy'],
 ['Yoku wakarimasen.','Tôi chưa hiểu rõ lắm.','Thêm よく để nói rằng bạn chưa hiểu rõ.','よく|rõ, kỹ','わかりません|không hiểu'],
 ['Kore wa dō iu imi desu ka?','Cái này nghĩa là gì?','Chỉ vào từ bạn đang thắc mắc và hỏi.','これ|cái này','は|nêu chủ đề','どういう|như thế nào','いみ|ý nghĩa','ですか|hỏi lịch sự']
])
addSpeakingLesson('phrases','Cảm ơn và xin lỗi','Thử ghép một lời cảm ơn hoặc xin lỗi với câu đáp phù hợp.',[],[
 ['Dōmo arigatō gozaimasu.','Cảm ơn bạn rất nhiều.','Thêm どうも để nhấn mạnh lòng biết ơn.','どうも|rất nhiều','ありがとうございます|cảm ơn'],
 ['Dō itashimashite.','Không có gì đâu.','Dùng để đáp lại lời cảm ơn.','どういたしまして|không có gì'],
 ['Gomen nasai.','Tôi xin lỗi.','Dùng khi bạn có lỗi. Với người lạ, bạn cũng có thể nói すみません.','ごめんなさい|xin lỗi'],
 ['Daijōbu desu.','Không sao đâu.','Đây là lời trấn an người vừa xin lỗi.','だいじょうぶ|ổn, không sao','です|lịch sự']
])
addSpeakingLesson('phrases','Ra khỏi nhà và trở về','Hai câu đầu dùng lúc đi, hai câu sau dùng lúc về.',[],[
 ['Ittekimasu.','Tôi đi đây.','Người chuẩn bị ra ngoài nói câu này với người ở nhà.','いってきます|tôi đi rồi sẽ về'],
 ['Itterasshai.','Đi nhé, về cẩn thận.','Người ở nhà đáp lại いってきます.','いってらっしゃい|đi nhé'],
 ['Tadaima.','Tôi về rồi.','Nói khi bạn vừa về nhà.','ただいま|tôi về rồi'],
 ['Okaerinasai.','Mừng bạn về nhà.','Đáp lại ただいま. Với người thân có thể nói ngắn là おかえり.','おかえりなさい|mừng bạn đã về']
])
const firstMeeting=['Hajimemashite.','Rất vui được gặp mọi người.','Chỉ dùng khi gặp lần đầu.','はじめまして|lời chào lần đầu']
const closing=['Yoroshiku onegaishimasu.','Rất mong được mọi người giúp đỡ.','Dùng để kết thúc lời giới thiệu.','よろしく|mong được giúp đỡ','おねがいします|xin nhờ']
addSpeakingLesson('intro','Ngày đầu ở lớp','Bạn là An, một sinh viên Việt Nam. Thay アン bằng tên bạn. Có thể bỏ tuổi nếu bạn muốn.',[],[
 firstMeeting,
 ['An desu.','Mình tên là An.','Thay アン bằng tên của bạn rồi giữ nguyên です.','アン|An','です|là'],
 ['Betonamu kara kimashita.','Mình đến từ Việt Nam.','Đổi ベトナム thành tên đất nước hoặc thành phố của bạn.','ベトナム|Việt Nam','から|từ','きました|đã đến'],
 ['Hatachi desu.','Mình 20 tuổi.','Riêng 20 tuổi đọc là はたち. Ví dụ 21 tuổi là にじゅういっさいです.','はたち|20 tuổi','です|lịch sự'],
 ['Daigakusei desu.','Mình là sinh viên đại học.','Nếu là học sinh cấp ba, thay だいがくせい bằng こうこうせい.','だいがくせい|sinh viên đại học','です|là'],
 closing
])
addSpeakingLesson('intro','Làm quen đồng nghiệp','Bạn là Mai. Thử giới thiệu tên, công việc và sở thích của chính mình theo thứ tự dưới đây.',[],[
 firstMeeting,
 ['Mai to mōshimasu.','Tôi tên là Mai.','Cách xưng tên trang trọng. Thay マイ bằng tên của bạn.','マイ|Mai','と|dẫn tên','もうします|tôi tên là, cách nói khiêm nhường'],
 ['Enjinia desu.','Tôi là kỹ sư.','Bạn có thể thay エンジニア bằng かいしゃいん nếu là nhân viên công ty.','エンジニア|kỹ sư','です|là'],
 ['Hanoi ni sunde imasu.','Tôi sống ở Hà Nội.','Thay ハノイ bằng thành phố bạn đang sống.','ハノイ|Hà Nội','に|ở','すんでいます|đang sống'],
 ['Shumi wa dokusho desu.','Sở thích của tôi là đọc sách.','Đổi どくしょ thành りょこう nếu bạn thích đi du lịch.','しゅみ|sở thích','は|nêu chủ đề','どくしょ|đọc sách','です|là'],
 closing
])
addSpeakingLesson('dialog','Gặp bạn mới','An và Yuki làm quen trước giờ học.',['An','Yuki'],[
 ['Hajimemashite. An desu.','Chào bạn, mình là An.','Ngừng một chút sau lời chào.','はじめまして|rất vui được gặp bạn','アン|An','です|là'],
 ['Yuki desu. Yoroshiku onegaishimasu.','Mình là Yuki. Rất vui được làm quen.','Nói tên mình trước lời chào kết.','ゆき|Yuki','です|là','よろしくおねがいします|rất vui được làm quen'],
 ['Yuki-san wa doko kara kimashita ka?','Yuki đến từ đâu vậy?','Gắn さん vào tên người đối diện.','ゆきさん|bạn Yuki','は|nêu chủ đề','どこ|đâu','から|từ','きましたか|đã đến à'],
 ['Ōsaka kara kimashita.','Mình đến từ Osaka.','Dùng tên nơi chốn trước から.','おおさか|Osaka','から|từ','きました|đã đến']
])
addSpeakingLesson('dialog','Gọi món ở quán','Bạn gọi một món và chọn đồ uống.',['Nhân viên','Khách'],[
 ['Gochūmon wa?','Quý khách gọi món gì ạ?','Câu hỏi ngắn thường nghe ở quán.','ごちゅうもん|món gọi','は|hỏi về'],
 ['Karē o hitotsu kudasai.','Cho tôi một phần cà ri.','ひとつ dùng để gọi một phần.','カレー|cà ri','を|đánh dấu món','ひとつ|một phần','ください|cho tôi'],
 ['Onomimono wa?','Quý khách uống gì ạ?','お ở đầu giúp câu nói lịch sự hơn.','おのみもの|đồ uống','は|hỏi về'],
 ['Ocha o onegaishimasu.','Cho tôi trà nhé.','Thay おちゃ bằng みず để gọi nước.','おちゃ|trà','を|đánh dấu đồ uống','おねがいします|xin cho tôi']
])
addSpeakingLesson('dialog','Tìm nhà ga','Bạn hỏi người đi đường và xác nhận hướng rẽ.',['Du khách','Người đi đường'],[
 ['Sumimasen. Eki wa doko desu ka?','Xin lỗi, nhà ga ở đâu ạ?','Mở đầu bằng すみません để xin phép hỏi.','すみません|xin lỗi','えき|nhà ga','は|nêu chủ đề','どこ|ở đâu','ですか|hỏi lịch sự'],
 ['Massugu itte kudasai.','Bạn cứ đi thẳng.','Chú ý hai chỗ ngắt ở っ.','まっすぐ|thẳng','いって|đi','ください|xin hãy'],
 ['Koko de migi ni magarimasu ka?','Tôi rẽ phải ở đây à?','に chỉ hướng rẽ.','ここ|đây','で|tại','みぎ|phải','に|về phía','まがりますか|có rẽ không'],
 ['Hai. Eki wa hidari ni arimasu.','Vâng. Nhà ga nằm bên trái.','あります diễn tả vị trí của vật hoặc địa điểm.','はい|vâng','えき|nhà ga','は|nêu chủ đề','ひだり|bên trái','に|ở','あります|có, nằm ở']
])
addSpeakingLesson('dialog','Hỏi giá và mua đồ','Bạn mua một chiếc ô ở cửa hàng.',['Khách','Người bán'],[
 ['Kono kasa wa ikura desu ka?','Chiếc ô này giá bao nhiêu?','この đứng trước tên đồ vật.','この|này','かさ|ô','は|nêu chủ đề','いくら|bao nhiêu tiền','ですか|hỏi lịch sự'],
 ['Happyaku en desu.','Tám trăm yên ạ.','800 đọc là はっぴゃく.','はっぴゃく|tám trăm','えん|yên','です|lịch sự'],
 ['Jā, kore o kudasai.','Vậy cho tôi cái này.','じゃあ báo hiệu bạn đã quyết định.','じゃあ|vậy thì','これ|cái này','を|đánh dấu vật','ください|cho tôi'],
 ['Arigatō gozaimasu.','Xin cảm ơn quý khách.','Lời cảm ơn sau khi khách quyết định mua.','ありがとうございます|xin cảm ơn']
])
addSpeakingLesson('dialog','Rủ bạn đi ăn','Hai bạn hẹn giờ ăn trưa.',['Mai','An'],[
 ['Issho ni ohiru o tabemasen ka?','Bạn đi ăn trưa cùng mình nhé?','Dùng ませんか để đưa ra lời mời.','いっしょに|cùng nhau','おひる|bữa trưa','を|đánh dấu đối tượng','たべませんか|cùng ăn nhé'],
 ['Ii desu ne. Nanji ni aimasu ka?','Hay đấy. Mấy giờ mình gặp nhau?','に đặt sau giờ hẹn.','いいですね|hay đấy','なんじ|mấy giờ','に|vào lúc','あいますか|gặp nhau à'],
 ['Jūniji wa dō desu ka?','Mười hai giờ được không?','Dùng どうですか để đề xuất.','じゅうにじ|12 giờ','は|nêu chủ đề','どうですか|thế nào'],
 ['Hai. Mata ato de.','Được. Lát gặp nhé.','Dùng khi sẽ gặp lại trong ngày.','はい|được','また|lại','あとで|lát nữa']
])
addSpeakingLesson('dialog','Nhờ giáo viên nói lại','Bạn chưa nghe rõ từ mới trong lớp.',['Học viên','Giáo viên'],[
 ['Sensei, mō ichido onegaishimasu.','Thầy cô ơi, xin nói lại lần nữa.','Gọi giáo viên bằng せんせい.','せんせい|thầy cô','もういちど|một lần nữa','おねがいします|làm ơn'],
 ['Hai. Ashita desu.','Được. Là từ ashita.','Chú ý âm し trong あした.','はい|được','あした|ngày mai','です|là'],
 ['Ashita wa dō iu imi desu ka?','Ashita nghĩa là gì ạ?','Thay あした bằng từ bạn muốn hỏi.','あした|ashita','は|nêu chủ đề','どういう|như thế nào','いみ|nghĩa','ですか|hỏi lịch sự'],
 ['Kyō no tsugi no hi desu.','Là ngày tiếp theo sau hôm nay.','あした có nghĩa là ngày mai.','きょう|hôm nay','の|của','つぎ|tiếp theo','の|nối hai danh từ','ひ|ngày','です|là']
])
