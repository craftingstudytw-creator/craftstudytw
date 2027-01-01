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

  // ④-2 免費試閱：false = 整個網站不放試閱（12/28 關閉：書會一直改版，試閱頁跟不上）。
  //     關掉時：書封、書牆不能點開試閱，「翻開來看看」那一區和所有「試閱 3 頁」的按鈕、文字都不出現，點書牆的書會跳到書目裡那一本。
  //     想再打開改成 true 就好（每本書的試閱頁還留在 pages.js、gpages.js，但要先換成最新版的內頁）。
  previewOn: false,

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

  // ⑦ 優惠活動（目前沒有活動，全部照原價）
  //    期間內，網站上所有標價自動打折，原價劃線；結束後自動恢復原價。
  //    rate：1 = 沒有優惠；之後要辦，例如 0.9 = 9 折。start／end：'西元年-月-日'，用台灣日期，頭尾兩天都算。
  //    開始前 60 天內，首頁和「價格與團購」會先預告 teaser 這句話。
  //    ⚠ 蝦皮、Portaly、賣貨便的價格要在各自的後台設定同樣的折扣，網站只負責顯示。
  promo: {
    name: '優惠活動',
    rate: 1,
    start: '',
    end: '',
    teaser: '',
  },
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
     category      分類：'EL' 國小｜'JH' 國中｜'MS' 國高中｜'SH' 高中｜'UNI' 大學｜'EXAM' 語言檢定｜'CERT' 檢定與理財｜'ZH' 外國人學中文
     stageLabel    卡片上的分類文字
     subject       科目
     format        'print' 實體書｜'pdf' 電子檔｜'bundle' 套組｜'merch' 選物｜'series' 系列（一筆代表很多冊，見下方「國中英文文法專題」）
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
     paperPrice    紙本暫停販售時，把原本的紙本售價記在這裡（網站不會顯示）。12/19 起全站只賣電子檔。
                   要恢復紙本：format 改回 'print'、price 改成紙本售價、另外填 ebookPrice: 199；有任何一本紙本時，
                   團購、套組、貨到付款、運送這些內容會自動出現。
     ebookPrice    這本書另外賣的 PDF 電子檔價格（選填，v47）：填了卡片上會多一行「電子檔 NT$…」和「買電子檔」按鈕（Portaly）
     ebookUrl      電子檔在 Portaly 的商品頁連結（選填；留空就用 Portaly 電子檔館首頁）
     preview       true = 開放「免費試閱」（試閱內容在檔案下方 SAMPLE_PAGES）
     cover         書封模擬圖：en 英文副標、lines 書封上的書名、band 書腰文字、motif 底紋
                   img（選填）真正的書封圖，填了就用這張，例：'b/cs-el-cs-g01/cover.webp'
     （系列才有）volumes  每一冊一行：[冊號, 主題, 關鍵字, 適用年級, 分類, 這一冊講什麼]；冊數、冊號範圍會自動算
     （系列才有）priceRange  還沒定價時的預計價格範圍 [最低, 最高]，顯示「預計每冊 NT$ 50～100」；定價後改填 price（每冊）
   ───────────────────────────────────────────────────────────────────── */

