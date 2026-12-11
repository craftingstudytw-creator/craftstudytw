/* ╔═══════════════════════════════════════════════════════════════════╗
   ║  琢學堂｜CraftStudy 官網 ─ 設定區（日常維護只需要改這一區）          ║
   ╠═══════════════════════════════════════════════════════════════════╣
   ║  改法：只改「單引號 '…' 裡面的文字」或數字。                         ║
   ║  每一行最後的逗號、引號、大括號 { } 與中括號 [ ] 都不要刪掉。        ║
   ║  改完存檔 → 上傳到 GitHub（或請 Claude 更新）約 1 分鐘後生效。        ║
   ╚═══════════════════════════════════════════════════════════════════╝ */

const SITE_CONFIG = {
  // ① 網站正式網址（團購文案、分享試閱連結會用到）
  siteUrl: 'https://craftstudytw.com/',

  // ② 外部通路網址：把 '' 換成你的真實連結（整串貼上，要以 https:// 開頭）
  //    還沒填的通路，訪客點了會看到「即將開放，歡迎先來信洽詢」，網站不會壞掉。
  shopeeUrl: 'https://shopee.tw/shop/338019070',   // 蝦皮官方賣場首頁（12-04 設定；你給的分享短網址 https://tw.shp.ee/xctaZa9k 就是開到這裡）
  lineUrl: 'https://lin.ee/YVtuo3W',     // 官方 LINE 加好友連結（12-04 設定）　例：'https://lin.ee/AbCdEfG'
  lineId: '@347pvdvk',      // 官方 LINE ID（選填，會顯示在頁尾）　例：'@craftstudy'
  portalyUrl: 'https://portaly.cc/craftingstudy',  // Portaly 電子檔館（12-04 使用者確認）
  myshipUrl: 'https://myship.7-11.com.tw/general/detail/GM2612040661489',   // 7-11 賣貨便賣場（12-04 設定）（選填；團購通常由 LINE 確認後另開專屬連結）

  // ③ 聯絡信箱
  email: 'craftingstudytw@gmail.com',

  // ④ Logo：留空 '' = 使用網站內建的琢學堂徽章（就是你講義上那一枚）。
  //    想換圖：把新圖檔（例如 logo.png）放進同一個資料夾，再把這裡改成 'logo.png'
  logoImage: '',

  // ⑤ 首頁考試倒數：日期公布或改期時，改 start（第一天）和 end（最後一天），寫法 '西元年-月-日'。
  //    estimated: true 會在旁邊標「預估」；正式日期公布後改成 false。考完會自動不顯示。
  //    不想顯示某一項：在那一行最前面加上 //。
  exams: [
    { name: '學測', year: '116', start: '2027-01-22', end: '2027-01-24', estimated: false },  // 大考中心已公告：116/1/22（五）～1/24（日）
    { name: '會考', year: '116', start: '2027-05-15', end: '2027-05-16', estimated: false },  // 116/5/15（六）～5/16（日）
  ],

  // ⑥ 上架前的預估時間：書都還是 '即將上架' 時，首頁、書目、價格、常見問題會寫「預估 12 月下旬上架」。
  //    時間改了就改這裡（例如 '1 月上旬'）；寫 '' 就只寫「即將上架」。書在蝦皮上架後（status 改 '現貨'）不會顯示。
  launchEta: '12 月下旬',
};


