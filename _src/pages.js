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
          <h4 class="sp-book">國小英文知識素養特訓<br>克漏字 50 篇</h4>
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
      run: 'Unit 1 · Passage 01',
      html: `
        <div class="sp-block"><div class="lab">UNIT 01<small>P01–P10</small></div><div class="txt"><b>Unit 1｜神奇動物王國與可愛寵物</b><span>Passages 01–10（第 1–40 題）＋ 小小博士挑戰題（第 201–204 題）</span></div></div>
        <h5 class="sp-h">Unit 1 單元文法小抄與易錯提醒（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>核心重點</th><th>規則</th><th>易錯提醒</th></tr></thead>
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
        <div class="sp-block"><div class="lab">ANSWER<small>KEY</small></div><div class="txt"><b>1–220 題答案與解析</b><span>每一題都用白話說明為什麼選這個答案</span></div></div>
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
      run: 'CS-JH-EN-W01 · 全書總覽與使用方法',
      html: `
        <div class="sp-cover">
          <div class="sp-logo" data-logo></div>
          <p class="sp-kicker">JUNIOR HIGH ENGLISH CLOZE・國中七～九年級・會考</p>
          <h4 class="sp-book">國中英文時事素養克漏字 50 篇</h4>
          <p class="sp-sub">常考文法複習・50 篇時事短文・A++ 挑戰題・逐題詳解</p>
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
            <tr><td class="strong">考前工具</td><td>刷題進度追蹤與常考文法速查</td><td>—</td></tr>
            <tr><td class="strong">解答別冊</td><td>1～220 題標準答案與考點解析</td><td>含 A++ 第 201–220 題</td></tr>
          </tbody>
        </table></div>
        <div class="sp-note">
          <b>使用說明｜三個步驟</b>
          <p>• <b>Step 1｜考前複習：</b>作答每一單元前，先花 1 分鐘看過「高頻文法速查表」和該單元的「文法公式表」，記住容易出錯的地方。</p>
          <p>• <b>Step 2｜計時練習：</b>建議每 5 篇（20 題）在 18 分鐘內完成，再做單元最後的「A++ 挑戰題」，練習看懂上下文和分配作答時間。</p>
          <p>• <b>Step 3｜訂正錯題：</b>對照書末的解答逐題核對考點，把答錯的題目和容易混淆的字寫進「錯題訂正表」，考前再翻閱複習。</p>
        </div>`,
    },
    {
      tab: 'Unit 1 試題',
      run: 'Unit 1 · Passage 01',
      html: `
        <div class="sp-block"><div class="lab">UNIT 01<small>P01–P10</small></div><div class="txt"><b>Unit 1｜AI 科技、社群媒體與數位防詐</b><span>Passages 01–10（第 1–40 題）＋ A++ 挑戰題（第 201–204 題）</span></div></div>
        <h5 class="sp-h">Unit 1 文法公式與易錯重點（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>核心考點</th><th>核心公式與句型</th><th>考場易錯提醒</th></tr></thead>
          <tbody>
            <tr><td class="strong">現在完成式 vs.<br>過去完成式</td><td>Since + 過去式／過去時間點，主句用 have/has + p.p.；Before + 過去式（比過去更早發生）用 had + p.p.</td><td>看到 last year／yesterday 只能用過去式，不可誤用現在完成式！</td></tr>
            <tr><td class="strong">花費四動詞對決</td><td>人 + spend + 時間/錢 + V-ing／on N；物/It + cost + 錢（三態同形）；It + take + 時間 + to V；人 + pay + 錢 + for N</td><td>spend 後面不可接 to V；cost 過去式沒有 costed！</td></tr>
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
      run: '解答 · 逐題考點與 A++ 挑戰題解析',
      html: `
        <div class="sp-block"><div class="lab">ANSWER<small>KEY</small></div><div class="txt"><b>1～220 題答案與考點解析</b><span>每一題都有考點說明</span></div></div>
        <h5 class="sp-h">第一部分：Passages 01–50 標準答案與逐題考點（節錄）</h5>
        <div class="sp-scroll"><table class="sp-table">
          <thead><tr><th>篇章</th><th>答案</th><th>逐題考點解析</th></tr></thead>
          <tbody>
            <tr><td class="strong">P01<br>生成式 AI<br>學習助手</td><td class="strong">(1) C<br>(2) A<br>(3) B<br>(4) D</td><td>(1) Since + 過去式，主句用現在完成式 has changed；(2) 人 + spend + 時間 + V-ing；(3) if 條件副詞子句用現在簡單式 copies 代未來；(4) be used to + 原形 V「被用來做…」。</td></tr>
            <tr><td class="strong">P02<br>短影音與<br>大腦專注力</td><td class="strong">(5) B<br>(6) D<br>(7) A<br>(8) C</td><td>(5) 動名詞片語 watching… 當主詞視為單數，配 makes；(6) 修飾事物 textbooks 用 boring，搭配 than 用 much more boring；(7) decide to + 原形 V（stop）；(8) that 子句缺主詞，用動名詞 reading。</td></tr>
          </tbody>
        </table></div>
        <h5 class="sp-h">第二部分：A++ 挑戰題（節錄）</h5>
        <div class="sp-q">
          <div class="qh"><em>A++</em>(201) Unit 1 壓軸辨析題</div>
          <p class="qb"><span class="sp-passage" style="display:block;margin:0;">My brother wants to know if the new AI robot _______ on sale next month. If it _______, he will save money to buy one.</span>(A) is ; will be　(B) will be ; is　(C) will be ; will be　(D) was ; is</p>
        </div>
        <div class="sp-note"><b>正解 (B)</b><p>第一格 if 放在 know 後面，是名詞子句「是否」，配 next month 用未來式 will be；第二格 if 為條件副詞子句「如果」，用現在式 is 代替未來。</p></div>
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
            <tr><td class="strong">單段式</td><td>國中段考、寫作新手練習</td><td>60–85 字</td></tr>
            <tr><td class="strong">兩段式</td><td>台灣高中段考、學測英文作文（至少 120 字）、全民英檢中級（約 120 字）</td><td>120–160 字</td></tr>
            <tr><td class="strong">三至四段式</td><td>雅思等國際考試的長篇作文</td><td>250 字以上</td></tr>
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
          <div class="eh">第一級｜國中初階版　〔單段架構・78 字〕</div>
          <p class="eb">Many students use AI like ChatGPT to do homework today. On the one hand, AI is very helpful. It can explain hard math problems and check our English grammar quickly. On the other hand, some students become lazy because they just copy answers from AI. In my opinion, AI is a good tool, not a teacher. We should try to think by ourselves first, and then use AI to check our work. This way, we can really learn.</p>
          <div class="ef">▸ 結構拆解：第 1 句點題 → On the one hand 講好處 → On the other hand 講壞處 → In my opinion 立場與做法 → 末句收尾。</div>
        </div>
        <div class="sp-essay">
          <div class="eh">第二級｜高中初階版　〔學測兩段式・119 字〕</div>
          <p class="eb">Nowadays, generative AI tools like ChatGPT have become very popular among students. On the one hand, they work like helpful tutors that explain difficult ideas and give instant feedback on writing. On the other hand, depending too much on AI can make students lazy. If they always let machines solve problems for them, their critical thinking skills will slowly become weaker.</p>
          <p class="eb">In my opinion, AI should be a study assistant rather than a replacement for our own minds. To use it wisely, we must try to solve problems by ourselves first before asking AI for help. Besides, we should always double-check AI's answers because it can still make mistakes. Technology helps us grow only when we use it responsibly.</p>
          <div class="ef">▸ 升級關鍵：拆成標準兩段，把 very helpful 換成 work like helpful tutors，並用 If 條件句把「依賴的後果」寫具體。</div>
        </div>
        <div class="sp-essay">
          <div class="eh">第三級｜高中進階版　〔學測進階程度・150 字〕</div>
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
        <h5 class="sp-h">附錄四｜常見「平庸字 → 進階字」替換表（節錄）</h5>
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
  // v53：新上架的 10 本（內容取自正式檔；pages_v53.py 產生）
  'CS-EL-EN-W02': [
    {
      tab: '目錄',
      run: 'CS-EL-EN-W02 · 全書目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">ELEMENTARY ENGLISH READING &amp; GRAMMAR</p><h4 class="sp-book">國小中年級美語閱讀學習單</h4><p class="sp-sub">每個單元：閱讀短文・核心單字・實用片語・文法重點・綜合練習</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單元</th><th>主題</th><th>核心文法</th></tr></thead><tbody><tr><td class="strong">UNIT 01</td><td>A Sunny Day at the Park</td><td>Be 動詞＋場所介系詞 in／on／under／near</td></tr><tr><td class="strong">UNIT 02</td><td>My Little Pet, Coco</td><td>第三人稱單數 has／likes＋can／can’t</td></tr><tr><td class="strong">UNIT 03</td><td>Yummy Lunch at School</td><td>Do／Does… like?＋可數與不可數名詞</td></tr><tr><td class="strong">UNIT 04</td><td>What Are You Doing, Mom?</td><td>現在進行式＋居家房間</td></tr><tr><td class="strong">UNIT 05</td><td>My Happy Family &amp; Jobs</td><td>人稱代名詞與所有格＋a／an</td></tr><tr><td class="strong">UNIT 06</td><td>Rainy Days and Sunny Days</td><td>How’s the weather?＋on＋星期</td></tr><tr><td class="strong">UNIT 07</td><td>My Busy School Day</td><td>at＋幾點鐘＋時間說法</td></tr><tr><td class="strong">UNIT 08</td><td>A Fun Trip to the Zoo</td><td>There is／There are＋How many</td></tr><tr><td class="strong">UNIT 09</td><td>In My Schoolbag</td><td>this／that／these／those＋所有格 ’s</td></tr><tr><td class="strong">UNIT 10</td><td>Let’s Go to the Supermarket!</td><td>Let’s／Don’t＋How much</td></tr><tr><td class="strong">附錄</td><td>核心單字總表・文法速查表・綜合測驗</td><td>解答與全文中譯</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>每個單元照「閱讀短文 → 核心單字 → 實用片語 → 文法重點 → 綜合練習」的順序，適合國小三、四年級一週做一個單元。</p></div>`,
    },
    {
      tab: '閱讀與單字',
      run: 'UNIT 01 · A Sunny Day at the Park',
      html: `<div class="sp-block"><div class="lab">UNIT 01<small>閱讀短文</small></div><div class="txt"><b>A Sunny Day at the Park（公園裡的晴朗一天）</b><span>文法重點：Be 動詞 am／is／are＋場所介系詞</span></div></div><p class="sp-passage">Today is a sunny Sunday. My brother Leo and I are at the park. Look! There is a big green tree near the pond. A small yellow bird is in the tree, and two cute ducks are in the pond. Where is our dog, Lucky? He is under the bench! My red kite is on the grass. Some kids are near the slide. We are not tired. We are very happy today!</p><h5 class="sp-h">核心單字（節錄）</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單字</th><th>音節</th><th>中文</th><th>例句</th></tr></thead><tbody><tr><td class="strong en">sunny</td><td class="en">sun-ny</td><td>晴朗的</td><td class="en">Today is a sunny day.</td></tr><tr><td class="strong en">pond</td><td class="en">pond</td><td>池塘</td><td class="en">Two ducks swim in the pond.</td></tr><tr><td class="strong en">bench</td><td class="en">bench</td><td>長椅</td><td class="en">Grandpa sits on the bench.</td></tr><tr><td class="strong en">kite</td><td class="en">kite</td><td>風箏</td><td class="en">I have a red kite.</td></tr><tr><td class="strong en">slide</td><td class="en">slide</td><td>溜滑梯</td><td class="en">The kids like the slide.</td></tr></tbody></table></div><div class="sp-note"><b>易錯對照</b><p>× My brother and I is happy. → ○ My brother and I are happy.（兩個人是複數，用 are）</p><p>× A bird is on the tree. → ○ A bird is in the tree.（小鳥停在枝葉間用 in；長在樹上的果實才用 on）</p></div><p class="sp-more">實用片語、文法重點和 UNIT 02–10 收錄於正式版</p>`,
    },
    {
      tab: '練習與解答',
      run: 'UNIT 01 · 綜合練習與解答（節錄）',
      html: `<div class="sp-block"><div class="lab">UNIT 01<small>綜合練習</small></div><div class="txt"><b>Part A 閱讀選擇・Part C 文法填空</b><span>節錄；答案和全文中譯在書末</span></div></div><div class="sp-q"><div class="qh">1.</div><p class="qb"><span class="en">How is the weather today?</span><span class="sp-opts en">(A) It is rainy.　(B) It is sunny.　(C) It is windy.</span></p></div><div class="sp-q"><div class="qh">2.</div><p class="qb"><span class="en">What is in the pond?</span><span class="sp-opts en">(A) A yellow bird.　(B) A red kite.　(C) Two cute ducks.</span></p></div><div class="sp-q"><div class="qh">3.</div><p class="qb"><span class="en">Where is Lucky the dog?</span><span class="sp-opts en">(A) Under the bench.　(B) In the tree.　(C) Near the slide.</span></p></div><div class="sp-q"><div class="qh">C1.</div><p class="qb"><span class="en">I ______ a student, and my sister ______ a student, too.</span><span class="sp-opts en">( am / is / are )</span></p></div><div class="sp-q"><div class="qh">C2.</div><p class="qb"><span class="en">Two cute ducks ______ swimming in the pond.</span><span class="sp-opts en">( am / is / are )</span></p></div><h5 class="sp-h">解答（節錄）</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">1</td><td class="c nw">(B)</td><td>Today is a sunny Sunday.</td></tr><tr><td class="strong c nw">2</td><td class="c nw">(C)</td><td>two cute ducks are in the pond</td></tr><tr><td class="strong c nw">3</td><td class="c nw">(A)</td><td>He is under the bench!</td></tr><tr><td class="strong c nw">C1</td><td class="c nw">am；is</td><td>I 配 am；my sister 單數配 is</td></tr><tr><td class="strong c nw">C2</td><td class="c nw">are</td><td>two ducks 是複數</td></tr></tbody></table></div><p class="sp-more">單字測驗、句子重組、仿寫和其他 9 個單元收錄於正式版</p>`,
    },
  ],
  'CS-EL-EN-W03': [
    {
      tab: '目錄',
      run: 'CS-EL-EN-W03 · 全書目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">ELEMENTARY ENGLISH TRANSLATION DRILLBOOK</p><h4 class="sp-book">國小英文中翻英 300 句特訓本</h4><p class="sp-sub">12 個句型單元＋2 回總複習，共 300 句，附參考解答</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單元</th><th>句型</th><th class="nw">句數</th></tr></thead><tbody><tr><td class="strong">UNIT 01</td><td>身分、外觀與 Be 動詞（am／is／are）</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 02</td><td>There is／There are 與位置</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 03</td><td>日常習慣（現在簡單式＋三單 -s）</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 04</td><td>現在簡單式否定與問答（do／does）</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 05</td><td>現在進行式（be＋V-ing）</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 06</td><td>can、祈使句與 Let’s</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 07</td><td>過去式 was／were 與規則動詞 -ed</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 08</td><td>不規則過去式與 did</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 09</td><td>未來式 will／be going to</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 10</td><td>時間、天氣與交通（in／on／at／by）</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 11</td><td>5W1H 問句</td><td class="c nw">20</td></tr><tr><td class="strong">UNIT 12</td><td>連接詞 and／but／or／because／so</td><td class="c nw">20</td></tr><tr><td class="strong">總複習</td><td>A 四種時態混合・B 情境短文翻譯</td><td class="c nw">60</td></tr><tr><td class="strong">解答篇</td><td>全書 300 句參考解答</td><td class="c nw"></td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>每個單元先做 Part 1「填關鍵字」，熟悉句型骨架後，再做 Part 2「整句翻譯」。翻完對照書末解答，括號裡的是也對的其他寫法。</p></div>`,
    },
    {
      tab: '句型與填空',
      run: 'UNIT 01 · 身分、外觀與 Be 動詞',
      html: `<div class="sp-block"><div class="lab">UNIT 01<small>句型骨架</small></div><div class="txt"><b>身分、外觀與 Be 動詞句</b><span>am／is／are</span></div></div><div class="sp-formula"><b>基本骨架</b><span style="font-family:inherit">主詞＋am／is／are＋名詞／形容詞／地點　例：My father is a doctor.</span></div><div class="sp-points"><p>① 中文沒有「是」字，英文形容詞前面也要加 Be 動詞：× I happy. → ○ I am happy.</p><p>② 單數可數名詞前面別漏掉 a／an：○ She is a student. ／ He is an honest boy.</p></div><h5 class="sp-h">Part 1　句型骨架填空翻譯（節錄）</h5><div class="sp-q"><div class="qh">01.</div><p class="qb"><span>我是一名國小學生。</span><span class="sp-opts">→ ______ ______ a primary school student.</span></p></div><div class="sp-q"><div class="qh">02.</div><p class="qb"><span>她是我最好的朋友。</span><span class="sp-opts">→ ______ ______ my ______ ______.</span></p></div><div class="sp-q"><div class="qh">05.</div><p class="qb"><span>他們不是我的同班同學。</span><span class="sp-opts">→ ______ ______ my ______.</span></p></div><div class="sp-q"><div class="qh">07.</div><p class="qb"><span>你的哥哥現在很忙嗎？</span><span class="sp-opts">→ ______ your ______ ______ now?</span></p></div><p class="sp-more">Part 2 整句翻譯和其他 11 個單元收錄於正式版</p>`,
    },
    {
      tab: '整句翻譯與解答',
      run: 'UNIT 01 · Part 2 與參考解答（節錄）',
      html: `<div class="sp-block"><div class="lab">UNIT 01<small>整句翻譯</small></div><div class="txt"><b>Part 2　整句獨立中翻英</b><span>注意大小寫、時態與標點</span></div></div><div class="sp-q"><div class="qh">09.</div><p class="qb"><span>我今年十歲。</span><span class="sp-opts">答：______________________</span></p></div><div class="sp-q"><div class="qh">11.</div><p class="qb"><span>今天的天氣非常冷。</span><span class="sp-opts">答：______________________</span></p></div><div class="sp-q"><div class="qh">13.</div><p class="qb"><span>這雙鞋子太小了。</span><span class="sp-opts">答：______________________</span></p></div><div class="sp-q"><div class="qh">15.</div><p class="qb"><span>他不是一位農夫，他是一位廚師。</span><span class="sp-opts">答：______________________</span></p></div><h5 class="sp-h">參考解答（節錄）</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th>參考解答</th></tr></thead><tbody><tr><td class="strong c nw">01</td><td class="en">I am a primary school student.</td></tr><tr><td class="strong c nw">02</td><td class="en">She is my best friend.</td></tr><tr><td class="strong c nw">05</td><td class="en">They aren’t (are not) my classmates.</td></tr><tr><td class="strong c nw">07</td><td class="en">Is your brother busy now?</td></tr><tr><td class="strong c nw">09</td><td class="en">I am ten years old.</td></tr><tr><td class="strong c nw">11</td><td class="en">The weather is very cold today.</td></tr><tr><td class="strong c nw">13</td><td class="en">These shoes are too small.</td></tr><tr><td class="strong c nw">15</td><td class="en">He isn’t (is not) a farmer. He is a cook.</td></tr></tbody></table></div><p class="sp-more">全書 300 句的參考解答收錄於正式版</p>`,
    },
  ],
  'CS-JH-EN-W02': [
    {
      tab: '目錄',
      run: 'CS-JH-EN-W02 · 目錄與得分紀錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">JUNIOR HIGH CAP VOCABULARY</p><h4 class="sp-book">國中會考核心單字 1,080 題測驗題本</h4><p class="sp-sub">18 回主題測驗：單字選擇 900 題・文意字彙填空 90 題・A++ 挑戰 90 題</p></div><h5 class="sp-h">目錄（節錄）</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">回次</th><th>主題</th><th class="nw">題號</th></tr></thead><tbody><tr><td class="strong nw">第 01 回</td><td>人物、家庭、身分與外貌</td><td class="nw">Q001–050</td></tr><tr><td class="strong nw">第 02 回</td><td>情緒、個性與心理狀態</td><td class="nw">Q051–100</td></tr><tr><td class="strong nw">第 03 回</td><td>學校生活、科目與考試</td><td class="nw">Q101–150</td></tr><tr><td class="strong nw">第 04 回</td><td>飲食、餐具、烹飪與味覺</td><td class="nw">Q151–200</td></tr><tr><td class="strong nw">第 05 回</td><td>居家環境、家具與家務</td><td class="nw">Q201–250</td></tr><tr><td class="strong nw">第 06 回</td><td>城市、公共場所與交通</td><td class="nw">Q251–300</td></tr><tr><td class="strong nw">…</td><td>第 07–17 回：自然、動植物、健康、購物、節慶、高頻動詞與形容詞</td><td class="nw">…</td></tr><tr><td class="strong nw">第 18 回</td><td>108 課綱素養名詞與科技永續字彙</td><td class="nw">Q851–900</td></tr></tbody></table></div><div class="sp-note"><b>每一回的結構</b><p>單字選擇 50 題（100 分）＋文意字彙填空 5 題＋A++ 挑戰 5 題；做完馬上對照該回的解答與詳解，目錄表格可以記錄每回得分。</p></div>`,
    },
    {
      tab: '第 01 回試題',
      run: '第 01 回 · 人物、家庭、身分與外貌（節錄）',
      html: `<div class="sp-block"><div class="lab">第 01 回<small>單字選擇</small></div><div class="txt"><b>人物、家庭、身分與外貌特徵</b><span>節錄第 001–008 題</span></div></div><div class="sp-note"><b>作答前先看</b><p>常用搭配：dress up as 裝扮成…｜be proud of 以…為榮｜work as 擔任（職業）</p><p>易混淆：cook 廚師 vs. cooker 炊具｜guest 客人 vs. customer 顧客｜elder 多用在家人、不接 than</p></div><div class="sp-q"><div class="qh">001.</div><p class="qb"><span class="en">Children under six can enter for free, but each ______ must pay $200.</span><span class="sp-opts en">(A) guy　(B) adult　(C) king　(D) husband</span></p></div><div class="sp-q"><div class="qh">003.</div><p class="qb"><span class="en">My mother’s sister, ______ Mary, baked a chocolate cake for us.</span><span class="sp-opts en">(A) Manager　(B) Aunt　(C) Lady　(D) Clerk</span></p></div><div class="sp-q"><div class="qh">006.</div><p class="qb"><span class="en">The guide dog helps the ______ man cross the busy street safely.</span><span class="sp-opts en">(A) fat　(B) blind　(C) female　(D) handsome</span></p></div><div class="sp-q"><div class="qh">008.</div><p class="qb"><span class="en">Leo was chosen as the ______ of our school basketball team.</span><span class="sp-opts en">(A) master　(B) driver　(C) captain　(D) cook</span></p></div><p class="sp-more">第 01 回其餘 42 題、文意字彙填空與 A++ 挑戰題收錄於正式版</p>`,
    },
    {
      tab: '解答與詳解',
      run: '第 01 回 · 解答速查（節錄）',
      html: `<div class="sp-block"><div class="lab">第 01 回<small>解答與詳解</small></div><div class="txt"><b>基礎題速查表</b><span>每題附核心單字、詞性與中文</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>核心單字</th><th>中文</th></tr></thead><tbody><tr><td class="strong c nw">001</td><td class="c nw">B</td><td class="en">adult (n.)</td><td>成年人</td></tr><tr><td class="strong c nw">002</td><td class="c nw">D</td><td class="en">angel (n.)</td><td>天使</td></tr><tr><td class="strong c nw">003</td><td class="c nw">B</td><td class="en">aunt (n.)</td><td>姑媽；阿姨</td></tr><tr><td class="strong c nw">004</td><td class="c nw">A</td><td class="en">baby (n.)</td><td>嬰兒</td></tr><tr><td class="strong c nw">005</td><td class="c nw">C</td><td class="en">beard (n.)</td><td>落腮鬍</td></tr><tr><td class="strong c nw">006</td><td class="c nw">B</td><td class="en">blind (adj.)</td><td>失明的</td></tr><tr><td class="strong c nw">007</td><td class="c nw">A</td><td class="en">boss (n.)</td><td>老闆；上司</td></tr><tr><td class="strong c nw">008</td><td class="c nw">C</td><td class="en">captain (n.)</td><td>隊長；船長</td></tr></tbody></table></div><div class="sp-note"><b>書末附錄</b><p>易混淆字、一字多義和不可數名詞整理，考前一次複習。</p></div><p class="sp-more">全書 18 回的解答與詳解收錄於正式版</p>`,
    },
  ],
  'CS-SH-EN-V01': [
    {
      tab: '目錄',
      run: 'CS-SH-EN-V01 · 全書目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">SENIOR HIGH THEMATIC COLLOCATIONS</p><h4 class="sp-book">高中學測英文主題式語塊精編</h4><p class="sp-sub">12 個主題・168 組同義語塊・36 組字源・36 組字辨・60 套句構・60 句作文金句</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">單元</th><th>主題</th></tr></thead><tbody><tr><td class="strong nw">Theme 01</td><td>科技浪潮、AI 與數位隱私</td></tr><tr><td class="strong nw">Theme 02</td><td>壓力情緒、心理韌性與自我成長</td></tr><tr><td class="strong nw">Theme 03</td><td>環境危機、極端氣候與永續行動</td></tr><tr><td class="strong nw">Theme 04</td><td>教育學習、校園競爭與生涯抉擇</td></tr><tr><td class="strong nw">Theme 05</td><td>媒體識讀、社群風潮與假訊息</td></tr><tr><td class="strong nw">Theme 06</td><td>人際衝突、溝通同理與社會規範</td></tr><tr><td class="strong nw">Theme 07</td><td>健康生活、飲食習慣與公共衛生</td></tr><tr><td class="strong nw">Theme 08</td><td>經濟消費、城市變遷與全球視野</td></tr><tr><td class="strong nw">Theme 09</td><td>文化傳承、藝術美學與歷史記憶</td></tr><tr><td class="strong nw">Theme 10</td><td>科學探索、醫療突破與太空前沿</td></tr><tr><td class="strong nw">Theme 11</td><td>職場倫理、領導合作與社會責任</td></tr><tr><td class="strong nw">Theme 12</td><td>時間管理、自律習慣與人生哲思</td></tr><tr><td class="strong nw">附錄</td><td>平庸字升級・萬用句型・中式英文診斷</td></tr><tr><td class="strong nw">解答</td><td>60 句作文金句參考解答</td></tr></tbody></table></div><div class="sp-note"><b>每個主題五部分</b><p>核心語塊與同義替換 → 字源延伸 → 精準字辨 → 作文句構 → 作文金句翻譯練習。斜線 / 隔開的是可以互換的說法。</p></div>`,
    },
    {
      tab: '核心語塊',
      run: 'Theme 01 · 科技浪潮、AI 與數位隱私',
      html: `<div class="sp-block"><div class="lab">Theme 01<small>TECH &amp; AI</small></div><div class="txt"><b>一、核心語塊與同義替換</b><span>節錄 4 組</span></div></div><div class="sp-points"><p><span class="en">01. Artificial intelligence is rapidly <b>transforming / reshaping / revolutionizing</b> the way we learn and work.</span><br>人工智慧正迅速重塑我們學習與工作的方式。⇨ the way + S + V（不加 how）</p><p><span class="en">02. Heavy <b>dependence on / over-reliance on</b> automated tools may <b>weaken / undermine / erode</b> independent thinking.</span><br>過度依賴自動化工具可能削弱獨立思考。⇨ erode 原指水流侵蝕，引申為能力、信任逐漸流失</p><p><span class="en">03. Weak cybersecurity can <b>expose / jeopardize / compromise</b> users’ personal data.</span><br>薄弱的資安可能危及個人資料。⇨ be vulnerable to + N 易受……侵害</p><p><span class="en">04. We must learn to <b>utilize / leverage / harness</b> AI’s potential responsibly.</span><br>我們必須學會負責任地善用 AI 的潛力。⇨ harness 原指駕馭馬匹</p></div><h5 class="sp-h">二、字源延伸：spec- ＝ 看</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單字</th><th>字源</th><th>搭配</th></tr></thead><tbody><tr><td class="strong en">perspective (n.)</td><td>per 穿透＋spec → 觀點</td><td class="en">gain a fresh perspective on</td></tr><tr><td class="strong en">inspect (v.)</td><td>in 向內＋spec → 檢查</td><td class="en">inspect the system for flaws</td></tr><tr><td class="strong en">retrospect (n.)</td><td>retro 向後＋spec → 回顧</td><td class="en">in retrospect（事後回想）</td></tr></tbody></table></div><p class="sp-more">其他 10 組語塊、scrib-／nov- 字源和 Theme 02–12 收錄於正式版</p>`,
    },
    {
      tab: '精準字辨',
      run: 'Theme 01 · 三、精準字辨（節錄）',
      html: `<div class="sp-block"><div class="lab">Theme 01<small>精準字辨</small></div><div class="txt"><b>「取代」三兄弟・隱私三兄弟</b><span>語意、語氣和搭配一次比較</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單字</th><th>語意</th><th>搭配與例句</th></tr></thead><tbody><tr><td class="strong en">replace</td><td>通用：新的接替舊的</td><td class="en">replace A with B</td></tr><tr><td class="strong en">substitute</td><td>暫時頂替（受詞順序相反）</td><td class="en">substitute B for A</td></tr><tr><td class="strong en">displace</td><td>負面：迫使原有的人失業或離開</td><td class="en">Automation may displace entry-level staff.</td></tr></tbody></table></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單字</th><th>語意</th><th>搭配</th></tr></thead><tbody><tr><td class="strong en">privacy</td><td>私生活不受窺探的權利</td><td class="en">invade / safeguard one’s privacy</td></tr><tr><td class="strong en">confidentiality</td><td>工作上受託保密的義務</td><td class="en">breach of confidentiality</td></tr><tr><td class="strong en">anonymity</td><td>匿名，隱藏真實身分</td><td class="en">hide behind online anonymity</td></tr></tbody></table></div><div class="sp-note"><b>作文用法</b><p>寫「AI 會取代人力」用 replace／displace；寫「不能用聊天機器人取代老師」用 We can’t substitute chatbots for mentors.</p></div><p class="sp-more">作文句構、金句翻譯練習和全書解答收錄於正式版</p>`,
    },
  ],
  'CS-EX-MA-G01': [
    {
      tab: '目錄',
      run: 'CS-EX-MA-G01 · 目錄（第 2 版）',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">AMERICAN MATHEMATICS COMPETITIONS · AMC 8 · 2ND EDITION</p><h4 class="sp-book">AMC 8 美國數學競賽全攻略</h4><p class="sp-sub">觀念整理・解題技巧・40 題例題與練習・25 題全真模擬</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">章</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">第 0 章</td><td>認識 AMC 8：賽制、分數線、時間分配、解題技巧</td></tr><tr><td class="strong nw">第 1 章</td><td>數論：整除、因數、同餘、階乘、進位制</td></tr><tr><td class="strong nw">第 2 章</td><td>代數、數列與應用題</td></tr><tr><td class="strong nw">第 3 章</td><td>幾何：直角三角形、相似、座標、圓、立體</td></tr><tr><td class="strong nw">第 4 章</td><td>計數與機率：排容、排列組合、路徑、機率、邏輯</td></tr><tr><td class="strong nw">第 5 章</td><td>數學英文詞彙（中英對照）</td></tr><tr><td class="strong nw">第 6 章</td><td>全真模擬試題 25 題・40 分鐘</td></tr><tr><td class="strong nw">第 7 章</td><td>解答與詳解</td></tr><tr><td class="strong nw">附錄</td><td>考前 20 點檢查・練習資源</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>第 1～4 章每章是重點整理、例題（附詳解）和 6 題練習；讀完後用第 6 章的 25 題模擬試題計時 40 分鐘，再看第 7 章的詳解。</p></div>`,
    },
    {
      tab: '數論重點',
      run: '第 1 章 · 整除判別與例題（節錄）',
      html: `<div class="sp-block"><div class="lab">第 1 章<small>數論</small></div><div class="txt"><b>一、整除判別</b><span>看末幾位、看數字和、看交錯和</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">除數</th><th>判別方法</th><th>例子</th></tr></thead><tbody><tr><td class="strong c nw">4／25</td><td>看末兩位</td><td>98376：76 = 4 × 19</td></tr><tr><td class="strong c nw">3／9</td><td>看各位數字和</td><td>4635：4 + 6 + 3 + 5 = 18</td></tr><tr><td class="strong c nw">11</td><td>奇數位和 − 偶數位和是 11 的倍數</td><td>9185：(9 + 8) − (1 + 5) = 11</td></tr><tr><td class="strong c nw">7</td><td>去掉個位，減去個位的 2 倍</td><td>602：60 − 4 = 56 = 7 × 8</td></tr></tbody></table></div><div class="sp-q"><div class="qh">例 2</div><p class="qb"><span class="en">What is the smallest positive integer n such that 180n is a perfect cube?</span></p></div><div class="sp-points"><p>180 = 2² × 3² × 5。每個次方都要補到 3 的倍數：2 補 1 個、3 補 1 個、5 補 2 個。</p><p>n = 2 × 3 × 5² = 150，180 × 150 = 27000 = 30³。答案：150</p></div><p class="sp-more">同餘、個位數循環、階乘末尾的 0 和進位制收錄於正式版</p>`,
    },
    {
      tab: '模擬試題',
      run: '第 6 章 · 全真模擬試題（節錄）',
      html: `<div class="sp-block"><div class="lab">第 6 章<small>25 題・40 分鐘</small></div><div class="txt"><b>全真模擬試題</b><span>原創試題，難度由淺到深；節錄 2 題</span></div></div><div class="sp-q"><div class="qh">22.</div><p class="qb"><span class="en">How many four-digit positive integers have digits that are strictly increasing from left to right (for example, 1357)?</span><span class="sp-opts en">(A) 84　(B) 120　(C) 126　(D) 210　(E) 252</span></p></div><div class="sp-q"><div class="qh">25.</div><p class="qb"><span class="en">A frog starts at 0 on a number line. Each jump moves it 1 or 2 units to the right. In how many ways can it land exactly on 10 without ever landing on 5?</span><span class="sp-opts en">(A) 21　(B) 25　(C) 34　(D) 55　(E) 64</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">22</td><td class="c nw">(C) 126</td><td>不能有 0；從 1～9 選 4 個數字，由小到大排只有一種：C(9,4) = 126。</td></tr><tr><td class="strong c nw">25</td><td class="c nw">(B) 25</td><td>不能停在 5，一定從 4 跳到 6。走到 4 有 5 種，從 6 到 10 也有 5 種，5 × 5 = 25。</td></tr></tbody></table></div><p class="sp-more">其餘 23 題和全部詳解收錄於正式版</p>`,
    },
  ],
  'CS-EX-FN-G01': [
    {
      tab: '目錄',
      run: 'CS-EX-FN-G01 · 全書目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">FINANCIAL MARKETS &amp; PROFESSIONAL ETHICS</p><h4 class="sp-book">金融市場常識與職業道德</h4><p class="sp-sub">銀行、證券、期貨、保險、信託共同科目</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">模組</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">模組零</td><td>考試規則與讀書時間分配</td></tr><tr><td class="strong nw">模組一</td><td>金融市場常識（上）：金融體系、貨幣市場、央行與銀行實務</td></tr><tr><td class="strong nw">模組二</td><td>金融市場常識（下）：股票、債券、衍生性商品、信託與保險</td></tr><tr><td class="strong nw">模組三</td><td>職業道德：七大構面與解題技巧</td></tr><tr><td class="strong nw">模組四</td><td>必考數字、天數與處分總表</td></tr><tr><td class="strong nw">模組五</td><td>12 種容易選錯的題型</td></tr><tr><td class="strong nw">模組六</td><td>模擬測驗 30 題＋詳解</td></tr><tr><td class="strong nw">模組七</td><td>考前檢核表與錯題筆記</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>先讀模組一到三建立架構，模組四的數字總表考前反覆看；最後做模組六的模擬測驗，錯的題目記在模組七的錯題筆記。</p></div>`,
    },
    {
      tab: '直接與間接金融',
      run: '模組一 · 1.1 直接金融與間接金融',
      html: `<div class="sp-block"><div class="lab">模組一<small>金融市場常識</small></div><div class="txt"><b>1.1 直接金融 vs. 間接金融</b><span>資金怎麼流、風險誰承擔</span></div></div><p>金融市場把資金從有多餘資金的人，帶到需要資金的人手上。依資金有沒有經過金融中介機構轉手，分成直接金融和間接金融。</p><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>比較</th><th>直接金融</th><th>間接金融</th></tr></thead><tbody><tr><td class="strong">運作方式</td><td>資金需求者發行有價證券，由投資人直接買進持有</td><td>資金先存進或交給金融機構，再由機構放款或投資</td></tr><tr><td class="strong">代表機構</td><td>證券商、票券金融公司、證券交易所</td><td>商業銀行、信用合作社、保險公司</td></tr><tr><td class="strong">主要工具</td><td>股票、公司債、公債、商業本票、國庫券</td><td>存款、放款、房屋貸款、保單</td></tr><tr><td class="strong">違約風險</td><td>投資人自己承擔</td><td>主要由金融機構承擔</td></tr></tbody></table></div><div class="sp-note"><b>判斷技巧</b><p>看「錢是不是直接換成發行人的證券」：買公司債、股票是直接金融；存款、貸款、買保單是間接金融。</p></div><p class="sp-more">貨幣市場工具、央行貨幣政策和銀行實務收錄於正式版</p>`,
    },
    {
      tab: '模擬測驗',
      run: '模組六 · 模擬測驗（節錄）',
      html: `<div class="sp-block"><div class="lab">模組六<small>模擬測驗</small></div><div class="txt"><b>Part A　金融市場常識</b><span>節錄 3 題；全卷 30 題附逐題詳解</span></div></div><div class="sp-q"><div class="qh">01.</div><p class="qb"><span>下列何種金融行為屬於「直接金融」？</span><span class="sp-opts">(A) 民眾將現金存入商業銀行辦理定期存款<br>(B) 企業向商業銀行申請中長期貸款<br>(C) 投資人透過證券商買進上市公司發行的公司債<br>(D) 民眾向人壽保險公司投保並繳交保費</span></p></div><div class="sp-q"><div class="qh">03.</div><p class="qb"><span>國內通貨膨脹壓力嚴重，中央銀行要採取緊縮性貨幣政策，下列操作何者正確？</span><span class="sp-opts">(A) 公開市場買進政府債券<br>(B) 調降法定存款準備率<br>(C) 調降重貼現率<br>(D) 公開市場賣出債券並調高重貼現率</span></p></div><div class="sp-q"><div class="qh">04.</div><p class="qb"><span>新臺幣兌美元匯率由 32.0 元變為 30.0 元，下列敘述何者正確？</span><span class="sp-opts">(A) 新臺幣貶值，有利於出口商<br>(B) 新臺幣升值，有利於進口商與出國旅客<br>(C) 新臺幣貶值，有利於進口原物料<br>(D) 新臺幣升值，出口產品的美元報價變便宜</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">01</td><td class="c nw">(C)</td><td>投資人直接持有公司債，資金沒有經過中介機構轉手。</td></tr><tr><td class="strong c nw">03</td><td class="c nw">(D)</td><td>賣出債券收回市場資金、調高重貼現率提高借款成本，都是緊縮。</td></tr><tr><td class="strong c nw">04</td><td class="c nw">(B)</td><td>1 美元換到的新臺幣變少，新臺幣升值；買美國貨、出國旅行變便宜。</td></tr></tbody></table></div><p class="sp-more">職業道德 15 題和全卷詳解收錄於正式版</p>`,
    },
  ],
  'CS-UN-CS-G01': [
    {
      tab: '目錄',
      run: 'CS-UN-CS-G01 · 目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">SYSTEM PROGRAMMING FOCUS · G01</p><h4 class="sp-book">系統程式專題｜SIC/XE 架構與組譯器核心</h4><p class="sp-sub">架構總覽・機制詳解・觀念辨析・手工組譯・逐題詳解</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">單元</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">單元一</td><td>學前診斷</td></tr><tr><td class="strong nw">單元二</td><td>核心架構：SIC 與 SIC/XE、暫存器、指令格式、假指令</td></tr><tr><td class="strong nw">單元三</td><td>核心機制：兩階段組譯、位址計算、重定位與 M 紀錄、常值、目的程式</td></tr><tr><td class="strong nw">單元四</td><td>易混觀念：立即運算元、常值與變數、程式區塊與控制段</td></tr><tr><td class="strong nw">單元五</td><td>基礎演練：位址計算、觀念選擇、運算式與重定位判斷</td></tr><tr><td class="strong nw">單元六</td><td>進階演練：手工組譯與反向解碼、簡答與申論</td></tr><tr><td class="strong nw">單元七</td><td>綜合應用：完整程式組譯、符號表追蹤</td></tr><tr><td class="strong nw">單元八</td><td>答案速查與逐題詳解</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>以 SIC／SIC/XE 為範本機器整理組譯器的觀念與計算。先做單元一的學前診斷，再讀單元二到四；位址、目的碼一律用十六進位。</p></div>`,
    },
    {
      tab: '位址計算',
      run: '單元三 · 位址計算順序與 12-bit 二補數',
      html: `<div class="sp-block"><div class="lab">單元三<small>核心機制詳解</small></div><div class="txt"><b>二、SIC/XE 的位址計算順序</b><span>Pass 2 組譯 Format 3 指令時，已知目標位址 TA</span></div></div><div class="sp-points"><p><b>1. 先試 PC-relative：</b>disp = TA − (PC)，(PC) 是下一條指令的位址。−2048 ≤ disp ≤ 2047（−800～7FF）時設 b = 0、p = 1，負數寫成 12-bit 二補數。</p><p><b>2. 再試 Base-relative：</b>要先用 BASE 告訴組譯器 B 的內容。disp = TA − (B)，0 ≤ disp ≤ 4095（000～FFF）時設 b = 1、p = 0。</p><p><b>3. 都不行：</b>組譯器回報錯誤，在指令前加「+」改用 Format 4（20-bit 位址）。</p></div><div class="sp-note"><b>負的位移量換成 12-bit 二補數（不用借位）</b><p>用 FFF 減去 |disp|，再加 1。</p><p>例：0006 − 001A = −014，FFF − 014 = FEB，加 1 得 FEC。</p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>類型</th><th>指令</th><th>推導</th><th>目的碼</th></tr></thead><tbody><tr><td class="strong">PC 正向</td><td class="en">STL RETADR</td><td>14 + 3 = 17；xbpe = 2；0030 − 0003 = 02D</td><td class="en">17202D</td></tr><tr><td class="strong">PC 負向</td><td class="en">J CLOOP</td><td>3C + 3 = 3F；xbpe = 2；0006 − 001A → FEC</td><td class="en">3F2FEC</td></tr></tbody></table></div><p class="sp-more">其餘五類指令、重定位與 M 紀錄收錄於正式版</p>`,
    },
    {
      tab: '學前診斷',
      run: '單元一 · 學前診斷與詳解（節錄）',
      html: `<div class="sp-block"><div class="lab">單元一<small>學前診斷</small></div><div class="txt"><b>選擇題</b><span>節錄 3 題；詳解在單元八</span></div></div><div class="sp-q"><div class="qh">1.</div><p class="qb"><span>Pass 1 遇到「BUFFER RESB 4096」（4096 為十進位）時，LOCCTR 應增加多少（十六進位）？</span><span class="sp-opts">(A) 0100　(B) 1000　(C) 3000　(D) 4096</span></p></div><div class="sp-q"><div class="qh">2.</div><p class="qb"><span>SIC/XE 硬體解碼 Format 3 指令時，依據哪一組旗標切換為標準 SIC 相容模式？</span><span class="sp-opts">(A) n = 0, i = 0　(B) n = 1, i = 1　(C) b = 0, p = 0　(D) x = 1, e = 0</span></p></div><div class="sp-q"><div class="qh">3.</div><p class="qb"><span>Format 3 採 PC-relative 時，12-bit 位移量可以表示的十進位範圍為何？</span><span class="sp-opts">(A) 0 至 4095　(B) −4096 至 4095　(C) −2048 至 2047　(D) −1024 至 1023</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">1</td><td class="c nw">(B)</td><td>十進位 4096 = 16³，十六進位是 1000；(D) 把十進位直接當十六進位。</td></tr><tr><td class="strong c nw">2</td><td class="c nw">(A)</td><td>SIC 的動作碼最後兩位是 00，落在 n、i；n = i = 0 時照 SIC 方式取 15-bit 位址。</td></tr><tr><td class="strong c nw">3</td><td class="c nw">(C)</td><td>有號二補數，−2¹¹ 至 2¹¹ − 1；(A) 是 Base-relative 的範圍。</td></tr></tbody></table></div><p class="sp-more">其餘題目與完整詳解收錄於正式版</p>`,
    },
  ],
  'CS-UN-MA-G01': [
    {
      tab: '目錄',
      run: 'CS-UN-MA-G01 · 目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">LINEAR ALGEBRA FOCUS · G01</p><h4 class="sp-book">線性代數專題｜矩陣、子空間、特徵值與分解核心</h4><p class="sp-sub">架構總覽・機制詳解・觀念辨析・分解計算・逐題詳解</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">單元</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">單元一</td><td>學前診斷</td></tr><tr><td class="strong nw">單元二</td><td>核心架構與公式總覽：矩陣乘法四視角、可逆等價條件、行列式、四大子空間</td></tr><tr><td class="strong nw">單元三</td><td>核心機制詳解：LU、四大子空間與通解、相似矩陣、QR 與最小平方、對角化、譜分解、SVD</td></tr><tr><td class="strong nw">單元四</td><td>易混觀念：列運算與子空間、三種分解比較、常見錯誤</td></tr><tr><td class="strong nw">單元五</td><td>基礎演練：計算填空、觀念單選、是非與反例</td></tr><tr><td class="strong nw">單元六</td><td>進階演練：分解計算與定理證明</td></tr><tr><td class="strong nw">單元七</td><td>綜合應用題組</td></tr><tr><td class="strong nw">單元八</td><td>答案速查與逐題詳解</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>先做單元一並對照單元八的詳解，再讀單元二到四；單元五到七由計算填空進到分解計算、證明和綜合題組。</p></div>`,
    },
    {
      tab: '四大子空間',
      run: '單元二 · 四大基本子空間總表',
      html: `<div class="sp-block"><div class="lab">單元二<small>核心架構</small></div><div class="txt"><b>四大基本子空間</b><span>設 A 為 m × n 矩陣，rank(A) = r</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>子空間</th><th>在哪裡</th><th>維度</th><th>正交補</th></tr></thead><tbody><tr><td class="strong">行空間 C(A)</td><td class="c">ℝᵐ</td><td class="c">r</td><td>左零空間 N(Aᵀ)</td></tr><tr><td class="strong">零空間 N(A)</td><td class="c">ℝⁿ</td><td class="c">n − r</td><td>列空間 C(Aᵀ)</td></tr><tr><td class="strong">列空間 C(Aᵀ)</td><td class="c">ℝⁿ</td><td class="c">r</td><td>零空間 N(A)</td></tr><tr><td class="strong">左零空間 N(Aᵀ)</td><td class="c">ℝᵐ</td><td class="c">m − r</td><td>行空間 C(A)</td></tr></tbody></table></div><div class="sp-formula"><b>秩－零度定理</b><span style="font-family:inherit">dim C(Aᵀ) + dim N(A) = n　；　dim C(A) + dim N(Aᵀ) = m</span></div><div class="sp-points"><p>1. Ax = b 有解 ⇔ b ∈ C(A)，也就是 b 和 N(Aᵀ) 裡每個向量都正交。</p><p>2. 列運算不改變零空間 N(A) 和列空間 C(Aᵀ)，但會改變行空間 C(A)；基底要回到「原矩陣 A」取軸元所在的行。</p><p>3. 通解 x = xₚ + xₙ：xₚ 是任一特解，xₙ ∈ N(A)。</p></div><p class="sp-more">LU、QR、對角化與 SVD 的完整手算範例收錄於正式版</p>`,
    },
    {
      tab: '觀念單選',
      run: '單元五 · Part B 觀念單選題（節錄）',
      html: `<div class="sp-block"><div class="lab">單元五<small>基礎演練</small></div><div class="txt"><b>Part B　觀念單選題</b><span>節錄 3 題；逐題推導在單元八</span></div></div><div class="sp-q"><div class="qh">1.</div><p class="qb"><span>A 為 m × n 實矩陣，且 Ax = b 對「每一個」b ∈ ℝᵐ 都至少有一個解。下列何者必定成立？</span><span class="sp-opts">(A) rank(A) = n 且 m ≥ n<br>(B) rank(A) = m 且 m ≤ n<br>(C) A 必為可逆方陣<br>(D) Ax = 0 只有零解</span></p></div><div class="sp-q"><div class="qh">2.</div><p class="qb"><span>A 經一連串基本列運算化為列簡化梯形矩陣 R。下列何者必定相等？</span><span class="sp-opts">(A) C(A) = C(R)<br>(B) N(Aᵀ) = N(Rᵀ)<br>(C) N(A) = N(R) 且 C(Aᵀ) = C(Rᵀ)<br>(D) 四個子空間全部不變</span></p></div><div class="sp-q"><div class="qh">3.</div><p class="qb"><span>A 為 n × n 矩陣且 A² = A（冪等矩陣），A 所有可能的特徵值構成的集合為何？</span><span class="sp-opts">(A) {0, 1}　(B) {−1, 1}　(C) {0, −1}　(D) {0, 2}</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">1</td><td class="c nw">(B)</td><td>C(A) = ℝᵐ，列滿秩 rank(A) = m；又 rank ≤ n，所以 m ≤ n。</td></tr><tr><td class="strong c nw">2</td><td class="c nw">(C)</td><td>基本列運算是可逆的列組合，列空間與零空間不變，行空間會變。</td></tr><tr><td class="strong c nw">3</td><td class="c nw">(A)</td><td>Av = λv ⇒ A²v = λ²v；A² = A 得 (λ² − λ)v = 0，λ = 0 或 1。</td></tr></tbody></table></div><p class="sp-more">計算填空、是非反例、證明和綜合題組收錄於正式版</p>`,
    },
  ],
  'CS-JH-PC-G01': [
    {
      tab: '目錄',
      run: '目錄・使用說明',
      img: '/b/cs-jh-pc-g01/p1.webp',
      alt: '目錄頁：十章的名稱、內容和頁碼，以及使用說明',
      html: `<img class="sp-pageimg" src="/b/cs-jh-pc-g01/p1.webp" alt="目錄頁：十章的名稱、內容和頁碼，以及使用說明" width="1040" height="1471" />`,
    },
    {
      tab: '透鏡成像',
      run: '第二章 · 凸透鏡與凹透鏡成像',
      img: '/b/cs-jh-pc-g01/p2.webp',
      alt: '第二章：凸透鏡和凹透鏡在不同物體位置的成像性質與應用整理表，名詞附英文，以及成像的規律',
      html: `<img class="sp-pageimg" src="/b/cs-jh-pc-g01/p2.webp" alt="第二章：凸透鏡和凹透鏡在不同物體位置的成像性質與應用整理表，名詞附英文，以及成像的規律" width="1040" height="1471" />`,
    },
    {
      tab: '運動圖形',
      run: '第七章 · 速度－時間圖與例題',
      img: '/b/cs-jh-pc-g01/p3.webp',
      alt: '第七章：速度－時間圖的斜率代表加速度、面積代表位移，附圖解和逐步計算的例題',
      html: `<img class="sp-pageimg" src="/b/cs-jh-pc-g01/p3.webp" alt="第七章：速度－時間圖的斜率代表加速度、面積代表位移，附圖解和逐步計算的例題" width="1040" height="1471" />`,
    },
  ],
  'CS-MS-CH-G01': [
    {
      tab: '目錄',
      run: '目錄・使用說明',
      img: '/b/cs-ms-ch-g01/p1.webp',
      alt: '目錄頁：七個模組的名稱、內容和頁碼，以及正史、裴注、演義三種標示的說明',
      html: `<img class="sp-pageimg" src="/b/cs-ms-ch-g01/p1.webp" alt="目錄頁：七個模組的名稱、內容和頁碼，以及正史、裴注、演義三種標示的說明" width="1040" height="1471" />`,
    },
    {
      tab: '史書和小說',
      run: '模組一 · 人物形象與常考典故出處',
      img: '/b/cs-ms-ch-g01/p2.webp',
      alt: '模組一：諸葛亮、劉備、曹操、周瑜、魯肅、關羽在《三國志》和《三國演義》中的形象對照，以及常考典故出自正史還是演義的表格',
      html: `<img class="sp-pageimg" src="/b/cs-ms-ch-g01/p2.webp" alt="模組一：諸葛亮、劉備、曹操、周瑜、魯肅、關羽在《三國志》和《三國演義》中的形象對照，以及常考典故出自正史還是演義的表格" width="1040" height="1471" />`,
    },
    {
      tab: '〈出師表〉',
      run: '模組五 · 〈出師表〉逐句字詞',
      img: '/b/cs-ms-ch-g01/p3.webp',
      alt: '模組五：〈出師表〉的寫作背景、評價和主旨，以及名句的白話、字音字義與修辭整理表',
      html: `<img class="sp-pageimg" src="/b/cs-ms-ch-g01/p3.webp" alt="模組五：〈出師表〉的寫作背景、評價和主旨，以及名句的白話、字音字義與修辭整理表" width="1040" height="1471" />`,
    },
  ],
  'CS-EL-CS-G01': [
    {
      tab: '目錄',
      run: '目錄・給家長與老師',
      img: '/b/cs-el-cs-g01/p1.webp',
      alt: '目錄頁：八個單元的名稱和頁碼，以及給家長與老師的說明',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g01/p1.webp" alt="目錄頁：八個單元的名稱和頁碼，以及給家長與老師的說明" width="1040" height="1471" />`,
    },
    {
      tab: '打開電腦',
      run: '單元一 · 打開電腦，裡面有什麼',
      img: '/b/cs-el-cs-g01/p2.webp',
      alt: '單元一：用寫功課比喻 CPU、記憶體和硬碟。CPU 是正在寫功課的你，記憶體是眼前的書桌，硬碟是背後的大書櫃',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g01/p2.webp" alt="單元一：用寫功課比喻 CPU、記憶體和硬碟。CPU 是正在寫功課的你，記憶體是眼前的書桌，硬碟是背後的大書櫃" width="1040" height="1471" />`,
    },
    {
      tab: '堆疊和佇列',
      run: '單元三 · 堆疊和佇列',
      img: '/b/cs-el-cs-g01/p3.webp',
      alt: '單元三：疊盤子是堆疊，後進先出；貓咪排隊是佇列，先進先出。下面有比較表和三題動手玩一玩',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g01/p3.webp" alt="單元三：疊盤子是堆疊，後進先出；貓咪排隊是佇列，先進先出。下面有比較表和三題動手玩一玩" width="1040" height="1471" />`,
    },
  ],
  'CS-JP-T01': [
    {
      tab: '目錄',
      run: 'CS-JP-T01 · 目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">TRAVEL JAPANESE · T01</p><h4 class="sp-book">旅遊日語實戰專題</h4><p class="sp-sub">自由行六大情境：機場交通・餐廳・飯店・購物退稅・景點・緊急求助</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">單元</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">單元一</td><td>學前診斷</td></tr><tr><td class="strong nw">單元二</td><td>核心句型總覽：萬用句型、數字與量詞、緩衝語</td></tr><tr><td class="strong nw">單元三</td><td>情境用法詳解：機場交通、餐廳、飯店、購物退稅、景點、緊急求助</td></tr><tr><td class="strong nw">單元四</td><td>易混用法辨析：「大丈夫です」「いいです」與常見錯誤</td></tr><tr><td class="strong nw">單元五</td><td>基礎演練：填空、情境單選、招牌標示辨識</td></tr><tr><td class="strong nw">單元六</td><td>進階演練：禮貌改寫、中譯日</td></tr><tr><td class="strong nw">單元七</td><td>綜合應用：對話克漏字、店家公告閱讀</td></tr><tr><td class="strong nw">單元八</td><td>答案速查與逐題詳解</td></tr></tbody></table></div><div class="sp-note"><b>讀音</b><p>日語漢字上方的小字是平假名讀音；例句表另附羅馬拼音。適合日語零基礎到 N5／N4 程度、計畫到日本自由行的人。</p></div>`,
    },
    {
      tab: '萬用句型',
      run: '單元二 · 旅遊萬用句型（節錄）',
      html: `<div class="sp-block"><div class="lab">單元二<small>核心句型</small></div><div class="txt"><b>一、旅遊萬用句型骨架</b><span>先學骨架，再把名詞、動詞換掉</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>功能</th><th>句型</th><th>例句</th></tr></thead><tbody><tr><td class="strong">問在哪裡</td><td>（名詞）はどこですか。</td><td>トイレはどこですか。（廁所在哪裡？）</td></tr><tr><td class="strong">請給我</td><td>（名詞）をください。</td><td><ruby>水<rt>みず</rt></ruby>をください。（請給我水。）</td></tr><tr><td class="strong">麻煩辦理</td><td>（名詞）をお<ruby>願<rt>ねが</rt></ruby>いします。</td><td>チェックインをお<ruby>願<rt>ねが</rt></ruby>いします。</td></tr><tr><td class="strong">可以…嗎</td><td>（て形）もいいですか。</td><td><ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか。</td></tr><tr><td class="strong">能麻煩您…嗎</td><td>（て形）いただけますか。</td><td>もう<ruby>一度<rt>いちど</rt></ruby><ruby>言<rt>い</rt></ruby>っていただけますか。</td></tr><tr><td class="strong">有…嗎</td><td>（名詞）はありますか。</td><td><ruby>英語<rt>えいご</rt></ruby>のメニューはありますか。</td></tr><tr><td class="strong">可以用…嗎</td><td>（名詞）は<ruby>使<rt>つか</rt></ruby>えますか。</td><td>クレジットカードは<ruby>使<rt>つか</rt></ruby>えますか。</td></tr></tbody></table></div><div class="sp-note"><b>小提醒</b><p>「（て形）いただけますか」比「（て形）ください」更客氣，請陌生人幫忙時優先用。</p></div><p class="sp-more">數字與量詞速查、六大情境的完整對話收錄於正式版</p>`,
    },
    {
      tab: '學前診斷',
      run: '單元一 · 學前診斷（節錄）',
      html: `<div class="sp-block"><div class="lab">單元一<small>學前診斷</small></div><div class="txt"><b>情境選擇題</b><span>節錄 4 題；逐題詳解在單元八</span></div></div><div class="sp-q"><div class="qh">1.</div><p class="qb"><span>便利商店店員問「レジ<ruby>袋<rt>ぶくろ</rt></ruby>はご<ruby>利用<rt>りよう</rt></ruby>ですか」，你自備購物袋、不需要。哪一句回應最自然？</span><span class="sp-opts">(A) はい、お<ruby>願<rt>ねが</rt></ruby>いします。<br>(B) もう<ruby>一<rt>ひと</rt></ruby>つください。<br>(C) いいえ、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です。<br>(D) こちらで<ruby>食<rt>た</rt></ruby>べます。</span></p></div><div class="sp-q"><div class="qh">2.</div><p class="qb"><span>兩個人走進拉麵店，店員問「<ruby>何名様<rt>なんめいさま</rt></ruby>ですか」。哪一種回答正確？</span><span class="sp-opts">(A) <ruby>二人<rt>ふたり</rt></ruby>です。　(B) <ruby>二枚<rt>にまい</rt></ruby>です。　(C) <ruby>二個<rt>にこ</rt></ruby>です。　(D) <ruby>二本<rt>にほん</rt></ruby>です。</span></p></div><div class="sp-q"><div class="qh">4.</div><p class="qb"><span>還沒到入住時間，想請櫃檯寄放行李：「チェックインの<ruby>前<rt>まえ</rt></ruby>に、<ruby>荷物<rt>にもつ</rt></ruby>を（　）いただけますか。」</span><span class="sp-opts">(A) <ruby>受<rt>う</rt></ruby>け<ruby>取<rt>と</rt></ruby>って　(B) <ruby>預<rt>あず</rt></ruby>かって　(C) <ruby>払<rt>はら</rt></ruby>って　(D) <ruby>忘<rt>わす</rt></ruby>れて</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">1</td><td class="c nw">(C)</td><td>「いいえ、大丈夫です」是「不用了，謝謝」；(A) 會變成要袋子。</td></tr><tr><td class="strong c nw">2</td><td class="c nw">(A)</td><td>算人數用「人」：一人（ひとり）、二人（ふたり）。</td></tr><tr><td class="strong c nw">4</td><td class="c nw">(B)</td><td>預かる＝代為保管；荷物を預かっていただけますか＝可以幫我寄放行李嗎？</td></tr></tbody></table></div><p class="sp-more">全書 8 個單元的題目與詳解收錄於正式版</p>`,
    },
  ],
  'CS-MS-EN-V01': [
    {
      tab: '目錄',
      run: 'CS-MS-EN-V01 · 目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">TERRESTRIAL ANIMALS · BILINGUAL ENCYCLOPEDIA</p><h4 class="sp-book">陸地生物英文圖鑑</h4><p class="sp-sub">108 組陸生動物與昆蟲中英對照・KK 音標・必背詞彙</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">篇章</th><th>內容</th></tr></thead><tbody><tr><td class="strong nw">基礎篇</td><td>生物分類與食性・16 個核心詞</td></tr><tr><td class="strong nw">第一章</td><td>草原與荒野的大型動物和頂級掠食者（001–020）</td></tr><tr><td class="strong nw">第二章</td><td>森林、山地與極地的哺乳動物（021–040）</td></tr><tr><td class="strong nw">第三章</td><td>靈長類、有袋類與特殊的哺乳動物（041–060）</td></tr><tr><td class="strong nw">第四章</td><td>嚙齒類、小型哺乳類與家畜（061–075）</td></tr><tr><td class="strong nw">第五章</td><td>陸生鳥類與猛禽（076–085）</td></tr><tr><td class="strong nw">第六章</td><td>爬蟲類與兩棲類（086–096）</td></tr><tr><td class="strong nw">第七章</td><td>昆蟲、蜘蛛與其他無脊椎動物（097–108）</td></tr><tr><td class="strong nw">延伸篇</td><td>8 組易混淆字・10 個動物慣用語</td></tr><tr><td class="strong nw">綜合練習</td><td>21 題・解答與詳解</td></tr></tbody></table></div><div class="sp-note"><b>使用說明</b><p>先讀基礎篇的分類和核心詞，再依生態讀七章的 108 組陸地生物；每一組都有 KK 音標、英文介紹、中文說明和必背詞彙。</p></div>`,
    },
    {
      tab: '生物介紹',
      run: '第一章 · 草原與荒野的大型動物（節錄）',
      html: `<div class="sp-block"><div class="lab">第一章<small>001–020</small></div><div class="txt"><b>草原與荒野的大型動物和頂級掠食者</b><span>節錄 3 組</span></div></div><div class="sp-q"><div class="qh">001</div><p class="qb"><span><b>獅子</b>　<span class="en"><b>Lion</b> [ˈlaɪən]</span></span><span class="en">Known as the "King of the Jungle," the <b>lion</b> is the only truly social cat that lives and hunts in cooperative family groups called <b>prides</b>.</span><span>獅子被稱為「萬獸之王」，是唯一真正群居的貓科動物：一家子組成「獅群（pride）」，一起生活、合作狩獵。</span><span class="sp-opts">a pride of lions 一群獅子　mane 雄獅鬃毛　roar 吼叫</span></p></div><div class="sp-q"><div class="qh">004</div><p class="qb"><span><b>獵豹</b>　<span class="en"><b>Cheetah</b> [ˈtʃitə]</span></span><span class="en">Built for sheer speed, the <b>cheetah</b> is the fastest land animal on Earth, capable of accelerating from 0 to 100 km/h in just three seconds during short sprints.</span><span>獵豹的身體是為速度而生的，牠是地球上跑得最快的陸地動物，短距離衝刺時，三秒內就能從靜止加速到時速 100 公里。</span><span class="sp-opts">fastest land mammal 最快的陸生哺乳類　tear marks 眼角黑色淚痕　sprint 短程衝刺</span></p></div><div class="sp-q"><div class="qh">016</div><p class="qb"><span><b>長頸鹿</b>　<span class="en"><b>Giraffe</b> [dʒəˈræf]</span></span><span class="en">The <b>giraffe</b> is the tallest living terrestrial animal; surprisingly, its elongated neck contains only seven <b>vertebrae</b>—the exact same number as a human neck.</span><span>長頸鹿是現存最高的陸生動物；牠的脖子雖然很長，卻和人一樣只有七節頸椎。</span><span class="sp-opts">elongated neck 修長的脖子　prehensile tongue 能捲握的長舌　acacia leaves 金合歡葉</span></p></div><p class="sp-more">其餘 105 組收錄於正式版</p>`,
    },
    {
      tab: '易混淆字',
      run: '延伸篇 · 容易混淆的生物英文（節錄）',
      html: `<div class="sp-block"><div class="lab">延伸篇<small>易混淆字</small></div><div class="txt"><b>8 組容易混淆的生物英文</b><span>節錄 3 組</span></div></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>組別</th><th>分辨的重點</th></tr></thead><tbody><tr><td class="strong"><span class="en">venomous／poisonous</span></td><td>venomous：牠咬你、螫你會中毒（毒蛇、蠍子）。poisonous：你吃下或碰到牠會中毒（箭毒蛙、河豚）。</td></tr><tr><td class="strong"><span class="en">tortoise／turtle</span></td><td>tortoise 只住陸地、柱狀腿；turtle 住水裡、腳是划水鰭。美式英文常用 turtle 泛稱所有的龜。</td></tr><tr><td class="strong"><span class="en">ape／monkey</span></td><td>ape（猿）沒有尾巴，例如黑猩猩、大猩猩；monkey（猴子）有尾巴，例如獼猴、狒狒。</td></tr></tbody></table></div><div class="sp-q"><div class="qh">A1.</div><p class="qb"><span class="en">Owls are ______ hunters; they are most active at night.</span><span class="sp-opts en">(A) diurnal　(B) nocturnal　(C) arboreal　(D) aquatic</span></p></div><div class="sp-q"><div class="qh">B1.</div><p class="qb"><span class="en">A king cobra is ( venomous / poisonous ): it injects venom through its fangs.</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th class="nw">題號</th><th class="nw">答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong c nw">A1</td><td class="c nw">(B)</td><td>nocturnal＝夜行性的；diurnal 是日行性。</td></tr><tr><td class="strong c nw">B1</td><td class="c nw">venomous</td><td>毒液經由毒牙注入。</td></tr></tbody></table></div><p class="sp-more">10 個動物慣用語和綜合練習 21 題收錄於正式版</p>`,
    },
  ],
  'CS-EL-CS-G02': [
    {
      tab: '目錄',
      run: '目錄・給家長與老師',
      img: '/b/cs-el-cs-g02/p1.webp',
      alt: '目錄頁：八個單元的名稱和頁碼，以及給家長與老師的說明',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g02/p1.webp" alt="目錄頁：八個單元的名稱和頁碼，以及給家長與老師的說明" width="1040" height="1471" />`,
    },
    {
      tab: 'AI 是什麼',
      run: '單元一 · AI 是什麼，不是什麼',
      img: '/b/cs-el-cs-g02/p2.webp',
      alt: '單元一：一般的程式照人寫好的規則做，會學習的 AI 從很多例子和答案裡自己找規則',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g02/p2.webp" alt="單元一：一般的程式照人寫好的規則做，會學習的 AI 從很多例子和答案裡自己找規則" width="1040" height="1471" />`,
    },
    {
      tab: '文字接龍',
      run: '單元五 · 會聊天的 AI，怎麼接下一句',
      img: '/b/cs-el-cs-g02/p3.webp',
      alt: '單元五：聊天 AI 看著前面的文字猜下一個詞，用五個句子自己做一台接話機',
      html: `<img class="sp-pageimg" src="/b/cs-el-cs-g02/p3.webp" alt="單元五：聊天 AI 看著前面的文字猜下一個詞，用五個句子自己做一台接話機" width="1040" height="1471" />`,
    },
  ],
  'CS-FN-T01': [
    {
      tab: '目錄',
      run: 'CS-FN-T01 · 目錄',
      html: `<div class="sp-cover"><div class="sp-logo" data-logo></div><p class="sp-kicker">STOCK INVESTING BASICS · T01</p><h4 class="sp-book">股票入門實戰專題</h4><p class="sp-sub">台股、美股、ETF 與風險控管</p></div><h5 class="sp-h">目錄</h5><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>單元</th><th>內容</th></tr></thead><tbody><tr><td class="strong">單元一</td><td>學前診斷</td></tr><tr><td class="strong">單元二</td><td>股票的本質與市場規則：除息與除權、台股與美股規則、稅費</td></tr><tr><td class="strong">單元三</td><td>開戶、看盤與下單：T+2 交割、五檔報價、委託條件、交易成本</td></tr><tr><td class="strong">單元四</td><td>ETF 與定期定額：四種類型、費用率、複利與 72 法則</td></tr><tr><td class="strong">單元五</td><td>基本面、技術面與籌碼面：EPS、本益比、ROE、K 線、三大法人</td></tr><tr><td class="strong">單元六</td><td>風險控管與投資心理：停損與部位大小、防詐騙、下單前檢核表</td></tr><tr><td class="strong">單元七</td><td>綜合演練：選擇、計算、是非、題組</td></tr><tr><td class="strong">單元八</td><td>答案、詳解與速查表</td></tr></tbody></table></div><div class="sp-note"><b>請先看這一段</b><p>這本書是投資知識教材，不是投資建議。書中的公司和數字是假設的例子。投資可能虧損，請自己判斷並承擔結果。</p></div>`,
    },
    {
      tab: '交易成本',
      run: '單元三 · 交易成本與損益兩平（節錄）',
      html: `<div class="sp-block"><div class="lab">單元三<small>下單</small></div><div class="txt"><b>交易成本與損益兩平</b><span>節錄</span></div></div><div class="sp-formula"><b>兩種成本</b><span style="font-family:inherit">手續費 ＝ 成交金額 × 0.1425% × 券商折數（買賣各收一次）<br>證券交易稅 ＝ 賣出金額 × 稅率（只有賣出時收）</span></div><div class="sp-note"><b>示範 3-2　100 元買進、100 元賣出，為什麼會虧錢</b><p>買進 1 張，手續費沒有折扣：手續費 142 元，交割時扣款 100,142 元。<br>用 100 元賣出：手續費 142 元、證交稅 300 元，實際入帳 99,558 元。<br>損益 ＝ 99,558 − 100,142 ＝ −584 元，大約是本金的 0.58%。</p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>賣出時的商品</th><th>證交稅率</th><th>10 萬元來回一趟的成本</th></tr></thead><tbody><tr><td class="strong">一般股票</td><td>0.3%</td><td>584 元（約 0.58%）</td></tr><tr><td class="strong">股票型 ETF</td><td>0.1%</td><td>384 元（約 0.38%）</td></tr><tr><td class="strong">現股當沖</td><td>0.15%</td><td>434 元（約 0.43%）</td></tr></tbody></table></div><p class="sp-more">要漲到多少才不虧、第一次下單的步驟收錄於正式版</p>`,
    },
    {
      tab: '學前診斷',
      run: '單元一 · 學前診斷（節錄）',
      html: `<div class="sp-block"><div class="lab">單元一<small>學前診斷</small></div><div class="txt"><b>先確認自己對股票的了解</b><span>節錄 3 題；逐題詳解在單元八</span></div></div><div class="sp-q"><div class="qh">2.</div><p class="qb"><span>某檔股票除息前一天的收盤價是 80 元，每股配發現金股利 3 元。除息參考價是多少？</span><span class="sp-opts">(A) 83 元　(B) 80 元　(C) 77 元　(D) 73 元</span></p></div><div class="sp-q"><div class="qh">6.</div><p class="qb"><span>某檔股票股價 120 元，過去一年每股盈餘（EPS）6 元。本益比是幾倍？</span><span class="sp-opts">(A) 6 倍　(B) 12 倍　(C) 20 倍　(D) 72 倍</span></p></div><div class="sp-q"><div class="qh">7.</div><p class="qb"><span>一筆投資虧損 50% 以後，剩下的錢要上漲多少，才會回到原本的金額？</span><span class="sp-opts">(A) 25%　(B) 50%　(C) 75%　(D) 100%</span></p></div><div class="sp-scroll"><table class="sp-table fit"><thead><tr><th>題號</th><th>答案</th><th>解析</th></tr></thead><tbody><tr><td class="strong">2</td><td>(C)</td><td>除息參考價 ＝ 80 − 3 ＝ 77 元。</td></tr><tr><td class="strong">6</td><td>(C)</td><td>本益比 ＝ 120 ÷ 6 ＝ 20 倍。</td></tr><tr><td class="strong">7</td><td>(D)</td><td>100 元虧 50% 剩 50 元，要從 50 元回到 100 元，需要上漲 100%。</td></tr></tbody></table></div><p class="sp-more">綜合演練的選擇、計算、是非和題組收錄於正式版</p>`,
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
