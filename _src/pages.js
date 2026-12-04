/* ─────────────────────────────────────────────────────────────────────
   試閱內頁 SAMPLE_PAGES：每本書 3 頁。
   格式：'書號': [ { tab: '分頁名稱', run: '頁首小字', html: `內頁內容` }, … ]
   想更換試閱內容，只要改 html 反引號 ` ` 之間的文字即可。
   ───────────────────────────────────────────────────────────────────── */
const SAMPLE_PAGES = {
  'CS-EL-EN-V01': [
    {
      tab: '目錄',
      run: 'CS-EL-EN-V01 · 全書目錄',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <p class="sp-kicker">ELEMENTARY ENGLISH VOCABULARY</p>
          <h4 class="sp-book">國小必背單字總整理</h4>
          <p class="sp-sub">自然發音 8 大規則 × 10 個生活主題 × 易混淆字與高頻小字</p>
        </div>
        <h5 class="sp-h">全書目錄</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>單元</th><th>內容主題</th><th class="nw">字數</th></tr></thead>
          <tbody>
            <tr><td class="strong">基礎規則</td><td>自然發音 8 大規則</td><td class="nw">8 規則</td></tr>
            <tr><td class="strong">UNIT 01</td><td>校園與教室（School &amp; Classroom）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 02</td><td>家人、朋友與職業（Family, People &amp; Jobs）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 03</td><td>食物與飲料（Food &amp; Drinks）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 04</td><td>動物（Animals）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 05</td><td>身體部位與健康（Body &amp; Health）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 06</td><td>天氣、季節與自然（Weather, Seasons &amp; Nature）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 07</td><td>時間與星期（Time &amp; Days）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 08</td><td>居家環境與用品（Home &amp; Things）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 09</td><td>城市地點與交通工具（Places &amp; Transport）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">UNIT 10</td><td>常用動詞與感受（Actions &amp; Feelings）</td><td class="nw">12 字</td></tr>
            <tr><td class="strong">附錄一</td><td>15 組易混淆單字對照</td><td>30 字</td></tr>
            <tr><td class="strong">附錄二</td><td>40 個高頻必備小字</td><td>40 字</td></tr>
          </tbody>
        </table></div>`,
    },
    {
      tab: '發音規則＋Unit 01',
      run: '基礎規則 · UNIT 01 校園與教室',
      html: `
        <h5 class="sp-h">基礎規則｜自然發音 8 大規則（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>規則</th><th>字母組合</th><th>發音重點</th><th>例字</th></tr></thead>
          <tbody>
            <tr><td class="strong">01 短母音</td><td class="en">a / e / i / o / u</td><td>母音夾在子音中間，多唸短音</td><td class="en">cat, pen, pig, dog, bus</td></tr>
            <tr><td class="strong">02 字尾不發音 e</td><td class="en">a_e / i_e / o_e / u_e</td><td>字尾 e 不發音，前面的母音唸字母本音</td><td class="en">cake, bike, nose, cute</td></tr>
            <tr><td class="strong">05 雙子音組合</td><td class="en">sh / ch / th / wh / ph</td><td>sh /ʃ/、ch /tʃ/、th 輕咬舌尖、wh /w/、ph /f/</td><td class="en">shoes, chair, three, what, phone</td></tr>
            <tr><td class="strong">08 長字音節切分</td><td>以「·」分段拼讀</td><td>多音節單字依母音切段，逐段拼出完整的字</td><td class="en">el·e·phant, ba·na·na</td></tr>
          </tbody>
        </table></div>
        <div class="sp-block"><div class="lab">UNIT 01<small>12 字</small></div><div class="txt"><b>UNIT 01｜校園與教室</b><span>School &amp; Classroom</span></div></div>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>單字／發音切分</th><th>詞性與中文</th><th>常用短語</th><th>用法重點</th></tr></thead>
          <tbody>
            <tr><td class="en strong">student<br><span style="font-weight:400">stu·dent</span></td><td>(名) 學生</td><td class="en">a good student<br>好學生</td><td>複數 students</td></tr>
            <tr><td class="en strong">classmate<br><span style="font-weight:400">class·mate</span></td><td>(名) 同班同學</td><td class="en">my classmate<br>我的同學</td><td>class（班級）＋ mate（夥伴）</td></tr>
            <tr><td class="en strong">pencil<br><span style="font-weight:400">pen·cil</span></td><td>(名) 鉛筆</td><td class="en">a yellow pencil<br>黃色鉛筆</td><td>c 遇 i 唸 /s/；鉛筆盒 pencil case</td></tr>
            <tr><td class="en strong">homework<br><span style="font-weight:400">home·work</span></td><td>(名) 作業</td><td class="en">do homework<br>寫作業</td><td>home ＋ work；不可數，不加 s</td></tr>
            <tr><td class="en strong">question<br><span style="font-weight:400">ques·tion</span></td><td>(名) 問題</td><td class="en">ask a question<br>問問題</td><td>qu 唸 /kw/；「回答」是 answer</td></tr>
          </tbody>
        </table></div>
        <div class="sp-note"><b>例句串讀</b><p class="en" style="font-family:Georgia,serif">My classmate puts a book, a pencil, an eraser, and a ruler on the desk, and asks the teacher a question about homework.</p><p>我的同學把書、鉛筆、橡皮擦和尺放在書桌上，並問老師一個作業問題。</p></div>`,
    },
    {
      tab: '易混淆字＋高頻小字',
      run: '附錄一 · 附錄二',
      html: `
        <h5 class="sp-h">附錄一｜15 組易混淆單字對照（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>組別</th><th>單字 A</th><th>單字 B</th><th>差異重點</th></tr></thead>
          <tbody>
            <tr><td class="c strong">01</td><td>big 大的</td><td class="nw">pig 豬</td><td>字首差異：b（有聲 /b/）vs. p（無聲 /p/）</td></tr>
            <tr><td class="c strong">08</td><td>sheep 綿羊</td><td class="nw">ship 大船</td><td>長短音差異：ee（長音 /i/）vs. i（短音 /ɪ/）</td></tr>
            <tr><td class="c strong">10</td><td>right 正確的；右邊</td><td class="nw">write 寫字</td><td>同音異字：write 的 w 不發音</td></tr>
            <tr><td class="c strong">13</td><td>hear 聽見</td><td class="nw">here 這裡</td><td>同音異字：hear 裡面有 ear（耳朵）</td></tr>
            <tr><td class="c strong">14</td><td>tree 樹</td><td class="nw">three 三</td><td>發音差異：t（/t/）vs. th（咬舌 /θ/）</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">附錄二｜40 個高頻必備小字・A 代名詞與指示詞（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>單字</th><th>中文</th><th>例句</th><th>用法重點</th></tr></thead>
          <tbody>
            <tr><td class="en strong">I</td><td>我</td><td class="en">I am a student.</td><td>句中任何位置都要大寫</td></tr>
            <tr><td class="en strong">you</td><td>你；你們</td><td class="en">You are nice.</td><td>單複數同形，都配 are</td></tr>
            <tr><td class="en strong">it</td><td>它</td><td class="en">It is a cute dog.</td><td>指物品、動物、時間或天氣</td></tr>
            <tr><td class="en strong">this</td><td>這個</td><td class="en">This is my book.</td><td>指近處單數（複數是 these）</td></tr>
            <tr><td class="en strong">my</td><td>我的</td><td class="en">my pencil</td><td>所有格，後面一定接名詞</td></tr>
          </tbody>
        </table></div>
        <p class="sp-more">完整 120 個主題單字與附錄收錄於正式版</p>`,
    },
  ],

  'CS-EL-EN-W01': [
    {
      tab: '目錄與破關秘訣',
      run: 'CS-EL-EN-W01 · 全書總覽',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <p class="sp-kicker">適用對象：國小中高年級學生／基礎閱讀起步／課外素養培力</p>
          <h4 class="sp-book">國小英文知識素養特訓<br>克漏字 50 篇全真題本</h4>
        </div>
        <h5 class="sp-h">全書五大單元闖關進度表</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>單元</th><th>趣味素養主題</th><th>篇數／題號</th></tr></thead>
          <tbody>
            <tr><td class="strong">Unit 1</td><td>神奇動物王國與可愛寵物</td><td>P01–P10｜第 1–40 題</td></tr>
            <tr><td class="strong">Unit 2</td><td>健康美食、台灣小吃與生活好習慣</td><td>P11–P20｜第 41–80 題</td></tr>
            <tr><td class="strong">Unit 3</td><td>快樂校園、運動遊戲與禮貌小達人</td><td>P21–P30｜第 81–120 題</td></tr>
            <tr><td class="strong">Unit 4</td><td>愛護地球、奇妙大自然與氣象小百科</td><td>P31–P40｜第 121–160 題</td></tr>
            <tr><td class="strong">Unit 5</td><td>環遊世界、太空探險與趣味科技</td><td>P41–P50｜第 161–200 題</td></tr>
            <tr><td class="strong">總計</td><td>50 篇知識短文＋20 題小小博士挑戰</td><td>共 220 題</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">克漏字「5 步驟破關秘訣」</h5>
        <ol class="sp-steps">
          <li><div><b>先偷看 3 個選項：</b>長得很像的字（play / plays / played）是在考動詞變化；in / on / at 是考介系詞。</div></li>
          <li><div><b>找主角是單數還是複數：</b>一個人或一隻動物配 is / was；兩個以上配 are / were。</div></li>
          <li><div><b>圈出時間小線索：</b>Look! / right now 是正在做；every day 是習慣；yesterday 是過去式。</div></li>
          <li><div><b>盯緊空格前後 2 個字：</b>看到 can / Don't / Let's，後面一定接原形動詞。</div></li>
          <li><div><b>把答案放回去念一遍：</b>念起來通順、前後意思合理，就大功告成！</div></li>
        </ol>`,
    },
    {
      tab: 'Unit 1 實戰試題',
      run: 'Unit 1 · Passage 01 全真試題',
      html: `
        <div class="sp-block"><div class="lab">UNIT 01<small>P01–P10</small></div><div class="txt"><b>Unit 1｜神奇動物王國與可愛寵物</b><span>Passages 01–10（第 1–40 題）＋ 小小博士挑戰題（第 201–204 題）</span></div></div>
        <h5 class="sp-h">Unit 1 單元文法小抄與避雷針（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>核心重點</th><th>必背黃金規則</th><th>小小避雷針</th></tr></thead>
          <tbody>
            <tr><td class="strong">be 動詞三兄弟<br>am / is / are</td><td>I 配 am；he / she / it／單數名詞配 is；you / we / they／複數名詞配 are。</td><td>看到兩隻以上，或用 and 連起來（Dogs and cats），要用 are！</td></tr>
            <tr><td class="strong">冠詞 a 與 an</td><td>字首發音是母音（a, e, i, o, u）用 an，其他用 a。</td><td>an owl、an egg、an apple 都要用 an！</td></tr>
            <tr><td class="strong">主角與所有格</td><td>句首當主角用 he / she / it / they；名詞前表示「誰的」用 his / her / its / their。</td><td>its（牠的）沒有撇號；it's = it is！</td></tr>
          </tbody>
        </table></div>
        <div class="sp-passage-head"><b>[P01] 溫柔的水豚君</b><i>Gentle Capybaras</i><span class="pt">★ 文法小重點：be 動詞 are、所有格 their、冠詞 a、單數 is</span></div>
        <p class="sp-passage">Do you know capybaras? They <u>(1)</u> big cute animals from South America. Capybaras are very friendly and calm. Birds and monkeys even love to sit on <u>(2)</u> backs! A capybara is <u>(3)</u> great swimmer, too. In winter, a warm bath <u>(4)</u> their favorite thing!</p>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>作答</th><th>題號</th><th>(A)</th><th>(B)</th><th>(C)</th></tr></thead>
          <tbody>
            <tr><td class="c">[　]</td><td class="c strong">(1)</td><td class="en">am</td><td class="en">is</td><td class="en">are</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(2)</td><td class="en">them</td><td class="en">their</td><td class="en">they</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(3)</td><td class="en">a</td><td class="en">an</td><td class="en">two</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(4)</td><td class="en">am</td><td class="en">is</td><td class="en">are</td></tr>
          </tbody>
        </table></div>
        <p class="sp-vocab"><b>【單字小幫手】</b> capybara 水豚 ｜ friendly 友善的 ｜ calm 溫和的 ｜ swimmer 游泳者 ｜ favorite 最喜愛的</p>`,
    },
    {
      tab: '白話詳解',
      run: '解答 · 逐題解析與小小博士挑戰題',
      html: `
        <div class="sp-block"><div class="lab">ANSWER<small>KEY</small></div><div class="txt"><b>全真題本 1–220 題標準答案與解析</b><span>每一題都用白話說明為什麼選這個答案</span></div></div>
        <h5 class="sp-h">第一部分：Passages 01–50 逐題解析（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>篇章</th><th>答案</th><th>逐題白話解析</th></tr></thead>
          <tbody>
            <tr><td class="strong">P01<br>溫柔的<br>水豚君</td><td class="strong">(1) C<br>(2) B<br>(3) A<br>(4) B</td><td>(1) 主詞 They（牠們）是複數，be 動詞要配 are。(2) 名詞 backs（背上）前面要用所有格 their（牠們的）。(3) great 字首是子音發音，「一位很棒的游泳者」用 a。(4) 主詞 a warm bath（一場暖暖的泡澡）是單數，be 動詞用 is。</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">第二部分：小小博士挑戰題（節錄）</h5>
        <div class="sp-q"><div class="qh"><em>博士挑戰</em>(201) Unit 1</div><p class="qb"><span class="sp-passage" style="display:block;margin:0;">Look! ______ five cute little rabbits playing in the grass.</span>(A) It is　(B) There are　(C) There is</p></div>
        <div class="sp-note"><b>正解 (B) There are</b><p>後面的數量是 five（五隻，複數），表示「有…」要用 There are！</p></div>
        <div class="sp-q"><div class="qh"><em>博士挑戰</em>(202) Unit 1</div><p class="qb"><span class="sp-passage" style="display:block;margin:0;">In the forest, I see ______ big owl sitting in the tall tree.</span>(A) a　(B) an　(C) two</p></div>
        <div class="sp-note"><b>正解 (A) a</b><p>注意空格後面緊接的是 big（子音 /b/ 開頭），不是直接接 owl，所以要選 a 喔！</p></div>
        <p class="sp-more">完整 1–220 題詳解收錄於正式版</p>`,
    },
  ],

  'CS-JH-EN-W01': [
    {
      tab: '封面與目錄',
      run: 'CS-JH-EN-W01 · 全書總覽與刷題攻略',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <p class="sp-kicker">【全 220 題全真精編版・適用國中七～九年級／會考衝刺 A++】</p>
          <h4 class="sp-book">國中英文時事素養克漏字 50 篇全真題本</h4>
          <p class="sp-sub">從必考文法掃雷、50 篇時事全真演練、A++ 魔王挑戰到逐題詳解</p>
        </div>
        <h5 class="sp-h">全書五大單元與解答總覽</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>單元</th><th>時事素養主題</th><th>篇數／題號</th></tr></thead>
          <tbody>
            <tr><td class="strong">Unit 1</td><td>AI 科技、社群媒體與數位防詐</td><td>P01–10｜第 1–40 題</td></tr>
            <tr><td class="strong">Unit 2</td><td>極端氣候、永續減塑與綠能生活</td><td>P11–20｜第 41–80 題</td></tr>
            <tr><td class="strong">Unit 3</td><td>台灣驕傲、運動熱潮與流行文化</td><td>P21–30｜第 81–120 題</td></tr>
            <tr><td class="strong">Unit 4</td><td>校園新制、身心健康與動物保育</td><td>P31–40｜第 121–160 題</td></tr>
            <tr><td class="strong">Unit 5</td><td>國際視野、太空探索與未來世界</td><td>P41–50｜第 161–200 題</td></tr>
            <tr><td class="strong">考前工具</td><td>刷題進度追蹤與必考文法速查</td><td>—</td></tr>
            <tr><td class="strong">解答別冊</td><td>1～220 題標準答案與考點解析</td><td>含 A++ 第 201–220 題</td></tr>
          </tbody>
        </table></div>
        <div class="sp-note">
          <b>◆ 琢學堂 CraftStudy 編輯部導讀｜本題本 A++ 滿分刷題三步驟</b>
          <p>▸ <b>Step 1｜1 分鐘考前掃雷：</b>作答每一單元前，先快速掃描「超高頻必考文法速查表」與該單元「必考文法公式表」，建立防錯雷達。</p>
          <p>▸ <b>Step 2｜計時全真演練：</b>建議每 5 篇（20 題）限時 18 分鐘完成，並挑戰壓軸「A++ 魔王陷阱挑戰題」，實戰訓練語境判讀與配速。</p>
          <p>▸ <b>Step 3｜錯題精修複盤：</b>對照書末【解答別冊】逐題核對文法考點，將失分題與易混字彙登錄至「個人錯題訂正表」，考前翻閱即能滿分定案。</p>
        </div>`,
    },
    {
      tab: 'Unit 1 實戰試題',
      run: 'Unit 1 · Passage 01 全真試題',
      html: `
        <div class="sp-block"><div class="lab">UNIT 01<small>P01–P10</small></div><div class="txt"><b>Unit 1｜AI 科技、社群媒體與數位防詐</b><span>Passages 01–10（第 1–40 題）＋ A++ 魔王挑戰題（第 201–204 題）</span></div></div>
        <h5 class="sp-h">Unit 1 必考文法公式與魔鬼陷阱特訓表（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>核心考點</th><th>必背黃金公式與句型</th><th>考場避雷針</th></tr></thead>
          <tbody>
            <tr><td class="strong">現在完成式 vs.<br>過去完成式</td><td>Since + 過去式／過去時間點，主句用 have/has + p.p.；Before + 過去式（比過去更早發生）用 had + p.p.</td><td>看到 last year／yesterday 只能用過去式，不可誤用現在完成式！</td></tr>
            <tr><td class="strong">花費四動詞對決</td><td>人 + spend + 時間/錢 + V-ing／on N；物/It + cost + 錢（三態同形）；It + take + 時間 + to V；人 + pay + 錢 + for N</td><td>spend 後面絕對不可接 to V；cost 過去式沒有 costed！</td></tr>
          </tbody>
        </table></div>
        <div class="sp-passage-head"><b>[P01] 生成式 AI 學習助手</b><i>Generative AI Homework Helper</i><span class="pt">★ 考點：現在完成式、花費動詞 spend、if 條件句、be used to V</span></div>
        <p class="sp-passage">Since generative AI tools became popular last year, the way junior high students study <u>(1)</u> a lot. Today, when Leo meets a difficult math problem, he no longer <u>(2)</u> hours looking for answers in thick books. Instead, he asks an AI tutor to explain the steps clearly. However, teachers warn that if a student simply <u>(3)</u> the AI's answer without thinking, he or she will learn nothing. AI should be used <u>(4)</u> us think deeper, not to do all the work for us.</p>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>作答</th><th>題號</th><th>(A)</th><th>(B)</th><th>(C)</th><th>(D)</th></tr></thead>
          <tbody>
            <tr><td class="c">[　]</td><td class="c strong">(1)</td><td class="en">changes</td><td class="en">changed</td><td class="en">has changed</td><td class="en">will change</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(2)</td><td class="en">spends</td><td class="en">takes</td><td class="en">costs</td><td class="en">pays</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(3)</td><td class="en">copy</td><td class="en">copies</td><td class="en">copied</td><td class="en">will copy</td></tr>
            <tr><td class="c">[　]</td><td class="c strong">(4)</td><td class="en">help</td><td class="en">helping</td><td class="en">helped</td><td class="en">to help</td></tr>
          </tbody>
        </table></div>
        <p class="sp-vocab"><b>【核心字彙與搭配】</b> generative AI (n.) 生成式 AI ｜ no longer 不再 ｜ explain (v.) 解釋 ｜ warn (v.) 警告 ｜ be used to + V 被用來…</p>`,
    },
    {
      tab: '逐題詳解',
      run: '解答 · 逐題考點與 A++ 魔王題解析',
      html: `
        <div class="sp-block"><div class="lab">ANSWER<small>KEY</small></div><div class="txt"><b>全真題本 1～220 題標準答案與核心考點解析</b><span>琢學堂｜CraftStudy　全真逐題解析與考點透析</span></div></div>
        <h5 class="sp-h">第一部分：Passages 01–50 標準答案與逐題考點（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>篇章</th><th>答案</th><th>逐題考點解析</th></tr></thead>
          <tbody>
            <tr><td class="strong">P01<br>生成式 AI<br>學習助手</td><td class="strong">(1) C<br>(2) A<br>(3) B<br>(4) D</td><td>(1) Since + 過去式，主句用現在完成式 has changed；(2) 人 + spend + 時間 + V-ing；(3) if 條件副詞子句用現在簡單式 copies 代未來；(4) be used to + 原形 V「被用來做…」。</td></tr>
            <tr><td class="strong">P02<br>短影音與<br>大腦專注力</td><td class="strong">(5) B<br>(6) D<br>(7) A<br>(8) C</td><td>(5) 動名詞片語 watching… 當主詞視為單數，配 makes；(6) 修飾事物 textbooks 用 boring，搭配 than 用 much more boring；(7) decide to + 原形 V（stop）；(8) that 子句缺主詞，用動名詞 reading。</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">第二部分：A++ 魔王陷阱挑戰題｜深度解析示範</h5>
        <div class="sp-q">
          <div class="qh"><em>A++</em>(201) Unit 1 壓軸辨析題</div>
          <p class="qb"><span class="sp-passage" style="display:block;margin:0;">My brother wants to know if the new AI robot _______ on sale next month. If it _______, he will save money to buy one.</span>(A) is ; will be　(B) will be ; is　(C) will be ; will be　(D) was ; is</p>
        </div>
        <div class="sp-note"><b>正解 (B)｜破題關鍵與魔王陷阱透析</b><p>第一格 if 放在 know 後面，是名詞子句「是否」，配 next month 用未來式 will be；第二格 if 為條件副詞子句「如果」，用現在式 is 代替未來。</p></div>
        <div class="sp-q">
          <div class="qh"><em>A++</em>(203) 過去的過去</div>
          <p class="qb"><span class="sp-passage" style="display:block;margin:0;">Before the police caught the scammer last night, he _______ more than twenty people online.</span>(A) cheats　(B) cheated　(C) has cheated　(D) had cheated</p>
        </div>
        <div class="sp-note"><b>正解 (D)</b><p>Before + 過去式 caught；「詐騙超過二十人」發生在「被抓」更早之前，屬於過去的過去，用過去完成式 had cheated。</p></div>
        <p class="sp-more">完整 1–220 題詳解收錄於正式版</p>`,
    },
  ],

  'CS-MS-EN-T01': [
    {
      tab: '目錄與架構',
      run: 'CS-MS-EN-T01 · 全書六大章節總覽',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <h4 class="sp-book">國高中英文寫作分級實戰講義</h4>
          <p class="sp-sub">從段落架構入門、三級範文對照、句型升級到考場速查箱</p>
        </div>
        <h5 class="sp-h">全書六大章節總覽</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>章節</th><th>單元名稱</th><th>收錄重點與篇數</th></tr></thead>
          <tbody>
            <tr><td class="strong">第一章</td><td>寫作架構入門</td><td>段落數選擇、三層結構與實例、3 分鐘草稿法、句子升級、八大地雷、閱卷指標與時間分配</td></tr>
            <tr><td class="strong">第二章</td><td>社會議題與科技思辨</td><td>Unit 01–04（生成式 AI、延後上學、短影音、社群 FOMO）</td></tr>
            <tr><td class="strong">第三章</td><td>個人經驗與成長反思</td><td>Unit 05–08（演講忘詞、家常菜與母愛、大雨畢旅、大隊接力掉棒）</td></tr>
            <tr><td class="strong">第四章</td><td>書信應用與問題解決</td><td>Unit 09–12（給校長建議信、外國筆友夜市、鼓勵好友、餐廳客訴信）</td></tr>
            <tr><td class="strong">第五章</td><td>圖表趨勢與現象分析</td><td>Unit 13–16（新聞來源、課後時間、外送環保、手搖飲健康）</td></tr>
            <tr><td class="strong">附錄</td><td>考場速查箱</td><td>三級轉承詞、萬用句型、圖表動詞、平庸字升級表、10 項自檢清單</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">1.1 英文作文一定要寫「兩段」嗎？</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>段落形式</th><th>常見考試與場合</th><th>建議字數</th></tr></thead>
          <tbody>
            <tr><td class="strong">單段式</td><td>國中段考、全民英檢初級、寫作新手練習</td><td>60–85 字</td></tr>
            <tr><td class="strong">兩段式</td><td>台灣高中段考、大學學測英文作文</td><td>120–160 字</td></tr>
            <tr><td class="strong">三至四段式</td><td>全民英檢中級以上、托福、雅思</td><td>180 字以上</td></tr>
          </tbody>
        </table></div>
        <p class="sp-vocab">最踏實的學習順序：先學會寫好「一個結構完整的段落」。單段寫穩了，遇到兩段式題目，只是把兩個完整段落疊在一起、各自負責題目指定的一半任務。</p>`,
    },
    {
      tab: 'Unit 01 三級範文',
      run: 'Unit 01 · 同一題目的三級範文對照',
      html: `
        <div class="sp-block"><div class="lab">UNIT 01<small>社會議題</small></div><div class="txt"><b>Unit 01｜生成式 AI 對中學生學習的利與弊</b><span>Generative AI in Education: Helpful Tool or Distraction?</span></div></div>
        <div class="sp-note"><b>◆ 題目說明與審題方向</b><p>這是最標準的「雙面討論＋平衡立場」題。不要一面倒稱讚或反對，先客觀各寫一點好壞，再提出「善用但不依賴」的使用原則，文章最穩。</p></div>
        <div class="sp-essay">
          <div class="eh">第一級｜國中初階版　〔單段架構・77 字〕</div>
          <p class="eb">Many students use AI like ChatGPT to do homework today. On the one hand, AI is very helpful. It can explain hard math problems and check our English grammar quickly. On the other hand, some students become lazy because they just copy answers from AI. In my opinion, AI is a good tool, not a teacher. We should try to think by ourselves first, and then use AI to check our work. This way, we can really learn.</p>
          <div class="ef">▸ 結構拆解：第 1 句點題 → On the one hand 講好處 → On the other hand 講壞處 → In my opinion 立場與做法 → 末句收尾。</div>
        </div>
        <div class="sp-essay">
          <div class="eh">第二級｜高中初階版　〔學測兩段式・118 字〕</div>
          <p class="eb">Nowadays, generative AI tools like ChatGPT have become very popular among students. On the one hand, they work like helpful tutors that explain difficult ideas and give instant feedback on writing. On the other hand, depending too much on AI can make students lazy. If they always let machines solve problems for them, their critical thinking skills will slowly become weaker.</p>
          <p class="eb">In my opinion, AI should be a study assistant rather than a replacement for our own minds. To use it wisely, we must try to solve problems by ourselves first before asking AI for help. Besides, we should always double-check AI's answers because it can still make mistakes. Technology helps us grow only when we use it responsibly.</p>
          <div class="ef">▸ 升級關鍵：拆成標準兩段，把 very helpful 換成 work like helpful tutors，並用 If 條件句把「依賴的後果」寫具體。</div>
        </div>
        <div class="sp-essay">
          <div class="eh">第三級｜高中進階版　〔學測頂標水準・150 字〕</div>
          <p class="eb">The rapid proliferation of generative artificial intelligence has sparked fierce debate within secondary school classrooms. On the one hand, AI tools act as tireless personal tutors, capable of breaking down complex equations, summarizing dense texts, and offering instant feedback on language usage. On the other hand, critics rightly warn that over-reliance on these algorithms breeds intellectual laziness…</p>
        </div>
        <p class="sp-more">第三級完整範文與亮點解析收錄於正式版</p>`,
    },
    {
      tab: '用字升級速查',
      run: 'Unit 01 升級對照 · 附錄四／附錄五',
      html: `
        <h5 class="sp-h">Unit 01｜用字與句型三級升級對照</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>中文意思</th><th>第一級</th><th>第二級</th><th>第三級</th></tr></thead>
          <tbody>
            <tr><td class="strong">快速普及</td><td class="en">Many students use… today</td><td class="en">…have become very popular</td><td class="en">The rapid proliferation of…</td></tr>
            <tr><td class="strong">讓人變懶</td><td class="en">some students become lazy</td><td class="en">depending too much makes students lazy</td><td class="en">over-reliance breeds intellectual laziness</td></tr>
            <tr><td class="strong">工具而非取代</td><td class="en">a good tool, not a teacher</td><td class="en">a study assistant rather than a replacement</td><td class="en">a cognitive co-pilot rather than an autopilot</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">附錄四｜高頻「平庸字 → 頂標字」考場替換速查表（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>平庸字</th><th>中階穩健替換</th><th>進階亮點替換</th><th>考場實用搭配</th></tr></thead>
          <tbody>
            <tr><td class="en strong">very important</td><td class="en">essential / crucial / vital</td><td class="en">indispensable / paramount</td><td class="en">play a vital role in…</td></tr>
            <tr><td class="en strong">good / helpful</td><td class="en">beneficial / valuable</td><td class="en">constructive / transformative</td><td class="en">prove beneficial to students</td></tr>
            <tr><td class="en strong">bad / harmful</td><td class="en">negative / damaging</td><td class="en">detrimental / counterproductive</td><td class="en">have a detrimental impact on…</td></tr>
            <tr><td class="en strong">make / cause</td><td class="en">lead to / result in</td><td class="en">trigger / breed / spark</td><td class="en">spark fierce debate</td></tr>
            <tr><td class="en strong">use</td><td class="en">rely on / adopt / apply</td><td class="en">harness / utilize / leverage</td><td class="en">harness the benefits of AI</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">附錄五｜交卷前 2 分鐘「十項必查清單」</h5>
        <ul class="sp-check">
          <li>01. 是否完整回答題目所有子問題？</li>
          <li>06. 單數可數名詞前是否都有加 a／the／my？</li>
          <li>02. 全篇主要時態是否統一？</li>
          <li>07. 有沒有把兩個句子只用逗號黏在一起？</li>
          <li>03. 第三人稱單數動詞是否記得加 -s？</li>
          <li>08. 有沒有寫出 Although…but 或 Because…so？</li>
          <li>04. 有沒有在同一句放了 be 動詞＋原形動詞？</li>
          <li>09. 句首大寫、專有名詞大寫與句尾標點齊全嗎？</li>
          <li>05. 表某地「有」是用 There is/are（非 have）？</li>
          <li>10. 總字數是否達到題目標準且字跡工整？</li>
        </ul>`,
    },
  ],

  'CS-JH-MA-T02': [
    {
      tab: '本書架構',
      run: 'CS-JH-MA-T02 · 本書架構與使用方式',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <p class="sp-kicker">【108 課綱不分版本適用・零幾何畫圖純算式版】</p>
          <h4 class="sp-book">國中會考數學｜全代數一冊通</h4>
          <p class="sp-sub">12 章純代數核心重點 × 基礎／素養／進階分層刷題 × 不跳步詳解</p>
        </div>
        <h5 class="sp-h">每一章都用同一套三段式結構</h5>
        <div class="sp-two">
          <div class="sp-card is-strong"><b>① 觀念速覽三線表</b>公式、適用條件與常見陷阱並排整理，一眼看完整章重點。</div>
          <div class="sp-card"><b>② 分層刷題</b>基礎題穩住分數 → 素養題練閱讀理解 → 進階題拉開差距。</div>
          <div class="sp-card"><b>③ 不跳步詳解</b>每一步都寫出「為什麼這樣算」，最後附驗算，自學也看得懂。</div>
          <div class="sp-card"><b>④ 純算式編排</b>不需要畫圖，專心把代數運算練到又快又準。</div>
        </div>
        <h5 class="sp-h">收錄範圍（規劃中）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>章</th><th>主題</th><th>章</th><th>主題</th></tr></thead>
          <tbody>
            <tr><td class="c strong">1</td><td>整數與分數的運算</td><td class="c strong">7</td><td>平方根與近似值</td></tr>
            <tr><td class="c strong">2</td><td>一元一次方程式</td><td class="c strong">8</td><td>因式分解</td></tr>
            <tr><td class="c strong">3</td><td>二元一次聯立方程式</td><td class="c strong">9</td><td>一元二次方程式</td></tr>
            <tr><td class="c strong">4</td><td>比與比例式</td><td class="c strong">10</td><td>等差數列與等差級數</td></tr>
            <tr><td class="c strong">5</td><td>一元一次不等式</td><td class="c strong">11</td><td>線型函數</td></tr>
            <tr><td class="c strong">6</td><td>乘法公式與多項式</td><td class="c strong">12</td><td>二次函數</td></tr>
          </tbody>
        </table></div>`,
    },
    {
      tab: '觀念表＋分層題',
      run: '第 6 章 · 乘法公式與多項式',
      html: `
        <div class="sp-block"><div class="lab">CH. 06<small>代數</small></div><div class="txt"><b>第 6 章｜乘法公式與多項式</b><span>觀念速覽三線表 ＋ 基礎／素養／進階分層刷題</span></div></div>
        <h5 class="sp-h">觀念速覽三線表</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>公式</th><th>展開形式</th><th>常見陷阱與速算</th></tr></thead>
          <tbody>
            <tr><td class="strong">和的平方</td><td class="en">(a + b)² = a² + 2ab + b²</td><td>不是 a² + b²，中間項 2ab 最常漏</td></tr>
            <tr><td class="strong">差的平方</td><td class="en">(a − b)² = a² − 2ab + b²</td><td>最後一項 b² 永遠是正的</td></tr>
            <tr><td class="strong">平方差</td><td class="en">(a + b)(a − b) = a² − b²</td><td>速算：101 × 99 = 100² − 1² = 9999</td></tr>
          </tbody>
        </table></div>
        <div class="sp-q"><div class="qh"><em>基礎</em>利用乘法公式速算</div><p class="qb">計算 99² 的值。</p></div>
        <div class="sp-q"><div class="qh"><em>素養</em>生活情境列式</div><p class="qb">一塊正方形菜園的邊長是 x 公尺。若每邊都加長 3 公尺，菜園面積會增加多少平方公尺？（以 x 表示）</p></div>
        <div class="sp-q"><div class="qh"><em>進階</em>公式變形</div><p class="qb">已知 a + b = 7、ab = 10，求 a² + b² 與 (a − b)² 的值。</p></div>
        <p class="sp-ans">參考答案：基礎 9801｜素養 (6x + 9) 平方公尺｜進階 a² + b² = 29、(a − b)² = 9（完整詳解收錄於正式版）</p>`,
    },
    {
      tab: '不跳步詳解',
      run: '第 9 章 · 一元二次方程式素養題詳解',
      html: `
        <div class="sp-block"><div class="lab">CH. 09<small>例題</small></div><div class="txt"><b>例題｜一元二次方程式・營收應用</b><span>示範：從列式、化簡、因式分解到檢驗與驗算，一步都不跳</span></div></div>
        <div class="sp-q"><div class="qh"><em>素養</em>題目</div><p class="qb">某文具店販售一款筆記本。調查發現，若每本定價 x 元，每天可以賣出 (100 − 2x) 本。店長希望每天營收剛好是 1200 元，請問每本應定價多少元？</p></div>
        <ol class="sp-steps">
          <li><div><b>列式：</b>營收 ＝ 單價 × 數量 ⇒ <span class="sp-math">x(100 − 2x) = 1200</span></div></li>
          <li><div><b>展開並移項：</b><span class="sp-math">100x − 2x² = 1200</span> ⇒ <span class="sp-math">2x² − 100x + 1200 = 0</span></div></li>
          <li><div><b>同除以 2 化簡：</b><span class="sp-math">x² − 50x + 600 = 0</span>（數字變小，計算更不容易錯）</div></li>
          <li><div><b>十字交乘：</b>找兩數相乘為 600、相加為 −50 ⇒ −20 與 −30 ⇒ <span class="sp-math">(x − 20)(x − 30) = 0</span></div></li>
          <li><div><b>求解：</b><span class="sp-math">x = 20</span> 或 <span class="sp-math">x = 30</span></div></li>
          <li><div><b>檢驗題意：</b>賣出的本數 100 − 2x 必須大於 0 ⇒ x &lt; 50，兩個解都合理。</div></li>
        </ol>
        <div class="sp-note"><b>驗算</b><p>x = 20：賣出 60 本，20 × 60 = 1200 ✓　x = 30：賣出 40 本，30 × 40 = 1200 ✓</p><p><b>答：</b>每本定價 20 元或 30 元。若希望賣出比較多本，選 20 元。</p></div>
        <div class="sp-note"><b>常見失分</b><p>① 沒有先同除以 2，數字太大容易算錯　② 只寫出一個解　③ 忘記檢驗「本數必須為正」</p></div>`,
    },
  ],

  'CS-UN-CS-G01': [
    {
      tab: 'SIC/XE 相容機制',
      run: 'Chapter 1 · SIC 與 SIC/XE 向下相容',
      html: `
        <h5 class="sp-h">為什麼舊版 SIC 機器碼可以直接放進 SIC/XE 執行？</h5>
        <pre class="sp-mono">[SIC 24-bit]      | Opcode (8 bits, 尾碼必為 00) | x(1) | Address (15 bits) |
[SIC/XE Format 3] | Opcode (6) | n | i | x | b | p | e |   disp (12 bits)   |</pre>
        <div class="sp-note"><b>相容關鍵</b><p>硬體讀到 n = 0、i = 0 時啟動相容模式，把 b、p、e 與 12-bit disp 合併，還原成 15-bit 絕對位址。</p></div>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>項目</th><th>標準版 SIC</th><th>進階版 SIC/XE</th></tr></thead>
          <tbody>
            <tr><td class="strong">記憶體上限</td><td>32 KB（2¹⁵ bytes）</td><td>1 MB（2²⁰ bytes）</td></tr>
            <tr><td class="strong">定址模式</td><td>Direct／Indexed</td><td>Immediate (#)／Indirect (@)／PC 與 Base Relative</td></tr>
          </tbody>
        </table></div>`,
    },
    {
      tab: 'nixbpe 位移手算',
      run: 'Chapter 2 · Format 3／4 位移量規則',
      html: `
        <h5 class="sp-h">PC-Relative 與 Base-Relative 位移量判斷</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>模式</th><th>b, p, e</th><th>位移公式</th><th>範圍限制</th></tr></thead>
          <tbody>
            <tr><td class="strong">PC-Relative（優先）</td><td class="c">0, 1, 0</td><td class="en">disp = TA − (PC)</td><td>−2048 ～ +2047（有號二補數）</td></tr>
            <tr><td class="strong">Base-Relative（備援）</td><td class="c">1, 0, 0</td><td class="en">disp = TA − (B)</td><td>0 ～ 4095（無號）</td></tr>
            <tr><td class="strong">Extended Format 4</td><td class="c">0, 0, 1</td><td>直接填 20-bit TA</td><td>需補寫 M Record</td></tr>
          </tbody>
        </table></div>
        <div class="sp-note"><b>常錯提醒</b><p>算 disp 時，(PC) 永遠是<b>下一條指令的位址</b>，不是目前這條；負數一定要轉成 12-bit 二補數（3 位十六進位）。</p></div>`,
    },
    {
      tab: 'Two-Pass 流程',
      run: 'Chapter 2 · Two-Pass Assembler 與 Object Program',
      html: `
        <div class="sp-two">
          <div class="sp-card is-strong"><b>Pass 1｜計算位址、建表</b>掃描原始碼並維護 LOCCTR，把所有 Label 與位址記入 SYMTAB，解決 Forward Reference。</div>
          <div class="sp-card"><b>Pass 2｜查表組裝、產碼</b>查 OPTAB 與 SYMTAB 組出機器碼，輸出 H／T／M／E 四類紀錄。</div>
        </div>
        <h5 class="sp-h">Object Program 紀錄格式</h5>
        <pre class="sp-mono">H ^ 程式名稱(6) ^ 起始位址(6) ^ 總長度(6)
T ^ 起始位址(6) ^ 長度(2, 最多 1E) ^ 機器碼內容…
M ^ 修正位址(6) ^ 半位元組數(2, Format 4 填 05)
E ^ 第一條可執行指令位址(6)</pre>`,
    },
  ],

  'CS-SH-EN-W01': [
    {
      tab: '拆句與檢查步驟',
      run: 'Part 1 · 考場中譯英拆句步驟',
      html: `
        <h5 class="sp-h">考場 6 分鐘拆句與檢查步驟</h5>
        <ol class="sp-steps">
          <li><div><b>抓主幹：</b>先圈出中文的「主詞＋動詞＋受詞」，修飾語留到後面再安插。</div></li>
          <li><div><b>定時態：</b>社會現象與事實用現在式；近年趨勢搭配 over the past few years 用現在完成式。</div></li>
          <li><div><b>用搭配詞：</b>優先寫自然搭配（如「造成威脅」pose a threat to），避免逐字硬翻。</div></li>
          <li><div><b>安全改寫：</b>拼不出來的字，寧可換成有把握的同義字，避免拼錯被扣分。</div></li>
          <li><div><b>快速掃描：</b>最後 1 分鐘檢查：一句一個主要動詞、三單 -s、冠詞與單複數、介系詞後接 V-ing。</div></li>
        </ol>`,
    },
    {
      tab: '第 01 篇雙軌解析',
      run: 'Theme 1 · 第 01 篇範例與解析',
      html: `
        <div class="sp-block"><div class="lab">NO. 01<small>科技</small></div><div class="txt"><b>第 01 篇｜人工智慧輔助學習的利與弊</b><span>中譯英兩句・穩健版與進階版對照</span></div></div>
        <div class="sp-note"><b>中文題目</b><p>① 隨著人工智慧的快速發展，越來越多的學生開始利用數位工具來輔助學習。</p><p>② 然而，如果過度依賴這些科技，他們可能會逐漸失去獨立思考與解決問題的能力。</p></div>
        <div class="sp-essay"><div class="eh">穩健安全版（低失誤寫法）</div><p class="eb" style="text-indent:0">① With the rapid development of artificial intelligence, more and more students have started using digital tools to help their learning.<br>② However, if they depend too much on these technologies, they may slowly lose the ability to think independently and solve problems.</p></div>
        <div class="sp-essay"><div class="eh">進階用字版</div><p class="eb" style="text-indent:0">① With the rapid advancement of AI, a growing number of students have begun utilizing digital tools to facilitate their studies.<br>② Nevertheless, over-reliance on such technologies may gradually erode their capacity for independent thinking and problem-solving.</p></div>`,
    },
    {
      tab: '同義替換速查',
      run: 'Part 3 · 考場同義詞替換表',
      html: `
        <h5 class="sp-h">高頻同義詞對照（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>中文語意</th><th>安全字</th><th>進階替換</th></tr></thead>
          <tbody>
            <tr><td class="strong">重要／關鍵</td><td class="en">very important</td><td class="en">crucial / vital / essential / indispensable</td></tr>
            <tr><td class="strong">顯著地</td><td class="en">greatly / a lot</td><td class="en">significantly / dramatically / substantially</td></tr>
            <tr><td class="strong">年輕世代</td><td class="en">young people</td><td class="en">the younger generation / adolescents</td></tr>
            <tr><td class="strong">改善／提升</td><td class="en">improve / make better</td><td class="en">enhance / boost / elevate / refine</td></tr>
          </tbody>
        </table></div>
        <div class="sp-note"><b>常見扣分細節</b><p>☐ emphasize／discuss／reach 直接接受詞，不加 about 或 to。</p><p>☐ suggest 後接 V-ing 或 that + S + 原形動詞，不寫 suggest sb. to V。</p></div>`,
    },
  ],
};

/* 雙冊優惠組的試閱：直接沿用兩本書的內頁 */
SAMPLE_PAGES['CS-JH-EN-B01'] = [
  Object.assign({}, SAMPLE_PAGES['CS-JH-EN-W01'][1], { tab: '克漏字・實戰試題' }),
  Object.assign({}, SAMPLE_PAGES['CS-MS-EN-T01'][1], { tab: '寫作・三級範文' }),
  Object.assign({}, SAMPLE_PAGES['CS-JH-EN-W01'][2], { tab: '克漏字・逐題詳解' }),
];

/* 沒有拿到正式檔案的書，試閱頁上方會顯示這行提醒 */
const SAMPLE_NOTICES = {
  'CS-JH-MA-T02': '排版示意樣張・正式內容以出版品為準',
};