/* ─────────────────────────────────────────────────────────────────────
   商品目錄 PRODUCTS：一個 { … } 就是一本書，由上到下依序顯示。

   ▸ 上架新書：複製任一本書從 { 到 }, 的整段，貼在你想要的位置，再改內容。
   ▸ 改價格：改 price（售價）與 priceOriginal（劃線原價，沒有就寫 null）。
     price 寫 null 的話，卡片會顯示「價格請見蝦皮賣場」，按鈕照樣能用。
   ▸ 暫時下架：把 show 改成 false（資料會保留，之後改回 true 就重新出現）。
   ▸ 籌備中 → 開賣：status 改成 '現貨'、填上 price、buy 改成 'shopee'。

   欄位說明：
     show          true 顯示；false 隱藏
     sku           書號（CS-階段-科目-書種編號）
     title         完整書名
     category      分類：'EL' 國小｜'JH' 國中｜'MS' 國高中｜'SH' 高中｜'UNI' 大學｜'EXAM' 語言檢定
     stageLabel    卡片上的分類文字
     subject       科目
     format        'print' 實體書｜'pdf' 電子檔｜'bundle' 套組｜'merch' 選物
     status        書的狀態（卡片左上角的小字）：
                     '即將上架' 書還在製作、蝦皮還沒上架：留在書目、可以試閱，價格顯示「預計售價」，按鈕變成「上架通知我」（加官方 LINE；沒設定 LINE 時改成寄信）
                     '現貨'     已經在蝦皮上架：按鈕是「前往蝦皮購買」（上架時把 '即將上架' 改成 '現貨' 就好）
                     '預購'     蝦皮開放預購：按鈕是「前往蝦皮預購」
                     '籌備中'   還在規劃：只出現在「出版預告」列表
                   所有書都是 '即將上架' 時，頂部按鈕、手機選單、首頁文字、常見問題也會自動改成「即將上架」的說法
     points        一兩句介紹
     facts         規格表：[ ['項目', '內容'], … ]
     priceOriginal 劃線原價；沒有就寫 null
     price         售價；還沒定價寫 null
     buy           按鈕導向：'shopee' 蝦皮｜'portaly' Portaly｜'line' 預約通知
     buyUrl        這本書的蝦皮商品頁連結（選填；留空就用上面設定的賣場首頁）
     preview       true = 開放「免費試閱」（試閱內容在檔案下方 SAMPLE_PAGES）
     cover         書封模擬圖：en 英文副標、lines 書封上的書名、band 書腰文字、motif 底紋
   ───────────────────────────────────────────────────────────────────── */

