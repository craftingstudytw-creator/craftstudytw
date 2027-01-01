/* 琢學堂｜CraftStudy — 首頁程式（書目、試閱、價格、常見問題、書牆…），接在 shared.js 後面 */
  // 書的短名（翻開來看的選書列、價格卡片共用）
  var SHORT_NAME = { 'CS-EL-EN-V01': '國小單字', 'CS-EL-EN-W01': '國小克漏字', 'CS-JH-EN-W01': '國中克漏字', 'CS-MS-EN-T01': '寫作講義' };
  // 這些區塊在畫面最下面那一段時，右下角的「LINE 諮詢」先收起來，免得蓋住按鈕
  var fabSeen = [], fabIO = null;
  function tuckFab(el) {
    var fab = $('.fab');
    if (!el || !fab || typeof IntersectionObserver === 'undefined') return;
    fabIO = fabIO || new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        var k = fabSeen.indexOf(x.target);
        if (x.isIntersecting && k < 0) fabSeen.push(x.target);
        else if (!x.isIntersecting && k >= 0) fabSeen.splice(k, 1);
      });
      fab.classList.toggle('is-tucked', fabSeen.length > 0);
    }, { rootMargin: '-78% 0px 0px 0px' });
    fabIO.observe(el);
  }
  /* ---------- 7. 導覽列 ---------- */
  function initHeader() {
    var header = $('#siteHeader'), toggle = $('#menuToggle'), nav = $('#mobileNav'), topBtn = $('#toTop'), fabLine = $('#fabLine');
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 700);
      if (fabLine) fabLine.classList.toggle('is-visible', y > 560);
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
      clearTimeout(guardT); guardT = setTimeout(guardFab, 90);
    }, { passive: true });
    onScroll();
    // 右下角的浮動按鈕（LINE 諮詢、回到頁首）：捲動停下來時，下面剛好是按鈕或連結就先收起來，
    // 免得點「前往蝦皮購買」、展開常見問題時點到浮動按鈕；捲開之後再出現
    var guardT = 0, TAPPABLE = 'a[href], button, input, select, textarea, summary, label, [role="button"], [role="tab"]';
    function covers(btn) {
      if (!btn.classList.contains('is-visible')) return false;
      var r = btn.getBoundingClientRect();
      if (r.width < 1) return false;
      var xs = [r.left + 6, r.left + r.width / 2, r.right - 6], ys = [r.top + 8, r.top + r.height / 2, r.bottom - 8];
      for (var i = 0; i < xs.length; i++) {
        for (var j = 0; j < ys.length; j++) {
          var stack = document.elementsFromPoint ? document.elementsFromPoint(xs[i], ys[j]) : [];
          for (var k = 0; k < stack.length; k++) {
            var el = stack[k];
            if (el.closest('.fab')) continue;
            if (el.closest(TAPPABLE)) return true;
            break; // 只看浮動按鈕正下方的那一層
          }
        }
      }
      return false;
    }
    function guardFab() {
      [fabLine, topBtn].forEach(function (b) { if (b) b.classList.toggle('is-covering', covers(b)); });
    }
    window.addEventListener('resize', function () { clearTimeout(guardT); guardT = setTimeout(guardFab, 150); });
    document.addEventListener('click', function () { clearTimeout(guardT); guardT = setTimeout(guardFab, 450); }); // 展開常見問題等內容變長時再看一次

    function setMenu(open) {
      if (!toggle || !nav) return;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
      nav.hidden = !open;
    }
    if (toggle && nav) {
      toggle.addEventListener('click', function () { setMenu(nav.hidden); });
      $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
      document.addEventListener('click', function (e) { if (!nav.hidden && header && !header.contains(e.target)) setMenu(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nav.hidden) { setMenu(false); toggle.focus(); } });
      window.addEventListener('resize', function () { if (mq('(min-width: 67.5em)', window.innerWidth >= 1080) && !nav.hidden) setMenu(false); });
    }
    if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });

    if ('IntersectionObserver' in window) {
      var links = $$('[data-spy]');
      var map = {};
      links.forEach(function (a) {
        map[a.getAttribute('data-spy')] = a;
        var also = a.getAttribute('data-spy-also');
        if (also) map[also] = a;
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var hit = map[en.target.id];
          if (hit) hit.setAttribute('aria-current', 'true');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      // hero 沒有對應的導覽連結：捲回首頁時取消標示
      Object.keys(map).concat(['hero']).forEach(function (id) {
        var s = document.getElementById(id);
        if (s) io.observe(s);
      });
    }
  }

  /* ---------- 8. 書目 ---------- */
  var CATS = [
    { id: 'ALL', label: '全部' },
    { id: 'EL', label: '國小' },
    { id: 'JH', label: '國中' },
    { id: 'MS', label: '國中～高中' },
    { id: 'SH', label: '高中' },
    { id: 'UNI', label: '大學', always: true },
    { id: 'EXAM', label: '語言檢定', always: true },
    { id: 'CERT', label: '檢定與理財', always: true },
    { id: 'ZH', label: '外國人學中文' },
    { id: 'SHOP', label: '品牌選物' }
  ];
  var activeCat = 'ALL';
  function formatLabel(p) {
    return { print: '實體膠裝', pdf: 'PDF 電子檔', bundle: '實體套組', merch: '品牌選物' }[p.format] || '教材';
  }
  function badgeClass(s) {
    s = s || '';
    if (/熱賣|現貨/.test(s)) return 'is-hot';
    if (/預購/.test(s)) return 'is-pre';
    if (/即將上架/.test(s)) return 'is-coming';
    if (/籌備|即將/.test(s)) return 'is-soon';
    return '';
  }
  // '籌備中'：只在出版預告；'即將上架'：在書目、可以試閱，但還不能買（按鈕是「上架通知我」）
  function factRows(p) {
    var f = Array.isArray(p.facts) ? p.facts : (p.spec ? [['規格', p.spec]] : []);
    if (!isSeries(p)) return f;
    return f.map(function (r) { return r && r[0] === '內容' ? [r[0], p.volumes.length + ' 冊・' + r[1]] : r; });
  }
  function factsHTML(p) {
    var f = factRows(p);
    if (!f.length) return '';
    return '<dl class="facts">' + f.map(function (row) {
      return '<div><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  // v49：書卡上一直顯示的那一行＝規格表裡的「內容」（沒有的話不顯示）
  function cardSum(p) {
    var row = factRows(p).filter(function (r) { return r && r[0] === '內容'; })[0];
    return row ? String(row[1] || '') : '';
  }
  // v50：系列卡（國中英文文法專題）列出每一冊的主題（只是文字，不加按鈕：每一冊的試閱在冊別一覽裡，鍵盤也按得到）
  function seriesListHTML(p) {
    return '<div class="sv-box"><p class="sv-cap">收錄的文法</p><ul class="sv-list">' + p.volumes.map(function (v) {
      return '<li><span class="sv-code">' + esc(v[0]) + '</span><span class="sv-t">' + esc(v[1]) + '</span></li>';
    }).join('') + '</ul></div>';
  }
  function cardHTML(p, i) {
    var preview = canPreview(p), soon = isSoon(p), series = isSeries(p);
    var badge = '<span class="card-badge ' + badgeClass(p.status) + '">' + esc(p.status || formatLabel(p)) + '</span>';
    var coverInner = badge + miniBook(p) + (preview ? '<span class="cover-hint" aria-hidden="true">試閱 3 頁 →</span>' : '');
    var cover = preview
      ? '<button class="card-cover" type="button" data-preview="' + esc(p.sku) + '">' + coverInner + '<span class="sr-only">免費試閱《' + esc(p.title) + '》</span></button>'
      : '<div class="card-cover">' + coverInner + '</div>';
    var eb = hasEbook(p);
    // 有電子檔：兩顆按鈕「買紙本」「買電子檔」，和上面的「紙本／電子檔」價格對得起來；讀屏唸出去哪裡買
    // 讀屏的名稱以看得到的字開頭（「買紙本」「買電子檔」），聲控「點買紙本」也點得到
    var buyLabel = eb ? ' aria-label="買紙本：《' + esc(p.title) + '》，' + esc((CHANNELS[p.buy || 'shopee'] || CHANNELS.shopee).label) + '"' : '';
    // 黑色按鈕只給買得到的書；還沒上架的「加 LINE 上架通知」是白底框線（v73）
    var actions = '<div class="card-actions' + ((eb || series) ? ' two' : '') + '">' +
      '<a class="btn ' + (soon || notYet(p) ? 'btn-ghost' : 'btn-solid') + '" href="#" data-buy="' + esc(keyOf(p)) + '" target="_blank" rel="noopener noreferrer"' + buyLabel + '>' + esc(eb ? '買紙本' : buyText(p)) + ICON_ARROW + '</a>' +
      (eb ? '<a class="btn btn-ghost" href="#" data-ebook="' + esc(keyOf(p)) + '" target="_blank" rel="noopener noreferrer" aria-label="買電子檔：《' + esc(p.title) + '》，Portaly">買電子檔' + ICON_ARROW + '</a>' : '') +
      (series ? '<a class="btn btn-ghost" href="#grammar">看全部冊別</a>' : '') +
    '</div>' + (series ? '<p class="card-check"><a href="/free/#grammar-check">不知道買哪一冊？先做免費的文法健檢</a></p>' : '');
    return '<article class="card' + (series ? ' is-series' : '') + '" data-card="' + esc(p.sku) + '" style="animation-delay:' + Math.min(i, 8) * 70 + 'ms">' +
      cover +
      '<div class="card-body">' +
        '<div class="card-meta"><span class="stage-tag">' + esc([p.stageLabel, p.subject].filter(Boolean).join('・')) + '</span><span class="mono">' + esc(codeOf(p)) + '</span></div>' +
        '<h3 class="card-title">' + esc(p.title) + '</h3>' +
        (cardSum(p) ? '<p class="card-sum">' + esc(cardSum(p)) + '</p>' : '') +
        (series ? seriesListHTML(p) : '') +
        // 手機版：內容說明和規格先收起來，點「內容與規格」才打開
        '<button class="card-more" type="button" aria-expanded="false" aria-controls="cd-' + i + '"><span>內容與規格</span>' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
        '<div class="card-detail" id="cd-' + i + '">' +
          '<p class="card-points">' + esc(p.points || '') + '</p>' +
          factsHTML(p) +
          (preview ? '<button class="card-share" type="button" data-share="' + esc(p.sku) + '">' + ICON_SHARE + (series ? '分享這個系列' : '分享這本書') + '</button>' : '') +
        '</div>' +
        '<div class="card-foot">' +
          '<div class="price-row">' + priceHTML(p) + '</div>' +
          actions +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function upcomingHTML(list) {
    var merch = list.filter(function (p) { return p.format === 'merch'; }).length;
    var title = merch === list.length ? '品牌選物預告' : (merch ? '出版預告與品牌選物' : '出版預告');
    // 手機上出版預告超過 4 本時先收起來，按「看全部出版預告」再展開
    var cap = list.length > 4;
    return '<section class="upcoming' + (cap ? ' is-capped' : '') + '" id="upcoming" aria-label="' + title + '">' +
      '<div class="up-head"><div><h3>' + title + '</h3></div>' +
      '<p>還在編寫中的書。' + (lineReady() ? '加入官方 LINE，上架時會通知你。' : '想先預約的話，可以來信告訴我們。') + '</p></div>' +
      '<ul class="up-list">' + list.map(function (p) {
        return '<li class="up-item">' +
          '<div class="up-thumb">' + miniBook(p) + '</div>' +
          '<div class="up-info"><span class="up-top"><span class="up-code">' + esc(p.sku || p.code || '') + '</span><span class="up-badge">' + esc(p.status || '') + '</span></span>' +
          '<span class="up-title">' + esc(p.title) + '</span>' +
          '<span class="up-meta">' + esc([p.stageLabel, p.subject].filter(Boolean).join('・') + (p.spec ? '｜' + p.spec : '')) + '</span></div>' +
          '<a class="up-link" href="#" data-buy="' + esc(keyOf(p)) + '" target="_blank" rel="noopener noreferrer">' + (lineReady() ? '' : '來信') + (p.format === 'merch' ? '搶先通知' : '預約通知') + ICON_ARROW + '</a>' +
        '</li>';
      }).join('') + '</ul>' +
      (cap ? '<button class="up-more" type="button" aria-expanded="false" aria-controls="upcoming">看全部出版預告</button>' : '') +
      '<div class="up-cta"><a class="btn btn-ghost" href="#" data-channel="line" data-alt="來信預約上架通知" data-alt-subject="預約上架通知" target="_blank" rel="noopener noreferrer">加入官方 LINE，預約上架通知</a></div>' +
    '</section>';
  }
  function renderFilters() {
    var bar = $('#filterBar');
    if (!bar) return;
    bar.innerHTML = CATS.filter(function (c) {
      // 有書（包含出版預告裡籌備中的書）的分類就放上來；大學、語言檢定、檢定與理財沒有書也先放（點進去是「準備中」）
      return c.id === 'ALL' || c.always || SHOWN.some(function (p) { return p.category === c.id && p.format !== 'bundle'; });
    }).map(function (c) {
      return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' + (c.id === activeCat) + '">' +
        esc(c.label) + '</button>';
    }).join('');
  }
  // 這個分類還沒有書：顯示「準備中」，可以加 LINE 等上架通知
  function emptyHTML(id) {
    var cat = CATS.filter(function (c) { return c.id === id; })[0], name = cat && cat.id !== 'ALL' ? cat.label : '這個分類';
    return '<div class="catalog-empty"><p class="ce-k">準備中</p>' +
      '<h3 class="ce-t">' + esc(name) + '的講義正在編寫中</h3>' +
      '<p class="ce-d">' + (lineReady() ? '加入官方 LINE，上架時會第一時間通知你。' : '想先預約的話，可以來信告訴我們，上架時會通知你。') + '</p>' +
      '<a class="btn btn-ghost" href="#" data-channel="line" data-alt="來信預約上架通知" data-alt-subject="預約上架通知" target="_blank" rel="noopener noreferrer">加入官方 LINE，上架通知我</a></div>';
  }
  function renderCatalog() {
    var grid = $('#catalogGrid');
    if (!grid) return;
    if (!ITEMS_OK) {
      grid.innerHTML = '<div class="catalog-empty">書目資料暫時讀取不到，請稍後再試，或直接來信 ' + esc(EMAIL) + ' 洽詢。</div>';
      return;
    }
    var list = SHOWN.filter(function (p) { return activeCat === 'ALL' || p.category === activeCat; });
    var ready = list.filter(function (p) { return !isSoon(p); });
    var soon = list.filter(isSoon);
    var html = '';
    if (ready.length) html += '<div class="catalog-grid">' + ready.map(cardHTML).join('') + '</div>';
    if (soon.length) html += upcomingHTML(soon);
    grid.innerHTML = html || emptyHTML(activeCat);
    paintLogos(grid);
    bindLinks(grid);
  }
  function initCatalog() {
    renderFilters();
    renderCatalog();
    var bar = $('#filterBar'), grid = $('#catalogGrid');
    if (grid) grid.addEventListener('click', function (e) {
      var sh = e.target.closest ? e.target.closest('[data-share]') : null;
      if (sh) { shareBook(sh.getAttribute('data-share')); return; }
      var upm = e.target.closest ? e.target.closest('.up-more') : null;
      if (upm) {
        var sec = upm.closest('.upcoming'), open = !sec.classList.contains('is-open');
        sec.classList.toggle('is-open', open);
        upm.setAttribute('aria-expanded', String(open));
        upm.textContent = open ? '收起出版預告' : '看全部出版預告';
        if (!open) sec.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' });
        return;
      }
      var more = e.target.closest ? e.target.closest('.card-more') : null;
      if (!more) return;
      var card = more.closest('.card'), open = !card.classList.contains('is-open');
      // 同一排的另一張卡維持原本的高度，不跟著拉長（不然中間會空一大塊）
      var isOpen = function (c) { return c.classList.contains('is-open'); };
      var row = $$('.card', grid).filter(function (c) { return Math.abs(c.offsetTop - card.offsetTop) < 2; });
      if (!row.some(isOpen)) row.forEach(function (c) { c.style.minHeight = c.offsetHeight + 'px'; });
      card.classList.toggle('is-open', open);
      more.setAttribute('aria-expanded', String(open));
      var any = row.some(isOpen);
      row.forEach(function (c) { c.style.alignSelf = any ? 'start' : ''; if (!any) c.style.minHeight = ''; });
    });
    if (grid) window.addEventListener('resize', function () { $$('.card', grid).forEach(function (c) { c.style.minHeight = ''; }); });   // 轉螢幕方向後，高度重新算
    if (bar) bar.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.chip') : null;
      if (!chip) return;
      activeCat = chip.getAttribute('data-cat');
      $$('.chip', bar).forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      renderCatalog();
      var left = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: Math.max(0, left), behavior: RM ? 'auto' : 'smooth' });
    });
    document.addEventListener('click', function (e) {
      var g = e.target.closest ? e.target.closest('[data-goto-cat]') : null;
      if (!g || !bar) return;
      activeCat = g.getAttribute('data-goto-cat');
      $$('.chip', bar).forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === activeCat)); });
      renderCatalog();
    });
    $$('[data-count-cat]').forEach(function (el) {
      var c = el.getAttribute('data-count-cat');
      var k = SHOWN.filter(function (p) { return p.category === c && !isSoon(p) && p.format !== 'bundle'; }).length;
      // 年級入口只放名稱。還沒有書：標了 data-keep 的（大學、語言檢定、檢定與理財）留著並標「準備中」，其他的整格收起來
      var soonTag = $('.stage-soon', el);
      if (k) { if (soonTag) soonTag.parentNode.removeChild(soonTag); }
      else if (!el.hasAttribute('data-keep')) el.hidden = true;
    });
    var cta = $('#ctaBook');
    var t01 = findItem('CS-MS-EN-T01');
    if (cta && t01) { cta.innerHTML = miniBook(t01); paintLogos(cta); }
  }

  /* ---------- 9. 線上翻頁試閱 ---------- */
  var pv = { sku: null, idx: 0, back: null, waiting: false };
  function watermarkUrl() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="230">' +
      '<text x="190" y="122" text-anchor="middle" transform="rotate(-24 190 115)" font-family="serif" font-size="17" font-weight="700" letter-spacing="3" fill="rgba(22,22,22,0.08)">琢學堂 CraftStudy 線上試閱版</text></svg>';
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
  }
  function setBookParam(sku) {
    try {
      var u = new URL(window.location.href);
      if (sku) u.searchParams.set('book', sku); else u.searchParams.delete('book');
      window.history.replaceState(null, '', u.toString());
    } catch (e) { /* 本機預覽時可能不支援，忽略 */ }
  }
  // 每本可以試閱的書都有自己的分享網址 /b/書號/（build.py 產生），貼到 LINE、Facebook 會顯示這本書的書封和書名
  function hasSharePage(p) { return canPreview(p) && !isSoon(p) && (p.show !== false || p.format === 'bundle'); }
  function shareUrl(sku) {
    var sp = findItem(sku);
    if (hasSharePage(sp)) return SITE_URL.replace(/\/+$/, '') + '/b/' + String(sku).toLowerCase() + '/';
    try { var u = new URL(SITE_URL); u.searchParams.set('book', sku); return u.toString(); }
    catch (e) { return SITE_URL + '?book=' + encodeURIComponent(sku); }
  }
  function shareBook(sku) {
    var p = findItem(sku);
    if (!p) return;
    shareLink(shareUrl(sku), '琢學堂｜' + p.title, '《' + p.title + '》可以先免費試閱 3 頁：', '已複製這本書的試閱連結，可以直接貼到 LINE 群組。');
  }
  function markWide() {
    $$('#pvBody .sp-scroll').forEach(function (w, k) {
      var wide = w.scrollWidth > w.clientWidth + 1;
      if (wide) { w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', '表格 ' + (k + 1) + '（可以左右捲動）'); }
      else { w.removeAttribute('tabindex'); w.removeAttribute('role'); w.removeAttribute('aria-label'); }
    });
  }
  window.addEventListener('resize', function () { var m = $('#pvModal'); if (m && !m.hidden) markWide(); });
  // 試閱頁還沒下載好（網路慢、剛打開網站就點）：先顯示「載入中…」，好了自動換成內容；失敗可以再試一次
  function pvWait(failed) {
    var body = $('#pvBody');
    body.classList.remove('turn-next', 'turn-prev');
    body.innerHTML = failed
      ? '<div class="pv-wait" role="status"><p>試閱頁沒有載入成功，可能是網路不太穩。</p><button class="btn btn-ghost" type="button" data-pv-retry>再試一次</button></div>'
      : '<div class="pv-wait" role="status"><p>試閱頁載入中…</p></div>';
    $('#pvRun').textContent = '';
    if (failed || pv.waiting) return;
    pv.waiting = true;
    var want = pv.sku;
    loadPagesFor(want, function (ok) {
      pv.waiting = false;
      if (!pv.sku) return;
      if (PAGES[pv.sku]) { renderPage(0); return; }
      if (pv.sku !== want) { pvWait(false); return; }   // 等的時候換了另一本（試閱頁在另一個檔案）：改等那一本
      pvWait(true);
    });
  }
  function renderPage(dir) {
    var n = pageCount(pv.sku), pages = PAGES[pv.sku];
    // 頁碼、上一頁／下一頁、頁籤：只要知道頁數就能先排好
    $('#pvFolio').textContent = 'PAGE ' + pad2(pv.idx + 1) + ' / ' + pad2(n);
    $('#pvPrev').disabled = pv.idx === 0;
    $('#pvNext').disabled = pv.idx >= n - 1;
    var tabs = $('#pvTabs');
    $$('.pv-tab', tabs).forEach(function (t, i) { t.setAttribute('aria-current', String(i === pv.idx)); });
    var on = $('.pv-tab[aria-current="true"]', tabs);
    if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = on.offsetLeft - (tabs.clientWidth - on.offsetWidth) / 2;
    $('#pvStage').scrollTop = 0;
    if (!pages) { pvWait(false); return; }
    var pg = pages[pv.idx];
    if (!pg) return;
    var body = $('#pvBody');
    body.classList.remove('turn-next', 'turn-prev');
    void body.offsetWidth;
    body.innerHTML = pg.html || '';
    // v50：第 2、3 頁沒有書名（h4），小標題（h5）改成 h4，讀屏的標題層級才不會從視窗標題（h3）跳到 h5；看起來一樣（樣式掛在 class 上）
    if (!body.querySelector('h4')) $$('h5', body).forEach(function (h) { var n = document.createElement('h4'); n.className = h.className; n.innerHTML = h.innerHTML; h.parentNode.replaceChild(n, h); });
    paintLogos(body);
    // 手機上放不下的寬表格可以左右捲：讓鍵盤也停得到、捲得動（等視窗排好版再量）
    setTimeout(markWide, 0);
    if (dir) body.classList.add(dir > 0 ? 'turn-next' : 'turn-prev');
    $('#pvRun').textContent = pg.run || '';
  }
  function goPage(delta) {
    var next = pv.idx + delta;
    if (next < 0 || next >= pageCount(pv.sku)) return;
    pv.idx = next;
    renderPage(delta);
  }
  function openPreview(sku, keepUrl) {
    var p = findItem(sku), tabNames = TABS[sku];
    if (!p || !pageCount(sku)) {
      toast('這本書的試閱頁正在準備中，歡迎加入官方 LINE 索取完整試閱。');
      return;
    }
    pv.sku = sku;
    pv.idx = 0;
    pv.back = document.activeElement;
    $('#pvSku').textContent = codeOf(p);
    var specRow = (p.facts || []).filter(function (r) { return r[0] === '規格'; })[0];
    $('#pvMeta').textContent = [p.stageLabel, specRow ? specRow[1] : p.spec].filter(Boolean).join('｜');
    $('#pvTitle').textContent = p.title;
    var notice = $('#pvNotice');
    var note = NOTICES[sku] || (notYet(p) ? '這本講義還在製作中，試閱頁是目前的版本，正式出版時可能微調。' : '');
    if (note) { notice.textContent = note; notice.hidden = false; } else { notice.hidden = true; }
    $('#pvTabs').innerHTML = tabNames.map(function (t, i) {
      return '<button class="pv-tab" type="button" data-idx="' + i + '"><span class="mono">' + pad2(i + 1) + '</span>' + esc(t || ('第 ' + (i + 1) + ' 頁')) + '</button>';
    }).join('');
    var buy = $('#pvBuy');
    wireLink(buy, productUrl(p), (CHANNELS[p.buy || 'shopee'] || {}).label || '購買連結');
    if (!lineReady()) $('#pvLine').setAttribute('href', mailto('索取完整試閱｜' + p.title));
    var bt = $('#pvBuyText'); if (bt) bt.textContent = notYet(p) ? (lineReady() ? '加 LINE 上架通知' : '來信預約上架通知') : (/預購/.test(p.status || '') ? '立即前往預購' : '立即前往購買');
    renderPage(0);
    var modal = $('#pvModal');
    modal.hidden = false;
    lockScroll(true);
    if (!keepUrl) setBookParam(sku);
    setTimeout(function () { var c = $('#pvModal .pv-head [data-close]'); if (c) c.focus(); }, 40);
  }
  function closePreview() {
    var modal = $('#pvModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    lockScroll(false);
    pv.sku = null;
    setBookParam(null);
    if (pv.back && pv.back.focus) { try { pv.back.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  function initPreview() {
    document.addEventListener('click', function (e) {
      var g = e.target.closest ? e.target.closest('[data-go-book]') : null;
      if (!g) return;
      e.preventDefault();
      goBook(g.getAttribute('data-go-book'));
    });
    if (!PREVIEW_ON) {
      // 不開試閱：網頁上剩下的試閱按鈕（例如之後新加的）一律收起來
      $$('[data-preview]').forEach(function (b) { if (!b.closest('.wb')) b.hidden = true; });
      return;
    }
    var modal = $('#pvModal');
    if (!modal) return;
    $('#pvWatermark').style.backgroundImage = watermarkUrl();

    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-preview]') : null;
      if (!t) return;
      e.preventDefault();
      openPreview(t.getAttribute('data-preview'));
    });
    var hero = $('#heroBook');
    if (hero) hero.addEventListener('click', function () { openPreview('CS-JH-EN-W01'); });

    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closePreview); });
    $('#pvPrev').addEventListener('click', function () { goPage(-1); });
    $('#pvNext').addEventListener('click', function () { goPage(1); });
    $('#pvTabs').addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('.pv-tab') : null;
      if (!t) return;
      var i = Number(t.getAttribute('data-idx'));
      if (i !== pv.idx) { var d = i > pv.idx ? 1 : -1; pv.idx = i; renderPage(d); }
    });
    $('#pvShare').addEventListener('click', function () {
      if (pv.sku) shareBook(pv.sku);
    });
    $('#pvBody').addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-pv-retry]') && pv.sku) renderPage(0);
    });

    var sheet = $('#pvSheet');
    ['copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (ev) {
      sheet.addEventListener(ev, function (e) {
        e.preventDefault();
        if (ev === 'copy') toast('試閱內容受著作權保護；加入官方 LINE 即可索取完整試閱 PDF。');
      });
    });

    var stage = $('#pvStage'), sx = 0, sy = 0, scroller = null;
    stage.addEventListener('touchstart', function (e) {
      var t = e.changedTouches[0];
      sx = t.clientX; sy = t.clientY;
      scroller = e.target.closest ? e.target.closest('.sp-scroll, .sp-mono') : null;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (scroller && scroller.scrollWidth > scroller.clientWidth + 2) return;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) goPage(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') closePreview();
      else if (e.key === 'ArrowRight') goPage(1);
      else if (e.key === 'ArrowLeft') goPage(-1);
      else if (e.key === 'Tab') trapFocus(e, $('.modal-panel', modal));
    });
  }
  function openFromUrl() {
    var sku = null;
    try { sku = new URLSearchParams(window.location.search).get('book'); } catch (e) { sku = null; }
    if (!sku) return;
    if (!PREVIEW_ON) { if (findItem(sku)) setTimeout(function () { goBook(sku); }, 300); return; }
    if (findItem(sku) && pageCount(sku)) openPreview(sku, true);
  }
  // 12/28：跳到書目裡的某一本（書牆、舊的試閱連結用）。被分類篩掉的話先切回「全部」，到了之後閃一下框線
  function goBook(sku) {
    var grid = $('#catalogGrid');
    if (!grid || !sku) return;
    function find() {
      var hit = null;
      $$('[data-card]', grid).forEach(function (el) {
        var k = el.getAttribute('data-card');
        if (!hit && (k === sku || (/G$/.test(k) && sku.indexOf(k) === 0))) hit = el;   // 文法專題的某一冊 → 系列卡
      });
      return hit;
    }
    var card = find();
    if (!card && activeCat !== 'ALL') {
      activeCat = 'ALL';
      $$('#filterBar .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === 'ALL')); });
      renderCatalog();
      card = find();
    }
    if (!card) { var cat = $('#catalog'); if (cat) cat.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' }); return; }
    card.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' });
    card.classList.remove('is-flash');
    void card.offsetWidth;
    card.classList.add('is-flash');
    setTimeout(function () { card.classList.remove('is-flash'); }, 2400);
  }

  /* ---------- 11. 方案與揪團文案 ---------- */
  function groupText() {
    var books = SHOWN.filter(function (p) { return !isSoon(p) && p.format === 'print'; });
    var lines = [
      '【琢學堂 CraftStudy｜講義團購】',
      '各位家長好～最近看到一套排版很乾淨的原創講義，想問問大家有沒有興趣一起團購：',
      ''
    ];
    books.forEach(function (p) {
      lines.push('▸ ' + (p.stageLabel ? '【' + p.stageLabel + '】' : '') + '《' + p.title + '》' + (hasPrice(p) ? (notYet(p) ? '預計 ' : promoOn() ? promoTagText() + ' ' : '單本 ') + money(promoPrice(p.price)) : ''));
    });
    lines.push('', (PREVIEW_ON ? '官網可以先免費試閱：' : '每一本的內容和規格都在官網：') + SITE_URL, '', promoOn()
      ? PROMO.name + '：到 ' + mdw(PROMO.end) + '全面 ' + PROMO.zhe + '（上面已經是折扣後的價格）；團購湊滿 5 本免運、10 本以上主揪再送 1 本，用 7-11 賣貨便取貨付款。'
      : '團購優惠：湊滿 5 本免運、10 本以上打 9 折，用 7-11 賣貨便取貨付款。');
    if (PRESALE) lines.push('講義還在製作中，我先統計有興趣的人數，上架後再統一下單。', '有興趣的家長跟我說要哪一本、幾本喔！');
    else lines.push('有興趣的家長跟我說要哪一本、幾本，我再統一下單喔！');
    return lines.join('\n');
  }
  /* 官網網址的 QR 碼（https://craftstudytw.com/，version 2-M）；網址換了就不顯示，避免印出錯的 QR 碼 */
  function signupHTML() {
    var books = SHOWN.filter(function (p) { return p.format === 'print' && !isSoon(p); });
    var L = 'ABCDEFGHIJ', qr = qrSVG(), site = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '');
    var bookRows = books.map(function (p, i) {
      return '<tr><td class="ps-code">' + L[i] + '</td><td class="ps-title"><b>' + esc(p.title) + '</b></td>' +
        '<td>' + esc([p.stageLabel, p.subject].filter(Boolean).join('・')) + '</td>' +
        '<td class="ps-price">' + (hasPrice(p) ? money(promoPrice(p.price)) : (notYet(p) ? '上架時公布' : '以蝦皮賣場為準')) + '</td></tr>';
    }).join('');
    var cols = books.map(function (_, i) { return '<th class="ps-q">' + L[i] + '</th>'; }).join('');
    var blanks = books.map(function () { return '<td></td>'; }).join('');
    var rows = '';
    for (var r = 1; r <= 20; r++) rows += '<tr><td class="ps-no">' + r + '</td><td></td>' + blanks + '<td></td><td></td></tr>';
    return '<div class="ps-page">' +
      '<header class="ps-head"><div class="ps-hl"><p class="ps-brand">琢學堂 CraftStudy</p><h1>英文講義團購登記表</h1>' +
        '<p class="ps-site">' + (PREVIEW_ON ? '官網可以先免費試閱 3 頁：' : '官網看每一本的內容：') + esc(site) + '　｜　' + esc(EMAIL) + '</p></div>' +
        (qr ? '<figure class="ps-qrbox">' + qr + '<figcaption>' + (PREVIEW_ON ? '掃描免費試閱' : '掃描看官網') + '</figcaption></figure>' : '') + '</header>' +
      '<table class="ps-books"><thead><tr><th class="ps-code">代號</th><th>書名</th><th>適用</th><th class="ps-price">' + (PRESALE ? '預計售價' : promoOn() ? promoTagText() : '單本特價') + '</th></tr></thead><tbody>' + bookRows + '</tbody></table>' +
      '<p class="ps-offer"><b>團購優惠</b>不同的書可以合起來算本數：' + (promoOn()
        ? PROMO.name + '到 ' + mdw(PROMO.end) + '全面 ' + PROMO.zhe + '（表上已經是折扣後的價格，不另打 9 折）；滿 5 本免運，10 本以上主揪再送 1 本。'
        : '滿 5 本免運；10 本以上整單 9 折，主揪再送 1 本。') + (PRESALE ? '講義還在製作中，金額以預計售價計算，上架後以下單頁面為準。' : '以單本特價計算，實際金額以下單頁面為準。') + '</p>' +
      '<div class="ps-fields"><p>主揪<i></i></p><p>聯絡方式<i></i></p><p>登記截止<i class="s"></i>月<i class="s"></i>日</p><p>繳費方式<i></i></p><p class="w">取貨門市（7-11）<i></i></p></div>' +
      '<table class="ps-sign"><thead><tr><th class="ps-no">#</th><th class="ps-name">姓名／座號</th>' + cols + '<th class="ps-amt">金額</th><th class="ps-paid">已繳</th></tr></thead>' +
        '<tbody>' + rows + '<tr class="ps-sum"><td colspan="2">合計</td>' + blanks + '<td></td><td></td></tr></tbody></table>' +
      '<p class="ps-foot">在代號欄填本數即可。人數確定後，可以用官網「價格與團購」的團購試算算出總金額和平均每本的價格。本表可以影印使用。</p>' +
    '</div>';
  }
  function printSignup() { printSheet(signupHTML()); }
  function initPlans() {
    // 有紙本時寫紙本的最低價；只賣電子檔時寫電子檔的價格（全部同價就不寫「起」）
    var prints = SHOWN.filter(function (p) { return (HAS_PRINT ? p.format === 'print' : p.format === 'pdf' || p.format === 'series') && hasPrice(p) && !isSoon(p); });
    var from = $('#planSingleFrom');
    var minP = prints.length ? Math.min.apply(null, prints.map(function (p) { return p.price; })) : 0;
    var same = prints.length > 0 && Math.max.apply(null, prints.map(function (p) { return p.price; })) === minP;
    var unit = $('#planUnit');
    if (unit) unit.textContent = same ? '／本' : '起';
    function num(n) { return Number(n).toLocaleString('en-US'); }
    function row(k, v, cls) { return '<li' + (cls ? ' class="' + cls + '"' : '') + '><span class="pr-k">' + esc(k) + '</span><i class="pr-dots" aria-hidden="true"></i><span class="pr-v">' + esc(v) + '</span></li>'; }
    // 優惠期間：價格換成折扣後的，前面劃掉原價（讀屏唸「原價」），旁邊標「開幕 8 折」
    function oldBefore(el, n) {
      var pp = el && el.closest('.plan-price');
      if (!pp || !promoOn()) return;
      var o = document.createElement('span');
      o.className = 'pp-old'; o.innerHTML = '<span class="sr-only">原價</span>' + esc(money(n));
      pp.insertBefore(o, pp.querySelector('.pp-main'));
      var t = document.createElement('span');
      t.className = 'promo-tag'; t.textContent = promoTagText();
      pp.appendChild(t);
    }
    // v57：只賣電子檔時，大字寫「最多書用的價格」，價格不同的書各列一行
    var bigP = minP;
    if (!HAS_PRINT && prints.length) {
      var cnt = {};
      prints.forEach(function (p) { cnt[p.price] = (cnt[p.price] || 0) + 1; });
      bigP = Number(Object.keys(cnt).sort(function (x, y) { return cnt[y] - cnt[x]; })[0]);
      var odd = prints.filter(function (p) { return p.price !== bigP; }).sort(function (x, y) { return x.price - y.price; });
      if (unit) unit.textContent = '／本';
      var sub = $('#planSub'), list = $('#planRows');
      if (sub) sub.textContent = odd.length ? '大部分書的價格' : '每一本同一個價格';
      if (list) list.insertAdjacentHTML('afterbegin', odd.map(function (p) { return row(p.title.split('｜')[0], money(promoPrice(p.price)) + (p.format === 'series' ? '／冊' : '')); }).join(''));
    }
    if (from && bigP) { from.textContent = num(promoPrice(bigP)); oldBefore(from, bigP); }
    $$('[data-price-from]').forEach(function (el) { if (minP) el.textContent = (PRESALE ? '預計 ' : '') + money(promoPrice(minP)) + (same ? '' : ' 起'); });
    // 單本方案：有電子檔的話多一行「電子檔 NT$… 起・Portaly」
    // v53：上架前也算進去（紙本書的電子檔＋只出電子檔的書），前面加「預計」
    var ebPrices = SHOWN.filter(function (p) { return !isSoon(p) && typeof p.ebookPrice === 'number' && p.ebookPrice > 0 && (hasEbook(p) || notYet(p)); }).map(function (p) { return p.ebookPrice; })
      .concat(SHOWN.filter(function (p) { return p.format === 'pdf' && hasPrice(p) && !isSoon(p); }).map(function (p) { return p.price; }));
    var ebRow = $('#planEbookRow');
    if (ebRow) {
      if (HAS_PRINT && ebPrices.length) {
        var minE = Math.min.apply(null, ebPrices);
        $('.pr-v', ebRow).textContent = (PRESALE ? '預計 ' : '') + money(promoPrice(minE)) + ' 起・' + (HAS_PORTALY ? 'Portaly' : '蝦皮');
        ebRow.hidden = false;
      } else ebRow.parentNode.removeChild(ebRow);
    }
    var b = findItem('CS-JH-EN-B01');
    if (b && hasPrice(b)) {
      var now = $('#planBundleNow'), save = $('#planBundleSave'), rows = $('#planBundleRows');
      if (now) { now.textContent = num(promoPrice(b.price)); oldBefore(now, b.price); }
      // 套組卡片：列出兩本各自的價格和分開買的合計，省多少一眼看得出來（優惠期間都用折扣後的價格比）
      var parts = (b.includes || []).map(findItem).filter(Boolean), priced = parts.filter(hasPrice);
      var sum = priced.reduce(function (t, x) { return t + promoPrice(x.price); }, 0), full = parts.length > 0 && priced.length === parts.length;
      var bp = promoPrice(b.price);
      if (rows) {
        if (full) rows.innerHTML = parts.map(function (x) { return row(SHORT_NAME[x.sku] || x.title, money(promoPrice(x.price))); }).join('') + row(parts.length === 2 ? '兩本分開買' : '分開買合計', money(sum), 'is-sum');
        else rows.hidden = true;
      }
      if (save) { if (full && sum > bp) save.textContent = '省 ' + money(sum - bp); else save.hidden = true; }
    }
    var btn = $('#copyGroupText');
    if (btn) btn.addEventListener('click', function () { copyText(groupText(), '已複製揪團文案，直接貼到班級群組就可以了！'); });
    var ps = $('#printSignup');
    if (ps) ps.addEventListener('click', printSignup);
    $$('[data-print-signup]').forEach(function (el) { el.addEventListener('click', printSignup); });
    var bm = $('#bulkMail');
    if (bm) {
      bm.setAttribute('href', mailto('大量訂購洽詢', '你好，我想詢問大量訂購：\n\n書名和本數：\n收件地區或取貨門市：\n希望收到的日期：\n\n謝謝！'));
    }
    tuckFab($('#plans'));
    tuckFab($('.site-footer'));   // 手機：LINE 浮動按鈕到頁尾就收起來，不蓋住頁尾連結和「手機版／電腦版」切換
    // 電腦版三張卡片並排：上面的名稱／價格區用同一個高度，下面的分隔線和項目才會對齊
    var heads = $$('#plans .plan-head'), wide = window.matchMedia ? window.matchMedia('(min-width: 61.25em)') : null, ht = 0;
    function even() {
      heads.forEach(function (h) { h.style.minHeight = ''; });
      if (!wide || !wide.matches || heads.length < 2) return;
      var m = Math.max.apply(null, heads.map(function (h) { return h.offsetHeight; }));
      heads.forEach(function (h) { h.style.minHeight = m + 'px'; });
    }
    function later2() { clearTimeout(ht); ht = setTimeout(even, 80); }
    even();
    window.addEventListener('resize', later2);
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', later2);
  }

  /* ---------- 12. 常見問題 ---------- */
  function initFaq() {
    var list = $('#faqList');
    if (!list) return;
    var box = $('#faqSearch'), empty = $('#faqEmpty');
    $$('.faq-item', list).forEach(function (item, i) {
      var btn = $('.faq-q', item), ans = $('.faq-a', item);
      item._text = item.textContent.toLowerCase();
      ans.id = 'faq-a-' + (i + 1);
      btn.setAttribute('aria-controls', ans.id);
      function sync() {
        var open = item.classList.contains('is-open');
        btn.setAttribute('aria-expanded', String(open));
        ans.setAttribute('aria-hidden', String(!open));
        // 收起來的答案裡有按鈕和表單：收起時設成 inert，鍵盤不會跳進看不到的地方
        if (open) ans.removeAttribute('inert'); else ans.setAttribute('inert', '');
      }
      item._sync = sync;
      btn.addEventListener('click', function () { item.classList.toggle('is-open'); sync(); });
      sync();
    });
    list.classList.add('is-ready');
    $$('.faq-item[data-needs]', list).forEach(function (item) { if (item.hidden) item._needsOff = true; });

    // 依主題分頁：一次只顯示一類，搜尋時才把所有分類的結果一起列出來
    var groups = $$('.faq-group', list), tabs = $('#faqTabs'), active = groups[0], chips = [];
    function live(g) { return $$('.faq-item', g).filter(function (i) { return !i._needsOff; }); }
    if (tabs && groups.length > 1) {
      groups.forEach(function (g) {
        var n = live(g).length;
        if (!n) return;
        var label = g.getAttribute('data-tab') || ($('.faq-cat', g) || {}).textContent || '';
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'chip faq-tab';
        c.setAttribute('aria-controls', 'faqList');
        c.textContent = label;
        c._group = g;
        c.addEventListener('click', function () {
          active = g;
          if (box && box.value) box.value = '';
          render();
        });
        g._chip = c;
        chips.push(c);
        tabs.appendChild(c);
      });
      if (chips.length > 1) { tabs.hidden = false; list.classList.add('is-tabbed'); active = chips[0]._group; }
      else chips = [];
    }
    function render() {
      var q = box ? box.value.trim().toLowerCase() : '', shown = 0;
      $$('.faq-item', list).forEach(function (item) {
        if (item._needsOff) return;
        var hit = !q || (item._text || item.textContent.toLowerCase()).indexOf(q) !== -1;
        item.hidden = !hit;
        if (hit) shown++;
      });
      groups.forEach(function (g) {
        var any = $$('.faq-item', g).some(function (i) { return !i.hidden; });
        g.hidden = (q || !chips.length) ? !any : g !== active;
      });
      list.classList.toggle('is-search', !!q);
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(!q && c._group === active)); });
      if (empty) empty.hidden = shown > 0;
    }
    if (box) box.addEventListener('input', render);
    render();

    function openFromHash() {
      var h = location.hash || '';
      if (!/^#q-[a-z0-9-]+$/.test(h)) return;
      var item = document.getElementById(h.slice(1));
      if (!item || !item.classList.contains('faq-item') || item._needsOff) return;
      if (box) box.value = '';
      var g = item.closest('.faq-group');
      if (g && g._chip) active = g;
      render();
      item.classList.add('is-open');
      if (item._sync) item._sync();
      item.classList.remove('is-target'); void item.offsetWidth; item.classList.add('is-target');
      setTimeout(function () { item.classList.remove('is-target'); }, 2400);
      setTimeout(function () { item.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' }); }, 80);
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
    safe('勘誤回報', initReport);
  }

  /* 「發現錯字或有題目看不懂」的小表單：書名、頁碼、題號整理好，直接寄信或複製 */
  function initReport() {
    var box = $('#reportBox');
    if (!box) return;
    var books = SHOWN.filter(function (p) { return (p.format === 'print' || p.format === 'pdf') && !isSoon(p); });
    var TYPES = ['錯字或排版', '答案或解析有誤', '題目看不懂', '其他'];
    box.innerHTML =
      '<p class="er-title">勘誤／提問小表單</p>' +
      '<div class="er-grid">' +
        '<label class="er-f er-book"><span>書名</span><select id="erBook">' +
          books.map(function (p) { return '<option value="' + esc(p.sku) + '">' + esc(p.title) + '</option>'; }).join('') +
          // v50：系列每一冊分開列（寄出的主旨會寫到冊別）
          SERIES.filter(function (s) { return s.show !== false && !isSoon(s); }).map(function (s) {
            var pre = s.sku.slice(0, s.sku.lastIndexOf('-') + 1);
            return '<optgroup label="' + esc(s.title) + '">' + s.volumes.map(function (v) {
              return '<option value="' + esc(pre + v[0]) + '">' + esc(v[0] + '　' + v[1]) + '</option>';
            }).join('') + '</optgroup>';
          }).join('') +
          '<option value="">其他／不確定</option></select></label>' +
        '<label class="er-f"><span>頁碼</span><input id="erPage" type="text" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="例如 12"></label>' +
        '<label class="er-f"><span>題號（選填）</span><input id="erNo" type="text" maxlength="20" autocomplete="off" placeholder="例如 第 3 題"></label>' +
      '</div>' +
      '<fieldset class="er-type"><legend>類型</legend>' + TYPES.map(function (x, i) {
        return '<label><input type="radio" name="erType" value="' + esc(x) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(x) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<label class="er-f er-msg"><span>說明</span><textarea id="erMsg" rows="3" maxlength="800" placeholder="寫下看到的問題，或是哪一步看不懂"></textarea></label>' +
      '<div class="er-actions"><a class="btn btn-solid" href="#" id="erMail">用 Email 寄出</a><button class="btn btn-ghost" type="button" id="erCopy">複製內容</button></div>' +
      '<p class="er-note">可以在信裡附上那一頁的照片，確認會更快。</p>';
    box.hidden = false;
    var f = { book: $('#erBook', box), page: $('#erPage', box), no: $('#erNo', box), msg: $('#erMsg', box), mail: $('#erMail', box), copy: $('#erCopy', box) };
    function val() {
      var sku = f.book.value, p = sku ? findItem(sku) : null;
      var tp = $('input[name="erType"]:checked', box);
      return { p: p, page: f.page.value.trim(), no: f.no.value.trim(), type: tp ? tp.value : TYPES[0], msg: f.msg.value.trim() };
    }
    function text(v) {
      return ['【琢學堂｜' + (v.type === '題目看不懂' ? '題目提問' : '勘誤回報') + '】',
        '書名：' + (v.p ? '《' + v.p.title + '》（' + v.p.sku + '）' : '其他／不確定'),
        '頁碼：' + (v.page || '—'),
        '題號：' + (v.no || '—'),
        '類型：' + v.type,
        '說明：' + v.msg].join('\n');
    }
    function update() {
      var v = val();
      var subject = '【琢學堂】' + (v.type === '題目看不懂' ? '題目提問' : '勘誤回報') + '｜' + (v.p ? v.p.title : '其他') + (v.page ? ' p.' + v.page : '');
      f.mail.setAttribute('href', 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text(v) + '\n\n（可以附上照片）'));
    }
    function ready() {
      if (val().msg) return true;
      toast('先在「說明」寫一下看到的問題。');
      f.msg.focus();
      return false;
    }
    box.addEventListener('input', update);
    box.addEventListener('change', update);
    f.mail.addEventListener('click', function (e) { update(); if (!ready()) e.preventDefault(); });
    f.copy.addEventListener('click', function () { if (ready()) copyText(text(val()), '已複製，可以貼到 LINE 或蝦皮聊聊。'); });
    update();
  }

  /* ---------- 13. 進場動畫（溫和、可關閉） ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      els.forEach(function (el) { io.observe(el); });
      document.documentElement.classList.add('reveal-on');
    } catch (e) {
      document.documentElement.classList.remove('reveal-on');
    }
  }

  /* ---------- 14. 搜尋引擎結構化資料（自動依商品目錄產生） ---------- */
  function injectJsonLd() {
    var data = [{
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: '琢學堂｜CraftStudy',
      alternateName: 'CraftStudy',
      url: SITE_URL,
      email: EMAIL,
      logo: SITE_URL + 'logo.png',
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: EMAIL, areaServed: 'TW', availableLanguage: ['zh-Hant'] },
      sameAs: [channelUrl('shopee'), channelUrl('line'), HAS_PORTALY ? channelUrl('portaly') : ''].filter(Boolean),
      description: '專注編寫高結構、重素養、零廢話的台灣升學與課外自學原創教材。'
    }];
    var sellable = SHOWN.filter(function (p) { return forSale(p) && (hasPrice(p) || hasEbook(p)); });
    // 優惠期間給搜尋引擎的也是折扣後的價格，並寫明到哪一天；有電子檔的書多一個電子檔的價格
    function offer(n, url, extra) {
      var o = { '@type': 'Offer', priceCurrency: 'TWD', price: promoPrice(n), url: url || SITE_URL };
      if (promoOn()) o.priceValidUntil = new Date(PROMO.end).toISOString().slice(0, 10);
      for (var k in extra) o[k] = extra[k];
      return o;
    }
    if (sellable.length) {
      data.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '琢學堂 CraftStudy 教材目錄',
        itemListElement: sellable.map(function (p, i) {
          return {
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Product',
              name: p.title,
              sku: p.sku || p.code,
              description: p.points || '',
              // 有自己分享頁的書用那本書的書封圖（b/書號/og.png），其他用網站的分享圖
              image: hasSharePage(p) ? SITE_URL + 'b/' + String(p.sku).toLowerCase() + '/og.png' : SITE_URL + 'og-image.png',
              brand: { '@type': 'Brand', name: '琢學堂 CraftStudy' },
              offers: [].concat(
                hasPrice(p) ? [offer(p.price, productUrl(p), { availability: /預購/.test(p.status || '') ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock' })] : [],
                hasEbook(p) ? [offer(p.ebookPrice, isUrl(p.ebookUrl) ? p.ebookUrl.trim() : channelUrl('portaly'), { name: 'PDF 電子檔', availability: 'https://schema.org/InStock' })] : []
              )
            }
          };
        })
      });
    }
    var faqs = $$('#faqList .faq-item').filter(function (item) { return !item.hidden; }).map(function (item) {
      return { '@type': 'Question', name: $('.q', item).textContent.trim(), acceptedAnswer: { '@type': 'Answer', text: $('.faq-a p', item).textContent.trim() } };
    });
    if (faqs.length) data.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs });
    data.forEach(function (obj) {
      var s = document.createElement('script');
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }

  var PAGES_SRC = '__PAGESJS__';
  // 0 還沒下載｜1 下載中｜2 好了｜3 失敗（之後再叫一次 loadPages 會重試）
  var pagesLoad = { st: Object.keys(PAGES).length ? 2 : 0, q: [] };
  function pagesReady() { return pagesLoad.st === 2; }
  function loadPages(cb) {
    if (cb) pagesLoad.q.push(cb);
    if (pagesLoad.st === 2) { flushPages(true); return; }
    if (pagesLoad.st === 1) return;
    var have = read(function () { return SAMPLE_PAGES; }, null);
    if (have) { usePages(have); return; }
    pagesLoad.st = 1;
    var s = document.createElement('script');
    s.src = PAGES_SRC;
    s.async = true;
    s.onload = function () { var d = read(function () { return SAMPLE_PAGES; }, null); if (d) usePages(d); else failPages(s); };
    s.onerror = function () { failPages(s); };
    document.head.appendChild(s);
  }
  // 只等、不主動下載（下載由別的地方開始；失敗時也會通知，之後要等的話再登記一次）
  function onPages(fn) { if (pagesLoad.st === 2) safe('試閱頁', function () { fn(true); }); else pagesLoad.q.push(fn); }
  function usePages(d) {
    Object.keys(d).forEach(function (k) { PAGES[k] = d[k]; });
    pagesLoad.st = 2;
    flushPages(true);
  }
  function failPages(s) { pagesLoad.st = 3; if (s && s.parentNode) s.parentNode.removeChild(s); flushPages(false); }
  function flushPages(ok) { var q = pagesLoad.q; pagesLoad.q = []; q.forEach(function (f) { safe('載入試閱頁', function () { f(ok); }); }); }
  // v50：國中英文文法專題每一冊的試閱頁另外放 gpages.js，只有打開文法專題的試閱或冊別一覽時才下載（不在背景先抓）
  var GPAGES_SRC = '__GPAGESJS__';
  var gLoad = { st: 0, q: [] };
  function isGSku(sku) { return !!sku && (!!VOL_OF[sku] || SERIES.some(function (s) { return s.sku === sku; })); }
  function loadGPages(cb) {
    if (cb) gLoad.q.push(cb);
    if (gLoad.st === 2) { flushG(true); return; }
    if (gLoad.st === 1) return;
    var have = read(function () { return SAMPLE_PAGES_G; }, null);
    if (have) { useG(have); return; }
    gLoad.st = 1;
    var s = document.createElement('script');
    s.src = GPAGES_SRC;
    s.async = true;
    s.onload = function () { var d = read(function () { return SAMPLE_PAGES_G; }, null); if (d) useG(d); else failG(s); };
    s.onerror = function () { failG(s); };
    document.head.appendChild(s);
  }
  function useG(d) {
    Object.keys(d).forEach(function (k) { PAGES[k] = d[k]; });
    var n = read(function () { return SAMPLE_NOTICES_G; }, null) || {};
    Object.keys(n).forEach(function (k) { if (!NOTICES[k]) NOTICES[k] = n[k]; });
    gLoad.st = 2;
    flushG(true);
  }
  function failG(s) { gLoad.st = 3; if (s && s.parentNode) s.parentNode.removeChild(s); flushG(false); }
  function flushG(ok) { var q = gLoad.q; gLoad.q = []; q.forEach(function (f) { safe('載入文法專題試閱頁', function () { f(ok); }); }); }
  function loadPagesFor(sku, cb) { if (isGSku(sku)) loadGPages(cb); else loadPages(cb); }
  /* ---------- 20. 團購試算 ---------- */
  function initCalc() {
    var rowsEl = $('#calcRows');
    if (!rowsEl) return;
    var books = SHOWN.filter(function (p) { return p.format === 'print' && !isSoon(p); });
    var priced = books.filter(hasPrice);
    var calcBox = $('#calc');
    if (!priced.length) {
      // 沒有標價的書可以算：試算夾層和所有入口都藏起來
      if (calcBox) calcBox.hidden = true;
      $$('a[href="#calc"]').forEach(function (a) { (a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : a).hidden = true; });
      return;
    }
    var qty = {};
    priced.forEach(function (p) { qty[p.sku] = 0; });
    var unpriced = books.filter(function (p) { return !hasPrice(p); });
    rowsEl.innerHTML = priced.map(function (p) {
      var ok = true;
      return '<li class="calc-row' + (ok ? '' : ' is-off') + '">' +
        '<div class="calc-info"><b>' + esc(p.title) + '</b><span>' + (!ok ? '定價公布後就能試算' : promoOn()
          ? '<s class="calc-old"><span class="sr-only">原價</span>' + money(p.price) + '</s> ' + money(promoPrice(p.price)) + '／本'
          : money(p.price) + '／本') + '</span></div>' +
        (ok ? '<div class="stepper" role="group" aria-label="' + esc(p.title) + ' 本數">' +
          '<button type="button" data-step="-1" data-sku="' + esc(p.sku) + '" aria-label="減少一本">−</button>' +
          '<input type="number" inputmode="numeric" min="0" max="999" value="0" data-sku="' + esc(p.sku) + '" aria-label="本數" />' +
          '<button type="button" data-step="1" data-sku="' + esc(p.sku) + '" aria-label="增加一本">＋</button></div>' : '<span class="calc-tbd">—</span>') +
        '</li>';
    }).join('') + (unpriced.length ? '<li class="calc-off-note">' + unpriced.map(function (p) { return '《' + esc(p.title) + '》'; }).join('、') + (unpriced.every(notYet) ? '上架時才公布價格' : '的價格請見' +
      (channelUrl('shopee') ? '<a href="' + esc(channelUrl('shopee')) + '" target="_blank" rel="noopener noreferrer">蝦皮賣場</a>' : '蝦皮賣場')) + '，暫不列入試算。</li>' : '');
    var el = { fill: $('#calcFill'), next: $('#calcNext'), lines: $('#calcLines'), copy: $('#calcCopy'), mail: $('#calcMail') };
    // 優惠期間：進度條「10 本 9 折」改成「10 本送 1 本」，下面的說明寫清楚單價已經打折
    if (promoOn()) {
      var marks = $$('.calc-mark', calcBox);
      if (marks[1]) marks[1].innerHTML = '<i></i>10 本送 1 本';
      var note = $('.calc-note', calcBox);
      if (note) note.textContent = '試算已經用' + PROMO.name + '的價格（全面 ' + PROMO.zhe + '）計算，優惠到 ' + mdw(PROMO.end) + '；實際金額以下單頁面為準。';
    }
    function calc() {
      var n = 0, sub = 0, items = [];
      priced.forEach(function (p) { var q = qty[p.sku] || 0; if (q > 0) { n += q; sub += q * promoPrice(p.price); items.push({ p: p, q: q }); } });
      // 優惠期間單價已經打折（開幕 8 折比團購 9 折便宜），不再疊加 9 折；免運、主揪送 1 本照常
      var off = n >= 10 && !promoOn() ? Math.round(sub * 0.1) : 0;
      return { n: n, sub: sub, off: off, total: sub - off, avg: n ? Math.round((sub - off) / n) : 0, items: items, free: n >= 5, gift: n >= 10 };
    }
    function summaryText(r) {
      var lines = ['【琢學堂團購試算】'];
      r.items.forEach(function (x) { lines.push('・' + x.p.title + ' × ' + x.q + ' 本'); });
      lines.push('共 ' + r.n + ' 本，小計 ' + money(r.sub) + (promoOn() ? '（' + promoTagText() + '價）' : ''));
      if (r.off) lines.push('團購 9 折 −' + money(r.off));
      if (promoOn()) lines.push(PROMO.name + '到 ' + mdw(PROMO.end) + '，期間不另打團購 9 折');
      lines.push('運費：' + (r.free ? '免運' : '依超商運費計算'));
      lines.push('預估金額：' + money(r.total) + (r.gift ? '（主揪再送 1 本）' : ''));
      if (r.n > 1) lines.push('平均每本：約 ' + money(r.avg));
      return lines.join('\n');
    }
    function render() {
      var r = calc();
      el.fill.style.width = Math.min(100, r.n * 10) + '%';
      el.fill.classList.toggle('is-done', r.n >= 10);
      el.next.innerHTML = r.n === 0 ? '先選要買幾本。'
        : r.n < 5 ? '再 <b>' + (5 - r.n) + ' 本</b>就免運。'
        : r.n < 10 ? '已免運！再 <b>' + (10 - r.n) + ' 本</b>' + (promoOn() ? '主揪再送 1 本。' : '整單打 9 折，主揪再送 1 本。')
        : promoOn() ? '已達最高優惠：' + esc(promoTagText()) + '＋免運＋主揪送 1 本。' : '已達最高優惠：免運＋整單 9 折＋主揪送 1 本。';
      el.lines.innerHTML =
        '<div><dt>本數</dt><dd>' + r.n + ' 本</dd></div>' +
        '<div><dt>小計</dt><dd>' + money(r.sub) + '</dd></div>' +
        (promoOn()
          ? '<div><dt>' + esc(promoTagText()) + '</dt><dd>已算進單價</dd></div><div class="is-muted"><dt>團購 9 折</dt><dd>開幕期間不另打</dd></div>'
          : '<div' + (r.off ? '' : ' class="is-muted"') + '><dt>團購 9 折</dt><dd>' + (r.off ? '−' + money(r.off) : '滿 10 本') + '</dd></div>') +
        '<div' + (r.free ? '' : ' class="is-muted"') + '><dt>運費</dt><dd>' + (r.free ? '免運' : '滿 5 本免運') + '</dd></div>' +
        (r.gift ? '<div><dt>主揪贈書</dt><dd>＋1 本</dd></div>' : '') +
        '<div class="calc-total"><dt>預估金額</dt><dd>' + money(r.total) + '</dd></div>' +
        (r.n > 1 ? '<div class="calc-avg"><dt>平均每本</dt><dd>約 ' + money(r.avg) + '</dd></div>' : '');
      el.copy.disabled = r.n === 0;
      var body = r.n ? summaryText(r) + '\n\n取貨門市：\n聯絡人：' : '';
      el.mail.setAttribute('href', 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('【琢學堂】團購洽詢（' + r.n + ' 本）') + (body ? '&body=' + encodeURIComponent(body) : ''));
      el.mail.classList.toggle('is-disabled', r.n === 0);
      el.mail.setAttribute('aria-disabled', String(r.n === 0));
      $$('input[data-sku]', rowsEl).forEach(function (i) { if (document.activeElement !== i) i.value = qty[i.getAttribute('data-sku')]; });
      $$('[data-step="-1"]', rowsEl).forEach(function (b) { b.disabled = !qty[b.getAttribute('data-sku')]; });
    }
    rowsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-step]');
      if (!b) return;
      var k = b.getAttribute('data-sku');
      qty[k] = Math.max(0, Math.min(999, (qty[k] || 0) + (+b.getAttribute('data-step'))));
      render();
    });
    rowsEl.addEventListener('input', function (e) {
      var i = e.target.closest('input[data-sku]');
      if (!i) return;
      var v = parseInt(i.value, 10);
      qty[i.getAttribute('data-sku')] = isNaN(v) ? 0 : Math.max(0, Math.min(999, v));
      render();
    });
    rowsEl.addEventListener('focusout', function (e) { if (e.target.matches && e.target.matches('input[data-sku]')) render(); });
    el.copy.addEventListener('click', function () { var r = calc(); if (r.n) copyText(summaryText(r), '已複製團購清單，可以直接貼給同學或來信詢問。'); });
    el.mail.addEventListener('click', function (e) { if (calc().n === 0) { e.preventDefault(); toast('先選要買幾本，再寄信詢問。'); } });
    render();
  }

  function seg(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function easeIO(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function band(p, a, b, c, d) {
    if (p <= a || p >= d) return 0;
    if (p < b) return (p - a) / (b - a);
    if (p <= c) return 1;
    return 1 - (p - c) / (d - c);
  }
  // 只在元素出現在畫面時才跑的動畫迴圈
  function inViewLoop(el, fn) {
    var on = false, raf = 0;
    function tick(now) { raf = 0; if (!on) return; fn(now); raf = requestAnimationFrame(tick); }
    if (!HAS_IO) { on = true; raf = requestAnimationFrame(tick); return; }
    new IntersectionObserver(function (es) {
      on = es[0].isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(tick);
    }, { rootMargin: '120px 0px' }).observe(el);
  }

  /* ---------- 22. 首頁書牆（v39）：書封排成幾排，慢慢上下捲動 ----------
     - 現在可以買的書排在每一排最上面，後面接出版預告；點可以買的書打開試閱，點籌備中的書跳到那一類的出版預告
     - 滑鼠移到書上、按右下角的暫停鈕（鍵盤也按得到），都會停下來；不在畫面上時也停（省電）
     - 有開「減少動態效果」的人看到的是不動的書牆 */
  function initWall() {
    var wall = $('#heroWall'), box = $('#heroWallCols'), btn = $('#wallPause');
    if (!wall || !box) return;
    var ready = SHOWN.filter(function (p) { return !isSoon(p) && (PREVIEW_ON ? canPreview(p) : true) && (p.format === 'print' || p.format === 'pdf' || isSeries(p)); });   // v53：電子檔也放；12/28 不開試閱時不看有沒有試閱頁
    var soon = SHOWN.filter(function (p) { return isSoon(p) && p.format !== 'bundle' && p.format !== 'merch'; });
    var all = ready.concat(soon);
    if (!all.length) { wall.hidden = true; return; }
    var GAP = 16, SPEED = [19, 15, 21];   // 每秒移動幾 px：每排速度不一樣，看起來比較自然
    var nCols = 0, lastCw = 0;
    // 書封一直在動，鍵盤停上去會看不到，所以不放進 Tab 順序（整個書牆對讀屏是隱藏的；同樣的書在下面的書目都有）
    function item(p) {
      var inner = '<span class="wb-in">' + miniBook(p) + '</span>';
      if (!isSoon(p) && !PREVIEW_ON) {
        return '<a class="wb" href="#catalog" tabindex="-1" data-go-book="' + esc(p.sku) + '">' + inner + '<span class="wb-hint">看這本書</span></a>';
      }
      if (!isSoon(p)) {
        return '<button class="wb" type="button" tabindex="-1" data-preview="' + esc(p.sku) + '">' + inner + '<span class="wb-hint">試閱 3 頁</span></button>';
      }
      return '<a class="wb is-soon" href="#catalog" tabindex="-1" data-goto-cat="' + esc(p.category) + '">' + inner +
        '<span class="wb-tag">籌備中</span><span class="wb-hint">看出版預告</span></a>';
    }
    function build() {
      var w = wall.clientWidth;
      if (!w) return;   // 手機、平板版這一塊是藏起來的
      var n = (w - GAP * 2) / 3 >= 118 ? 3 : 2;
      var cw = Math.min(150, Math.floor((w - GAP * (n - 1)) / n));
      wall.style.setProperty('--cw', cw + 'px');
      wall.style.setProperty('--s', (cw / 186).toFixed(4));
      wall.style.setProperty('--wg', GAP + 'px');
      var rebuilt = false;
      if (n !== nCols) {
        nCols = n; rebuilt = true;
        var cols = [];
        for (var k = 0; k < n; k++) cols.push([]);
        all.forEach(function (p, i) { cols[i % n].push(p); });
        // 每排放兩組一模一樣的書，捲完一組剛好接上第二組，看起來沒有盡頭
        box.innerHTML = cols.map(function (list, k) {
          return '<div class="wall-col ' + (k % 2 ? 'is-down' : 'is-up') + '"><div class="wall-track">' +
            list.map(item).join('') + list.map(item).join('') +
            '</div></div>';
        }).join('');
        box.style.gridTemplateColumns = 'repeat(' + n + ', var(--cw))';
        paintLogos(box);
      }
      if (!rebuilt && cw === lastCw) return;
      lastCw = cw;
      // 動畫時間＝一組書的高度 ÷ 速度（書變大變小時速度不變）。
      // 一開始每排第一本書都在淡出區下面一點、三排高低錯開；捲動是循環的，用負的延遲讓動畫從那個位置開始
      var h = cw * 297 / 210, P0 = Math.round(h * 0.22), offs = [P0, P0 + Math.round(h * 0.46), P0 + Math.round(h * 0.17)];
      $$('.wall-col', box).forEach(function (col, k) {
        var setH = ($$('.wb', col).length / 2) * (h + GAP), dur = setH / SPEED[k % SPEED.length];
        var P = offs[k % offs.length] % setH, up = col.classList.contains('is-up');
        var phase = up ? (setH - P) / setH : P / setH;
        col.style.setProperty('--dur', dur.toFixed(2) + 's');
        col.style.setProperty('--delay', (-phase * dur).toFixed(2) + 's');
        col.style.setProperty('--y0', (P - setH).toFixed(1) + 'px');   // 不動的書牆（減少動態效果）就停在這個位置
      });
    }
    build();
    if (window.ResizeObserver) new ResizeObserver(function () { build(); }).observe(wall);
    else window.addEventListener('resize', build);
    if (btn && !RM) {
      btn.hidden = false;
      btn.title = '暫停捲動';
      btn.addEventListener('click', function () {
        var on = !wall.classList.contains('is-paused');
        wall.classList.toggle('is-paused', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.title = on ? '繼續捲動' : '暫停捲動';
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { wall.classList.toggle('is-off', !es[0].isIntersecting); }).observe(wall);
    }
  }

  /* ---------- 23. 翻開來看：3D 書（進入畫面時自動打開一次，之後用按鈕、點書或滑動翻頁） ---------- */
  function initInside() {
    // v27：可以選書。先看到那一本的封面（和書目一樣的書封），翻開是扉頁和 3 頁試閱，右邊大大寫著書名
    var sec = $('#inside'), book = $('#openBook'), stage = $('#insideStage');
    if (!sec || !book || !stage) return;
    var BOOKS = SHOWN.filter(function (p) { return (p.format === 'print' || p.paperPrice) && !isSoon(p) && canPreview(p) && pageCount(p.sku) >= 3; });
    if (!BOOKS.length) { sec.hidden = true; return; }
    var SHORT = SHORT_NAME;
    var body = $('.ob-body', book), shadow = $('.ob-shadow', book), stackL = $('.ob-stack-l', book), base = $('.ob-base', book), spine = $('.ob-spine', book);
    var L = 2, GAP = 1.5, DUR = 860, STAGGER = 150, SHEET = 520, COVER = 186;
    var EASE = 'cubic-bezier(.55,.06,.25,1)', EASE_OUT = 'cubic-bezier(.2,.7,.3,1)';
    var CAN_ANIM = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
    var el = { pick: $('#insidePick'), meta: $('#insideMeta'), title: $('#insideBook'), desc: $('#insideDesc'), now: $('#insideNow'),
      dots: $('#insideDots'), prev: $('#insidePrev'), next: $('#insideNext'), pv: $('#insidePreview') };
    var nextLabel = el.next ? $('span', el.next) : null;
    var W = 300, target = 0, cur = 0, peekAnim = null, swapT = 0;
    function mk(cls, parent) { var x = document.createElement('i'); x.className = cls; x.setAttribute('aria-hidden', 'true'); parent.appendChild(x); return x; }
    // 每一面放內容的容器（換書時只換裡面，翻頁的明暗層保留）
    var slot = {};
    $$('[data-page]', book).forEach(function (f) { var d = document.createElement('div'); d.className = 'ob-pc'; f.appendChild(d); slot[f.getAttribute('data-page')] = d; });
    function zc(i) { return (L - i) * GAP; }
    function zt(i) { return (i + 1) * GAP; }
    var leaves = [];
    for (var n = 0; n < L; n++) {
      var lel = $('[data-leaf="' + n + '"]', book), front = $('.ob-front', lel), back = $('.ob-back', lel);
      var lf = { i: n, el: lel, front: front, back: back, fs: mk('ob-shade', front), bs: mk('ob-shade', back),
        cr: mk('ob-cast ob-cast-r', body), cl: n > 0 ? mk('ob-cast ob-cast-l', body) : null, t: 0, anims: null, from: 0, to: 0, goal: 0, hv: 0, ht: 0 };
      lf.cr.style.transform = 'translateZ(' + ((n + 1 < L ? zc(n + 1) : 0) + GAP / 2) + 'px)';
      if (lf.cl) lf.cl.style.transform = 'translateZ(' + (zt(n - 1) + GAP / 2) + 'px)';
      leaves.push(lf);
    }

    // ── 內容 ──
    function specOf(p) { var r = (p.facts || []).filter(function (x) { return x[0] === '規格'; })[0]; return r ? r[1] : (p.spec || ''); }
    function sheetHTML(pg, no) {
      // 整頁圖片的試閱頁（pg.img）：直接放滿整頁
      if (pg.img) return '<div class="ob-sheet is-img"><img src="' + esc(pg.img) + '" alt="' + esc(pg.alt || pg.run || '') + '" width="1040" height="1471" decoding="async" draggable="false" /></div>';
      return '<div class="ob-sheet"><div class="obs-run"><b>琢學堂｜CraftStudy</b><span>' + esc(pg.run || '') + '</span></div>' +
        '<div class="obs-body">' + (pg.html || '') + '</div><div class="obs-foot"><span>CRAFTSTUDY</span><span>' + pad2(no) + '</span></div></div>';
    }
    function titleHTML(p) {
      var c = p.cover || {}, lines = (c.lines && c.lines.length ? c.lines : [p.title]).map(esc).join('<br>'), spec = specOf(p);
      return '<div class="ob-sheet ob-tp"><p class="tp-k">' + esc(c.en || 'CraftStudy') + '</p><p class="tp-t">' + lines + '</p><i class="tp-rule"></i>' +
        '<p class="tp-s">' + esc([p.stageLabel, p.subject].filter(Boolean).join('・')) + '</p>' +
        '<div class="tp-foot"><div class="tp-logo" data-logo></div><p>琢學堂｜CraftStudy</p><p class="tp-sku">NO. ' + esc(p.sku) + (spec ? '・' + esc(spec) : '') + '</p></div></div>';
    }
    // 頁尾不切半行：放不下的那一列／那一段和後面的內容收起來；最後如果只剩標題，標題也一起收
    var SPLIT = /^(TABLE|TBODY)$/, SPLIT_CLS = /(^|\s)(sp-scroll|sp-essay|sp-two)(\s|$)/;
    function topIn(n, root) { var y = 0; while (n && n !== root) { y += n.offsetTop; n = n.offsetParent; } return n === root ? y : -1; }
    var HEAD_CLS = /(^|\s)(sp-h|sp-block|sp-passage-head|sp-kicker|eh|qh)(\s|$)/;
    function isHead(n) { return /^(H[1-6]|THEAD)$/.test(n.tagName) || HEAD_CLS.test(n.className); }
    function shown(n) { return !n.classList.contains('ob-cut') && n.offsetHeight > 0; }
    function trim(body) {
      $$('.ob-cut', body).forEach(function (x) { x.classList.remove('ob-cut'); });
      var limit = body.clientHeight - 8, n = body, cut = null;
      while (!cut && n) {
        var into = null;
        for (var c = n.firstElementChild; c; c = c.nextElementSibling) {
          if (!shown(c)) continue;
          var top = topIn(c, body);
          if (top < 0 || top + c.offsetHeight <= limit) continue;
          if (top < limit && c.firstElementChild && (SPLIT.test(c.tagName) || SPLIT_CLS.test(c.className))) into = c; else cut = c;
          break;
        }
        if (!into) break;
        n = into;
      }
      if (!cut) return;
      for (var x = cut; x; x = x.nextElementSibling) x.classList.add('ob-cut');
      for (var par = cut.parentNode; par && par !== body; par = par.parentNode) {
        for (var y = par.nextElementSibling; y; y = y.nextElementSibling) y.classList.add('ob-cut');
      }
      // 容器裡只剩標題（或什麼都不剩）→ 整個容器收起來
      for (par = cut.parentNode; par && par !== body; par = par.parentNode) {
        var left = [].filter.call(par.children, shown);
        if (left.length && !left.every(isHead)) break;
        par.classList.add('ob-cut');
      }
      // 頁面最後一個看得到的東西是小標題 → 收起來（不要在頁尾留下孤單的標題）
      var kids = [].filter.call(body.children, shown);
      while (kids.length > 1 && isHead(kids[kids.length - 1])) kids.pop().classList.add('ob-cut');
    }
    function trimAll() { $$('.obs-body', book).forEach(trim); }
    // v46：試閱頁的內容等 pages.js 下載好才有。一開始停在封面看不到內頁，先放只有頁首的白紙，好了再換成內容
    var WAIT = '試閱頁載入中…', FAIL = '試閱頁沒有載入成功，可能是網路不太穩。<br>翻頁時會自動再試一次。';
    function waitHTML(p, k) {
      return '<div class="ob-sheet"><div class="obs-run"><b>琢學堂｜CraftStudy</b><span>' + esc((TABS[p.sku] || [])[k] || '') + '</span></div>' +
        '<div class="obs-body"><p class="obs-wait">' + WAIT + '</p></div><div class="obs-foot"><span>CRAFTSTUDY</span><span>' + pad2(k + 1) + '</span></div></div>';
    }
    function fillSheets(p) {
      var pages = PAGES[p.sku];
      for (var k = 0; k < 3; k++) slot[String(k + 1)].innerHTML = pages ? sheetHTML(pages[k], k + 1) : waitHTML(p, k);
    }
    function fill(p) {
      slot.cover.innerHTML = '<div class="ob-cv">' + miniBook(p) + '</div>';
      slot['0'].innerHTML = titleHTML(p);
      fillSheets(p);
      paintLogos(book);
      trimAll();
    }
    // 下載好了：把白紙換成內容。訪客還沒捲到這一區時先不排（排版要量每一頁的高度，手機上要花幾十毫秒），
    // 等快要看到、翻頁或換書時再排；沒成功：白紙上改寫提示，下一次下載成功再補
    var near = !HAS_IO, later = false;
    function realFill() { later = false; fillSheets(BOOKS[cur]); paintLogos(book); trimAll(); }
    function pagesIn(ok) {
      if (ok) { if (near) realFill(); else later = true; return; }
      $$('.obs-wait', book).forEach(function (x) { x.innerHTML = FAIL; });
      onPages(pagesIn);
    }
    if (!pagesReady()) onPages(pagesIn);
    // 快要看到這一區、翻頁、換書時：內容已經下載就排上去，還沒下載就馬上開始下載
    function needPages() {
      near = true;
      if (later) { realFill(); return; }
      if (pagesReady()) return;
      $$('.obs-wait', book).forEach(function (x) { x.textContent = WAIT; });
      loadPages();
    }
    function nowText() {
      var t = TABS[BOOKS[cur].sku] || [];
      if (target === 0) return '封面';
      if (target === 1) return '扉頁・' + (t[0] || '第 1 頁');
      return (t[1] || '第 2 頁') + '・' + (t[2] || '第 3 頁');
    }
    function texts(p) {
      el.meta.textContent = [[p.stageLabel, p.subject].filter(Boolean).join('・'), specOf(p)].filter(Boolean).join('｜');
      el.title.textContent = p.title;
      el.desc.textContent = p.points || '';
    }
    // 換書時下面的按鈕不要跳：標題和說明的高度先用四本裡最高的那本撐住
    var head = $('.ib-head', sec), infoBox = $('#insideInfo'), WIDE = window.matchMedia ? window.matchMedia('(min-width: 60em)') : null;
    function hold() {
      if (!head || !infoBox) return;
      [head, el.desc, infoBox].forEach(function (x) { x.style.minHeight = ''; });
      var mh = 0, md = 0, mi = 0;
      BOOKS.forEach(function (p) { texts(p); mh = Math.max(mh, head.offsetHeight); md = Math.max(md, el.desc.offsetHeight); mi = Math.max(mi, infoBox.offsetHeight); });
      texts(BOOKS[cur]);
      if (WIDE && WIDE.matches) infoBox.style.minHeight = mi + 'px';
      else { head.style.minHeight = mh + 'px'; el.desc.style.minHeight = md + 'px'; }
    }
    function info() {
      var p = BOOKS[cur];
      texts(p);
      if (el.pv) el.pv.setAttribute('data-preview', p.sku);
      $$('[data-book]', el.pick).forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === cur)); });
    }
    function ui() {
      el.now.textContent = nowText();
      $$('[data-turn]', el.dots).forEach(function (d) { d.setAttribute('aria-current', String(+d.getAttribute('data-turn') === target)); });
      if (el.prev) el.prev.disabled = target <= 0;
      if (nextLabel) nextLabel.textContent = target === 0 ? '翻開這本' : target >= L ? '回到封面' : '翻下一頁';
    }

    // ── 翻頁（同 v24 的做法） ──
    function smooth(x) { return x * x * (3 - 2 * x); }
    function frame(i, t) {
      var z = zc(i) + (zt(i) - zc(i)) * t + Math.sin(Math.PI * t) * W * 0.05;
      var f = { leaf: 'translateZ(' + z.toFixed(2) + 'px) rotateY(' + (-180 * t).toFixed(2) + 'deg)',
        fo: t < 0.5 ? 1 : 0, bo: t < 0.5 ? 0 : 1, fs: Math.min(1, t / 0.5), bs: Math.min(1, (1 - t) / 0.5),
        cr: t < 0.55 ? Math.sin(Math.PI * t / 0.55) * 0.9 : 0, cl: t > 0.45 ? Math.sin(Math.PI * (t - 0.45) / 0.55) * 0.9 : 0 };
      if (i === 0) {
        var e = smooth(t);
        f.body = 'translate3d(' + (W / 2 * e).toFixed(2) + 'px,0,0)';
        f.shadow = 'translateZ(-2px) scaleX(' + (0.5 + 0.5 * e).toFixed(4) + ')';
        f.stack = clamp((t - 0.55) / 0.45, 0, 1);
      }
      return f;
    }
    function setLeaf(lf, t) {
      var f = frame(lf.i, t);
      lf.el.style.transform = f.leaf;
      lf.front.style.opacity = f.fo; lf.back.style.opacity = f.bo;
      lf.fs.style.opacity = f.fs; lf.bs.style.opacity = f.bs;
      lf.cr.style.opacity = f.cr; if (lf.cl) lf.cl.style.opacity = f.cl;
      if (f.body) { body.style.transform = f.body; shadow.style.transform = f.shadow; if (stackL) stackL.style.opacity = f.stack; if (spine) spine.style.opacity = f.stack; }
    }
    function busy() { return !!peekAnim || leaves.some(function (lf) { return !!lf.anims; }); }
    function reveal() {
      leaves.forEach(function (lf) { lf.front.style.visibility = ''; lf.back.style.visibility = ''; });
      if (base) base.style.visibility = '';
    }
    function occlude() {
      if (busy() || (drag && drag.lf) || lifted()) return;
      leaves.forEach(function (lf) {
        var turned = lf.t === 1, top = turned ? lf.i === target - 1 : lf.i === target;
        lf.front.style.visibility = !turned && top ? '' : 'hidden';
        lf.back.style.visibility = turned && top ? '' : 'hidden';
      });
      if (base) base.style.visibility = target >= L ? '' : 'hidden';
    }
    function run(lf, a, b, dur, delay, easing) {
      if (lf.anims) { var old = lf.anims; lf.anims = null; old.forEach(function (x) { x.cancel(); }); }
      lf.goal = b;
      if (RM || !CAN_ANIM || a === b) { setLeaf(lf, b); lf.t = b; return; }
      reveal();
      var N = 14, keys = { leaf: [], fs: [], bs: [], cr: [], cl: [], body: [], shadow: [], stack: [] };
      for (var k = 0; k <= N; k++) {
        var f = frame(lf.i, a + (b - a) * k / N), off = k / N;
        keys.leaf.push({ offset: off, transform: f.leaf });
        keys.fs.push({ offset: off, opacity: f.fs }); keys.bs.push({ offset: off, opacity: f.bs });
        keys.cr.push({ offset: off, opacity: f.cr }); keys.cl.push({ offset: off, opacity: f.cl });
        if (f.body) { keys.body.push({ offset: off, transform: f.body }); keys.shadow.push({ offset: off, transform: f.shadow }); keys.stack.push({ offset: off, opacity: f.stack }); }
      }
      function faceKeys(v0, v1) {
        var oc = (0.5 - a) / (b - a);
        if (!(oc > 0 && oc < 1)) return [{ opacity: v0 }, { opacity: v0 }];
        return [{ offset: 0, opacity: v0 }, { offset: oc, opacity: v0 }, { offset: oc, opacity: v1 }, { offset: 1, opacity: v1 }];
      }
      var fa = frame(lf.i, a), fb = frame(lf.i, b);
      var opts = { duration: dur, delay: delay || 0, easing: easing || EASE, fill: 'both' };
      var list = [lf.el.animate(keys.leaf, opts), lf.front.animate(faceKeys(fa.fo, fb.fo), opts), lf.back.animate(faceKeys(fa.bo, fb.bo), opts),
        lf.fs.animate(keys.fs, opts), lf.bs.animate(keys.bs, opts), lf.cr.animate(keys.cr, opts)];
      if (lf.cl) list.push(lf.cl.animate(keys.cl, opts));
      if (lf.i === 0) {
        list.push(body.animate(keys.body, opts), shadow.animate(keys.shadow, opts));
        if (stackL) list.push(stackL.animate(keys.stack, opts));
        if (spine) list.push(spine.animate(keys.stack, opts));
      }
      lf.from = a; lf.to = b; lf.anims = list;
      stage.classList.add('is-moving');
      list[0].onfinish = function () { commit(lf, list); };
    }
    function commit(lf, list) {
      if (lf.anims !== list) return;
      var t = lf.goal;
      lf.anims = null;
      setLeaf(lf, t);
      list.forEach(function (x) { x.cancel(); });
      lf.t = t;
      if (!busy()) { stage.classList.remove('is-moving'); occlude(); hoverAgain(); }
    }
    // 封面微微翹起一下又放回去：提示「可以翻開」（只在第一次看到時做一次）
    function peek() {
      if (RM || !CAN_ANIM || target !== 0 || busy() || (drag && drag.lf) || hz || lifted()) return;
      var lf = leaves[0], N = 16, kl = [], ks = [];
      for (var k = 0; k <= N; k++) { var f = frame(0, 0.075 * Math.sin(Math.PI * k / N)); kl.push({ offset: k / N, transform: f.leaf }); ks.push({ offset: k / N, opacity: f.fs }); }
      reveal();
      var opts = { duration: 1300, easing: 'ease-in-out' };
      peekAnim = [lf.el.animate(kl, opts), lf.fs.animate(ks, opts)];
      peekAnim[0].onfinish = stopPeek;
    }
    function stopPeek() {
      if (!peekAnim) return;
      var a = peekAnim; peekAnim = null;
      a.forEach(function (x) { x.cancel(); });
      setLeaf(leaves[0], leaves[0].t + leaves[0].hv);
      occlude();
    }
    function navigate(goal) {
      if (stage.classList.contains('is-swap')) return;
      needPages();
      stopPeek();
      goal = clamp(goal, 0, L);
      if (goal !== target) { lastDir = goal > target ? 1 : -1; }
      target = goal;
      ui();
      hideHint();
      var fw = [], bw = [], from = {};
      leaves.forEach(function (lf) { from[lf.i] = lf.t + lf.hv; lf.hv = lf.ht = 0; });   // 滑鼠移上去翹起的頁角：從翹起的位置接著翻
      leaves.forEach(function (lf) {
        var want = lf.i < goal ? 1 : 0;
        if (lf.anims) {
          if (lf.goal !== want) { lf.anims.forEach(function (x) { x.reverse(); }); lf.goal = want; }
          return;
        }
        if (lf.t !== want) (want ? fw : bw).push(lf);
        else if (from[lf.i] !== lf.t) setLeaf(lf, lf.t);
      });
      fw.sort(function (p, q) { return p.i - q.i; }).forEach(function (lf, k) { run(lf, from[lf.i], 1, DUR, k * STAGGER); });
      bw.sort(function (p, q) { return q.i - p.i; }).forEach(function (lf, k) { run(lf, from[lf.i], 0, DUR, k * STAGGER); });
      occlude();
    }
    function next() { navigate(target >= L ? 0 : target + 1); }
    function prev() { if (target > 0) navigate(target - 1); }
    // 不繞回封面的版本：滑觸控板、按方向鍵、翻頁途中又點一下時用
    function step(d) { if (d > 0 ? target < L : target > 0) navigate(target + d); }

    // ── 換書：書淡出、換成新的一本（停在封面）、再淡入 ──
    function swap() {
      leaves.forEach(function (lf) { if (lf.anims) { var a = lf.anims; lf.anims = null; a.forEach(function (x) { x.cancel(); }); } lf.t = lf.goal = lf.hv = lf.ht = 0; setLeaf(lf, 0); });
      stage.classList.remove('is-moving');
      target = 0;
      fill(BOOKS[cur]);
      occlude();
      ui();
      stage.classList.remove('is-swap');
    }
    function pick(k) {
      if (k === cur || !BOOKS[k]) return;
      needPages();
      cur = k;
      info();
      stopPeek();
      hideHint();
      clearTimeout(swapT);
      if (RM || !CAN_ANIM) { swap(); return; }
      stage.classList.add('is-swap');
      swapT = setTimeout(swap, 210);
    }

    // ── 拖曳、點擊、滑鼠提示、觸控板、按鈕、鍵盤 ──
    var drag = null, skipClick = 0, lastDir = 0, ptr = null, lastPT = 'mouse';
    // 書實際在畫面上的位置：闔起來時是置中的封面；翻開後書背在正中間，左右各一頁
    function zoneAt(x, y) {
      var r = book.getBoundingClientRect(), pad = 14, w = r.width, mid = r.left + w / 2;
      if (!w || y < r.top - pad || y > r.bottom + pad) return '';
      if (target === 0) return x >= r.left - pad && x <= r.right + pad ? 'open' : '';
      if (x < mid - w - pad || x > mid + w + pad) return '';
      return x >= mid ? (target >= L ? 'end' : 'next') : 'prev';
    }

    // 滑鼠移到書上：游標變手指、那一頁的頁角輕輕翹起，下面寫要做什麼（手機沒有滑鼠，不顯示）
    var hint = document.createElement('span');
    hint.className = 'ob-hint';
    stage.appendChild(hint);
    var hz = '', hoverRaf = 0, hoverAt = 0;
    var CAN_HOVER = !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    function lifted() { return leaves.some(function (lf) { return lf.hv !== 0 || lf.ht !== 0; }); }
    function liftLeaf(z) {
      if (z === 'open' || z === 'next') return leaves[target] || null;
      if (z === 'prev') return leaves[target - 1] || null;
      return null;
    }
    function hoverTick(now) {
      var dt = Math.min(64, now - (hoverAt || now)), k = 1 - Math.exp(-dt / 70), more = false;
      hoverAt = now;
      leaves.forEach(function (lf) {
        if (lf.anims || lf.hv === lf.ht) return;
        lf.hv += (lf.ht - lf.hv) * k;
        if (Math.abs(lf.ht - lf.hv) < 0.0008) lf.hv = lf.ht; else more = true;
        setLeaf(lf, lf.t + lf.hv);
      });
      if (more) hoverRaf = requestAnimationFrame(hoverTick);
      else { hoverRaf = 0; hoverAt = 0; if (!lifted()) occlude(); }
    }
    function setLift(z) {
      if (RM) return;
      var on = liftLeaf(z);
      leaves.forEach(function (lf) { lf.ht = lf === on && !lf.anims ? (lf.t === 1 ? -0.035 : 0.04) : 0; });
      if (on) reveal();
      if (!hoverRaf && leaves.some(function (lf) { return lf.hv !== lf.ht; })) hoverRaf = requestAnimationFrame(hoverTick);
    }
    var HINT = { open: '翻開這本', next: '翻下一頁 →', prev: '← 上一頁', end: '回到封面' };
    function showHint(z) {
      if (z === hz) return;
      hz = z;
      stage.setAttribute('data-zone', z);
      setLift(z);
      if (!z) { hint.classList.remove('is-on'); return; }
      var r = book.getBoundingClientRect(), sr = stage.getBoundingClientRect(), w = r.width, mid = r.left + w / 2;
      var cx = z === 'open' ? mid : z === 'prev' ? mid - w / 2 : mid + w / 2;
      hint.textContent = z === 'prev' && target === 1 ? '← 回到封面' : HINT[z];
      hint.style.left = Math.round(cx - sr.left) + 'px';
      hint.style.top = Math.round(r.bottom - sr.top + 16) + 'px';
      hint.classList.add('is-on');
    }
    function hideHint() {
      if (!hz && !lifted()) return;
      hz = '';
      stage.setAttribute('data-zone', '');
      hint.classList.remove('is-on');
      setLift('');
    }
    function hoverAgain() { if (ptr && CAN_HOVER && !drag && !busy() && !stage.classList.contains('is-swap')) showHint(zoneAt(ptr.x, ptr.y)); }
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || !CAN_HOVER) return;
      ptr = { x: e.clientX, y: e.clientY };
      if (drag || busy() || stage.classList.contains('is-swap')) return;
      showHint(zoneAt(e.clientX, e.clientY));
    });
    stage.addEventListener('pointerleave', function () { ptr = null; hideHint(); });

    stage.addEventListener('pointerdown', function (e) {
      lastPT = e.pointerType || 'mouse';
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lf: null, dir: 0, p: 0, lx: e.clientX, lt: performance.now(), vx: 0 };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.lf) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        stopPeek();
        if (Math.abs(dy) >= Math.abs(dx) || busy() || stage.classList.contains('is-swap')) { drag = null; return; }
        var dir = dx < 0 ? 1 : -1;
        if ((dir > 0 && target >= L) || (dir < 0 && target <= 0)) { drag = null; return; }
        hideHint();
        leaves.forEach(function (lf) { if (lf.hv) { lf.hv = lf.ht = 0; setLeaf(lf, lf.t); } });
        drag.lf = leaves[dir > 0 ? target : target - 1];
        drag.dir = dir;
        needPages();
        reveal();
        try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        stage.classList.add('is-dragging');
      }
      var now = performance.now();
      drag.vx = (e.clientX - drag.lx) / Math.max(8, now - drag.lt);
      drag.lx = e.clientX; drag.lt = now;
      drag.p = clamp(-dx * drag.dir / (W * 1.15), 0, 1);
      setLeaf(drag.lf, drag.dir > 0 ? drag.p : 1 - drag.p);
    });
    function endDrag(e, cancelled) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      if (!d.lf) return;
      skipClick = performance.now() + 450;
      stage.classList.remove('is-dragging');
      var flick = -d.vx * d.dir > 0.45;
      var done = !cancelled && (d.p > 0.33 || flick);
      var tNow = d.dir > 0 ? d.p : 1 - d.p, goalT = (d.dir > 0) === done ? 1 : 0;
      if (done) { lastDir = d.dir; target = d.dir > 0 ? d.lf.i + 1 : d.lf.i; ui(); }
      run(d.lf, tNow, goalT, clamp(Math.abs(goalT - tNow) * DUR * 0.9, 200, DUR), 0, EASE_OUT);
      if (!d.lf.anims) { occlude(); hoverAgain(); }
    }
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });
    stage.addEventListener('pointerup', function (e) { endDrag(e, false); });
    stage.addEventListener('pointercancel', function (e) { endDrag(e, true); });
    // 點書：
    // ・滑鼠雙擊只算一次（第二下不再翻）；手機快速點兩下還是翻兩次
    // ・翻頁途中又點一下：照剛剛的方向繼續翻，不會倒回去（剛翻開時封面會往右移，原本點的地方會變成左頁）
    // ・平常：點右頁翻下一頁、點左頁回上一頁；點到書外面的空白不翻
    stage.addEventListener('click', function (e) {
      if (performance.now() < skipClick || stage.classList.contains('is-swap') || (e.detail > 1 && lastPT === 'mouse')) return;
      if (busy() && lastDir) { step(lastDir); return; }
      var z = zoneAt(e.clientX, e.clientY);
      if (z === 'prev') prev();
      else if (z) next();
    });

    // 觸控板兩指左右滑：一次滑動翻一頁；也擋掉瀏覽器「上一頁」的手勢
    var wheelSum = 0, wheelHold = false, wheelT = 0;
    stage.addEventListener('wheel', function (e) {
      var dx = e.deltaX * (e.deltaMode === 1 ? 16 : 1), dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (e.ctrlKey || Math.abs(dx) <= Math.abs(dy)) return;
      e.preventDefault();
      clearTimeout(wheelT);
      wheelT = setTimeout(function () { wheelSum = 0; wheelHold = false; }, 220);
      if (wheelHold || stage.classList.contains('is-swap') || drag) return;
      wheelSum += dx;
      if (Math.abs(wheelSum) < 40) return;
      wheelHold = true;
      hideHint();
      step(wheelSum > 0 ? 1 : -1);
      wheelSum = 0;
    }, { passive: false });

    if (el.prev) el.prev.addEventListener('click', prev);
    if (el.next) el.next.addEventListener('click', next);
    var STEPS = ['封面', '扉頁和第 1 頁', '第 2、3 頁'];
    el.dots.innerHTML = STEPS.map(function (s, k) { return '<button type="button" data-turn="' + k + '" aria-label="' + s + '"></button>'; }).join('');
    el.dots.addEventListener('click', function (e) { var b = e.target.closest('[data-turn]'); if (b) navigate(+b.getAttribute('data-turn')); });
    // 左右方向鍵：這一區在畫面上、沒有在打字、沒有開著其他視窗時都可以翻
    var inView = false;
    if (HAS_IO) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.5 }).observe(stage);
    document.addEventListener('keydown', function (e) {
      if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var a = document.activeElement, inSec = a && sec.contains(a);
      if (!inSec && (!inView || (a && a !== document.body && a !== document.documentElement))) return;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      if (document.body.classList.contains('is-locked')) return;
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    });
    el.pick.innerHTML = BOOKS.map(function (p, k) {
      return '<button class="ib-book" type="button" data-book="' + k + '" aria-pressed="' + (k === cur) + '">' +
        '<span class="ib-cv">' + miniBook(p) + '</span><span class="ib-name">' + esc(SHORT[p.sku] || p.title) + '</span>' +
        '<span class="sr-only">：《' + esc(p.title) + '》</span></button>';
    }).join('');
    el.pick.hidden = BOOKS.length < 2;
    paintLogos(el.pick);
    el.pick.addEventListener('click', function (e) { var b = e.target.closest('[data-book]'); if (b) pick(+b.getAttribute('data-book')); });

    function layout() {
      stopPeek();
      hideHint();
      if (hoverRaf) { cancelAnimationFrame(hoverRaf); hoverRaf = 0; hoverAt = 0; }
      leaves.forEach(function (lf) { lf.hv = lf.ht = 0; });
      var sw = stage.clientWidth, sh = stage.clientHeight || 420;
      W = Math.max(130, Math.floor(Math.min(340, (sw - 24) / 2.08, (sh - 44) / 1.414)));
      book.style.setProperty('--bw', W + 'px');
      book.style.setProperty('--k', (W / SHEET).toFixed(4));
      book.style.setProperty('--kc', (W / COVER).toFixed(4));
      leaves.forEach(function (lf) {
        if (lf.anims) lf.anims.forEach(function (x) { x.finish(); });
        else setLeaf(lf, lf.t);
      });
      occlude();
    }
    var rt = 0, ft = 0;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layout(); hold(); }, 80); });
    fill(BOOKS[cur]);
    info();
    layout();
    ui();
    hold();
    book.classList.add('is-ready');
    // 字型載入後字寬會變：重新排一次頁尾和標題高度
    if (document.fonts) {
      var refit = function () { clearTimeout(ft); ft = setTimeout(function () { trimAll(); hold(); }, 60); };
      if (document.fonts.ready && document.fonts.status !== 'loaded') document.fonts.ready.then(refit);
      if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refit);
    }
    tuckFab($('.inside-ctrl', sec));
    // 捲到離這一區還有一段距離時就先下載試閱頁，翻開時內容已經在了
    if (HAS_IO && !pagesReady()) {
      var near = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { near.disconnect(); needPages(); }
      }, { rootMargin: '0px 0px 900px 0px' });
      near.observe(stage);
    }
    // 第一次看到這一區：停在封面，封面微微翹一下提示可以翻開
    if (HAS_IO && !RM) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); setTimeout(peek, 600); }
      }, { threshold: 0.5 });
      io.observe(stage);
    }
  }

  /* ---------- 24. 數字跳動 ---------- */
  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length || RM || !HAS_IO) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.getAttribute('data-count'), start = performance.now(), dur = 1300 + Math.min(to, 400) * 1.5;
        (function step(now) {
          var t = Math.min(1, (now - start) / dur), e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          el.textContent = String(Math.round(to * e));
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { n.textContent = '0'; io.observe(n); });
  }

  /* ---------- 25. 關於琢學堂：文字隨捲動逐字點亮 ---------- */
  function initStatement() {
    var el = $('#statement');
    if (!el || RM) return;
    var text = el.textContent.trim();
    el.innerHTML = '<span class="sr-only">' + esc(text) + '</span><span aria-hidden="true">' +
      Array.from(text).map(function (ch) { return '<span class="ch">' + esc(ch) + '</span>'; }).join('') + '</span>';
    el.classList.add('is-split');
    var chs = $$('.ch', el), n = chs.length, lit = 0, lastY = -1;
    inViewLoop(el, function () {
      var y = window.scrollY || 0;
      if (y === lastY) return;
      lastY = y;
      var r = el.getBoundingClientRect(), vh = innerHeight;
      var p = clamp((vh * 0.78 - r.top) / (r.height + vh * 0.3), 0, 1);
      var k = Math.round(p * n);
      if (k > lit) for (var i = lit; i < k; i++) chs[i].classList.add('on');
      else if (k < lit) for (var j = k; j < lit; j++) chs[j].classList.remove('on');
      lit = k;
    });
  }

  /* ---------- 26. 書封 3D 傾斜＋反光（滑鼠） ---------- */
  function initTilt() {
    if (RM || !FINE) return;
    var SEL = '.card-cover, [data-cta-book], #ctaBook';
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest ? e.target.closest(SEL) : null;
      if (!c) return;
      var bk = $('.mini-book', c);
      if (!bk) return;
      var r = c.getBoundingClientRect();
      var x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5, y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
      bk.classList.add('is-tilt');
      bk.style.transform = 'perspective(760px) rotateY(' + (x * 18).toFixed(2) + 'deg) rotateX(' + (-y * 14).toFixed(2) + 'deg) translateZ(14px)';
      bk.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
      bk.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var c = e.target.closest ? e.target.closest(SEL) : null;
      if (!c || (e.relatedTarget && c.contains(e.relatedTarget))) return;
      var bk = $('.mini-book', c);
      if (bk) { bk.classList.remove('is-tilt'); bk.style.transform = ''; }
    });
  }

  /* ---------- 收起來的內容（夾層）：關於琢學堂、會考怎麼考、團購試算 ---------- */
  // 主畫面不放這三塊；點對應的連結（#about、#cap、#calc，舊連結 #standards 也可以）才從側邊（手機從下方）打開
  /* ---------- v50 國中英文文法專題｜冊別一覽（夾層 #grammar） ----------
     第一次打開時才排內容：價格、上架通知、每一冊都有的單元、找文法（搜尋）、分類、每一冊一列（試閱 3 頁） */
  var GCATS = ['時態', '動詞用法', '句型', '詞類'];
  // 家長常用的簡稱：搜尋時換成冊名裡的字
  var GALIAS = { '關代': '關係代名詞', '現在式': '現在簡單式', '過去式': '過去簡單式', '被動式': '被動語態', '進行': '進行式', '命令句': '祈使句', '假設句': '條件句' };   // v51：命令句＝祈使句（G28）、假設句→條件句（G26）
  function gNorm(s) { return String(s || '').toLowerCase().replace(/[\s・、，,／/＋+…．.\-–—_()（）?？!！'’"「」《》:：;；]/g, ''); }
  var seriesDone = false;
  function renderSeries() {
    var box = $('#seriesBody'), s = SERIES[0];
    if (seriesDone || !box) return;
    seriesDone = true;
    if (!s) { box.innerHTML = '<p class="gs-note">冊別一覽暫時讀取不到，請稍後再試。</p>'; return; }
    var pre = s.sku.slice(0, s.sku.lastIndexOf('-') + 1);
    var spec = (factRows(s).filter(function (r) { return r[0] === '規格'; })[0] || [])[1] || '';
    var fit = (factRows(s).filter(function (r) { return r[0] === '適用'; })[0] || [])[1] || '';
    var cats = GCATS.filter(function (c) { return s.volumes.some(function (v) { return v[4] === c; }); });
    var FLOW = ['學前診斷', '核心句型', '用法詳解', '辨析與轉換', '基礎演練', '進階演練', '克漏字・閱讀', '逐題詳解'];
    box.innerHTML =
      '<div class="gs-top">' +
        '<div class="gs-info">' +
          '<p class="gs-tags"><span class="gs-tag is-status">' + esc(s.status || '') + '</span>' + (fit ? '<span class="gs-tag">' + esc(fit.split('・')[0]) + '</span>' : '') + '</p>' +
          '<p class="gs-price">' + priceHTML(s) + '</p>' +
          (spec ? '<p class="gs-spec">' + esc(spec) + '</p>' : '') +
        '</div>' +
        '<div class="gs-acts">' +
          '<a class="btn btn-solid" href="#" data-buy="' + esc(s.sku) + '" target="_blank" rel="noopener noreferrer">' + esc(buyText(s)) + ICON_ARROW + '</a>' +
          (canPreview(s) ? '<button class="btn btn-ghost" type="button" data-preview="' + esc(s.sku) + '">免費試閱 3 頁</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="gs-flow"><p class="gs-cap">每一冊都有</p><ol>' + FLOW.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' +
      '<p class="gs-check"><span>不知道從哪一冊開始？免費的文法健檢會列出要先補的文法和對應的冊別。</span><a class="btn btn-ghost" href="/free/#grammar-check">做文法健檢</a></p>' +
      '<div class="gs-tools">' +
        '<label class="gs-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>' +
          '<span class="sr-only">找文法</span><input type="search" id="gsSearch" placeholder="找文法：例如 完成式、被動、比較級" autocomplete="off" enterkeyhint="search" /></label>' +
        '<div class="gs-cats" role="group" aria-label="依類別篩選">' +
          ['全部'].concat(cats).map(function (c, i) { return '<button class="gs-cat" type="button" data-gcat="' + (i ? esc(c) : '') + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>'; }).join('') +
        '</div>' +
      '</div>' +
      '<p class="gs-count" id="gsCount" role="status"></p>' +
      '<ul class="gs-list" id="gsList">' + s.volumes.map(function (v) {
        var sku = pre + v[0], pv = canPreview(findItem(sku));
        return '<li class="gv" data-gcat="' + esc(v[4] || '') + '" data-q="' + esc(gNorm(v.join(' '))) + '">' +
          '<div class="gv-main">' +
            '<p class="gv-top"><span class="gv-code">' + esc(v[0]) + '</span>' + (v[4] ? '<span class="gv-cat">' + esc(v[4]) + '</span>' : '') + (v[3] ? '<span class="gv-grade">' + esc(v[3]) + '</span>' : '') + '</p>' +
            '<h3 class="gv-t">' + esc(v[1]) + '</h3>' +
            (v[2] ? '<p class="gv-k" lang="en">' + esc(v[2]) + '</p>' : '') +
            (v[5] && gNorm(v[5]) !== gNorm(v[2]) ? '<p class="gv-u">' + esc(v[5]) + '</p>' : '') +   // 和關鍵字一樣（例如 G01）就不重複
          '</div>' +
          '<div class="gv-acts">' +
            (pv ? '<button class="gv-pv" type="button" data-preview="' + esc(sku) + '" aria-label="試閱 3 頁：' + esc(v[0] + ' ' + v[1]) + '">試閱 3 頁</button>' : '') +
            (v[6] ? '<a class="gv-buy" href="#" data-buy="' + esc(sku) + '" target="_blank" rel="noopener noreferrer" aria-label="到蝦皮購買：' + esc(v[0] + ' ' + v[1]) + '">蝦皮購買</a>'
                  : '<span class="gv-soon">即將上架</span>') +
          '</div>' +
        '</li>';
      }).join('') + '</ul>' +
      '<div class="gs-empty" id="gsEmpty" hidden><p class="gs-et">還沒有這個文法的冊別</p>' +
        '<p>想要哪一個文法，' + (lineReady() ? '加官方 LINE 告訴我們' : '來信告訴我們') + '，我們會排進之後的冊別。</p>' +
        '<a class="btn btn-ghost" href="#" data-channel="line" data-alt="來信告訴我們" data-alt-subject="文法專題想要的文法" target="_blank" rel="noopener noreferrer">加官方 LINE 告訴我們</a></div>' +
      '<p class="gs-note">書上不寫出版社和課次，依 108 課綱編寫，各版本都能用；看學校這次段考範圍有哪些文法，挑對應的冊就好。</p>';
    bindLinks(box);
    var input = $('#gsSearch', box), list = $('#gsList', box), rows = $$('.gv', list), count = $('#gsCount', box), empty = $('#gsEmpty', box);
    var cat = '';
    function apply() {
      var q = gNorm(input.value);
      Object.keys(GALIAS).forEach(function (k) { if (q === gNorm(k)) q = gNorm(GALIAS[k]); });
      var n = 0;
      rows.forEach(function (li) {
        var on = (!cat || li.getAttribute('data-gcat') === cat) && (!q || li.getAttribute('data-q').indexOf(q) >= 0);
        li.hidden = !on;
        if (on) n++;
      });
      empty.hidden = n > 0;
      list.hidden = n === 0;
      // 有篩選或搜尋時才說「顯示幾冊」（讀屏也會念）；全部都顯示時不寫
      count.textContent = (cat || q) ? (n ? '顯示 ' + n + ' 冊' + (cat ? '（' + cat + '）' : '') : '') : '';
    }
    input.addEventListener('input', apply);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); input.blur(); } });
    $('.gs-cats', box).addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-gcat]') : null;
      if (!b) return;
      cat = b.getAttribute('data-gcat');
      $$('.gs-cat', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      apply();
    });
    apply();
  }

  function initSideDrawers() {
    var SIDES = [
      { el: $('#aboutDrawer'), hashes: ['#about', '#standards'] },
      { el: $('#cap'), hashes: ['#cap'] },
      { el: HAS_PRINT ? $('#calc') : null, hashes: ['#calc'] },
      // v50：打開冊別一覽時才排內容，並先下載文法專題的試閱頁（點「試閱 3 頁」就不用等）
      { el: SERIES.length ? $('#grammar') : null, hashes: ['#grammar'], prep: function () { renderSeries(); if (PREVIEW_ON) loadGPages(); } }
    ].filter(function (d) { return d.el && d.el.classList.contains('drawer'); });
    if (!SERIES.length) $$('a[href="#grammar"]').forEach(function (a) { (a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : a).hidden = true; });
    if (!SIDES.length) return;
    var cur = null, opener = null;
    function find(h) { return SIDES.filter(function (d) { return d.hashes.indexOf(h) >= 0; })[0] || null; }
    function setHash(h) { try { history.replaceState(null, '', location.pathname + location.search + (h || '')); } catch (e) { /* ignore */ } }
    function hide(d, keepLock) {
      var dr = d.el;
      dr.classList.remove('is-open');
      if (!keepLock) lockScroll(false);
      clearTimeout(d.t);
      d.t = setTimeout(function () { if (!dr.classList.contains('is-open')) dr.hidden = true; }, RM ? 0 : 420);
    }
    function open(d, from) {
      var mn = $('#mobileNav'), mt = $('#menuToggle');
      if (mn && !mn.hidden && mt) mt.click();
      if (cur === d) return;
      if (d.prep) safe('夾層內容', d.prep);
      if (cur) hide(cur, true); else { opener = from || document.activeElement; lockScroll(true); }
      cur = d;
      clearTimeout(d.t);
      d.el.hidden = false;
      void d.el.offsetWidth;
      d.el.classList.add('is-open');
      setHash(d.hashes[0]);
      d.el.querySelector('.drawer-body').scrollTop = 0;
      setTimeout(function () { var c = $('.drawer-close', d.el); if (c) c.focus({ preventScroll: true }); }, RM ? 0 : 320);
    }
    function close() {
      if (!cur) return;
      hide(cur, false);
      cur = null;
      setHash('');
      if (opener && opener.focus && document.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      var d = a ? find(a.getAttribute('href')) : null;
      if (d) { e.preventDefault(); open(d, a); }
    });
    SIDES.forEach(function (d) { $$('[data-side-close]', d.el).forEach(function (b) { b.addEventListener('click', close); }); });
    document.addEventListener('keydown', function (e) {
      if (!cur) return;
      var tops = ['#viewPick', '#mailModal', '#pvModal', '#copyModal'].map(function (q) { return $(q); });
      if (tops.some(function (m) { return m && !m.hidden; })) return; // 上面還有彈窗時，先交給它處理
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
      else if (e.key === 'Tab') { e.stopImmediatePropagation(); trapFocus(e, $('.drawer-panel', cur.el)); }
    }, true);
    SIDES.forEach(function (d) {
      var head = $('.drawer-head', d.el), sy = 0;
      if (!head) return;
      head.addEventListener('touchstart', function (e) { sy = e.touches[0].clientY; }, { passive: true });
      head.addEventListener('touchend', function (e) { if (e.changedTouches[0].clientY - sy > 70) close(); }, { passive: true });
    });
    function fromHash() { var d = find(location.hash); if (d) open(d, null); }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  function initCountdown() {
    var boxes = $$('.exam-cd');
    if (!boxes.length) return;
    var today = twToday();
    var items = (Array.isArray(CFG.exams) ? CFG.exams : []).map(function (x) {
      if (!x) return null;
      var s = parseDay(x.start), e = parseDay(x.end || x.start);
      if (isNaN(s)) return null;
      return { x: x, s: s, e: isNaN(e) || e < s ? s : e };
    }).filter(function (it) { return it && it.e >= today; })
      .sort(function (p, q) { return p.s - q.s; }).slice(0, 2);
    if (!items.length) { boxes.forEach(function (bx) { bx.hidden = true; }); return; }
    var html = items.map(function (it) {
      var x = it.x, d = Math.round((it.s - today) / 864e5);
      var name = (x.year ? esc(String(x.year)) + ' ' : '') + esc(String(x.name || '考試'));
      var est = x.estimated ? '<span class="cd-est">預估</span>' : '';
      var num, sub;
      if (d > 0) { num = '<b>' + d + '</b>天'; sub = span(it.s, it.e); }
      else if (d === 0) { num = '<b class="cd-word">今天開考</b>'; sub = '加油，穩穩寫！'; }
      else { num = '<b class="cd-word">考試中</b>'; sub = '考到 ' + mdw(it.e) + '，加油！'; }
      var inner = '<p class="cd-k">' + name + (d > 0 ? '倒數' : '') + est + '</p>' +
        '<p class="cd-n">' + num + '</p><p class="cd-d">' + sub + '</p>';
      // 會考那一格可以點：跳到下面的「會考怎麼考」（考程、題數、計分）
      if (x.name === '會考' && document.getElementById('cap')) {
        return '<a class="cd-item cd-link" href="#cap">' + inner + '<span class="sr-only">，看考程與題數</span>' +
          '<svg class="cd-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>';
      }
      return '<div class="cd-item">' + inner + '</div>';
    }).join('');
    boxes.forEach(function (bx) { bx.classList.toggle('is-single', items.length === 1); bx.innerHTML = html; bx.hidden = false; });
    // 網頁一直開著跨過午夜（台灣時間）時，自動換成新的天數
    var next = today + 864e5 - 8 * 36e5 - Date.now() + 1500;
    if (next > 0 && next < 864e5 + 5000) setTimeout(initCountdown, next);
  }

  /* 「會考怎麼考」的年份、日期跟著設定區 ⑤ 的會考日期 */
  function initCap() {
    var sec = $('#cap');
    if (!sec) return;
    var ex = (Array.isArray(CFG.exams) ? CFG.exams : []).filter(function (x) { return x && x.name === '會考'; })[0];
    if (ex) {
      var s = parseDay(ex.start), e = parseDay(ex.end || ex.start);
      if (!isNaN(s)) {
        if (isNaN(e) || e < s) e = s;
        var ds = new Date(s), de = new Date(e);
        $$('[data-cap-year]', sec).forEach(function (el) { if (ex.year) el.textContent = String(ex.year); });
        $$('[data-cap-day="1"]', sec).forEach(function (el) { el.textContent = mdw(s); });
        $$('[data-cap-day="2"]', sec).forEach(function (el) { el.textContent = mdw(e > s ? s + 864e5 : s); });
        $$('[data-cap-dates]', sec).forEach(function (el) {
          var y = ds.getUTCFullYear() + ' 年 ', m1 = ds.getUTCMonth() + 1, m2 = de.getUTCMonth() + 1, w1 = WEEK.charAt(ds.getUTCDay()), w2 = WEEK.charAt(de.getUTCDay());
          el.textContent = e <= s ? y + m1 + ' 月 ' + ds.getUTCDate() + ' 日（' + w1 + '）'
            : m1 === m2 ? y + m1 + ' 月 ' + ds.getUTCDate() + '、' + de.getUTCDate() + ' 日（' + w1 + '、' + w2 + '）'
            : y + m1 + ' 月 ' + ds.getUTCDate() + ' 日（' + w1 + '）～' + m2 + ' 月 ' + de.getUTCDate() + ' 日（' + w2 + '）';
        });
      }
    }
    // 國中克漏字下架或改書號時，不顯示試閱連結
    var cta = $('[data-cap-cta]', sec), btn = cta ? $('[data-preview]', cta) : null;
    if (cta && btn) {
      var p = findItem(btn.getAttribute('data-preview'));
      if (!p || !canPreview(p)) cta.hidden = true;
    }
  }

  /* ---------- 寄信小視窗（只在電腦上） ---------- */
  // 很多電腦沒有設定郵件程式，直接點 mailto 連結會沒反應；電腦上改成先問要用 Gmail、郵件程式，還是複製信箱
  function initMailHelper() {
    var m = $('#mailModal');
    if (!m || !window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var cur = null, back = null;
    function parse(href) {
      var q = href.indexOf('?'), sp;
      try { sp = new URLSearchParams(q < 0 ? '' : href.slice(q + 1)); } catch (e) { sp = null; }
      return { href: href, to: decodeURIComponent(href.slice(7, q < 0 ? undefined : q)) || EMAIL, su: sp ? sp.get('subject') || '' : '', body: sp ? sp.get('body') || '' : '' };
    }
    function open(href) {
      cur = parse(href); back = document.activeElement;
      $('#mailTo', m).textContent = cur.to;
      $('#mailSubject', m).textContent = cur.su;
      $('#mailSuRow', m).hidden = !cur.su;
      $('#mailGmail', m).setAttribute('href', 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(cur.to) +
        (cur.su ? '&su=' + encodeURIComponent(cur.su) : '') + (cur.body ? '&body=' + encodeURIComponent(cur.body) : ''));
      $('#mailApp', m).setAttribute('href', href);
      m.hidden = false;
      lockScroll(true);
      setTimeout(function () { var g = $('#mailGmail', m); if (g) g.focus(); }, 40);
    }
    function close() {
      if (m.hidden) return;
      m.hidden = true;
      lockScroll(false);
      if (back && back.focus) { try { back.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
      if (!a || a.id === 'mailApp') return;
      e.preventDefault();
      open(a.getAttribute('href'));
    });
    $$('[data-close]', m).forEach(function (b) { b.addEventListener('click', close); });
    $('#mailGmail', m).addEventListener('click', function () { setTimeout(close, 80); });
    $('#mailApp', m).addEventListener('click', function () { setTimeout(close, 80); });
    $('#mailCopy', m).addEventListener('click', function () {
      if (!cur) return;
      copyText('收件人：' + cur.to + (cur.su ? '\n主旨：' + cur.su : '') + (cur.body ? '\n內容：' + cur.body : ''), '已複製信箱和主旨，貼到新郵件就能寄出。');
    });
    // 小視窗開著時，Esc 和 Tab 先給它處理（試閱視窗等其他彈窗不會搶走）
    document.addEventListener('keydown', function (e) {
      if (m.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
      else if (e.key === 'Tab') { e.stopImmediatePropagation(); trapFocus(e, $('.mail-panel', m)); }
    }, true);
  }

  /* ---------- 上架狀態 ---------- */
  // 書都還是 '即將上架'：整站用「即將上架」的說法（頂部按鈕、手機選單、首頁、常見問題）。head 已先加上 is-presale，這裡把用不到的那一版文字移除（搜尋與結構化資料才不會讀到兩種說法）
  function launchEta() { return String((CFG && CFG.launchEta) || '').trim(); }
  function initSaleState() {
    document.documentElement.classList.toggle('is-presale', PRESALE);
    var eta = launchEta();
    if (PRESALE && eta) $$('[data-eta]').forEach(function (el) {
      el.textContent = '預估 ' + eta + (el.hasAttribute('data-eta-tail') ? el.getAttribute('data-eta-tail') : '上架');
    });
    $$(PRESALE ? '[data-sale="on"]' : '[data-sale="pre"]').forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
  }

  // v47：優惠活動的預告與說明（首頁一行、價格與團購一段、常見問題一題、團購那一題補一句）。
  // 沒有活動時全部藏起來或拿掉，常見問題的結構化資料和搜尋才不會讀到。
  function initPromo() {
    var st = PROMO.state, hero = $('#heroPromo');
    if (st === 'off') {
      if (hero) hero.hidden = true;
      $$('[data-needs="promo"]').forEach(function (el) { if (el.tagName === 'SPAN' && el.parentNode) el.parentNode.removeChild(el); else el.hidden = true; });
      return;
    }
    var on = st === 'on', zhe = PROMO.zhe, name = PROMO.name;
    var dates = mdw(PROMO.start) + '～' + mdw(PROMO.end);
    var what = HAS_PRINT ? '紙本、電子檔、套組' : '全部電子檔';
    var teaser = PROMO.teaser || (name + '・全面 ' + zhe);
    document.documentElement.classList.add('is-promo-' + st);
    if (hero) {
      var ht = on ? name + '・全面 ' + zhe + '，到 ' + mdw(PROMO.end) : teaser;
      if ($('#heroPromoText').textContent !== ht) $('#heroPromoText').textContent = ht;   // 通常前面已經填好，一樣就不動
      hero.hidden = false;
    }
    var pl = $('#plansPromo');
    if (pl) {
      pl.innerHTML = on
        ? '<b>' + esc(name) + '到 ' + esc(mdw(PROMO.end)) + '</b>' + what + '都打 ' + esc(zhe) + '，下面已經是折扣後的價格。' + (HAS_PRINT ? '團購滿 5 本免運、10 本以上主揪送 1 本照常（不另打 9 折）。' : '')
        : '<b>' + esc(teaser) + '</b>優惠期間 ' + esc(dates) + '，' + what + '都打 ' + esc(zhe) + '，到時候網站上的價格會自動換成折扣後的金額。';
      pl.hidden = false;
    }
    var q = $('#promoFaqQ'), a = $('#promoFaqA');
    if (q) q.textContent = name + '怎麼算？';
    if (a) a.textContent = (on ? '' : teaser + '。') + '優惠期間 ' + dates + '，' + what + '都打 ' + zhe + '，網站上的價格' + (on ? '已經是' : '到時候會直接顯示') + '折扣後的金額。' +
      (HAS_PRINT ? name + '和團購的 9 折不重複折扣（' + zhe + '已經比 9 折便宜）；團購滿 5 本免運、10 本以上主揪送 1 本照常。' : '') + '實際金額以下單頁面為準。';
    var g = $('#promoGroupNote');
    if (g) g.textContent = name + ' ' + dates + '全面 ' + zhe + '，這段期間不另打 9 折；免運和主揪贈書照常。';
  }

  // v46：「幫我選書」拿掉了，舊連結 #finder 改到書目（不會停在找不到的地方）
  function initLegacyHash() {
    function go() {
      if (location.hash !== '#finder') return;
      try { history.replaceState(null, '', location.pathname + location.search + '#catalog'); } catch (e) { /* ignore */ }
      var c = $('#catalog'); if (c) c.scrollIntoView();
    }
    go();
    window.addEventListener('hashchange', go);
  }

  /* ---------- 免費學習館入口（v72：練習搬到 /free/，首頁只留連結） ---------- */
  function initFreeLinks() {
    // 右側標籤：在首頁大圖之後才出現，不打擾第一眼
    var side = $('#sideTab'), hero = $('#hero');
    if (side && hero && HAS_IO) new IntersectionObserver(function (es) { side.classList.toggle('is-visible', !es[0].isIntersecting); }, { threshold: 0.25 }).observe(hero);
    else if (side) side.classList.add('is-visible');
    // 練過的人，今天的「今日一題」還沒做時，入口加一個小點（紀錄存在這台裝置，和 /free/ 共用）
    var act = store.get('cs-activity', {}), d = store.get('cs-daily', {}), lv = store.get('cs-level', '') || 'jh';
    var today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
    var used = !!(act && typeof act === 'object' && Object.keys(act).length), done = !!(d && d.d === today && d.a && d.a[lv]);
    if (used && !done) $$('#sideTab, .main-nav .nav-free, .mobile-nav .m-tool').forEach(function (el) {
      el.classList.add('has-new');
      var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = '（今日一題還沒做）'; el.appendChild(sr);
    });
  }

  /* ---------- 啟動 ---------- */
  // 第一個畫面需要的先跑；其餘（常見問題、結構化資料…）等瀏覽器有空再跑，手機開啟更快
  safe('上架狀態', initSaleState);
  safe('優惠活動', initPromo);
  safe('考試倒數', initCountdown);
  safe('版權年份', initYear);
  safe('Logo', initLogo);
  safe('手機版電腦版', initViewPick);
  safe('外部連結', initLinks);
  safe('複製視窗', initCopyModal);
  safe('寄信小視窗', initMailHelper);
  safe('導覽列', initHeader);
  safe('書目', initCatalog);
  safe('舊連結', initLegacyHash);
  safe('會考介紹', initCap);
  safe('試閱', initPreview);
  safe('團購方案', initPlans);
  safe('首頁書牆', initWall);
  safe('翻開一本琢學堂', initInside);
  safe('進場動畫', initReveal);
  safe('免費學習館入口', initFreeLinks);
  later('團購試算', initCalc);
  later('常見問題', initFaq);
  later('數字跳動', initCounters);
  later('文字點亮', initStatement);
  later('書封傾斜', initTilt);
  later('結構化資料', injectJsonLd);
  safe('收起來的內容（夾層）', initSideDrawers);
  safe('分享試閱連結', openFromUrl);
  scheduleLater();
  // 首頁顯示出來之後，有空時才在背景下載試閱頁，不和首頁搶網路（關掉試閱時不下載）
  if (PREVIEW_ON) window.addEventListener('load', function () {
    setTimeout(function () { (window.requestIdleCallback || function (cb) { return setTimeout(cb, 1); })(function () { loadPages(); }, { timeout: 3000 }); }, 400);
  });