const PRODUCTS = [
  // ── 國小 ─────────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-EL-EN-V01',
    title: '國小必背單字總整理',
    category: 'EL', stageLabel: '國小', subject: '英文單字',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '先學自然發音 8 個規則，再用 10 個生活主題背 120 個必備單字。每個字都有發音切分、常用短語和用法提醒。',
    facts: [['適用', '國小學生'], ['內容', '自然發音 8 規則・10 主題 120 字'], ['附錄', '15 組易混淆字・40 個高頻小字'], ['規格', 'PDF 電子檔・A4 黑白・16 頁']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 129,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Elementary English Vocabulary', lines: ['國小必背', '單字總整理'], band: '自然發音・120 個必備單字', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EL-EN-W01',
    title: '國小英文知識素養特訓｜克漏字 50 篇',
    category: 'EL', stageLabel: '國小', subject: '英文閱讀',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '動物、美食、校園、自然、太空五個主題，50 篇知識短文共 220 題。每單元先看文法小抄再作答，書末有每一題的白話詳解。',
    facts: [['適用', '國小中高年級'], ['內容', '50 篇知識短文・共 220 題'], ['題型', '三選一・小小博士挑戰題'], ['規格', 'PDF 電子檔・A4 黑白・48 頁・附詳解']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 299,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Elementary English Cloze', lines: ['國小英文知識素養', '克漏字 50 篇'], band: '50 篇・220 題・白話詳解', motif: 'dots' },
  },

  // ── 國中 ─────────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-JH-EN-W01',
    title: '國中英文時事素養克漏字 50 篇',
    category: 'JH', stageLabel: '國中會考', subject: '英文閱讀',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '50 篇原創時事短文，共 220 題，每個單元最後有 4 題比較難的挑戰題。書末附每一題的詳解和錯題訂正表。',
    facts: [['適用', '國中七～九年級・會考'], ['內容', '50 篇時事短文・共 220 題'], ['題型', '四選一・A++ 挑戰題'], ['規格', 'PDF 電子檔・A4 黑白・44 頁・附詳解']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 349,   // 紙本暫停（紙本售價，原價 380）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Junior High English Cloze', lines: ['國中英文時事素養', '克漏字 50 篇'], band: '50 篇・220 題・逐題詳解', motif: 'lines' },
  },

  // ── 國高中 ───────────────────────────────────────────────────
  {
    show: true,
    sku: 'CS-MS-EN-T01',
    title: '國高中英文寫作分級實戰講義',
    category: 'MS', stageLabel: '國中～高中', subject: '英文寫作',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '社會議題、個人經驗、書信、圖表四種題型，共 16 個單元。同一個題目寫成國中、高中、進階三個程度的範文，一看就知道差在哪裡。',
    facts: [['適用', '國中段考～高中學測'], ['內容', '4 種題型・16 個單元'], ['特色', '每題都有三個程度的範文'], ['規格', 'PDF 電子檔・A4 黑白・約 70 頁']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 359,   // 紙本暫停（紙本售價，原價 399）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/47423403238',   // 12/20 蝦皮商品 ID 47423403238
    preview: true,
    cover: { en: 'Graded English Writing', lines: ['國高中英文', '寫作分級實戰講義'], band: '16 單元・三級範文對照', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-MS-CH-G01',   // 12/21 使用者交付草稿，查證後重寫；預計 12/25（五）蝦皮上架
    title: '國文《三國》重點專題',
    category: 'MS', stageLabel: '國中～高中', subject: '國文',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '分清楚陳壽《三國志》和羅貫中《三國演義》，每個典故都標出出自正史還是小說。整理時間軸與官渡、赤壁、夷陵三大戰役，蜀漢、曹魏、東吳人物典故，〈出師表〉逐句字詞，曹操、杜甫、陸游、蘇軾、杜牧、辛棄疾的詠三國詩詞，以及成語 40 則、歇後語 30 則和寫作素材。',
    facts: [['適用', '國中會考・高中學測與分科測驗國文'], ['內容', '7 個模組・成語 40 則・歇後語 30 則'], ['練習', '5 道例題・20 題自我檢測・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・40 頁']],
    priceOriginal: null, price: 199,   // 電子檔一律 199
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/55673601035',   // 上架後填蝦皮連結，status 改 '現貨'
    preview: true,
    cover: { en: 'The Three Kingdoms', lines: ['國文《三國》', '重點專題'], band: '7 個模組・成語 40 則・25 題練習', motif: 'lines', img: 'b/cs-ms-ch-g01/cover.webp' },
  },

  // ── v53：12/18 使用者「現在跟先前有做好的都要放官網 售價給你訂」──────────
  //    紙本＋電子檔：12/12 統一排版完成的 6 本（電子檔 ebookPrice 在 Portaly）；純電子檔（format 'pdf'）：12/18 交付的 4 本。
  //    上架前（即將上架）卡片寫「紙本 預計 NT$…／電子檔 預計 NT$…」；上架那天 status 改 '現貨'，填 buyUrl（蝦皮）、ebookUrl（Portaly 商品頁）。
  {
    show: true,
    sku: 'CS-EL-EN-W02',   // 12/12 暫編（原檔寫 W01，和國小克漏字撞號）
    title: '國小中年級美語閱讀學習單',
    category: 'EL', stageLabel: '國小', subject: '英文閱讀',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '10 篇生活主題短文，每個單元依序是閱讀、核心單字、實用片語、文法重點和綜合練習。書末附 100 個核心單字總表、文法速查表和綜合測驗。',
    facts: [['適用', '國小三、四年級'], ['內容', '10 個單元・100 個核心單字'], ['附錄', '單字總表・文法速查・綜合測驗'], ['規格', 'PDF 電子檔・A4 黑白・57 頁・附解答']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 299,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Elementary English Reading', lines: ['國小中年級', '美語閱讀學習單'], band: '10 單元・閱讀＋單字＋文法', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-EL-EN-W03',   // 12/12 暫編（原檔沒有書號）；12/21 逐句校對 300 句後重排，預計 12/25（五）蝦皮上架
    title: '國小英文中翻英 300 句特訓本',
    category: 'EL', stageLabel: '國小', subject: '英文寫作',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '從 Be 動詞到連接詞，12 個句型單元各 20 句，加上 2 回總複習。每個單元開頭整理句型骨架和常見錯誤，先做 8 題關鍵字填空，再做 12 題整句翻譯；總複習 B 是 6 篇生活情境短文。書末附 300 句參考解答。',
    facts: [['適用', '國小中高年級'], ['內容', '12 個句型單元＋2 回總複習・300 句'], ['練習', '關鍵字填空→整句翻譯・6 篇短文翻譯'], ['規格', 'PDF 電子檔・A4 黑白・38 頁・附參考解答']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 249,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/24549617171',   // 12/23 蝦皮商品 ID 24549617171
    preview: true,
    cover: { en: 'Elementary Translation Drills', lines: ['國小英文', '中翻英 300 句特訓本'], band: '12 個句型・300 句', motif: 'lines', img: 'b/cs-el-en-w03/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EL-CS-G01',
    title: '小學生也能學的資工',
    category: 'EL', stageLabel: '國小課外', subject: '資訊',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔・全彩',
    points: '用寫功課、點數卡、排隊和掛鎖盒子這些生活例子，認識電腦硬體、二進位、資料結構、演算法、網路、資訊安全和 AI。每個單元都有手繪圖解和「動手玩一玩」小任務，不用會寫程式。',
    facts: [['適用', '國小中高年級・親子共讀'], ['內容', '6 個主題＋綜合挑戰'], ['規格', 'PDF 電子檔・全彩・26 頁']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/43387595457',   // 12/20 蝦皮商品 ID 43387595457
    preview: true,
    cover: { en: 'Computer Science for Kids', lines: ['小學生也能學的', '資工'], band: '全彩・不插電運算思維', motif: 'dots', img: 'b/cs-el-cs-g01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EL-CS-G02',
    title: '小學生也能學的 AI',
    category: 'EL', stageLabel: '國小課外', subject: '資訊',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔・全彩',
    points: '用分水果、看照片、猜天氣和文字接龍這些生活例子，看懂 AI 怎麼從例子裡學、怎麼認出圖片、怎麼接下一句，也知道它為什麼會出錯。每個單元都有圖解和「動手玩一玩」，不用電腦，也不用註冊 AI 帳號。',
    facts: [['適用', '國小三到六年級・親子共讀'], ['內容', '6 個主題＋綜合挑戰＋在家小活動'], ['規格', 'PDF 電子檔・全彩・26 頁・附解答']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/49773421396',   // 12/20 蝦皮商品 ID 49773421396
    preview: true,
    cover: { en: 'AI for Kids', lines: ['小學生', '也能學的 AI'], band: '全彩・不用電腦', motif: 'dots', img: 'b/cs-el-cs-g02/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EL-CS-G03',   // 12/22 新書；預計和其他新書一起在 12/25（五）蝦皮上架
    title: '小學生也能學的 Python',
    category: 'EL', stageLabel: '國小課外', subject: '資訊',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔・全彩',
    points: '和機器人 Karel 一起在方格小鎮闖關：從四個基本指令開始，學會 Python 的程式格式、def 函式、for 迴圈、while 迴圈和 if 判斷，最後挑戰跨欄、打掃教室和右手扶牆走迷宮。每單元都有圖解和「動手玩一玩」，紙上就能玩，也附電腦安裝教學、指令卡和闖關徽章。',
    facts: [['適用', '國小三到六年級・親子共讀'], ['內容', '8 個單元＋三個闖關挑戰＋解答'], ['附錄', '人體 Karel 遊戲・指令卡・闖關徽章'], ['規格', 'PDF 電子檔・全彩・38 頁・附解答']],
    priceOriginal: null, price: 199,   // 電子檔一律 199
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/45923612692',   // 12/23 蝦皮商品 ID 45923612692
    preview: true,
    cover: { en: 'Python for Kids', lines: ['小學生', '也能學的 Python'], band: '全彩・紙上就能玩', motif: 'dots', img: 'b/cs-el-cs-g03/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-JH-EN-W02',   // 舊草稿寫 750 題；實際 900 選擇＋90 填空＋90 A++＝1,080 題
    title: '國中會考核心單字 1,080 題測驗題本',
    category: 'JH', stageLabel: '國中會考', subject: '英文單字',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '18 個生活主題，每回 50 題單字選擇、5 題文意字彙填空和 5 題 A++ 挑戰題。每回附解答與詳解，書末整理易混淆字、一字多義和不可數名詞。',
    facts: [['適用', '國中七～九年級・會考'], ['內容', '18 回主題測驗・共 1,080 題'], ['題型', '單字選擇・文意字彙填空・A++ 挑戰'], ['規格', 'PDF 電子檔・A4 黑白・115 頁・附詳解']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 399,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/50523369056',   // 12/20 蝦皮商品 ID 50523369056
    preview: true,
    cover: { en: 'CAP Vocabulary 1,080', lines: ['國中會考核心單字', '1,080 題測驗題本'], band: '18 回主題測驗・附詳解', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-SH-EN-V01',
    title: '高中學測英文主題式語塊精編',
    category: 'SH', stageLabel: '高中學測', subject: '英文字彙',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '12 個學測常見主題，整理同義語塊、字源、字辨和作文句構，每個主題都有作文金句翻譯練習。書末附平庸字升級、萬用句型和中式英文診斷。',
    facts: [['適用', '高中一～三年級・學測'], ['內容', '12 個主題・168 組同義語塊'], ['附錄', '平庸字升級・萬用句型・中式英文診斷'], ['規格', 'PDF 電子檔・A4 黑白・85 頁・附解答']],
    priceOriginal: null, price: 249,   // 12/20 照蝦皮實際售價 249
    paperPrice: 399,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48273424161',   // 12/20 蝦皮商品 ID 48273424161
    preview: true,
    cover: { en: 'Thematic Collocations', lines: ['高中學測英文', '主題式語塊精編'], band: '12 主題・語塊＋字源＋字辨', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-SH-CS-G01', title: '高中演算法入門：從想法到 Python 程式',   // 12/22 新書；預計和其他新書一起在 12/25（五）蝦皮上架
    category: 'SH', stageLabel: '高中資訊', subject: '演算法',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '寫給高中生的演算法入門：從時間複雜度開始，依序學資料結構、前綴和與雙指標、排序、二分搜尋、遞迴與分治、枚舉與回溯、貪心、動態規劃和圖論（BFS、DFS、拓撲排序、Dijkstra）。每個方法都有 Python 範例程式和執行結果，搭配步驟圖解；書末有 20 題程式識讀和 5 題實作練習，附詳解。',
    facts: [['適用', '高中生・資訊科技課延伸・APCS 準備'], ['內容', '11 章・44 段可執行範例・7 張步驟圖解'], ['練習', '20 題程式識讀・5 題實作・附詳解與參考程式'], ['規格', 'PDF 電子檔・A4 黑白・52 頁']],
    priceOriginal: null, price: 199,   // 電子檔一律 199
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48323578887',   // 12/23 蝦皮商品 ID 48323578887
    preview: true,
    cover: { en: 'Algorithms in Python', lines: ['高中演算法入門', '從想法到 Python 程式'], band: '11 章・圖解＋可執行範例', motif: 'grid', img: 'b/cs-sh-cs-g01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-UN-CS-G01',
    title: '系統程式專題｜SIC/XE 架構與組譯器核心',
    category: 'UNI', stageLabel: '大學專業', subject: '資工',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: 'SIC 與 SIC/XE 架構、指令格式、兩階段組譯、PC／Base 位移量手算、重定位與 M 紀錄、常值與目的程式。從觀念題、單行組譯一路練到完整程式組譯，附逐題詳解。',
    facts: [['適用', '大學資工「系統程式」・期中期末'], ['內容', '8 個單元・SIC/XE・組譯器'], ['規格', 'PDF 電子檔・A4・43 頁']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/52873385493',   // 12/20 蝦皮商品 ID 52873385493
    preview: true,
    cover: { en: 'System Programming', lines: ['系統程式專題', 'SIC/XE 與組譯器'], band: '大學專題・電子檔', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-UN-MA-G01',
    title: '線性代數專題｜矩陣、子空間、特徵值與分解核心',
    category: 'UNI', stageLabel: '大學專業', subject: '數學',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '可逆的等價條件、行列式、四大基本子空間與通解、LU、QR 與最小平方、對角化、譜分解、正定判別與 SVD。每個主題都有完整手算範例，附計算、觀念、證明與綜合題組的逐題推導。',
    facts: [['適用', '大學理工「線性代數」・期中期末'], ['內容', '8 個單元・LU／QR／SVD'], ['規格', 'PDF 電子檔・A4・30 頁']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/46573432267',   // 12/20 蝦皮商品 ID 46573432267
    preview: true,
    cover: { en: 'Linear Algebra', lines: ['線性代數專題', '矩陣・子空間・特徵值'], band: '大學專題・電子檔', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-JP-T01',
    title: '旅遊日語實戰專題',
    category: 'EXAM', stageLabel: '實用日語', subject: '旅遊會話',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '機場交通、餐廳、飯店、購物退稅、景點和緊急求助六個情境的萬用句型，漢字都標讀音、例句附羅馬拼音。另有易誤會說法辨析、招牌標示和 2026 年 11 月起的退稅新制說明。',
    facts: [['適用', '日語零基礎～N5／N4・日本自由行'], ['內容', '6 個旅遊情境・8 個單元'], ['規格', 'PDF 電子檔・A4・39 頁']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/53273378916',   // 12/20 蝦皮商品 ID 53273378916
    preview: true,
    cover: { en: 'Travel Japanese', lines: ['旅遊日語', '實戰專題'], band: '自由行六大情境', motif: 'lines', img: 'b/cs-jp-t01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-MS-EN-V01',
    title: '陸地生物英文圖鑑｜108 組陸生動物與昆蟲中英對照',
    category: 'MS', stageLabel: '科普英文', subject: '英文字彙',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '依生態分成七章，整理 108 組、超過 115 種陸地生物，每一組都有 KK 音標、英文介紹、中文說明和必背詞彙。另外整理 16 個生態核心詞、8 組容易混淆的生物英文和 10 個動物慣用語，附綜合練習與詳解。',
    facts: [['適用', '國中進階～高中・學測與托福雅思科普閱讀'], ['內容', '108 組陸地生物・16 個核心詞・10 個慣用語'], ['規格', 'PDF 電子檔・A4 黑白・32 頁・文字介紹，沒有動物圖片']],
    priceOriginal: null, price: 99,   // 12/19 使用者：這本改 99
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/45573437444',   // 12/20 蝦皮商品 ID 45573437444
    preview: true,
    cover: { en: 'Terrestrial Animals', lines: ['陸地生物', '英文圖鑑'], band: '108 組陸生動物與昆蟲・中英對照', motif: 'dots', img: 'b/cs-ms-en-v01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EX-MA-G01',
    title: 'AMC 8 美國數學競賽全攻略',
    category: 'CERT', stageLabel: '數學競賽', subject: 'AMC 8',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '依 AMC 8 的四大範圍整理數論、代數與數列、幾何、計數與機率，每章有重點、附詳解的例題和 6 題練習；另有賽制與作答策略、近年分數線、數學英文詞彙，以及 25 題原創全真模擬試題和逐題詳解。所有答案都經過電腦逐題驗算。',
    facts: [['適用', 'AMC 8 參賽學生（國小高年級～國中）'], ['內容', '4 大範圍・40 題例題與練習・25 題全真模擬'], ['規格', 'PDF 電子檔・A4 黑白・34 頁（第 2 版）']],
    priceOriginal: null, price: 199,   // 12/19 使用者：電子檔一律 199
    paperPrice: 299,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/26647287659',   // 12/20 蝦皮商品 ID 26647287659
    preview: true,
    cover: { en: 'AMC 8 Complete Guide', lines: ['AMC 8', '數學競賽全攻略'], band: '第 2 版・25 題全真模擬＋逐題詳解', motif: 'grid', img: 'b/cs-ex-ma-g01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EX-FN-G01',
    title: '金融市場常識與職業道德',
    category: 'CERT', stageLabel: '金融證照', subject: '共同科目',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '整理金融市場常識與職業道德兩科的重點、必考數字和容易選錯的題型，附 30 題模擬測驗與詳解。銀行、證券、期貨、保險、信託共同科目。',
    facts: [['適用', '準備「金融市場常識與職業道德」測驗的考生'], ['內容', '8 個模組・30 題模擬測驗'], ['規格', 'PDF 電子檔・A4 黑白・25 頁・附詳解']],
    priceOriginal: null, price: 119,   // 12/21 照蝦皮實際售價 119
    paperPrice: 299,   // 紙本暫停（紙本售價）；要恢復見上面的欄位說明
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/57173426989',   // 12/21 蝦皮商品 ID 57173426989
    preview: true,
    cover: { en: 'Financial Markets & Ethics', lines: ['金融市場常識', '與職業道德'], band: '兩科重點・30 題模擬測驗', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-FN-T01',
    title: '股票入門實戰專題｜台股、美股、ETF 與風險控管',
    category: 'CERT', stageLabel: '實用理財', subject: '股票入門',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '從持股比例、開戶下單和交易成本，讀到 ETF、財報、線圖和風險控管，每個算法都有示範，附觀念、計算、是非、題組和逐題詳解。交易規則以 2026 年 12 月的規定為準。本書是知識教材，不是投資建議，投資可能虧損。',
    facts: [['適用', '沒買過股票的成人與大學生'], ['內容', '8 個單元・綜合演練・公式速查表'], ['規格', 'PDF 電子檔・A4 黑白・30 頁・附詳解']],
    priceOriginal: null, price: 199,
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/57123317286',   // 12/20 蝦皮商品 ID 57123317286
    preview: true,
    cover: { en: 'Stock Investing', lines: ['股票入門', '實戰專題'], band: '台股・美股・ETF', motif: 'grid', img: 'b/cs-fn-t01/cover.webp' },
  },

  // ── 國中英文文法專題（一冊一個文法點；書目上是一張系列卡，「看全部冊別」打開冊別一覽）──
  //    新的一冊：在 volumes 最後加一行，冊數和「G01–G28」這些字會自動跟著變；每一冊的試閱頁在 gpages.js（請 Claude 產生）。
  //    分類只能寫 '時態'、'動詞用法'、'句型'、'詞類'（冊別一覽的篩選按鈕）。
  {
    show: true,
    sku: 'CS-JH-EN-G',   // 系列代號；每一冊的書號是 CS-JH-EN-G01、G02……（印在書封上）
    title: '國中英文文法專題',
    category: 'JH', stageLabel: '國中段考', subject: '英文文法',
    format: 'series', status: '現貨',   // 1/1 依蝦皮在架清單：G09、G11、G12、G16、G19、G20 沒有在架
    points: '一冊只講一個文法點：段考考哪個文法，就挑那一冊。每冊從學前診斷、核心句型、用法詳解和易錯辨析開始，再練選擇、改錯、句型轉換、中譯英、克漏字和閱讀題組，書末附逐題詳解和錯題紀錄表。',
    facts: [['適用', '國中七～九年級・段考複習'], ['內容', '一冊一個文法點'], ['題型', '選擇・改錯・句型轉換・中譯英・克漏字・閱讀'], ['規格', 'PDF 電子檔・A4 黑白・每冊 36 頁・附詳解']],
    priceOriginal: null, price: 89,   // 每冊電子檔；12/19 使用者：文法專題每冊 89
    buy: 'shopee', buyUrl: '',
    preview: true,
    cover: { en: 'Grammar Focus', lines: ['國中英文', '文法專題'], band: '', motif: 'lines' },   // band 留空：自動寫「G01–G28・一冊一個文法點」
    volumes: [
      // 冊號, 主題, 關鍵字（書封第二行）, 適用年級, 分類, 這一冊講什麼（單元三）, 蝦皮連結（上架後填；沒填的冊顯示「即將上架」）
      ['G01', '花費動詞', 'take・spend・cost・pay', '七～九年級', '動詞用法', 'take、spend、cost、pay', 'https://shopee.tw/product/338019070/51873422829'],
      ['G02', '過去簡單式', 'was・were・V-ed', '七～九年級', '時態', 'be 動詞、一般動詞、否定句、疑問句', 'https://shopee.tw/product/338019070/46223423498'],
      ['G03', '現在完成式', 'have・has＋p.p.', '八～九年級', '時態', '經驗、完成、持續、been to 與 gone to', 'https://shopee.tw/product/338019070/56123339582'],
      ['G04', '被動語態', 'be＋p.p.', '八～九年級', '動詞用法', '使用時機、現在與過去、未來與完成、by 與被動片語', 'https://shopee.tw/product/338019070/47673488586'],
      ['G05', '未來式', 'will・be going to', '七～九年級', '時態', 'will、be going to、兩者的區別、其他表達未來的方式', 'https://shopee.tw/product/338019070/50223422151'],
      ['G06', '比較級與最高級', 'as…as・-er・-est', '七～九年級', '詞類', '原級比較、比較級、最高級、比較的常用句型', 'https://shopee.tw/product/338019070/47423442723'],
      ['G07', '關係代名詞', 'who・which・that・whose', '八～九年級', '句型', '主格、受格、所有格、that 的用法與限制', 'https://shopee.tw/product/338019070/57373422231'],
      ['G08', '間接問句', 'wh-＋S＋V', '八～九年級', '句型', 'Wh- 間接問句的語序、be 動詞與助動詞、do／does／did 的處理、if／whether', 'https://shopee.tw/product/338019070/26197294652'],
      ['G09', '使役與感官動詞', 'make・let・have＋O＋V', '八～九年級', '動詞用法', 'make／let／have、get 與 help、感官動詞、被動與其他常見用法'],
      ['G10', '不定詞與動名詞', 'to V・V-ing', '八～九年級', '動詞用法', '不定詞的用法、動名詞的用法、動詞後面接什麼、意思不同的動詞', 'https://shopee.tw/product/338019070/42137598274'],
      ['G11', '連接詞', 'and・but・so・because', '七～九年級', '句型', '對等連接詞、原因與讓步、時間與條件、相關連接詞'],
      ['G12', 'too…to 與 so…that', 'enough to・such…that', '八～九年級', '句型', 'too…to、so…that、enough to、such…that 與 so that'],
      ['G13', '進行式', 'be＋V-ing', '七～九年級', '時態', '現在進行式、現在進行式與現在簡單式、過去進行式、when 與 while', 'https://shopee.tw/product/338019070/46023464089'],
      ['G14', '授與動詞', 'give・send・buy・make', '七～九年級', '動詞用法', '兩種句型、用 to 的動詞、用 for 的動詞、代名詞與常見片語', 'https://shopee.tw/product/338019070/41037602560'],
      ['G15', '連綴動詞', 'look・sound・feel', '七～九年級', '動詞用法', '感官連綴動詞、變化與狀態、look like 與 feel like、形容詞還是副詞', 'https://shopee.tw/product/338019070/56573419237'],
      ['G16', '附加問句', 'isn’t it?・don’t you?', '八～九年級', '句型', 'be 動詞與助動詞、一般動詞、特殊的附加問句、回答與語調'],
      ['G17', '代名詞', 'it・one・mine・myself', '七～九年級', '詞類', '人稱代名詞、反身代名詞、one 與 the other、不定代名詞', 'https://shopee.tw/product/338019070/57673407645'],
      ['G18', '可數與不可數名詞', 'many・much・a piece of', '七～九年級', '詞類', '名詞複數的變化、可數與不可數名詞、單位詞、數量詞', 'https://shopee.tw/product/338019070/56323382884'],
      ['G19', '介系詞', 'at・on・in・by', '七～九年級', '詞類', '時間介系詞、地點與位置、方向與交通、常見的介系詞搭配'],
      ['G20', '分詞形容詞', 'boring・bored・broken', '八～九年級', '詞類', '-ing 與 -ed、情緒形容詞與介系詞、分詞放在名詞前面、分詞放在名詞後面'],
      ['G21', '助動詞', 'can・must・should', '七～九年級', '動詞用法', 'can、could 與 be able to、may 與 might、must 與 have to、should、had better 與 would like', 'https://shopee.tw/product/338019070/56023541826'],
      ['G22', 'Wh- 問句', 'who・what・where・how', '七～九年級', '句型', 'What、Who、Whose、Which，Where、When、Why，How 與 How＋形容詞，疑問詞當主詞', 'https://shopee.tw/product/338019070/46973652788'],
      ['G23', '冠詞', 'a・an・the', '七～九年級', '詞類', 'a 與 an、the 的用法、不加冠詞的情況、容易搞混的冠詞用法', 'https://shopee.tw/product/338019070/50573612270'],
      ['G24', '現在簡單式與頻率副詞', 'always・usually・never', '七～九年級', '時態', '現在簡單式的用法、第三人稱單數、否定句與疑問句、頻率副詞的意思與位置', 'https://shopee.tw/product/338019070/57923532667'],
      ['G25', '感嘆句', 'What a…!・How…!', '七～九年級', '句型', 'What＋a／an＋單數名詞、What＋複數與不可數名詞、How＋形容詞與副詞、感嘆句的改寫與常用說法', 'https://shopee.tw/product/338019070/50323586481'],
      ['G26', '條件句 if', 'if・unless・will', '八～九年級', '句型', 'if 條件句的時態、if 子句的位置與逗號、unless 的用法、條件的 if 與「是否」的 if', 'https://shopee.tw/product/338019070/26797313641'],
      ['G27', 'There is／are 句型', 'is・are・was・were', '七～九年級', '句型', 'There is 與 There are、否定句與疑問句、How many／How much 與 There be、過去式與未來式', 'https://shopee.tw/product/338019070/57173577562'],
      ['G28', '祈使句與 Let’s', 'Be・Don’t・Let’s', '七～九年級', '句型', '肯定祈使句、否定祈使句與 No＋V-ing、Let’s 的用法、祈使句＋and／or 與附加問句', 'https://shopee.tw/product/338019070/54623555840'],
    ],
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
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔',
    points: '國中生物上冊重點整理，正在編寫中。',
    priceOriginal: null, price: null, buy: 'line', buyUrl: '', preview: false,
    cover: { en: 'Junior High Biology', lines: ['國中生物', '終極滿分聖經（上）'], band: '籌備中', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-JH-MA-T02', title: '國中會考數學｜全代數一冊通',
    category: 'JH', stageLabel: '國中會考', subject: '數學',
    format: 'pdf', status: '籌備中', spec: 'PDF 電子檔・零幾何純算式',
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
    sku: 'CS-JH-EN-R01', title: '國中會考英文終極滿分大禮包',   // 12/4 盤點寫 EN-G01；12/13 起 G01–G24 是文法專題的書號，改成 R01（Review）避免重號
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
    sku: 'CS-JH-PC-G01', title: '國中理化雙語全範圍重點',   // 12/21 使用者交付草稿，驗算查證後重寫；預計 12/25（五）蝦皮上架
    category: 'JH', stageLabel: '國中會考', subject: '理化',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '國中八、九年級理化重點一次整理，重要名詞都附英文：測量與物質、水溶液與氣體、波動與光、熱學、原子與週期表、化學反應、有機化合物、力與浮力、運動與牛頓定律、功與能、電學與電磁。公式都有例題逐步解，另有圖解、20 個易錯觀念和 20 題自我檢測。',
    facts: [['適用', '國中八、九年級・會考自然科'], ['內容', '10 章・中英術語對照・例題逐步解'], ['練習', '20 個易錯觀念・20 題自我檢測・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・39 頁']],
    priceOriginal: null, price: 199,   // 電子檔一律 199
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/54123533225',   // 12/23 蝦皮商品 ID 54123533225
    preview: true,
    cover: { en: 'Physical Science · Bilingual', lines: ['國中理化', '雙語全範圍重點'], band: '10 章・中英術語對照・40 題練習', motif: 'grid', img: 'b/cs-jh-pc-g01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-JH-ES-G01', title: '國中地球科學雙語全範圍重點',   // 12/23 新書；課本檔只用來確認範圍，內容與圖全部自編；預計 12/25（五）蝦皮上架
    category: 'JH', stageLabel: '國中會考', subject: '地球科學',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '國中九年級地球科學重點一次整理，重要名詞都附英文：地球環境與水循環、地表變化、岩石與礦物、板塊與斷層、地層與化石、宇宙與太陽系、晝夜與四季、月相與潮汐、大氣與天氣、鋒面與颱風、洋流與全球暖化。19 張自繪圖解和例題，另有 20 個易錯觀念和 30 題自我檢測。',
    facts: [['適用', '國中九年級・會考自然科'], ['內容', '12 章・19 張圖解・中英術語對照'], ['練習', '20 個易錯觀念・30 題自我檢測・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・54 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/45573643938',   // 12/23 蝦皮商品 ID 45573643938
    preview: true,
    cover: { en: 'Earth Science · Bilingual', lines: ['國中地球科學', '雙語全範圍重點'], band: '12 章・19 張圖解・50 題練習', motif: 'dots', img: 'b/cs-jh-es-g01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-JH-MA-G01', title: '國中會考數學重點整理與模擬題',   // 1/1 依蝦皮在架清單加入
    category: 'JH', stageLabel: '國中會考', subject: '數學',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '國中會考數學八大主題重點整理：數與式、方程式與不等式、坐標與函數、數列統計與機率、三角形與四邊形、相似形、圓與三心、立體與尺規作圖，並說明非選擇題的評分標準和寫法。附 48 題章末練習、3 回模擬題（每回選擇 25 題＋非選 2 題）和逐題詳解。',
    facts: [['適用', '國中八、九年級・會考數學'], ['內容', '8 章重點・16 個常失分的地方・公式速查'], ['練習', '48 題練習・3 回模擬題・非選附評分參考'], ['規格', 'PDF 電子檔・A4 黑白・73 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/57023846500',
    cover: { en: 'CAP Math', lines: ['國中會考數學', '重點整理與模擬題'], band: '8 章重點・48 題練習・3 回模擬', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-JH-ZH-R01', title: '國中文言文閱讀 40 篇',   // 1/1 依蝦皮在架清單加入
    category: 'JH', stageLabel: '國中會考', subject: '國文',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '40 篇國中常見的文言短文，依寓言、笑話、機智對答、讀書、品格、推理、人生選擇分成八個單元，每篇有逐句語譯和字詞重點。讀前先整理虛字、古今異義和選擇題做法，書末有 2 回會考式小測驗、字詞索引和成語表。',
    facts: [['適用', '國中七～九年級・會考國文'], ['內容', '40 篇短文・逐句語譯・字詞重點'], ['練習', '146 題會考式題目・附解析'], ['規格', 'PDF 電子檔・A4 黑白・106 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/49874165811',
    cover: { en: 'Classical Chinese Reading', lines: ['國中文言文', '閱讀 40 篇'], band: '逐句語譯・字詞重點・146 題', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EL-MA-G01', title: '私中入學考數學重點整理與模擬題',   // 1/1 依蝦皮在架清單加入
    category: 'EL', stageLabel: '私中入學考', subject: '數學',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '準備私立國中入學考的數學講義，全書用國小學過的方法解題，不需要方程式。八章整理計算、因數倍數、比與百分率、典型應用題、速率與工程、平面與立體圖形、規律與推理，附 48 題章末練習、3 回模擬題和逐題詳解。',
    facts: [['適用', '國小五、六年級・私中入學考'], ['內容', '8 章重點・20 項公式速查'], ['練習', '48 題練習・3 回模擬題 75 題・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・63 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/44337805756',
    cover: { en: 'Entrance Exam Math', lines: ['私中入學考', '數學'], band: '8 章重點・48 題練習・3 回模擬', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-KD-ZH-W02', title: '國字練習本：140 個常用字',   // 1/1 依蝦皮在架清單加入；大班～小二
    category: 'EL', stageLabel: '大班～國小二年級', subject: '國語',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '學完注音的大班到國小二年級，一天練 10～15 分鐘。140 個常用字分成 14 個主題單元，每個字有筆順、部首、造詞和朗讀，每單元附複習頁；另有 3 回小測驗、筆畫數索引和 140 張可剪下的字卡。',
    facts: [['適用', '大班～國小二年級・親子練寫'], ['內容', '140 個常用字・14 個單元・筆順與部首'], ['練習', '複習頁・3 回小測驗・140 張字卡'], ['規格', 'PDF 電子檔・A4 黑白・105 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48724121678',
    cover: { en: 'Chinese Characters Workbook', lines: ['國字練習本', '140 個常用字'], band: '筆順・部首・造詞・140 張字卡', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-KD-EN-W02', title: '自然發音練習本',   // 1/1 依蝦皮在架清單加入
    category: 'EL', stageLabel: '國小一～三年級', subject: '英文發音',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '認得 26 個字母以後，一步步學拼讀：短母音、兩個字母一個音、子音連音、不出聲的 e、母音組合、r 的聲音和其他規則，每個部分附複習。另有 48 個常見字、5 篇短文、4 回小測驗和可剪下的拼讀卡。',
    facts: [['適用', '國小一～三年級・親子共讀'], ['內容', '自然發音規則・48 個常見字・5 篇短文'], ['練習', '7 回複習・4 回小測驗・拼讀卡'], ['規格', 'PDF 電子檔・A4 黑白・82 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/54923913210',
    cover: { en: 'Phonics Workbook', lines: ['自然發音', '練習本'], band: '短母音到母音組合・拼讀卡・短文', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-EX-EN-G03', title: '統測英文重點整理與模擬題',   // 1/1 依蝦皮在架清單加入
    category: 'SH', stageLabel: '高職統測', subject: '英文',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '四技二專統測英文一本整理：字彙、對話、文法、綜合測驗、閱讀、填充與重組、中譯英，再加上 240 個統測常用單字。每章有練習，書末有 3 回模擬題（每回選擇 42 題＋非選，100 分鐘）和逐題詳解。',
    facts: [['適用', '高職、綜合高中・四技二專統測'], ['內容', '8 章重點・240 個常用單字'], ['練習', '149 題章末練習・3 回模擬題・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・104 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48124113470',
    cover: { en: 'TVE Joint Exam English', lines: ['統測英文', '重點整理與模擬題'], band: '8 章重點・149 題練習・3 回模擬', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EX-CS-G01', title: 'iPAS AI 應用規劃師（初級）重點整理與模擬題',   // 1/1 依蝦皮在架清單加入；蝦皮有兩個商品頁（52373915496、51923818912），先接這一個；模擬題自編，非官方
    category: 'CERT', stageLabel: 'iPAS 證照', subject: 'AI 應用規劃師',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '依 115.06 版評鑑範圍整理 iPAS AI 應用規劃師初級兩科七章：AI 概念與治理、資料處理、機器學習、鑑別式與生成式 AI、No Code、生成式 AI 工具、導入評估與風險。附兩科各 50 題模擬題、逐題詳解和易混淆名詞對照。',
    facts: [['適用', '學生與上班族・不需程式背景'], ['內容', '7 章重點・法規整理至 2026 年 12 月'], ['練習', '兩科各 50 題模擬題・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・42 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/52373915496',
    cover: { en: 'iPAS AI Planner · Basic', lines: ['iPAS AI 應用規劃師', '初級重點整理'], band: '7 章重點・兩科 100 題模擬', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-EX-CS-W01', title: 'iPAS AI 應用規劃師（初級）模擬題本 200 題',   // 1/1 依蝦皮在架清單加入；模擬題自編，非官方
    category: 'CERT', stageLabel: 'iPAS 證照', subject: 'AI 應用規劃師',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '讀完重點以後的計時演練：科目一、科目二各兩回，每回 50 題、75 分鐘，共 200 題。詳解標出官方範圍代碼和考點，另有弱點紀錄表、14 種計算公式速查和錯題紀錄表。',
    facts: [['適用', '讀過一遍重點・考前演練'], ['內容', '兩科各 2 回・每回 50 題'], ['練習', '200 題・附詳解與弱點紀錄表'], ['規格', 'PDF 電子檔・A4 黑白・38 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/45173962237',
    cover: { en: 'iPAS AI Planner · Mock Tests', lines: ['iPAS AI 應用規劃師', '模擬題本 200 題'], band: '兩科各兩回・逐題詳解・弱點表', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EX-CS-G02', title: 'APCS 程式識讀（C 語言）重點整理與模擬題',   // 1/1 依蝦皮在架清單加入
    category: 'CERT', stageLabel: 'APCS', subject: '程式識讀',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: 'APCS 程式識讀（C 語言）六章重點：運算與條件、迴圈、陣列與字串、函式與遞迴、資料結構與演算法、填空與除錯，重點放在追蹤程式的方法。附 2 回模擬題（各 30 題、90 分鐘）、逐題追蹤解析和空白追蹤表。',
    facts: [['適用', '學過 C 語言基本語法的國高中生'], ['內容', '6 章重點・考前速查表'], ['練習', '2 回模擬題 60 題・附逐題解析'], ['規格', 'PDF 電子檔・A4 黑白・41 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/56123820552',
    cover: { en: 'APCS · C Reading', lines: ['APCS 程式識讀', 'C 語言'], band: '6 章重點・2 回 60 題模擬', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-EX-MA-W01', title: 'AMC 8 模擬試題本',   // 1/1 依蝦皮在架清單加入
    category: 'CERT', stageLabel: '數學競賽', subject: 'AMC 8',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '五回 AMC 8 模擬試題，每回 25 題、40 分鐘，共 125 題，題目全英文。詳解有中文翻譯和逐題解法，附考點分布表、可列印的答案卡和錯題紀錄表。',
    facts: [['適用', '國小高年級～國中八年級・AMC 8'], ['內容', '5 回 125 題・全英文題目'], ['練習', '中文翻譯・逐題詳解・答案卡'], ['規格', 'PDF 電子檔・A4 黑白・38 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/50173883350',
    cover: { en: 'AMC 8 Mock Tests', lines: ['AMC 8', '模擬試題本'], band: '五回 125 題・中譯詳解・答案卡', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-ZH-W02', title: '外國人學注音 Bopomofo Workbook',   // 1/1 依蝦皮在架清單加入；全英文解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '注音',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '給外國人的注音課本，全英文解說：37 個符號分成 9 課，每 3 課一次複習，再練形近和音近的符號、生活閱讀和注音打字。附 50 分期末測驗、400 個音節總表、拼音轉注音查表和 48 張字卡。',
    facts: [['適用', '外國人・零基礎或會漢語拼音'], ['內容', '37 個符號・9 課・注音打字'], ['練習', '3 回複習・期末測驗・48 張字卡'], ['規格', 'PDF 電子檔・A4 黑白・88 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/45374186708',
    cover: { en: 'Bopomofo Workbook', lines: ['外國人學注音', 'Bopomofo'], band: '37 個符號・注音打字・48 張字卡', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-ZH-W01', title: '台灣生活漢字 120 字 Chinese Characters',   // 1/1 依蝦皮在架清單加入；全英文解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '漢字',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '給零基礎外國人的繁體字練習本，全英文解說：120 個台灣生活常用字分成 12 個單元，學筆畫、筆順和部首，每單元附複習頁，再讀招牌、菜單和生活短訊。附 3 回測驗、繁簡對照、拼音總表和 120 張字卡。',
    facts: [['適用', '外國人・零中文基礎'], ['內容', '120 個常用字・12 個單元・筆順與部首'], ['練習', '複習頁・3 回測驗・120 張字卡'], ['規格', 'PDF 電子檔・A4 黑白・100 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/51524068967',
    cover: { en: 'Chinese Characters', lines: ['台灣生活漢字', '120 字'], band: '筆順・部首・招牌菜單・120 張字卡', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-ZH-G01', title: '外國人初級繁體中文文法 50 講 Chinese Grammar',   // 1/1 依蝦皮在架清單加入；全英文解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '文法',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '給外國初學者的繁體中文文法，全英文解說，全書標注拼音：50 個文法點一頁一個，從「是」「很」、問句、量詞與時間，到「了」「過」、把字句和被字句，分成 8 個部分，每部分附複習。書末有全書詳解、量詞表和 526 詞總表。',
    facts: [['適用', '外國人・華語初學者'], ['內容', '50 個文法點・8 個部分・全書拼音'], ['練習', '8 回複習・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・75 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48424109531',
    cover: { en: 'Chinese Grammar', lines: ['初級繁體中文', '文法 50 講'], band: '一頁一重點・全書拼音・練習解答', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-ZH-R01', title: '台灣生活短篇故事 20 篇 Short Stories',   // 1/1 依蝦皮在架清單加入；全英文解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '閱讀',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '20 篇台灣生活短篇故事，依難度分成三級，讓學過基礎中文的外國人練習讀繁體字，全英文解說。每篇有練習題，書末有 20 篇英文翻譯、解答和 513 個詞的拼音總表。',
    facts: [['適用', '外國人・華語初～中級'], ['內容', '20 篇故事・3 個等級'], ['練習', '每篇練習・英文翻譯・解答'], ['規格', 'PDF 電子檔・A4 黑白・69 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/49274173546',
    cover: { en: 'Short Stories', lines: ['台灣生活', '短篇故事 20 篇'], band: '三級分級・拼音詞表・英文翻譯', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-ZH-R02', title: '台灣日常繁體中文閱讀：菜單、招牌、表單 48 篇',   // 1/1 依蝦皮在架清單加入；全英文解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '閱讀',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '看懂台灣生活裡真的會遇到的中文：飲料店菜單、早餐店、發票、捷運站、公車站牌、租屋廣告、垃圾回收、診所掛號、藥袋、ATM 等 48 篇，分成五大類，全英文解說。附高頻關鍵字表、全文逐行拼音與英譯、解答和 570 個生活詞彙。',
    facts: [['適用', '在台灣生活的外國人・華語初～中級'], ['內容', '24 個單元・48 篇生活文本'], ['練習', '每單元練習・逐行拼音英譯・解答'], ['規格', 'PDF 電子檔・A4 黑白・101 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/57774078981',
    cover: { en: 'Menus, Signs & Forms', lines: ['台灣日常', '繁體中文閱讀'], band: '菜單・招牌・表單 48 篇', motif: 'grid' },
  },
  {
    show: true,
    sku: 'CS-ZH-T02', title: '越南人學台灣中文 Tiếng Trung',   // 1/1 依蝦皮在架清單加入；全越南語解說
    category: 'ZH', stageLabel: '外國人學中文', subject: '越南語解說',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '給在台灣生活、讀書和工作的越南朋友，全越南語解說，中文附拼音、注音和漢越音。先學發音和聲調，再練 16 個生活情境：打招呼、便利商店、點餐、搭車、租屋、看醫生、緊急狀況、打工等，附萬用句型、常見招牌、8 張溝通卡和 303 個單字總表。',
    facts: [['適用', '越南朋友・華語初學者'], ['內容', '16 個生活情境・越南語解說'], ['練習', '每課練習・溝通卡・解答'], ['規格', 'PDF 電子檔・A4 黑白・72 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/48474169400',
    cover: { en: 'Tiếng Trung Đài Loan', lines: ['越南人學', '台灣中文'], band: '16 個情境・注音拼音漢越音・溝通卡', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EX-ZH-G01', title: 'TOCFL Band A 華語文能力測驗閱讀',   // 1/1 依蝦皮在架清單加入；題目自編，非官方出版品
    category: 'ZH', stageLabel: 'TOCFL 華語測驗', subject: '閱讀',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '準備華語文能力測驗 TOCFL Band A（入門級、基礎級）閱讀，全英文解說。五章對應五種題型：單句理解、看圖釋義、完成段落、選詞填空、閱讀理解，每章有例題和練習；附 2 回模擬考（各 40 題、60 分鐘）、232 題拼音英譯詳解和 644 個單字總表。不含聽力。',
    facts: [['適用', '外國考生・TOCFL Band A 閱讀'], ['內容', '5 種題型・6 週讀書計畫'], ['練習', '232 題・2 回模擬考・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・75 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/56974098894',
    cover: { en: 'TOCFL Band A Reading', lines: ['TOCFL Band A', '華語文能力測驗閱讀'], band: '五大題型・232 題詳解・2 回模擬', motif: 'dots' },
  },
  {
    show: true,
    sku: 'CS-JH-ZH-W01', title: '國中會考寫作測驗：審題、取材、結構與範文講評',   // 12/29 新書；範文、練習題全部自編
    category: 'JH', stageLabel: '國中會考', subject: '國文寫作',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '國中會考寫作測驗一本整理：考試規格與一到六級分的差別、103～115 年的題目和出題方向，再一步步學審題、取材、結構、開頭結尾、遣詞造句和標點格式。附 3 篇自寫範文與逐段講評，以及 20 題自編題目、寫作規劃表和練習紀錄表。',
    facts: [['適用', '國中七～九年級・會考寫作測驗'], ['內容', '10 章・103～115 年題目整理・3 篇範文講評'], ['練習', '20 題自編題目・規劃表・練習紀錄表'], ['規格', 'PDF 電子檔・A4 黑白・40 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199
    buy: 'shopee',
    cover: { en: 'CAP Chinese Writing Test', lines: ['國中會考', '寫作測驗'], band: '審題・取材・結構・3 篇範文・20 題練習', motif: 'lines', img: 'b/cs-jh-zh-w01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-JH-ZH-V01', title: '國中小常用成語 300：意思、例句、易誤用與易錯字',   // 12/29 新書；意思和讀音依教育部《重編國語辭典修訂本》，例句與練習題自編
    category: 'JH', stageLabel: '國小高年級～國中', subject: '國文',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '國小高年級到國中最常用的 300 個成語：依主題分成十章，每個成語都有白話的意思、褒貶和例句，難唸的字附注音；另整理 30 個容易誤用、30 個容易寫錯字的成語，附 50 題練習與詳解和注音索引。',
    facts: [['適用', '國小五年級～國中九年級・作文與會考國文'], ['內容', '10 大主題 240 個・易誤用 30 個・易錯字 30 個'], ['練習', '50 題・附詳解・注音索引'], ['規格', 'PDF 電子檔・A4 黑白・42 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199
    buy: 'shopee',
    cover: { en: 'Chinese Idioms 300', lines: ['國中小常用', '成語 300'], band: '10 大主題・易誤用 30・易錯字 30・練習 50 題', motif: 'grid', img: 'b/cs-jh-zh-v01/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-MS-EN-V02', title: '英文字首字根字尾：拆開單字，看懂字義',   // 12/29 新書；字源依常見英文字典整理，練習題自編
    category: 'MS', stageLabel: '國中～高中', subject: '英文字彙',
    format: 'pdf', status: '即將上架', spec: 'PDF 電子檔',
    points: '國中到高中最常用的 50 組字首、79 組字根、35 組字尾，711 個例字都附拆解和中文意思。另整理字首的變形、動詞變名詞的規律、加字尾的拼字規則和拆字的陷阱，附 60 題練習與詳解和索引。',
    facts: [['適用', '國中八年級～高中・會考與學測閱讀'], ['內容', '164 組字首字根字尾・711 個例字拆解'], ['練習', '60 題・附詳解・索引'], ['規格', 'PDF 電子檔・A4 黑白・61 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199
    buy: 'shopee',
    cover: { en: 'Prefixes, Roots & Suffixes', lines: ['英文字首', '字根字尾'], band: '164 組字首字根字尾・711 個例字拆解・60 題練習', motif: 'dots', img: 'b/cs-ms-en-v02/cover.webp' },
  },
  {
    show: true,
    sku: 'CS-EX-EN-G01', title: '全民英檢初級閱讀與寫作',   // 1/1 依蝦皮在架清單改寫（原為籌備中的舊書名）
    category: 'EXAM', stageLabel: '全民英檢初級', subject: '閱讀與寫作',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '準備全民英檢初級的閱讀與寫作：詞彙、基礎文法、段落填空、閱讀理解，以及句子改寫、合併、重組和看圖寫作。每章有練習，書末有 3 回模擬題（閱讀 30 題＋寫作 16 題）、詳解與參考範文。',
    facts: [['適用', '國中以上・全民英檢初級'], ['內容', '8 章重點・閱讀與寫作'], ['練習', '章末練習・3 回模擬題・附詳解與範文'], ['規格', 'PDF 電子檔・A4 黑白・111 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/42737914512',
    cover: { en: 'GEPT Elementary', lines: ['全民英檢初級', '閱讀與寫作'], band: '8 章重點・3 回模擬・詳解範文', motif: 'lines' },
  },
  {
    show: true,
    sku: 'CS-EX-EN-G02', title: '多益閱讀重點整理與模擬題',   // 1/1 依蝦皮在架清單改寫（原為籌備中的舊書名）
    category: 'EXAM', stageLabel: '多益 TOEIC', subject: '英文閱讀',
    format: 'pdf', status: '現貨', spec: 'PDF 電子檔',
    points: '多益閱讀測驗一本整理：詞性、動詞、連接詞與介系詞、單字搭配，Part 6 段落填空、Part 7 單篇與多篇閱讀，以及 12 種職場場合的 240 個單字。附 112 題章末練習、2 回模擬題（各 100 題、75 分鐘）和詳解。',
    facts: [['適用', '高中以上・多益閱讀'], ['內容', '8 章重點・240 個職場單字'], ['練習', '112 題練習・2 回模擬題 200 題・附詳解'], ['規格', 'PDF 電子檔・A4 黑白・120 頁']],
    priceOriginal: null, price: 199,   // 電子檔 199（1/1 蝦皮售價未確認）
    buy: 'shopee', buyUrl: 'https://shopee.tw/product/338019070/53674119334',
    cover: { en: 'TOEIC Reading', lines: ['多益閱讀', '重點整理與模擬題'], band: '8 章重點・112 題練習・2 回模擬', motif: 'grid' },
  },

  // ── 暫時不顯示（之後要放上網站，把 show 改成 true）──────────────
];