const PRODUCTS = [
  // ── 國小 ─────────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-EL-EN-V01',
    title: '國小必背單字總整理',
    category: 'EL', stageLabel: '國小', subject: '英文單字',
    format: 'print', status: '即將上架',
    points: '先學自然發音 8 個規則，再用 10 個生活主題背 120 個必備單字。每個字都有發音切分、常用短語和用法提醒。',
    facts: [['適用', '國小學生'], ['內容', '自然發音 8 規則・10 主題 120 字'], ['附錄', '15 組易混淆字・40 個高頻小字'], ['規格', 'A4 黑白膠裝・約 15 頁']],
    priceOriginal: null, price: null,
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Elementary English Vocabulary', lines: ['國小必背', '單字總整理'], band: '自然發音・120 個必備單字', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EL-EN-W01',
    title: '國小英文知識素養特訓｜克漏字 50 篇全真題本',
    category: 'EL', stageLabel: '國小', subject: '英文閱讀',
    format: 'print', status: '即將上架',
    points: '動物、美食、校園、自然、太空五個主題，50 篇知識短文共 220 題。每單元先看文法小抄再作答，書末有每一題的白話詳解。',
    facts: [['適用', '國小中高年級'], ['內容', '50 篇知識短文・共 220 題'], ['題型', '三選一・小小博士挑戰題'], ['規格', 'A4 黑白膠裝・48 頁・附詳解']],
    priceOriginal: null, price: null,
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Elementary English Cloze', lines: ['國小英文知識素養', '克漏字 50 篇全真題本'], band: '50 篇・220 題・白話詳解', motif: 'dots' },
  },

  // ── 國中 ─────────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-JH-EN-W01',
    title: '國中英文時事素養克漏字 50 篇全真題本',
    category: 'JH', stageLabel: '國中會考', subject: '英文閱讀',
    format: 'print', status: '即將上架',
    points: '50 篇原創時事短文，共 220 題，每個單元最後有 4 題比較難的挑戰題。書末附每一題的詳解和錯題訂正表。',
    facts: [['適用', '國中七～九年級・會考'], ['內容', '50 篇時事短文・共 220 題'], ['題型', '四選一・A++ 挑戰題'], ['規格', 'A4 黑白膠裝・約 40 頁・附詳解']],
    priceOriginal: 380, price: 349,
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Junior High English Cloze', lines: ['國中英文時事素養', '克漏字 50 篇全真題本'], band: '全 220 題・逐題詳解', motif: 'lines' },
  },

  // ── 國高中 ───────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-MS-EN-T01',
    title: '國高中英文寫作分級實戰講義',
    category: 'MS', stageLabel: '國中～高中', subject: '英文寫作',
    format: 'print', status: '即將上架',
    points: '社會議題、個人經驗、書信、圖表四種題型，共 16 個單元。同一個題目寫成國中、高中、進階三個程度的範文，一看就知道差在哪裡。',
    facts: [['適用', '國中段考～高中學測'], ['內容', '4 種題型・16 個單元'], ['特色', '每題都有三個程度的範文'], ['規格', 'A4 黑白膠裝・約 70 頁']],
    priceOriginal: 399, price: 359,
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Graded English Writing', lines: ['國高中英文', '寫作分級實戰講義'], band: '16 單元・三級範文對照', motif: 'lines' },
  },

  // ── 套組（不顯示在書目，用在「價格與團購」的套組方案）──────────
  {
    show: false,
    sku: 'CS-JH-EN-B01',
    title: '國中英文雙冊套組（克漏字＋寫作）',
    category: 'JH', stageLabel: '國中', subject: '英文',
    format: 'bundle', status: '即將上架',
    points: '克漏字題本加寫作講義，一起買比分開買便宜。',
    priceOriginal: 779, price: 669,
    buy: 'shopee', buyUrl: '',
    preview: true,
    includes: ['CS-JH-EN-W01', 'CS-MS-EN-T01'],
    cover: { en: 'English Set', lines: ['國中英文', '雙冊套組'], band: '克漏字＋寫作', motif: 'lines' },
  },

  // ── 出版預告（籌備中，會以精簡列表顯示）────────────────────────
  //    依「電子書」筆記本 12/4 的素材盤點整理，順序＝預計上架先後。
  //    上架那天：status 改成 '現貨'，buy 改成通路（'shopee'／'portaly'／'myship'），填 buyUrl 和 price；
  //    有 3 頁試閱的話，preview 改 true 並在 pages.js 加試閱頁。
  {
    show: true,
    sku: 'CS-UN-CS-G01', title: '系統程式終極聖經（期中／期末全書）',
    category: 'UNI', stageLabel: '大學專業', subject: '資工',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',   // 預計 Portaly
    points: 'SIC 與 SIC/XE 架構、nixbpe 位移手算、Two-Pass Assembler 和 Object Program，期中期末前複習用。',
    facts: [['適用', '大學資工必修'], ['內容', 'SIC/XE・組譯器・Loader'], ['規格', 'PDF 電子檔']],
    priceOriginal: null, price: 250, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'System Programming', lines: ['系統程式', '終極聖經'], band: '期中／期末全書', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-SH-EN-G01', title: '學測英文終極秒殺聖經',
    category: 'SH', stageLabel: '高中學測', subject: '英文',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',   // 預計 Portaly
    points: '學測英文考前衝刺，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'GSAT English', lines: ['學測英文', '終極秒殺聖經'], band: '籌備中', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-SH-EN-W01', title: '高中英文中譯英 50 篇全真範例與超詳細解析',
    category: 'SH', stageLabel: '高中學測', subject: '英文',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',   // 預計 Portaly
    points: '50 篇學測風格的中譯英，每一句都有「穩健寫法」和「進階寫法」兩個版本，附解析。',
    facts: [['適用', '高中學測'], ['內容', '50 篇中譯英・雙版本範例'], ['規格', 'PDF 電子檔']],
    priceOriginal: null, price: 199, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'GSAT Translation', lines: ['高中英文中譯英', '50 篇全真範例'], band: '雙版本範例・解析', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-JH-BI-G01', title: '國中生物終極滿分聖經（上冊）',
    category: 'JH', stageLabel: '國中會考', subject: '生物',
    format: 'print', status: '籌備中', spec: 'A4 黑白膠裝／PDF 電子檔',
    points: '國中生物上冊重點整理，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Junior High Biology', lines: ['國中生物', '終極滿分聖經（上）'], band: '籌備中', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-JH-MA-T02', title: '國中會考數學｜全代數一冊通',
    category: 'JH', stageLabel: '國中會考', subject: '數學',
    format: 'print', status: '籌備中', spec: '實體本／電子檔・零幾何純算式',
    points: '只收代數，不用畫圖，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Junior High Algebra', lines: ['國中會考數學', '全代數一冊通'], band: '籌備中', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-JH-MA-T01G', title: '國中會考數學－相似形與圓 終極重點聖經',
    category: 'JH', stageLabel: '國中會考', subject: '數學',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',
    points: '相似形與圓的重點整理，含 46 張表格、11 張幾何圖。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Similarity & Circles', lines: ['國中會考數學', '相似形與圓'], band: '籌備中', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-JH-EN-G01', title: '國中會考英文終極滿分大禮包',
    category: 'JH', stageLabel: '國中會考', subject: '英文',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',
    points: '會考英文總複習，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'English Complete Guide', lines: ['國中會考英文', '終極滿分大禮包'], band: '籌備中', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-JH-GE-G01', title: '國中會考地理終極滿分大禮包',
    category: 'JH', stageLabel: '國中會考', subject: '地理',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',
    points: '會考地理重點整理，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Junior High Geography', lines: ['國中會考地理', '終極滿分大禮包'], band: '籌備中', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-JH-PC-G01', title: '國中理化雙語全範圍終極聖經',
    category: 'JH', stageLabel: '國中會考', subject: '理化',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔・可分冊',
    points: '國中理化全範圍重點，中英雙語對照編排。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Bilingual Physics & Chemistry', lines: ['國中理化雙語', '全範圍終極聖經'], band: '籌備中', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-EX-EN-G01', title: '全民英檢初級終極通關聖經',
    category: 'EXAM', stageLabel: '語言檢定', subject: '英文',
    format: 'pdf', status: '籌備中', spec: '電子檔／實體本',
    points: '初試聽讀、複試寫說 9 大單元，36 張整理表。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'GEPT Elementary', lines: ['全民英檢初級', '終極通關聖經'], band: '籌備中', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EX-EN-G02', title: '商用英文與多益 990 滿分聖經',
    category: 'EXAM', stageLabel: '語言檢定', subject: '英文',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',   // 預計 Portaly，之後也可上 Readmoo／Kobo
    points: '商務情境搭配詞、書信改寫與多益題型拆解。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Business English & TOEIC', lines: ['商用英文與', '多益 990 滿分聖經'], band: '籌備中', motif: 'dots' },
  },

  // ── 暫時不顯示（之後要放上網站，把 show 改成 true）──────────────
  {
    show: false,   // 12/4 盤點：只有 Word 需求草稿，可能併入克漏字 50 篇合訂本
    sku: 'CS-JH-EN-W02', title: '750 題國中核心單字測驗題本',
    category: 'JH', stageLabel: '國中會考', subject: '英文單字',
    format: 'print', status: '籌備中', spec: 'A4 實體本',
    points: '以題代背，用 750 題把國中核心單字練熟。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Core Vocabulary 750', lines: ['750 題國中', '核心單字測驗題本'], band: '籌備中', motif: 'lines' },
  },
];
