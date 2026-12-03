/* ==========================================================================
   免費練習區的題目資料（單字卡、聽音辨字、克漏字挑戰）
   ▸ 單字卡：每個字的格式是
     [單字, 發音切分（[ ] 內是畫底線的發音重點）, 詞性, 中文, 常用短語, 短語中文, 用法重點]
   ▸ 想換題目，照同樣格式改這個檔案就好，網站會自動更新。
   ========================================================================== */
const PLAY_DATA = {
  // 單字卡：取自《國小必背單字總整理》其中 3 個單元（全書 10 單元 120 字）
  book: 'CS-EL-EN-V01',
  units: [
    { id: 'u01', unit: "UNIT 01", title: "校園與教室", words: [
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
    { id: 'u03', unit: "UNIT 03", title: "食物與飲料", words: [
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
    { id: 'u04', unit: "UNIT 04", title: "動物", words: [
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
    ] }
  ],

  // 聽音辨字：取自附錄一「易混淆單字對照」（同音字 right/write、see/sea、sun/son、hear/here 聽不出差別，不放進來）
  pairs: [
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
    ['hungry', '飢餓的', 'angry', '生氣的', 'hungry 字首多一個 h；母音 u（/ʌ/）vs. a（/æ/）'],
  ],

  // 克漏字挑戰：取自兩本克漏字題本 Unit 1 的第 1 篇與挑戰題（answer 填 0 = A、1 = B、2 = C、3 = D）
  cloze: [
    {
      id: 'el',
      label: '國小',
      book: 'CS-EL-EN-W01',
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
      id: 'jh',
      label: '國中',
      book: 'CS-JH-EN-W01',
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
  ],
};
