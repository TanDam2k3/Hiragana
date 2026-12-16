const [glides,longVowels,stops]=[
 [
  [
   "きゃ",
   "kya",
   "きゃく",
   "kyaku",
   "khách"
  ],
  [
   "きゅ",
   "kyu",
   "きゅうり",
   "kyūri",
   "dưa chuột"
  ],
  [
   "きょ",
   "kyo",
   "きょう",
   "kyō",
   "hôm nay"
  ],
  [
   "しゃ",
   "sha",
   "しゃしん",
   "shashin",
   "ảnh chụp"
  ],
  [
   "しゅ",
   "shu",
   "しゅみ",
   "shumi",
   "sở thích"
  ],
  [
   "しょ",
   "sho",
   "しょくじ",
   "shokuji",
   "bữa ăn"
  ],
  [
   "ちゃ",
   "cha",
   "ちゃ",
   "cha",
   "trà"
  ],
  [
   "ちゅ",
   "chu",
   "ちゅうしゃ",
   "chūsha",
   "tiêm"
  ],
  [
   "ちょ",
   "cho",
   "ちょう",
   "chō",
   "bướm"
  ],
  [
   "にゃ",
   "nya",
   "にゃん",
   "nyan",
   "tiếng mèo kêu"
  ],
  [
   "にゅ",
   "nyu",
   "ぎゅうにゅう",
   "gyūnyū",
   "sữa bò"
  ],
  [
   "にょ",
   "nyo",
   "にょきにょき",
   "nyokinyoki",
   "mọc vươn lên"
  ],
  [
   "ひゃ",
   "hya",
   "ひゃく",
   "hyaku",
   "một trăm"
  ],
  [
   "ひゅ",
   "hyu",
   "ひゅうひゅう",
   "hyūhyū",
   "tiếng gió rít"
  ],
  [
   "ひょ",
   "hyo",
   "ひょう",
   "hyō",
   "báo hoa mai"
  ],
  [
   "みゃ",
   "mya",
   "みゃく",
   "myaku",
   "mạch đập"
  ],
  [
   "みゅ",
   "myu",
   "みゅうみゅう",
   "myūmyū",
   "tiếng mèo con kêu"
  ],
  [
   "みょ",
   "myo",
   "みょうにち",
   "myōnichi",
   "ngày mai (trang trọng)"
  ],
  [
   "りゃ",
   "rya",
   "りゃく",
   "ryaku",
   "viết tắt"
  ],
  [
   "りゅ",
   "ryu",
   "りゅう",
   "ryū",
   "rồng"
  ],
  [
   "りょ",
   "ryo",
   "りょこう",
   "ryokō",
   "du lịch"
  ],
  [
   "ぎゃ",
   "gya",
   "ぎゃく",
   "gyaku",
   "ngược lại"
  ],
  [
   "ぎゅ",
   "gyu",
   "ぎゅうにく",
   "gyūniku",
   "thịt bò"
  ],
  [
   "ぎょ",
   "gyo",
   "きんぎょ",
   "kingyo",
   "cá vàng"
  ],
  [
   "じゃ",
   "ja",
   "じゃま",
   "jama",
   "cản trở"
  ],
  [
   "じゅ",
   "ju",
   "じゅう",
   "jū",
   "mười"
  ],
  [
   "じょ",
   "jo",
   "じょせい",
   "josei",
   "phụ nữ"
  ],
  [
   "びゃ",
   "bya",
   "びゃくや",
   "byakuya",
   "đêm trắng"
  ],
  [
   "びゅ",
   "byu",
   "びゅうびゅう",
   "byūbyū",
   "tiếng gió thổi mạnh"
  ],
  [
   "びょ",
   "byo",
   "びょういん",
   "byōin",
   "bệnh viện"
  ],
  [
   "ぴゃ",
   "pya",
   "ろっぴゃく",
   "roppyaku",
   "sáu trăm"
  ],
  [
   "ぴゅ",
   "pyu",
   "ぴゅう",
   "pyū",
   "tiếng vút qua"
  ],
  [
   "ぴょ",
   "pyo",
   "ぴょんぴょん",
   "pyonpyon",
   "nhảy tưng tưng"
  ]
 ],
 [
  [
   "おばあさん",
   "obāsan",
   "お・ば・あ・さ・ん",
   "ばあ · Giữ âm a trong hai nhịp",
   "bà"
  ],
  [
   "おじいさん",
   "ojīsan",
   "お・じ・い・さ・ん",
   "じい · Giữ âm i trong hai nhịp",
   "ông"
  ],
  [
   "くうき",
   "kūki",
   "く・う・き",
   "くう · Giữ âm u trong hai nhịp",
   "không khí"
  ],
  [
   "おねえさん",
   "onēsan",
   "お・ね・え・さ・ん",
   "ねえ · Giữ âm e trong hai nhịp",
   "chị gái"
  ],
  [
   "せんせい",
   "sensei",
   "せ・ん・せ・い",
   "せい · Giữ âm e trong hai nhịp",
   "giáo viên"
  ],
  [
   "こおり",
   "kōri",
   "こ・お・り",
   "こお · Giữ âm o trong hai nhịp",
   "nước đá"
  ],
  [
   "おとうさん",
   "otōsan",
   "お・と・う・さ・ん",
   "とう · Giữ âm o trong hai nhịp",
   "bố"
  ],
  [
   "おかあさん",
   "okāsan",
   "お・か・あ・さ・ん",
   "かあ · Giữ âm a trong hai nhịp",
   "mẹ"
  ],
  [
   "すうじ",
   "sūji",
   "す・う・じ",
   "すう · Giữ âm u trong hai nhịp",
   "chữ số"
  ],
  [
   "こうこう",
   "kōkō",
   "こ・う・こ・う",
   "Cả hai âm kō đều dài hai nhịp",
   "trường cấp ba"
  ]
 ],
 [
  [
   "きって",
   "kitte",
   "き・っ・て",
   "っ giữ một nhịp, không đọc “tsu”",
   "tem thư"
  ],
  [
   "きっぷ",
   "kippu",
   "き・っ・ぷ",
   "っ giữ một nhịp, không đọc “tsu”",
   "vé"
  ],
  [
   "がっこう",
   "gakkō",
   "が・っ・こ・う",
   "っ giữ một nhịp, không đọc “tsu”",
   "trường học"
  ],
  [
   "ざっし",
   "zasshi",
   "ざ・っ・し",
   "っ giữ một nhịp, không đọc “tsu”",
   "tạp chí"
  ],
  [
   "かっぱ",
   "kappa",
   "か・っ・ぱ",
   "っ giữ một nhịp, không đọc “tsu”",
   "áo mưa"
  ],
  [
   "せっけん",
   "sekken",
   "せ・っ・け・ん",
   "っ giữ một nhịp, không đọc “tsu”",
   "xà phòng"
  ],
  [
   "らっぱ",
   "rappa",
   "ら・っ・ぱ",
   "っ giữ một nhịp, không đọc “tsu”",
   "kèn"
  ],
  [
   "なっとう",
   "nattō",
   "な・っ・と・う",
   "っ giữ một nhịp, không đọc “tsu”",
   "đậu nành lên men"
  ],
  [
   "いっこ",
   "ikko",
   "い・っ・こ",
   "っ giữ một nhịp, không đọc “tsu”",
   "một cái"
  ],
  [
   "まっちゃ",
   "matcha",
   "ま・っ・ちゃ",
   "っ giữ một nhịp, không đọc “tsu”",
   "trà xanh dạng bột"
  ]
 ]
]

// Zero-based mora positions of the long vowels.
const longBeats={
 おばあさん:[1,2],おじいさん:[1,2],くうき:[0,1],おねえさん:[1,2],せんせい:[2,3],
 こおり:[0,1],おとうさん:[1,2],おかあさん:[1,2],すうじ:[0,1],こうこう:[0,1,2,3]
}
