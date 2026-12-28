/* 琢學堂｜CraftStudy — 免費學習館 /free/ 的程式（所有練習、錯題本、總覽），接在 shared.js 後面 */
  /* ---------- 10. 英文作文平庸字體檢機（全部在本機運算） ---------- */
  var COMPARATIVES = 'better|worse|easier|harder|faster|bigger|smaller|happier|healthier|cheaper|larger|longer|stronger|busier|earlier|older|younger|higher|lower|taller|shorter|richer|safer|simpler|cleaner|closer|greater|newer|nicer|warmer|colder|hotter|heavier|prettier|smarter|slower|wider|deeper|weaker|louder|quieter|funnier|lazier|luckier|angrier|tastier|wiser';
  var WEAK = [
    { k: 'very important', re: /\bvery\s+important\b/gi, mid: 'essential / crucial / vital', top: 'indispensable / paramount', note: '整組替換' },
    { k: 'a lot of', re: /\b(?:a\s+lot\s+of|lots\s+of)\b/gi, mid: 'plenty of / a large number of', top: 'numerous / a multitude of / countless' },
    { k: 'very', re: /\bvery\b/gi, mid: 'extremely / deeply / highly', top: 'remarkably / profoundly / exceptionally' },
    { k: 'really', re: /\breally\b/gi, mid: 'truly / genuinely', top: 'undeniably / profoundly' },
    { k: 'good', re: /\bgood\b/gi, mid: 'beneficial / valuable / pleasant', top: 'constructive / rewarding / exceptional' },
    { k: 'bad', re: /\bbad\b/gi, mid: 'negative / harmful / unpleasant', top: 'detrimental / adverse / counterproductive' },
    { k: 'nice', re: /\bnice\b/gi, mid: 'pleasant / delightful / kind', top: 'charming / gracious / considerate' },
    { k: 'great', re: /\bgreat\b/gi, mid: 'excellent / wonderful', top: 'remarkable / outstanding / extraordinary' },
    { k: 'big', re: /\bbig(?:ger|gest)?\b/gi, mid: 'large / major / significant', top: 'substantial / enormous / tremendous' },
    { k: 'small', re: /\bsmall(?:er|est)?\b/gi, mid: 'minor / slight / tiny', top: 'marginal / negligible / modest' },
    { k: 'important', re: /\bimportant\b/gi, mid: 'essential / crucial / vital', top: 'indispensable / pivotal / paramount' },
    { k: 'many', re: /\bmany\b/gi, mid: 'numerous / a large number of', top: 'a multitude of / countless / a growing number of' },
    { k: 'happy', re: /\bhappy\b/gi, mid: 'glad / delighted / cheerful', top: 'thrilled / overjoyed / elated' },
    { k: 'sad', re: /\bsad\b/gi, mid: 'upset / unhappy / disappointed', top: 'heartbroken / devastated / sorrowful' },
    { k: 'interesting', re: /\binteresting\b/gi, mid: 'fascinating / engaging', top: 'captivating / intriguing / thought-provoking' },
    { k: 'fun', re: /\bfun\b/gi, mid: 'enjoyable / entertaining', top: 'exhilarating / immensely rewarding' },
    { k: 'hard', re: /\bhard\b/gi, mid: 'difficult / challenging / tough', top: 'demanding / arduous / formidable', note: '指「困難」時' },
    { k: 'thing', re: /\bthings?\b/gi, mid: 'matter / issue / aspect', top: 'factor / phenomenon / element' },
    { k: 'get', re: /\b(?:get|gets|got|gotten|getting)\b/gi, mid: 'receive / obtain / become', top: 'acquire / attain / gain' },
    { k: 'make', re: /\b(?:make|makes|made|making)\b/gi, mid: 'lead to / result in / create', top: 'trigger / foster / give rise to' },
    { k: 'think', re: /\b(?:think|thinks|thinking)\b/gi, mid: 'believe / consider / feel', top: 'argue / contend / maintain' },
    { k: 'use', re: /\b(?:use|uses|used|using)\b/gi, mid: 'rely on / adopt / apply', top: 'harness / utilize / leverage' },
    { k: 'help', re: /\b(?:help|helps|helped|helping)\b/gi, mid: 'support / assist / improve', top: 'facilitate / empower / foster' },
    { k: 'show', re: /\b(?:show|shows|showed|shown|showing)\b/gi, mid: 'present / reflect / reveal', top: 'illustrate / highlight / demonstrate' },
    { k: 'change', re: /\b(?:change|changes|changed|changing)\b/gi, mid: 'shift / improve / adjust', top: 'transform / reshape / revolutionize' },
    { k: 'solve', re: /\b(?:solve|solves|solved|solving)\b/gi, mid: 'deal with / handle / fix', top: 'address / tackle / resolve' }
  ];
  var SUBJ = '(?:i|we|they|you|he|she)';
  var ERRS = [
    { title: 'Although／Though 與 but 連用', re: /\b(?:although|though|even\s+though)\b[^.!?\n]*?\bbut\b/gi, keys: /\b(?:although|though|even\s+though|but)\b/gi,
      why: '英文一句只能有一個連接詞。Although 已經表示「雖然」，後面再接 but 會被當成文法錯誤。', bad: 'Although it rained, but we went out.', good: 'Although it rained, we went out.' },
    { title: 'Because 與 so 連用', re: /\bbecause\b[^.!?\n]*?,\s*so\b/gi, keys: /\b(?:because|so)\b/gi,
      why: 'Because 與 so 都是連接詞，同一句只能二選一，中文「因為…所以…」不能直接照搬。', bad: 'Because it rained, so I stayed home.', good: 'Because it rained, I stayed home.' },
    { title: 'There have／There has 表示「有」', re: /\bthere\s+(?:have|has|had)\b(?!\s+(?:been|to|got)\b)/gi,
      why: '表達「某處有某物」要用 There is／There are；have 是「擁有」，不能這樣用。', bad: 'There have many students in the park.', good: 'There are many students in the park.' },
    { title: 'very 直接修飾動詞', re: /\bvery\s+(?:like|likes|liked|love|loves|loved|enjoy|enjoys|enjoyed|want|wants|wanted|hope|hopes|hoped|agree|agrees|thank|thanks|appreciate|miss|missed)\b/gi,
      why: 'very 只能修飾形容詞或副詞，不能直接放在動詞前面。', bad: 'I very like English. ／ Very thank you.', good: 'I like English very much. ／ Thank you very much.' },
    { title: '用 open／close 開關電器', re: /\b(?:open|opens|opened|opening|close|closes|closed|closing)\s+the\s+(?:lights?|tv|television|air[\s-]conditioner|fan|computer|radio)\b/gi,
      why: '電器的開關要用 turn on／turn off；open／close 是打開或關上門窗、蓋子。', bad: 'Please open the light.', good: 'Please turn on the light.' },
    { title: 'more 與比較級重複', re: new RegExp('\\bmore\\s+(?:' + COMPARATIVES + ')\\b', 'gi'),
      why: '比較級已經有 -er 或 better／worse，前面不能再加 more。', bad: 'Our English will become more better.', good: 'Our English will become much better.' },
    { title: 'very 修飾比較級', re: new RegExp('\\bvery\\s+(?:' + COMPARATIVES + ')\\b', 'gi'),
      why: '修飾比較級要用 much／even／far／a lot；very 只能修飾原級。', bad: 'It is very easier now.', good: 'It is much easier now.' },
    { title: 'be 動詞＋belong to', re: /\b(?:am|is|are|was|were|be|been)\s+belong(?:s|ed)?\s+to\b/gi,
      why: 'belong to 本身就是動詞「屬於」，前面不需要 be 動詞。', bad: 'This book is belong to me.', good: 'This book belongs to me.' },
    { title: 'be 動詞＋agree', re: /\b(?:am|is|are|was|were)\s+agree\b/gi,
      why: 'agree 是一般動詞「同意」，前面不加 be 動詞。', bad: 'I am agree with you.', good: 'I agree with you.' },
    { title: 'be 動詞與一般動詞並排', re: new RegExp('\\b(?:i\\s+am|i\'m|' + SUBJ + '\\s+(?:is|are))\\s+(?:like\\s+[a-z]+ing|want|need|go|think|know|enjoy|have)\\b', 'gi'),
      why: '一句只能有一個主要動詞，be 動詞不能和原形動詞並排。', bad: 'I am like playing basketball.', good: 'I like playing basketball.' },
    { title: 'discuss about', re: /\bdiscuss(?:es|ed|ing)?\s+about\b/gi,
      why: 'discuss 後面直接接受詞，不加 about。', bad: 'We discussed about the problem.', good: 'We discussed the problem.' },
    { title: 'let／make＋受詞＋to V', re: /\b(?:let|lets|make|makes|made|making)\s+(?:me|us|him|her|them|you|it|people|students)\s+to\s+[a-z]+/gi,
      why: '使役動詞 let／make 後面接「受詞＋原形動詞」，不加 to。', bad: 'It makes me to think more.', good: 'It makes me think more.' },
    { title: '助動詞後面加 to', re: /\b(?:can|could|will|would|should|must|may|might)\s+to\s+[a-z]+/gi,
      why: 'can／will／should 等助動詞後面直接接原形動詞。', bad: 'We should to study harder.', good: 'We should study harder.' },
    { title: 'enjoy＋to V', re: /\benjoy(?:s|ed|ing)?\s+to\s+[a-z]+/gi,
      why: 'enjoy 後面要接動名詞 V-ing。', bad: 'I enjoy to read novels.', good: 'I enjoy reading novels.' },
    { title: 'look forward to＋原形動詞', re: /\blook(?:s|ed|ing)?\s+forward\s+to\s+(?:see|meet|hear|visit|go|have|play|travel|work|study|get|join|talk|read|watch)\b/gi,
      why: 'look forward to 的 to 是介系詞，後面要接 V-ing 或名詞。', bad: 'I look forward to see you.', good: 'I look forward to seeing you.' },
    { title: 'spend＋時間／錢＋to V', re: /\b(?:spend|spends|spent|spending)\s+[^.!?\n]{1,30}?\s+to\s+(?:buy|study|learn|play|read|watch|do|finish|make|practice|prepare|clean|travel|write)\b/gi,
      why: '「人＋spend＋時間／錢」後面接 V-ing 或 on＋名詞，不接 to V。', bad: 'I spent two hours to finish my homework.', good: 'I spent two hours finishing my homework.' },
    { title: 'go to home', re: /\b(?:go|goes|went|going|gone|come|comes|came|coming|get|gets|got|arrive|arrives|arrived)\s+to\s+home\b/gi,
      why: 'home 在這裡是副詞「回家」，前面不加 to。', bad: 'I went to home after school.', good: 'I went home after school.' },
    { title: 'In my opinion 與 I think 重複', re: /\bin\s+my\s+opinion\s*,?\s*i\s+(?:think|believe|feel)\b/gi,
      why: '兩者都是「我認為」，放在一起語意重複，閱卷老師會覺得冗贅。', bad: 'In my opinion, I think AI is useful.', good: 'In my opinion, AI is useful.' },
    { title: 'suggest＋人＋to V', re: /\bsuggest(?:s|ed|ing)?\s+(?:me|us|him|her|them|you)\s+to\s+[a-z]+/gi,
      why: 'suggest 不接「人＋to V」，改用 V-ing 或 that 子句。', bad: 'My teacher suggested me to read more.', good: 'My teacher suggested that I read more.' }
  ];
  var SAMPLE_ESSAY = 'Nowadays, many students use AI to do their homework. I think AI is very good because it can give us answers very fast. Although AI is very important, but we should not use it all the time. Because some students only copy the answers, so they don\'t really learn anything.\n\nIn my opinion, I think there have a lot of good ways to use AI. For example, we can use it to check our grammar and get some interesting ideas. It makes me to think more, and I very like this kind of learning. If we use AI wisely, our English will become more better.';

  function allMatches(re, text) {
    var out = [], m;
    re.lastIndex = 0;
    while ((m = re.exec(text)) !== null) {
      if (m[0].length === 0) { re.lastIndex++; continue; }
      out.push({ s: m.index, e: m.index + m[0].length, t: m[0] });
    }
    return out;
  }
  function sentenceAround(text, s, e) {
    var a = s, b = e;
    while (a > 0 && !/[.!?\n]/.test(text.charAt(a - 1))) a--;
    while (b < text.length && !/[.!?\n]/.test(text.charAt(b))) b++;
    if (b < text.length && /[.!?]/.test(text.charAt(b))) b++;
    var q = text.slice(a, b).trim();
    return q.length > 150 ? q.slice(0, 147) + '…' : q;
  }
  function analyze(text) {
    var words = text.match(/[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g) || [];
    var sentences = text.replace(/([.!?]+)(\s+|$)/g, '$1\u0001').split('\u0001').filter(function (s) { return /[A-Za-z]/.test(s); });
    var paraSrc = /\n\s*\n/.test(text) ? text.split(/\n\s*\n/) : text.split(/\n/);
    var paras = paraSrc.filter(function (p) { return /[A-Za-z]/.test(p); });

    var weakRaw = [];
    WEAK.forEach(function (w, wi) { allMatches(w.re, text).forEach(function (m) { m.w = wi; weakRaw.push(m); }); });
    weakRaw.sort(function (x, y) { return x.s - y.s || (y.e - y.s) - (x.e - x.s); });
    var weak = [], end = -1;
    weakRaw.forEach(function (m) { if (m.s >= end) { weak.push(m); end = m.e; } });

    var errs = [];
    ERRS.forEach(function (rule, ri) {
      var hits = allMatches(rule.re, text);
      if (!hits.length) return;
      var marks = [];
      hits.forEach(function (h) {
        if (rule.keys) {
          allMatches(rule.keys, h.t).forEach(function (k) { marks.push({ s: h.s + k.s, e: h.s + k.e, r: ri }); });
        } else {
          marks.push({ s: h.s, e: h.e, r: ri });
        }
      });
      errs.push({ rule: rule, hits: hits, marks: marks, quote: sentenceAround(text, hits[0].s, hits[0].e) });
    });
    return { words: words.length, sentences: sentences.length, paras: paras.length, weak: weak, errs: errs };
  }
  function markedHTML(text, res) {
    var ranges = [];
    res.errs.forEach(function (er) { er.marks.forEach(function (m) { ranges.push({ s: m.s, e: m.e, cls: 'hl-err', tip: er.rule.title, p: 2 }); }); });
    res.weak.forEach(function (m) {
      var w = WEAK[m.w];
      ranges.push({ s: m.s, e: m.e, cls: 'hl-weak', tip: '中階：' + w.mid + '｜進階：' + w.top, p: 1 });
    });
    ranges.sort(function (x, y) { return x.s - y.s || y.p - x.p || (y.e - y.s) - (x.e - x.s); });
    var out = '', pos = 0;
    ranges.forEach(function (r) {
      if (r.s < pos) return;
      out += esc(text.slice(pos, r.s)) + '<mark class="' + r.cls + '" title="' + esc(r.tip) + '">' + esc(text.slice(r.s, r.e)) + '</mark>';
      pos = r.e;
    });
    return out + esc(text.slice(pos));
  }
  function initChecker() {
    var ta = $('#essay');
    if (!ta) return;
    var timer = null, weakAll = false, LIMIT = 5;
    function render() {
      var text = ta.value || '';
      var res = analyze(text);
      var n = res.words;
      $('#liveCount').textContent = n + ' words';
      $('#stWords').textContent = n;
      $('#stSent').textContent = res.sentences;
      $('#stPara').textContent = res.paras;
      $('#stAvg').textContent = res.sentences ? (n / res.sentences).toFixed(1) : '0';

      [[60, '#m60', '#m60Label'], [120, '#m120', '#m120Label']].forEach(function (cfg) {
        var pct = Math.min(100, Math.round(n / cfg[0] * 100));
        var fill = $(cfg[1]);
        fill.style.width = pct + '%';
        fill.classList.toggle('is-done', n >= cfg[0]);
        $(cfg[2]).innerHTML = n >= cfg[0] ? '<span class="ok">✓ 已達標</span>　' + n + ' / ' + cfg[0] + ' 字' : n + ' / ' + cfg[0] + ' 字';
      });
      var hint = '國中段考約 60–85 字；學測作文至少 120 字、文分兩段。';
      if (n > 0 && n < 60) hint = '目前 ' + n + ' 字，再寫 ' + (60 - n) + ' 字就達到國中段考的基本篇幅。';
      else if (n >= 60 && n < 120) hint = '已達國中段考篇幅；若要寫學測作文，還差 ' + (120 - n) + ' 字。';
      else if (n >= 120) hint = '篇幅已達學測作文標準。' + (res.paras < 2 ? '學測通常規定文分兩段，記得分段！' : '段落數也符合學測兩段式的要求。');
      if (res.sentences >= 3) {
        var avg = n / res.sentences;
        if (avg > 24) hint += ' 平均句長偏長，留意是否有用逗號硬連兩個句子。';
        else if (avg < 8) hint += ' 句子偏短，可以用 because、when、which 合併，讀起來更流暢。';
      }
      $('#lengthHint').textContent = hint;

      // 平庸字
      var weakOut = $('#weakOut'), weakCount = $('#weakCount');
      if (!n) {
        weakOut.innerHTML = '<p class="rp-empty">還沒有文章可以分析。</p>';
        weakCount.textContent = '';
      } else if (!res.weak.length) {
        weakOut.innerHTML = '<p class="rp-good">沒有抓到重複太多次的簡單字。</p>';
        weakCount.textContent = '0 處';
      } else {
        var groups = {};
        res.weak.forEach(function (m) { groups[m.w] = (groups[m.w] || 0) + 1; });
        var keys = Object.keys(groups).sort(function (a, b) { return groups[b] - groups[a] || a - b; });
        weakCount.textContent = res.weak.length + ' 處・' + keys.length + ' 種';
        weakOut.innerHTML = '<p class="rp-hint" style="margin:0 0 12px">不用全部換掉，先換出現最多次的 3 到 5 個就好。</p><ul class="weak-list">' +
          keys.map(function (k, idx) {
            var w = WEAK[k];
            return '<li class="weak-item' + (idx >= LIMIT ? ' is-extra' : '') + '"><div class="weak-top"><span class="weak-word">' + esc(w.k) + '</span><span class="weak-times">× ' + groups[k] + '</span>' +
              (w.note ? '<span class="weak-note">' + esc(w.note) + '</span>' : '') + '</div>' +
              '<div class="weak-row"><b>中階</b><span>' + esc(w.mid) + '</span></div>' +
              '<div class="weak-row"><b class="top">進階</b><span>' + esc(w.top) + '</span></div></li>';
          }).join('') + '</ul>' +
          (keys.length > LIMIT ? '<button class="btn-text weak-more" type="button" aria-expanded="' + weakAll + '">' + (weakAll ? '收合，只看前 ' + LIMIT + ' 種' : '顯示其餘 ' + (keys.length - LIMIT) + ' 種平庸字') + '</button>' : '');
        if (weakAll) $('.weak-list', weakOut).classList.add('show-all');
      }

      // 台式英文
      var errOut = $('#errOut'), errCount = $('#errCount');
      var alertSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5v.3"/></svg>';
      if (!n) {
        errOut.innerHTML = '<p class="rp-empty">還沒有文章可以分析。</p>';
        errCount.textContent = '';
      } else if (!res.errs.length) {
        errOut.innerHTML = '<p class="rp-good">沒有找到常見的文法錯誤。這裡只檢查最常見的幾種，交卷前還是建議自己再讀一遍。</p>';
        errCount.textContent = '0 處';
      } else {
        var total = res.errs.reduce(function (s, x) { return s + x.hits.length; }, 0);
        errCount.textContent = total + ' 處';
        errOut.innerHTML = '<div class="err-list">' + res.errs.map(function (er) {
          var r = er.rule;
          return '<div class="err-box"><p class="err-title">' + alertSvg + esc(r.title) + (er.hits.length > 1 ? '（' + er.hits.length + ' 處）' : '') + '</p>' +
            '<p class="err-quote">你的句子：<q>' + esc(er.quote) + '</q></p>' +
            '<p class="err-why"><b>扣分原因：</b>' + esc(r.why) + '</p>' +
            '<div class="err-fix"><span class="bad">✗ ' + esc(r.bad) + '</span><span class="good">✓ ' + esc(r.good) + '</span></div></div>';
        }).join('') + '</div>';
      }

      $('#markedPreview').innerHTML = n
        ? markedHTML(text, res)
        : '<span class="placeholder">輸入文章後，平庸字與台式英文會直接在這裡畫線標記。</span>';
    }
    $('#weakOut').addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.weak-more')) return;
      weakAll = !weakAll;
      render();
    });
    ta.addEventListener('input', function () {
      $('#liveCount').textContent = ((ta.value.match(/[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g) || []).length) + ' words';
      clearTimeout(timer);
      timer = setTimeout(render, 140);
    });
    $('#fillSample').addEventListener('click', function () {
      ta.value = SAMPLE_ESSAY;
      render();
      toast('已填入範例文章，馬上看看抓出了哪些問題。');
    });
    $('#clearEssay').addEventListener('click', function () {
      ta.value = '';
      render();
      ta.focus();
    });
    render();
  }

  /* ---------- 14. 互動共用：發音、紀錄、洗牌 ---------- */
  // 題目放在另一個檔案（play.js），/free/ 一打開就下載；網址後面的版本號由 build.py 依內容產生，換題目後不會拿到舊檔。
  var PLAY = {};
  var FREE_URL = SITE_URL.replace(/\/*$/, '/') + 'free/';

  var PLAY_SRC = '__PLAYJS__';
  var play = { st: 0, q: [] }; // st：0 還沒載、1 載入中、2 好了、3 失敗
  var DATA_LATER = []; // 要等題目的模組：題目到了才排進 LATER
  function afterData(name, fn) { DATA_LATER.push([name, fn]); }
  function playReady() { return play.st === 2; }
  function loadPlay(cb) {
    if (cb) play.q.push(cb);
    if (play.st === 2) { flushPlay(true); return; }
    if (play.st === 1) return;
    var have = read(function () { return PLAY_DATA; }, null);
    if (have) { usePlay(have); return; }
    play.st = 1;
    var s = document.createElement('script');
    s.src = PLAY_SRC;
    s.async = true;
    s.onload = function () { var d = read(function () { return PLAY_DATA; }, null); if (d) usePlay(d); else failPlay(s); };
    s.onerror = function () { failPlay(s); };
    document.head.appendChild(s);
  }
  function usePlay(d) {
    Object.keys(d).forEach(function (k) { PLAY[k] = d[k]; });
    play.st = 2;
    while (DATA_LATER.length) LATER.push(DATA_LATER.shift());
    flushPlay(true);
    scheduleLater();
  }
  function failPlay(s) { play.st = 3; if (s && s.parentNode) s.parentNode.removeChild(s); flushPlay(false); }
  function flushPlay(ok) { var q = play.q; play.q = []; q.forEach(function (f) { safe('載入練習題', function () { f(ok); }); }); }
  // 題目還沒下載好就先顯示「題目載入中…」，好了再接著做；下載失敗可以再試一次
  function whenPlay(fn) {
    if (playReady()) { flushLater(); fn(); return; }
    var box = $('#labWait'), view = $('#viewTool');
    function wait(on) { if (box) box.hidden = !on; if (view) view.classList.toggle('is-wait', on); }
    if (box) box.innerHTML = '<p>題目載入中…</p>';
    wait(true);
    loadPlay(function (ok) {
      if (ok) { wait(false); flushLater(); fn(); return; }
      if (!box) return;
      box.innerHTML = '<p>題目沒有載入成功，可能是網路不太穩。</p><button class="btn btn-ghost" type="button" data-play-retry>再試一次</button>';
      wait(true);
      var b = $('[data-play-retry]', box);
      if (b) b.addEventListener('click', function () { whenPlay(fn); });
    });
  }
  var TTS = (function () {
    var ok = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function';
    var voice = null, slowOn = !!store.get('cs-tts-slow', false);
    function pick() {
      try {
        var vs = window.speechSynthesis.getVoices() || [];
        var en = vs.filter(function (v) { return /^en[-_]/i.test(v.lang); });
        var us = en.filter(function (v) { return /^en[-_]US/i.test(v.lang); });
        var pref = us.filter(function (v) { return /Samantha|Google US English|Aria|Jenny|Ava|Allison/i.test(v.name); });
        voice = pref[0] || us[0] || en[0] || null;
      } catch (e) { voice = null; }
    }
    if (ok) {
      pick();
      try { window.speechSynthesis.addEventListener('voiceschanged', pick); } catch (e) { window.speechSynthesis.onvoiceschanged = pick; }
    }
    function say(text, rate) {
      if (!ok || !text) return false;
      try {
        window.speechSynthesis.cancel();
        var u = new window.SpeechSynthesisUtterance(text);
        u.lang = voice ? voice.lang : 'en-US';
        if (voice) u.voice = voice;
        u.rate = (rate || 0.82) * (slowOn ? 0.7 : 1);
        window.speechSynthesis.speak(u);
        return true;
      } catch (e) { return false; }
    }
    return { ok: ok, say: say, slow: function (v) { if (typeof v === 'boolean') { slowOn = v; store.set('cs-tts-slow', v); } return slowOn; } };
  })();

  /* ---------- 14-1. 練習紀錄和錯題本（只存在這台裝置）----------
     每答一題記一筆（算連續練習天數、今天練幾題）；答錯的題目收進錯題本，之後在練習裡答對就自動移出。 */
  var practice = (function () {
    var BOOK = 'cs-mistakes', ACT = 'cs-activity', LOG = 'cs-log', subs = [];
    function day(ms) { return new Date((ms || Date.now()) + 8 * 3600e3).toISOString().slice(0, 10); }  // 台灣日期
    function addDays(d, n) { var t = Date.parse(d + 'T00:00:00Z'); return isNaN(t) ? day() : new Date(t + n * 864e5).toISOString().slice(0, 10); }
    function book() { var b = store.get(BOOK, []); return Array.isArray(b) ? b : []; }
    function act() { var a = store.get(ACT, {}); return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; }
    function emit() { subs.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } }); }
    function bump() {
      var a = act(), t = day();
      a[t] = (a[t] || 0) + 1;
      var ks = Object.keys(a).sort();
      while (ks.length > 120) delete a[ks.shift()];
      store.set(ACT, a);
    }
    // v71 一週練習紀錄：每天各項練習做了幾題、答對幾題（會考加練分科記），留 40 天
    function daily() { var l = store.get(LOG, {}); return l && typeof l === 'object' && !Array.isArray(l) ? l : {}; }
    function kindOf(e) { return e && e.t ? (e.t === 'sub' ? String(e.k || '').split(':')[1] || 'sub' : e.t) : ''; }
    function mark(ok, e) {
      var k = kindOf(e), l = daily(), t = day();
      if (!k) return;
      if (!l[t]) l[t] = {};
      var c = Array.isArray(l[t][k]) ? l[t][k] : [0, 0];
      l[t][k] = [c[0] + 1, c[1] + (ok ? 1 : 0)];
      var ks = Object.keys(l).sort();
      while (ks.length > 40) delete l[ks.shift()];
      store.set(LOG, l);
    }
    // 最近 7 天的合計：{ 項目: [題數, 答對] }
    function tally() {
      var l = daily(), out = {}, t = day();
      for (var i = 0; i < 7; i++) {
        var x = l[addDays(t, -i)] || {};
        Object.keys(x).forEach(function (k) { if (!Array.isArray(x[k])) return; var c = out[k] || [0, 0]; out[k] = [c[0] + (+x[k][0] || 0), c[1] + (+x[k][1] || 0)]; });
      }
      return out;
    }
    // v40 每天複習：答錯的題目 bx = 1，隔天複習；複習答對 → 3 天後、7 天後再複習；三次都對就算學會（移出）
    function dueOf(e) { return e.due || (e.d ? addDays(e.d, 1) : day()); }
    function log(ok, e) {
      bump(); mark(ok, e);
      if (e && e.k) {
        var b = book(), old = null;
        b = b.filter(function (x) { if (x && x.k === e.k) { old = x; return false; } return !!x; });
        if (!ok) {
          e.d = day(); e.n = (old && old.n ? old.n : 0) + 1;
          e.bx = 1; e.due = addDays(e.d, 1);
          b.unshift(e);
          if (b.length > 200) b.length = 200;
        }
        store.set(BOOK, b);
      }
      emit();
    }
    // 複習一題：回傳 'done'（學會了，移出）、'up'（下次再複習）、'reset'（答錯，明天重來）
    function review(k, ok) {
      bump();
      var t = day(), res = '', next = '';
      var b = book().filter(function (x) {
        if (!x || x.k !== k) return !!x;
        mark(ok, x);
        if (ok) {
          x.bx = (x.bx || 1) + 1;
          if (x.bx > 3) { res = 'done'; return false; }
          x.due = addDays(t, x.bx === 2 ? 3 : 7); res = 'up';
        } else {
          x.bx = 1; x.due = addDays(t, 1); x.n = (x.n || 1) + 1; res = 'reset';
        }
        next = x.due;
        return true;
      });
      store.set(BOOK, b);
      emit();
      return { res: res, due: next };
    }
    function due() { var t = day(); return book().filter(function (e) { return dueOf(e) <= t; }); }
    // 還沒到期的題目裡，最早的那一天和題數
    function nextDue() {
      var t = day(), d = '', n = 0;
      book().forEach(function (e) { var x = dueOf(e); if (x <= t) return; if (!d || x < d) { d = x; n = 1; } else if (x === d) n++; });
      return d ? { d: d, n: n, tomorrow: d === addDays(t, 1) } : null;
    }
    // 最近 7 天每天練了幾題（最後一天是今天）
    function week() {
      var a = act(), out = [], t = day();
      for (var i = 6; i >= 0; i--) { var d = addDays(t, -i); out.push({ d: d, n: a[d] || 0, today: i === 0 }); }
      return out;
    }
    function remove(k) { store.set(BOOK, book().filter(function (x) { return x && x.k !== k; })); emit(); }
    function clear() { store.set(BOOK, []); emit(); }
    function stats() {
      var a = act(), t = day(), streak = 0, ms = Date.now();
      if (!a[t]) ms -= 864e5;                       // 今天還沒練：從昨天往回算，連續紀錄不會斷
      while (a[day(ms)]) { streak++; ms -= 864e5; }
      return { streak: streak, today: a[t] || 0, book: book().length, due: due().length };
    }
    return { log: log, review: review, due: due, nextDue: nextDue, week: week, tally: tally, dueOf: dueOf, day: day, book: book, remove: remove, clear: clear, stats: stats, on: function (f) { subs.push(f); } };
  })();
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function sylHTML(s) {
    return esc(s).replace(/\[([^\]]*)\]/g, '<u>$1</u>').replace(/·/g, '<span class="dot">·</span>');
  }
  function fillCtas(root) {
    $$('[data-cta]', root).forEach(function (box) {
      var p = findItem(box.getAttribute('data-cta'));
      var slot = $('[data-cta-book]', box);
      if (p && slot) { slot.innerHTML = miniBook(p); paintLogos(slot); }
    });
  }
  var LETTERS = ['A', 'B', 'C', 'D'];
  // 程度：國小 el、國中 jh、高中 sh（名稱在 play.js 的 levels）
  var LEVEL_ORDER = ['el', 'jh', 'sh'];
  var LV = PLAY.levels || { el: '國小', jh: '國中', sh: '高中' };
  function lvLabel(k) { return LV[k] || k || ''; }
  function ctaHTML(text) { return esc(text || '').replace(/《([^》]+)》/g, '<strong>《$1》</strong>'); }
  function srcLine(sku) { var p = sku && findItem(sku); return p ? '取自《' + p.title + '》' : '琢學堂免費加練'; }
  // 練習下方的書：換程度、換文章時跟著換成對應的那本
  function setCta(box, sku, html) {
    if (!box) return;
    var p = findItem(sku);
    if (!p || p.show === false || isSoon(p)) { box.hidden = true; return; }
    box.hidden = false;
    box.setAttribute('data-cta', sku);
    var t = $('[data-cta-text]', box);
    if (t && html) t.innerHTML = html;
    $$('[data-preview]', box).forEach(function (b) { b.setAttribute('data-preview', sku); b.hidden = !canPreview(p); });
    $$('a[data-buy]', box).forEach(function (a) { a.setAttribute('data-buy', sku); a.textContent = buyText(p); });
    var slot = $('[data-cta-book]', box);
    if (slot) { slot.innerHTML = miniBook(p); paintLogos(slot); }
    bindLinks(box);
  }
  // 換題、看結果時把那一塊捲進畫面：上緣不被黏在上面的標題列蓋住；本來就看得到就不動
  function stickyTop() {
    var b = 0;
    ['#siteHeader', '#labBar'].forEach(function (q) {
      var el = $(q); if (!el || !el.getClientRects().length) return;
      var cs = window.getComputedStyle(el); if (cs.position === 'sticky' || cs.position === 'fixed') b = Math.max(b, (parseFloat(cs.top) || 0) + el.offsetHeight);
    });
    return b;
  }
  function drawerReveal(node, mode) {
    var view = $('#viewTool');
    if (!view || !node || !view.contains(node) || !node.getClientRects().length) return;
    var r = node.getBoundingClientRect(), vh = window.innerHeight, top = stickyTop() + 12, y = window.pageYOffset, to = null;
    if (mode === 'start') { if (r.top < top || r.top > top + vh * .35 || r.bottom > vh) to = y + r.top - top; }
    else if (r.top < top) to = y + r.top - top;
    else if (r.bottom > vh - 12) to = y + Math.min(r.bottom - vh + 20, r.top - top);
    if (to === null || Math.abs(to - y) < 2) return;
    window.scrollTo({ top: Math.max(0, to), behavior: RM ? 'auto' : 'smooth' });
  }
  /* v42：程度、練到哪裡、全對過的，都記在這台裝置（不用登入、不會上傳）
     ▸ 我的程度（cs-level）：在任何一個練習選了國小／國中／高中，其他練習也跟著換。
       還沒選過時先用國中（和今日一題一樣）；某個練習沒有那個程度時，用最接近的程度，但不改掉你選的。
     ▸ 練到哪裡（cs-play-pos）：每個練習記住上次的單元／文章／主題／科目和練習方式，下次打開接著練。
     ▸ 全對過（cs-done）：克漏字文章、會考加練科目全對過，按鈕上打勾（文法主題記在 cs-grammar-done）。 */
  var myLevel = (function () {
    var KEY = 'cs-level';
    function get() { var v = store.get(KEY, ''); return LEVEL_ORDER.indexOf(v) >= 0 ? v : ''; }
    function set(k) { if (LEVEL_ORDER.indexOf(k) >= 0 && k !== get()) store.set(KEY, k); }
    function pick(levels, def) {
      if (!levels || !levels.length) return def;
      var k = get() || 'jh';
      if (levels.indexOf(k) >= 0) return k;
      var i = LEVEL_ORDER.indexOf(k), best = levels[0], bd = 9;
      levels.forEach(function (x) { var d = Math.abs(LEVEL_ORDER.indexOf(x) - i); if (d < bd) { bd = d; best = x; } });
      return best;
    }
    // v42 以前在今日一題選過國小或高中的人：當成已經選好的程度（國中本來就是預設）
    if (!get()) { var d0 = store.get('cs-daily', null); if (d0 && (d0.lv === 'el' || d0.lv === 'sh')) set(d0.lv); }
    return { get: get, set: set, pick: pick };
  })();
  var playPos = (function () {
    var KEY = 'cs-play-pos';
    function all() { var p = store.get(KEY, {}); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; }
    function get(tab, sub, def) { var t = all()[tab], v = t && typeof t === 'object' ? t[sub] : undefined; return v === undefined || v === null ? def : v; }
    function set(tab, sub, v) { var p = all(); if (!p[tab] || typeof p[tab] !== 'object' || Array.isArray(p[tab])) p[tab] = {}; p[tab][sub] = v; store.set(KEY, p); }
    // 第幾個（單元、文章、主題）：超出範圍就回到第一個
    function idx(tab, sub, n) { var v = +get(tab, sub, 0); return v >= 0 && v < n && v === Math.floor(v) ? v : 0; }
    return { get: get, set: set, idx: idx };
  })();
  var doneMark = (function () {
    var KEY = 'cs-done';
    function all() { var d = store.get(KEY, {}); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; }
    return { has: function (k) { return !!all()[k]; }, add: function (k) { var d = all(); if (!d[k]) { d[k] = 1; store.set(KEY, d); } } };
  })();
  // 按鈕上的「全對過」打勾（讀屏唸「已經全對過」）
  function markDone(btn, on) {
    if (!btn) return;
    btn.classList.toggle('is-done', !!on);
    var sr = $('.sr-done', btn);
    if (on && !sr) { sr = document.createElement('span'); sr.className = 'sr-only sr-done'; sr.textContent = '（已經全對過）'; btn.appendChild(sr); }
    else if (!on && sr) sr.parentNode.removeChild(sr);
  }
  // 程度選單（國小／國中／高中）；回傳一個「從外部改選取狀態」的函式。選了就記成「我的程度」，其他練習也跟著換
  function levelSeg(box, levels, cur, onPick) {
    if (!box) return function () {};
    box.innerHTML = '<label class="lv-pick"><span class="sr-only">程度</span><select>' + levels.map(function (k) { return '<option value="' + k + '">' + esc(lvLabel(k)) + '</option>'; }).join('') + '</select></label>';
    var s = $('select', box);
    s.value = cur;
    box.hidden = levels.length < 2;
    s.addEventListener('change', function () { myLevel.set(s.value); onPick(s.value); });
    return function (k) { s.value = k; };
  }
  // 換題之後，鍵盤焦點放到第一個選項（不會掉回頁面最上面；也可以直接按數字鍵作答）
  function focusFirst(box, sel) { var f = box && $(sel || '[data-pick]', box); if (f && !f.disabled) f.focus({ preventScroll: true }); }
  // 電腦上的鍵盤提示（手機、平板不顯示；讀屏不唸）
  function keysHTML(n) { return '<p class="play-keys" aria-hidden="true">鍵盤也可以：按 ' + (n > 2 ? '1～' + n + '（或 A～' + LETTERS[n - 1] + '）' : '1 或 2') + ' 選答案，Enter 下一題</p>'; }

  /* ---------- 15. 免費學習館：總覽、各個練習的畫面、網址（v72） ----------
     ▸ /free/ 是總覽；/free/#play-cards 這種網址是一項練習。點進練習會多一筆瀏覽紀錄，手機按返回會回到總覽。
     ▸ 練習清單（名稱、網址、適用程度、做完可以接著練什麼）在 _src/tools.py，build.py 會放進網頁裡的 CS_TOOLS。
     ▸ playTabs 是給各個練習用的：on＝打開這項練習時要做的事；onLevel／level＝從別的地方打開時指定程度、單元；go＝跳到另一項練習。 */
  var ALL = read(function () { return CS_TOOLS; }, []), TOOL = {}, BYSLUG = {};
  ALL.forEach(function (t) { TOOL[t.id] = t; if (t.tab) BYSLUG[t.slug] = t; });
  var OLDSLUG = { '#play': '', '#practice': '', '#home': '', '#exam-prep': '#grammar-check' };
  var playTabs = { select: function () {}, go: function () {}, on: function () {}, onLevel: function () {}, level: function () {} };
  var labApi = { sync: function () {}, home: function () {} };
  // 題目讀不到的練習：從側欄和總覽拿掉
  function toolOff(id) { $$('[data-nav="' + id + '"], [data-tool="' + id + '"]').forEach(function (a) { (a.closest('li') || a).hidden = true; }); }
  function initLab() {
    var root = document.documentElement, home = $('#viewHome'), view = $('#viewTool'), title = $('#labTitle'), slow = $('#ttsSlow'), next = $('#labNext');
    if (!home || !view) return;
    var HOME_TITLE = document.title, hooks = {}, levelHooks = {}, cur = null, homeY = 0, seq = 0;
    var NODATA = { tabBook: 1, tabExams: 1 };   // 錯題本、考古題不用等題目檔
    try { history.scrollRestoration = 'manual'; } catch (e) { /* 舊瀏覽器 */ }

    // 同一個畫面裡有好幾項練習的（文法健檢／讀書計畫、作文體檢／升級句型／中譯英），看現在用的是哪一項
    function toolOf(tab) {
      var l = ALL.filter(function (t) { return t.tab === tab; });
      if (l.length < 2) return l[0] || null;
      var m = tab === 'tabPrep' ? playPos.get('prep', 'mode', 'gcheck') : playPos.get('ck', 'mode', 'check');
      return l.filter(function (t) { return t.mode === m; })[0] || l[0];
    }
    function mark(id) {
      $$('[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    }
    function nextHTML(t) {
      var l = String(t.next || '').split(' ').map(function (id) { return TOOL[id]; }).filter(Boolean);
      return l.length ? '<h2>接著練</h2><ul>' + l.map(function (n) {
        var ic = $('[data-nav="' + n.id + '"] svg');
        return '<li><a href="' + n.slug + '">' + (ic ? ic.outerHTML : '') + '<span><b>' + esc(n.name) + '</b><span>' + esc(n.desc) + '</span></span></a></li>';
      }).join('') + '</ul>' : '';
    }
    // how：push＝點連結打開（多一筆瀏覽紀錄）｜pop＝上一頁、下一頁、改網址｜first＝剛打開網頁
    function show(t, how, lv, sub) {
      var n = ++seq, from = cur;
      if (!from && t) homeY = window.pageYOffset;
      cur = t;
      root.classList.toggle('at-tool', !!t);
      home.hidden = !!t; view.hidden = !t;
      document.title = t ? t.name + '｜琢學堂免費學習館' : HOME_TITLE;
      mark(t ? t.id : 'home');
      if (how === 'push') { try { history.pushState({ up: !from }, '', location.pathname + location.search + (t ? t.slug : '')); } catch (e) { /* ignore */ } }
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
      if (!t) {
        labApi.home();
        window.scrollTo(0, how === 'pop' ? homeY : 0);
        if (how !== 'first') focusOn($('#lhTitle'));
        return;
      }
      title.textContent = t.name;
      if (slow) slow.hidden = !(t.audio && TTS.ok);
      next.innerHTML = nextHTML(t);
      if (t.id !== 'daily') store.set('cs-last-tab', t.id);
      $$('.play-panel', view).forEach(function (p) { p.hidden = p.id !== t.tab.replace('tab', 'panel'); });
      function ready() {
        if (t.mode) playTabs.level(t.tab, t.mode);
        (hooks[t.tab] || []).forEach(function (f) { safe('打開練習', f); });
        if (lv || sub) playTabs.level(t.tab, lv || '', sub || '');
      }
      if (NODATA[t.tab] || playReady()) { if (playReady()) flushLater(); $('#labWait').hidden = true; view.classList.remove('is-wait'); ready(); }
      else whenPlay(function () { if (n === seq) ready(); });
      window.scrollTo(0, 0);
      if (how !== 'first') focusOn(title);
    }
    function focusOn(el) { if (el) el.focus({ preventScroll: true }); }

    playTabs = {
      // tab：各個練習的代號（tabCards…）；lv：國小／國中／高中，或同一個畫面裡的功能；sub：單元、文章、主題
      go: function (tab, focus, lv, sub) {
        var l = ALL.filter(function (x) { return x.tab === tab; }), byMode = l.filter(function (x) { return x.mode && x.mode === lv; })[0], t = byMode || toolOf(tab);
        if (!t) return;
        if (t === cur) { if (!byMode && (lv || sub)) playTabs.level(tab, lv || '', sub || ''); window.scrollTo(0, 0); return; }
        show(t, 'push', byMode ? '' : lv, sub);
      },
      on: function (id, fn) { (hooks[id] = hooks[id] || []).push(fn); },
      onLevel: function (id, fn) { levelHooks[id] = fn; },
      level: function (id, k, sub) { if (levelHooks[id]) { try { levelHooks[id](k || '', sub || ''); } catch (e) { /* ignore */ } } }
    };
    playTabs.select = playTabs.go;
    // 練習裡自己換了功能（例如健檢結果按「排進讀書計畫」）：網址、標題、側欄跟著換
    labApi.sync = function (tab) { var t = toolOf(tab); if (cur && cur.tab === tab && t && t !== cur) show(t, 'push'); };

    function goHome() {
      if (!cur) { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
      var st = null; try { st = history.state; } catch (e) { st = null; }
      if (st && st.up) history.back(); else show(null, 'push');   // 從總覽點進來的：等於按返回，會回到剛剛看的位置
    }
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !e.target.closest) return;
      var g = e.target.closest('[data-play-tab]');
      if (g) { playTabs.go(g.getAttribute('data-play-tab'), false, g.getAttribute('data-play-level')); return; }
      var a = e.target.closest('a[href]'), h = a ? a.getAttribute('href') : '';
      if (!a || a.target === '_blank') return;
      if (h === '#home' || h === '/free/') { e.preventDefault(); goHome(); return; }
      var pt = h.split('/'), t = BYSLUG[pt[0]];
      if (!t) return;
      e.preventDefault();
      if (pt[1]) playTabs.go(t.tab, false, pt[1], pt[2]); else if (t === cur) window.scrollTo(0, 0); else show(t, 'push');
    });
    // 上一頁、下一頁，或直接改網址
    function fromUrl(how) {
      var h = location.hash === '#' ? '' : location.hash;
      if (h in OLDSLUG) { h = OLDSLUG[h]; try { history.replaceState(history.state, '', location.pathname + location.search + h); } catch (e) { /* ignore */ } }
      var pt = h.split('/'), t = h ? BYSLUG[pt[0]] || null : null;   // #play-grammar/jh/jh-pp：直接打開某個程度的某個主題
      if (h && !t) { if (how === 'first') show(null, how); return; }   // 其他錨點（跳到主要內容）不換畫面
      if (how === 'first' || t !== cur) show(t, how, pt[1], pt[2]);
    }
    window.addEventListener('popstate', function () { fromUrl('pop'); });
    window.addEventListener('hashchange', function () { fromUrl('pop'); });

    // v42 電腦上作答更快：鍵盤焦點在題目區裡時，按 1～4 或 A～D 選答案（打字、讀屏的快速鍵、頁面其他地方都不受影響）
    var ZONE = '.cz-q, .vq, .ls-stage, .rv-card';
    var OPTS = '[data-pick], [data-vq-pick], [data-dq-pick], [data-rv-pick], .ls-choice';
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      var t = e.target;
      if (!t || !t.closest || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
      var zone = t.closest(ZONE);
      if (!zone || !view.contains(zone)) return;
      var k = e.key || '', n = /^[1-4]$/.test(k) ? +k - 1 : /^[a-dA-D]$/.test(k) ? k.toUpperCase().charCodeAt(0) - 65 : -1;
      if (n < 0) return;
      var opts = $$(OPTS, zone).filter(function (b) { return !b.disabled && !b.hidden && b.getClientRects().length; });
      if (!opts.length || !opts[n]) return;
      e.preventDefault();
      opts[n].click();
    });
    fillCtas(view);
    labApi.start = function () { fromUrl('first'); };
  }

  /* ---------- 15-1. 總覽：程度、今天要做什麼、每一項練習做到哪裡 ---------- */
  function initOverview() {
    var home = $('#viewHome'), seg = $('#lhLevel');
    if (!home || !seg) return;
    var third = $('#ltThird'), go = $('#ltGo'), week = $('#ltWeek'), cd = $('#lhCd');
    var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 12.5l3.6 3.6 7.4-8"/></svg>';
    function obj(k) { var v = store.get(k, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
    function dayDiff(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5); }
    function plan() {
      var p = store.get('cs-plan', null), t = practice.day();
      return p && /^\d{4}-\d\d-\d\d$/.test(p.date || '') && Array.isArray(p.days) && p.date >= t ? p : null;
    }
    function row(li, done, sub, href, name) {
      if (!li) return;
      li.classList.toggle('is-done', !!done);
      $('.lt-ck', li).innerHTML = done ? CHECK : '';
      $('[data-sub]', li).textContent = sub;
      if (href) $('a', li).setAttribute('href', href);
      if (name) $('b', li).textContent = name;
      var sr = $('.sr-done', li);
      sr.textContent = done ? '（完成）' : '';
    }
    // 今天要做的：今日一題、錯題複習、讀書計畫（沒有計畫的國中生：文法健檢）。黑色按鈕只放下一件還沒做的
    function today(lv) {
      var act = Object.keys(obj('cs-activity')).length > 0, todo = [];
      var pend = dailyApi.pending(), due = practice.due().length, book = practice.book().length;
      row($('#ltDaily'), !pend, pend ? '每天換一題，答完馬上看解析' : '今天完成了，明天 00:00 換新題目');
      if (pend) todo.push(['#daily', '開始今日一題']);
      row($('#ltBook'), false, due ? '今天要複習 ' + due + ' 題' : book ? '今天沒有要複習的，共 ' + book + ' 題' : '答錯的題目會自動收在這裡');
      $('#ltBook').classList.toggle('is-idle', !due);
      if (due) todo.push(['#mistakes', '複習 ' + due + ' 題錯題']);
      var p = plan(), show = true;
      if (p) {
        var t = practice.day(), d = p.days.filter(function (x) { return x && x.d === t; })[0], list = d && Array.isArray(d.t) ? d.t : [], left = list.filter(function (k) { return !k.ok; });
        row(third, list.length && !left.length, p.date === t ? '今天考試，加油！' : !list.length ? '今天沒有排進度' : left.length ? left[0].x + (left.length > 1 ? '，還有 ' + (left.length - 1) + ' 項' : '') : '今天的 ' + list.length + ' 項都做完了', '#study-plan', '讀書計畫');
        third.classList.toggle('is-idle', !list.length);
        if (left.length) todo.push(['#study-plan', '看今天的計畫']);
      } else if (lv === 'jh' && !obj('cs-check').res) {
        row(third, false, '還沒做過，12 題找出要先補的文法', '#grammar-check', '文法健檢');
        third.classList.remove('is-idle');
        todo.push(['#grammar-check', '做文法健檢']);
      } else show = false;
      third.hidden = !show;
      var nx = todo[0];
      if (nx) { go.setAttribute('href', nx[0]); go.textContent = nx[1]; go.className = 'btn btn-solid'; }
      else {
        var last = store.get('cs-last-tab', ''), t0 = TOOL[last] || (/^tab/.test(last) ? ALL.filter(function (x) { return x.tab === last; })[0] : null) || TOOL.cards;
        if (t0.levels.indexOf(lv) < 0 || t0.id === 'mistakes') t0 = TOOL.cards;
        go.setAttribute('href', t0.slug); go.textContent = '今天都做完了，再練' + t0.name; go.className = 'btn btn-ghost';
      }
      // 最近 7 天：練過的那天是實心的點
      var w = practice.week(), s = practice.stats();
      week.hidden = !act;
      week.innerHTML = '<ol>' + w.map(function (x) {
        return '<li class="' + (x.n ? 'is-on' : '') + (x.today ? ' is-today' : '') + '"><i></i><span>' + (x.today ? '今天' : WEEK.charAt(new Date(x.d + 'T00:00:00Z').getUTCDay())) + '</span><span class="sr-only">' + (x.n ? '練了 ' + x.n + ' 題' : '沒有練習') + '</span></li>';
      }).join('') + '</ol><p>' + (s.streak > 1 ? '連續 ' + s.streak + ' 天' : s.today ? '今天練了 ' + s.today + ' 題' : '最近 7 天') + '</p>';
      week.firstChild.setAttribute('aria-label', '最近 7 天的練習');
      // 倒數：有讀書計畫就倒數自己填的考試；沒有的話，國中看會考、高中看學測
      var name = '', n = 0, ex = (Array.isArray(CFG.exams) ? CFG.exams : []).filter(function (x) { return x && x.name === (lv === 'sh' ? '學測' : lv === 'jh' ? '會考' : ''); })[0];
      if (p) { name = '考試'; n = dayDiff(practice.day(), p.date); }
      else if (ex) { name = ex.name; n = Math.round((parseDay(ex.start) - twToday()) / 864e5); }
      cd.hidden = !(n > 0);
      if (n > 0) cd.innerHTML = name + '倒數 <b>' + n + '</b> 天';
    }
    // 每一項練習右邊的進度（題目檔到了才算得出「幾個裡面做了幾個」）
    function status(lv) {
      var done = obj('cs-done'), gd = obj('cs-grammar-done'), kn = obj('cs-vocab-known'), out = {};
      function lvOf(x) { return (x.level || 'el') === lv; }
      if (playReady()) {
        var ws = 0, wk = 0; (PLAY.units || []).filter(lvOf).forEach(function (u) { (u.words || []).forEach(function (w) { ws++; if (kn[w[0]]) wk++; }); });
        if (wk) out.cards = [wk, ws, '字'];
        var ts = 0, tk = 0; (PLAY.grammar || []).filter(function (g) { return g.level === lv; }).forEach(function (g) { g.topics.forEach(function (t) { ts++; if (gd[t.id]) tk++; }); });
        if (tk) out.grammar = [tk, ts, '個'];
        var cs = 0, ck = 0; (PLAY.cloze || []).filter(lvOf).forEach(function (c) { cs++; if (done['cz:' + c.id]) ck++; });
        if (ck) out.cloze = [ck, cs, '篇'];
        var ss = 0, sk = 0; (PLAY.subjects || []).forEach(function (x) { for (var i = 0; i < Math.ceil(x.items.length / 15); i++) { ss++; if (done['sj:' + x.id + (i ? ':' + (i + 1) : '')]) sk++; } });
        if (sk) out.subjects = [sk, ss, '回'];
      }
      var chk = obj('cs-check');
      if (chk.res) { var bad = Object.keys(chk.res).filter(function (c) { return chk.res[c] > 0; }).length; out.gcheck = bad ? bad + ' 個要補' : '都會了'; }
      var p = plan(); if (p) out.plan = '進行中';
      var ls = Object.keys(read(function () { return CS_LESSONS; }, {})), lr = obj('cs-lessons'), ln = ls.filter(function (c) { return lr[c]; }).length;
      if (ln) out.lessons = [ln, ls.length, '個'];
      $$('[data-st]', home).forEach(function (el) {
        var v = out[el.getAttribute('data-st')];
        el.innerHTML = !v ? '' : typeof v === 'string' ? esc(v) : v[0] >= v[1] ? CHECK + '<span class="sr-only">全部完成</span>' : '<b>' + v[0] + '</b>/' + v[1] + ' ' + v[2];
        el.classList.toggle('is-full', Array.isArray(v) && v[0] >= v[1]);
      });
    }
    function render() {
      var lv = myLevel.get() || 'jh', d = new Date(twToday());
      $$('[data-lv]', seg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lv') === lv)); });
      $$('[data-levels]', home).forEach(function (li) { li.hidden = li.getAttribute('data-levels').split(' ').indexOf(lv) < 0; });
      $$('.lh-g', home).forEach(function (g) { g.hidden = !$$('li', g).some(function (li) { return !li.hidden; }); });
      $('#lhDate').textContent = (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + WEEK.charAt(d.getUTCDay()) + '）';
      today(lv); status(lv);
    }
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lv]');
      if (!b || b.getAttribute('aria-pressed') === 'true') return;
      myLevel.set(b.getAttribute('data-lv'));
      render();
    });
    labApi.home = render;
    // 側欄的錯題本：今天要複習幾題
    function badge() {
      var n = practice.due().length;
      $$('[data-nav="mistakes"]').forEach(function (a) {
        var s = $('.lb-n', a);
        if (!s) { s = document.createElement('span'); s.className = 'lb-n'; a.appendChild(s); }
        s.hidden = !n; s.innerHTML = '<span class="sr-only">今天要複習</span>' + n;
      });
    }
    practice.on(badge); badge();
    // 放著過了午夜、從別的分頁回來：總覽重算一次
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !home.hidden) render(); });
    window.addEventListener('pageshow', function (e) { if (e.persisted && !home.hidden) render(); });
  }

  /* ---------- 16. 單字卡 ---------- */
  function initCards() {
    var all = (PLAY.units || []).filter(function (u) { return u && u.words && u.words.length; });
    var card = $('#fcCard');
    if (!card || !all.length) { toolOff('cards'); return; }
    var known = store.get('cs-vocab-known', {});
    if (!known || typeof known !== 'object') known = {};
    var levels = LEVEL_ORDER.filter(function (k) { return all.some(function (u) { return (u.level || 'el') === k; }); });
    var units = [];
    var st = { lv: myLevel.pick(levels, levels[0]), u: 0, onlyNew: false, order: [], pos: 0, flipped: false };
    var el = {
      units: $('#fcUnits'), only: $('#fcOnlyNew'), idx: $('#fcIdx'), word: $('#fcWord'), syl: $('#fcSyl'),
      pos: $('#fcPos'), zh: $('#fcZh'), pe: $('#fcPe'), pz: $('#fcPz'), use: $('#fcUse'), tag: $('#fcKnownTag'),
      say: $('#fcSay'), sayText: $('#fcSayText'), empty: $('#fcEmpty'), list: $('#fcList'), stat: $('#fcStat'), bar: $('#fcBar'),
      back: $('.fc-back', card), front: $('.fc-front', card), level: $('#fcLevel'), src: $('#fcSrc'), hint: $('#fcHint'),
      cta: $('#fcCta'), print: $('#fcPrint')
    };
    if (!TTS.ok) el.say.hidden = true;
    var quizSync = function () {};

    function setLevel(k) {
      st.lv = k;
      units = all.filter(function (u) { return (u.level || 'el') === k; });
      st.u = playPos.idx('cards', k, units.length);   // 上次練到的單元
      el.units.innerHTML = units.map(function (u, i) {
        return '<button class="chip" type="button" data-u="' + i + '" aria-pressed="' + (i === st.u) + '">' + esc(u.title) + '</button>';
      }).join('');
      unitMarks();
      var c = (PLAY.cardCta || {})[k];
      if (c && el.cta) setCta(el.cta, c.book, ctaHTML(c.text));
      rebuild();
    }
    // 單元裡的字都標「我會了」：單元按鈕打勾
    function unitMarks() {
      $$('[data-u]', el.units).forEach(function (b) {
        var u = units[+b.getAttribute('data-u')];
        markDone(b, !!u && u.words.every(isKnown));
      });
    }
    var markLevel = levelSeg(el.level, levels, st.lv, setLevel);
    playTabs.onLevel('tabCards', function (k, sub) {
      if (k && k !== st.lv && levels.indexOf(k) >= 0) { markLevel(k); setLevel(k); }
      if (sub) units.forEach(function (u, i) { var b = u.id === sub && $('[data-u="' + i + '"]', el.units); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); });
    });

    function unit() { return units[st.u]; }
    function words() { return unit().words; }
    function cur() { return st.order.length ? words()[st.order[st.pos]] : null; }
    function isKnown(w) { return !!known[w[0]]; }
    function rebuild(keepIndex) {
      var ws = words();
      st.order = ws.map(function (_, i) { return i; }).filter(function (i) { return !st.onlyNew || !isKnown(ws[i]); });
      if (typeof keepIndex === 'number') {
        var at = st.order.indexOf(keepIndex);
        st.pos = at >= 0 ? at : Math.min(st.pos, Math.max(0, st.order.length - 1));
      } else st.pos = 0;
      render();
      quizSync();
    }
    function setFlip(on) {
      st.flipped = on;
      card.classList.toggle('is-flipped', on);
      el.back.setAttribute('aria-hidden', String(!on));
      el.front.setAttribute('aria-hidden', String(on));
      el.sayText.textContent = on ? '唸短語' : '發音';
      el.say.setAttribute('aria-label', on ? '唸短語（播放短語的發音）' : '發音（播放單字的發音）');
    }
    function render() {
      var w = cur(), ws = words(), u = unit();
      var stress = u.mark === 'stress';
      if (el.src) el.src.textContent = srcLine(u.src) + (stress ? '・底線是重音' : '');
      el.syl.classList.toggle('is-stress', stress);
      var empty = !w;
      card.hidden = empty; el.say.hidden = empty || !TTS.ok; el.empty.hidden = !empty;
      $$('.fc-controls button').forEach(function (b) { b.disabled = empty; });
      if (!empty) {
        el.idx.textContent = pad2(st.order[st.pos] + 1) + ' / ' + pad2(ws.length);
        el.word.textContent = w[0];
        el.syl.innerHTML = sylHTML(w[1]);
        el.pos.textContent = w[2];
        el.zh.textContent = w[3];
        el.pe.textContent = w[4];
        el.pz.textContent = w[5];
        el.use.textContent = w[6];
        el.tag.hidden = !isKnown(w);
        // 換卡時直接回到正面，不做翻轉動畫（避免翻到一半看到反面的字）
        card.classList.add('no-trans');
        setFlip(false);
        void card.offsetWidth;
        card.classList.remove('no-trans');
        card.classList.remove('is-enter'); void card.offsetWidth; card.classList.add('is-enter');
      }
      var n = ws.filter(isKnown).length;
      el.stat.textContent = n + ' / ' + ws.length + ' 個已會';
      el.bar.style.width = (n / ws.length * 100) + '%';
      el.bar.classList.toggle('is-done', n === ws.length);
      el.list.innerHTML = ws.map(function (x, i) {
        var on = !empty && st.order[st.pos] === i;
        return '<li><button type="button" data-i="' + i + '"' + (on ? ' aria-current="true"' : '') + (isKnown(x) ? ' class="is-known"' : '') + '>' +
          '<span class="en" lang="en">' + esc(x[0]) + '</span><span class="zh">' + esc(x[3]) + '</span>' +
          '<i aria-label="' + (isKnown(x) ? '已會' : '還沒會') + '"></i></button></li>';
      }).join('');
    }
    function go(d) {
      if (!st.order.length) return;
      st.pos = (st.pos + d + st.order.length) % st.order.length;
      render();
    }
    function mark(isK) {
      var w = cur();
      if (!w) return;
      if (isK) known[w[0]] = 1; else delete known[w[0]];
      store.set('cs-vocab-known', known);
      unitMarks();
      var ws = words(), all = ws.filter(isKnown).length === ws.length;
      if (isK && all) toast('這個單元 ' + ws.length + ' 個字都會了！');
      if (st.onlyNew && isK) { var i = st.order[st.pos]; rebuild(); if (st.order.length) { st.pos = st.order.indexOf(st.order.filter(function (k) { return k > i; })[0]); if (st.pos < 0) st.pos = 0; render(); } }
      else go(1);
    }

    el.units.addEventListener('click', function (e) {
      var b = e.target.closest('[data-u]');
      if (!b) return;
      st.u = +b.getAttribute('data-u');
      playPos.set('cards', st.lv, st.u);
      $$('[data-u]', el.units).forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
      rebuild();
    });
    el.only.addEventListener('change', function () { st.onlyNew = el.only.checked; rebuild(cur() ? st.order[st.pos] : undefined); });
    card.addEventListener('click', function () { if (!swiped) setFlip(!st.flipped); });
    card.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlip(!st.flipped); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var sx = 0, sy = 0, swiped = false;
    card.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; swiped = false; }, { passive: true });
    card.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; go(dx < 0 ? 1 : -1); setTimeout(function () { swiped = false; }, 350); }
    }, { passive: true });
    el.say.addEventListener('click', function () { var w = cur(); if (w) TTS.say(st.flipped ? w[4] : w[0]); });
    $('#fcPrev').addEventListener('click', function () { go(-1); });
    $('#fcNext').addEventListener('click', function () { go(1); });
    $('#fcKnow').addEventListener('click', function () { mark(true); });
    $('#fcAgain').addEventListener('click', function () { mark(false); });
    $('#fcNextUnit').addEventListener('click', function () {
      var b = $$('[data-u]', el.units)[(st.u + 1) % units.length];
      if (b) b.click();
    });
    $('#fcReset').addEventListener('click', function () {
      words().forEach(function (w) { delete known[w[0]]; });
      store.set('cs-vocab-known', known);
      unitMarks();
      rebuild();
      toast('已清除「' + unit().title + '」的紀錄。');
    });
    if (el.print) el.print.addEventListener('click', function () { printSheet(worksheetHTML(unit())); });
    var quiz = vocabQuiz({
      unit: unit, units: function () { return units; }, pool: function () { return all.filter(function (u) { return (u.level || 'el') === st.lv; }); },
      nextUnit: function () { var b = $('[data-u="' + ((st.u + 1) % units.length) + '"]', el.units); if (b) b.click(); }
    });
    quizSync = quiz.sync;
    el.list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (!b) return;
      var i = +b.getAttribute('data-i');
      if (st.order.indexOf(i) < 0) { st.onlyNew = false; el.only.checked = false; rebuild(i); }
      else { st.pos = st.order.indexOf(i); render(); }
    });
    setLevel(st.lv);
    quiz.restore();   // 上次用選擇題或聽音拼字練，就接著用
    // 切到單字卡時跟著「我的程度」（測驗做到一半就先不換，免得進度不見）
    playTabs.on('tabCards', function () {
      var k = myLevel.pick(levels, st.lv);
      if (k !== st.lv && !quiz.busy()) { markLevel(k); setLevel(k); }
    });
  }

  /* ---------- 16-1. 單字測驗：選擇題（看英文選中文）、聽音拼字（聽發音＋看中文拼出來）---------- */
  function vocabQuiz(api) {
    var box = $('#vqBox'), modeBox = $('#fcMode'), panel = box ? box.closest('.play-panel') : null;
    if (!box || !modeBox || !panel) return { sync: function () {}, busy: function () { return false; }, restore: function () {} };
    var layout = $('.fc-layout', panel), only = $('#fcOnlyNew'), onlyLbl = only ? only.closest('label') : null;
    var q = { mode: 'flip', list: [], i: 0, score: 0, wrong: [], ans: null, opts: [], hint: false, uid: '', ended: false };
    if (!TTS.ok) { var sp = $('[data-mode="spell"]', modeBox); if (sp) sp.textContent = '拼字'; }
    function norm(v) { return String(v || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim(); }
    function reEsc(v) { return String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    function blankPhrase(w) {
      var re = new RegExp('(^|[^A-Za-z])' + reEsc(w[0]) + '(?![A-Za-z])', 'i');
      return re.test(w[4] || '') ? String(w[4]).replace(re, function (m, a) { return a + '\u0001'; }) : '';
    }
    function entry(w) {
      var u = api.unit();
      return { t: 'vc', k: 'v:' + w[0], tag: '單字・' + (u ? u.title : ''), q: w[0], a: (w[2] ? w[2] + ' ' : '') + w[3], x: (w[4] || '') + (w[5] ? '　' + w[5] : ''), say: w[0] };
    }
    function setMode(m) {
      q.mode = m;
      playPos.set('cards', 'mode', m);   // 下次打開單字卡用同一種練法
      $$('[data-mode]', modeBox).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      var quiz = m !== 'flip';
      if (layout) layout.hidden = quiz;
      if (onlyLbl) onlyLbl.hidden = quiz;
      box.hidden = !quiz;
      if (quiz) start(); else { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    }
    function start(only) {
      var u = api.unit();
      q.uid = u ? u.id : '';
      q.list = shuffle((only && only.length ? only : (u ? u.words : [])).slice());
      q.i = 0; q.score = 0; q.wrong = []; q.ans = null; q.hint = false; q.ended = false;
      render(true);
    }
    // 干擾選項：同一個程度裡、詞性一樣的字優先（選項上會顯示詞性，詞性不同就一眼看出答案）
    function distract(w) {
      var seen = {}, same = [], other = [];
      seen[w[3]] = 1;
      api.pool().forEach(function (u) { u.words.forEach(function (x) {
        if (seen[x[3]] || x[0] === w[0]) return;
        seen[x[3]] = 1;
        (x[2] === w[2] ? same : other).push(x);
      }); });
      var pick = shuffle(same).slice(0, 3);
      return pick.length < 3 ? pick.concat(shuffle(other).slice(0, 3 - pick.length)) : pick;
    }
    function head() {
      return '<div class="vq-head"><span class="vq-round">第 ' + (q.i + 1) + ' / ' + q.list.length + ' 題</span><span class="vq-score">答對 ' + q.score + '</span></div>';
    }
    function sayBtn(word, label) {
      return TTS.ok ? '<button class="vq-say" type="button" data-vq-say="' + esc(word) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M18 7a7 7 0 0 1 0 10"/></svg>' + label + '</button>' : '';
    }
    function nav() { return '<div class="cz-nav"><button class="btn btn-solid" type="button" data-vq-next>' + (q.i + 1 < q.list.length ? '下一題' : '看成績') + '</button></div>'; }
    function extra(w) { return (w[4] ? '<p class="vq-ex"><span lang="en">' + esc(w[4]) + '</span>' + esc(w[5] || '') + '</p>' : '') + (w[6] ? '<p class="vq-use">' + esc(w[6]) + '</p>' : ''); }
    function diff(given, target) {
      var g = norm(given), t = norm(target), out = '';
      for (var i = 0; i < Math.max(g.length, t.length); i++) {
        var ch = g.charAt(i);
        out += ch === t.charAt(i) ? esc(ch) : '<mark>' + (ch ? esc(ch) : '＿') + '</mark>';
      }
      return out;
    }
    function render(fresh) {
      if (!q.list.length) { box.innerHTML = '<p class="vq-empty">這個單元沒有單字。</p>'; return; }
      var w = q.list[q.i], html = head();
      if (q.mode === 'choice') {
        if (fresh || !q.opts.length) q.opts = shuffle([w].concat(distract(w)));
        var opts = q.opts.map(function (o, k) {
          var cls = '';
          if (q.ans) { if (o[0] === w[0]) cls = ' is-right'; else if (k === q.ans.k) cls = ' is-wrong'; }
          return '<button class="cz-opt' + cls + '" type="button" data-vq-pick="' + k + '"' + (q.ans ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span>' + (o[2] ? '<i class="vq-pos">' + esc(o[2]) + '</i>' : '') + esc(o[3]) + '</span></button>';
        }).join('');
        html += '<div class="vq-card"><p class="vq-k">這個字是什麼意思？</p><p class="vq-word" lang="en">' + esc(w[0]) + '</p>' + sayBtn(w[0], '聽發音') + '</div>' +
          '<div class="cz-opts vq-opts">' + opts + '</div>';
        if (q.ans) html += '<div class="cz-fb ' + (q.ans.ok ? 'ok' : 'ng') + '"><b>' + (q.ans.ok ? '答對了！' : '正解是 ' + esc(w[3])) + '</b>' + extra(w) + '</div>' + nav();
        html += keysHTML(q.opts.length);
      } else {
        var ph = blankPhrase(w);
        html += '<div class="vq-card"><p class="vq-k">' + (TTS.ok ? '聽發音，拼出這個字' : '看中文，拼出這個字') + '</p>' +
          '<p class="vq-zh">' + (w[2] ? '<i class="vq-pos">' + esc(w[2]) + '</i>' : '') + esc(w[3]) + '</p>' +
          (ph ? '<p class="vq-ph"><span lang="en">' + esc(ph).replace('\u0001', '<span class="gr-blank">＿＿＿</span>') + '</span>' + esc(w[5] || '') + '</p>' : '') +
          sayBtn(w[0], '再聽一次') + '</div>';
        if (!q.ans) {
          html += '<form class="vq-form" data-vq-form autocomplete="off"><label class="sr-only" for="vqInput">輸入英文拼字</label>' +
            '<input class="vq-input" id="vqInput" type="text" lang="en" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="在這裡拼拼看" />' +
            '<button class="btn btn-solid" type="submit">確認</button></form>' +
            '<p class="vq-hint">' + (q.hint ? '提示：<span class="mono" lang="en">' + esc(w[0].charAt(0)) + w[0].slice(1).replace(/[A-Za-z]/g, ' _') + '</span>（' + w[0].replace(/[^A-Za-z]/g, '').length + ' 個字母）' : '<button class="btn-text" type="button" data-vq-hint>給我一點提示</button>') + '</p>';
        } else {
          html += '<div class="cz-fb ' + (q.ans.ok ? 'ok' : 'ng') + '"><b>' + (q.ans.ok ? '拼對了！' : '正確拼法：<span lang="en">' + esc(w[0]) + '</span>') + '</b>' +
            (q.ans.ok ? '' : '<p class="vq-diff">你寫的：<span class="mono" lang="en">' + (q.ans.v ? diff(q.ans.v, w[0]) : '（沒有填）') + '</span></p>') + extra(w) + '</div>' + nav();
        }
      }
      box.innerHTML = html;
      if (q.mode === 'spell' && !q.ans) {
        var inp = $('#vqInput', box);
        // 電腦上直接把游標放進輸入框；手機不自動跳出鍵盤，免得擋住題目
        var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (inp && (!fresh || fine)) inp.focus({ preventScroll: true });
        if (fresh && TTS.ok && !box.hidden && box.getClientRects().length) setTimeout(function () { TTS.say(w[0]); }, 250);
      }
    }
    function answer(ok, extraAns) {
      var w = q.list[q.i];
      q.ans = extraAns; q.ans.ok = ok;
      if (ok) q.score++; else q.wrong.push(w);
      practice.log(ok, entry(w));
      render();
      var nb = $('[data-vq-next]', box);
      if (nb) { nb.focus({ preventScroll: true }); drawerReveal(nb); }
    }
    function finish() {
      var n = q.list.length, s = q.score, units = api.units();
      q.ended = true;
      var msg = s === n ? '全對！這個單元的字都記住了。' : s >= n - 2 ? '很接近了，把錯的幾個再練一次。' : '先用翻卡多看幾次，再回來測一次。';
      box.innerHTML = '<div class="vq-end"><p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' + msg + '</p>' +
        (q.wrong.length ? '<p class="pe-sub">要再記的字：' + q.wrong.map(function (w) { return '<b lang="en">' + esc(w[0]) + '</b> ' + esc(w[3]); }).join('、') + '</p><p class="pe-sub">答錯的字已經收進「錯題本」。</p>' : '') +
        '<div class="pe-actions">' +
        (q.wrong.length ? '<button class="btn btn-solid" type="button" data-vq-wrong>只練答錯的 ' + q.wrong.length + ' 個字</button>' : '') +
        '<button class="btn btn-ghost" type="button" data-vq-again>再測一輪</button>' +
        (units.length > 1 ? '<button class="btn ' + (q.wrong.length ? 'btn-ghost' : 'btn-solid') + '" type="button" data-vq-unit>下一個單元</button>' : '') +
        '</div></div>';
      drawerReveal(box, 'start');
    }
    modeBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mode]');
      if (b && b.getAttribute('data-mode') !== q.mode) setMode(b.getAttribute('data-mode'));
    });
    box.addEventListener('click', function (e) {
      var t = e.target;
      var say = t.closest('[data-vq-say]');
      if (say) { TTS.say(say.getAttribute('data-vq-say')); var inp = $('#vqInput', box); if (inp) inp.focus({ preventScroll: true }); return; }
      var pk = t.closest('[data-vq-pick]');
      if (pk && !q.ans) { var k = +pk.getAttribute('data-vq-pick'); answer(q.opts[k][0] === q.list[q.i][0], { k: k }); return; }
      if (t.closest('[data-vq-hint]')) { q.hint = true; render(); return; }
      if (t.closest('[data-vq-next]')) {
        if (q.i + 1 < q.list.length) { q.i++; q.ans = null; q.hint = false; render(true); drawerReveal(box, 'start'); if (q.mode === 'choice') focusFirst(box, '[data-vq-pick]'); }
        else finish();
        return;
      }
      if (t.closest('[data-vq-wrong]')) { start(q.wrong.slice()); return; }
      if (t.closest('[data-vq-again]')) { start(); return; }
      if (t.closest('[data-vq-unit]')) { api.nextUnit(); }
    });
    box.addEventListener('submit', function (e) {
      if (!e.target.closest('[data-vq-form]')) return;
      e.preventDefault();
      var inp = $('#vqInput', box), v = inp ? inp.value : '';
      if (!norm(v)) { if (inp) { inp.focus(); inp.classList.remove('is-shake'); void inp.offsetWidth; inp.classList.add('is-shake'); } return; }
      answer(norm(v) === norm(q.list[q.i][0]), { v: v });
    });
    return {
      // 換單元、換程度時：測驗模式下重新出題
      sync: function () { var u = api.unit(); if (q.mode !== 'flip' && u && u.id !== q.uid) start(); },
      // 測驗做到一半（已經答了題目、還沒看成績）
      busy: function () { return q.mode !== 'flip' && !q.ended && (q.i > 0 || !!q.ans); },
      // 接著上次的練法（選擇題、聽音拼字）
      restore: function () { var m = playPos.get('cards', 'mode', 'flip'); if ((m === 'choice' || m === 'spell') && $('[data-mode="' + m + '"]', modeBox)) setMode(m); }
    };
  }

  /* 單字學習單：單字表＋看中文寫英文小測驗（答案倒過來印在最下面） */
  function worksheetHTML(u) {
    var stress = u.mark === 'stress', src = u.src && findItem(u.src);
    var site = FREE_URL.replace(/^https?:\/\//, ''), qr = qrSVG();
    var rows = u.words.map(function (w, i) {
      return '<tr><td class="pw-no">' + (i + 1) + '</td>' +
        '<td class="pw-word"><b lang="en">' + esc(w[0]) + '</b><span class="pw-syl" lang="en">' + sylHTML(w[1]) + '</span></td>' +
        '<td class="pw-zh"><i>' + esc(w[2]) + '</i>' + esc(w[3]) + '</td>' +
        '<td class="pw-ph"><span lang="en">' + esc(w[4]) + '</span><small>' + esc(w[5]) + '</small></td>' +
        '<td class="pw-use">' + esc(w[6]) + '</td></tr>';
    }).join('');
    var quiz = shuffle(u.words.slice());
    var qs = quiz.map(function (w) { return '<li><span>' + esc(w[3]) + '</span><i></i></li>'; }).join('');
    var ans = quiz.map(function (w, i) { return (i + 1) + '. ' + esc(w[0]); }).join('　');
    return '<div class="ps-page pw">' +
      '<header class="ps-head"><div class="ps-hl"><p class="ps-brand">琢學堂 CraftStudy・免費學習單</p>' +
        '<h1>' + esc(lvLabel(u.level || 'el')) + '單字｜' + esc(u.title) + '</h1>' +
        '<p class="ps-site">' + (src ? '取自《' + esc(src.title) + '》　｜　' : '') + '更多免費練習：' + esc(site) + '</p></div>' +
        (qr ? '<figure class="ps-qrbox">' + qr + '<figcaption>掃描玩更多練習</figcaption></figure>' : '') + '</header>' +
      '<p class="pw-name">姓名<i></i>日期<i></i>得分<i class="s"></i>／ ' + u.words.length + '</p>' +
      '<h2 class="pw-h">一、單字表<small>' + (stress ? '音節畫底線的是重音' : '畫底線的是發音重點') + '</small></h2>' +
      '<table class="pw-table"><thead><tr><th class="pw-no">#</th><th class="pw-word">單字・音節</th><th class="pw-zh">詞性・中文</th><th class="pw-ph">常用短語</th><th class="pw-use">用法重點</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<h2 class="pw-h">二、看中文寫英文<small>先把上面的單字表蓋住再寫</small></h2>' +
      '<ol class="pw-quiz">' + qs + '</ol>' +
      '<p class="pw-ans"><b>答案</b>' + ans + '</p>' +
    '</div>';
  }

  /* v42 列印學習單：克漏字、文法快測、會考加練、中譯英。第 1 頁是題目，解答與解析印在下一頁；
     出處照實寫（取自《書名》或琢學堂免費加練），附網站 QR 碼。 */
  function sheetHead(brand, title, src) {
    var site = FREE_URL.replace(/^https?:\/\//, ''), qr = qrSVG();
    return '<header class="ps-head"><div class="ps-hl"><p class="ps-brand">琢學堂 CraftStudy・' + esc(brand) + '</p><h1>' + esc(title) + '</h1>' +
      '<p class="ps-site">' + (src ? esc(src) + '　｜　' : '') + '更多免費練習：' + esc(site) + '</p></div>' +
      (qr ? '<figure class="ps-qrbox">' + qr + '<figcaption>掃描玩更多練習</figcaption></figure>' : '') + '</header>';
  }
  function sheetName(n) { return '<p class="pw-name">姓名<i></i>日期<i></i>得分<i class="s"></i>／ ' + n + '</p>'; }
  function sheetBlank(v) { return esc(v || '').replace(/_{3,}/g, '<span class="pq-line"></span>'); }
  function sheetOpts(opts, en) {
    return '<p class="pq-opts">' + opts.map(function (o, k) { return '<span>(' + LETTERS[k] + ') <span' + (en ? ' lang="en"' : '') + '>' + esc(o) + '</span></span>'; }).join('') + '</p>';
  }
  function sheetKeyItem(label, q, opts, ans, why, en) {
    return '<li><b>' + label + '(' + LETTERS[ans] + ') <span' + (en ? ' lang="en"' : '') + '>' + esc(opts[ans]) + '</span></b>' + (why ? '<small>' + esc(why) + '</small>' : '') + '</li>';
  }
  function sheetKey(title, note, items) {
    return '<section class="pq-key"><h2 class="pw-h">' + esc(title) + (note ? '<small>' + esc(note) + '</small>' : '') + '</h2><ol>' + items.join('') + '</ol></section>';
  }
  function clozeSheet(s) {
    var bonus = s.bonus || [], label = s.bonusLabel || '挑戰題';
    var text = esc(s.passage).replace(/\{(\d+)\}/g, function (_, k) { return '<b class="pq-no">(' + k + ')</b><span class="pq-line"></span>'; });
    var main = s.questions.map(function (q, i) { return '<li><span class="pq-n">(' + (i + 1) + ')</span>' + sheetOpts(q.options, true) + '</li>'; }).join('');
    var extra = bonus.map(function (q) { return '<li><p class="pq-stem" lang="en">' + sheetBlank(q.stem) + '</p>' + sheetOpts(q.options, true) + '</li>'; }).join('');
    var key = s.questions.map(function (q, i) { return sheetKeyItem('(' + (i + 1) + ') ', q, q.options, q.answer, q.why, true); })
      .concat(bonus.map(function (q, i) { return sheetKeyItem(esc(label) + ' ' + (i + 1) + '　', q, q.options, q.answer, q.why, true); }));
    return '<div class="ps-page pq">' + sheetHead('免費學習單', lvLabel(s.level || 'el') + '克漏字｜' + s.title, srcLine(s.src)) + sheetName(s.questions.length + bonus.length) +
      '<h2 class="pw-h">一、短文填空' + (s.en ? '<small lang="en">' + esc(s.en) + '</small>' : '') + '</h2>' +
      '<p class="pq-passage" lang="en">' + text + '</p>' +
      (s.vocab ? '<p class="pq-vocab"><b>單字小幫手</b>' + esc(s.vocab) + '</p>' : '') +
      '<ol class="pq-blanks">' + main + '</ol>' +
      (extra ? '<h2 class="pw-h">二、' + esc(label) + '<small>不在短文裡，選出最適合的答案</small></h2><ol class="pq-list">' + extra + '</ol>' : '') +
      '<p class="pq-turn">解答與解析在下一頁。</p>' + sheetKey('解答與解析', '', key) + '</div>';
  }
  function grammarSheet(g, t) {
    var qs = t.qs.map(function (q) { return '<li><p class="pq-stem" lang="en">' + sheetBlank(q.stem) + '</p>' + sheetOpts(q.options, true) + '</li>'; }).join('');
    var key = t.qs.map(function (q, i) { return sheetKeyItem((i + 1) + '. ', q, q.options, q.answer, q.why, true); });
    return '<div class="ps-page pq">' + sheetHead('免費學習單', lvLabel(g.level) + '文法｜' + t.title, srcLine(g.src)) + sheetName(t.qs.length) +
      ((t.rules || []).length ? '<div class="pq-rules"><b>文法小抄</b><ul>' + t.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<h2 class="pw-h">選出最適合的答案</h2><ol class="pq-list">' + qs + '</ol>' +
      '<p class="pq-turn">解答與解析在下一頁。</p>' + sheetKey('解答與解析', '', key) + '</div>';
  }
  function subjectSheet(x, k) {
    var n = Math.max(1, Math.ceil(x.items.length / 15)), kk = Math.min(n - 1, Math.max(0, k || 0)), items = x.items.slice(kk * 15, (kk + 1) * 15);
    var qs = items.map(function (q) {
      return '<li><p class="pq-stem">' + (q.topic ? '<span class="pq-tag">' + esc(String(q.topic).replace(/^.*・/, '')) + '</span>' : '') + esc(q.q) + '</p>' + sheetOpts(q.o, false) + '</li>';
    }).join('');
    var key = items.map(function (q, i) { return sheetKeyItem((i + 1) + '. ', q, q.o, q.a, q.why, false); });
    return '<div class="ps-page pq">' + sheetHead('免費學習單', '會考加練｜' + x.name + (n > 1 ? ' 第 ' + (kk + 1) + ' 回' : ''), '琢學堂免費加練') + sheetName(items.length) +
      '<ol class="pq-list">' + qs + '</ol><p class="pq-turn">解答與解析在下一頁。</p>' + sheetKey('解答與解析', '', key) + '</div>';
  }
  // v45：會考重點整理（大多一張 A4；歷史的年代表比較長，會印兩張）
  function notesSheet(x) {
    var body = (x.notes || []).map(function (n) {
      return '<section class="pn-sec"><h2 class="pw-h">' + esc(n.h) + '</h2><dl class="pn-list">' + n.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl></section>';
    }).join('');
    return '<div class="ps-page pq pn">' + sheetHead('免費重點整理', '會考重點整理｜' + x.name, '琢學堂免費加練') + body + '</div>';
  }
  function translateSheet(lv, list) {
    var qs = list.map(function (t) { return '<li><p class="pq-zh">' + esc(t.zh) + '</p><i class="pq-write"></i><i class="pq-write"></i></li>'; }).join('');
    var key = list.map(function (t, i) {
      return '<li><b>' + (i + 1) + '. <span lang="en">' + esc(t.a1) + '</span></b>' +
        (t.a2 ? '<small>進階寫法：<span lang="en">' + esc(t.a2) + '</span></small>' : '') + (t.note ? '<small>重點：' + esc(t.note) + '</small>' : '') + '</li>';
    });
    return '<div class="ps-page pq">' + sheetHead('免費學習單', '中譯英練習｜' + lvLabel(lv), '琢學堂免費加練') + sheetName(list.length) +
      '<h2 class="pw-h">看中文，寫出英文</h2><ol class="pq-list pq-tr">' + qs + '</ol>' +
      '<p class="pq-turn">參考答案在下一頁。同一個意思可以有很多種寫法，參考答案只是其中兩種。</p>' +
      sheetKey('參考答案', '粗體是穩健寫法，熟了再挑戰進階寫法', key) + '</div>';
  }

  /* ---------- 17. 聽音辨字 ---------- */
  function initListen() {
    var groups = (PLAY.listen || []).filter(function (g) { return g && g.pairs && g.pairs.filter(function (p) { return p && p.length >= 4; }).length >= 2; });
    var stage = $('#lsStage');
    if (!stage || !groups.length) { toolOff('listen'); return; }
    var levels = LEVEL_ORDER.filter(function (k) { return groups.some(function (g) { return (g.level || 'el') === k; }); });
    var pairs = [], ROUNDS = 8;
    var m0 = playPos.get('listen', 'mode', 'audio');   // 上次用的出題方式
    var st = { lv: myLevel.pick(levels, levels[0]), mode: TTS.ok && m0 !== 'meaning' ? 'audio' : 'meaning', deck: [], i: 0, score: 0, done: false, started: false };
    var el = { mode: $('#lsMode'), round: $('#lsRound'), score: $('#lsScore'), play: $('#lsPlay'), playText: $('#lsPlayText'),
      meaning: $('#lsMeaning'), ask: $('#lsAsk'), choices: $('#lsChoices'), fb: $('#lsFeedback'), next: $('#lsNext'), tip: $('#lsTip'), end: $('#lsEnd'),
      level: $('#lsLevel'), src: $('#lsSrc'), cta: $('#lsCta') };
    if (!TTS.ok) {
      var ab = $('[data-mode="audio"]', el.mode);
      if (ab) ab.hidden = true;
      el.tip.textContent = '這個瀏覽器不支援語音，先用「看中文選字」練習。';
      el.tip.classList.add('is-warn');
    }
    function setLevel(k, quiet) {
      st.lv = k;
      var g = groups.filter(function (x) { return (x.level || 'el') === k; })[0];
      pairs = g.pairs.filter(function (p) { return p && p.length >= 4; });
      ROUNDS = Math.min(8, pairs.length);
      if (el.src) el.src.textContent = srcLine(g.src);
      var c = (PLAY.listenCta || {})[k];
      if (c && el.cta) setCta(el.cta, c.book, ctaHTML(c.text));
      if (!quiet) start();
    }
    var markLevel = levelSeg(el.level, levels, st.lv, function (k) { setLevel(k); });
    playTabs.onLevel('tabListen', function (k) { if (k && k !== st.lv && levels.indexOf(k) >= 0) { markLevel(k); setLevel(k); } });
    function q() { return st.deck[st.i]; }
    function word(c, k) { return c.p[k === 0 ? 0 : 2]; }
    function zh(c, k) { return c.p[k === 0 ? 1 : 3]; }
    function start(only) {
      var src = only && only.length ? shuffle(only.slice()) : shuffle(pairs.slice()).slice(0, ROUNDS);
      st.deck = src.map(function (p) { return { p: p, t: Math.random() < 0.5 ? 0 : 1, swap: Math.random() < 0.5, pick: null }; });
      st.i = 0; st.score = 0; st.done = false;
      stage.hidden = false; el.end.hidden = true;
      show(false);
    }
    function show(autoplay) {
      var c = q();
      el.round.textContent = '第 ' + (st.i + 1) + ' / ' + st.deck.length + ' 題';
      el.score.textContent = '答對 ' + st.score;
      var audio = st.mode === 'audio';
      el.play.hidden = !audio;
      el.playText.textContent = '播放題目';
      el.meaning.hidden = audio;
      el.meaning.textContent = '「' + zh(c, c.t) + '」';
      el.ask.textContent = audio ? '聽到的是哪一個字？' : '的英文是哪一個？';
      var order = c.swap ? [1, 0] : [0, 1];
      el.choices.innerHTML = order.map(function (k, n) {
        return '<button class="ls-choice" type="button" data-k="' + k + '"><span class="mono">' + LETTERS[n] + '</span><b lang="en">' + esc(word(c, k)) + '</b></button>';
      }).join('');
      el.fb.innerHTML = '';
      el.next.hidden = true;
      stage.classList.remove('is-answered');   // 還沒作答：「播放題目」是要按的那一個（黑底）
      if (audio && autoplay) setTimeout(function () { playQ(); }, 180);
    }
    // 這一輪還沒開始答（或已經看完成績）：可以直接換程度
    function fresh() { return st.done || !st.deck.some(function (c) { return c.pick !== null; }); }
    function playQ() {
      var c = q();
      if (TTS.say(word(c, c.t))) { el.playText.textContent = '再聽一次'; st.started = true; }
    }
    function answer(k) {
      var c = q();
      if (c.pick !== null) return;
      c.pick = k;
      var right = k === c.t;
      practice.log(right, { t: 'ls', k: 'l:' + word(c, 0) + '/' + word(c, 1), tag: '聽音辨字', q: word(c, 0) + ' ／ ' + word(c, 1),
        a: '聽到的是 ' + word(c, c.t) + '（' + zh(c, c.t) + '）', x: c.p[4] || '', say: word(c, c.t) });
      if (right) st.score++;
      el.score.textContent = '答對 ' + st.score;
      $$('.ls-choice', el.choices).forEach(function (b) {
        var bk = +b.getAttribute('data-k');
        b.disabled = true;
        if (bk === c.t) b.classList.add('is-right');
        else if (bk === k) b.classList.add('is-wrong');
      });
      var both = [0, 1].map(function (x) {
        return '<li><button class="ls-mini-say" type="button" data-say="' + esc(word(c, x)) + '"' + (TTS.ok ? '' : ' hidden') + ' aria-label="播放 ' + esc(word(c, x)) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg></button>' +
          '<b lang="en">' + esc(word(c, x)) + '</b><span>' + esc(zh(c, x)) + '</span></li>';
      }).join('');
      el.fb.innerHTML = '<p class="ls-verdict ' + (right ? 'ok' : 'ng') + '">' + (right ? '答對了！' : '這題是 <b lang="en">' + esc(word(c, c.t)) + '</b>') + '</p>' +
        '<ul class="ls-pair">' + both + '</ul><p class="ls-why">' + esc(c.p[4] || '') + '</p>';
      el.next.hidden = false;
      stage.classList.add('is-answered');      // 答完了：「下一題」才是要按的，播放鈕改成白底黑框
      el.next.textContent = st.i + 1 < st.deck.length ? '下一題' : '看成績';
      el.next.focus({ preventScroll: true });
    }
    function finish() {
      st.done = true;
      stage.hidden = true;
      var n = st.deck.length, s = st.score;
      var msg = s === n ? '全對！耳朵很厲害。' : s >= n - 2 ? '很不錯，再玩一次把錯的聽熟。' : '這幾組本來就容易聽錯，多聽幾次會越來越準。';
      var wrong = st.deck.filter(function (c) { return c.pick !== c.t; });
      st.wrong = wrong.map(function (c) { return c.p; });
      var sw = TTS.ok ? '<button class="btn ' + (wrong.length ? 'btn-text' : 'btn-ghost') + '" type="button" data-ls-switch>' + (st.mode === 'audio' ? '改用看中文選字' : '改用聽發音選字') + '</button>' : '';
      el.end.innerHTML = '<p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' + msg + '</p>' +
        (wrong.length ? '<p class="pe-sub">要再多聽的字：' + wrong.map(function (c) { return '<b lang="en">' + esc(word(c, 0)) + '／' + esc(word(c, 1)) + '</b>'; }).join('、') + '</p>' : '') +
        '<div class="pe-actions">' + (wrong.length
          ? '<button class="btn btn-solid" type="button" data-ls-wrong>只練答錯的 ' + wrong.length + ' 組</button><button class="btn btn-ghost" type="button" data-ls-again>換一批題目</button>'
          : '<button class="btn btn-solid" type="button" data-ls-again>再玩一次</button>') + sw + '</div>';
      el.end.hidden = false;
      drawerReveal(el.end, 'start');
      var best = store.get('cs-listen-best', 0);
      if (s > best) store.set('cs-listen-best', s);
    }
    el.play.addEventListener('click', playQ);
    el.choices.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) answer(+b.getAttribute('data-k')); });
    el.fb.addEventListener('click', function (e) { var b = e.target.closest('[data-say]'); if (b) TTS.say(b.getAttribute('data-say')); });
    el.next.addEventListener('click', function () { if (st.i + 1 < st.deck.length) { st.i++; show(true); focusFirst(el.choices, '.ls-choice'); } else finish(); });
    el.end.addEventListener('click', function (e) {
      if (e.target.closest('[data-ls-wrong]')) start(st.wrong);
      else if (e.target.closest('[data-ls-again]')) start();
      else if (e.target.closest('[data-ls-switch]')) { if (TTS.ok) setMode(st.mode === 'audio' ? 'meaning' : 'audio'); else start(); }
    });
    function setMode(m) {
      st.mode = m;
      playPos.set('listen', 'mode', m);
      $$('[data-mode]', el.mode).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      el.tip.hidden = m !== 'audio' && TTS.ok;
      start();
    }
    el.mode.addEventListener('click', function (e) { var b = e.target.closest('[data-mode]'); if (b && b.getAttribute('data-mode') !== st.mode) setMode(b.getAttribute('data-mode')); });
    setLevel(st.lv, true);
    setMode(st.mode);
    markLevel(st.lv);
    playTabs.on('tabListen', function () {
      var k = myLevel.pick(levels, st.lv);
      if (k !== st.lv && fresh()) { markLevel(k); setLevel(k); }
    });
  }

  /* ---------- 18. 克漏字挑戰 ---------- */
  function initCloze() {
    var all = (PLAY.cloze || []).filter(function (s) { return s && s.questions && s.questions.length; });
    var box = $('#czQ');
    if (!box || !all.length) { toolOff('cloze'); return; }
    var el = { level: $('#czLevel'), sets: $('#czSets'), dots: $('#czDots'), passage: $('#czPassage'), end: $('#czEnd'), grid: $('.cz-grid'), cta: $('#czCta'), print: $('#czPrint') };
    var levels = LEVEL_ORDER.filter(function (k) { return all.some(function (s) { return (s.level || 'el') === k; }); });
    var st = { lv: myLevel.pick(levels, levels[0]), list: [], si: 0, qs: [], i: 0, goNext: null };
    function inLevel(k) { return all.filter(function (s) { return (s.level || 'el') === k; }); }
    function sentenceOf(s, n) {
      var t = String(s.passage || ''), at = t.indexOf('{' + n + '}');
      if (at < 0) return '';
      var a = Math.max(t.lastIndexOf('.', at), t.lastIndexOf('!', at), t.lastIndexOf('?', at)) + 1, m = t.slice(at).search(/[.!?]/);
      var one = t.slice(a, m < 0 ? t.length : at + m + 1).trim();
      return one.replace(/\{(\d+)\}/g, function (all0, k) {
        if (+k === n) return '______';
        var qq = (s.questions || [])[+k - 1];
        return qq ? qq.options[qq.answer] : '______';
      });
    }
    function logCz(c) {
      var s = st.list[st.si];
      if (!s || !c || !c.q) return;
      practice.log(c.pick === c.q.answer, { t: 'cz', k: 'c:' + s.id + ':' + (c.bonus ? 'b' : '') + c.n, tag: '克漏字・' + s.title + (c.bonus ? '・挑戰題' : ''),
        q: c.bonus ? (c.q.stem || '') : sentenceOf(s, c.n), o: c.q.options, a: c.q.answer, why: c.q.why || '' });
    }
    // si 沒指定：回到這個程度上次練的那一篇
    function setLevel(k, si) {
      st.lv = k;
      st.list = inLevel(k);
      st.si = typeof si === 'number' && si >= 0 && si < st.list.length ? si : playPos.idx('cloze', k, st.list.length);
      el.sets.hidden = st.list.length < 2;
      el.sets.innerHTML = st.list.map(function (s, i) {
        return '<button class="chip" type="button" data-set="' + i + '" aria-pressed="' + (i === st.si) + '">' + esc(s.title) + '</button>';
      }).join('');
      $$('[data-set]', el.sets).forEach(function (b) { markDone(b, doneMark.has('cz:' + st.list[+b.getAttribute('data-set')].id)); });
      build();
    }
    var markLevel = levelSeg(el.level, levels, st.lv, function (k) { setLevel(k); });
    playTabs.onLevel('tabCloze', function (k, sub) {
      if (!k || levels.indexOf(k) < 0) return;
      var si = -1;
      inLevel(k).forEach(function (s, i) { if (s.id === sub) si = i; });
      if (si >= 0) playPos.set('cloze', k, si);
      if (k !== st.lv) { markLevel(k); setLevel(k, si >= 0 ? si : undefined); }
      else if (si >= 0 && si !== st.si) setLevel(k, si);
    });
    function set() { return st.list[st.si]; }
    function build() {
      var s = set();
      st.qs = s.questions.map(function (q, k) { return { q: q, n: k + 1, bonus: false, pick: null }; })
        .concat((s.bonus || []).map(function (q, k) { return { q: q, n: k + 1, bonus: true, pick: null }; }));
      st.i = 0;
      el.grid.hidden = false; el.end.hidden = true;
      var html = esc(s.passage).replace(/\{(\d+)\}/g, function (_, n) {
        return '<button class="cz-blank" type="button" data-go="' + (n - 1) + '"><span class="n">(' + n + ')</span><span class="f">＿＿＿</span></button>';
      });
      el.passage.innerHTML = '<header class="cz-head"><span class="mono">' + esc(lvLabel(s.level || 'el')) + '・' + esc(s.tag || 'Unit 1・P01') + '</span><b>' + esc(s.title) + '</b><i lang="en">' + esc(s.en || '') + '</i></header>' +
        '<p class="cz-text" lang="en">' + html + '</p>' + (s.vocab ? '<p class="cz-vocab"><b>單字小幫手</b>' + esc(s.vocab) + '</p>' : '');
      var p = findItem(s.book);
      if (el.cta && p) {
        var text = s.cta ? ctaHTML(s.cta) : '題目來自<strong>《' + esc(p.title) + '》</strong>Unit 1 第 1 篇。全書 50 篇、220 題，每一題都有詳解。';
        setCta(el.cta, s.book, text);
      }
      render();
    }
    function render() {
      var s = set(), c = st.qs[st.i], q = c.q;
      el.dots.innerHTML = st.qs.map(function (x, k) {
        var cls = x.pick === null ? '' : (x.pick === x.q.answer ? ' is-right' : ' is-wrong');
        var label = x.bonus ? (s.bonusLabel || '挑戰') + ' ' + x.n : '第 ' + x.n + ' 題';
        return '<li><button type="button" class="' + cls.trim() + (x.bonus ? ' is-bonus' : '') + '" data-go="' + k + '"' + (k === st.i ? ' aria-current="step"' : '') + ' aria-label="' + esc(label) + '">' + (x.bonus ? '★' : x.n) + '</button></li>';
      }).join('');
      $$('.cz-blank', el.passage).forEach(function (b) {
        var k = +b.getAttribute('data-go'), x = st.qs[k];
        b.classList.toggle('is-current', k === st.i);
        b.classList.remove('is-right', 'is-wrong');
        var f = $('.f', b);
        if (x.pick !== null) {
          f.textContent = x.q.options[x.pick];
          b.classList.add(x.pick === x.q.answer ? 'is-right' : 'is-wrong');
        } else f.textContent = '＿＿＿';
      });
      el.passage.classList.toggle('is-dim', c.bonus);
      var head = c.bonus
        ? '<p class="cz-qh"><em>' + esc(s.bonusLabel || '挑戰題') + '</em>第 ' + c.n + ' 題・不在短文裡</p><p class="cz-stem" lang="en">' + esc(q.stem || '') + '</p>'
        : '<p class="cz-qh"><em>短文</em>第 (' + c.n + ') 格該填什麼？</p>';
      var opts = q.options.map(function (o, k) {
        var cls = '';
        if (c.pick !== null) { if (k === q.answer) cls = ' is-right'; else if (k === c.pick) cls = ' is-wrong'; }
        return '<button class="cz-opt' + cls + '" type="button" data-pick="' + k + '"' + (c.pick !== null ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span lang="en">' + esc(o) + '</span></button>';
      }).join('');
      var fb = '';
      if (c.pick !== null) {
        var ok = c.pick === q.answer;
        fb = '<div class="cz-fb ' + (ok ? 'ok' : 'ng') + '"><b>' + (ok ? '答對了！' : '正解是 (' + LETTERS[q.answer] + ') ' + esc(q.options[q.answer])) + '</b><p>' + esc(q.why || '') + '</p></div>';
      }
      var answered = st.qs.filter(function (x) { return x.pick !== null; }).length;
      var nextIdx = nextOpen();
      var nav = c.pick !== null
        ? '<div class="cz-nav"><button class="btn btn-solid" type="button" data-next>' + (nextIdx === -1 ? '看成績' : '下一題') + '</button></div>'
        : '';
      box.innerHTML = '<ol class="cz-dots cz-dots-in" aria-label="作答進度">' + el.dots.innerHTML + '</ol>' + head + (c.bonus ? '' : ctxHTML(s, c.n, c)) +
        '<div class="cz-opts">' + opts + '</div>' + fb + nav +
        '<p class="cz-count mono">已作答 ' + answered + ' / ' + st.qs.length + '</p>' + keysHTML(q.options.length);
    }
    function nextOpen() {
      for (var k = 1; k <= st.qs.length; k++) { var j = (st.i + k) % st.qs.length; if (st.qs[j].pick === null) return j; }
      return -1;
    }
    // 文章和題目上下排（手機、平板直放）時，題目區直接顯示這一格所在的句子，不用捲回文章找空格。
    // 同一句裡的其他格：答過的顯示選的答案，沒答的留空，不會先看到別格的答案。
    function ctxHTML(s, n, c) {
      var t = String(s.passage || ''), at = t.indexOf('{' + n + '}');
      if (at < 0) return '';
      var a = Math.max(t.lastIndexOf('.', at), t.lastIndexOf('!', at), t.lastIndexOf('?', at)) + 1, m = t.slice(at).search(/[.!?]/);
      var one = t.slice(a, m < 0 ? t.length : at + m + 1).trim();
      return '<p class="cz-ctx" lang="en">' + esc(one).replace(/\{(\d+)\}/g, function (_, k) {
        k = +k;
        if (k === n) return c.pick === null ? '<b class="cz-ctx-b">(' + k + ') ＿＿＿</b>' : '<b class="cz-ctx-b is-done">' + esc(c.q.options[c.q.answer]) + '</b>';
        var x = st.qs[k - 1];
        return x && !x.bonus && x.pick !== null ? esc(x.q.options[x.pick]) : '(' + k + ') ＿＿＿';
      }) + '</p>';
    }
    function narrow() { return !mq('(min-width: 61.25em)', window.innerWidth >= 980); }
    function finish() {
      var n = st.qs.length, s = st.qs.filter(function (x) { return x.pick === x.q.answer; }).length;
      // 全對：文章按鈕打勾，下次打開直接換下一篇；有錯就停在這一篇，方便回來看解析
      if (s === n) {
        doneMark.add('cz:' + set().id);
        markDone($('[data-set="' + st.si + '"]', el.sets), true);
        if (st.si + 1 < st.list.length) playPos.set('cloze', st.lv, st.si + 1);
      }
      var msg = s === n ? '全對！這個程度你已經很穩了。' : s >= n - 2 ? '很接近滿分，看一下錯的那幾題的解析。' : '錯的題目都有解析，弄懂一次就不容易再錯。';
      // 下一步：同程度還有別篇就換下一篇，沒有就換下一個程度
      var other = '';
      st.goNext = null;
      if (st.si + 1 < st.list.length) { other = '換下一篇'; st.goNext = function () { playPos.set('cloze', st.lv, st.si + 1); setLevel(st.lv, st.si + 1); }; }
      else if (levels.length > 1) {
        var nk = levels[(levels.indexOf(st.lv) + 1) % levels.length];
        other = '換' + lvLabel(nk) + '程度';
        st.goNext = function () { markLevel(nk); myLevel.set(nk); setLevel(nk); };
      }
      el.grid.hidden = true;
      el.end.innerHTML = '<p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' + msg + '</p>' +
        '<div class="pe-actions"><button class="btn btn-solid" type="button" data-cz-review>回去看解析</button>' +
        '<button class="btn btn-ghost" type="button" data-cz-again>重新作答</button>' +
        (other ? '<button class="btn btn-ghost" type="button" data-cz-other>' + esc(other) + '</button>' : '') + '</div>';
      el.end.hidden = false;
      drawerReveal(el.end, 'start');
    }
    el.sets.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set]');
      if (!b || b.getAttribute('aria-pressed') === 'true') return;
      st.si = +b.getAttribute('data-set');
      playPos.set('cloze', st.lv, st.si);
      $$('[data-set]', el.sets).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      build();
    });
    function goTo(k) { st.i = k; render(); }
    el.dots.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) goTo(+b.getAttribute('data-go')); });
    el.passage.addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]');
      if (!b) return;
      goTo(+b.getAttribute('data-go'));
      if (narrow()) drawerReveal(box, 'start');
    });
    box.addEventListener('click', function (e) {
      var g = e.target.closest('.cz-dots-in [data-go]');
      if (g) { goTo(+g.getAttribute('data-go')); return; }
      var p = e.target.closest('[data-pick]');
      if (p) {
        var c = st.qs[st.i];
        if (c.pick === null) { c.pick = +p.getAttribute('data-pick'); logCz(c); render(); var nb = $('[data-next]', box); if (nb) nb.focus({ preventScroll: true }); }
        return;
      }
      if (e.target.closest('[data-next]')) {
        var nx = nextOpen();
        if (nx === -1) finish();
        else { goTo(nx); if (narrow()) drawerReveal(box, 'start'); var f = $('[data-pick]', box); if (f) f.focus({ preventScroll: true }); }
      }
    });
    el.end.addEventListener('click', function (e) {
      if (e.target.closest('[data-cz-review]')) { el.end.hidden = true; el.grid.hidden = false; goTo(0); }
      else if (e.target.closest('[data-cz-again]')) build();
      else if (e.target.closest('[data-cz-other]') && st.goNext) st.goNext();
    });
    setLevel(st.lv);
    // 切到克漏字時跟著「我的程度」（這一篇做到一半就先不換）
    playTabs.on('tabCloze', function () {
      var k = myLevel.pick(levels, st.lv);
      if (k !== st.lv && (!st.qs.some(function (x) { return x.pick !== null; }) || !el.end.hidden)) { markLevel(k); setLevel(k); }
    });
    if (el.print) el.print.addEventListener('click', function () { printSheet(clozeSheet(set())); });
  }

  /* ---------- 18-2. 文法快測 ---------- */
  function initGrammar() {
    var groups = (PLAY.grammar || []).filter(function (g) { return g && g.topics && g.topics.length; });
    var box = $('#grQ');
    if (!box || !groups.length) { toolOff('grammar'); return; }
    var levels = LEVEL_ORDER.filter(function (k) { return groups.some(function (g) { return g.level === k; }); });
    var done = store.get('cs-grammar-done', {});
    if (!done || typeof done !== 'object') done = {};
    var el = { level: $('#grLevel'), topics: $('#grTopics'), rule: $('#grRule'), ruleList: $('#grRuleList'), grid: $('#grGrid'),
      end: $('#grEnd'), round: $('#grRound'), score: $('#grScore'), cta: $('#grCta'), src: $('#grSrc'), print: $('#grPrint') };
    var st = { lv: myLevel.pick(levels, levels[0]), g: null, ti: 0, t: null, qs: [], i: 0, wrong: [] };
    // 電腦上文法小抄預設打開；手機先收起來，點一下再看
    var wide = window.matchMedia ? window.matchMedia('(min-width: 51.25em)') : { matches: true };
    if (el.rule) el.rule.open = !!wide.matches;
    function setLevel(k) {
      st.lv = k;
      st.g = groups.filter(function (g) { return g.level === k; })[0];
      el.topics.innerHTML = st.g.topics.map(function (t, i) {
        return '<button class="chip' + (done[t.id] ? ' is-done' : '') + '" type="button" data-t="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(t.title) + '<span class="sr-only">' + (done[t.id] ? '（已經全對過）' : '') + '</span></button>';
      }).join('');
      if (st.g.cta && el.cta) setCta(el.cta, st.g.cta.book, ctaHTML(st.g.cta.text));
      if (el.src) el.src.textContent = srcLine(st.g.src);   // 文法題都是琢學堂另外寫的加練
      setTopic(playPos.idx('grammar', k, st.g.topics.length));   // 上次練的主題
    }
    var markLevel = levelSeg(el.level, levels, st.lv, setLevel);
    playTabs.onLevel('tabGrammar', function (k, sub) {
      if (k && k !== st.lv && levels.indexOf(k) >= 0) { markLevel(k); setLevel(k); }
      if (sub && st.g) st.g.topics.forEach(function (t, i) { if (t.id === sub && i !== st.ti) { setTopic(i); playPos.set('grammar', st.lv, i); } });
    });
    function setTopic(i, only) {
      st.ti = i;
      st.t = st.g.topics[i];
      $$('[data-t]', el.topics).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-t') === i)); });
      el.ruleList.innerHTML = (st.t.rules || []).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
      el.rule.hidden = !(st.t.rules || []).length;
      // 同一個文法在「文法重點」有一頁完整的整理
      var more = $('#grMore'), free = read(function () { return CS_CHECK.free; }, {}), les = read(function () { return CS_LESSONS; }, {});
      var code = Object.keys(free).filter(function (c) { return free[c][1] === st.t.id && les[c]; })[0];
      if (more) { more.hidden = !code; if (code) $('a', more).setAttribute('href', '/grammar/' + les[code] + '/'); }
      st.qs = (only && only.length ? only : st.t.qs).map(function (q) { return { q: q, pick: null }; });
      st.i = 0;
      el.grid.hidden = false; el.end.hidden = true;
      render();
    }
    function right() { return st.qs.filter(function (x) { return x.pick !== null && x.pick === x.q.answer; }).length; }
    function stemHTML(s) { return esc(s).replace(/_{3,}/g, '<span class="gr-blank">＿＿＿</span>'); }
    function render() {
      var c = st.qs[st.i], q = c.q;
      el.round.textContent = '第 ' + (st.i + 1) + ' / ' + st.qs.length + ' 題';
      el.score.textContent = '答對 ' + right();
      var opts = q.options.map(function (o, k) {
        var cls = '';
        if (c.pick !== null) { if (k === q.answer) cls = ' is-right'; else if (k === c.pick) cls = ' is-wrong'; }
        return '<button class="cz-opt' + cls + '" type="button" data-pick="' + k + '"' + (c.pick !== null ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span lang="en">' + esc(o) + '</span></button>';
      }).join('');
      var fb = '', nav = '';
      if (c.pick !== null) {
        var ok = c.pick === q.answer;
        fb = '<div class="cz-fb ' + (ok ? 'ok' : 'ng') + '"><b>' + (ok ? '答對了！' : '正解是 (' + LETTERS[q.answer] + ') ' + esc(q.options[q.answer])) + '</b><p>' + esc(q.why || '') + '</p></div>';
        nav = '<div class="cz-nav"><button class="btn btn-solid" type="button" data-next>' + (st.i + 1 < st.qs.length ? '下一題' : '看成績') + '</button></div>';
      }
      box.innerHTML = '<p class="cz-qh"><em>' + esc(st.t.title) + '</em>選出最適合的答案</p>' +
        '<p class="cz-stem" lang="en">' + stemHTML(q.stem) + '</p><div class="cz-opts">' + opts + '</div>' + fb + nav + keysHTML(q.options.length);
    }
    function finish() {
      var n = st.qs.length, s = right(), full = n === st.t.qs.length;
      if (s === n && full && !done[st.t.id]) {
        done[st.t.id] = 1;
        store.set('cs-grammar-done', done);
        var chip = $('[data-t="' + st.ti + '"]', el.topics);
        if (chip) { chip.classList.add('is-done'); var sr = $('.sr-only', chip); if (sr) sr.textContent = '（已經全對過）'; }
      }
      // 整組全對：下次打開直接到下一個主題；有錯就停在這個主題
      if (s === n && full && st.ti + 1 < st.g.topics.length) playPos.set('grammar', st.lv, st.ti + 1);
      st.wrong = st.qs.filter(function (x) { return x.pick !== x.q.answer; }).map(function (x) { return x.q; });
      var topics = st.g.topics, nt = topics[(st.ti + 1) % topics.length];
      var msg = s === n ? (full ? '全對！這個文法你已經很熟了。' : '答錯的題目都弄懂了！') : s >= n - 1 ? '只差一點，看一下錯的那題的解析。' : '先看一次文法小抄，再做一次會更穩。';
      el.grid.hidden = true;
      el.round.textContent = '';
      el.score.textContent = '';
      el.end.innerHTML = '<p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' + msg + '</p>' +
        '<div class="pe-actions">' +
        (st.wrong.length ? '<button class="btn btn-solid" type="button" data-gr-wrong>只練答錯的 ' + st.wrong.length + ' 題</button>' : '') +
        '<button class="btn btn-ghost" type="button" data-gr-again>' + (full ? '再做一次' : '整組重做') + '</button>' +
        (topics.length > 1 ? '<button class="btn ' + (st.wrong.length ? 'btn-ghost' : 'btn-solid') + '" type="button" data-gr-next>下一個主題：' + esc(nt.title) + '</button>' : '') +
        '</div>';
      el.end.hidden = false;
      drawerReveal(el.end, 'start');
    }
    el.topics.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (b) { setTopic(+b.getAttribute('data-t')); playPos.set('grammar', st.lv, st.ti); }
    });
    box.addEventListener('click', function (e) {
      var p = e.target.closest('[data-pick]');
      if (p) {
        var c = st.qs[st.i];
        if (c.pick === null) {
          c.pick = +p.getAttribute('data-pick');
          practice.log(c.pick === c.q.answer, { t: 'gr', k: 'g:' + st.t.id + ':' + st.t.qs.indexOf(c.q), tag: '文法・' + st.t.title, q: c.q.stem, o: c.q.options, a: c.q.answer, why: c.q.why || '' });
          render();
          var nb = $('[data-next]', box);
          if (nb) { nb.focus({ preventScroll: true }); drawerReveal(nb); }
        }
        return;
      }
      if (e.target.closest('[data-next]')) {
        if (st.i + 1 < st.qs.length) { st.i++; render(); drawerReveal(box); focusFirst(box); }
        else finish();
      }
    });
    el.end.addEventListener('click', function (e) {
      if (e.target.closest('[data-gr-wrong]')) setTopic(st.ti, st.wrong.slice());
      else if (e.target.closest('[data-gr-again]')) setTopic(st.ti);
      else if (e.target.closest('[data-gr-next]')) { setTopic((st.ti + 1) % st.g.topics.length); playPos.set('grammar', st.lv, st.ti); }
    });
    setLevel(st.lv);
    // 切到文法快測時跟著「我的程度」（這一組做到一半就先不換）
    playTabs.on('tabGrammar', function () {
      var k = myLevel.pick(levels, st.lv);
      if (k !== st.lv && (!st.qs.some(function (x) { return x.pick !== null; }) || !el.end.hidden)) { markLevel(k); setLevel(k); }
    });
    if (el.print) el.print.addEventListener('click', function () { printSheet(grammarSheet(st.g, st.t)); });
  }

  /* ---------- 18-2. 錯題本 ---------- */
  function initBook() {
    var panel = $('#panelBook');
    if (!panel) return;
    var el = { stats: $('#mbStats'), week: $('#mbWeek'), review: $('#mbReview'), main: $('#mbMain'), filter: $('#mbFilter'), hide: $('#mbHide'), list: $('#mbList'),
      empty: $('#mbEmpty'), actions: $('#mbActions'), print: $('#mbPrint'), clear: $('#mbClear') };
    var TYPES = [['all', '全部'], ['vc', '單字'], ['ls', '聽音'], ['cz', '克漏字'], ['gr', '文法'], ['tr', '中譯英'], ['sub', '會考加練']];
    var WD = ['日', '一', '二', '三', '四', '五', '六'];
    var cur = 'all', open = {}, armT = 0, rv = null;   // rv：正在複習時的狀態
    function isMcq(e) { return e.t === 'gr' || e.t === 'cz' || e.t === 'sub'; }
    function qLang(e) { return e.t === 'sub' || e.t === 'tr' ? '' : ' lang="en"'; }
    function md(d) { var p = String(d || '').split('-'); return p.length === 3 ? (+p[1]) + '/' + (+p[2]) : ''; }
    function wd(d) { var t = Date.parse(d + 'T00:00:00Z'); return isNaN(t) ? '' : WD[new Date(t).getUTCDay()]; }
    function stemHTML(v) { return esc(v || '').replace(/_{3,}/g, '<span class="gr-blank">＿＿＿</span>'); }
    function optLang(e) { return e.t === 'sub' ? '' : ' lang="en"'; }
    function ansHTML(e) {
      if (isMcq(e)) return '<p class="bk-a"><b>正解：(' + LETTERS[e.a] + ') <span' + optLang(e) + '>' + esc((e.o || [])[e.a] || '') + '</span></b></p>' + (e.why ? '<p class="bk-why">' + esc(e.why) + '</p>' : '');
      if (e.t === 'tr') return '<p class="bk-a"><span class="tr-tag">穩健寫法</span><b lang="en">' + esc(e.a || '') + '</b></p>' +
        (e.x ? '<p class="bk-a"><span class="tr-tag">進階寫法</span><span lang="en">' + esc(e.x) + '</span></p>' : '') + (e.why ? '<p class="bk-why">' + esc(e.why) + '</p>' : '');
      return '<p class="bk-a"><b>' + esc(e.a || '') + '</b></p>' + (e.x ? '<p class="bk-why" lang="en">' + esc(e.x) + '</p>' : '');
    }
    function itemHTML(e) {
      var mcq = isMcq(e), dd = practice.dueOf(e), t = practice.day();
      var when = dd <= t ? '今天要複習' : md(dd) + ' 複習';
      return '<li class="bk-item' + (open[e.k] ? ' is-shown' : '') + '" data-k="' + esc(e.k) + '">' +
        '<p class="bk-top"><span class="bk-tag">' + esc(e.tag || '') + '</span><span class="bk-meta">' + (e.n > 1 ? '錯 ' + e.n + ' 次・' : '') + when + '</span></p>' +
        (mcq ? '<p class="bk-q"' + qLang(e) + '>' + stemHTML(e.q) + '</p><ol class="bk-opts">' + (e.o || []).map(function (o, i) { return '<li><span class="mono">(' + LETTERS[i] + ')</span> <span' + optLang(e) + '>' + esc(o) + '</span></li>'; }).join('') + '</ol>'
          : '<p class="bk-q' + (e.t === 'tr' ? ' bk-zh' : ' bk-word') + '"' + qLang(e) + '>' + esc(e.q || '') + '</p>') +
        '<div class="bk-ans">' + ansHTML(e) + '</div>' +
        '<div class="bk-btns">' +
          '<button class="btn-text bk-show" type="button" data-mb-show aria-expanded="' + (!!open[e.k]) + '">' + (open[e.k] ? '收起答案' : '看答案') + '</button>' +
          (e.say && TTS.ok ? '<button class="btn-text" type="button" data-mb-say="' + esc(e.say) + '">' + (e.t === 'ls' ? '聽題目' : e.t === 'tr' ? '聽參考答案' : '聽發音') + '</button>' : '') +
          '<button class="btn-text" type="button" data-mb-done>我會了，移除</button>' +
        '</div></li>';
    }
    function weekHTML() {
      var w = practice.week(), tot = 0, max = 1;
      w.forEach(function (x) { tot += x.n; if (x.n > max) max = x.n; });
      if (!tot) return '';
      return '<p class="wk-h">最近 7 天<span>共練了 ' + tot + ' 題</span></p><ol class="wk-bars">' + w.map(function (x) {
        return '<li class="' + (x.today ? 'is-today' : '') + (x.n ? '' : ' is-zero') + '" aria-label="' + md(x.d) + '（' + wd(x.d) + '）' + x.n + ' 題">' +
          '<span class="wk-n" aria-hidden="true">' + (x.n || '') + '</span><span class="wk-bar" aria-hidden="true" style="--h:' + Math.max(x.n ? 8 : 2, Math.round(x.n / max * 100)) + '%"></span>' +
          '<span class="wk-d" aria-hidden="true">' + (x.today ? '今天' : wd(x.d)) + '</span></li>';
      }).join('') + '</ol><p class="wk-acts"><button class="btn-text" type="button" data-wk="share">傳給家長</button><button class="btn-text" type="button" data-wk="print">列印一週紀錄</button></p>';
    }
    function bannerHTML() {
      var b = practice.book();
      if (!b.length) return '';
      var n = practice.due().length;
      if (n) return '<div class="rv-bar"><div class="rv-txt"><p class="rv-k">今天要複習 <b>' + n + '</b> 題</p><p class="rv-d">答錯的題目隔天複習；答對後 3 天、7 天再各複習一次，三次都對就算學會。</p></div>' +
        '<button class="btn btn-solid" type="button" data-rv-start>開始複習</button></div>';
      var nx = practice.nextDue();
      return '<div class="rv-bar is-quiet"><div class="rv-txt"><p class="rv-k">今天沒有要複習的題目</p><p class="rv-d">' +
        (nx ? '下一次複習：' + (nx.tomorrow ? '明天' : md(nx.d) + '（' + wd(nx.d) + '）') + '，' + nx.n + ' 題。' : '') + '今天答錯的題目，明天會出現在這裡。</p></div></div>';
    }
    function render() {
      var b = practice.book(), s = practice.stats();
      // 手機上四格排一排，用短一點的說明，不會把「天數」拆成兩行
      function stat(n, full, short) { return '<div class="bk-stat"><b>' + n + '</b><span class="bk-s-full">' + full + '</span><span class="bk-s-short">' + short + '</span></div>'; }
      el.stats.innerHTML = stat(s.streak, '連續練習天數', '連續天數') + stat(s.today, '今天練習題數', '今天練習') +
        stat(s.due, '今天要複習', '今天複習') + stat(s.book, '錯題本裡的題目', '錯題本');
      var wk = weekHTML();
      el.week.innerHTML = wk; el.week.hidden = !wk || !!rv;
      if (rv) { el.main.hidden = true; return; }
      el.main.hidden = false;
      el.review.innerHTML = bannerHTML();
      var have = {};
      b.forEach(function (e) { have[e.t] = 1; });
      if (cur !== 'all' && !have[cur]) cur = 'all';
      var types = TYPES.filter(function (t) { return t[0] === 'all' || have[t[0]]; });
      el.filter.hidden = types.length < 3;
      el.filter.innerHTML = types.map(function (t) { return '<button class="chip" type="button" data-mb-type="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + t[1] + '</button>'; }).join('');
      var list = b.filter(function (e) { return cur === 'all' || e.t === cur; });
      el.list.innerHTML = list.map(itemHTML).join('');
      el.list.classList.toggle('is-hiding', !!(el.hide && el.hide.checked));
      el.empty.hidden = b.length > 0;
      el.actions.hidden = !b.length;
      el.hide.closest('label').hidden = !b.length;
    }
    // ---- 複習 ----
    var VOCAB = null;
    function meanings() {
      if (VOCAB && VOCAB.length) return VOCAB; // 題目檔還沒到時是空的，不要記住空清單
      var seen = {}; VOCAB = [];
      (PLAY.units || []).forEach(function (u) { (u.words || []).forEach(function (w) { var m = (w[2] ? w[2] + ' ' : '') + w[3]; if (!seen[m]) { seen[m] = 1; VOCAB.push(m); } }); });
      return VOCAB;
    }
    // 錯題本的單字題：干擾選項優先用同一個程度、同樣詞性的字（選項上有詞性，不同詞性太好猜）
    function vocabChoices(e) {
      var word = String(e.q || '').toLowerCase(), pos = (String(e.a || '').match(/^\([^)]*\)/) || [''])[0], lv = '';
      (PLAY.units || []).forEach(function (u) { (u.words || []).forEach(function (w) { if (String(w[0]).toLowerCase() === word) lv = u.level || 'el'; }); });
      var same = [], near = [], rest = [], seen = {};
      seen[e.a] = 1;
      (PLAY.units || []).forEach(function (u) { (u.words || []).forEach(function (w) {
        var m = (w[2] ? w[2] + ' ' : '') + w[3];
        if (seen[m]) return;
        seen[m] = 1;
        var sameLv = (u.level || 'el') === lv, samePos = !!pos && w[2] === pos;
        (sameLv && samePos ? same : sameLv || samePos ? near : rest).push(m);
      }); });
      var out = shuffle(same).slice(0, 3);
      if (out.length < 3) out = out.concat(shuffle(near).slice(0, 3 - out.length));
      if (out.length < 3) out = out.concat(shuffle(rest).slice(0, 3 - out.length));
      return out;
    }
    function prep(e) {
      // 每一題準備好選項：單字從其他單字的中文挑 3 個當干擾選項；聽音辨字是那兩個字
      var it = { e: e, pick: null, shown: false, self: null, res: null };
      if (isMcq(e) && (e.o || []).length) { it.kind = 'mcq'; it.opts = e.o.slice(); it.ans = e.a; }
      else if (e.t === 'vc') {
        var pool = vocabChoices(e);
        if (pool.length === 3) { it.kind = 'mcq'; it.opts = shuffle(pool.concat([e.a])); it.ans = it.opts.indexOf(e.a); it.vocab = true; }
        else it.kind = 'self';
      } else if (e.t === 'ls' && TTS.ok && e.say && String(e.q || '').indexOf('／') > 0) {
        it.kind = 'mcq'; it.opts = String(e.q).split('／').map(function (x) { return x.trim(); }); it.ans = it.opts.indexOf(e.say); it.listen = true;
        if (it.ans < 0) it.kind = 'self';
      } else it.kind = 'self';
      return it;
    }
    function startReview() {
      var list = practice.due();
      if (!list.length) return;
      rv = { items: list.map(prep), i: 0, ok: 0, done: 0 };
      render(); renderReview(true);
    }
    function stopReview() { rv = null; render(); var b = $('[data-rv-start]', el.review) || $('#labTitle'); if (b) b.focus({ preventScroll: true }); drawerReveal(el.stats, 'start'); }
    function resLine(r) {
      if (!r) return '';
      if (r.res === 'done') return '<p class="rv-res">這題已經學會了，移出錯題本。</p>';
      if (r.res === 'up') return '<p class="rv-res">下次複習：' + md(r.due) + '（' + wd(r.due) + '）。</p>';
      return '<p class="rv-res">明天再複習一次。</p>';
    }
    function renderReview(fresh) {
      var n = rv.items.length;
      if (rv.i >= n) {
        el.review.innerHTML = '<div class="rv-card play-end rv-end"><p class="pe-score"><b>' + rv.ok + '</b><span>/ ' + n + '</span></p>' +
          '<p class="pe-msg">' + (rv.ok === n ? '今天的複習全對！' : '今天的複習完成了。') + '</p>' +
          '<p class="rv-sum">' + (rv.done ? rv.done + ' 題已經學會，移出錯題本。' : '') + (rv.ok < n ? '答錯的 ' + (n - rv.ok) + ' 題明天會再出現。' : '') + '</p>' +
          '<div class="pe-actions"><button class="btn btn-solid" type="button" data-rv-stop>回到錯題本</button></div></div>';
        var bk = $('[data-rv-stop]', el.review); if (bk) bk.focus({ preventScroll: true });
        drawerReveal(el.review, 'start');
        return;
      }
      var it = rv.items[rv.i], e = it.e, answered = it.res !== null;
      var stage = (e.bx || 1) >= 3 ? '最後一次複習' : '第 ' + (e.bx || 1) + ' 次複習';
      var h = '<div class="rv-card"><div class="rv-head"><p class="rv-prog"><span class="mono">複習 ' + (rv.i + 1) + ' / ' + n + '</span><span>答對 ' + rv.ok + '</span></p>' +
        '<button class="btn-text" type="button" data-rv-stop>結束複習</button></div>' +
        '<p class="bk-top"><span class="bk-tag">' + esc(e.tag || '') + '</span><span class="bk-meta">' + stage + '</span></p>';
      if (it.kind === 'mcq') {
        if (it.listen) h += '<p class="cz-qh">聽聽看，是哪一個字？</p><p><button class="vq-say" type="button" data-rv-say="' + esc(e.say) + '">' + ICON_SPEAK + '再聽一次</button></p>';
        else if (it.vocab) h += '<p class="rv-word" lang="en">' + esc(e.q) + '</p>' + (TTS.ok && e.say ? '<p><button class="vq-say" type="button" data-rv-say="' + esc(e.say) + '">' + ICON_SPEAK + '聽發音</button></p>' : '') + '<p class="cz-qh">選出正確的意思</p>';
        else h += '<p class="cz-stem' + (e.t === 'sub' ? ' sj-stem' : '') + '"' + qLang(e) + '>' + stemHTML(e.q) + '</p>';
        var en = !it.vocab && e.t !== 'sub';
        h += '<div class="cz-opts">' + it.opts.map(function (o, k) {
          var cls = '';
          if (answered) { if (k === it.ans) cls = ' is-right'; else if (k === it.pick) cls = ' is-wrong'; }
          return '<button class="cz-opt' + (en ? '' : ' sj-opt') + cls + '" type="button" data-rv-pick="' + k + '"' + (answered ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span' + (en ? ' lang="en"' : '') + '>' + esc(o) + '</span></button>';
        }).join('') + '</div>';
        if (answered) {
          var ok = it.pick === it.ans;
          h += '<div class="cz-fb ' + (ok ? 'ok' : 'ng') + '"><b>' + (ok ? '答對了！' : '正解是 (' + LETTERS[it.ans] + ') ' + esc(it.opts[it.ans])) + '</b>' +
            (it.vocab ? (e.x ? '<p lang="en">' + esc(e.x) + '</p>' : '') : it.listen ? '<p>' + esc(e.a || '') + '</p>' : (e.why ? '<p>' + esc(e.why) + '</p>' : '')) + resLine(it.res) + '</div>';
        }
      } else {
        h += '<p class="rv-zh"' + qLang(e) + '>' + esc(e.q || '') + '</p>';
        if (!it.shown) h += '<p class="rv-hint">' + (e.t === 'tr' ? '先在心裡或紙上寫出英文，再看答案。' : '先想一想答案，再打開來對。') + '</p><div class="cz-nav"><button class="btn btn-solid" type="button" data-rv-show>看答案</button></div>';
        else {
          h += '<div class="bk-ans rv-ans">' + ansHTML(e) + (TTS.ok && e.say ? '<p><button class="vq-say" type="button" data-rv-say="' + esc(e.say) + '">' + ICON_SPEAK + (e.t === 'tr' ? '聽參考答案' : '聽發音') + '</button></p>' : '') + '</div>';
          if (!answered) h += '<div class="rv-self"><p>對照之後，你覺得？</p><button class="btn btn-solid" type="button" data-rv-self="1">我會了</button><button class="btn btn-ghost" type="button" data-rv-self="0">還不熟</button></div>';
          else h += '<div class="cz-fb ' + (it.self ? 'ok' : 'ng') + '"><b>' + (it.self ? '很好！' : '沒關係，明天再複習。') + '</b>' + resLine(it.res) + '</div>';
        }
      }
      if (answered) h += '<div class="cz-nav"><button class="btn btn-solid" type="button" data-rv-next>' + (rv.i + 1 < n ? '下一題' : '看結果') + '</button></div>';
      h += '</div>';
      el.review.innerHTML = h;
      if (fresh) {
        drawerReveal(el.review, 'start');
        if (it.listen && TTS.ok) setTimeout(function () { TTS.say(e.say); }, 250);
        var first = $('[data-rv-pick], [data-rv-show]', el.review); if (first) first.focus({ preventScroll: true });
      } else {
        var nb = $('[data-rv-next], [data-rv-self]', el.review); if (nb) { nb.focus({ preventScroll: true }); drawerReveal(nb); }
      }
    }
    function grade(it, ok) {
      if (it.res !== null) return;
      if (ok) rv.ok++;
      it.res = practice.review(it.e.k, ok);   // 會觸發 render()，複習畫面由下面重畫
      if (it.res.res === 'done') rv.done++;
      renderReview(false);
    }
    el.review.addEventListener('click', function (e) {
      if (e.target.closest('[data-rv-start]')) { startReview(); return; }
      if (e.target.closest('[data-rv-stop]')) { stopReview(); return; }
      if (!rv) return;
      var it = rv.items[rv.i];
      var sy = e.target.closest('[data-rv-say]');
      if (sy) { TTS.say(sy.getAttribute('data-rv-say')); return; }
      var pk = e.target.closest('[data-rv-pick]');
      if (pk && it && it.pick === null) { it.pick = +pk.getAttribute('data-rv-pick'); grade(it, it.pick === it.ans); return; }
      if (e.target.closest('[data-rv-show]') && it) { it.shown = true; renderReview(false); var s1 = $('[data-rv-self]', el.review); if (s1) s1.focus({ preventScroll: true }); return; }
      var sf = e.target.closest('[data-rv-self]');
      if (sf && it) { it.self = sf.getAttribute('data-rv-self') === '1'; grade(it, it.self); return; }
      if (e.target.closest('[data-rv-next]')) { rv.i++; renderReview(true); }
    });
    // v71 一週練習紀錄（程式在 prep.js，和題目檔一起下載）
    el.week.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wk]');
      if (!b) return;
      loadPlay(function (ok) { flushLater(); if (ok && prepApi.week) prepApi.week(b.getAttribute('data-wk')); else toast('沒有載入成功，請再按一次。'); });
    });
    playTabs.on('tabBook', function () { if (!rv) render(); });
    practice.on(function () { if (!panel.hidden) render(); });
    el.filter.addEventListener('click', function (e) { var t = e.target.closest('[data-mb-type]'); if (t) { cur = t.getAttribute('data-mb-type'); render(); } });
    if (el.hide) el.hide.addEventListener('change', function () { open = {}; render(); });
    el.list.addEventListener('click', function (e) {
      var li = e.target.closest('[data-k]');
      if (!li) return;
      var k = li.getAttribute('data-k');
      if (e.target.closest('[data-mb-show]')) { open[k] = !open[k]; render(); var again = $('[data-k="' + k.replace(/"/g, '\\"') + '"] [data-mb-show]', el.list); if (again) again.focus({ preventScroll: true }); return; }
      var sy = e.target.closest('[data-mb-say]');
      if (sy) { TTS.say(sy.getAttribute('data-mb-say')); return; }
      if (e.target.closest('[data-mb-done]')) { li.classList.add('is-leaving'); setTimeout(function () { practice.remove(k); toast('已經移出錯題本。'); }, RM ? 0 : 180); }
    });
    panel.addEventListener('click', function (e) { var g = e.target.closest('[data-book-go]'); if (g) playTabs.go(g.getAttribute('data-book-go'), true); });
    el.print.addEventListener('click', function () {
      var b = practice.book().filter(function (e) { return cur === 'all' || e.t === cur; });
      if (!b.length) return;
      var site = FREE_URL.replace(/^https?:\/\//, ''), qr = qrSVG(), now = new Date(Date.now() + 8 * 3600e3);
      var items = b.map(function (e) {
        var mcq = isMcq(e);
        return '<li><p class="pm-tag">' + esc(e.tag || '') + '</p><p class="pm-q"' + qLang(e) + '>' + stemHTML(e.q) + '</p>' +
          (mcq ? '<p class="pm-opts">' + (e.o || []).map(function (o, j) { return '(' + LETTERS[j] + ') <span' + optLang(e) + '>' + esc(o) + '</span>'; }).join('　') + '</p>'
            : '<p class="pm-line">' + (e.t === 'tr' ? '英文' : '中文') + '：<i></i></p>') + '</li>';
      }).join('');
      var ans = b.map(function (e) {
        var mcq = isMcq(e);
        return '<li>' + (mcq ? '(' + LETTERS[e.a] + ') <span' + optLang(e) + '>' + esc((e.o || [])[e.a] || '') + '</span>' : esc(e.a || '')) + (e.why ? '<small>' + esc(e.why) + '</small>' : '') + '</li>';
      }).join('');
      printSheet('<div class="ps-page pm">' +
        '<header class="ps-head"><div class="ps-hl"><p class="ps-brand">琢學堂 CraftStudy・我的錯題本</p><h1>錯題複習（' + b.length + ' 題）</h1>' +
        '<p class="ps-site">' + (now.getUTCMonth() + 1) + '/' + now.getUTCDate() + ' 印出　｜　更多免費練習：' + esc(site) + '</p></div>' +
        (qr ? '<figure class="ps-qrbox">' + qr + '<figcaption>掃描玩更多練習</figcaption></figure>' : '') + '</header>' +
        '<ol class="pm-list">' + items + '</ol><h2 class="pw-h">解答</h2><ol class="pm-ans">' + ans + '</ol></div>');
    });
    el.clear.addEventListener('click', function () {
      if (Date.now() - armT > 4000) { armT = Date.now(); el.clear.textContent = '再按一次，全部清除'; setTimeout(function () { if (Date.now() - armT >= 4000) el.clear.textContent = '全部清除'; }, 4100); return; }
      armT = 0; el.clear.textContent = '全部清除';
      practice.clear(); toast('錯題本已清空。');
    });
    render();
  }
  /* ---------- 18-2. 今日一題 ---------- */
  // 每天 00:00（台灣時間）換一題；國小、國中、高中各一題，同一天大家拿到的是同一題。
  // 題目從單字（看英文選中文、看中文選英文）、文法快測、克漏字挑戰題輪流出，
  // 答題會算進「連續練習天數」，答錯的照樣收進錯題本（跟原本的練習用同一個代號，不會重複）。
  // 今天這一題做了沒（題目檔還沒到時先看紀錄就好；到了之後由 initDaily 換成連題目一起核對的版本）
  var dailyApi = { pending: function () { var s = store.get('cs-daily', {}); return !(s && s.d === practice.day() && s.a && s.a[myLevel.get() || 'jh']); } };
  function initDaily() {
    var box = $('#dqBox'), after = $('#dqAfter'), cta = $('#dqCta'), dateEl = $('#dqDate');
    if (!box) return;
    var KEY = 'cs-daily', WK = '日一二三四五六';
    var units = (PLAY.units || []).filter(function (u) { return u && u.words && u.words.length; });
    var groups = (PLAY.grammar || []).filter(function (g) { return g && g.topics && g.topics.length; });
    var sets = (PLAY.cloze || []).filter(function (c) { return c && c.bonus && c.bonus.length; });
    function dayNo() { return Math.floor((Date.now() + 8 * 3600e3) / 864e5); }
    function dayStr(n) { return new Date(n * 864e5).toISOString().slice(0, 10); }
    // 固定的「亂數」：題目順序、選項順序每天固定，換裝置、重新整理都一樣
    function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
    function rng(seed) {
      return function () { seed = (seed + 0x6D2B79F5) >>> 0; var t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    function mix(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function lvOf(x) { return x.level || 'el'; }
    function poolOf(lv) {
      var g = [], v = [], b = [], seen = {};
      groups.forEach(function (gr) {
        if (gr.level !== lv) return;
        gr.topics.forEach(function (t) { (t.qs || []).forEach(function (q, i) { if (q && q.stem && q.options && q.options[q.answer] != null) g.push({ kind: 'gr', key: 'g:' + t.id + ':' + i, q: q, t: t, g: gr }); }); });
      });
      units.forEach(function (u) {
        if (lvOf(u) !== lv) return;
        u.words.forEach(function (w) { if (w && w[0] && w[3] && !seen[w[0]]) { seen[w[0]] = 1; v.push({ kind: 'vc', key: 'v:' + w[0], w: w, u: u, en: !(hash('d' + w[0]) % 2) }); } });
      });
      sets.forEach(function (c) {
        if (lvOf(c) !== lv) return;
        c.bonus.forEach(function (q, k) { if (q && q.stem && q.options && q.options[q.answer] != null) b.push({ kind: 'cz', key: 'c:' + c.id + ':b' + (k + 1), q: q, c: c }); });
      });
      // 三種題目各自打散後，平均分散在整個循環裡（挑戰題比較少，就隔久一點出一次），連續幾天不會都是同一種
      var out = [];
      [g, v, b].forEach(function (a, ti) {
        a.sort(function (x, y) { return hash(lv + x.key) - hash(lv + y.key); });
        a.forEach(function (x, i) { x.at = (i + 0.5 + ti * 0.17) / a.length; out.push(x); });
      });
      return out.sort(function (x, y) { return x.at - y.at; });
    }
    var POOL = {};
    var levels = LEVEL_ORDER.filter(function (k) { POOL[k] = poolOf(k); return POOL[k].length > 0; });
    if (!levels.length) { toolOff('daily'); return; }

    function load() {
      var s = store.get(KEY, {});
      if (!s || typeof s !== 'object') s = {};
      var t = dayStr(dayNo());
      if (s.d !== t || !s.a || typeof s.a !== 'object') { s.d = t; s.a = {}; }
      s.lv = myLevel.pick(levels, levels.indexOf(s.lv) >= 0 ? s.lv : levels[0]);   // 跟著「我的程度」（還沒選過是國中）
      return s;
    }
    var st = load(), it = null, qz = null;
    function itemFor(lv) { var p = POOL[lv]; return p[dayNo() % p.length]; }
    function quiz(x, lv) {
      if (x.kind !== 'vc') return { opts: x.q.options.slice(), ans: x.q.answer, en: true };
      // 單字題：同程度的其他字當選項，選項順序依日期固定
      // 干擾選項優先用詞性一樣的字，答案才不會從詞性猜出來
      var r = rng(hash(st.d + x.key)), w = x.w, seen = {}, same = [], others = [];
      seen[w[3]] = 1; seen[w[0].toLowerCase()] = 1;
      units.forEach(function (u) {
        if (lvOf(u) !== lv) return;
        u.words.forEach(function (o) { var lo = String(o[0]).toLowerCase(); if (!seen[o[3]] && !seen[lo]) { seen[o[3]] = 1; seen[lo] = 1; (o[2] === w[2] ? same : others).push(o); } });
      });
      var pool = mix(same, r).slice(0, 3);
      if (pool.length < 3) pool = pool.concat(mix(others, r).slice(0, 3 - pool.length));
      var list = mix([w].concat(pool), r);
      return { opts: list.map(function (o) { return x.en ? (o[2] ? o[2] + ' ' : '') + o[3] : o[0]; }), ans: list.indexOf(w), en: !x.en };
    }
    function kindLabel(x) { return x.kind === 'gr' ? '文法・' + x.t.title : x.kind === 'vc' ? '單字・' + x.u.title : (x.c.bonusLabel || '克漏字挑戰題'); }
    function entry(x) {
      if (x.kind === 'vc') { var w = x.w; return { t: 'vc', k: x.key, tag: '單字・' + x.u.title, q: w[0], a: (w[2] ? w[2] + ' ' : '') + w[3], x: (w[4] || '') + (w[5] ? '　' + w[5] : ''), say: w[0] }; }
      if (x.kind === 'gr') return { t: 'gr', k: x.key, tag: '文法・' + x.t.title, q: x.q.stem, o: x.q.options, a: x.q.answer, why: x.q.why || '' };
      return { t: 'cz', k: x.key, tag: '克漏字・' + x.c.title + '・挑戰題', q: x.q.stem, o: x.q.options, a: x.q.answer, why: x.q.why || '' };
    }
    function picked() { var a = st.a[st.lv]; return a && a.k === it.key && typeof a.p === 'number' ? a.p : null; }
    function sayBtn(word, label) {
      return TTS.ok ? '<button class="vq-say" type="button" data-dq-say="' + esc(word) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M18 7a7 7 0 0 1 0 10"/></svg>' + label + '</button>' : '';
    }
    function blankPhrase(w) {
      var re = new RegExp('(^|[^A-Za-z])' + String(w[0]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'i'), ph = String(w[4] || '');
      return re.test(ph) ? esc(ph.replace(re, function (m, a) { return a + '\u0001'; })).replace('\u0001', '<span class="gr-blank">＿＿＿</span>') : '';
    }
    function goLabel(x) {
      return x.kind === 'gr' ? '練完整個「' + x.t.title + '」' : x.kind === 'vc' ? '背這一課：' + x.u.title : '挑戰整篇克漏字';
    }
    function render() {
      var nd = dayStr(dayNo());
      if (st.d !== nd) { var lv0 = st.lv; st = load(); st.lv = lv0; }
      it = itemFor(st.lv); qz = quiz(it, st.lv);
      var d = new Date(dayNo() * 864e5), p = picked(), done = p !== null, ok = done && p === qz.ans;
      if (dateEl) dateEl.textContent = (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + WK.charAt(d.getUTCDay()) + '）';
      var html = '<p class="cz-qh"><em>' + esc(kindLabel(it)) + '</em>' + (it.kind !== 'vc' ? '選出最適合的答案' : it.en ? '這個字是什麼意思？' : '哪一個是這個意思？') + '</p>';
      if (it.kind === 'vc') {
        var w = it.w, ph = !it.en && blankPhrase(w);
        html += '<div class="vq-card dq-card">' + (it.en
          ? '<p class="vq-word" lang="en">' + esc(w[0]) + '</p>' + sayBtn(w[0], '聽發音')
          : '<p class="vq-zh">' + (w[2] ? '<i class="vq-pos">' + esc(w[2]) + '</i>' : '') + esc(w[3]) + '</p>' + (ph ? '<p class="vq-ph"><span lang="en">' + ph + '</span>' + esc(w[5] || '') + '</p>' : '')) + '</div>';
      } else {
        html += '<p class="cz-stem" lang="en">' + esc(it.q.stem).replace(/_{3,}/g, '<span class="gr-blank">＿＿＿</span>') + '</p>';
      }
      html += '<div class="cz-opts">' + qz.opts.map(function (o, k) {
        var cls = done ? (k === qz.ans ? ' is-right' : k === p ? ' is-wrong' : '') : '';
        return '<button class="cz-opt' + cls + '" type="button" data-dq-pick="' + k + '"' + (done ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span' + (qz.en ? ' lang="en"' : '') + '>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
      if (done) {
        var fb = it.kind === 'vc'
          ? (it.w[4] ? '<p class="vq-ex"><span lang="en">' + esc(it.w[4]) + '</span>' + esc(it.w[5] || '') + '</p>' : '') + (it.w[6] ? '<p class="vq-use">' + esc(it.w[6]) + '</p>' : '') + (!it.en ? sayBtn(it.w[0], '聽 ' + it.w[0] + ' 的發音') : '')
          : '<p>' + esc(it.q.why || '') + '</p>';
        var right = it.kind === 'vc' ? (it.en ? it.w[3] : it.w[0]) : qz.opts[qz.ans];
        html += '<div class="cz-fb ' + (ok ? 'ok' : 'ng') + '"><b>' + (ok ? '答對了！' : '正解是 (' + LETTERS[qz.ans] + ') ' + esc(right)) + '</b>' + fb + '</div>';
      }
      box.innerHTML = html;
      after.hidden = !done;
      if (done) {
        var s = practice.stats();
        after.innerHTML = '<p class="dq-done"><b>' + (ok ? '今天的題目完成了' : '這題已經收進錯題本') + '</b>' +
          (s.streak > 1 ? '已經連續練習 ' + s.streak + ' 天，' : '') + '明天 00:00 換新題目。</p>' +
          '<div class="dq-btns"><button class="btn btn-solid" type="button" data-dq-go>' + esc(goLabel(it)) + '</button>' +
          (ok ? '' : '<button class="btn btn-ghost" type="button" data-dq-book>看錯題本</button>') +
          '<button class="btn btn-ghost" type="button" data-dq-share>' + (navigator.share ? '分享給同學' : '複製連結給同學') + '</button></div>';
      }
      // 答完才放相關的書，題目畫面保持乾淨
      if (cta) {
        if (!done) cta.hidden = true;
        else if (it.kind === 'gr' && it.g.cta) setCta(cta, it.g.cta.book, ctaHTML(it.g.cta.text));
        else if (it.kind === 'vc' && (PLAY.cardCta || {})[st.lv]) setCta(cta, PLAY.cardCta[st.lv].book, ctaHTML(PLAY.cardCta[st.lv].text));
        else if (it.kind === 'cz') { var bk = findItem(it.c.book); setCta(cta, it.c.book, it.c.cta ? ctaHTML(it.c.cta) : bk ? '想練更多：<strong>《' + esc(bk.title) + '》</strong>全書 50 篇、220 題，每一題都有詳解。' : ''); }
        else cta.hidden = true;
      }
    }
    // 換程度時重新讀一次今天的紀錄（網頁開著過了午夜，也不會把前一天的狀態存回去）
    var markLevel = levelSeg($('#dqLevel'), levels, st.lv, function (k) { st = load(); st.lv = k; store.set(KEY, st); render(); });
    function answer(k) {
      if (picked() !== null) return;
      st.a[st.lv] = { k: it.key, p: k };
      store.set(KEY, st);
      practice.log(k === qz.ans, entry(it));
      render();
      var nb = $('.cz-fb', box);
      if (nb) drawerReveal(after.hidden ? nb : after);
      var go = $('[data-dq-go]', after);
      if (go) go.focus({ preventScroll: true });
    }
    function share() {
      var url = FREE_URL + '#daily', ok = picked() === qz.ans;
      var text = '琢學堂「今日一題」：' + lvLabel(st.lv) + '程度，每天一題、不用登入。' + (ok ? '我今天答對了，' : '') + '你也來試試：';
      if (navigator.share) { navigator.share({ title: '琢學堂｜今日一題', text: text, url: url }).catch(function () { /* 取消分享 */ }); }
      else copyText(text + url, '已複製連結，可以貼給同學。');
    }
    box.addEventListener('click', function (e) {
      var say = e.target.closest('[data-dq-say]');
      if (say) { TTS.say(say.getAttribute('data-dq-say')); return; }
      var pk = e.target.closest('[data-dq-pick]');
      if (pk && !pk.disabled) answer(+pk.getAttribute('data-dq-pick'));
    });
    after.addEventListener('click', function (e) {
      if (e.target.closest('[data-dq-share]')) { share(); return; }
      if (e.target.closest('[data-dq-book]')) { playTabs.go('tabBook'); return; }
      if (e.target.closest('[data-dq-go]')) {
        var t = it.kind === 'gr' ? 'tabGrammar' : it.kind === 'vc' ? 'tabCards' : 'tabCloze';
        playTabs.go(t, false, st.lv, it.kind === 'gr' ? it.t.id : it.kind === 'vc' ? it.u.id : it.c.id);
      }
    });
    dailyApi.pending = function () { var s = load(), a = s.a[s.lv], x = itemFor(s.lv); return !(a && a.k === x.key); };
    playTabs.on('tabDaily', function () { st = load(); markLevel(st.lv); render(); });
    render();
  }

  function initSlowSpeech() {
    var b = $('#ttsSlow');
    if (!b || !TTS.ok) return;
    b.setAttribute('aria-pressed', String(TTS.slow()));
    b.addEventListener('click', function () {
      var on = !TTS.slow();
      TTS.slow(on);
      b.setAttribute('aria-pressed', String(on));
      toast(on ? '已改成慢速發音。' : '已改回正常速度。');
    });
  }

  /* ---------- 18-3. 作文升級句型、作文體檢、中譯英：三項練習共用一個畫面（各有自己的網址） ---------- */
  function initPhrases() {
    var data = (PLAY.phrases || []).filter(function (g) { return g && g.rows && g.rows.length; });
    var bank = $('#phraseBank'), main = $('#ckMain'), list = $('#pbList'), filter = $('#pbLevel');
    if (!bank || !main || !list) return;
    if (!data.length) toolOff('phrases');
    var SAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg>';
    list.innerHTML = data.map(function (g) {
      return '<section class="pb-group"><h2>' + esc(g.fn) + '</h2><ul>' + g.rows.map(function (r) {
        return '<li data-pb-lv="' + esc(r[0]) + '"><span class="pb-lv">' + esc(r[0]) + '</span>' +
          '<div class="pb-body"><p class="pb-en"><b lang="en">' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></p>' +
          '<p class="pb-ex" lang="en">' + esc(r[3]) + '</p></div>' +
          '<div class="pb-acts">' + (TTS.ok ? '<button class="icon-btn pb-say" type="button" data-say="' + esc(r[3]) + '" aria-label="播放例句">' + SAY + '</button>' : '') +
          '<button class="pb-copy" type="button" data-copy="' + esc(r[3]) + '">複製<span class="sr-only">例句：' + esc(r[3]) + '</span></button></div></li>';
      }).join('') + '</ul></section>';
    }).join('');
    var tr = $('#trMain');
    function setMode(m) {
      if (m === 'translate' && !tr) m = 'check';
      bank.hidden = m !== 'phrases';
      main.hidden = m !== 'check';
      if (tr) tr.hidden = m !== 'translate';
      if (m === 'translate') document.dispatchEvent(new CustomEvent('cs-translate-shown'));
      playPos.set('ck', 'mode', m);
      labApi.sync('tabChecker');
    }
    if (filter) filter.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pb]');
      if (!b) return;
      var v = b.getAttribute('data-pb');
      $$('[data-pb]', filter).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('li[data-pb-lv]', list).forEach(function (li) { li.hidden = v !== 'all' && li.getAttribute('data-pb-lv') !== v; });
    });
    list.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (c) { copyText(c.getAttribute('data-copy'), '已複製例句，可以貼到你的作文裡改寫。'); return; }
      var s = e.target.closest('[data-say]');
      if (s) TTS.say(s.getAttribute('data-say'), 0.9);
    });
    playTabs.onLevel('tabChecker', function (k) { if (k === 'phrases' || k === 'translate' || k === 'check') setMode(k); });
  }

  /* ---------- 18-5. 中譯英練習（v40）：看中文寫英文，檢查關鍵，附穩健寫法和進階寫法 ---------- */
  function initTranslate() {
    var data = (PLAY.translate || []).filter(function (t) { return t && t.zh && t.a1 && t.keys; });
    var wrap = $('#trMain'), card = $('#trCard');
    if (!wrap || !card || !data.length) { var mb = $('[data-ck="translate"]'); if (mb) mb.hidden = true; return; }
    var levels = LEVEL_ORDER.filter(function (k) { return data.some(function (t) { return t.level === k; }); });
    var el = { level: $('#trLevel'), round: $('#trRound'), score: $('#trScore'), end: $('#trEnd'), cta: $('#trCta'), soon: $('#trSoon'), print: $('#trPrint') };
    var st = { lv: myLevel.pick(levels, levels[0]), list: [], i: 0, text: {}, res: {} };
    function norm(v) { return String(v || '').toLowerCase().replace(/[‘’ʼ]/g, "'").replace(/\s+/g, ' ').trim(); }
    function hit(text, src) { try { return new RegExp(src, 'i').test(text); } catch (e) { return false; } }
    function entry(t) { return { t: 'tr', k: 't:' + t.id, tag: '中譯英・' + lvLabel(t.level), q: t.zh, a: t.a1, x: t.a2 || '', why: t.note || '', say: t.a1 }; }
    function okCount() { var n = 0; st.list.forEach(function (t) { if (st.res[t.id] && st.res[t.id].self === true) n++; }); return n; }
    function setCtaFor(k) {
      var c = (PLAY.translateCta || {})[k] || {};
      var soonP = c.soon && findItem(c.soon);
      if (c.book && el.cta) { setCta(el.cta, c.book, ctaHTML(c.text)); } else if (el.cta) el.cta.hidden = true;
      if (el.soon) {
        el.soon.hidden = !(soonP && isSoon(soonP));
        if (!el.soon.hidden) $('[data-soon-text]', el.soon).innerHTML = ctaHTML(c.text);
      }
    }
    function setLevel(k, only, quiet) {
      st.lv = k;
      st.list = only && only.length ? only : data.filter(function (t) { return t.level === k; });
      st.i = 0; st.res = {};
      el.end.hidden = true; card.hidden = false;
      setCtaFor(k);
      render(true, quiet);
    }
    var markLevel = levelSeg(el.level, levels, st.lv, function (k) { setLevel(k); });
    function render(fresh, quiet) {
      var t = st.list[st.i], r = st.res[t.id];
      el.round.textContent = '第 ' + (st.i + 1) + ' / ' + st.list.length + ' 句';
      el.score.textContent = '寫對 ' + okCount();
      var h = '<p class="tr-src"><span>琢學堂免費加練</span>' + esc(lvLabel(t.level)) + (t.level === 'sh' ? '・學測程度' : '・基礎') + '</p>' +
        '<p class="tr-zh">' + esc(t.zh) + '</p>' +
        '<label class="tr-label" for="trInput">寫出英文</label>' +
        '<textarea id="trInput" lang="en" rows="3" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences" enterkeyhint="done" placeholder="Type your English here…"' + (r ? ' readonly' : '') + '>' + esc(st.text[t.id] || '') + '</textarea>';
      if (!r) {
        h += '<div class="tr-actions"><button class="btn btn-solid" type="button" data-tr-check>對照答案</button>' +
          '<button class="btn-text" type="button" data-tr-skip>' + (st.i + 1 < st.list.length ? '跳過這句' : '先不寫，看結果') + '</button></div>';
      } else {
        var mine = norm(st.text[t.id]);
        h += '<div class="tr-result">' +
          '<p class="tr-k-h">這句的關鍵' + (mine ? '（寫到的打勾；只是提醒，不是評分）' : '（下次先自己寫寫看）') + '</p><ul class="tr-keys">' +
          t.keys.map(function (k) {
            var y = !!mine && hit(mine, k[1]);
            return '<li class="' + (y ? 'is-hit' : 'is-miss') + '"><span class="tr-mark" aria-hidden="true">' + (y ? '✓' : '·') + '</span>' +
              '<span class="sr-only">' + (y ? '有寫到：' : '沒寫到：') + '</span><b>' + esc(k[0]) + '</b><span class="tr-tip">' + esc(k[2] || '') + '</span></li>';
          }).join('') + '</ul>' +
          '<div class="tr-ans"><p><span class="tr-tag">穩健寫法</span><span lang="en">' + esc(t.a1) + '</span></p>' +
          (t.a2 ? '<p><span class="tr-tag is-adv">進階寫法</span><span lang="en">' + esc(t.a2) + '</span></p>' : '') +
          (TTS.ok ? '<p class="tr-say"><button class="vq-say" type="button" data-tr-say="' + esc(t.a1) + '">' + ICON_SPEAK + '聽穩健寫法</button>' +
            (t.a2 ? '<button class="vq-say" type="button" data-tr-say="' + esc(t.a2) + '">' + ICON_SPEAK + '聽進階寫法</button>' : '') + '</p>' : '') + '</div>' +
          (t.note ? '<p class="tr-note"><b>重點</b>' + esc(t.note) + '</p>' : '');
        if (r.self === undefined) {
          h += '<div class="rv-self tr-self"><p>對照之後，你覺得自己寫的？</p><button class="btn btn-solid" type="button" data-tr-self="1">寫對了</button>' +
            '<button class="btn btn-ghost" type="button" data-tr-self="0">還要再練（收進錯題本）</button></div>';
        } else {
          h += '<div class="cz-fb ' + (r.self ? 'ok' : 'ng') + '"><b>' + (r.self ? '很好！' : '已經收進錯題本，明天會出現在「今天要複習」。') + '</b></div>' +
            '<div class="cz-nav"><button class="btn btn-solid" type="button" data-tr-next>' + (st.i + 1 < st.list.length ? '下一句' : '看結果') + '</button></div>';
        }
        h += '</div>';
      }
      card.innerHTML = h;
      var inp = $('#trInput', card);
      if (fresh) {
        if (!quiet) drawerReveal(card, 'start'); // 第一次顯示（剛下載好題目）時不捲動，模式切換鈕留在畫面上
        var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (inp && !r && fine && !wrap.hidden && !quiet) inp.focus({ preventScroll: true });
      }
    }
    function check() {
      var t = st.list[st.i], inp = $('#trInput', card);
      if (inp) st.text[t.id] = inp.value;
      st.res[t.id] = {};
      render(false);
      var s1 = $('[data-tr-self]', card); if (s1) { s1.focus({ preventScroll: true }); drawerReveal($('.tr-result', card)); }
    }
    function finish() {
      var n = st.list.length, s = okCount();
      var again = st.list.filter(function (t) { return !(st.res[t.id] && st.res[t.id].self === true); });
      var other = levels.filter(function (k) { return k !== st.lv; })[0];
      card.hidden = true;
      el.round.textContent = ''; el.score.textContent = '';
      el.end.innerHTML = '<p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' +
        (s === n ? '全部寫對！這些句型你已經會用了。' : s >= n / 2 ? '不錯！看一下「還要再練」的句子的重點。' : '先把參考答案多唸幾次，再寫一次會更穩。') + '</p>' +
        '<div class="pe-actions">' + (again.length ? '<button class="btn btn-solid" type="button" data-tr-again>再練沒寫對的 ' + again.length + ' 句</button>' : '') +
        '<button class="btn btn-ghost" type="button" data-tr-restart>整組重練</button>' +
        (other ? '<button class="btn btn-ghost" type="button" data-tr-other="' + other + '">換' + esc(lvLabel(other)) + '的句子</button>' : '') + '</div>';
      el.end.hidden = false;
      el.end._again = again;
      drawerReveal(el.end, 'start');
    }
    card.addEventListener('input', function (e) { if (e.target.id === 'trInput') st.text[st.list[st.i].id] = e.target.value; });
    // 按 Enter 就對照答案（一句話不需要換行；Shift＋Enter 才換行）；手機鍵盤上的按鍵顯示「完成」。
    // 中文輸入法選字時按的 Enter 不算。
    card.addEventListener('keydown', function (e) {
      if (e.target.id !== 'trInput' || e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      if (!st.res[st.list[st.i].id]) { e.preventDefault(); check(); }
    });
    card.addEventListener('click', function (e) {
      var t = st.list[st.i];
      if (e.target.closest('[data-tr-check]')) { check(); return; }
      if (e.target.closest('[data-tr-skip]')) { if (st.i + 1 < st.list.length) { st.i++; render(true); } else finish(); return; }
      var sy = e.target.closest('[data-tr-say]');
      if (sy) { TTS.say(sy.getAttribute('data-tr-say'), 0.95); return; }
      var sf = e.target.closest('[data-tr-self]');
      if (sf && st.res[t.id] && st.res[t.id].self === undefined) {
        var ok = sf.getAttribute('data-tr-self') === '1';
        st.res[t.id].self = ok;
        practice.log(ok, entry(t));
        render(false);
        var nb = $('[data-tr-next]', card); if (nb) { nb.focus({ preventScroll: true }); drawerReveal(nb); }
        return;
      }
      if (e.target.closest('[data-tr-next]')) { if (st.i + 1 < st.list.length) { st.i++; render(true); } else finish(); }
    });
    el.end.addEventListener('click', function (e) {
      if (e.target.closest('[data-tr-again]')) { setLevel(st.lv, (el.end._again || []).slice()); return; }
      if (e.target.closest('[data-tr-restart]')) { setLevel(st.lv); return; }
      var o = e.target.closest('[data-tr-other]');
      if (o) { var k = o.getAttribute('data-tr-other'); markLevel(k); myLevel.set(k); setLevel(k); }
    });
    // 跟著「我的程度」：還沒開始寫（或已經看完結果）才換，寫到一半的不會不見
    function follow() {
      var k = myLevel.pick(levels, st.lv);
      var started = Object.keys(st.res).length || st.list.some(function (t) { return String(st.text[t.id] || '').trim(); });
      if (k !== st.lv && (!started || !el.end.hidden)) { markLevel(k); setLevel(k, null, true); }
    }
    // 切到「中譯英」時，電腦上把游標放進輸入框
    document.addEventListener('cs-translate-shown', function () {
      follow();
      var inp = $('#trInput', card), fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (inp && fine && !inp.readOnly) setTimeout(function () { inp.focus({ preventScroll: true }); }, 60);
    });
    playTabs.on('tabChecker', follow);
    if (el.print) el.print.addEventListener('click', function () { printSheet(translateSheet(st.lv, data.filter(function (t) { return t.level === st.lv; }))); });
    setLevel(st.lv, null, true);
  }

  /* ---------- 18-6. 會考加練（v40）：國文、英語、數學、自然、歷史、地理、公民七科（v44）
     每科 30 題，畫面上每 15 題一回（v45 加第 2 回）；每科另有重點整理（v45）。都可以列印 ---------- */
  function initSubjects() {
    var subs = (PLAY.subjects || []).filter(function (x) { return x && x.items && x.items.length; });
    var box = $('#sjQ');
    if (!box || !subs.length) { toolOff('subjects'); return; }
    var el = { seg: $('#sjSubj'), round: $('#sjRound'), score: $('#sjScore'), end: $('#sjEnd'), soon: $('#sjSoon'), cta: $('#sjCta'), print: $('#sjPrint'),
      mode: $('#sjMode'), sets: $('#sjSets'), notes: $('#sjNotes') };
    var SET = 15;   // 一回 15 題
    function nSets(x) { return Math.max(1, Math.ceil(x.items.length / SET)); }
    function setItems(x, k) { return x.items.slice(k * SET, (k + 1) * SET); }
    // 全對紀錄：第 1 回沿用 v42 的「sj:科目」（以前全對過的照樣算），第 2 回起是「sj:科目:2」
    function setKey(x, k) { return 'sj:' + x.id + (k ? ':' + (k + 1) : ''); }
    function setDone(x, k) { return doneMark.has(setKey(x, k)); }
    function subjDone(x) { for (var k = 0; k < nSets(x); k++) if (!setDone(x, k)) return false; return true; }
    function firstOpen(x) { for (var k = 0; k < nSets(x); k++) if (!setDone(x, k)) return k; return 0; }
    function find(id) { return subs.filter(function (y) { return y.id === id; })[0]; }
    var s0 = find(playPos.get('subj', 'id', subs[0].id)) || subs[0];   // 上次練的科目、第幾回、練習題或重點整理
    var k0 = +playPos.get('subj', 'set', firstOpen(s0));
    var st = { s: s0, set: k0 >= 0 && k0 < nSets(s0) && k0 === Math.floor(k0) ? k0 : 0, mode: playPos.get('subj', 'mode', 'quiz') === 'notes' ? 'notes' : 'quiz', qs: [], i: 0, ended: false };
    // 算式裡運算符號前後的空白改成不換行空白，(x + 1)(x − 6) 這種式子不會被拆成兩行
    function nb(v) { return String(v || '').replace(/ ([+\u2212\u00d7\u00f7=:<>\u00b1\u2264\u2265]) /g, '\u00a0$1\u00a0'); }
    // 重點整理的公式：「；< 0」這種符號後面的空白、(a + b)(a − b) 兩個括號之間，也不要換行
    function nbf(v) { return nb(v).replace(/([<>=\u2264\u2265]) (?=[0-9(\u2212])/g, '$1\u00a0').replace(/\)\(/g, ')\u2060('); }
    subs.forEach(function (x) {
      x.items.forEach(function (q) { if (q._nb) return; q._nb = 1; q.q = nb(q.q); q.o = q.o.map(nb); q.why = nb(q.why); });
      (x.notes || []).forEach(function (n) { if (n._nb) return; n._nb = 1; n.rows = n.rows.map(function (r) { return [nbf(r[0]), nbf(r[1])]; }); });
    });
    el.seg.innerHTML = subs.map(function (x) { return '<button type="button" data-sj="' + esc(x.id) + '" aria-pressed="' + (x === st.s) + '">' + esc(x.name) + '</button>'; }).join('');
    function marks() { $$('[data-sj]', el.seg).forEach(function (b) { var x = find(b.getAttribute('data-sj')); markDone(b, !!x && subjDone(x)); }); }
    marks();
    function renderSets() {
      var n = nSets(st.s), h = '';
      for (var k = 0; k < n; k++) h += '<button class="chip" type="button" data-sjset="' + k + '" aria-pressed="' + (k === st.set) + '">第 ' + (k + 1) + ' 回</button>';
      el.sets.innerHTML = h;
      $$('[data-sjset]', el.sets).forEach(function (b) { markDone(b, setDone(st.s, +b.getAttribute('data-sjset'))); });
    }
    function right() { return st.qs.filter(function (x) { return x.pick !== null && x.pick === x.q.a; }).length; }
    function setSoon() {
      // v44：這一科有現貨書就推薦（例如英語 → 國中克漏字），沒有就不顯示；正在編寫的講義另外列在下面
      if (el.cta) { if (st.s.cta && st.s.cta.book) setCta(el.cta, st.s.cta.book, ctaHTML(st.s.cta.text)); else el.cta.hidden = true; }
      var books = (st.s.books || []).map(findItem).filter(function (p) { return p && p.show !== false && isSoon(p); });
      el.soon.hidden = !books.length;
      if (books.length) $('[data-soon-text]', el.soon).innerHTML = '這一科的講義正在編寫：' + books.map(function (p) { return '<strong>《' + esc(p.title) + '》</strong>'; }).join('、') + '。加入官方 LINE，上架時會通知你。';
    }
    // k：第幾回（0 起算）；沒給的話，換科目時從還沒全對的那一回開始，同一科就留在原本那一回
    function setSubj(id, only, k) {
      var x = find(id) || subs[0], changed = x !== st.s;
      st.s = x;
      st.set = typeof k === 'number' ? Math.min(nSets(x) - 1, Math.max(0, k)) : (changed ? firstOpen(x) : st.set);
      playPos.set('subj', 'id', x.id); playPos.set('subj', 'set', st.set);
      $$('[data-sj]', el.seg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-sj') === x.id)); });
      st.qs = (only && only.length ? only : setItems(x, st.set)).map(function (q) { return { q: q, pick: null }; });
      st.i = 0; st.ended = false;
      el.end.hidden = true;
      renderSets();
      setSoon();
      show();
    }
    // 練習題／重點整理
    function show() {
      var notes = st.mode === 'notes', multi = nSets(st.s) > 1;
      $$('[data-sjm]', el.mode).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-sjm') === st.mode)); });
      el.sets.hidden = notes || !multi;
      el.notes.hidden = !notes;
      if (notes) { box.hidden = true; el.end.hidden = true; el.round.textContent = ''; el.score.textContent = ''; renderNotes(); }
      else if (st.ended) { box.hidden = true; el.end.hidden = false; el.round.textContent = ''; el.score.textContent = ''; }
      else { box.hidden = false; render(); }
      if ((notes || st.ended) && prepApi.pad) prepApi.pad(st.s.id, null);
      var pt = el.print && $('[data-print-text]', el.print);
      if (pt) pt.textContent = notes ? '列印這一科的重點整理（A4，可存 PDF）' : multi ? '列印這一回（附解答，可存 PDF）' : '列印這一科（附解答，可存 PDF）';
    }
    // v71：可以先遮住說明，自己想過再一列一列打開
    var hide = playPos.get('subj', 'hide', 0) === 1;
    function renderNotes() {
      var ns = st.s.notes || [];
      el.notes.innerHTML = '<p class="cz-qh"><em>' + esc(st.s.name + '・重點整理') + '</em><span class="sj-src">琢學堂免費加練</span></p>' +
        (ns.length ? '<label class="fc-filter nt-hide"><input type="checkbox" data-nt-hide' + (hide ? ' checked' : '') + ' /><span>先遮住說明，自己考自己</span></label>' : '') +
        (ns.length ? ns.map(function (n) {
          return '<section class="sj-ns"><h2>' + esc(n.h) + '</h2><dl>' + n.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + (hide ? '<button class="nt-show" type="button" data-nt aria-label="看說明：' + esc(r[0]) + '">看說明</button><span hidden>' + esc(r[1]) + '</span>' : esc(r[1])) + '</dd></div>'; }).join('') + '</dl></section>';
        }).join('') : '<p class="sj-nempty">這一科的重點整理還在準備中。</p>') +
        '<p class="sj-nnext"><button class="btn btn-ghost" type="button" data-sjm-go="quiz">看完了，做' + esc(st.s.name) + '的練習題</button></p>';
    }
    function render() {
      var c = st.qs[st.i], q = c.q;
      var L = st.s.lang ? ' lang="' + esc(st.s.lang) + '"' : '';   // 英語科：題目和選項讓讀屏用英文念
      el.round.textContent = '第 ' + (st.i + 1) + ' / ' + st.qs.length + ' 題';
      el.score.textContent = '答對 ' + right();
      var opts = q.o.map(function (o, k) {
        var cls = '';
        if (c.pick !== null) { if (k === q.a) cls = ' is-right'; else if (k === c.pick) cls = ' is-wrong'; }
        return '<button class="cz-opt sj-opt' + cls + '" type="button" data-pick="' + k + '"' + (c.pick !== null ? ' disabled' : '') + '><span class="mono">(' + LETTERS[k] + ')</span><span' + L + '>' + esc(o) + '</span></button>';
      }).join('');
      var fb = '', nav = '';
      if (c.pick !== null) {
        var ok = c.pick === q.a;
        fb = '<div class="cz-fb ' + (ok ? 'ok' : 'ng') + '"><b>' + (ok ? '答對了！' : '正解是 (' + LETTERS[q.a] + ') ' + esc(q.o[q.a])) + '</b><p>' + esc(q.why || '') + '</p></div>';
        nav = '<div class="cz-nav"><button class="btn btn-solid" type="button" data-next>' + (st.i + 1 < st.qs.length ? '下一題' : '看成績') + '</button></div>';
      }
      box.innerHTML = '<p class="cz-qh"><em>' + esc(st.s.name + '・' + (q.topic || '').replace(/^.*・/, '')) + '</em><span class="sj-src">琢學堂免費加練</span></p>' +
        '<p class="cz-stem sj-stem"' + L + '>' + esc(q.q) + '</p><div class="cz-opts">' + opts + '</div>' + fb + nav + keysHTML(q.o.length);
      if (prepApi.pad) prepApi.pad(st.s.id, st.s.id + ':' + st.s.items.indexOf(q) + ':' + st.i);   // 數學、自然：計算紙
    }
    function finish() {
      var n = st.qs.length, s = right(), all = setItems(st.s, st.set);
      var full = n === all.length && st.qs.every(function (c, i) { return c.q === all[i]; });
      var wrong = st.qs.filter(function (x) { return x.pick !== x.q.a; }).map(function (x) { return x.q; });
      var multi = nSets(st.s) > 1, nextSet = st.set + 1 < nSets(st.s);
      var k = subs.indexOf(st.s), nx = subs[(k + 1) % subs.length];
      // 一回全對：回的按鈕打勾（每一回都全對，科目按鈕也打勾），下次打開直接到下一回或下一科
      if (s === n && full) {
        doneMark.add(setKey(st.s, st.set));
        renderSets(); marks();
        if (nextSet) playPos.set('subj', 'set', st.set + 1);
        else if (k + 1 < subs.length) { playPos.set('subj', 'id', nx.id); playPos.set('subj', 'set', firstOpen(nx)); }
      }
      st.ended = true;
      box.hidden = true;
      if (prepApi.pad) prepApi.pad(st.s.id, null);
      el.round.textContent = ''; el.score.textContent = '';
      var next = nextSet ? '<button class="btn ' + (wrong.length ? 'btn-ghost' : 'btn-solid') + '" type="button" data-sj-set="' + (st.set + 1) + '">下一回：第 ' + (st.set + 2) + ' 回</button>'
        : subs.length > 1 ? '<button class="btn ' + (wrong.length ? 'btn-ghost' : 'btn-solid') + '" type="button" data-sj-next="' + esc(nx.id) + '">下一科：' + esc(nx.name) + '</button>' : '';
      el.end.innerHTML = '<p class="pe-score"><b>' + s + '</b><span>/ ' + n + '</span></p><p class="pe-msg">' +
        (s === n ? (full ? (multi ? '全對！這一回的觀念很穩。' : '全對！這一科的基本觀念很穩。') : '答錯的題目都弄懂了！') : s >= n - 2 ? '很接近了，看一下錯的那幾題的解析。' : '先看解析把觀念補起來，再做一次。') + '</p>' +
        '<div class="pe-actions">' + (wrong.length ? '<button class="btn btn-solid" type="button" data-sj-wrong>只練答錯的 ' + wrong.length + ' 題</button>' : '') +
        '<button class="btn btn-ghost" type="button" data-sj-again>' + (full ? '再做一次' : multi ? '整回重做' : '整科重做') + '</button>' + next + '</div>';
      el.end._wrong = wrong;
      el.end.hidden = false;
      drawerReveal(el.end, 'start');
    }
    el.seg.addEventListener('click', function (e) { var b = e.target.closest('[data-sj]'); if (b && b.getAttribute('aria-pressed') !== 'true') setSubj(b.getAttribute('data-sj')); });
    el.sets.addEventListener('click', function (e) { var b = e.target.closest('[data-sjset]'); if (b && b.getAttribute('aria-pressed') !== 'true') setSubj(st.s.id, null, +b.getAttribute('data-sjset')); });
    function setMode(m) {
      if (m === st.mode) return;
      st.mode = m; playPos.set('subj', 'mode', m);
      show();
      if (m === 'quiz' && !st.ended) { var f = $('[data-pick]', box); if (f) f.focus({ preventScroll: true }); drawerReveal(box); }
    }
    el.mode.addEventListener('click', function (e) { var b = e.target.closest('[data-sjm]'); if (b) setMode(b.getAttribute('data-sjm')); });
    // 重點整理最下面「看完了，做練習題」：這一回已經做完的話，直接開始還沒全對的那一回
    el.notes.addEventListener('change', function (e) {
      if (!e.target.hasAttribute('data-nt-hide')) return;
      hide = e.target.checked; playPos.set('subj', 'hide', hide ? 1 : 0);
      renderNotes();
      var c = $('[data-nt-hide]', el.notes); if (c) c.focus({ preventScroll: true });
    });
    el.notes.addEventListener('click', function (e) {
      var nt = e.target.closest('[data-nt]');
      if (nt) {
        var tx = nt.nextElementSibling;
        tx.hidden = false; tx.tabIndex = -1; nt.hidden = true; tx.focus({ preventScroll: true });
        return;
      }
      if (!e.target.closest('[data-sjm-go]')) return;
      if (st.ended) { st.mode = 'quiz'; playPos.set('subj', 'mode', 'quiz'); setSubj(st.s.id, null, firstOpen(st.s)); var f = $('[data-pick]', box); if (f) f.focus({ preventScroll: true }); drawerReveal(box); }
      else setMode('quiz');
    });
    box.addEventListener('click', function (e) {
      var p = e.target.closest('[data-pick]');
      if (p) {
        var c = st.qs[st.i];
        if (c.pick === null) {
          c.pick = +p.getAttribute('data-pick');
          practice.log(c.pick === c.q.a, { t: 'sub', k: 's:' + st.s.id + ':' + st.s.items.indexOf(c.q), tag: '會考加練・' + st.s.name + '・' + (c.q.topic || '').replace(/^.*・/, ''), q: c.q.q, o: c.q.o, a: c.q.a, why: c.q.why || '' });
          render();
          var nb = $('[data-next]', box);
          if (nb) { nb.focus({ preventScroll: true }); drawerReveal(nb); }
        }
        return;
      }
      if (e.target.closest('[data-next]')) {
        if (st.i + 1 < st.qs.length) { st.i++; render(); drawerReveal(box); var f = $('[data-pick]', box); if (f) f.focus({ preventScroll: true }); }
        else finish();
      }
    });
    el.end.addEventListener('click', function (e) {
      if (e.target.closest('[data-sj-wrong]')) setSubj(st.s.id, (el.end._wrong || []).slice(), st.set);
      else if (e.target.closest('[data-sj-again]')) setSubj(st.s.id, null, st.set);
      else {
        var ns = e.target.closest('[data-sj-set]'); if (ns) { setSubj(st.s.id, null, +ns.getAttribute('data-sj-set')); return; }
        var nx = e.target.closest('[data-sj-next]'); if (nx) setSubj(nx.getAttribute('data-sj-next'));
      }
    });
    playTabs.onLevel('tabSubj', function (k) { if (k && find(k) && k !== st.s.id) setSubj(k); });
    if (el.print) el.print.addEventListener('click', function () { printSheet(st.mode === 'notes' ? notesSheet(st.s) : subjectSheet(st.s, st.set)); });
    setSubj(st.s.id, null, st.set);
  }

  /* ---------- 19-2. 準備考試（v71）：文法健檢、讀書計畫、一週練習紀錄、計算紙 ---------- */
  // 程式和題目都在 prep.js（和 play.js 一起下載），這裡只把共用的工具交給它
  var prepApi = {};
  function initPrep() {
    if (typeof window.CS_PREP !== 'function' || !SERIES.length) { toolOff('gcheck'); toolOff('plan'); return; }
    window.CS_PREP({
      $: $, $$: $$, esc: esc, store: store, practice: practice, playTabs: playTabs, playPos: playPos, myLevel: myLevel, lvLabel: lvLabel, LETTERS: LETTERS,
      SERIES: SERIES, FREE_URL: FREE_URL, LESSONS: read(function () { return CS_LESSONS; }, {}), api: prepApi, shuffle: shuffle, findItem: findItem, hasPrice: hasPrice, promoPrice: promoPrice, money: money, bindLinks: bindLinks,
      drawerReveal: drawerReveal, focusFirst: focusFirst, keysHTML: keysHTML, toast: toast, shareLink: shareLink,
      printSheet: printSheet, sheetHead: sheetHead, sheetBlank: sheetBlank,
      sync: function (id) { labApi.sync(id); }
    });
  }

  /* ---------- 手機選單 ---------- */
  function initMenu() {
    var toggle = $('#menuToggle'), nav = $('#mobileNav'), header = $('#siteHeader');
    if (!toggle || !nav) return;
    function set(open) { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單'); nav.hidden = !open; }
    toggle.addEventListener('click', function () { set(nav.hidden); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', function (e) { if (!nav.hidden && header && !header.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nav.hidden) { set(false); toggle.focus(); } });
    window.addEventListener('scroll', function () { header.classList.toggle('is-scrolled', window.pageYOffset > 8); }, { passive: true });
  }

  /* ---------- 啟動 ---------- */
  safe('版權年份', initYear);
  safe('Logo', initLogo);
  safe('手機版電腦版', initViewPick);
  safe('外部連結', initLinks);
  safe('複製視窗', initCopyModal);
  safe('選單', initMenu);
  safe('免費學習館', initLab);
  safe('總覽', initOverview);
  later('錯題本', initBook);
  later('作文體檢機', initChecker);
  later('慢速發音', initSlowSpeech);
  // 這幾個要等題目檔（play.js）下載好才開始
  afterData('今日一題', initDaily);
  afterData('單字卡', initCards);
  afterData('聽音辨字', initListen);
  afterData('克漏字挑戰', initCloze);
  afterData('文法快測', initGrammar);
  afterData('作文升級句型', initPhrases);
  afterData('中譯英練習', initTranslate);
  afterData('準備考試', initPrep);
  afterData('會考加練', initSubjects);
  if (labApi.start) labApi.start();
  // 題目檔到了：總覽補上每一項的進度
  loadPlay(function (ok) { var h = $('#viewHome'); if (ok && h && !h.hidden) { flushLater(); labApi.home(); } });
  scheduleLater();
  // 離線備份（free/sw.js）：打開過一次之後，沒有網路也能練。App 內建的瀏覽器大多不支援，就照常運作
  if ('serviceWorker' in navigator && window.isSecureContext) window.addEventListener('load', function () {
    navigator.serviceWorker.register('/free/sw.js', { scope: '/free/' }).then(function () { return navigator.serviceWorker.ready; }).then(function () {
      var n = $('#lhNote'); if (n) n.textContent += '這一頁已經存好，沒有網路也能練。';
    }).catch(function () { /* 不支援或被關掉：不影響練習 */ });
  });
