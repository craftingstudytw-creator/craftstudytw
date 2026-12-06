/* ==========================================================================
   免費練習區的題目資料（今日一題、單字卡、聽音辨字、克漏字挑戰、文法快測、升級句型、
   中譯英練習、會考加練）
   ▸ 這個檔案不放進首頁，產生網站時另存成 play.js：首頁顯示出來之後才在背景下載，
     或打開免費練習時馬上下載。所以題目再多，首頁也不會變慢。
     網址後面有依內容產生的版本號，換題目後瀏覽器不會拿到舊的題目。
   ▸ 程度代號：el = 國小、jh = 國中、sh = 高中
   ▸ 單字卡：每個字的格式是
     [單字, 音節（[ ] 內畫底線）, 詞性, 中文, 常用短語, 短語中文, 用法重點]
     國小單元的底線是「發音重點」；標了 mark: 'stress' 的單元，底線是「重音」。
   ▸ src 寫書號的，代表題目取自那本講義；沒有 src 的是「免費加練」。
   ▸ 想換題目，照同樣格式改這個檔案就好，網站會自動更新。
   ========================================================================== */
var PLAY_DATA = {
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
  // answer 填 0 = A、1 = B、2 = C、3 = D；有 src 的取自講義（照講義原樣），其餘是免費加練
  // 免費加練的文章：正解位置要平均分配，不要集中在同一個字母（測試會檢查）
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
        { stem: 'In the forest, I see ______ big owl sitting in the tall tree.', options: ['a', 'an', 'two'], answer: 0, why: '空格後面緊接的是 big（子音 /b/ 開頭），不是直接接 owl，所以選 a。' }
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
        { options: ['on', 'in', 'at'], answer: 0, why: '星期幾、星期幾的晚上前面用 on：on Friday nights。' },
        { options: ['is', 'am', 'are'], answer: 2, why: '後面的 many food stands（很多攤位）是複數，要用 There are。' },
        { options: ["don't", "doesn't", "isn't"], answer: 1, why: "主詞 her dad 是第三人稱單數，like 是一般動詞，否定要用 doesn't。" },
        { options: ['He', 'Him', 'His'], answer: 2, why: '名詞 favorite snack 前面要用所有格 His（他的）。' },
      ],
      bonusLabel: '小小博士挑戰',
      bonus: [
        { stem: 'My mom ______ a cup of bubble tea every morning.', options: ['drinks', 'drink', 'drinking'], answer: 0, why: 'every morning（每天早上）是習慣，用現在式；主詞 My mom 是第三人稱單數，動詞加 s → drinks。' },
        { stem: 'Look! The children ______ in the park now.', options: ['play', 'plays', 'are playing'], answer: 2, why: 'Look! 和 now 表示「正在」，用現在進行式 are playing。' }
      ],
      cta: '想練更多：《國小英文知識素養特訓｜克漏字 50 篇全真題本》全書 50 篇、220 題，每一題都有詳解。',
    },
    {
      id: 'el3',
      level: 'el',
      book: 'CS-EL-EN-W01',
      tag: '免費加練',
      title: '運動會',
      en: 'Sports Day',
      passage: 'Today is Sports Day at our school. Everyone {1} very excited. My class is in the relay race, and I am the last runner. When the race starts, my classmates run {2} fast as they can. Then it is my turn. I take the baton and run to the finish line. We win first place! My teacher {3} us a big smile, and all of us shout, "Hooray!" I will never forget {4} wonderful day.',
      vocab: 'Sports Day 運動會｜relay race 大隊接力｜baton 接力棒｜finish line 終點線｜first place 第一名',
      questions: [
        { options: ['is', 'are', 'am'], answer: 0, why: 'everyone（每個人）雖然指很多人，文法上當單數，be 動詞用 is。' },
        { options: ['so', 'than', 'as'], answer: 2, why: 'as ＋ 副詞 ＋ as one can 是「盡可能地…」：run as fast as they can（盡全力快跑）。' },
        { options: ['give', 'gives', 'giving'], answer: 1, why: '主詞 My teacher 是第三人稱單數，現在式的動詞要加 s → gives。' },
        { options: ['this', 'these', 'those'], answer: 0, why: 'day 是單數，用 this（這個）；these、those 後面要接複數名詞。' },
      ],
      bonusLabel: '小小博士挑戰',
      bonus: [
        { stem: 'My brother can ______ very fast. He is the best runner in his class.', options: ['runs', 'running', 'run'], answer: 2, why: 'can 後面接原形動詞 → can run。' },
        { stem: 'We ______ the relay race last year, too.', options: ['win', 'won', 'wins'], answer: 1, why: 'last year（去年）是過去，用過去式；win 是不規則動詞，過去式是 won。' }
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
        { stem: 'Before the police caught the scammer last night, he ______ more than twenty people online.', options: ['cheats', 'cheated', 'has cheated', 'had cheated'], answer: 3, why: '「騙了二十多人」發生在「被抓」之前，是過去的過去，用過去完成式 had cheated。' }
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
        { options: ['agreed with', 'looked for', 'complained about', 'paid for'], answer: 2, why: '後面說「因為每個袋子都要付錢」，可見大家一開始是在抱怨（complained about）這個規定。' },
        { options: ['bring', 'brought', 'to bringing', 'bringing'], answer: 3, why: 'start 後面接 V-ing 或 to V 都可以；選項裡只有 bringing 正確（to bringing 是錯的）。' },
        { options: ['which', 'who', 'whose', 'what'], answer: 1, why: '先行詞 customers 是人，在子句裡當主詞，用 who（也可以用 that）。' },
        { options: ['but', 'so', 'because', 'if'], answer: 0, why: '前後語意相反（看起來不重要 ↔ 卻能帶來很大的改變），用 but。' },
      ],
      bonusLabel: 'A++ 魔王挑戰',
      bonus: [
        { stem: 'The more you practice, ______ you will become.', options: ['the good', 'better', 'the best', 'the better'], answer: 3, why: '「越…就越…」的句型是 The ＋ 比較級…, the ＋ 比較級…，所以用 the better。' },
        { stem: 'I have never seen ______ beautiful sunset before.', options: ['such a', 'so', 'such', 'so a'], answer: 0, why: 'such ＋ a ＋ 形容詞 ＋ 單數名詞（such a beautiful sunset）；so 的寫法是 so beautiful a sunset。' }
      ],
      cta: '想練更多：《國中英文時事素養克漏字 50 篇全真題本》全書 50 篇、220 題，每一題都有詳解。',
    },
    {
      id: 'jh3',
      level: 'jh',
      book: 'CS-JH-EN-W01',
      tag: '免費加練',
      title: '流浪動物之家',
      en: 'Helping at an Animal Shelter',
      passage: 'Last summer, Ken volunteered at an animal shelter near his home. He {1} there every Saturday morning to clean the cages and walk the dogs. At first, some of the dogs were afraid of people {2} they had been hurt before. But Ken was patient. He talked to them softly and gave them treats. After a few weeks, a shy dog named Lucky finally {3} Ken touch its head. Ken says the experience taught him a lot. "Taking care of animals isn\'t easy," he says, "but seeing them {4} happily with other dogs makes it all worth it."',
      vocab: 'volunteer 當志工｜animal shelter 動物收容所｜cage 籠子｜patient 有耐心的｜treat 給動物的零食｜worth it 值得',
      questions: [
        { options: ['goes', 'went', 'has gone', 'will go'], answer: 1, why: 'Last summer（去年夏天）是過去的事，每個星期六都去也是過去的習慣，用過去式 went。' },
        { options: ['although', 'unless', 'because', 'so'], answer: 2, why: '狗怕人的「原因」是以前受過傷，用 because（因為）。' },
        { options: ['let', 'allowed', 'wanted', 'asked'], answer: 0, why: '使役動詞 let ＋ 受詞 ＋ 原形動詞 → let Ken touch；allowed、wanted、asked 後面都要接 to V（allowed Ken to touch）。' },
        { options: ['to play', 'played', 'plays', 'play'], answer: 3, why: '感官動詞 see ＋ 受詞 ＋ 原形動詞（或 V-ing）→ seeing them play（看到牠們玩）。' },
      ],
      bonusLabel: 'A++ 魔王挑戰',
      bonus: [
        { stem: 'Ken spends two hours ______ the dogs every Saturday.', options: ['walk', 'to walk', 'walking', 'walked'], answer: 2, why: '人 ＋ spend ＋ 時間 ＋ V-ing → spends two hours walking the dogs。' },
        { stem: 'The dog ______ Ken found in the park last week now has a new home.', options: ['who', 'which', 'whose', 'what'], answer: 1, why: '先行詞 the dog 是動物，在子句裡當 found 的受詞，用 which（也可以用 that 或省略）。' }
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
      vocab: "stay up late 熬夜｜play a key role in 在…扮演關鍵角色｜take in 吸收｜long-term memory 長期記憶｜a good night's sleep 一夜好眠",
      questions: [
        { options: ['are', 'is', 'being', 'to be'], answer: 1, why: '動名詞片語 staying up late to study 當主詞，視為單數，動詞用 is。' },
        { options: ['apply', 'compete', 'account', 'prepare'], answer: 3, why: 'prepare for an exam（準備考試）。apply for 申請、compete for 爭取、account for 說明；占（比例），放進去都不通。' },
        { options: ['ignores', 'deletes', 'organizes', 'invents'], answer: 2, why: '後面說大腦把資訊「存成長期記憶」，所以要先整理（organizes）；ignore 忽略、delete 刪除、invent 發明都說不通。' },
        { options: ['recall', 'reject', 'remove', 'reveal'], answer: 0, why: 'recall 是「回想起」。少睡的人比較難想起讀過的內容；reject 拒絕、remove 移除、reveal 揭露都不合。' },
        { options: ['for example', 'as a result', 'on the contrary', 'by the way'], answer: 2, why: '前面先否定「不是浪費時間」，後面提出相反的正確說法，用 on the contrary（相反地）。' },
      ],
      bonusLabel: '學測挑戰',
      bonus: [
        { stem: 'Not until I got home ______ that I had left my phone at school.', options: ['I realized', 'I did realize', 'realized I', 'did I realize'], answer: 3, why: 'Not until 放句首，主要子句要倒裝：助動詞 did ＋ 主詞 I ＋ 原形動詞 realize → did I realize。' },
        { stem: 'Had I known the answer, I ______ you.', options: ['would have told', 'will tell', 'would tell', 'had told'], answer: 0, why: 'Had I known ＝ If I had known，是與過去事實相反，主要子句用 would have ＋ p.p.，所以是 would have told。' }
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
        { options: ['ordinary', 'flexible', 'accurate', 'ambitious'], answer: 3, why: '後面說「不要想一次改變所有事」，可見問題出在目標太遠大（ambitious）；ordinary 普通的、flexible 有彈性的、accurate 精確的都不合。' },
        { options: ['start', 'starting', 'to start', 'started'], answer: 1, why: 'suggest 後面接 V-ing（或 that 子句），不接 to V，所以用 starting。' },
        { options: ['dangerous', 'expensive', 'insignificant', 'complicated'], answer: 2, why: '「看起來微不足道（insignificant），但會慢慢累積」，前後才形成對比。' },
        { options: ['keep it up', 'keep up it', 'keep it off', 'keep off it'], answer: 0, why: '片語動詞 keep up（持續下去）的受詞是代名詞時要放中間：keep it up；keep it off、keep off it 意思不對。' },
        { options: ['Even though', 'As long as', 'Unless', 'In case'], answer: 1, why: '「只要（As long as）持續下去，成果就會讓你驚喜」；Even though 雖然、Unless 除非、In case 以防，都不合語意。' },
      ],
      bonusLabel: '學測挑戰',
      bonus: [
        { stem: 'The teacher demanded that every student ______ the report by Friday.', options: ['hands in', 'handed in', 'hand in', 'will hand in'], answer: 2, why: 'demand（要求）後面的 that 子句用（should ＋）原形動詞，所以是 hand in。' },
        { stem: 'It was my grandmother ______ taught me how to cook.', options: ['who', 'which', 'what', 'whom'], answer: 0, why: '這是強調句 It was … who／that …；被強調的是人，又在子句裡當主詞，用 who（也可以用 that）。' }
      ],
      cta: '學測克漏字之外，作文也可以一起顧好：《國高中英文寫作分級實戰講義》每個題目都有國中、高中、進階三個程度的範文對照。',
    },
    {
      id: 'sh3',
      level: 'sh',
      book: 'CS-MS-EN-T01',
      tag: '免費加練',
      title: '快時尚的代價',
      en: 'The Cost of Fast Fashion',
      passage: 'Thanks to fast fashion, we can buy trendy clothes at surprisingly low prices. However, this convenience {1} a heavy price for the environment. Producing a single cotton T-shirt can take about 2,700 liters of water, and many cheap garments are {2} after being worn only a few times. To make matters worse, most of these clothes end up in landfills, {3} they may take decades to break down. Some brands now encourage customers to return old clothes for recycling, but critics argue that this does little to {4} the real problem: we simply buy too much. Perhaps the most effective solution is also the simplest one: buy less, choose well, and make our clothes {5}.',
      vocab: 'trendy 時髦的｜convenience 便利｜garment 衣物｜landfill 垃圾掩埋場｜break down 分解｜critic 批評者',
      questions: [
        { options: ['results from', 'depends on', 'comes at', 'takes over'], answer: 2, why: '「付出很大的代價」是 come at a heavy price，主詞 this convenience 是單數，所以用 comes at；result from 由…造成、depend on 依賴、take over 接管，放進去都說不通。' },
        { options: ['given up', 'thrown away', 'put off', 'taken in'], answer: 1, why: '衣服穿沒幾次就被「丟掉」：throw away 的被動 are thrown away；give up 放棄、put off 延期、take in 吸收或收留。' },
        { options: ['which', 'when', 'that', 'where'], answer: 3, why: '先行詞 landfills 是地點，後面的 they may take decades to break down 是完整的句子，用關係副詞 where；逗號後面不能用 that。' },
        { options: ['address', 'ignore', 'create', 'admire'], answer: 0, why: 'address the problem 是「處理問題」；ignore 忽略、create 製造、admire 欣賞，都不合「這樣做沒什麼用」的語意。' },
        { options: ['lasting', 'last', 'to last', 'lasted'], answer: 1, why: '使役動詞 make ＋ 受詞 ＋ 原形動詞 → make our clothes last（讓衣服穿得久）；last 在這裡是動詞「持續」。' },
      ],
      bonusLabel: '學測挑戰',
      bonus: [
        { stem: 'The number of shoppers who buy second-hand clothes ______ growing.', options: ['are', 'have', 'is', 'were'], answer: 2, why: 'The number of ＋ 複數名詞 是「…的數量」，主詞是 number，用單數 is；A number of（很多）才用複數。' },
        { stem: 'If people ______ fewer clothes, there would be less waste.', options: ['buy', 'will buy', 'had bought', 'bought'], answer: 3, why: '主要子句是 there would be，表示和現在事實相反的假設，if 子句用過去式 bought。' }
      ],
      cta: '學測克漏字之外，作文也可以一起顧好：《國高中英文寫作分級實戰講義》每個題目都有國中、高中、進階三個程度的範文對照。',
    },
  ],

  // ── 文法快測 ──────────────────────────────────────────────────────────
  // 每個主題：rules 是文法小抄（一行一點），qs 是 8 題（國小三選一，國中、高中四選一；answer 0 = A … 3 = D）
  // 正解位置要平均分配：同一個程度裡 A、B、C、D 出現的次數差不多（測試會檢查）
  grammar: [
    // 國小：琢學堂免費加練（不是講義內容），三選一
    { level: 'el', cta: { book: 'CS-EL-EN-W01', text: '想在短文裡練這些文法：《國小英文知識素養特訓｜克漏字 50 篇全真題本》50 篇動物、美食、自然主題的短文，練 be 動詞、時態、介系詞這些國小必考文法，每一題都有白話詳解。' }, topics: [
      { id: 'el-be', title: 'be 動詞', rules: [
        'I 用 am；you 和複數（we、they、two cats）用 are；he、she、it 和單數名詞用 is',
        "縮寫：I am → I'm，he is → he's，they are → they're",
        "否定句在 be 動詞後面加 not：She is not (isn't) tired.",
        '問句把 be 動詞放到最前面：Are you a student? — Yes, I am.'
      ], qs: [
        { stem: 'My sister ______ ten years old.', options: ['am', 'is', 'are'], answer: 1, why: '主詞 My sister（我姐姐）是一個人，等於 she，be 動詞用 is。am 只配 I，are 配 you 和複數。' },
        { stem: 'Tom and I ______ good friends.', options: ['am', 'is', 'are'], answer: 2, why: 'Tom and I 是兩個人（等於 we），複數用 are。不要被後面的 I 騙了選 am。' },
        { stem: '______ your parents at home now?', options: ['Are', 'Is', 'Am'], answer: 0, why: '主詞 your parents（你的爸媽）是複數，問句把 Are 放到最前面。' },
        { stem: "I ______ hungry. Let's eat lunch.", options: ['is', 'am', 'are'], answer: 1, why: '主詞是 I，be 動詞固定用 am。' },
        { stem: "The cat ______ under the table. It isn't on the bed.", options: ['am', 'are', 'is'], answer: 2, why: "The cat（那隻貓）是單數，be 動詞用 is；後面的 It isn't 也是單數。" },
        { stem: '______ this your eraser? — Yes, it is.', options: ['Am', 'Are', 'Is'], answer: 2, why: '主詞 this（這個）是單數，問句用 Is 開頭；回答 Yes, it is. 也是 is。' },
        { stem: 'My new shoes ______ white and blue.', options: ['is', 'are', 'am'], answer: 1, why: 'shoes（鞋子）是複數，be 動詞用 are；前面的 My new 不會改變單複數。' },
        { stem: 'Ben ______ at school today. He is sick at home.', options: ["isn't", "aren't", 'am not'], answer: 0, why: "主詞 Ben 是單數，否定用 is not（isn't）；aren't 配複數，am not 只配 I。" }
      ] },
      { id: 'el-pl', title: '名詞複數', rules: [
        '一般名詞加 -s：book → books，apple → apples',
        '字尾是 s、x、sh、ch 加 -es：bus → buses，box → boxes，watch → watches',
        '子音 ＋ y 結尾：去 y 加 -ies（baby → babies）；母音 ＋ y 結尾直接加 -s（boy → boys）',
        '不規則：man → men，woman → women，child → children，foot → feet，tooth → teeth；sheep、fish 單數和複數一樣',
        '前面有 two 以上的數字，或 many、some 的時候，名詞要用複數'
      ], qs: [
        { stem: 'I have two ______ in my bag.', options: ['box', 'boxs', 'boxes'], answer: 2, why: 'box 字尾是 x，複數要加 -es → boxes；boxs 是常見的錯誤拼法。' },
        { stem: 'Look at the ______! They are so cute.', options: ['baby', 'babys', 'babies'], answer: 2, why: 'baby 是「子音 b ＋ y」結尾，去 y 加 -ies → babies；後面的 They are 也提醒你是複數。' },
        { stem: 'There are four ______ in the park.', options: ['boys', 'boies', 'boyes'], answer: 0, why: 'boy 是「母音 o ＋ y」結尾，直接加 -s → boys，y 不用改。' },
        { stem: 'Many ______ are playing in the yard.', options: ['child', 'childs', 'children'], answer: 2, why: 'child（小孩）是不規則變化，複數是 children，不能加 s。' },
        { stem: 'We saw ten ______ on the farm.', options: ['sheeps', 'sheep', 'sheepes'], answer: 1, why: 'sheep（綿羊）單數和複數一樣，十隻也是 sheep，不用加 s。' },
        { stem: 'My grandpa has three ______.', options: ['watch', 'watches', 'watchs'], answer: 1, why: 'watch（手錶）字尾是 ch，複數要加 -es → watches。' },
        { stem: 'Two ______ are talking at the door.', options: ['woman', 'women', 'womans'], answer: 1, why: 'woman 的複數是不規則的 women（a 改成 e），不能加 s。' },
        { stem: 'Brush your ______ before you go to bed.', options: ['teeth', 'tooth', 'tooths'], answer: 0, why: '刷牙要刷「很多顆牙」，tooth 的複數是不規則的 teeth。' }
      ] },
      { id: 'el-pron', title: '代名詞與所有格', rules: [
        '放在動詞前面當主詞：I、you、he、she、it、we、they',
        '放在動詞或介系詞（with、for、to）後面：me、you、him、her、it、us、them',
        '後面接名詞的「…的」：my、your、his、her、its、our、their',
        "後面不接名詞的「…的東西」：mine、yours、his、hers、ours、theirs（It's mine.）",
        "its 是「牠的／它的」；it's 是 it is 的縮寫"
      ], qs: [
        { stem: 'This is Amy. ______ is my classmate.', options: ['She', 'Her', 'Hers'], answer: 0, why: '空格在句子最前面當主詞，Amy 是女生，用 She；Her 後面要接名詞，或放在動詞後面。' },
        { stem: 'Ben is my friend. I often play with ______.', options: ['he', 'his', 'him'], answer: 2, why: 'with 是介系詞，後面要用 him；he 是當主詞用的，his 是「他的」。' },
        { stem: 'We love ______ teacher. She is very kind.', options: ['our', 'we', 'us'], answer: 0, why: '空格後面接名詞 teacher，要用「我們的」our。' },
        { stem: "Is this your pencil? — No, it isn't ______. It's Tom's.", options: ['my', 'mine', 'me'], answer: 1, why: '空格後面沒有名詞，要用 mine（我的東西）；my 後面一定要接名詞。' },
        { stem: 'The cat is playing with ______ toy.', options: ["it's", 'it', 'its'], answer: 2, why: "「牠的」玩具用 its；it's 是 it is 的縮寫，放在這裡意思不對。" },
        { stem: 'Mr. Lin is our teacher. He teaches ______ English.', options: ['we', 'our', 'us'], answer: 2, why: '動詞 teaches 後面要用 us（我們）；we 是當主詞用的，our 後面要接名詞。' },
        { stem: 'Lucy and Jim are my friends. ______ live near my house.', options: ['They', 'Them', 'Their'], answer: 0, why: '空格在動詞 live 前面當主詞，指 Lucy 和 Jim 兩個人，用 They。' },
        { stem: "This bag isn't mine. It's ______. Lucy left it here.", options: ['her', 'hers', 'she'], answer: 1, why: '空格後面沒有名詞，「她的東西」用 hers；her 後面要接名詞（her bag）。' }
      ] },
      { id: 'el-3s', title: '第三人稱單數', rules: [
        '主詞是 he、she、it 或一個人、一樣東西時，現在式的動詞要加 -s：He likes dogs.',
        '字尾是 s、x、sh、ch、o 加 -es（go → goes，watch → watches）；子音 ＋ y 去 y 加 -ies（study → studies）',
        'have 要變成 has',
        "否定句和問句用 does，後面的動詞變回原形：She doesn't like milk. Does he play basketball?",
        '常和 every day、usually、often、always 一起出現'
      ], qs: [
        { stem: 'My father ______ to work by bus every day.', options: ['go', 'goes', 'going'], answer: 1, why: 'My father（爸爸）是第三人稱單數，又是每天的習慣，go 要加 -es → goes。' },
        { stem: 'Lucy ______ a big brown dog.', options: ['has', 'have', 'haves'], answer: 0, why: '主詞 Lucy 是第三人稱單數，have 要變成 has（沒有 haves 這個字）。' },
        { stem: '______ your brother like ice cream?', options: ['Do', 'Is', 'Does'], answer: 2, why: '主詞 your brother 是第三人稱單數，一般動詞 like 的問句用 Does 開頭；Is 後面不能直接接 like。' },
        { stem: "Kevin doesn't ______ milk.", options: ['drinks', 'drink', 'drinking'], answer: 1, why: "doesn't 後面的動詞要用原形 drink，不用再加 s。" },
        { stem: 'My sister ______ English every night.', options: ['study', 'studys', 'studies'], answer: 2, why: 'study 是「子音 d ＋ y」結尾，第三人稱單數去 y 加 -ies → studies。' },
        { stem: 'Our teacher ______ the news on TV every evening.', options: ['watch', 'watches', 'watchs'], answer: 1, why: '主詞 Our teacher 是第三人稱單數，watch 字尾是 ch，要加 -es → watches。' },
        { stem: 'My friends ______ basketball after school.', options: ['play', 'plays', 'playing'], answer: 0, why: '主詞 My friends 是複數，不是第三人稱單數，動詞用原形 play。' },
        { stem: 'Does Amy ______ to school by bike? — Yes, she does.', options: ['goes', 'going', 'go'], answer: 2, why: '問句已經用了 Does，後面的動詞要變回原形 go。' }
      ] },
      { id: 'el-ing', title: '現在進行式', rules: [
        '「現在正在做」：am／is／are ＋ 動詞-ing（I am reading. She is singing.）',
        '一般動詞直接加 -ing：read → reading，play → playing',
        '字尾是不發音的 e：去 e 加 -ing（write → writing，dance → dancing）',
        '短母音 ＋ 一個子音結尾：重複字尾再加 -ing（run → running，swim → swimming，sit → sitting）',
        '常和 now、Look!、Listen! 一起出現'
      ], qs: [
        { stem: 'Look! The children ______ in the pool.', options: ['swim', 'is swimming', 'are swimming'], answer: 2, why: 'Look! 表示「現在正在發生」；The children 是複數，用 are swimming（swim 要重複 m 再加 -ing）。' },
        { stem: 'Be quiet! The baby ______.', options: ['sleeps', 'is sleeping', 'are sleeping'], answer: 1, why: '嬰兒「現在正在睡覺」用現在進行式；The baby 是單數，be 動詞用 is → is sleeping。' },
        { stem: 'I am ______ a letter to my grandma now.', options: ['writing', 'write', 'writeing'], answer: 0, why: 'am 後面接 V-ing；write 字尾的 e 不發音，要去 e 再加 -ing → writing。' },
        { stem: "What ______ you doing? — I'm drawing a picture.", options: ['is', 'do', 'are'], answer: 2, why: '主詞是 you，現在進行式的問句用 are：What are you doing?' },
        { stem: 'The boys are ______ on the playground.', options: ['running', 'runing', 'run'], answer: 0, why: 'run 是「短母音 u ＋ 子音 n」結尾，要重複 n 再加 -ing → running。' },
        { stem: 'Listen! Mom ______ in the kitchen.', options: ['is singing', 'sings', 'are singing'], answer: 0, why: 'Listen! 表示現在正在發生；Mom 是一個人，用 is singing。' },
        { stem: 'My dog is ______ under the tree now.', options: ['siting', 'sitting', 'sit'], answer: 1, why: 'sit 是「短母音 i ＋ 子音 t」結尾，要重複 t 再加 -ing → sitting。' },
        { stem: 'We ______ dinner now. Can you call back later?', options: ['have', 'is having', 'are having'], answer: 2, why: 'now 表示「現在正在吃晚餐」，主詞 We 是複數，用 are having（have 去掉字尾的 e 再加 -ing）。' }
      ] },
      { id: 'el-there', title: 'There is／There are', rules: [
        '「某個地方有…」：There is ＋ 一個（單數）或不可數的東西；There are ＋ 兩個以上（複數）',
        'milk、water、juice、rice 這些不可數名詞當單數，用 There is',
        'people（人們）本身就是複數：There are three people…',
        "否定句：There isn't any milk. There aren't any cookies.",
        '問句：Is there a park near here? — Yes, there is. 問數量：How many ＋ 複數名詞 ＋ are there…？',
        '「有」不要說成 There have 或 There has'
      ], qs: [
        { stem: 'There ______ a cat on the sofa.', options: ['is', 'are', 'have'], answer: 0, why: 'a cat（一隻貓）是單數，用 There is；「有」不能用 have。' },
        { stem: 'There ______ many books in the library.', options: ['is', 'are', 'has'], answer: 1, why: 'many books（很多書）是複數，用 There are。' },
        { stem: 'There ______ some milk in the glass.', options: ['is', 'are', 'have'], answer: 0, why: 'milk（牛奶）是不可數名詞，當單數，用 There is。' },
        { stem: '______ there any eggs in the kitchen?', options: ['Is', 'Are', 'Do'], answer: 1, why: 'any eggs 是複數，問句用 Are there…？' },
        { stem: "There ______ any students in the classroom now. They're all on the playground.", options: ["aren't", "isn't", "don't"], answer: 0, why: "students（學生們）是複數，否定句用 There aren't。" },
        { stem: 'Is there a park near your home? — Yes, there ______.', options: ['are', 'has', 'is'], answer: 2, why: '問句用 Is there，回答也用 is：Yes, there is.' },
        { stem: 'There ______ three people in the picture.', options: ['is', 'am', 'are'], answer: 2, why: 'people（人們）本身就是複數，用 There are；不要以為沒有 s 就是單數。' },
        { stem: 'How many students ______ there in your class?', options: ['is', 'are', 'do'], answer: 1, why: 'How many 後面接複數名詞（students），所以用 are there。' }
      ] }
    ] },
    // 國中：琢學堂免費加練，四選一
    { level: 'jh', cta: { book: 'CS-JH-EN-W01', text: '想在文章裡練這些文法：《國中英文時事素養克漏字 50 篇全真題本》50 篇時事短文，考時態、子句、花費動詞這些會考常見文法，每一題都有詳解。' }, topics: [
      { id: 'jh-pp', title: '現在完成式', rules: [
        '從過去持續到現在，或過去發生、影響到現在：have／has ＋ p.p.',
        'since ＋ 時間點（since 2019）；for ＋ 一段時間（for six years）',
        'already 用在肯定句；yet 用在否定句和問句，放句尾',
        '問「有沒有…過」：Have you ever ＋ p.p.…？',
        'have been to 去過（已經回來）；have gone to 去了（還沒回來）',
        '有明確的過去時間（yesterday、last night）要用過去式'
      ], qs: [
        { stem: 'My family ______ in Taichung since 2019.', options: ['lives', 'lived', 'has lived', 'is living'], answer: 2, why: 'since ＋ 過去的時間點（2019）表示「從那時一直到現在」，用現在完成式 has lived；lived 只講過去，lives 只講現在。' },
        { stem: 'I have studied English ______ six years.', options: ['since', 'for', 'in', 'ago'], answer: 1, why: 'six years 是一段時間，前面用 for；since 後面接時間點（since 2019），ago 要放在時間後面（six years ago），而且配過去式。' },
        { stem: "I haven't finished my homework ______.", options: ['already', 'ever', 'since', 'yet'], answer: 3, why: '否定句的「還沒」用 yet，放在句尾；already（已經）用在肯定句，ever（曾經）多用在問句。' },
        { stem: "Where is Ben? — He ______ to the library. He'll be back soon.", options: ['has gone', 'has been', 'have gone', 'had been'], answer: 0, why: "人還沒回來（He'll be back soon），用 has gone to「去了」；has been to 是「去過、已經回來」。主詞 He 是單數，不能用 have。" },
        { stem: 'I ______ a movie with my friends last night.', options: ['have seen', 'saw', 'see', 'have saw'], answer: 1, why: 'last night 是明確的過去時間，要用過去式 saw；現在完成式不能和 last night、yesterday 一起用。' },
        { stem: '______ you ever ______ stinky tofu?', options: ['Do ; ate', 'Did ; eaten', 'Have ; ate', 'Have ; eaten'], answer: 3, why: '問「有沒有…過」用現在完成式：Have ＋ 主詞 ＋ ever ＋ p.p.；eat 的 p.p. 是 eaten（ate 是過去式）。' },
        { stem: 'Lisa ______ her homework, so she can watch TV now.', options: ['has finished', 'finishes', 'will finish', 'finishing'], answer: 0, why: '功課已經做完，所以「現在」可以看電視：過去做完、影響到現在，用現在完成式 has finished。' },
        { stem: 'Mr. Wang ______ at this school for ten years. He knows every student here.', options: ['teaches', 'taught', 'has taught', 'will teach'], answer: 2, why: 'for ten years（十年了）而且現在還在這裡教（He knows every student here），用現在完成式 has taught；taught 表示已經沒在教了。' }
      ] },
      { id: 'jh-cmp', title: '比較級與最高級', rules: [
        '兩者比較：比較級 ＋ than（taller than、more useful than）',
        '三者以上：the ＋ 最高級 ＋ of／in（the tallest in the class）',
        'one of the ＋ 最高級 ＋ 複數名詞',
        '一樣：as ＋ 原級 ＋ as；沒有那麼…：not as ＋ 原級 ＋ as',
        '不規則：good → better → best；bad → worse → worst',
        '加強比較級用 much、even、a lot，不能用 very'
      ], qs: [
        { stem: 'This bag is ______ than that one.', options: ['cheap', 'cheaper', 'cheapest', 'more cheap'], answer: 1, why: '有 than 要用比較級；cheap 是單音節，加 -er → cheaper，不說 more cheap。' },
        { stem: 'Taipei 101 is one of the ______ buildings in the world.', options: ['tall', 'taller', 'most tall', 'tallest'], answer: 3, why: 'one of the ＋ 最高級 ＋ 複數名詞（buildings），tall 的最高級是 tallest，不說 most tall。' },
        { stem: 'My brother is ______ taller than me.', options: ['much', 'very', 'more', 'most'], answer: 0, why: '加強比較級用 much、even、a lot（…得多），不能用 very；more taller 是重複了比較級。' },
        { stem: 'This question is not as ______ as the last one.', options: ['more difficult', 'most difficult', 'difficult', 'difficulter'], answer: 2, why: 'as … as 中間放原級；not as difficult as 是「沒有…那麼難」。' },
        { stem: 'Of all the students, Mia runs the ______.', options: ['fast', 'faster', 'most fast', 'fastest'], answer: 3, why: 'Of all the students（所有學生之中）是三者以上的比較，用最高級 the fastest。' },
        { stem: 'Math is ______ subject for me. I always get low scores.', options: ['the most difficult', 'difficult', 'more difficult', 'most difficult than'], answer: 0, why: '名詞 subject 前面用 the ＋ 最高級：the most difficult subject；difficult 是長的形容詞，用 most，不加 -est；more difficult 後面要有 than。' },
        { stem: 'The weather today is ______ than yesterday.', options: ['bad', 'badder', 'worse', 'worst'], answer: 2, why: 'bad 的比較級是不規則的 worse（最高級是 worst），沒有 badder。' },
        { stem: 'My new phone is ______ my old one. They both cost NT$ 10,000.', options: ['as expensive than', 'as expensive as', 'more expensive as', 'expensive than'], answer: 1, why: '兩支一樣貴，用 as ＋ 原級 ＋ as → as expensive as；than 只能配比較級（more expensive than）。' }
      ] },
      { id: 'jh-inf', title: '不定詞與動名詞', rules: [
        '後面接 V-ing：enjoy、finish、keep、mind、practice、avoid',
        '後面接 to V：want、decide、plan、hope、need、would like',
        'want／ask／tell ＋ 人 ＋ to V（希望、要求、叫某人去做）',
        '介系詞後面接 V-ing：be good at singing、thank you for helping',
        'stop to V 停下來去做；stop V-ing 停止做；forget／remember to V 要去做，V-ing 做過',
        '花時間：人 spend 時間 V-ing；It takes 人 時間 to V'
      ], qs: [
        { stem: 'Lily enjoys ______ to music in her free time.', options: ['listen', 'listens', 'listening', 'to listen'], answer: 2, why: 'enjoy 後面接 V-ing → listening；enjoy 不接 to V，也不能直接接原形。' },
        { stem: 'We decided ______ a gift for our teacher.', options: ['buy', 'buying', 'bought', 'to buy'], answer: 3, why: 'decide 後面接 to V → to buy；decide 不接 V-ing。' },
        { stem: 'The teacher came in, so everyone stopped ______.', options: ['talk', 'talking', 'to talk', 'talked'], answer: 1, why: '老師進來，大家「停止說話」，用 stop V-ing → talking；stop to talk 是「停下來去說話」，意思剛好相反。' },
        { stem: 'It ______ me two hours to finish the report.', options: ['took', 'spent', 'cost', 'paid'], answer: 0, why: 'It takes ＋ 人 ＋ 時間 ＋ to V，過去式是 took。spend 的主詞要是人（I spent two hours on it），cost 是花錢，pay 是付錢。' },
        { stem: 'Thank you for ______ me with my math.', options: ['help', 'to help', 'helped', 'helping'], answer: 3, why: 'for 是介系詞，介系詞後面接 V-ing → helping。' },
        { stem: 'My parents want me ______ a doctor in the future.', options: ['become', 'becoming', 'to become', 'became'], answer: 2, why: 'want ＋ 人 ＋ to V（希望某人去做…）→ want me to become。' },
        { stem: "Would you mind ______ the window? It's cold.", options: ['closing', 'close', 'to close', 'closed'], answer: 0, why: 'mind 後面接 V-ing：Would you mind closing…?（可以請你關窗嗎？）' },
        { stem: "Don't forget ______ off the lights when you leave.", options: ['turn', 'to turn', 'turning', 'turned'], answer: 1, why: 'forget to V 是「忘記要去做」（事情還沒做），forget V-ing 是「忘記做過」。離開時要關燈，是還沒做的事，用 to turn。' }
      ] },
      { id: 'jh-pass', title: '被動語態', rules: [
        '主詞是「被」做的那一方：be ＋ p.p.',
        'be 動詞負責時態：is／are made、was／were made、will be made',
        '做這件事的人用 by 帶出，不重要時可以省略',
        'happen、appear、disappear 這類不及物動詞沒有被動'
      ], qs: [
        { stem: 'This song ______ by a famous singer last year.', options: ['sang', 'is sung', 'was sung', 'was sang'], answer: 2, why: '歌是「被唱」的，用被動 be ＋ p.p.；last year 是過去，用 was；sing 的 p.p. 是 sung（sang 是過去式）→ was sung。' },
        { stem: 'English ______ in many countries around the world.', options: ['speaks', 'is spoken', 'is speaking', 'spoke'], answer: 1, why: '英文是「被說」的，用被動；講一般的事實用現在式 → is spoken。' },
        { stem: 'The new bridge will ______ next year.', options: ['build', 'built', 'building', 'be built'], answer: 3, why: '橋是「被蓋」的，will 後面接 be ＋ p.p. → will be built。' },
        { stem: 'What ______ at the party last night?', options: ['happened', 'was happened', 'is happened', 'happens'], answer: 0, why: 'happen（發生）是不及物動詞，沒有被動，直接用過去式 happened；was happened 是常見的錯誤。' },
        { stem: 'These cookies ______ by my grandma. Try one!', options: ['made', 'were made', 'are making', 'make'], answer: 1, why: '餅乾是「被做」的，用被動；主詞 These cookies 是複數 → were made。' },
        { stem: 'Our classroom ______ by the students every day.', options: ['cleans', 'is cleaning', 'cleaned', 'is cleaned'], answer: 3, why: '教室是「被打掃」的，每天都會發生，用現在式的被動 is cleaned。' },
        { stem: 'My bike ______ last night, so I walked to school today.', options: ['was stolen', 'stole', 'is stolen', 'has stolen'], answer: 0, why: '腳踏車是「被偷」的，last night 是過去 → was stolen（steal – stole – stolen）。' },
        { stem: 'The letter ______ in English, so I can read it.', options: ['writes', 'wrote', 'is written', 'writing'], answer: 2, why: '信是「被寫成」英文的，用被動 is written；I can read it 講的是現在，所以用現在式。' }
      ] },
      { id: 'jh-rel', title: '關係代名詞', rules: [
        '先行詞是人：who（主格）、whom（受格）、whose（所有格）',
        '先行詞是事物或動物：which；人和事物都可以用 that',
        'whose ＋ 名詞 表示「…的」：a friend whose father is a pilot',
        '前面沒有先行詞、意思是「…的事物」，用 what'
      ], qs: [
        { stem: 'The girl ______ is talking to Mr. Lin is my cousin.', options: ['who', 'which', 'whose', 'what'], answer: 0, why: '先行詞 the girl 是人，在子句裡當主詞（她在跟林老師說話），用 who（也可以用 that）。' },
        { stem: 'This is the cake ______ my mom made for my birthday.', options: ['who', 'whose', 'which', 'what'], answer: 2, why: '先行詞 the cake 是事物，用 which（也可以用 that 或省略）；what 前面不能有先行詞。' },
        { stem: 'I have a friend ______ father is a pilot.', options: ['who', 'whose', 'which', 'that'], answer: 1, why: '空格後面直接接名詞 father，意思是「他的爸爸」，用所有格 whose。' },
        { stem: 'The man ______ we met at the station was very kind.', options: ['which', 'whose', 'what', 'whom'], answer: 3, why: '先行詞 the man 是人，在子句裡當 met 的受詞，用 whom（也可以用 who、that 或省略）。' },
        { stem: "I don't understand ______ you said.", options: ['that', 'which', 'what', 'who'], answer: 2, why: '空格前面沒有先行詞，「你說的話」用 what（＝ the thing that）。' },
        { stem: 'The dog ______ is sleeping under the tree is mine.', options: ['who', 'whose', 'what', 'which'], answer: 3, why: '先行詞 the dog 是動物，用 which（也可以用 that）；who 用在人身上。' },
        { stem: 'Do you know the boy ______ bike was stolen?', options: ['whose', 'who', 'which', 'whom'], answer: 0, why: '空格後面接名詞 bike，「他的腳踏車」被偷了，用所有格 whose。' },
        { stem: 'Is this the bag ______ you were looking for?', options: ['what', 'that', 'who', 'whose'], answer: 1, why: '先行詞 the bag 是事物，在子句裡當 look for 的受詞，用 that（也可以用 which 或省略）；前面有先行詞就不能用 what。' }
      ] },
      { id: 'jh-conj', title: '連接詞與子句', rules: [
        'although 和 but 不能一起用；because 和 so 也不能一起用',
        'if、when 表示條件或時間時，子句用現在式代替未來式',
        'unless ＝ if…not（除非）',
        '祈使句 ＋ or 是「否則」；祈使句 ＋ and 是「就會」',
        '間接問句用直述句的語序：Do you know where he lives?',
        'not only A but also B 當主詞時，動詞跟著 B'
      ], qs: [
        { stem: '______ it was raining, we still went hiking.', options: ['Because', 'Although', 'So', 'Unless'], answer: 1, why: '前後語意相反（下雨卻還是去爬山），用 Although（雖然），而且後面不能再加 but。' },
        { stem: 'If it ______ tomorrow, we will stay at home.', options: ['rains', 'will rain', 'rained', 'raining'], answer: 0, why: 'if 條件子句用現在式代替未來式，主詞 it 是單數 → rains；不要寫 will rain。' },
        { stem: 'Do you know where ______?', options: ['does he live', 'he live', 'lives he', 'he lives'], answer: 3, why: '間接問句用直述句的語序（主詞 ＋ 動詞）→ where he lives；does he live 是直接問句的語序。' },
        { stem: 'Not only Amy but also her parents ______ interested in art.', options: ['is', 'am', 'are', 'be'], answer: 2, why: 'not only A but also B 當主詞，動詞跟著 B（her parents，複數）→ are。' },
        { stem: 'I was very tired, ______ I went to bed early.', options: ['because', 'although', 'but', 'so'], answer: 3, why: '前面是原因、後面是結果，用 so（所以）；because 要放在原因的前面。' },
        { stem: 'I will call you when I ______ home.', options: ['get', 'will get', 'got', 'getting'], answer: 0, why: 'when 表示時間的子句，用現在式代替未來式 → when I get home；不要寫 will get。' },
        { stem: "You can't go out ______ you finish your homework.", options: ['because', 'so', 'unless', 'and'], answer: 2, why: 'unless ＝ if…not（除非）：除非寫完功課，否則不能出去。' },
        { stem: 'Hurry up, ______ you will miss the bus.', options: ['and', 'or', 'but', 'so'], answer: 1, why: '祈使句 ＋ or 表示「否則」：快一點，不然會趕不上公車；祈使句 ＋ and 是「就會」。' }
      ] }
    ] },
    // 高中：琢學堂免費加練，四選一
    { level: 'sh', cta: { book: 'CS-MS-EN-T01', text: '想把這些句型用在學測作文裡：《國高中英文寫作分級實戰講義》16 個單元，每個題目都有國中、高中、進階三個程度的範文對照。' }, topics: [
      { id: 'sh-subj', title: '假設語氣', rules: [
        '與現在事實相反：If ＋ 過去式（be 動詞用 were），主詞 ＋ would ＋ 原形',
        '與過去事實相反：If ＋ had p.p.，主詞 ＋ would have ＋ p.p.',
        '過去的條件影響現在：If ＋ had p.p.，主詞 ＋ would ＋ 原形（now）',
        'wish ＋ 過去式（現在做不到）；wish ＋ had p.p.（過去的遺憾）',
        "It's time ＋ 主詞 ＋ 過去式（早該…了）；Without ＋ 名詞 ＝ 要不是…",
        '省略 if 改成倒裝：Were I…、Had I known…'
      ], qs: [
        { stem: 'If I ______ you, I would tell her the truth.', options: ['am', 'was', 'were', 'had been'], answer: 2, why: '與現在事實相反（我不是你），if 子句的 be 動詞用 were（口語偶爾會聽到 was，考試和寫作用 were）；had been 是和過去相反。' },
        { stem: 'If she had studied harder, she ______ the exam.', options: ['will pass', 'would pass', 'had passed', 'would have passed'], answer: 3, why: 'If ＋ had p.p. 是與過去事實相反，主要子句用 would have ＋ p.p. → would have passed。' },
        { stem: 'I wish I ______ fly like a bird.', options: ['can', 'could', 'will', 'have'], answer: 1, why: 'wish 後面表示現在做不到的願望，時態往前退一格：can → could。' },
        { stem: 'If I had taken the medicine last night, I ______ better now.', options: ['would feel', 'would have felt', 'will feel', 'felt'], answer: 0, why: '條件是過去（last night）、結果是現在（now），是混合假設，主要子句用 would ＋ 原形 → would feel。' },
        { stem: '______ I known about the party, I would have gone.', options: ['If', 'Had', 'Have', 'Should'], answer: 1, why: 'If I had known 省略 if，把 had 移到主詞前面 → Had I known。' },
        { stem: 'Without your help yesterday, I ______ the project on time.', options: ["couldn't finish", "can't finish", "won't finish", "couldn't have finished"], answer: 3, why: "Without（要不是）說的是昨天的事，和過去事實相反，主要子句用 could not have ＋ p.p. → couldn't have finished。" },
        { stem: "It's time we ______ home. It's getting dark.", options: ['went', 'go', 'will go', 'have gone'], answer: 0, why: "It's time ＋ 主詞 ＋ 過去式，表示「早就該…了」→ It's time we went home（也可以說 It's time for us to go home）。" },
        { stem: 'I wish I ______ harder when I was in junior high.', options: ['study', 'studied', 'had studied', 'would study'], answer: 2, why: '對過去的遺憾（when I was in junior high），wish 後面用過去完成式 had studied；wish ＋ 過去式（studied）是對現在的願望。' }
      ] },
      { id: 'sh-part', title: '分詞構句', rules: [
        '兩個子句主詞相同時，可以省略連接詞和主詞，動詞改成分詞',
        '主動用 V-ing；被動用 p.p.',
        '動作比主要子句早發生：Having ＋ p.p.',
        '否定：Not 放在分詞前面（Not knowing…）',
        '主詞不同時要保留：Weather permitting（天氣允許的話）',
        'with ＋ 受詞 ＋ 分詞：with his eyes closed；分詞也可以直接修飾名詞：the boy sitting by the window'
      ], qs: [
        { stem: '______ down the street, I ran into an old friend.', options: ['Walk', 'Walking', 'Walked', 'To walk'], answer: 1, why: '「我」走在路上是主動，用現在分詞 Walking（＝ While I was walking）。' },
        { stem: '______ in simple English, this book is easy to read.', options: ['Written', 'Writing', 'Having written', 'To write'], answer: 0, why: '書是「被寫成」簡單英文的，被動用過去分詞 Written（＝ Because it is written…）。' },
        { stem: "______ the movie twice, I didn't want to watch it again.", options: ['Seeing', 'Seen', 'Having seen', 'To see'], answer: 2, why: '「已經看過兩次」比「不想再看」更早發生，又是主動，用完成式分詞 Having seen。' },
        { stem: '______ what to say, she kept silent.', options: ['Knowing not', "Don't know", 'Not known', 'Not knowing'], answer: 3, why: '分詞構句的否定，把 not 放在分詞前面 → Not knowing。' },
        { stem: 'He sat on the sofa with his eyes ______.', options: ['close', 'closing', 'closed', 'to close'], answer: 2, why: 'with ＋ 受詞 ＋ 分詞：眼睛是「被閉上」的，用過去分詞 closed。' },
        { stem: '______ from the top of the mountain, the city looks beautiful.', options: ['Seen', 'Seeing', 'To see', 'Having seen'], answer: 0, why: '城市是「被看」的，被動用過去分詞 Seen（＝ When it is seen…）。' },
        { stem: 'The boy ______ by the window is my brother.', options: ['sat', 'sits', 'to sit', 'sitting'], answer: 3, why: '男孩「正坐在」窗邊，是主動，用現在分詞 sitting 修飾 the boy（＝ who is sitting）。' },
        { stem: 'Weather ______, we will go hiking tomorrow.', options: ['permitted', 'permitting', 'permits', 'to permit'], answer: 1, why: '獨立分詞構句：主詞 weather 和後面的 we 不同，所以要留下來；天氣「允許」是主動 → Weather permitting（天氣允許的話）。' }
      ] },
      { id: 'sh-rel', title: '關係詞進階', rules: [
        '介系詞 ＋ which／whom：the chair on which he sits（介系詞後面不能接 that）',
        '關係副詞：where（地點）、when（時間）、why（原因），等於介系詞 ＋ which',
        '逗號後面的非限定用法不能用 that；which 可以指前面一整件事',
        'whoever（任何…的人）、whatever（任何…的事物）可以直接當主詞或受詞，也可以表示「不管…」'
      ], qs: [
        { stem: 'This is the town ______ I grew up.', options: ['which', 'where', 'what', 'that'], answer: 1, why: 'grow up 是不及物動詞，子句缺的是地點，用關係副詞 where（＝ in which）；用 which 或 that 的話，句尾要加 in。' },
        { stem: 'The chair ______ he is sitting is very old.', options: ['on which', 'on that', 'which', 'where'], answer: 0, why: 'sit on the chair，介系詞 on 移到前面要接 which → on which；介系詞後面不能接 that。' },
        { stem: 'He failed the test again, ______ made his parents upset.', options: ['that', 'what', 'which', 'it'], answer: 2, why: '逗號後面的非限定用法，指前面一整件事（又考不及格），用 which，不能用 that。' },
        { stem: '______ breaks the rules will be punished.', options: ['Who', 'Anyone', 'Whom', 'Whoever'], answer: 3, why: '空格要當主詞又要帶出子句，「任何打破規定的人」用 Whoever（＝ Anyone who）；Anyone 後面要再加 who。' },
        { stem: "I'll never forget the day ______ I first met you.", options: ['which', 'where', 'when', 'what'], answer: 2, why: '先行詞 the day 是時間，子句不缺主詞或受詞，用關係副詞 when（＝ on which）。' },
        { stem: 'Do you know the reason ______ he was late?', options: ['which', 'why', 'what', 'where'], answer: 1, why: '先行詞 the reason 表示原因，用關係副詞 why（＝ for which）。' },
        { stem: 'My sister, ______ lives in Tainan, is a nurse.', options: ['that', 'which', 'whom', 'who'], answer: 3, why: '逗號後面的非限定用法，先行詞是人、在子句裡當主詞，用 who；非限定用法不能用 that。' },
        { stem: "______ you do, don't give up.", options: ['Whatever', 'However', 'Whenever', 'Whoever'], answer: 0, why: '「不管你做什麼」用 Whatever（＝ No matter what），它在子句裡當 do 的受詞。' }
      ] },
      { id: 'sh-inv', title: '倒裝句', rules: [
        '否定詞放句首要倒裝：Never／Seldom／Hardly ＋ 助動詞 ＋ 主詞 ＋ 動詞',
        'Under no circumstances、In no way 這類否定片語放句首也要倒裝',
        'Only ＋ 副詞（片語、子句）放句首，主要子句倒裝',
        'Not until … 放句首，主要子句倒裝',
        'So ＋ 形容詞 放句首：So tired was he that…',
        'No sooner had ＋ 主詞 ＋ p.p. … than …；Hardly had ＋ 主詞 ＋ p.p. … when …（一…就…）'
      ], qs: [
        { stem: 'Never ______ such a beautiful view.', options: ['I have seen', 'have I seen', 'I saw', 'seen I have'], answer: 1, why: '否定詞 Never 放句首要倒裝：助動詞 have ＋ 主詞 I ＋ seen → Never have I seen。' },
        { stem: 'Only after the meeting ______ the truth.', options: ['we learned', 'we did learn', 'did we learn', 'learned we'], answer: 2, why: 'Only ＋ 副詞片語放句首，主要子句倒裝：did ＋ 主詞 ＋ 原形動詞 → did we learn。' },
        { stem: 'No sooner had I arrived home ______ it started to rain.', options: ['than', 'when', 'then', 'that'], answer: 0, why: 'No sooner … than …（一…就…）是固定搭配，用 than；Hardly、Scarcely 才配 when。' },
        { stem: "So excited ______ that she couldn't sleep.", options: ['she was', 'she is', 'is she', 'was she'], answer: 3, why: "So ＋ 形容詞放句首要倒裝 → was she；後面是 couldn't，時態用過去式。" },
        { stem: 'Not only ______ the piano, but she also sings well.', options: ['she plays', 'does she play', 'she does play', 'plays she'], answer: 1, why: 'Not only 放句首時，前半句要倒裝 → does she play；but also 後面不倒裝。' },
        { stem: 'Seldom ______ late for school.', options: ['he is', 'does he', 'he does', 'is he'], answer: 3, why: 'Seldom（很少）放句首要倒裝；be 動詞直接移到主詞前面 → is he，不用 does。' },
        { stem: 'Hardly ______ the door when the phone rang.', options: ['I had opened', 'did I open', 'had I opened', 'I opened'], answer: 2, why: 'Hardly … when …（一…就…）放句首要倒裝，前半句用過去完成式 → Hardly had I opened；和 No sooner … than … 一樣。' },
        { stem: 'Under no circumstances ______ the door to strangers.', options: ['should you open', 'you should open', 'you open', 'open you'], answer: 0, why: 'Under no circumstances（無論如何都不）是否定的片語，放句首要倒裝 → should you open。' }
      ] },
      { id: 'sh-noun', title: '名詞子句與強調句', rules: [
        'that 子句當主詞時，常用 It 當虛主詞：It is a fact that…',
        '「是否」放句首或接在介系詞後面，只能用 whether',
        '名詞子句（間接問句）用直述句的語序：I wonder why she left.',
        'What 帶出名詞子句（＝ the thing that），在子句裡當主詞或受詞；that 後面要接完整的句子',
        '強調句：It is／was ＋ 強調的部分 ＋ that ＋ 其餘',
        'suggest、demand、It is important that… 的 that 子句用（should）＋ 原形'
      ], qs: [
        { stem: '______ he will come or not is still unknown.', options: ['If', 'Whether', 'That', 'What'], answer: 1, why: '放在句首當主詞、又有 or not，只能用 Whether；if 不能放句首當主詞。' },
        { stem: 'It is a fact ______ the earth goes around the sun.', options: ['what', 'which', 'that', 'whether'], answer: 2, why: 'It 是虛主詞，真正的主詞是 that 子句（地球繞著太陽轉這件事）；that 後面接完整的句子。' },
        { stem: 'I wonder why ______ so upset yesterday.', options: ['she was', 'was she', 'she is', 'did she'], answer: 0, why: '名詞子句用直述句的語序 → why she was；yesterday 要用過去式。' },
        { stem: 'It was in this park ______ I lost my wallet.', options: ['where', 'which', 'when', 'that'], answer: 3, why: '強調句 It was ＋ 強調的部分（in this park）＋ that ＋ 其餘；強調的部分已經有介系詞 in，不能再用 where。' },
        { stem: 'The doctor suggested that the patient ______ careful about what he eats.', options: ['is', 'be', 'was', 'will be'], answer: 1, why: 'suggest（建議）後面的 that 子句用（should）＋ 原形動詞，be 動詞就用 be。' },
        { stem: '______ surprised everyone was that the shy girl won the speech contest.', options: ['That', 'Which', 'It', 'What'], answer: 3, why: '空格要帶出當主詞的子句，又要在子句裡當 surprised 的主詞（＝ The thing that），用 What。' },
        { stem: "The problem is ______ we don't have enough money.", options: ['that', 'what', 'which', 'whether'], answer: 0, why: 'that 帶出名詞子句，說明問題是什麼；後面是完整的句子，所以用 that，不用 what。' },
        { stem: 'It is important that every student ______ the rules.', options: ['follows', 'followed', 'follow', 'will follow'], answer: 2, why: 'It is important／necessary that… 的子句用（should ＋）原形動詞 → follow。' }
      ] }
    ] }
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
  // ── 中譯英練習（v40，全部是琢學堂免費加練，不是講義內容）──────────────
  // keys：[要點, 檢查用的寫法（正規表示式，不分大小寫）, 提示]
  //   檢查只是提醒「有沒有寫到這句的關鍵」，不是評分；同一個意思可以有很多種寫法。
  // a1 是穩健寫法、a2 是進階寫法，兩個參考答案都要符合全部的 keys（測試會檢查）。
  translate: [
    { id: 'tj01', level: 'jh', zh: '我每天早上搭公車上學。',
      keys: [["搭公車", "(take|takes|took) (a |the )?bus|by bus|ride (a |the )?bus", "「搭公車」take the bus，或 by bus（by 後面不加 the）"],
             ["上學", "to school", "「上學」go to school，school 前面不加 the"],
             ["每天早上", "every morning", "「每天早上」every morning"]],
      a1: "I take the bus to school every morning.", a2: "Every morning, I go to school by bus.",
      note: "交通方式用 by + 交通工具（by bus、by MRT），中間不加 a、the；用動詞時寫 take the bus。" },
    { id: 'tj02', level: 'jh', zh: '我哥哥比我高十公分。',
      keys: [["比…高", "taller than", "「比…高」taller than"],
             ["十公分", "(ten|10) ?(centimeters|centimetres|cm)", "「十公分」ten centimeters，放在比較級前面（ten centimeters taller），也可以放句尾寫 by ten centimeters"],
             ["哥哥", "brother", "「哥哥」older brother 或 big brother"]],
      a1: "My older brother is ten centimeters taller than I am.", a2: "My big brother is taller than me by ten centimeters.",
      note: "相差的數量放在比較級前面：ten centimeters taller than…；than 後面寫 I am 或 me 都可以。" },
    { id: 'tj03', level: 'jh', zh: '這本書太難了，我看不懂。',
      keys: [["太…而不能", "too (difficult|hard) (for me )?to|so (difficult|hard) that", "可以用 too…to（太…而不能），或 so…that（如此…以致於）"],
             ["看懂", "understand", "「看懂」understand"]],
      a1: "This book is too difficult for me to understand.", a2: "This book is so hard that I can't understand it.",
      note: "too…to 本身就有「不能」的意思，to 後面不要再加 not；用 so…that 時，that 後面要寫完整的句子。" },
    { id: 'tj04', level: 'jh', zh: '讀完這本小說花了我三天。',
      keys: [["花了我…時間", "it took me|i spent", "「花了我三天」It took me three days to…，或 I spent three days + V-ing"],
             ["三天", "(three|3) days", "「三天」three days（day 要加 s）"],
             ["小說", "novel", "「小說」novel"]],
      a1: "It took me three days to finish this novel.", a2: "I spent three days reading this novel.",
      note: "It takes + 人 + 時間 + to V（主詞是 it）；人 + spend + 時間 + V-ing（主詞是人）。" },
    { id: 'tj05', level: 'jh', zh: '我以前很怕狗，但現在不怕了。',
      keys: [["以前", "used to|before|in the past|when i was", "「以前（現在不會了）」用 used to + 原形動詞"],
             ["害怕", "afraid of|scared of", "「怕…」be afraid of…"],
             ["現在不…了", "not .*anymore|no longer|not any more|now i'?m not|now i am not|i'?m not .*now|i am not .*now", "「不再」not…anymore 或 no longer"]],
      a1: "I used to be afraid of dogs, but I'm not anymore.", a2: "In the past, I was scared of dogs, but now I'm not.",
      note: "used to + 原形動詞：以前會、現在不會了；「不再」用 not…anymore 或 no longer。" },
    { id: 'tj06', level: 'jh', zh: '我很期待今年暑假去日本旅行。',
      keys: [["期待", "look(ing)? forward to|can'?t wait", "「期待」look forward to"],
             ["後面接 V-ing", "forward to (traveling|travelling|going|visiting|taking)|can'?t wait to (travel|go|visit)", "look forward to 的 to 是介系詞，後面接 V-ing（traveling）"],
             ["日本", "japan", "「去日本」to Japan，或 visit Japan"],
             ["今年暑假", "this summer|summer (vacation|holiday)", "「今年暑假」this summer vacation，或 this summer"]],
      a1: "I'm looking forward to traveling to Japan this summer vacation.", a2: "I can't wait to visit Japan this summer.",
      note: "look forward to + V-ing（to 是介系詞，不是不定詞）；也可以說 I can’t wait to + 原形動詞。" },
    { id: 'tj07', level: 'jh', zh: '下雨的時候，我們最好待在家裡。',
      keys: [["最好", "had better|'d better|should", "「最好」had better + 原形動詞"],
             ["待在家", "stay (at )?home|stay inside|stay indoors", "「待在家」stay (at) home"],
             ["下雨的時候", "when it rains|when it'?s raining|when it is raining|on rainy days|if it rains", "「下雨的時候」when it rains（天氣的主詞用 it）"]],
      a1: "We'd better stay at home when it rains.", a2: "When it is raining, we had better stay home.",
      note: "had better 後面直接接原形動詞（不加 to）；「下雨」用 it rains，主詞是 it。" },
    { id: 'tj08', level: 'jh', zh: '他一回到家就開始寫功課。',
      keys: [["一…就…", "as soon as|the moment|once|right after", "「一…就…」as soon as"],
             ["回到家", "(got|get|gets|arrived|arrives|came|comes|reached) home", "「到家」get home，home 是副詞，前面不加 to"],
             ["寫功課", "homework", "「寫功課」do his homework"]],
      a1: "As soon as he got home, he started doing his homework.", a2: "He began to do his homework the moment he arrived home.",
      note: "as soon as + 子句（過去的事用過去式）；get home、arrive home 的 home 是副詞，不加 to 或 at。" },
    { id: 'tj09', level: 'jh', zh: '這是我第一次搭飛機。',
      keys: [["第一次", "first time", "「第一次」the first time…，或 my first time…"],
             ["搭飛機", "(take|taken|took|taking) (a |an |the )?(plane|airplane|flight)|\\bfl(y|ying|own|ew)\\b|on a plane|by plane", "「搭飛機」take a plane，或用 fly（飛）"],
             ["用現在完成式", "(i'?ve|i have) (taken|flown|been on|ridden|traveled|travelled)|first time (flying|on a plane|taking)", "This is the first time 後面用現在完成式（I have taken）；或寫 my first time + V-ing"]],
      a1: "This is the first time I have taken a plane.", a2: "This is my first time flying.",
      note: "This is the first time + 現在完成式（I have taken…）；也可以說 This is my first time + V-ing。" },
    { id: 'tj10', level: 'jh', zh: '你可以幫我搬那個箱子嗎？',
      keys: [["請別人幫忙", "\\b(could|can|would|will) you\\b", "請別人幫忙用 Could you…? 或 Can you…?"],
             ["幫我搬", "help me (carry|move|lift|with)|give me a hand", "「幫我搬」help me + 原形動詞（help me carry），或 give me a hand with…"],
             ["那個箱子", "(that|the) box", "「那個箱子」that box"]],
      a1: "Could you help me carry that box?", a2: "Would you give me a hand with that box?",
      note: "help + 人 + 原形動詞（help me carry）；客氣地請別人幫忙，用 Could you…? 或 Would you…?" },
    { id: 'tj11', level: 'jh', zh: '他昨天沒有來上學，因為他生病了。',
      keys: [["沒有來上學", "(didn'?t|did not) (come|go) to school|absent from school|missed school|stayed (at )?home", "「沒來上學」didn't come to school，或 was absent from school"],
             ["因為", "\\b(because|since|as)\\b", "「因為」because；用了 because 就不要再加 so"],
             ["生病", "\\b(sick|ill)\\b", "「生病」be sick 或 be ill"],
             ["用過去式", "\\b(didn'?t|did not)\\b|\\bwas (sick|ill|absent)\\b|\\bmissed\\b|\\bgot sick\\b", "昨天的事用過去式（didn't come、was sick）"]],
      a1: "He didn't come to school yesterday because he was sick.", a2: "He was absent from school yesterday because he was ill.",
      note: "昨天的事要用過去式；「因為」用 because，不要和 so 一起用。" },
    { id: 'tj12', level: 'jh', zh: '為了保護環境，我們應該少用塑膠袋。',
      keys: [["為了…", "\\bto protect\\b|in order to|so as to", "「為了…」用 to + 原形動詞（To protect…）"],
             ["保護環境", "protect (the )?environment|save the (earth|planet)", "「保護環境」protect the environment"],
             ["應該", "\\bshould\\b|ought to|had better|'d better", "「應該」should + 原形動詞"],
             ["少用塑膠袋", "fewer plastic bags|less plastic(?! bags)|not use (so many|too many) plastic bags|use plastic bags less|reduce (the use of )?plastic bags|cut down on plastic bags", "「少用塑膠袋」use fewer plastic bags（bags 可數，用 fewer）"]],
      a1: "To protect the environment, we should use fewer plastic bags.", a2: "We ought to cut down on plastic bags in order to protect the environment.",
      note: "To + 原形動詞放句首表示「為了…」；plastic bags 可數，「比較少的」用 fewer。" },
    { id: 'ts01', level: 'sh', zh: '隨著科技進步，人們的生活變得越來越方便。',
      keys: [["隨著…", "with the (advance|advancement|advances|development|progress|improvement)|as technology (advances|develops|progresses|improves)", "「隨著科技進步」with the advance of technology，或 as technology advances"],
             ["越來越", "more and more|increasingly", "「越來越…」more and more 或 increasingly"],
             ["方便", "convenient", "「方便的」convenient"]],
      a1: "With the advance of technology, people's lives have become more and more convenient.", a2: "As technology advances, our lives are becoming increasingly convenient.",
      note: "with + 名詞，或 as + 子句，都可以表示「隨著…」；life 的複數是 lives。" },
    { id: 'ts02', level: 'sh', zh: '我們越早出發，就能越早到達。',
      keys: [["越…越…", "the (earlier|sooner) .*the (earlier|sooner)", "「越…就越…」The + 比較級…, the + 比較級…，兩邊都要有 the"],
             ["出發", "set (out|off)|leave|depart|start", "「出發」set out 或 leave"],
             ["到達", "arrive|get there|reach", "「到達」arrive 或 get there"]],
      a1: "The earlier we set out, the sooner we will arrive.", a2: "The earlier we leave, the earlier we can get there.",
      note: "The + 比較級 + 主詞 + 動詞, the + 比較級 + 主詞 + 動詞；兩個子句都要有主詞和動詞。" },
    { id: 'ts03', level: 'sh', zh: '不論你多忙，都應該抽空運動。',
      keys: [["不論多…", "no matter how busy|however busy", "「不論多忙」no matter how busy 或 however busy，形容詞緊跟在 how 後面"],
             ["抽空", "make time|find time|spare (some )?time|take (the )?time", "「抽空」make time 或 find time"],
             ["運動", "exercise|work out|do sports|play sports", "「運動」exercise 或 work out"]],
      a1: "No matter how busy you are, you should make time to exercise.", a2: "However busy you are, you should find time to work out.",
      note: "no matter how / however + 形容詞 + 主詞 + 動詞；不要寫成 no matter how you are busy。" },
    { id: 'ts04', level: 'sh', zh: '直到失去健康，人們才知道健康的可貴。',
      keys: [["直到…才…", "(not|n't) .*until|not until", "「直到…才…」not…until；Not until 放句首時，後面的主要子句要倒裝"],
             ["健康", "health", "「健康」health（名詞）"],
             ["可貴", "value|valuable|precious|important", "「可貴」the value of… 或 how precious…"]],
      a1: "People do not realize the value of health until they lose it.", a2: "Not until people lose their health do they realize how precious it is.",
      note: "not…until：直到…才；Not until… 放句首時要倒裝（do they realize）。" },
    { id: 'ts05', level: 'sh', zh: '與其抱怨，不如想辦法解決問題。',
      keys: [["與其…不如", "instead of complaining|rather than complain(ing)?|would rather .*than complain", "「與其…不如」instead of + V-ing，或 rather than"],
             ["解決", "solve|deal with|find a (way|solution)|fix", "「解決」solve 或 deal with"],
             ["問題", "problem|issue", "「問題」problem"]],
      a1: "Instead of complaining, we should try to solve the problem.", a2: "Rather than complain, why not find a way to deal with the problem?",
      note: "instead of 後面接 V-ing；rather than 後面通常接原形動詞，和另一半的動詞形式對稱。" },
    { id: 'ts06', level: 'sh', zh: '這是我讀過最感人的一本小說。',
      keys: [["最高級", "the most (touching|moving)|the best", "「最感人的」the most touching 或 the most moving"],
             ["我讀過的", "(i'?ve|i have) ever read|(i'?ve|i have) read", "「我讀過的」(that) I have ever read，用現在完成式"],
             ["小說", "novel", "「小說」novel"]],
      a1: "This is the most touching novel that I have ever read.", a2: "This is the most moving novel I've ever read.",
      note: "最高級 + 名詞 + (that) + I have ever + p.p.：表示「我…過最…的」；前面有最高級時，關係代名詞用 that。" },
    { id: 'ts07', level: 'sh', zh: '要是我昨晚早點睡，今天就不會這麼累了。',
      keys: [["和昨天的事實相反", "if i('d| had) (gone|slept)|had i (gone|slept)", "和「昨天」的事實相反：If I had + p.p.（過去完成式）"],
             ["今天不會這麼累", "(wouldn'?t|would not) (be|feel) (so|this) tired", "和「今天」的事實相反：would + 原形動詞"],
             ["早一點", "earlier", "「早一點」earlier"]],
      a1: "If I had gone to bed earlier last night, I wouldn't be so tired today.", a2: "Had I gone to sleep earlier last night, I would not feel so tired today.",
      note: "混合假設：if 子句講昨天（過去完成式 had gone），主要子句講今天（would be），所以兩邊的時態不一樣。" },
    { id: 'ts08', level: 'sh', zh: '除非你按時交報告，否則老師不會讓你及格。',
      keys: [["除非", "unless|if you (don'?t|do not)", "「除非…否則」unless（= if…not），unless 後面不要再加 not"],
             ["按時", "on time", "「按時」on time"],
             ["交", "hand in|turn in|submit", "「繳交」hand in、turn in 或 submit"],
             ["及格", "pass", "「讓你及格」let you pass"]],
      a1: "Unless you hand in your report on time, the teacher won't let you pass.", a2: "If you don't turn in your report on time, the teacher will not let you pass.",
      note: "unless = if…not；條件子句講未來的事用現在式（hand in），不用 will。" },
    { id: 'ts09', level: 'sh', zh: '他看書看得太專心，連電話響了都沒注意到。',
      keys: [["so…that／too…to", "so (focused|absorbed|engaged|busy|concentrated|caught up|into|hard|intently|deeply).* that|too (focused|absorbed|engaged|busy|caught up|into).* to", "「太…以致於…」so…that，或 too…to"],
             ["專心於", "focus(ed)?( so (hard|much))? on|absorbed in|concentrat(e|ed|ing)( so hard| hard)? on|caught up in|engaged in", "「專心於…」be focused on 或 be absorbed in"],
             ["注意到", "notice", "「注意到」notice"],
             ["電話響", "phone (is |was |had )?(ring|rang|ringing|rung)", "「電話響」the phone ringing 或 the phone rang"]],
      a1: "He was so focused on his reading that he didn't even notice the phone ringing.", a2: "He was too absorbed in his book to notice that the phone rang.",
      note: "so + 形容詞 + that + 子句（結果）；「連…都」可以用 even 加強語氣。" },
    { id: 'ts10', level: 'sh', zh: '我們早該提前訂票的，現在都賣完了。',
      keys: [["早該…", "should have (booked|bought|reserved|ordered|gotten|got)|should'?ve (booked|bought|reserved|ordered)", "「早該…（卻沒做）」should have + p.p."],
             ["票", "tickets?", "「票」tickets"],
             ["賣完了", "sold out", "「賣完了」be sold out"]],
      a1: "We should have booked the tickets earlier; now they are all sold out.", a2: "We should've bought the tickets in advance, because they're sold out now.",
      note: "should have + p.p. 表示「過去應該做卻沒做」的後悔；「賣完了」用被動 be sold out。" },
    { id: 'ts11', level: 'sh', zh: '越來越多年輕人選擇在網路上購物。',
      keys: [["越來越多的", "more and more|an increasing number of|a growing number of|increasing numbers of", "「越來越多的…」more and more，或 an increasing number of + 複數名詞"],
             ["年輕人", "young people|youngsters|young adults", "「年輕人」young people"],
             ["網路購物", "\\bonline\\b|on the internet|on the web", "「在網路上購物」shop online（online 是副詞，前面不加 on）"]],
      a1: "More and more young people choose to shop online.", a2: "An increasing number of young people are choosing to shop on the Internet.",
      note: "an increasing number of + 複數名詞，動詞用複數；shop online 的 online 當副詞，不寫 on online。" },
    { id: 'ts12', level: 'sh', zh: '學好一種語言最好的方法，就是每天使用它。',
      keys: [["最好的方法", "the best way (to|of)", "「最好的方法」the best way to V，或 the best way of V-ing"],
             ["學好", "learn .*well|learning .*well|master", "「學好」learn…well 或 master"],
             ["每天使用", "us(e|ing) it (every day|daily)", "「每天使用它」use it every day（every day 是兩個字）"]],
      a1: "The best way to learn a language well is to use it every day.", a2: "The best way of mastering a language is using it daily.",
      note: "The best way to V… is to V…；every day（每天）是兩個字，everyday 是形容詞「日常的」。" }
  ],
  translateCta: {
    jh: { book: 'CS-MS-EN-T01', text: '想把句子寫成整篇作文：《國高中英文寫作分級實戰講義》16 個單元，每個題目都有國中、高中、進階三個程度的範文對照。' },
    sh: { soon: 'CS-SH-EN-W01', text: '這裡的句子是琢學堂另外寫的加練。《高中英文中譯英 50 篇全真範例與超詳細解析》正在編寫，每一句都有「穩健寫法」和「進階寫法」兩個版本。' }
  },

  // ── 會考加練（v40 數學、自然、地理；v44 加國文、英語、歷史、公民，共七科，全部是琢學堂免費加練）──
  // 科目照會考「國英數自社」排；每科 15 題；a 是正解的位置（0 = A），要平均分配，解析要講到正解
  // books：這一科正在編寫的講義（出版預告）；cta：這一科可以推薦的現貨書；lang: 'en' 讓讀屏用英文念題目和選項
  subjects: [
    { id: 'chi', name: '國文', books: [], items: [
      { topic: '字形', q: '下列哪一個詞語「沒有」錯別字？', o: ['再接再厲', '迫不急待', '一股作氣', '走頭無路'], a: 0,
        why: '再接再厲：這個寫對了（厲：磨利）。其他三個的正確寫法是迫不「及」待、一「鼓」作氣（打一次鼓就鼓起士氣）、走「投」無路（投：投靠）。' },
      { topic: '字音', q: '下列各組「」中的字，哪一組讀音相同？', o: ['「應」該／「應」對', '「參」加／人「參」', '「重」新／「重」複', '「省」錢／反「省」'], a: 2,
        why: '「重」新／「重」複：兩個「重」都念ㄔㄨㄥˊ，意思是再一次。「應」該ㄧㄥ、「應」對ㄧㄥˋ；「參」加ㄘㄢ、人「參」ㄕㄣ；「省」錢ㄕㄥˇ、反「省」ㄒㄧㄥˇ。' },
      { topic: '成語', q: '「這篇文章的結尾只加了一句話，卻讓全文更生動，真是□□□□。」□□□□填入哪一個成語最恰當？', o: ['畫蛇添足', '畫龍點睛', '虎頭蛇尾', '狗尾續貂'], a: 1,
        why: '畫龍點睛：在關鍵的地方加上一筆，讓整體更生動，符合「只加一句，全文更生動」。畫蛇添足是多此一舉；虎頭蛇尾是開頭好、結尾差；狗尾續貂是把不好的接在好的後面。' },
      { topic: '成語', q: '下列哪一句的成語使用「正確」？', o: ['他的演講不知所云，聽眾都覺得受益良多', '這道菜味同嚼蠟，大家都搶著吃', '這款新手機剛上市就成了明日黃花，大家排隊搶購', '弟弟把房間整理得井井有條，媽媽很滿意'], a: 3,
        why: '弟弟把房間整理得井井有條，媽媽很滿意：井井有條是整齊、有條理，用得正確。不知所云是說話混亂、讓人聽不懂，和「受益良多」矛盾；味同嚼蠟是沒有味道，和「搶著吃」矛盾；明日黃花是過時的事物，不能形容剛上市的新手機。' },
      { topic: '修辭', q: '「時間是一把雕刻刀，在每個人的臉上留下痕跡。」這句話主要使用了哪一種修辭？', o: ['譬喻', '誇飾', '設問', '排比'], a: 0,
        why: '譬喻：用「是」把時間比作雕刻刀（暗喻），說時間會在臉上刻下皺紋。誇飾是故意誇大；設問是用問句引起注意；排比是三個以上句型相似的句子連在一起。' },
      { topic: '修辭', q: '「春天來了，小草偷偷地從土裡鑽出來。」這句話使用了哪一種修辭？', o: ['譬喻', '轉化（擬人）', '映襯', '層遞'], a: 1,
        why: '轉化（擬人）：「偷偷地」「鑽出來」把小草當成人來寫。句子裡沒有用「像、是」把兩樣東西相比，不是譬喻；映襯是把相反的事物放在一起對照；層遞是一層一層往上或往下推進。' },
      { topic: '標點符號', q: '下列哪一句的標點符號使用「正確」？', o: ['我喜歡蘋果，香蕉，和葡萄。', '我讀完了〈小王子〉這本書。', '媽媽問我：「你功課寫完了嗎？」', '你知道他為什麼哭嗎。'], a: 2,
        why: '引用別人說的話用冒號加引號，問句結尾用問號，所以媽媽問我：「你功課寫完了嗎？」是對的。並列的詞語之間用頓號（蘋果、香蕉和葡萄）；書名要用書名號《小王子》，〈〉是篇名號；問句結尾要用問號。' },
      { topic: '詞語', q: '「這位學者的研究成果，被視為不刊之論。」句中「不刊之論」的意思是？', o: ['不能刊登的言論', '沒有根據的言論', '不值得一提的言論', '正確而不能更改的言論'], a: 3,
        why: '正確而不能更改的言論：「刊」原本是削去竹簡上寫錯的字，「不刊」就是不能刪改，用來稱讚文章或言論正確。常見的錯誤是把它解釋成「不能刊登」。' },
      { topic: '部首', q: '「問」這個字的部首是？', o: ['門', '口', '日', '冂'], a: 1,
        why: '口：「問」是用嘴巴發問，部首是「口」；「門」是表示讀音的聲符。同樣的道理，「聞」的部首是「耳」，「悶」的部首是「心」。' },
      { topic: '國學常識', q: '《論語》主要記錄誰的言行？', o: ['孔子和他的弟子', '孟子', '老子', '莊子'], a: 0,
        why: '孔子和他的弟子：《論語》由孔子的弟子和再傳弟子編成，記錄孔子和弟子的言行。孟子的言行記在《孟子》；老子、莊子是道家人物，著作是《老子》（又叫《道德經》）和《莊子》。' },
      { topic: '國學常識', q: '近體詩中，「每首八句、每句五個字」的是哪一種？', o: ['五言絕句', '七言絕句', '五言律詩', '七言律詩'], a: 2,
        why: '五言律詩：律詩每首八句，絕句每首四句；每句五個字叫五言，七個字叫七言。' },
      { topic: '文意理解', q: '「讀書好比吃飯，狼吞虎嚥，吃得再多也不能消化；細嚼慢嚥，才能吸收養分。」這段話的主旨是？', o: ['讀書的數量比品質重要', '讀書要越快越好', '吃飯比讀書重要', '讀書要細細體會，才能真正吸收'], a: 3,
        why: '讀書要細細體會，才能真正吸收：作者用吃飯比喻讀書，狼吞虎嚥是讀得又快又多卻不理解，細嚼慢嚥是慢慢思考。「越快越好」「數量比品質重要」都和文意相反；吃飯只是用來比喻。' },
      { topic: '文意理解', q: '孔子說：「學而不思則罔，思而不學則殆。」這句話的意思最接近？', o: ['學習和思考要並重，缺一不可', '只要多讀書，不必思考', '只要多思考，不必讀書', '學習和思考都不重要'], a: 0,
        why: '學習和思考要並重，缺一不可：只讀書不思考會迷惘（罔），只空想不讀書會陷入疑惑、危險（殆）。另外兩個選項都只偏重一邊。' },
      { topic: '詞性', q: '王安石〈泊船瓜洲〉「春風又綠江南岸」中，「綠」字的用法是？', o: ['名詞，指綠色', '形容詞當動詞用，意思是「使……變綠」', '副詞，形容春風', '量詞'], a: 1,
        why: '形容詞當動詞用，意思是「使……變綠」：「綠」本來是形容詞，這裡是春風使江南岸變綠。這種詞性改變的用法叫「轉品」。' },
      { topic: '應用文', q: '朋友的新家落成，下列哪一句題辭最適合送給他？', o: ['杏林春暖', '弄璋之喜', '美輪美奐', '駕鶴西歸'], a: 2,
        why: '美輪美奐：形容房屋高大華美，用來祝賀新居落成。杏林春暖用來稱讚醫生、祝賀診所開業；弄璋之喜祝賀生男孩；駕鶴西歸用在喪事。' }
    ] },
    { id: 'eng', name: '英語', lang: 'en', books: ['CS-JH-EN-G01'], cta: { book: 'CS-JH-EN-W01', text: '會考英語的閱讀題想多練：《國中英文時事素養克漏字 50 篇全真題本》有 50 篇時事短文、共 220 題，每一題都有詳解。' }, items: [
      { topic: '字彙', q: 'It\'s raining hard outside. Don\'t forget to take your ______.', o: ['sunglasses', 'umbrella', 'swimsuit', 'fan'], a: 1,
        why: 'umbrella（雨傘）：外面在下大雨，要記得帶傘。sunglasses 是太陽眼鏡、swimsuit 是泳衣、fan 是扇子，都不合。' },
      { topic: '字彙', q: 'My little brother is afraid of the dark, so he always sleeps with the light ______.', o: ['off', 'up', 'down', 'on'], a: 3,
        why: 'on：怕黑，所以開著燈睡，with the light on 是「燈開著」；with the light off 是「燈關著」，意思相反。' },
      { topic: '文法', q: 'I ______ my homework when my mom came home last night.', o: ['was doing', 'do', 'am doing', 'have done'], a: 0,
        why: 'was doing：昨晚媽媽回家的那個時候「正在做」功課，用過去進行式 was/were + V-ing。do、am doing 是現在，have done 是現在完成式，都和 last night 不合。' },
      { topic: '文法', q: 'This bag is ______ than that one, so I will buy this one.', o: ['cheap', 'cheapest', 'cheaper', 'more cheap'], a: 2,
        why: 'cheaper：後面有 than，要用比較級。cheap 是單音節的形容詞，比較級是 cheaper，不寫成 more cheap；cheapest 是最高級。' },
      { topic: '文法', q: 'My dad stopped ______ two years ago, and now he feels much healthier.', o: ['smoke', 'smoking', 'to smoke', 'smoked'], a: 1,
        why: 'smoking：stop + V-ing 是「停止做某事」，這裡是戒菸。stop + to V 是「停下來，去做另一件事」，意思不對。' },
      { topic: '文法', q: 'This temple ______ more than 200 years ago.', o: ['was built', 'built', 'is building', 'has built'], a: 0,
        why: 'was built：廟是「被」建造的，而且是 200 多年前的事，用過去式的被動語態 was + p.p.。' },
      { topic: '文法', q: 'The girl ______ is talking to Mr. Lin is my cousin.', o: ['which', 'what', 'whose', 'who'], a: 3,
        why: 'who：先行詞 the girl 是人，在子句裡當主詞，用 who。which 用在事物；what 前面不能有先行詞；whose 後面要接名詞。' },
      { topic: '文法', q: '______ it was very cold, we still went swimming in the river.', o: ['Because', 'If', 'Although', 'So'], a: 2,
        why: 'Although：「雖然很冷，我們還是去游泳」，前後意思相反，用 Although（雖然）。Because 表示原因，If 表示條件，So 表示結果，意思都不對。' },
      { topic: '對話', q: 'A: Would you like some more cake?　B: ______ I\'m full.', o: ['No, thanks.', 'Yes, please.', 'Here you are.', 'You\'re welcome.'], a: 0,
        why: 'No, thanks.：B 說自己吃飽了（I\'m full），所以婉拒。Yes, please. 是接受；Here you are. 是拿東西給別人；You\'re welcome. 是回答別人的道謝。' },
      { topic: '對話', q: 'A: How often do you go to the library?　B: ______', o: ['For two hours.', 'Twice a week.', 'By bus.', 'Last Sunday.'], a: 1,
        why: 'Twice a week.：How often 問「多久一次」（頻率）。For two hours. 回答 how long，By bus. 回答 how，Last Sunday. 回答 when。' },
      { topic: '對話', q: 'A: I\'m sorry I\'m late.　B: ______ The movie hasn\'t started yet.', o: ['Congratulations!', 'Good luck!', 'Me too.', 'That\'s all right.'], a: 3,
        why: 'That\'s all right.：A 為遲到道歉，B 接著說電影還沒開始，表示沒關係。Congratulations! 是恭喜，Good luck! 是祝好運，Me too. 是「我也是」。' },
      { topic: '閱讀', q: 'City Library — Open Tuesday to Sunday, 9:00 a.m. to 8:00 p.m. Closed on Mondays. Students can borrow up to 5 books for two weeks. According to the notice, which of the following is true?', o: ['The library is open on Monday mornings.', 'A student can borrow six books at a time.', 'The library closes at 8:00 p.m.', 'Students can keep the books for a month.'], a: 2,
        why: 'The library closes at 8:00 p.m.：公告寫 9:00 a.m. to 8:00 p.m.，所以晚上 8 點關門。星期一休館（Closed on Mondays），學生最多借 5 本、可以借兩週，其他三個選項都和公告不合。' },
      { topic: '閱讀', q: 'Tom usually walks to school, but today he took a taxi because he got up late. Why did Tom take a taxi today?', o: ['He lives far from school.', 'He got up late.', 'It was raining.', 'He was sick.'], a: 1,
        why: 'He got up late.：句子用 because 說明原因：he got up late（他睡過頭了）。住得遠、下雨、生病，文中都沒有提到。' },
      { topic: '字彙', q: 'Kevin is very ______. He always tells funny jokes and makes everyone laugh.', o: ['humorous', 'shy', 'lazy', 'careless'], a: 0,
        why: 'humorous（幽默的）：他總是講好笑的笑話、逗大家笑。shy 害羞的、lazy 懶惰的、careless 粗心的，都和後面的句子不合。' },
      { topic: '文法', q: 'We ______ each other since we were in elementary school.', o: ['know', 'knew', 'have known', 'are knowing'], a: 2,
        why: 'have known：since + 過去的時間，表示「從那時候到現在」，用現在完成式 have + p.p.。know 是表示狀態的動詞，不用進行式 are knowing。' }
    ] },
    { id: 'math', name: '數學', books: ['CS-JH-MA-T02', 'CS-JH-MA-T01G'], items: [
      { topic: '因式分解', q: '把 x² − 5x + 6 因式分解，結果是？', o: ['(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x − 1)(x − 6)', '(x + 1)(x − 6)'], a: 1,
        why: '找兩個數：相乘是 6、相加是 −5，就是 −2 和 −3，所以是 (x − 2)(x − 3)。(x + 1)(x − 6) 展開是 x² − 5x − 6，常數項不對。' },
      { topic: '一元二次方程式', q: '方程式 x² = 4x 的解是？', o: ['x = 4', 'x = 2 或 x = −2', 'x = 2 或 x = 4', 'x = 0 或 x = 4'], a: 3,
        why: '移項成 x² − 4x = 0，提出 x 得 x(x − 4) = 0，所以 x = 0 或 x = 4。如果直接把兩邊除以 x，會漏掉 x = 0 這個解。' },
      { topic: '根式', q: '√12 + √27 = ？', o: ['√39', '3√5', '5√3', '6√3'], a: 2,
        why: '先化簡：√12 = 2√3、√27 = 3√3，同類方根相加得 5√3。注意 √a + √b 不等於 √(a + b)。' },
      { topic: '二元一次聯立方程式', q: '聯立方程式 x + y = 10、x − y = 4 的解是？', o: ['x = 7、y = 3', 'x = 3、y = 7', 'x = 6、y = 4', 'x = 8、y = 2'], a: 0,
        why: '兩式相加：2x = 14，x = 7；代回 x + y = 10，得 y = 3。可以代回 x − y = 7 − 3 = 4 驗算。' },
      { topic: '相似形', q: '兩個相似三角形的對應邊長比是 2 : 3，它們的面積比是？', o: ['2 : 3', '4 : 6', '4 : 9', '8 : 27'], a: 2,
        why: '相似圖形的面積比等於邊長比的平方：2² : 3² = 4 : 9。8 : 27 是邊長比的立方，那是相似立體的體積比。' },
      { topic: '畢氏定理', q: '直角三角形的兩股長是 6 和 8，斜邊長是多少？', o: ['2√7', '10', '14', '48'], a: 1,
        why: '畢氏定理：斜邊² = 6² + 8² = 36 + 64 = 100，所以斜邊 = 10。2√7 是誤用 8² − 6² 算出來的，14 是直接把兩股相加。' },
      { topic: '圓', q: '同一段弧所對的圓心角是 100°，這段弧所對的圓周角是幾度？', o: ['50°', '100°', '130°', '200°'], a: 0,
        why: '圓周角等於同弧所對圓心角的一半：100° ÷ 2 = 50°。' },
      { topic: '等差數列', q: '等差數列 3, 7, 11, 15, … 的第 20 項是多少？', o: ['75', '79', '80', '83'], a: 1,
        why: '首項 3、公差 4，第 n 項 = 3 + (n − 1) × 4。第 20 項 = 3 + 19 × 4 = 79。' },
      { topic: '機率', q: '同時擲兩顆公正的骰子，點數和為 7 的機率是？', o: ['1/36', '1/12', '1/6', '7/36'], a: 2,
        why: '兩顆骰子一共有 6 × 6 = 36 種結果；點數和為 7 的有 (1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1) 共 6 種，機率 = 6/36 = 1/6。' },
      { topic: '二次函數', q: '二次函數 y = 2(x − 3)² + 1 的頂點坐標是？', o: ['(−3, 1)', '(3, −1)', '(2, 1)', '(3, 1)'], a: 3,
        why: 'y = a(x − h)² + k 的頂點是 (h, k)。括號裡是 x − 3，所以 h = 3、k = 1，頂點是 (3, 1)。' },
      { topic: '一元一次方程式', q: '解方程式 3(x − 2) = x + 4，x = ？', o: ['−1', '3', '5', '10'], a: 2,
        why: '展開：3x − 6 = x + 4，移項得 2x = 10，所以 x = 5。忘了乘開會得到 3，忘了除以 2 會得到 10。代回驗算：3 × (5 − 2) = 9，5 + 4 = 9。' },
      { topic: '乘法公式', q: '(a + 3)² 展開後是？', o: ['a² + 6a + 9', 'a² + 9', 'a² + 3a + 9', 'a² + 6a + 6'], a: 0,
        why: '(a + b)² = a² + 2ab + b²，所以 (a + 3)² = a² + 2 × 3 × a + 9 = a² + 6a + 9；a² + 9 漏掉了中間的 2ab。' },
      { topic: '統計', q: '資料 3、5、7、7、8 的中位數和眾數分別是？', o: ['6 和 7', '7 和 7', '7 和 8', '6 和 5'], a: 1,
        why: '五個數由小排到大，正中間（第 3 個）是 7，所以中位數是 7；出現最多次的也是 7，所以眾數是 7。平均數才是 (3 + 5 + 7 + 7 + 8) ÷ 5 = 6。' },
      { topic: '三角形', q: '三角形的三個內角比是 1 : 2 : 3，最大的角是幾度？', o: ['30°', '45°', '60°', '90°'], a: 3,
        why: '三角形內角和是 180°，180° ÷ (1 + 2 + 3) = 30°，最大的角是 3 × 30° = 90°，所以這是直角三角形。' },
      { topic: '一次函數', q: '直線 y = 2x − 4 和 x 軸的交點坐標是？', o: ['(0, −4)', '(−2, 0)', '(4, 0)', '(2, 0)'], a: 3,
        why: '和 x 軸的交點，y 坐標是 0：0 = 2x − 4，x = 2，所以是 (2, 0)。(0, −4) 是和 y 軸的交點。' }
    ] },
    { id: 'sci', name: '自然', books: ['CS-JH-BI-G01', 'CS-JH-PC-G01'], items: [
      { topic: '生物・光合作用', q: '植物細胞進行光合作用的主要構造是？', o: ['粒線體', '細胞核', '葉綠體', '液胞'], a: 2,
        why: '葉綠體裡有葉綠素，可以吸收光能，把二氧化碳和水合成葡萄糖並放出氧氣。粒線體負責的是呼吸作用。' },
      { topic: '生物・循環系統', q: '血液中負責運送氧氣的是哪一種成分？', o: ['紅血球', '白血球', '血小板', '血漿'], a: 0,
        why: '紅血球裡的血紅素可以和氧結合，把氧氣送到全身。白血球負責防禦，血小板幫助血液凝固，血漿主要運送養分和廢物。' },
      { topic: '生物・遺傳', q: '豌豆的圓形種子（R）對皺皮種子（r）為顯性。Rr 和 Rr 交配，子代中皺皮的比例是？', o: ['0', '1/4', '1/2', '3/4'], a: 1,
        why: 'Rr × Rr 的子代基因型是 RR : Rr : rr = 1 : 2 : 1，只有 rr 是皺皮，所以佔 1/4。' },
      { topic: '生物・生態系', q: '能量在食物鏈中，從一個階層傳到下一個階層時會怎樣？', o: ['越來越多', '保持不變', '可以循環再利用', '越來越少'], a: 3,
        why: '每一個階層的生物，都會把大部分的能量用在呼吸作用、以熱的形式散失，只有一小部分傳到下一層，所以越往上越少。能量不能循環，能循環的是物質。' },
      { topic: '生物・消化', q: '澱粉在人體中最先開始被消化的地方是？', o: ['口腔', '胃', '小腸', '大腸'], a: 0,
        why: '唾液裡的澱粉酶在口腔就開始分解澱粉。蛋白質最先在胃被消化，大部分養分則在小腸消化和吸收。' },
      { topic: '理化・密度', q: '一個物體的質量是 60 公克、體積是 20 立方公分，它的密度是多少？', o: ['0.33 g/cm³', '3 g/cm³', '40 g/cm³', '1200 g/cm³'], a: 1,
        why: '密度 = 質量 ÷ 體積 = 60 ÷ 20 = 3 g/cm³。' },
      { topic: '理化・運動', q: '一輛汽車 2 小時行駛了 150 公里，它的平均速率是多少？', o: ['37.5 km/h', '75 km/h', '150 km/h', '300 km/h'], a: 1,
        why: '平均速率 = 總路程 ÷ 總時間 = 150 ÷ 2 = 75 km/h。' },
      { topic: '理化・酸鹼', q: '常溫下，下列哪一種水溶液的 pH 值最小？', o: ['食鹽水', '蒸餾水', '稀鹽酸', '氨水'], a: 2,
        why: 'pH 小於 7 是酸性，數字越小越酸。稀鹽酸是酸性；食鹽水和蒸餾水是中性（約 7）；氨水是鹼性（大於 7）。' },
      { topic: '理化・電路', q: '電阻 6 Ω 的電器接上 12 V 的電池，通過的電流是多少？', o: ['0.5 A', '2 A', '18 A', '72 A'], a: 1,
        why: '歐姆定律：電流 = 電壓 ÷ 電阻 = 12 ÷ 6 = 2 A。' },
      { topic: '理化・化學反應', q: '木炭燃燒後，剩下的灰比原來的木炭輕很多，主要的原因是？', o: ['燃燒會讓物質消失', '質量守恆定律不適用於燃燒', '產生的二氧化碳跑到空氣中', '灰的密度比較小'], a: 2,
        why: '化學反應前後總質量不變（質量守恆）。木炭和氧反應產生的二氧化碳是氣體，散到空氣中，所以剩下的灰變輕了。' },
      { topic: '生物・細胞', q: '動物細胞和植物細胞都有的構造是？', o: ['細胞壁', '葉綠體', '中央大液胞', '細胞膜'], a: 3,
        why: '細胞膜、細胞質、細胞核是動物和植物細胞都有的構造；細胞壁、葉綠體和中央大液胞是植物細胞才有的。' },
      { topic: '生物・呼吸', q: '人吸氣的時候，橫膈膜和胸腔會怎樣？', o: ['橫膈膜下降、胸腔變大', '橫膈膜上升、胸腔變小', '橫膈膜上升、胸腔變大', '橫膈膜下降、胸腔變小'], a: 0,
        why: '吸氣時，橫膈膜收縮下降、肋骨上舉，胸腔變大、肺內的壓力變小，空氣就流進肺裡；呼氣時剛好相反。' },
      { topic: '理化・物質的狀態', q: '夏天把冰水倒進杯子，杯子外面出現小水珠，主要的原因是？', o: ['冰水從杯壁滲出來', '杯子裡的水蒸發到杯子外面', '空氣中的氧氣變成了水', '空氣中的水蒸氣遇冷凝結'], a: 3,
        why: '冰水讓杯子表面變得很冰，周圍空氣中的水蒸氣遇冷凝結成小水珠；杯子裡的水不會穿過杯壁跑出來。' },
      { topic: '理化・力與運動', q: '做等速直線運動的物體，受到的合力是？', o: ['越來越大', '越來越小', '等於零', '和運動方向相反'], a: 2,
        why: '牛頓第一運動定律（慣性定律）：物體受到的合力為零時，靜止的維持靜止，運動中的維持等速直線運動。' },
      { topic: '地科・天文', q: '夏至這一天，臺灣的白天時間長短是？', o: ['一年中最長', '一年中最短', '和夜晚一樣長', '和冬至一樣長'], a: 0,
        why: '夏至時太陽直射北回歸線，北半球（包括臺灣）白天最長、夜晚最短；冬至則是白天最短。' }
    ] },
    { id: 'his', name: '歷史', books: [], items: [
      { topic: '史前文化', q: '新北市八里的十三行文化遺址出土了煉鐵的遺跡，代表當時已經進入哪一個時代？', o: ['舊石器時代', '新石器時代', '金屬器時代', '有文字記錄的歷史時代'], a: 2,
        why: '金屬器時代：十三行文化（距今約 1800～500 年前）會煉鐵，屬於金屬器時代。長濱文化是舊石器時代（打製石器），大坌坑、卑南文化是新石器時代（磨製石器）；當時臺灣還沒有文字記錄。' },
      { topic: '荷西時期', q: '十七世紀荷蘭人在大員（今臺南安平）興建、作為統治中心的城堡是？', o: ['熱蘭遮城', '聖薩爾瓦多城', '億載金城', '恆春古城'], a: 0,
        why: '熱蘭遮城：荷蘭人以大員為中心，興建熱蘭遮城（今安平古堡）。聖薩爾瓦多城是西班牙人在基隆建的；億載金城是牡丹社事件後沈葆楨建的砲臺；恆春古城也是清朝建的。' },
      { topic: '鄭氏時期', q: '1662 年，鄭成功趕走了哪一國的勢力，在臺灣建立政權？', o: ['西班牙', '日本', '英國', '荷蘭'], a: 3,
        why: '荷蘭：1661 年鄭成功率軍攻臺，1662 年荷蘭人投降離開。西班牙人在 1642 年就已經被荷蘭人趕出北臺灣。' },
      { topic: '清領時期', q: '1885 年清朝將臺灣改設為行省，第一任巡撫是誰？', o: ['沈葆楨', '劉銘傳', '丘逢甲', '鄭經'], a: 1,
        why: '劉銘傳：臺灣建省後由他擔任首任巡撫，推動鐵路、電報、郵政等建設。沈葆楨在牡丹社事件後來臺加強防務；丘逢甲參與臺灣民主國；鄭經是鄭成功的兒子。' },
      { topic: '清領時期', q: '清朝時，臺灣的移民常依照祖籍（例如漳州、泉州、客家）分成不同團體，為了爭奪土地、水源而互相攻擊，這稱為？', o: ['霧社事件', '牡丹社事件', '分類械鬥', '二二八事件'], a: 2,
        why: '分類械鬥：移民依祖籍分類，為了土地和水源互相械鬥。霧社事件發生在日治時期；牡丹社事件是日軍出兵攻打原住民部落；二二八事件發生在戰後。' },
      { topic: '開港通商', q: '1860 年代臺灣開港通商後，最重要的三項出口商品是？', o: ['稻米、香蕉、鳳梨', '鹿皮、蔗糖、硫磺', '煤、石油、鋼鐵', '茶、糖、樟腦'], a: 3,
        why: '茶、糖、樟腦：開港後北部的茶、南部的糖和山區的樟腦是三大出口品。鹿皮是荷蘭時期重要的出口品；香蕉、鳳梨到日治時期才大量外銷。' },
      { topic: '日治時期', q: '1895 年清朝在甲午戰爭戰敗，簽訂哪一個條約，把臺灣、澎湖割讓給日本？', o: ['馬關條約', '南京條約', '天津條約', '北京條約'], a: 0,
        why: '馬關條約：甲午戰爭後簽訂，割讓臺灣、澎湖給日本。南京條約是鴉片戰爭後簽的；天津條約、北京條約是英法聯軍時期簽的。' },
      { topic: '日治時期', q: '日治時期由八田與一主持興建，灌溉嘉南平原的水利工程是？', o: ['石門水庫', '嘉南大圳（烏山頭水庫）', '翡翠水庫', '曾文水庫'], a: 1,
        why: '嘉南大圳（烏山頭水庫）：1930 年完工，讓嘉南平原的稻作和甘蔗收成大增。石門、曾文、翡翠水庫都是戰後才興建的。' },
      { topic: '戰後臺灣', q: '臺灣從 1949 年開始實施、直到 1987 年才解除的是？', o: ['全民健康保險', '九年國民義務教育', '戒嚴', '總統直接民選'], a: 2,
        why: '戒嚴：1949 年 5 月宣布戒嚴，1987 年 7 月解除，期間人民的集會、結社、言論自由受到限制。全民健保 1995 年開辦，九年國教 1968 年實施，總統直接民選從 1996 年開始。' },
      { topic: '戰後臺灣', q: '1970 年代政府推動「十大建設」，下列哪一項「不是」十大建設？', o: ['臺灣高速鐵路', '中山高速公路', '北迴鐵路', '中正國際機場（今桃園國際機場）'], a: 0,
        why: '臺灣高速鐵路：高鐵 2007 年才通車，不是十大建設。中山高速公路、北迴鐵路、中正國際機場（今桃園國際機場）都是十大建設的項目。' },
      { topic: '中國史', q: '秦始皇統一中國後，為了方便治理，統一了哪些制度？', o: ['科舉、行省、紙鈔', '三省六部、均田制', '君主立憲、國會', '文字、度量衡、貨幣'], a: 3,
        why: '文字、度量衡、貨幣：秦統一文字（小篆）、度量衡和貨幣。科舉從隋朝開始，行省是元朝的制度，三省六部到隋唐才完備，君主立憲是近代的制度。' },
      { topic: '中國史', q: '中國的四大發明中，北宋畢昇發明的是哪一項？', o: ['造紙術', '活字印刷術', '指南針', '火藥'], a: 1,
        why: '活字印刷術：畢昇用膠泥製作活字，記載在沈括的《夢溪筆談》。造紙術是東漢蔡倫改良推廣的。' },
      { topic: '東亞史', q: '十九世紀後期，日本推動改革、學習西方，迅速走向現代化，稱為？', o: ['大化革新', '戊戌變法', '明治維新', '自強運動'], a: 2,
        why: '明治維新：1868 年起日本廢藩置縣、學習西方的制度和技術。大化革新是七世紀日本學習唐朝；戊戌變法、自強運動是清朝的改革。' },
      { topic: '世界史', q: '十五世紀末起，歐洲人紛紛遠洋航行、尋找通往亞洲的新航路，這個時代稱為？', o: ['文藝復興', '工業革命', '冷戰時期', '大航海時代'], a: 3,
        why: '大航海時代：又叫地理大發現，例如哥倫布抵達美洲、麥哲倫船隊環繞地球一周。文藝復興是文化運動；工業革命從十八世紀的英國開始；冷戰是二次世界大戰後美國和蘇聯的對立。' },
      { topic: '世界史', q: '工業革命最早在哪一個國家發生？', o: ['英國', '法國', '美國', '德國'], a: 0,
        why: '英國：十八世紀英國開始用機器生產，瓦特改良蒸汽機後工廠大量出現，再擴散到歐美各國。' }
    ] },
    { id: 'geo', name: '地理', books: ['CS-JH-GE-G01'], items: [
      { topic: '臺灣・季風', q: '臺灣冬季的季風主要從哪一個方向吹來？', o: ['東北', '西南', '東南', '西北'], a: 0,
        why: '臺灣冬季吹東北季風、夏季吹西南季風。東北季風讓北部和東北部（例如基隆、宜蘭）冬天比較多雨。' },
      { topic: '臺灣・位置', q: '北回歸線（約北緯 23.5 度）通過下列哪一個縣市？', o: ['臺北市', '新竹縣', '嘉義縣', '屏東縣'], a: 2,
        why: '北回歸線經過嘉義縣，水上鄉有北回歸線標誌；東邊的花蓮縣瑞穗鄉也有一座。臺北、新竹在它的北邊，屏東在它的南邊。' },
      { topic: '臺灣・河川', q: '臺灣的河川普遍有什麼特色？', o: ['河道長、流速慢', '全年流量都很穩定', '大多數向東流入太平洋', '河短流急，豐水期和枯水期的流量差很多'], a: 3,
        why: '臺灣島嶼窄、中央山脈高，河川又短又陡；雨量集中在夏季的梅雨和颱風，所以流量的季節變化很大。主要河川大多向西流入臺灣海峽。' },
      { topic: '世界・時區', q: '臺灣是 UTC+8，英國倫敦在冬季是 UTC+0。臺灣晚上 8 點時，倫敦是幾點？', o: ['當天上午 4 點', '當天中午 12 點', '當天下午 4 點', '隔天凌晨 4 點'], a: 1,
        why: '兩地相差 8 小時，倫敦比臺灣晚：晚上 8 點（20 點）減 8 小時，是當天中午 12 點。' },
      { topic: '地圖・等高線', q: '地形圖上等高線越密集的地方，代表那裡的坡度？', o: ['越陡', '越緩', '海拔越高', '海拔越低'], a: 0,
        why: '等高線越密，表示走一小段水平距離就上升很多高度，坡度越陡；等高線稀疏的地方坡度比較緩。' },
      { topic: '臺灣・氣候', q: '除了颱風之外，臺灣夏季的雨主要來自哪裡？', o: ['東北季風帶來的地形雨', '寒流帶來的雨', '焚風', '梅雨鋒面和午後雷陣雨'], a: 3,
        why: '臺灣夏季的雨主要來自 5、6 月的梅雨鋒面、夏天午後的雷陣雨（對流雨），以及颱風。東北季風帶來的是冬季北部和東北部的雨。' },
      { topic: '臺灣・地形', q: '臺灣西部的平原（例如嘉南平原）主要是怎麼形成的？', o: ['火山噴發', '冰河侵蝕', '河川沖積', '珊瑚礁堆積'], a: 2,
        why: '西部平原是河川從山區帶下大量泥沙，堆積而成的沖積平原；嘉南平原是臺灣面積最大的平原。' },
      { topic: '世界・氣候', q: '赤道附近終年高溫多雨，屬於哪一種氣候？', o: ['沙漠氣候', '熱帶雨林氣候', '地中海型氣候', '溫帶海洋性氣候'], a: 1,
        why: '赤道附近太陽照射強、終年高溫，空氣受熱上升形成對流雨，所以全年都多雨，這就是熱帶雨林氣候。' },
      { topic: '世界・氣候', q: '地中海型氣候的降雨有什麼特色？', o: ['夏雨冬乾', '夏乾冬雨', '全年多雨', '全年乾燥'], a: 1,
        why: '夏季受副熱帶高壓籠罩，乾燥炎熱；冬季受西風帶影響，溫和多雨，所以是夏乾冬雨。這種氣候適合種葡萄、橄欖等耐旱的作物。' },
      { topic: '地圖・比例尺', q: '比例尺 1 : 50,000 的地圖上，兩地相距 4 公分，實際距離是多少？', o: ['200 公尺', '2 公里', '20 公里', '200 公里'], a: 1,
        why: '4 公分 × 50,000 = 200,000 公分 = 2,000 公尺 = 2 公里。' },
      { topic: '臺灣・人口', q: '臺灣人口最多的直轄市是？', o: ['臺北市', '臺中市', '高雄市', '新北市'], a: 3,
        why: '新北市人口約 400 萬，是全臺灣人口最多的直轄市，第二多的是臺中市。' },
      { topic: '世界・經緯度', q: '經度 0 度的本初子午線通過哪一個城市？', o: ['倫敦', '巴黎', '紐約', '東京'], a: 0,
        why: '本初子午線通過英國倫敦的格林威治天文臺，是經度 0 度，也是東經和西經的分界。' },
      { topic: '臺灣・產業', q: '新竹科學園區主要發展哪一類產業？', o: ['石化工業', '紡織業', '半導體與電子資訊業', '鋼鐵業'], a: 2,
        why: '新竹科學園區 1980 年設立，是臺灣第一個科學園區，以半導體、電腦和通訊等高科技產業為主。' },
      { topic: '世界・海洋', q: '世界上面積最大的海洋是？', o: ['太平洋', '大西洋', '印度洋', '北冰洋'], a: 0,
        why: '太平洋是面積最大的海洋，將近占全球海洋面積的一半；臺灣的東邊就是太平洋。' },
      { topic: '臺灣・地形', q: '臺灣最高的山是？', o: ['合歡山', '雪山', '阿里山', '玉山'], a: 3,
        why: '玉山主峰海拔約 3,952 公尺，是臺灣最高峰；第二高的是雪山，約 3,886 公尺。' }
    ] },
    { id: 'civ', name: '公民', books: [], items: [
      { topic: '機會成本', q: '小明週末下午可以去打工賺 800 元、在家睡午覺，或去圖書館讀書。他最後選擇去圖書館。如果打工是他放棄的選項中價值最高的，他去圖書館的機會成本是？', o: ['在家睡午覺', '圖書館的書', '沒有機會成本，因為圖書館免費', '打工可以賺的 800 元'], a: 3,
        why: '打工可以賺的 800 元：機會成本是做選擇時，放棄的選項中價值最高的那一個。圖書館雖然免費，但他放棄了打工的收入，所以還是有機會成本。' },
      { topic: '供給與需求', q: '颱風過後蔬菜產量大減，如果大家買菜的需求沒有改變，菜價通常會？', o: ['下跌', '上漲', '不變', '先跌後漲'], a: 1,
        why: '上漲：供給減少、需求不變，想買的人比能賣的菜多，價格就會上漲。' },
      { topic: '貨幣', q: '以物易物（用東西直接交換東西）最大的困難是什麼？', o: ['雙方剛好都想要對方的東西，才能交換成功', '東西的價格太便宜', '交換時要繳很多稅', '一定要有政府在場'], a: 0,
        why: '雙方剛好都想要對方的東西，才能交換成功：例如你想用雞蛋換魚，對方剛好想要雞蛋才換得成，很不方便。貨幣當作交易的媒介，就解決了這個問題。' },
      { topic: '消費者保護', q: '依照消費者保護法，在網路上購買的商品，收到後幾天內可以不說明理由退貨（部分商品例外）？', o: ['3 天', '5 天', '7 天', '30 天'], a: 2,
        why: '7 天：網路購物屬於「通訊交易」，收到商品後 7 天內可以退貨，不用說明理由、也不用負擔費用（常被叫做七天鑑賞期，其實是猶豫期）。生鮮食品、客製化商品等可以例外。' },
      { topic: '中央政府', q: '我國中央政府中，負責審議通過法律案和預算案的機關是？', o: ['行政院', '司法院', '考試院', '立法院'], a: 3,
        why: '立法院：立法院是國家最高立法機關，議決法律案、預算案。行政院負責執行政策；司法院負責審判；考試院負責國家考試和公務人員的任用制度。' },
      { topic: '民主參與', q: '人民對選出來的民意代表不滿意，可以依法在他任期中投票讓他去職，這是哪一種權利？', o: ['罷免', '選舉', '創制', '複決'], a: 0,
        why: '罷免：讓選出來的人在任期中去職。選舉是選出代表；創制是人民提出法律案；複決是人民投票決定法律案要不要通過。' },
      { topic: '地方自治', q: '依照地方制度法，直轄市長、縣（市）長是怎麼產生的？', o: ['由總統任命', '由當地居民直接選舉', '由行政院長任命', '由立法院選出'], a: 1,
        why: '由當地居民直接選舉：直轄市長、縣（市）長由當地居民依法選舉產生，任期 4 年。' },
      { topic: '法律位階', q: '憲法、法律、命令三者，效力由高到低的排列是？', o: ['法律＞憲法＞命令', '命令＞法律＞憲法', '憲法＞法律＞命令', '憲法＞命令＞法律'], a: 2,
        why: '憲法＞法律＞命令：憲法是國家的根本大法，法律不能牴觸憲法，命令不能牴觸憲法或法律，牴觸的無效。' },
      { topic: '民法', q: '小華打破了鄰居的窗戶，鄰居要求他賠償修理費。這是依據哪一種法律？', o: ['刑法', '行政法', '憲法', '民法'], a: 3,
        why: '民法：損害賠償是私人之間的權利義務問題，屬於民法（侵權行為）。刑法處理犯罪和刑罰；行政法處理人民和政府機關之間的關係，例如違規罰款。' },
      { topic: '行政法', q: '機車騎士沒有戴安全帽，被警察開罰單，這屬於哪一種責任？', o: ['民事責任', '行政責任（行政罰）', '刑事責任', '沒有任何責任'], a: 1,
        why: '行政責任（行政罰）：違反道路交通管理處罰條例，由警察開罰單、繳罰鍰，是行政罰；這不是犯罪，所以沒有刑事責任。' },
      { topic: '刑法', q: '依照刑法規定，未滿幾歲的人的行為「不罰」？', o: ['14 歲', '16 歲', '18 歲', '20 歲'], a: 0,
        why: '14 歲：刑法規定未滿 14 歲的人的行為不罰；14 歲以上未滿 18 歲的人，可以減輕刑罰。12 歲以上未滿 18 歲的少年觸法，由少年法院依少年事件處理法處理。' },
      { topic: '性別平等', q: '某校規定「只有男生可以擔任班長」，這項規定違反了什麼原則？', o: ['比例原則', '罪刑法定主義', '性別平等', '一事不再理'], a: 2,
        why: '性別平等：用性別限制擔任幹部的機會，是性別歧視，違反性別平等教育法。比例原則是政府限制人民權利時要適當、必要；罪刑法定是犯罪和刑罰都要有法律明文規定；一事不再理是同一件案子不能重複審判。' },
      { topic: '人權保障', q: '人民可以表達意見、發表言論，這是憲法保障的哪一類權利？', o: ['平等權', '自由權', '受益權', '參政權'], a: 1,
        why: '自由權：憲法第 11 條保障人民的言論、講學、著作和出版自由。受教育、請願、訴訟屬於受益權；選舉、罷免屬於參政權；平等權是不分男女、宗教、種族、階級、黨派，在法律上一律平等。' },
      { topic: '金融', q: '使用信用卡付款，其實是怎麼一回事？', o: ['直接從自己的存款中扣錢', '政府幫忙付錢', '商店免費送給你', '先由發卡銀行代墊，之後要還錢'], a: 3,
        why: '先由發卡銀行代墊，之後要還錢：信用卡是銀行先替你付款，你要在繳款期限前還錢；沒有全部還清，就要付很高的循環利息。直接從存款扣錢的是金融卡（簽帳金融卡）。' },
      { topic: '權利救濟', q: '人民認為政府機關的行政處分不合法、讓自己的權益受損，可以向原處分機關的上級機關提起？', o: ['訴願', '上訴', '告訴', '調解'], a: 0,
        why: '訴願：對行政處分不服，先提起訴願；對訴願的結果還是不服，再提起行政訴訟。上訴是對法院的判決不服；告訴是犯罪被害人向檢察官或警察申告犯罪；調解是用協商解決糾紛。' }
    ] }
  ],
};
