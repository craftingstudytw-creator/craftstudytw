/* ==========================================================================
   免費練習區的題目資料（單字卡、聽音辨字、克漏字挑戰、文法快測、升級句型）
   ▸ 程度代號：el = 國小、jh = 國中、sh = 高中
   ▸ 單字卡：每個字的格式是
     [單字, 音節（[ ] 內畫底線）, 詞性, 中文, 常用短語, 短語中文, 用法重點]
     國小單元的底線是「發音重點」；標了 mark: 'stress' 的單元，底線是「重音」。
   ▸ src 寫書號的，代表題目取自那本講義；沒有 src 的是「免費加練」。
   ▸ 想換題目，照同樣格式改這個檔案就好，網站會自動更新。
   ========================================================================== */
const PLAY_DATA = {
  levels: { el: '國小', jh: '國中', sh: '高中' },

  // ── 單字卡 ──────────────────────────────────────────────────────────────
  units: [
    // 國小：取自《國小必背單字總整理》其中 3 個單元（全書 10 單元 120 字）
    { id: 'u01', level: 'el', src: 'CS-EL-EN-V01', unit: 'UNIT 01', title: '校園與教室', words: [
      ["school", "[sch][oo]l", "(名)", "學校", "go to school", "去上學", "sch 唸 /sk/；在校用 at school"],
      ["teacher", "t[ea][ch]·[er]", "(名)", "老師", "English teacher", "英文老師", "teach（教）＋ -er（人）"],
      ["student", "st[u]·dent", "(名)", "學生", "a good student", "好學生", "複數 students"],
      ["classmate", "[cl]ass·m[a]t[e]", "(名)", "同班同學", "my classmate", "我的同學", "class（班級）＋ mate（夥伴）"],
      ["book", "b[oo]k", "(名)", "書本", "read a book", "看書", "oo 唸短音 /ʊ/；搭配動詞 read"],
      ["pencil", "pen·[c]il", "(名)", "鉛筆", "a yellow pencil", "黃色鉛筆", "c 遇 i 唸 /s/；鉛筆盒 pencil case"],
      ["eraser", "e·r[a]·s[er]", "(名)", "橡皮擦", "use an eraser", "用橡皮擦", "母音開頭，冠詞用 an eraser"],
      ["ruler", "r[u]·l[er]", "(名)", "尺", "a long ruler", "一把長尺", "複數 rulers"],
      ["desk", "de[sk]", "(名)", "書桌", "on the desk", "在書桌上", "課桌、書桌（餐桌用 table）"],
      ["chair", "[chair]", "(名)", "椅子", "sit on the chair", "坐在椅子上", "air 唸 /ɛr/；搭配介系詞 on"],
      ["homework", "h[o]m[e]·w[or]k", "(名)", "作業", "do homework", "寫作業", "home ＋ work；不可數，不加 s"],
      ["question", "[qu]es·[tion]", "(名)", "問題", "ask a question", "問問題", "qu 唸 /kw/；「回答」是 answer"]
    ] },
    { id: 'u03', level: 'el', src: 'CS-EL-EN-V01', unit: 'UNIT 03', title: '食物與飲料', words: [
      ["breakfast", "[brea]k·fast", "(名)", "早餐", "eat breakfast", "吃早餐", "三餐前通常不加冠詞 a / the"],
      ["lunch", "lun[ch]", "(名)", "午餐", "have lunch", "吃午餐", "動詞可用 eat 或 have"],
      ["dinner", "din·n[er]", "(名)", "晚餐", "cook dinner", "煮晚餐", "拼字注意：中間雙 n"],
      ["bread", "[brea]d", "(名)", "麵包", "some bread", "一些麵包", "ea 唸短音 /ɛ/；不可數，不加 s"],
      ["rice", "r[i]c[e]", "(名)", "米飯", "a bowl of rice", "一碗飯", "不可數；一碗用 a bowl of rice"],
      ["noodle", "n[oo]·dle", "(名)", "麵條", "beef noodles", "牛肉麵", "通常用複數 noodles"],
      ["chicken", "[ch]i[ck]·en", "(名)", "雞肉；雞", "fried chicken", "炸雞", "指「雞肉」時不可數；指「雞」可數"],
      ["apple", "ap·ple", "(名)", "蘋果", "an apple", "一顆蘋果", "母音開頭，冠詞用 an"],
      ["banana", "ba·na·na", "(名)", "香蕉", "a sweet banana", "甜香蕉", "複數 bananas"],
      ["water", "wa·t[er]", "(名)", "水", "drink water", "喝水", "不可數；一杯 a glass of water"],
      ["milk", "milk", "(名)", "牛奶", "a glass of milk", "一杯牛奶", "不可數，不加 s"],
      ["juice", "j[ui]c[e]", "(名)", "果汁", "orange juice", "柳橙汁", "ui 唸 /u/；不可數，不加 s"]
    ] },
    { id: 'u04', level: 'el', src: 'CS-EL-EN-V01', unit: 'UNIT 04', title: '動物', words: [
      ["animal", "an·i·mal", "(名)", "動物", "cute animals", "可愛的動物", "母音開頭，單數用 an animal"],
      ["puppy", "pup·p[y]", "(名)", "小狗", "a cute puppy", "可愛的小狗", "複數去 y 加 ies → puppies"],
      ["kitten", "kit·ten", "(名)", "小貓", "a small kitten", "小貓咪", "拼字注意：中間雙 t"],
      ["rabbit", "rab·bit", "(名)", "兔子", "a white rabbit", "白兔", "拼字注意：中間雙 b"],
      ["monkey", "mon·k[ey]", "(名)", "猴子", "a funny monkey", "有趣的猴子", "ey 結尾，複數直接加 s → monkeys"],
      ["elephant", "el·e·[ph]ant", "(名)", "大象", "a big elephant", "大象", "ph 唸 /f/；單數用 an elephant"],
      ["tiger", "t[i]·g[er]", "(名)", "老虎", "a strong tiger", "強壯的老虎", "i 唸長音 /aɪ/，g 唸 /g/"],
      ["lion", "l[i]·on", "(名)", "獅子", "a brave lion", "勇敢的獅子", "拼字注意：i 後方有 o"],
      ["panda", "pan·da", "(名)", "熊貓", "a fat panda", "胖熊貓", "複數 pandas"],
      ["turtle", "t[ur]·tle", "(名)", "烏龜", "a slow turtle", "慢烏龜", "ur 唸 /ɝ/；字尾 -tle 唸 /təl/"],
      ["bird", "b[ir]d", "(名)", "小鳥", "a singing bird", "唱歌的小鳥", "ir 唸 /ɝ/（同 girl）"],
      ["fish", "fi[sh]", "(名)", "魚", "three fish", "三條魚", "單複數同形（不加 s）；魚肉不可數"]
    ] },

    // 國中：免費加練（底線是重音）
    { id: 'j01', level: 'jh', mark: 'stress', unit: '國中 01', title: '學校與學習', words: [
      ["subject", "[sub]·ject", "(名)", "科目", "my favorite subject", "我最喜歡的科目", "也可以當「主題」；複數 subjects"],
      ["practice", "[prac]·tice", "(動)", "練習", "practice speaking English", "練習說英文", "practice ＋ V-ing（不接 to V）"],
      ["remember", "re·[mem]·ber", "(動)", "記得", "remember to lock the door", "記得鎖門", "remember to V 記得要去做；remember V-ing 記得做過"],
      ["forget", "for·[get]", "(動)", "忘記", "forget my keys", "忘了帶鑰匙", "三態 forget – forgot – forgotten"],
      ["understand", "un·der·[stand]", "(動)", "了解；聽懂", "understand the question", "看懂題目", "三態 understand – understood – understood"],
      ["explain", "ex·[plain]", "(動)", "解釋", "explain it to me", "解釋給我聽", "explain 事情 to 人（不說 explain me it）"],
      ["important", "im·[por]·tant", "(形)", "重要的", "an important test", "重要的考試", "母音開頭用 an；名詞 importance"],
      ["difficult", "[dif]·fi·cult", "(形)", "困難的", "a difficult question", "很難的問題", "＝ hard；反義 easy"],
      ["exam", "ex·[am]", "(名)", "考試", "pass the exam", "通過考試", "＝ examination；考不及格 fail the exam"],
      ["library", "[li]·brar·y", "(名)", "圖書館", "go to the library", "去圖書館", "跟圖書館借書用 borrow（借入），借給別人用 lend"],
      ["information", "in·for·[ma]·tion", "(名)", "資訊", "useful information", "有用的資訊", "不可數，不加 s，也不說 an information"],
      ["knowledge", "[knowl]·edge", "(名)", "知識", "general knowledge", "一般知識；常識", "開頭的 k 不發音；不可數"]
    ] },
    { id: 'j02', level: 'jh', mark: 'stress', unit: '國中 02', title: '情緒與人際', words: [
      ["nervous", "[ner]·vous", "(形)", "緊張的", "feel nervous", "覺得緊張", "be nervous about ＋ 名詞／V-ing"],
      ["excited", "ex·[cit]·ed", "(形)", "感到興奮的", "excited about the trip", "對旅行很興奮", "人用 excited；讓人興奮的事物用 exciting"],
      ["surprised", "sur·[prised]", "(形)", "感到驚訝的", "surprised at the news", "對這消息感到驚訝", "人用 surprised；令人驚訝的事用 surprising"],
      ["worried", "[wor]·ried", "(形)", "擔心的", "worried about the test", "擔心考試", "be worried about ＝ worry about"],
      ["friendly", "[friend]·ly", "(形)", "友善的", "friendly to everyone", "對大家都很友善", "-ly 結尾，但它是形容詞，不是副詞"],
      ["polite", "po·[lite]", "(形)", "有禮貌的", "be polite to others", "對別人有禮貌", "反義 rude（沒禮貌的）"],
      ["honest", "[hon]·est", "(形)", "誠實的", "an honest answer", "誠實的回答", "h 不發音，冠詞用 an"],
      ["patient", "[pa]·tient", "(形)", "有耐心的", "be patient with kids", "對孩子有耐心", "當名詞是「病人」；反義 impatient"],
      ["proud", "[proud]", "(形)", "感到驕傲的", "proud of you", "以你為榮", "be proud of ＋ 人／事；名詞 pride"],
      ["lonely", "[lone]·ly", "(形)", "寂寞的", "feel lonely", "感到寂寞", "alone 是「獨自一人」，不一定寂寞"],
      ["argue", "[ar]·gue", "(動)", "爭吵；爭論", "argue with my sister", "跟姊姊吵架", "argue with ＋ 人；argue about ＋ 事"],
      ["encourage", "en·[cour]·age", "(動)", "鼓勵", "encourage me to try", "鼓勵我嘗試", "encourage ＋ 人 ＋ to V"]
    ] },
    { id: 'j03', level: 'jh', mark: 'stress', unit: '國中 03', title: '科技與環境', words: [
      ["internet", "[in]·ter·net", "(名)", "網路", "on the internet", "在網路上", "介系詞用 on"],
      ["message", "[mes]·sage", "(名)", "訊息", "send a message", "傳訊息", "留言是 leave a message"],
      ["download", "[down]·load", "(動)", "下載", "download an app", "下載 App", "反義 upload（上傳）"],
      ["invent", "in·[vent]", "(動)", "發明", "invent a robot", "發明機器人", "名詞 invention（發明）、inventor（發明者）"],
      ["pollution", "pol·[lu]·tion", "(名)", "汙染", "air pollution", "空氣汙染", "動詞 pollute；不可數"],
      ["environment", "en·[vi]·ron·ment", "(名)", "環境", "protect the environment", "保護環境", "拼字注意：中間的 n 不能漏"],
      ["recycle", "re·[cy]·cle", "(動)", "回收", "recycle bottles", "回收瓶子", "re-（再）＋ cycle（循環）"],
      ["reduce", "re·[duce]", "(動)", "減少", "reduce waste", "減少垃圾", "名詞 reduction"],
      ["energy", "[en]·er·gy", "(名)", "能源；精力", "save energy", "節省能源", "形容詞 energetic（精力充沛的）"],
      ["climate", "[cli]·mate", "(名)", "氣候", "climate change", "氣候變遷", "weather 是每天的天氣；climate 是長期的氣候"],
      ["disappear", "dis·ap·[pear]", "(動)", "消失", "suddenly disappear", "突然消失", "dis-（相反）＋ appear（出現）"],
      ["future", "[fu]·ture", "(名)", "未來", "in the future", "在未來", "介系詞用 in"]
    ] },

    // 高中：免費加練（底線是重音）
    { id: 's01', level: 'sh', mark: 'stress', unit: '高中 01', title: '學習與挑戰', words: [
      ["achieve", "a·[chieve]", "(動)", "達成", "achieve my goal", "達成我的目標", "名詞 achievement（成就）"],
      ["effort", "[ef]·fort", "(名)", "努力", "make an effort", "努力", "make an effort to V（努力去做…）"],
      ["concentrate", "[con]·cen·trate", "(動)", "專心", "concentrate on studying", "專心讀書", "concentrate on ＋ 名詞／V-ing"],
      ["improve", "im·[prove]", "(動)", "改善；進步", "improve my English", "讓英文進步", "名詞 improvement"],
      ["pressure", "[pres]·sure", "(名)", "壓力", "under pressure", "在壓力下", "同儕壓力是 peer pressure"],
      ["confident", "[con]·fi·dent", "(形)", "有自信的", "feel confident", "有自信", "名詞 confidence；別和 confidential（機密的）搞混"],
      ["motivate", "[mo]·ti·vate", "(動)", "激勵；促使", "motivate students to learn", "激勵學生學習", "motivate ＋ 人 ＋ to V；名詞 motivation（動機）"],
      ["responsible", "re·[spon]·si·ble", "(形)", "負責的", "be responsible for the team", "為團隊負責", "介系詞用 for；名詞 responsibility"],
      ["opportunity", "op·por·[tu]·ni·ty", "(名)", "機會", "a great opportunity", "很好的機會", "take the opportunity to V（把握機會做…）；比 chance 正式"],
      ["challenge", "[chal]·lenge", "(名)", "挑戰", "face a challenge", "面對挑戰", "也可當動詞；形容詞 challenging（有挑戰性的）"],
      ["skill", "[skill]", "(名)", "技能", "communication skills", "溝通能力", "形容詞 skillful（熟練的）"],
      ["potential", "po·[ten]·tial", "(名)", "潛力", "have great potential", "很有潛力", "也可當形容詞「潛在的」"]
    ] },
    { id: 's02', level: 'sh', mark: 'stress', unit: '高中 02', title: '社會與時事', words: [
      ["society", "so·[ci]·e·ty", "(名)", "社會", "modern society", "現代社會", "形容詞 social（社會的；社交的）"],
      ["technology", "tech·[nol]·o·gy", "(名)", "科技", "new technology", "新科技", "形容詞 technological"],
      ["influence", "[in]·flu·ence", "(名)", "影響", "a bad influence", "不好的影響", "have an influence on ＋ 人／事；也可當動詞"],
      ["population", "pop·u·[la]·tion", "(名)", "人口", "a large population", "人口眾多", "人口多少用 large / small，不用 many / few"],
      ["issue", "[is]·sue", "(名)", "議題；問題", "a social issue", "社會議題", "比 problem 正式；也可指刊物的「一期」"],
      ["benefit", "[ben]·e·fit", "(名)", "好處", "the benefits of exercise", "運動的好處", "動詞 benefit from（從…中受益）；形容詞 beneficial"],
      ["affect", "af·[fect]", "(動)", "影響", "affect our health", "影響我們的健康", "affect 是動詞；effect 是名詞（have an effect on）"],
      ["solution", "so·[lu]·tion", "(名)", "解決辦法", "a solution to the problem", "問題的解決辦法", "介系詞用 to，不用 of；動詞 solve"],
      ["citizen", "[cit]·i·zen", "(名)", "公民；市民", "a good citizen", "好公民", "網民是 netizen"],
      ["government", "[gov]·ern·ment", "(名)", "政府", "the local government", "地方政府", "拼字注意：中間的 n 不能漏"],
      ["global", "[glo]·bal", "(形)", "全球的", "global warming", "全球暖化", "名詞 globe（地球；地球儀）"],
      ["crisis", "[cri]·sis", "(名)", "危機", "an energy crisis", "能源危機", "複數 crises（-is 改成 -es）"]
    ] },
    { id: 's03', level: 'sh', mark: 'stress', unit: '高中 03', title: '態度與表達', words: [
      ["appreciate", "ap·[pre]·ci·ate", "(動)", "感激；欣賞", "appreciate your help", "感謝你的幫忙", "後面接感謝的事；感謝某人用 thank"],
      ["attitude", "[at]·ti·tude", "(名)", "態度", "a positive attitude", "積極的態度", "attitude toward ＋ 人／事"],
      ["positive", "[pos]·i·tive", "(形)", "正面的；積極的", "positive thinking", "正向思考", "反義 negative"],
      ["curious", "[cu]·ri·ous", "(形)", "好奇的", "curious about the world", "對世界好奇", "be curious about；名詞 curiosity"],
      ["generous", "[gen]·er·ous", "(形)", "慷慨的；大方的", "a generous friend", "大方的朋友", "be generous to ＋ 人；名詞 generosity"],
      ["independent", "in·de·[pen]·dent", "(形)", "獨立的", "become independent", "變得獨立", "be independent of（不依賴…）；反義 dependent on"],
      ["suggest", "sug·[gest]", "(動)", "建議", "suggest taking a break", "建議休息一下", "接 V-ing 或 that 子句，不接 to V"],
      ["express", "ex·[press]", "(動)", "表達", "express my feelings", "表達我的感受", "名詞 expression（表達；表情）"],
      ["admit", "ad·[mit]", "(動)", "承認", "admit making a mistake", "承認犯錯", "admit ＋ V-ing 或 that 子句，不接 to V"],
      ["emphasize", "[em]·pha·size", "(動)", "強調", "emphasize the importance", "強調重要性", "名詞 emphasis（put emphasis on）"],
      ["ignore", "ig·[nore]", "(動)", "忽視；不理會", "ignore the warning", "不理會警告", "名詞 ignorance 是「無知」，意思不一樣"],
      ["regret", "re·[gret]", "(動)", "後悔", "regret saying that", "後悔說了那句話", "regret V-ing 後悔做過；regret to V 遺憾要…"]
    ] }
  ],

  // 單字卡下方的書：依程度換
  cardCta: {
    el: { book: 'CS-EL-EN-V01', text: '這裡是其中 3 個單元。《國小必背單字總整理》有 10 個生活主題 120 個字，另外收錄自然發音 8 大規則、15 組易混淆字和 40 個高頻小字。' },
    jh: { book: 'CS-JH-EN-W01', text: '國中單字題本《750 題國中核心單字測驗題本》還在籌備中。現在可以先用《國中英文時事素養克漏字 50 篇全真題本》，每一篇都附核心字彙和搭配用法，邊練題邊背單字。' },
    sh: { book: 'CS-MS-EN-T01', text: '高中單字可以從寫作累積：《國高中英文寫作分級實戰講義》的高中級與進階級範文用了大量升級用字，每個題目都有國中、高中、進階三個程度的範文對照。' }
  },

  // ── 聽音辨字 ──────────────────────────────────────────────────────────
  // 格式：[字 1, 中文 1, 字 2, 中文 2, 差別說明]；同音字（right/write、see/sea）聽不出差別，不放進來
  listen: [
    { level: 'el', src: 'CS-EL-EN-V01', pairs: [
      ['big', '大的', 'pig', '豬', '字首差異：b（有聲 /b/）vs. p（無聲 /p/）'],
      ['bad', '壞的', 'bed', '床', '母音差異：a（/æ/ 嘴大張）vs. e（/ɛ/ 嘴微開）'],
      ['bag', '袋子；書包', 'bug', '蟲子', '母音差異：a（/æ/）vs. u（/ʌ/）'],
      ['cap', '鴨舌帽', 'cup', '杯子', '母音差異：a（/æ/）vs. u（/ʌ/）'],
      ['hat', '帽子', 'hot', '熱的', '母音差異：a（/æ/）vs. o（/ɑ/）'],
      ['pen', '原子筆', 'pan', '平底鍋', '母音差異：e（/ɛ/）vs. a（/æ/）'],
      ['desk', '書桌', 'duck', '鴨子', '母音差異：e（/ɛ/）vs. u（/ʌ/）；字尾 -sk vs. -ck'],
      ['sheep', '綿羊', 'ship', '大船', '長短音差異：ee（長音 /i/）vs. i（短音 /ɪ/）'],
      ['sleep', '睡覺', 'sweep', '掃地', '子音差異：sl vs. sw'],
      ['tree', '樹', 'three', '三', '發音差異：t（/t/）vs. th（咬舌 /θ/）'],
      ['hungry', '飢餓的', 'angry', '生氣的', 'hungry 字首多一個 h；母音 u（/ʌ/）vs. a（/æ/）']
    ] },
    { level: 'jh', pairs: [
      ['light', '光；燈', 'right', '右邊；正確的', '子音差異：l（舌尖頂住上排牙齒後面）vs. r（舌頭往後捲、不碰上顎）'],
      ['glass', '玻璃杯', 'grass', '草', '子音差異：gl vs. gr，聽 l 和 r 的不同'],
      ['play', '玩', 'pray', '祈禱', '子音差異：pl vs. pr，聽 l 和 r 的不同'],
      ['fill', '填滿', 'feel', '感覺', '長短音差異：i（短音 /ɪ/）vs. ee（長音 /i/）'],
      ['full', '飽的；滿的', 'fool', '傻瓜', '長短音差異：u（短音 /ʊ/）vs. oo（長音 /u/）'],
      ['walk', '走路', 'work', '工作', '母音差異：walk 不捲舌（l 不發音）；work 的 or 要捲舌（/ɝ/）'],
      ['word', '字', 'world', '世界', 'world 在 r 後面多一個 /l/，結尾舌尖要抬起來'],
      ['thing', '東西', 'think', '想', '字尾差異：ng（/ŋ/）vs. nk（/ŋk/，最後多一個 k 音）'],
      ['mouth', '嘴巴', 'mouse', '老鼠', '字尾差異：th（咬舌 /θ/）vs. s（/s/）'],
      ['fifteen', '十五', 'fifty', '五十', '重音差異：fif·TEEN 重音在後、尾音拉長；FIF·ty 重音在前、尾音短'],
      ['thirteen', '十三', 'thirty', '三十', '重音差異：thir·TEEN 重音在後；THIR·ty 重音在前。聽力題常考數字'],
      ['price', '價格', 'prize', '獎品', '字尾差異：ce（無聲 /s/）vs. ze（有聲 /z/）；prize 的母音會唸得比較長'],
      ['quite', '相當', 'quiet', '安靜的', '音節差異：quite 只有一個音節；quiet 是兩個音節 qui·et'],
      ['want', '想要', "won't", '不會（will not）', "母音差異：want（/ɑ/，嘴巴張開）vs. won't（/o/，嘴巴圓、往內收）"]
    ] }
  ],

  // 聽音辨字下方的書：依程度換
  listenCta: {
    el: { book: 'CS-EL-EN-V01', text: '這些字來自《國小必背單字總整理》附錄「15 組易混淆單字」，書裡每一組都標出嘴型和母音的差別。' },
    jh: { book: 'CS-JH-EN-W01', text: '想把會考的閱讀和文法一起練起來：《國中英文時事素養克漏字 50 篇全真題本》50 篇時事短文，每一題都有詳解。' }
  },

  // ── 克漏字挑戰 ────────────────────────────────────────────────────────
  // answer 填 0 = A、1 = B、2 = C、3 = D；有 src 的取自講義，其餘是免費加練
  cloze: [
    {
      id: 'el',
      level: 'el',
      src: 'CS-EL-EN-W01',
      book: 'CS-EL-EN-W01',
      tag: 'Unit 1・P01',
      title: '溫柔的水豚君',
      en: 'Gentle Capybaras',
      passage: 'Do you know capybaras? They {1} big cute animals from South America. Capybaras are very friendly and calm. Birds and monkeys even love to sit on {2} backs! A capybara is {3} great swimmer, too. In winter, a warm bath {4} their favorite thing!',
      vocab: 'capybara 水豚｜friendly 友善的｜calm 溫和的｜swimmer 游泳者｜favorite 最喜愛的',
      questions: [
        { options: ['am', 'is', 'are'], answer: 2, why: '主詞 They（牠們）是複數，be 動詞要配 are。' },
        { options: ['them', 'their', 'they'], answer: 1, why: '名詞 backs（背上）前面要用所有格 their（牠們的）。' },
        { options: ['a', 'an', 'two'], answer: 0, why: 'great 字首是子音發音，「一位很棒的游泳者」用 a。' },
        { options: ['am', 'is', 'are'], answer: 1, why: '主詞 a warm bath（一場暖暖的泡澡）是單數，be 動詞用 is。' },
      ],
      bonusLabel: '小小博士挑戰',
      bonus: [
        { stem: 'Look! ______ five cute little rabbits playing in the grass.', options: ['It is', 'There are', 'There is'], answer: 1, why: '後面的數量是 five（五隻，複數），表示「有…」要用 There are。' },
        { stem: 'In the forest, I see ______ big owl sitting in the tall tree.', options: ['a', 'an', 'two'], answer: 0, why: '空格後面緊接的是 big（子音 /b/ 開頭），不是直接接 owl，所以選 a。' },
      ],
    },
    {
      id: 'el2',
      level: 'el',
      book: 'CS-EL-EN-W01',
      tag: '免費加練',
      title: '週五逛夜市',
      en: 'Friday Night Market',
      passage: 'Amy and her dad go to the night market {1} Friday nights. There {2} many food stands, and the air smells great. Amy loves stinky tofu, but her dad {3} like it at all. He says it smells too strong! {4} favorite snack is sweet potato balls.',
      vocab: 'night market 夜市｜food stand 小吃攤｜stinky tofu 臭豆腐｜strong（味道）很重｜sweet potato balls 地瓜球',
      questions: [
        { options: ['in', 'on', 'at'], answer: 1, why: '星期幾、星期幾的晚上前面用 on：on Friday nights。' },
        { options: ['is', 'are', 'am'], answer: 1, why: '後面的 many food stands（很多攤位）是複數，要用 There are。' },
        { options: ["don't", "doesn't", "isn't"], answer: 1, why: '主詞 her dad 是第三人稱單數，like 是一般動詞，否定要用 doesn\'t。' },
        { options: ['He', 'His', 'Him'], answer: 1, why: '名詞 favorite snack 前面要用所有格 His（他的）。' },
      ],
      bonusLabel: '小小博士挑戰',
      bonus: [
        { stem: 'My mom ______ a cup of bubble tea every morning.', options: ['drink', 'drinks', 'drinking'], answer: 1, why: 'every morning（每天早上）是習慣，用現在式；主詞 My mom 是第三人稱單數，動詞加 s → drinks。' },
        { stem: 'Look! The children ______ in the park now.', options: ['play', 'are playing', 'plays'], answer: 1, why: 'Look! 和 now 表示「正在」，用現在進行式 are playing。' },
      ],
      cta: '想練更多：《國小英文知識素養特訓｜克漏字 50 篇全真題本》全書 50 篇、220 題，每一題都有詳解。',
    },
    {
      id: 'jh',
      level: 'jh',
      src: 'CS-JH-EN-W01',
      book: 'CS-JH-EN-W01',
      tag: 'Unit 1・P01',
      title: '生成式 AI 學習助手',
      en: 'Generative AI Homework Helper',
      passage: "Since generative AI tools became popular last year, the way junior high students study {1} a lot. Today, when Leo meets a difficult math problem, he no longer {2} hours looking for answers in thick books. Instead, he asks an AI tutor to explain the steps clearly. However, teachers warn that if a student simply {3} the AI's answer without thinking, he or she will learn nothing. AI should be used {4} us think deeper, not to do all the work for us.",
      vocab: 'generative AI 生成式 AI｜no longer 不再｜explain 解釋｜warn 警告｜be used to + V 被用來…',
      questions: [
        { options: ['changes', 'changed', 'has changed', 'will change'], answer: 2, why: 'Since + 過去式（became），主要子句用現在完成式 has changed。' },
        { options: ['spends', 'takes', 'costs', 'pays'], answer: 0, why: '人 + spend + 時間 + V-ing：he spends hours looking for answers。' },
        { options: ['copy', 'copies', 'copied', 'will copy'], answer: 1, why: 'if 條件子句用現在式代替未來，主詞 a student 是單數，用 copies。' },
        { options: ['help', 'helping', 'helped', 'to help'], answer: 3, why: 'be used to + 原形動詞，意思是「被用來做…」，所以用 to help。' },
      ],
      bonusLabel: 'A++ 魔王挑戰',
      bonus: [
        { stem: 'My brother wants to know if the new AI robot ______ on sale next month. If it ______, he will save money to buy one.', options: ['is ; will be', 'will be ; is', 'will be ; will be', 'was ; is'], answer: 1, why: '第一格的 if 接在 know 後面，是「是否」，配 next month 用未來式 will be；第二格的 if 是「如果」，條件子句用現在式 is 代替未來。' },
        { stem: 'Before the police caught the scammer last night, he ______ more than twenty people online.', options: ['cheats', 'cheated', 'has cheated', 'had cheated'], answer: 3, why: '「騙了二十多人」發生在「被抓」之前，是過去的過去，用過去完成式 had cheated。' },
      ],
    },
    {
      id: 'jh2',
      level: 'jh',
      book: 'CS-JH-EN-W01',
      tag: '免費加練',
      title: '自備杯袋的小改變',
      en: 'Bring Your Own Bag',
      passage: 'In many cities, stores no longer give out free plastic bags. At first, a lot of people {1} the new rule because they had to pay for every bag. But after a few months, more and more people started {2} their own bags and cups. Some coffee shops even give a discount to customers {3} bring their own cups. Small changes like these may not seem important, {4} they can make a big difference to our planet.',
      vocab: 'give out 發放｜rule 規定｜discount 折扣｜customer 顧客｜make a difference 帶來改變｜planet 星球',
      questions: [
        { options: ['complained about', 'agreed with', 'looked for', 'paid for'], answer: 0, why: '後面說「因為每個袋子都要付錢」，可見大家一開始是在抱怨（complained about）這個規定。' },
        { options: ['bring', 'brought', 'bringing', 'to bringing'], answer: 2, why: 'start 後面接 V-ing 或 to V 都可以；選項裡只有 bringing 正確（to bringing 是錯的）。' },
        { options: ['who', 'which', 'whose', 'what'], answer: 0, why: '先行詞 customers 是人，在子句裡當主詞，用 who（也可以用 that）。' },
        { options: ['so', 'but', 'because', 'if'], answer: 1, why: '前後語意相反（看起來不重要 ↔ 卻能帶來很大的改變），用 but。' },
      ],
      bonusLabel: 'A++ 魔王挑戰',
      bonus: [
        { stem: 'The more you practice, ______ you will become.', options: ['the good', 'the better', 'better', 'the best'], answer: 1, why: '「越…就越…」的句型是 The ＋ 比較級…, the ＋ 比較級…，所以用 the better。' },
        { stem: 'I have never seen ______ beautiful sunset before.', options: ['so', 'such', 'such a', 'so a'], answer: 2, why: 'such ＋ a ＋ 形容詞 ＋ 單數名詞（such a beautiful sunset）；so 的寫法是 so beautiful a sunset。' },
      ],
      cta: '想練更多：《國中英文時事素養克漏字 50 篇全真題本》全書 50 篇、220 題，每一題都有詳解。',
    },
    {
      id: 'sh',
      level: 'sh',
      book: 'CS-MS-EN-T01',
      tag: '免費加練',
      title: '睡飽才記得住',
      en: 'Sleep and Memory',
      passage: "Many students believe that staying up late to study {1} the best way to {2} for an exam. However, scientists have found that sleep plays a key role in learning. While we are asleep, the brain {3} the information we took in during the day and stores it as long-term memory. That is why students who give up sleep often find it harder to {4} what they have studied. In other words, a good night's sleep is not a waste of time; {5}, it is part of the learning process itself.",
      vocab: 'stay up late 熬夜｜play a key role in 在…扮演關鍵角色｜take in 吸收｜long-term memory 長期記憶｜a good night\'s sleep 一夜好眠',
      questions: [
        { options: ['is', 'are', 'being', 'to be'], answer: 0, why: '動名詞片語 staying up late to study 當主詞，視為單數，動詞用 is。' },
        { options: ['prepare', 'apply', 'compete', 'account'], answer: 0, why: 'prepare for an exam（準備考試）。apply for 申請、compete for 爭取、account for 說明；占（比例），放進去都不通。' },
        { options: ['ignores', 'organizes', 'deletes', 'invents'], answer: 1, why: '後面說大腦把資訊「存成長期記憶」，所以要先整理（organizes）；ignore 忽略、delete 刪除、invent 發明都說不通。' },
        { options: ['recall', 'reject', 'remove', 'reveal'], answer: 0, why: 'recall 是「回想起」。少睡的人比較難想起讀過的內容；reject 拒絕、remove 移除、reveal 揭露都不合。' },
        { options: ['on the contrary', 'for example', 'as a result', 'by the way'], answer: 0, why: '前面先否定「不是浪費時間」，後面提出相反的正確說法，用 on the contrary（相反地）。' },
      ],
      bonusLabel: '學測挑戰',
      bonus: [
        { stem: 'Not until I got home ______ that I had left my phone at school.', options: ['I realized', 'did I realize', 'I did realize', 'realized I'], answer: 1, why: 'Not until 放句首，主要子句要倒裝：助動詞 did ＋ 主詞 I ＋ 原形動詞 realize。' },
        { stem: 'Had I known the answer, I ______ you.', options: ['will tell', 'would tell', 'would have told', 'had told'], answer: 2, why: 'Had I known ＝ If I had known，是與過去事實相反，主要子句用 would have ＋ p.p.，所以是 would have told。' },
      ],
      cta: '學測克漏字之外，作文也可以一起顧好：《國高中英文寫作分級實戰講義》每個題目都有國中、高中、進階三個程度的範文對照。',
    },
    {
      id: 'sh2',
      level: 'sh',
      book: 'CS-MS-EN-T01',
      tag: '免費加練',
      title: '小習慣的力量',
      en: 'The Power of Small Habits',
      passage: 'Most people want to change their lives, but few succeed. One reason is that they set goals that are too {1}. Instead of trying to change everything at once, many experts suggest {2} with tiny habits, such as reading one page a day. Such small actions may seem {3}, but they add up over time. Once a habit becomes part of your daily routine, you no longer need much willpower to {4}. {5} you keep going, the results will surprise you.',
      vocab: 'set a goal 設定目標｜at once 一次｜add up 累積起來｜daily routine 日常作息｜willpower 意志力',
      questions: [
        { options: ['ambitious', 'ordinary', 'flexible', 'accurate'], answer: 0, why: '後面說「不要想一次改變所有事」，可見問題出在目標太遠大（ambitious）；ordinary 普通的、flexible 有彈性的、accurate 精確的都不合。' },
        { options: ['start', 'to start', 'starting', 'started'], answer: 2, why: 'suggest 後面接 V-ing（或 that 子句），不接 to V，所以用 starting。' },
        { options: ['insignificant', 'dangerous', 'expensive', 'complicated'], answer: 0, why: '「看起來微不足道（insignificant），但會慢慢累積」，前後才形成對比。' },
        { options: ['keep up it', 'keep it up', 'keep it off', 'keep off it'], answer: 1, why: '片語動詞 keep up（持續下去）的受詞是代名詞時要放中間：keep it up；keep it off、keep off it 意思不對。' },
        { options: ['As long as', 'Even though', 'Unless', 'In case'], answer: 0, why: '「只要（As long as）持續下去，成果就會讓你驚喜」；Even though 雖然、Unless 除非、In case 以防，都不合語意。' },
      ],
      bonusLabel: '學測挑戰',
      bonus: [
        { stem: 'The teacher demanded that every student ______ the report by Friday.', options: ['hands in', 'hand in', 'handed in', 'will hand in'], answer: 1, why: 'demand（要求）後面的 that 子句用（should ＋）原形動詞，所以是 hand in。' },
        { stem: 'It was my grandmother ______ taught me how to cook.', options: ['which', 'who', 'what', 'whom'], answer: 1, why: '這是強調句 It was … who／that …；被強調的是人，又在子句裡當主詞，用 who（也可以用 that）。' },
      ],
      cta: '學測克漏字之外，作文也可以一起顧好：《國高中英文寫作分級實戰講義》每個題目都有國中、高中、進階三個程度的範文對照。',
    },
  ],

  // ── 文法快測 ──────────────────────────────────────────────────────────
  // 每個主題：rules 是文法小抄（一行一點），qs 是 5 題四選一（answer 0 = A … 3 = D）
  grammar: [
    { level: 'jh', cta: { book: 'CS-JH-EN-W01', text: '想在文章裡練這些文法：《國中英文時事素養克漏字 50 篇全真題本》50 篇時事短文，考時態、子句、花費動詞這些會考常見文法，每一題都有詳解。' }, topics: [
      { id: 'jh-pp', title: '現在完成式', rules: [
        '從過去持續到現在，或過去發生、影響到現在：have／has ＋ p.p.',
        'since ＋ 時間點（since 2019）；for ＋ 一段時間（for six years）',
        'already 用在肯定句；yet 用在否定句和問句，放句尾',
        'have been to 去過（已經回來）；have gone to 去了（還沒回來）',
        '有明確的過去時間（yesterday、last night）要用過去式'
      ], qs: [
        { stem: 'My family ______ in Taichung since 2019.', options: ['lives', 'lived', 'has lived', 'is living'], answer: 2, why: 'since ＋ 過去的時間點，表示從那時一直到現在，用現在完成式 has lived。' },
        { stem: 'I have studied English ______ six years.', options: ['since', 'for', 'in', 'ago'], answer: 1, why: 'six years 是一段時間，前面用 for；since 後面接時間點。' },
        { stem: "I haven't finished my homework ______.", options: ['already', 'yet', 'ever', 'since'], answer: 1, why: '否定句的「還沒」用 yet，放在句尾；already 用在肯定句。' },
        { stem: "Where is Ben? — He ______ to the library. He'll be back soon.", options: ['has been', 'has gone', 'have gone', 'had been'], answer: 1, why: '人還沒回來（He\'ll be back soon），用 has gone to；has been to 是「去過、已經回來」。主詞 He 是單數，不能用 have。' },
        { stem: 'I ______ a movie with my friends last night.', options: ['have seen', 'saw', 'see', 'have saw'], answer: 1, why: '有明確的過去時間 last night，要用過去式 saw，不能用現在完成式。' },
      ] },
      { id: 'jh-cmp', title: '比較級與最高級', rules: [
        '兩者比較：比較級 ＋ than（taller than、more useful than）',
        '三者以上：the ＋ 最高級 ＋ of／in（the tallest in the class）',
        'one of the ＋ 最高級 ＋ 複數名詞',
        '一樣：as ＋ 原級 ＋ as；沒有那麼…：not as ＋ 原級 ＋ as',
        '加強比較級用 much、even、a lot，不能用 very'
      ], qs: [
        { stem: 'This bag is ______ than that one.', options: ['cheap', 'cheaper', 'cheapest', 'more cheap'], answer: 1, why: '有 than 要用比較級；cheap 是單音節字，加 -er → cheaper。' },
        { stem: 'Taipei 101 is one of the ______ buildings in the world.', options: ['tall', 'taller', 'tallest', 'most tall'], answer: 2, why: 'one of the ＋ 最高級 ＋ 複數名詞，所以是 tallest。' },
        { stem: 'My brother is ______ taller than me.', options: ['very', 'much', 'more', 'most'], answer: 1, why: '加強比較級用 much（…得多），不能用 very。' },
        { stem: 'This question is not as ______ as the last one.', options: ['difficult', 'more difficult', 'most difficult', 'difficulter'], answer: 0, why: 'as … as 中間放原級；not as difficult as 是「沒有…那麼難」。' },
        { stem: 'Of all the students, Mia runs the ______.', options: ['fast', 'faster', 'fastest', 'most fast'], answer: 2, why: 'Of all the students（所有學生之中）是三者以上的比較，用最高級 the fastest。' },
      ] },
      { id: 'jh-inf', title: '不定詞與動名詞', rules: [
        '後面接 V-ing：enjoy、finish、keep、mind、practice、avoid',
        '後面接 to V：want、decide、plan、hope、need、would like',
        '介系詞後面接 V-ing：be good at singing、thank you for helping',
        'stop to V 停下來去做；stop V-ing 停止做',
        '花時間：人 spend 時間 V-ing；It takes 人 時間 to V'
      ], qs: [
        { stem: 'Lily enjoys ______ to music in her free time.', options: ['listen', 'listens', 'listening', 'to listen'], answer: 2, why: 'enjoy 後面接 V-ing。' },
        { stem: 'We decided ______ a gift for our teacher.', options: ['buy', 'buying', 'to buy', 'bought'], answer: 2, why: 'decide 後面接 to V。' },
        { stem: 'The teacher came in, so everyone stopped ______.', options: ['talk', 'talking', 'to talk', 'talked'], answer: 1, why: '老師進來，大家「停止說話」，用 stop V-ing；stop to talk 是「停下來去說話」，意思相反。' },
        { stem: 'It ______ me two hours to finish the report.', options: ['spent', 'took', 'cost', 'paid'], answer: 1, why: 'It takes ＋ 人 ＋ 時間 ＋ to V，過去式是 took。' },
        { stem: 'Thank you for ______ me with my math.', options: ['help', 'helping', 'to help', 'helped'], answer: 1, why: '介系詞 for 後面接 V-ing。' },
      ] },
      { id: 'jh-pass', title: '被動語態', rules: [
        '主詞是「被」做的那一方：be ＋ p.p.',
        'be 動詞負責時態：is／are made、was／were made、will be made',
        '做這件事的人用 by 帶出，不重要時可以省略',
        'happen、appear、disappear 這類不及物動詞沒有被動'
      ], qs: [
        { stem: 'This song ______ by a famous singer last year.', options: ['sang', 'is sung', 'was sung', 'was sang'], answer: 2, why: '歌是「被唱」，用被動；last year 是過去，be 動詞用 was，sing 的 p.p. 是 sung。' },
        { stem: 'English ______ in many countries around the world.', options: ['speaks', 'is spoken', 'is speaking', 'spoke'], answer: 1, why: '英文是「被說」，用被動 is spoken（現在式表示一般事實）。' },
        { stem: 'The new bridge will ______ next year.', options: ['build', 'be built', 'built', 'building'], answer: 1, why: '橋是「被蓋」，助動詞 will 後面接 be ＋ p.p. → will be built。' },
        { stem: 'What ______ at the party last night?', options: ['was happened', 'happened', 'is happened', 'happens'], answer: 1, why: 'happen（發生）是不及物動詞，沒有被動，直接用過去式 happened。' },
        { stem: 'These cookies ______ by my grandma. Try one!', options: ['made', 'were made', 'are making', 'make'], answer: 1, why: '餅乾是「被做」的，主詞 These cookies 是複數，用被動 were made。' },
      ] },
      { id: 'jh-rel', title: '關係代名詞', rules: [
        '先行詞是人：who（主格）、whom（受格）、whose（所有格）',
        '先行詞是事物或動物：which；人和事物都可以用 that',
        'whose ＋ 名詞 表示「…的」：a friend whose father is a pilot',
        '前面沒有先行詞、意思是「…的事物」，用 what'
      ], qs: [
        { stem: 'The girl ______ is talking to Mr. Lin is my cousin.', options: ['who', 'which', 'whose', 'what'], answer: 0, why: '先行詞 the girl 是人，在子句裡當主詞，用 who。' },
        { stem: 'This is the cake ______ my mom made for my birthday.', options: ['who', 'whose', 'which', 'what'], answer: 2, why: '先行詞 the cake 是事物，用 which（也可以用 that 或省略）。' },
        { stem: 'I have a friend ______ father is a pilot.', options: ['who', 'whose', 'which', 'that'], answer: 1, why: '空格後面直接接名詞 father，意思是「他的爸爸」，用所有格 whose。' },
        { stem: 'The man ______ we met at the station was very kind.', options: ['whom', 'which', 'whose', 'what'], answer: 0, why: '先行詞 the man 是人，在子句裡當 met 的受詞，用 whom（也可以用 who、that 或省略）。' },
        { stem: "I don't understand ______ you said.", options: ['that', 'which', 'what', 'who'], answer: 2, why: '空格前面沒有先行詞，「你說的話」用 what（＝ the thing that）。' },
      ] },
      { id: 'jh-conj', title: '連接詞與子句', rules: [
        'although 和 but 不能一起用；because 和 so 也不能一起用',
        'if、when 表示條件或時間時，子句用現在式代替未來式',
        '間接問句用直述句的語序：Do you know where he lives?',
        'not only A but also B 當主詞時，動詞跟著 B'
      ], qs: [
        { stem: '______ it was raining, we still went hiking.', options: ['Because', 'Although', 'So', 'Unless'], answer: 1, why: '前後語意相反（下雨卻還是去爬山），用 Although，而且後面不能再加 but。' },
        { stem: 'If it ______ tomorrow, we will stay at home.', options: ['rains', 'will rain', 'rained', 'raining'], answer: 0, why: 'if 條件子句用現在式代替未來式，主詞 it 是單數 → rains。' },
        { stem: 'Do you know where ______?', options: ['does he live', 'he lives', 'he live', 'lives he'], answer: 1, why: '間接問句要用直述句的語序（主詞 ＋ 動詞）：where he lives。' },
        { stem: 'Not only Amy but also her parents ______ interested in art.', options: ['is', 'are', 'am', 'be'], answer: 1, why: 'not only A but also B 當主詞，動詞跟著 B（her parents，複數）→ are。' },
        { stem: 'I was very tired, ______ I went to bed early.', options: ['because', 'so', 'although', 'but'], answer: 1, why: '前面是原因、後面是結果，用 so（所以）。' },
      ] },
    ] },
    { level: 'sh', cta: { book: 'CS-MS-EN-T01', text: '想把這些句型用在學測作文裡：《國高中英文寫作分級實戰講義》16 個單元，每個題目都有國中、高中、進階三個程度的範文對照。' }, topics: [
      { id: 'sh-subj', title: '假設語氣', rules: [
        '與現在事實相反：If ＋ 過去式（be 動詞用 were），主詞 ＋ would ＋ 原形',
        '與過去事實相反：If ＋ had p.p.，主詞 ＋ would have ＋ p.p.',
        '過去的條件影響現在：If ＋ had p.p.，主詞 ＋ would ＋ 原形（now）',
        'wish ＋ 過去式（現在做不到）；wish ＋ had p.p.（過去的遺憾）',
        '省略 if 改成倒裝：Were I…、Had I known…'
      ], qs: [
        { stem: 'If I ______ you, I would tell her the truth.', options: ['am', 'was', 'were', 'had been'], answer: 2, why: '與現在事實相反（我不是你），be 動詞一律用 were（口語偶爾會聽到 was，考試和寫作用 were）。' },
        { stem: 'If she had studied harder, she ______ the exam.', options: ['will pass', 'would pass', 'would have passed', 'had passed'], answer: 2, why: 'If ＋ had p.p. 是與過去事實相反，主要子句用 would have ＋ p.p.。' },
        { stem: 'I wish I ______ fly like a bird.', options: ['can', 'could', 'will', 'have'], answer: 1, why: 'wish 後面表示現在做不到的願望，用過去式 could。' },
        { stem: 'If I had taken the medicine last night, I ______ better now.', options: ['would feel', 'would have felt', 'will feel', 'felt'], answer: 0, why: '過去的條件（last night）影響現在的結果（now），主要子句用 would ＋ 原形 → would feel。' },
        { stem: '______ I known about the party, I would have gone.', options: ['If', 'Had', 'Have', 'Should'], answer: 1, why: 'If I had known 省略 if 之後倒裝成 Had I known。' },
      ] },
      { id: 'sh-part', title: '分詞構句', rules: [
        '兩個子句主詞相同時，可以省略連接詞和主詞，動詞改成分詞',
        '主動用 V-ing；被動用 p.p.',
        '動作比主要子句早發生：Having ＋ p.p.',
        '否定：Not 放在分詞前面（Not knowing…）',
        'with ＋ 受詞 ＋ 分詞：with his eyes closed'
      ], qs: [
        { stem: '______ down the street, I ran into an old friend.', options: ['Walk', 'Walking', 'Walked', 'To walk'], answer: 1, why: '「我」走在路上，是主動，用現在分詞 Walking。' },
        { stem: '______ in simple English, this book is easy to read.', options: ['Writing', 'Written', 'Having written', 'To write'], answer: 1, why: '書是「被寫成」簡單的英文，被動用過去分詞 Written。' },
        { stem: "______ the movie twice, I didn't want to watch it again.", options: ['Seeing', 'Seen', 'Having seen', 'To see'], answer: 2, why: '「已經看過兩次」比「不想再看」更早發生，又是主動，用完成式分詞 Having seen。' },
        { stem: '______ what to say, she kept silent.', options: ['Not knowing', 'Knowing not', "Don't know", 'Not known'], answer: 0, why: '分詞構句的否定把 not 放在分詞前面：Not knowing。' },
        { stem: 'He sat on the sofa with his eyes ______.', options: ['close', 'closing', 'closed', 'to close'], answer: 2, why: 'with ＋ 受詞 ＋ 分詞：眼睛是「被閉上」的，用過去分詞 closed。' },
      ] },
      { id: 'sh-rel', title: '關係詞進階', rules: [
        '介系詞 ＋ which／whom：the chair on which he sits（介系詞後面不能接 that）',
        '關係副詞：where（地點）、when（時間）、why（原因），等於介系詞 ＋ which',
        '逗號後面的非限定用法不能用 that；which 可以指前面一整件事',
        'whoever（任何…的人）、whatever（任何…的事物）可以直接當主詞或受詞'
      ], qs: [
        { stem: 'This is the town ______ I grew up.', options: ['which', 'where', 'what', 'that'], answer: 1, why: 'grow up 是不及物動詞，子句缺的是地點副詞，用關係副詞 where（＝ in which）。' },
        { stem: 'The chair ______ he is sitting is very old.', options: ['on which', 'on that', 'which', 'where'], answer: 0, why: 'sit on the chair，介系詞 on 移到前面要接 which；介系詞後面不能接 that。' },
        { stem: 'He failed the test again, ______ made his parents upset.', options: ['that', 'which', 'what', 'it'], answer: 1, why: '逗號後面的非限定用法，指前面一整件事，用 which，不能用 that。' },
        { stem: '______ breaks the rules will be punished.', options: ['Who', 'Whoever', 'Anyone', 'Whom'], answer: 1, why: '空格要當主詞又要帶出子句，「任何打破規定的人」用 Whoever（＝ Anyone who）。' },
        { stem: "I'll never forget the day ______ I first met you.", options: ['when', 'which', 'where', 'what'], answer: 0, why: '先行詞 the day 是時間，子句不缺主詞或受詞，用關係副詞 when（＝ on which）。' },
      ] },
      { id: 'sh-inv', title: '倒裝句', rules: [
        '否定詞放句首要倒裝：Never／Seldom／Hardly ＋ 助動詞 ＋ 主詞 ＋ 動詞',
        'Only ＋ 副詞（片語、子句）放句首，主要子句倒裝',
        'Not until … 放句首，主要子句倒裝',
        'So ＋ 形容詞 放句首：So tired was he that…',
        'No sooner had ＋ 主詞 ＋ p.p. … than …（一…就…）'
      ], qs: [
        { stem: 'Never ______ such a beautiful view.', options: ['I have seen', 'have I seen', 'I saw', 'seen I have'], answer: 1, why: '否定詞 Never 放句首要倒裝：助動詞 have ＋ 主詞 I ＋ seen。' },
        { stem: 'Only after the meeting ______ the truth.', options: ['we learned', 'did we learn', 'we did learn', 'learned we'], answer: 1, why: 'Only ＋ 副詞片語放句首，主要子句倒裝：did ＋ 主詞 ＋ 原形動詞。' },
        { stem: 'No sooner had I arrived home ______ it started to rain.', options: ['when', 'than', 'then', 'that'], answer: 1, why: 'No sooner … than …（一…就…）是固定搭配，用 than。' },
        { stem: "So excited ______ that she couldn't sleep.", options: ['she was', 'was she', 'she is', 'is she'], answer: 1, why: 'So ＋ 形容詞放句首要倒裝成 was she；後面是 couldn\'t，時態用過去式。' },
        { stem: 'Not only ______ the piano, but she also sings well.', options: ['she plays', 'does she play', 'she does play', 'plays she'], answer: 1, why: 'Not only 放句首時，前半句要倒裝：does she play；but also 後面不倒裝。' },
      ] },
      { id: 'sh-noun', title: '名詞子句與強調句', rules: [
        'that 子句當主詞時，常用 It 當虛主詞：It is a fact that…',
        '「是否」放句首或接在介系詞後面，只能用 whether',
        '名詞子句（間接問句）用直述句的語序：I wonder why she left.',
        '強調句：It is／was ＋ 強調的部分 ＋ that ＋ 其餘',
        'suggest、demand 這類「建議、要求」動詞的 that 子句用（should）＋ 原形'
      ], qs: [
        { stem: '______ he will come or not is still unknown.', options: ['If', 'Whether', 'That', 'What'], answer: 1, why: '放在句首當主詞、又有 or not，只能用 Whether。' },
        { stem: 'It is a fact ______ the earth goes around the sun.', options: ['what', 'that', 'which', 'whether'], answer: 1, why: 'It 是虛主詞，真正的主詞是 that 子句（地球繞太陽轉這件事）。' },
        { stem: 'I wonder why ______ so upset yesterday.', options: ['was she', 'she was', 'she is', 'did she'], answer: 1, why: '名詞子句用直述句語序：why she was；yesterday 要用過去式。' },
        { stem: 'It was in this park ______ I lost my wallet.', options: ['where', 'that', 'which', 'when'], answer: 1, why: '強調句 It was ＋ 強調的部分（in this park）＋ that ＋ 其餘；強調的部分已經有介系詞 in，不能再用 where。' },
        { stem: 'The doctor suggested that the patient ______ careful about what he eats.', options: ['is', 'be', 'was', 'will be'], answer: 1, why: 'suggest（建議）後面的 that 子句用（should）＋ 原形動詞，be 動詞就用 be。' },
      ] },
    ] },
  ],

  // ── 升級句型（作文）──────────────────────────────────────────────────
  // 同一個意思，國中、高中、進階三種寫法；例句都圍繞同一個題目：學生該不該用手機
  phrases: [
    { fn: '開頭破題', rows: [
      ['國中', 'Nowadays, …', '現今…', 'Nowadays, many students have their own smartphones.'],
      ['高中', 'With the development of …, …', '隨著…的發展', 'With the development of technology, smartphones have become part of our lives.'],
      ['進階', 'It is widely believed that …', '一般普遍認為…', 'It is widely believed that smartphones make learning easier.']
    ] },
    { fn: '表達看法', rows: [
      ['國中', 'I think (that) …', '我認為…', 'I think smartphones are useful for students.'],
      ['高中', 'In my opinion, …', '依我看…', 'In my opinion, students should use smartphones wisely.'],
      ['進階', 'As far as I am concerned, …', '就我而言…', 'As far as I am concerned, the key lies in self-control.']
    ] },
    { fn: '舉例', rows: [
      ['國中', 'For example, …', '例如…', 'For example, we can look up new words on our phones.'],
      ['高中', 'Take … for example.', '以…為例', 'Take language apps for example. They let us practice anytime.'],
      ['進階', 'A case in point is …', '一個明顯的例子是…', 'A case in point is my cousin, who reviews vocabulary with an app every day.']
    ] },
    { fn: '補充', rows: [
      ['國中', 'Besides, …', '此外…', 'Besides, phones help us keep in touch with our families.'],
      ['高中', 'In addition, …', '除此之外…', 'In addition, many online lessons are free.'],
      ['進階', 'On top of that, …', '不僅如此…', 'On top of that, we can learn at our own pace.']
    ] },
    { fn: '轉折', rows: [
      ['國中', 'However, …', '然而…', 'However, some students spend too much time on games.'],
      ['高中', 'On the other hand, …', '另一方面…', 'On the other hand, phones can also be a big distraction.'],
      ['進階', 'While it is true that …, …', '雖然…沒錯，但…', 'While it is true that phones are convenient, they can be addictive.']
    ] },
    { fn: '因果', rows: [
      ['國中', '…, so …', '…，所以…', 'Tom played games all night, so he was tired in class.'],
      ['高中', 'As a result, …', '結果…', 'As a result, his grades went down.'],
      ['進階', '…, which leads to …', '…，進而導致…', 'Staying up late weakens concentration, which leads to poor grades.']
    ] },
    { fn: '結論', rows: [
      ['國中', 'All in all, …', '總而言之…', 'All in all, smartphones are helpful if we use them well.'],
      ['高中', 'In conclusion, …', '總結來說…', 'In conclusion, students should learn to manage their screen time.'],
      ['進階', 'All things considered, …', '綜合以上考量…', 'All things considered, smartphones do more good than harm as long as we use them wisely.']
    ] }
  ],
};
