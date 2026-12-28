/* =====================================================================
   琢學堂｜CraftStudy — 網站互動程式（一般維護不需要修改這裡）
   全部功能都在訪客的瀏覽器本機執行，不連任何伺服器、不蒐集任何資料。
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 0. 讀取設定：設定區就算打錯字，網站其他部分也照常運作 ---------- */
  function read(getter, fallback) { try { var v = getter(); return v == null ? fallback : v; } catch (e) { return fallback; } }
  var CFG = read(function () { return SITE_CONFIG; }, {});
  var PREVIEW_ON = CFG.previewOn !== false;   // 12/28：設定區 previewOn: false 時整站不放試閱
  var RAW_ITEMS = read(function () { return PRODUCTS; }, null);
  var ITEMS_OK = Array.isArray(RAW_ITEMS);
  var ITEMS = ITEMS_OK ? RAW_ITEMS.filter(function (p) { return p && typeof p === 'object' && p.title; }) : [];
  // 舊的分類「檢定與大學」(EXUN) 已拆成「大學」(UNI) 和「語言檢定」(EXAM)；設定裡還寫 EXUN 的自動歸類
  ITEMS.forEach(function (p) { if (p.category === 'EXUN') p.category = /大學/.test(p.stageLabel || '') ? 'UNI' : 'EXAM'; });
  // v50 系列（國中英文文法專題）：設定裡只有一筆＋volumes（每冊一行）。每一冊在這裡展開成看不到的商品（show: false），
  // 冊別一覽、試閱、上架通知、勘誤表單都用得到；書目、書牆、團購這些照舊只看設定裡的那一筆
  var SERIES = ITEMS.filter(function (s) {
    if (s.format !== 'series' || !s.sku || !Array.isArray(s.volumes)) return false;
    s.volumes = s.volumes.filter(function (v) { return Array.isArray(v) && v[0] && v[1]; });
    return s.volumes.length > 0;
  });
  var VOL_OF = {};   // 'CS-JH-EN-G03' → 這一冊所屬的系列
  SERIES.forEach(function (s) {
    var pre = s.sku.slice(0, s.sku.lastIndexOf('-') + 1), spec = (s.facts || []).filter(function (r) { return r && r[0] === '規格'; });
    s.volumes.forEach(function (v) {
      var vp = {
        show: false, sku: pre + v[0], title: s.title + ' ' + v[0] + '　' + v[1], vol: v, series: s,
        category: s.category, stageLabel: s.stageLabel, subject: s.subject, format: 'volume', status: v[6] ? '現貨' : (/即將上架|籌備/.test(s.status || '') ? s.status : '即將上架'),   // v62：第 7 欄是這一冊的蝦皮連結；有連結才算上架
        points: v[5] || '', facts: [['適用', '國中' + (v[3] || '')]].concat(spec),
        price: s.price, priceOriginal: null, priceRange: s.priceRange, buy: s.buy, buyUrl: v[6] || s.buyUrl, preview: s.preview,
        cover: { en: 'Grammar Focus ' + v[0], lines: [v[1], v[2] || ''], band: s.title + '｜' + v[0], motif: 'lines' }
      };
      ITEMS.push(vp);
      VOL_OF[vp.sku] = s;
    });
  });
  var SHOWN = ITEMS.filter(function (p) { return p.show !== false; });
  // 還沒有任何一本書可以買（都是 '即將上架'）＝上架前模式
  // v56：12/19 起先只賣電子檔。書目裡沒有任何紙本時，團購、套組、運送這些內容都不顯示（body.html 標 data-needs="print"）；
  // 沒有任何一本在 Portaly 賣時，Portaly 的按鈕也不顯示（data-needs="portaly"）
  var HAS_PRINT = SHOWN.some(function (p) { return p.format === 'print' && !/籌備|即將推出/.test(p.status || ''); });
  var HAS_PORTALY = SHOWN.some(function (p) { return !/籌備|即將推出/.test(p.status || '') && (p.buy === 'portaly' || p.ebookPrice > 0); });
  var PRESALE = !SHOWN.some(function (p) { return forSale(p) && (p.format === 'print' || p.format === 'pdf'); });
  // 試閱頁（v46）：每本書 3 頁的內容另外放在 pages.js，首頁出現之後才在背景下載（不拖慢首頁）；
  // 首頁裡只留每本書的頁名（SAMPLE_TABS），書目、翻開來看一開始就知道哪幾本可以試閱
  var PAGES = read(function () { return SAMPLE_PAGES; }, null) || {};
  var TABS = read(function () { return SAMPLE_TABS; }, null) || {};
  Object.keys(PAGES).forEach(function (k) {
    if (!TABS[k] && Array.isArray(PAGES[k])) TABS[k] = PAGES[k].map(function (pg, i) { return (pg && pg.tab) || ('第 ' + (i + 1) + ' 頁'); });
  });
  function pageCount(sku) { var t = TABS[sku]; return Array.isArray(t) ? t.length : 0; }
  var NOTICES = read(function () { return SAMPLE_NOTICES; }, {});
  var EMAIL = (CFG.email || 'craftingstudytw@gmail.com').trim();
  var SITE_URL = (CFG.siteUrl || 'https://craftstudytw.com/').trim();
  if (!ITEMS_OK && window.console) console.error('[琢學堂] 讀不到商品目錄 PRODUCTS：設定區可能少了逗號、引號或括號。');

  var LOGO_BUILTIN = 'data:image/png;base64,__LOGO__';
  var logoSrc = LOGO_BUILTIN;

  /* ---------- 1. 小工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  // 版面寬度判斷用 em（跟 CSS 一樣）：瀏覽器字體設成「大」時，版面會跟著提早換成適合大字的排法
  function mq(q, fallback) { return window.matchMedia ? window.matchMedia(q).matches : !!fallback; }
  function money(n) { return 'NT$ ' + Number(n).toLocaleString('en-US'); }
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
  function isUrl(u) { return typeof u === 'string' && /^https?:\/\/\S+$/i.test(u.trim()); }
  function hasPrice(p) { return p && typeof p.price === 'number' && p.price > 0; }
  // v50 系列：冊數、冊號範圍（G01–G28）、整套的書號（CS-JH-EN-G01–G28）、還沒定價時的預計價格範圍
  function isSeries(p) { return SERIES.indexOf(p) >= 0; }
  function volRange(s) { var v = s.volumes, a = v[0][0], b = v[v.length - 1][0]; return a === b ? a : a + '–' + b; }
  function codeOf(p) { return isSeries(p) ? p.sku.slice(0, p.sku.lastIndexOf('-') + 1) + volRange(p) : (p.sku || p.code || ''); }
  function rangeOf(p) {
    var r = p && p.priceRange;
    return Array.isArray(r) && r.length === 2 && r[0] > 0 && r[1] >= r[0] ? r : null;
  }
  function keyOf(p) { return p.sku || p.code || p.title; }

  // 優惠活動（設定區 ⑥ promo；v47：1 月正式開幕全面 8 折）。依台灣日期自動切換：
  //   pre＝開始前 60 天內（首頁、價格區先預告）｜on＝活動期間（所有標價打折、原價劃線）｜off＝沒有活動或已經結束（原價）
  //   首頁標題上面那一段小程式（body.html 的 #heroPromo 後面）已經算好的話直接用它，兩邊才不會不一樣
  var PROMO = (window.CS_PROMO && /^(pre|on|off)$/.test(window.CS_PROMO.state)) ? window.CS_PROMO : (function () {
    var c = CFG.promo || {}, rate = Number(c.rate), s = parseDay(c.start), e = parseDay(c.end), today = twToday();
    var ok = rate > 0 && rate < 1 && !isNaN(s) && !isNaN(e) && e >= s;
    var n = Math.round(rate * 100);
    return {
      state: !ok ? 'off' : today < s ? (s - today <= 60 * 864e5 ? 'pre' : 'off') : today <= e ? 'on' : 'off',
      rate: rate, start: s, end: e,
      name: String(c.name || '優惠活動'),
      teaser: String(c.teaser || ''),
      zhe: (n % 10 ? n : n / 10) + ' 折'   // 0.8 → 8 折；0.75 → 75 折
    };
  })();
  function promoOn() { return PROMO.state === 'on'; }
  function promoPrice(n) { return promoOn() ? Math.round(n * PROMO.rate) : n; }
  function promoTagText() { return PROMO.name.replace(/優惠$/, '') + ' ' + PROMO.zhe; }   // 「開幕 8 折」
  // 另外賣的 PDF 電子檔（設定區每本書的 ebookPrice；v47）：書在賣（不是籌備中、即將上架）才顯示
  function hasEbook(p) { return !!p && typeof p.ebookPrice === 'number' && p.ebookPrice > 0 && !/籌備|即將推出|即將上架/.test(p.status || ''); }
  function findItem(key) {
    for (var i = 0; i < ITEMS.length; i++) { if (keyOf(ITEMS[i]) === key) return ITEMS[i]; }
    return null;
  }
  function safe(name, fn) {
    try { fn(); } catch (err) { if (window.console) console.error('[琢學堂] ' + name + ' 發生錯誤：', err); }
  }
  // 延後執行的模組：瀏覽器有空時分批跑；需要時（例如打開夾層）可以立刻全部跑完
  var LATER = [];
  function later(name, fn) { LATER.push([name, fn]); }
  function flushLater() { while (LATER.length) { var j = LATER.shift(); safe(j[0], j[1]); } }
  function scheduleLater() {
    if (!LATER.length) return;
    var ric = window.requestIdleCallback || function (cb) { return setTimeout(function () { cb({ didTimeout: true, timeRemaining: function () { return 0; } }); }, 60); };
    ric(function step(dl) {
      while (LATER.length && (dl.didTimeout || dl.timeRemaining() > 6)) { var j = LATER.shift(); safe(j[0], j[1]); }
      if (LATER.length) ric(step, { timeout: 600 });
    }, { timeout: 1200 });
  }

  /* ---------- 2. Toast 提示 ---------- */
  function toast(msg) {
    var wrap = $('#toastWrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    while (wrap.children.length > 2) wrap.removeChild(wrap.firstChild);
    setTimeout(function () {
      el.classList.add('is-leaving');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    }, 3400);
  }

  /* ---------- 3. 捲動鎖定（彈窗開啟時） ---------- */
  var lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    document.body.classList.toggle('is-locked', lockCount > 0);
  }

  /* ---------- 4. 複製到剪貼簿（含不支援時的手動複製視窗） ---------- */
  function showCopyModal(text) {
    var m = $('#copyModal'), area = $('#copyArea');
    if (!m || !area) { window.prompt('請複製以下文字：', text); return; }
    area.value = text;
    m.hidden = false;
    lockScroll(true);
    setTimeout(function () { try { area.focus(); area.select(); } catch (e) { /* ignore */ } }, 50);
  }
  function closeCopyModal() {
    var m = $('#copyModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    lockScroll(false);
  }
  function copyText(text, okMsg) {
    var back = document.activeElement;
    function legacy() {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) { ok = false; }
      if (back && back.focus) { try { back.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
      if (ok) toast(okMsg); else showCopyModal(text);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, legacy);
    } else {
      legacy();
    }
  }

  /* ---------- 5. Logo ---------- */
  function toBlobUrl(dataUri) {
    try {
      var bin = atob(dataUri.split(',')[1]);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([arr], { type: 'image/png' }));
    } catch (e) { return dataUri; }
  }
  function paintLogos(root) {
    $$('[data-logo]', root).forEach(function (slot) {
      if (slot.querySelector('img')) return;
      var img = new Image();
      img.className = 'logo-img';
      img.alt = '';
      img.decoding = 'async';
      img.width = 96;
      img.height = 96;
      img.onerror = function () { if (img.src !== LOGO_BUILTIN) img.src = LOGO_BUILTIN; };
      img.src = logoSrc;
      slot.appendChild(img);
    });
  }
  function initLogo() {
    logoSrc = toBlobUrl(LOGO_BUILTIN);
    var custom = typeof CFG.logoImage === 'string' ? CFG.logoImage.trim() : '';
    if (custom) {
      var probe = new Image();
      probe.onload = function () {
        logoSrc = custom;
        $$('[data-logo] img').forEach(function (img) { img.src = custom; });
      };
      probe.onerror = function () {
        if (window.console) console.warn('[琢學堂] 找不到 Logo 圖檔「' + custom + '」，已改用內建徽章。');
      };
      probe.src = custom;
    }
    paintLogos(document);
  }

  /* ---------- 6. 外部通路連結 ---------- */
  var CHANNELS = {
    shopee: { key: 'shopeeUrl', label: '蝦皮官方賣場' },
    portaly: { key: 'portalyUrl', label: 'Portaly 電子檔館' },
    line: { key: 'lineUrl', label: '官方 LINE' },
    myship: { key: 'myshipUrl', label: '7-11 賣貨便' }
  };
  function channelUrl(name) {
    var c = CHANNELS[name];
    var u = c ? CFG[c.key] : '';
    return isUrl(u) ? u.trim() : '';
  }
  function mailto(subject, body) { return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('【琢學堂】' + subject) + (body ? '&body=' + encodeURIComponent(body) : ''); }
  function notifyMail(title) { return mailto('上架通知｜' + title, '你好，請在《' + title + '》上架時通知我，謝謝！'); }
  function lineReady() { return !!channelUrl('line'); }
  function productUrl(p) {
    if (!p) return '';
    if (notYet(p)) return lineReady() ? channelUrl('line') : notifyMail(p.title);
    if (isUrl(p.buyUrl)) return p.buyUrl.trim();
    if (p.buy === 'line' && !lineReady()) return mailto('預約通知｜' + p.title);
    return channelUrl(p.buy || 'shopee');
  }
  function wireLink(a, url, label) {
    if (url && url.indexOf('mailto:') === 0) {
      a.setAttribute('href', url);
      a.removeAttribute('target');
      a.setAttribute('data-ready', '1');
    } else if (url) {
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
      a.setAttribute('data-ready', '1');
    } else {
      a.setAttribute('href', '#');
      a.removeAttribute('target');
      a.setAttribute('data-ready', '0');
      a.setAttribute('data-label', label);
    }
  }
  function bindLinks(root) {
    $$('[data-channel]', root).forEach(function (a) {
      var name = a.getAttribute('data-channel');
      if (PRESALE && a.hasAttribute('data-presale')) {
        // 書都還沒上架：蝦皮按鈕先改成「上架通知」寄信登記，不把人帶到空的賣場
        // 有官方 LINE 就請訪客加 LINE（上架時用 LINE 通知），沒有才寄信
        wireLink(a, lineReady() ? channelUrl('line') : mailto(a.getAttribute('data-presale-subject') || '上架通知', '你好，講義上架時請通知我，謝謝！'), '');
        a.textContent = lineReady() ? a.getAttribute('data-presale') : '來信預約上架通知';
        return;
      }
      if (name === 'line' && !lineReady()) {
        // 官方 LINE 還沒建立：有替代文字的按鈕改成「來信」，其餘直接隱藏
        var alt = a.getAttribute('data-alt');
        if (alt) { wireLink(a, mailto(a.getAttribute('data-alt-subject') || '洽詢'), ''); a.textContent = alt; }
        else { (a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : a).hidden = true; }
        return;
      }
      wireLink(a, channelUrl(name), (CHANNELS[name] || {}).label || '此連結');
      if (a.hasAttribute('data-show-when-ready')) a.hidden = false;
    });
    $$('a[data-buy]', root).forEach(function (a) {
      var p = findItem(a.getAttribute('data-buy'));
      var ch = p ? CHANNELS[p.buy || 'shopee'] : null;
      wireLink(a, productUrl(p), ch ? ch.label : '購買連結');
      if (p && notYet(p) && !a.children.length) a.textContent = buyText(p);
    });
    $$('a[data-ebook]', root).forEach(function (a) {
      var p = findItem(a.getAttribute('data-ebook'));
      wireLink(a, p && isUrl(p.ebookUrl) ? p.ebookUrl.trim() : channelUrl('portaly'), CHANNELS.portaly.label);
    });
  }
  function initLinks() {
    bindLinks(document);
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-ready="0"]') : null;
      if (!a) return;
      e.preventDefault();
      var lb = a.getAttribute('data-label') || '此連結';
      toast(lb + (/[A-Za-z0-9]$/.test(lb) ? ' ' : '') + '即將開放，歡迎先來信 ' + EMAIL + ' 洽詢。');
    });
    $$('[data-mail]').forEach(function (a) { a.setAttribute('href', 'mailto:' + EMAIL); });
    var fm = $('#footerMail');
    if (fm) fm.textContent = EMAIL;
    var cm = $('#copyMail');
    if (cm) cm.addEventListener('click', function () { copyText(EMAIL, '已複製信箱：' + EMAIL); });
    var sellsPdf = SHOWN.some(function (p) { return (p.format === 'pdf' && !isSoon(p)) || hasEbook(p); });
    // 沒賣 PDF：句子裡的 PDF 說明直接拿掉（不只是藏起來），常見問題的結構化資料和搜尋才不會讀到；整題、整個連結則是隱藏
    if (!sellsPdf) $$('[data-needs="pdf"]').forEach(function (el) { if (el.tagName === 'SPAN' && el.parentNode) el.parentNode.removeChild(el); else el.hidden = true; });
    if (HAS_PRINT) $$('[data-needs="print"]').forEach(function (el) { el.hidden = false; });
    if (HAS_PORTALY) $$('[data-needs="portaly"]').forEach(function (el) { el.hidden = false; });
    if (lineReady()) $$('[data-line-text]').forEach(function (el) { el.textContent = el.getAttribute('data-line-text'); });
    var lid = $('#footerLineId');
    if (lid && CFG.lineId) { lid.textContent = '官方 LINE ID：' + CFG.lineId; lid.hidden = false; }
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
    { id: 'SHOP', label: '品牌選物' }
  ];
  var activeCat = 'ALL';
  var ICON_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14.5V3.5"/><path d="M7.5 8L12 3.5 16.5 8"/><path d="M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
  var ICON_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>';
  var ICON_SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M18 7a7 7 0 0 1 0 10"/></svg>';
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  var MERCH_ICONS = {
    desk: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="15" y="8" width="34" height="48" rx="1"/><path d="M22 8v48"/><path d="M28 20h15M28 27h15M28 34h15M28 41h10"/></svg>',
    gift: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="26" width="40" height="28"/><path d="M9 18h46v8H9z"/><path d="M32 18v36"/><path d="M32 18c-3-7-13-8-13-3s8 3 13 3zM32 18c3-7 13-8 13-3s-8 3-13 3z"/></svg>',
    tablet: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="7" width="36" height="50" rx="3"/><path d="M29 51h6"/><path d="M21 16h22M21 22h22M21 28h22M21 34h14"/></svg>',
    pen: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M42 8l14 14-29 29H13V37z"/><path d="M35 15l14 14"/><path d="M13 51l8-8"/><path d="M10 58h44"/></svg>'
  };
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
  function isSoon(p) { return /籌備|即將推出/.test(p.status || ''); }
  function notYet(p) { return !!p && /即將上架/.test(p.status || ''); }
  function forSale(p) { return !!p && !isSoon(p) && !notYet(p); }
  function canPreview(p) { return PREVIEW_ON && !!(p && p.preview && p.sku && pageCount(p.sku)); }
  function buyText(p) {
    if (notYet(p)) return lineReady() ? '加 LINE 上架通知' : '來信預約上架通知';
    if (p.buy === 'portaly') return '前往 Portaly 購買';
    if (p.buy === 'line') {
      if (!lineReady()) return p.format === 'merch' ? '來信搶先通知' : '來信預約通知';
      return p.format === 'merch' ? '加入 LINE 搶先通知' : '加入 LINE 預約通知';
    }
    return /預購/.test(p.status || '') ? '前往蝦皮預購' : '前往蝦皮購買';
  }
  function miniBook(p) {
    var c = p.cover || {};
    if (p.format === 'merch') {
      return '<div class="merch-tile" aria-hidden="true">' + (MERCH_ICONS[c.icon] || MERCH_ICONS.desk) + '<span>' + esc(p.code || 'SELECT') + '</span></div>';
    }
    var lines = (c.lines && c.lines.length ? c.lines : [p.title]).map(esc).join('<br>');
    var segs = (p.sku || '').split('-');
    var stage = segs.length >= 3 ? segs[1] + ' · ' + segs[2] : '';
    var series = isSeries(p);
    // 有真正的書封圖（cover.img）就直接用圖
    if (c.img) return '<div class="mini-book has-img" aria-hidden="true"><img src="/' + esc(c.img) + '" alt="" width="744" height="1052" loading="lazy" decoding="async" draggable="false" /></div>';
    // 系列：書腰沒寫就自動寫「G01–G28・一冊一個文法點」，書號寫整套的範圍；後面疊兩本書的邊（看得出是一套）
    if (series && !c.band) c = Object.assign({}, c, { band: volRange(p) + '・一冊一個文法點' });
    return '<div class="mini-book motif-' + esc(c.motif || 'lines') + (series ? ' is-series' : '') + '" aria-hidden="true">' +
      '<div class="mb-motif"></div><div class="mb-frame"></div>' +
      '<div class="mb-inner">' +
        '<div class="mb-top"><span>CRAFTSTUDY</span><span>' + esc(stage) + '</span></div>' +
        '<div class="mb-logo" data-logo></div>' +
        '<div class="mb-en">' + esc(c.en || '') + '</div>' +
        '<div class="mb-title">' + lines + '</div>' +
      '</div>' +
      '<div class="mb-band' + (isSoon(p) ? ' is-soon' : '') + '">' + esc(c.band || p.status || '') + '</div>' +
      '<div class="mb-sku"><span>NO. ' + esc(codeOf(p)) + '</span></div>' +
    '</div>';
  }
  function priceNow(n) { return '<span class="price-now"><small>NT$</small> ' + Number(n).toLocaleString('en-US') + '</span>'; }
  // 優惠期間：原價劃線＋折扣後的價格（讀屏唸「原價…，開幕 8 折…」）
  function promoPair(n) {
    return '<span class="price-old"><span class="sr-only">原價</span>' + money(n) + '</span>' +
      '<span class="sr-only">' + esc(promoTagText()) + '</span>' + priceNow(promoPrice(n));
  }
  function printPriceHTML(p) {
    // 系列、系列裡的一冊：價格是「每冊」；還沒定價但有預計範圍（priceRange）時寫「預計每冊 NT$ 50～100」
    var per = isSeries(p) || !!VOL_OF[p.sku], r = !hasPrice(p) && rangeOf(p);
    if (r) {
      return '<span class="price-pre">' + (notYet(p) ? '預計' : '') + '每冊</span><span class="price-now"><small>NT$</small> ' + r[0] + '～' + r[1] + '</span>';
    }
    if (notYet(p)) {
      if (!hasPrice(p)) return '<span class="price-tbd">上架時公布價格</span>';
      // v53：上架前遇到優惠期間，預計售價也照折扣顯示（原價劃線），和首頁的優惠說明一致
      return '<span class="price-pre">' + (per ? '預計每冊' : '預計售價') + '</span>' + (promoOn() ? promoPair(p.price) : priceNow(p.price));
    }
    if (per && hasPrice(p)) return '<span class="price-pre">每冊</span>' + (promoOn() ? promoPair(p.price) : priceNow(p.price));
    if (!hasPrice(p)) {
      if (!isSoon(p) && p.buy === 'shopee') return '<span class="price-tbd">價格請見蝦皮賣場</span>';
      return '<span class="price-tbd">' + (p.format === 'merch' ? '推出後公布價格' : '出版後公布價格') + '</span>';
    }
    if (promoOn()) return promoPair(p.price);
    var hasOld = typeof p.priceOriginal === 'number' && p.priceOriginal > p.price;
    return (hasOld ? '<span class="price-old">' + money(p.priceOriginal) + '</span>' : '') + priceNow(p.price);
  }
  function priceHTML(p) {
    var eb = hasEbook(p);
    // 「全面」打折：在賣的書都標（沒標價、要看蝦皮的那本也標，訪客才知道也有折扣）
    var tag = promoOn() && (forSale(p) || (notYet(p) && hasPrice(p))) ? '<span class="promo-line"><span class="promo-tag">' + esc(promoTagText()) + '</span></span>' : '';
    // v53：上架前也寫出電子檔的預計售價（紙本、電子檔各一行；按鈕仍只有一顆「上架通知」）
    if (!eb && notYet(p) && hasPrice(p) && typeof p.ebookPrice === 'number' && p.ebookPrice > 0) {
      var pr = function (n) { return promoOn() ? promoPair(n) : priceNow(n); };
      return tag + '<span class="pl"><span class="pl-k">紙本</span><span class="price-pre">預計</span>' + pr(p.price) + '</span>' +
        '<span class="pl pl-eb"><span class="pl-k">電子檔</span><span class="price-pre">預計</span>' + pr(p.ebookPrice) + '</span>';
    }
    if (!eb) return tag + printPriceHTML(p);
    // 有電子檔：紙本、電子檔各一行，電子檔比較便宜一眼看得出來
    return tag + '<span class="pl"><span class="pl-k">紙本</span>' + printPriceHTML(p) + '</span>' +
      '<span class="pl pl-eb"><span class="pl-k">電子檔</span>' + (promoOn() ? promoPair(p.ebookPrice) : priceNow(p.ebookPrice)) + '</span>';
  }
  // 規格表；系列的「內容」前面自動加冊數（新增一冊時不用改字）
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
    var actions = '<div class="card-actions' + ((eb || series) ? ' two' : '') + '">' +
      '<a class="btn ' + (soon ? 'btn-ghost' : 'btn-solid') + '" href="#" data-buy="' + esc(keyOf(p)) + '" target="_blank" rel="noopener noreferrer"' + buyLabel + '>' + esc(eb ? '買紙本' : buyText(p)) + ICON_ARROW + '</a>' +
      (eb ? '<a class="btn btn-ghost" href="#" data-ebook="' + esc(keyOf(p)) + '" target="_blank" rel="noopener noreferrer" aria-label="買電子檔：《' + esc(p.title) + '》，Portaly">買電子檔' + ICON_ARROW + '</a>' : '') +
      (series ? '<a class="btn btn-ghost" href="#grammar">看全部冊別</a>' : '') +
    '</div>' + (series ? '<p class="card-check"><a href="#grammar-check" data-play-level="gcheck">不知道買哪一冊？先做免費的文法健檢</a></p>' : '');
    return '<article class="card' + (series ? ' is-series' : '') + '" data-card="' + esc(p.sku) + '" style="animation-delay:' + Math.min(i, 8) * 70 + 'ms">' +
      cover +
      '<div class="card-body">' +
        '<div class="card-meta"><span class="stage-tag">' + esc([p.stageLabel, p.subject].filter(Boolean).join('・')) + '</span><span class="mono">' + esc(codeOf(p)) + '</span></div>' +
        '<h3 class="card-title">' + esc(p.title) + '</h3>' +
        (cardSum(p) ? '<p class="card-sum">' + esc(cardSum(p)) + '</p>' : '') +
        (series ? seriesListHTML(p) : '') +
        // 手機版：內容說明和規格先收起來，點「看內容與規格」才打開（電腦版一直顯示）
        '<button class="card-more" type="button" aria-expanded="false" aria-controls="cd-' + i + '"><span>看內容與規格</span>' +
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
      card.classList.toggle('is-open', open);
      more.setAttribute('aria-expanded', String(open));
      more.firstChild.textContent = open ? '收起內容與規格' : '看內容與規格';
    });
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
  function shareLink(url, title, text, okMsg) {
    var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var all = text + '\n' + url;
    if (coarse && navigator.share) {
      try {
        navigator.share({ title: title, text: text, url: url }).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(all, okMsg);
        });
        return;
      } catch (e) { /* 改用複製 */ }
    }
    copyText(all, okMsg);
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
  function trapFocus(e, container) {
    var f = $$('a[href], button:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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

    var copyModal = $('#copyModal');
    if (copyModal) $$('[data-close]', copyModal).forEach(function (b) { b.addEventListener('click', closeCopyModal); });

    document.addEventListener('keydown', function (e) {
      if (copyModal && !copyModal.hidden) {
        if (e.key === 'Escape') closeCopyModal();
        return;
      }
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
  var QR_SITE = { url: 'https://craftstudytw.com/', n: 25, d: 'M0 0h7v1h-7zM8 0h2v1h-2zM12 0h3v1h-3zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM11 1h2v1h-2zM14 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h2v1h-2zM13 2h2v1h-2zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h4v1h-4zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM11 4h2v1h-2zM15 4h2v1h-2zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM13 5h2v1h-2zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM9 8h3v1h-3zM14 8h1v1h-1zM18 8h1v1h-1zM21 8h1v1h-1zM23 8h2v1h-2zM1 9h2v1h-2zM4 9h2v1h-2zM8 9h1v1h-1zM11 9h2v1h-2zM14 9h1v1h-1zM16 9h2v1h-2zM19 9h1v1h-1zM23 9h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h2v1h-2zM13 10h1v1h-1zM17 10h1v1h-1zM19 10h1v1h-1zM1 11h1v1h-1zM3 11h2v1h-2zM8 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM18 11h2v1h-2zM21 11h2v1h-2zM1 12h1v1h-1zM3 12h4v1h-4zM8 12h1v1h-1zM11 12h3v1h-3zM15 12h4v1h-4zM20 12h1v1h-1zM22 12h3v1h-3zM1 13h3v1h-3zM5 13h1v1h-1zM7 13h1v1h-1zM10 13h2v1h-2zM13 13h8v1h-8zM24 13h1v1h-1zM1 14h7v1h-7zM9 14h1v1h-1zM14 14h1v1h-1zM20 14h1v1h-1zM22 14h2v1h-2zM0 15h1v1h-1zM2 15h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM12 15h1v1h-1zM17 15h4v1h-4zM24 15h1v1h-1zM2 16h1v1h-1zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h1v1h-1zM16 16h9v1h-9zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h3v1h-3zM13 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h3v1h-3zM12 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM10 20h2v1h-2zM14 20h1v1h-1zM16 20h6v1h-6zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h1v1h-1zM11 21h3v1h-3zM15 21h1v1h-1zM17 21h2v1h-2zM20 21h5v1h-5zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h3v1h-3zM15 22h1v1h-1zM17 22h2v1h-2zM20 22h1v1h-1zM22 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h1v1h-1zM12 23h4v1h-4zM17 23h1v1h-1zM20 23h1v1h-1zM22 23h1v1h-1zM0 24h7v1h-7zM8 24h2v1h-2zM11 24h4v1h-4zM19 24h6v1h-6z' };
  function qrSVG() {
    if (SITE_URL.replace(/\/+$/, '') !== QR_SITE.url.replace(/\/+$/, '')) return '';
    var q = 3, s = QR_SITE.n + q * 2;
    return '<svg class="ps-qr" viewBox="' + (-q) + ' ' + (-q) + ' ' + s + ' ' + s + '" shape-rendering="crispEdges" aria-hidden="true"><rect x="' + (-q) + '" y="' + (-q) + '" width="' + s + '" height="' + s + '" fill="#fff"/><path fill="#000" d="' + QR_SITE.d + '"/></svg>';
  }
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
  function printSheet(html) {
    if (/\bLine\//i.test(navigator.userAgent || '')) {
      toast('LINE 內建瀏覽器不能列印：請點右上角選單，改用 Safari 或 Chrome 開啟後再按一次。');
      return;
    }
    var box = $('#printSheet');
    if (!box) { box = document.createElement('div'); box.id = 'printSheet'; box.className = 'print-sheet'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box); }
    box.innerHTML = html;
    var root = document.documentElement;
    root.classList.add('is-printing');
    function done() { root.classList.remove('is-printing'); window.removeEventListener('afterprint', done); }
    window.addEventListener('afterprint', done);
    try { window.print(); } catch (e) { done(); toast('這個瀏覽器不能列印，請改用 Safari 或 Chrome。'); }
  }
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

  /* ---------- 14. 互動共用：發音、紀錄、洗牌 ---------- */
  // 免費練習的題目放在另一個檔案（play.js）：首頁顯示出來之後才在背景下載，打開免費練習時則馬上下載，
  // 所以題目再多，首頁也不會變慢。網址後面的版本號由 build.py 依內容產生，換題目後不會拿到舊檔。
  var PLAY = {};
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
  // 夾層裡：題目還沒下載好就先顯示「題目載入中…」，好了再接著做；下載失敗可以再試一次
  function whenPlay(fn) {
    if (playReady()) { flushLater(); fn(); return; }
    var box = $('#drawerWait');
    if (box) { box.innerHTML = '<p>題目載入中…</p>'; box.hidden = false; }
    loadPlay(function (ok) {
      if (ok) { if (box) box.hidden = true; flushLater(); fn(); return; }
      if (!box) return;
      box.innerHTML = '<p>題目沒有載入成功，可能是網路不太穩。</p><button class="btn btn-ghost" type="button" data-play-retry>再試一次</button>';
      box.hidden = false;
      var b = $('[data-play-retry]', box);
      if (b) b.addEventListener('click', function () { whenPlay(fn); });
    });
  }
  var store = {
    get: function (k, d) { try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無痕模式等情況：不記錄 */ } }
  };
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
  // 只捲動夾層裡面，不動到後面的頁面（關掉夾層才會回到剛剛看的地方）
  function drawerReveal(node, mode) {
    var db = $('#drawerBody');
    if (!db || !node || !db.contains(node)) return;
    var r = node.getBoundingClientRect(), d = db.getBoundingClientRect(), y = db.scrollTop, to = null;
    if (mode === 'start' || r.top < d.top + 8) to = y + (r.top - d.top) - 16;
    else if (r.bottom > d.bottom - 8) to = y + (r.bottom - d.bottom) + 20;
    if (to === null) return;
    try { db.scrollTo({ top: Math.max(0, to), behavior: RM ? 'auto' : 'smooth' }); } catch (e) { db.scrollTop = Math.max(0, to); }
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
  // 國小／國中／高中切換按鈕；回傳一個「從外部改選取狀態」的函式。按了就記成「我的程度」，其他練習也跟著換
  function levelSeg(box, levels, cur, onPick) {
    function mark(k) { $$('[data-lv]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-lv') === k)); }); }
    if (!box) return function () {};
    box.innerHTML = levels.map(function (k) { return '<button type="button" data-lv="' + k + '" aria-pressed="' + (k === cur) + '">' + esc(lvLabel(k)) + '</button>'; }).join('');
    box.hidden = levels.length < 2;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lv]');
      if (!b || b.getAttribute('aria-pressed') === 'true') return;
      mark(b.getAttribute('data-lv'));
      myLevel.set(b.getAttribute('data-lv'));
      onPick(b.getAttribute('data-lv'));
    });
    return mark;
  }
  // 換題之後，鍵盤焦點放到第一個選項（不會掉回頁面最上面；也可以直接按數字鍵作答）
  function focusFirst(box, sel) { var f = box && $(sel || '[data-pick]', box); if (f && !f.disabled) f.focus({ preventScroll: true }); }
  // 電腦上的鍵盤提示（手機、平板不顯示；讀屏不唸）
  function keysHTML(n) { return '<p class="play-keys" aria-hidden="true">鍵盤也可以：按 ' + (n > 2 ? '1～' + n + '（或 A～' + LETTERS[n - 1] + '）' : '1 或 2') + ' 選答案，Enter 下一題</p>'; }

  /* ---------- 15. 免費練習：分頁 ---------- */
  var playTabs = { select: function () {}, go: function () {}, mark: function () { return 0; }, isLast: function () { return true; }, on: function () {}, onLevel: function () {}, level: function () {} };
  var drawerApi = { open: function () {}, close: function () {}, syncHash: function () {} };
  function initPlayTabs() {
    var list = $('.play-tabs');
    if (!list) return;
    var tabs = $$('[role="tab"]', list);
    var hooks = {}, levelHooks = {}, cur = '';
    // 手機上分頁列會左右滑：兩邊還有分頁時淡出邊緣，提示可以滑
    function edges() {
      var max = list.scrollWidth - list.clientWidth;
      list.classList.toggle('is-more-r', max > 2 && list.scrollLeft < max - 2);
      list.classList.toggle('is-more-l', max > 2 && list.scrollLeft > 2);
    }
    // 選到的分頁被切在畫面外（例如從「我的錯題本」打開），就把它捲到分頁列中間
    function showTab(t, instant) {
      if (!t || !list.clientWidth || list.scrollWidth <= list.clientWidth + 1) { edges(); return; }
      var lr = list.getBoundingClientRect(), tr = t.getBoundingClientRect();
      if (tr.left < lr.left + 24 || tr.right > lr.right - 24) {
        var to = list.scrollLeft + (tr.left - lr.left) - (lr.width - tr.width) / 2;
        to = Math.max(0, Math.min(to, list.scrollWidth - list.clientWidth));
        if (instant || RM || !list.scrollTo) list.scrollLeft = to;
        else list.scrollTo({ left: to, behavior: 'smooth' });
      }
      edges();
    }
    function select(id, focus, instant) {
      var shown = null;
      tabs.forEach(function (t) {
        var on = t.id === id;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
        if (on) shown = t;
        if (on && focus) t.focus({ preventScroll: true });
      });
      cur = id;
      if (shown && id !== 'tabDaily') store.set('cs-last-tab', id);
      if (shown) drawerApi.syncHash(id);
      showTab(shown, instant);
      var db = $('#drawerBody');
      if (db) db.scrollTop = 0;
      (hooks[id] || []).forEach(function (f) { safe('切換練習', f); });
    }
    // 切分頁的共用入口：需要題目的分頁，題目還沒下載好時先切過去顯示「題目載入中…」，到了再接著顯示內容
    // （錯題本不用等題目）。後來又切到別的分頁，就不再接著做先前那一次。
    var FREE = { tabBook: 1, tabExams: 1 }, seq = 0;   // 錯題本、考古題（v52，只有官方連結）不用等題目檔
    function go(id, focus, lv, instant) {
      var n = ++seq;
      select(id, focus, instant);
      if (lv !== undefined) playTabs.level(id, lv);
      if (FREE[id] || playReady()) { var w = $('#drawerWait'); if (w) w.hidden = true; return; }
      whenPlay(function () {
        if (n !== seq) return;
        select(id, false, true);
        if (lv !== undefined) playTabs.level(id, lv);
      });
    }
    playTabs = {
      select: select,
      go: go,
      mark: function () { return ++seq; },
      isLast: function (n) { return n === seq; },
      current: function () { return cur; },
      on: function (id, fn) { (hooks[id] = hooks[id] || []).push(fn); },   // 切到這個分頁時要做的事（可以登記好幾個）
      // 各練習登記「切換程度」的方法；從頁尾連結、今日一題打開時可以直接跳到指定程度
      // 第二個參數可以再指定單元／文章／文法主題（今日一題的「練這個單元」用）
      onLevel: function (id, fn) { levelHooks[id] = fn; },
      level: function (id, k, sub) { if (levelHooks[id]) { try { levelHooks[id](k || '', sub || ''); } catch (e) { /* ignore */ } } }
    };
    list.addEventListener('scroll', edges, { passive: true });
    window.addEventListener('resize', function () { showTab($('[aria-selected="true"]', list), true); });
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { go(t.id); });
      t.addEventListener('keydown', function (e) {
        var vis = tabs.filter(function (x) { return !x.hidden; }), i = vis.indexOf(t), k = e.key, n = null;
        if (i < 0) return;
        if (k === 'ArrowRight') n = vis[(i + 1) % vis.length];
        else if (k === 'ArrowLeft') n = vis[(i - 1 + vis.length) % vis.length];
        else if (k === 'Home') n = vis[0];
        else if (k === 'End') n = vis[vis.length - 1];
        if (n) { e.preventDefault(); go(n.id, true); }
      });
    });
    // 夾層裡的連結：<button data-play-tab="tabCloze"> 直接切到指定練習
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-play-tab]') : null;
      if (a) go(a.getAttribute('data-play-tab'), false, a.getAttribute('data-play-level'));
    });
    // v42 電腦上作答更快：鍵盤焦點在題目區裡時，按 1～4 或 A～D 選答案。
    // 只在題目區有焦點時才有作用（打字、讀屏的快速鍵、頁面其他地方都不受影響）
    var ZONE = '.cz-q, .vq, .ls-stage, .rv-card';
    var OPTS = '[data-pick], [data-vq-pick], [data-dq-pick], [data-rv-pick], .ls-choice';
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      var t = e.target;
      if (!t || !t.closest || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
      var zone = t.closest(ZONE);
      if (!zone || !zone.closest('#practiceDrawer')) return;
      var k = e.key || '', n = /^[1-4]$/.test(k) ? +k - 1 : /^[a-dA-D]$/.test(k) ? k.toUpperCase().charCodeAt(0) - 65 : -1;
      if (n < 0) return;
      var opts = $$(OPTS, zone).filter(function (b) { return !b.disabled && !b.hidden && b.getClientRects().length; });
      if (!opts.length || !opts[n]) return;
      e.preventDefault();
      opts[n].click();
    });
    fillCtas($('#practiceDrawer'));
    bindLinks($('#practiceDrawer'));
  }

  /* ---------- 16. 單字卡 ---------- */
  function initCards() {
    var all = (PLAY.units || []).filter(function (u) { return u && u.words && u.words.length; });
    var card = $('#fcCard');
    if (!card || !all.length) { var tb = $('#tabCards'); if (tb) tb.hidden = true; return; }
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
    var site = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, ''), qr = qrSVG();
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
    var site = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, ''), qr = qrSVG();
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
    if (!stage || !groups.length) { var tb = $('#tabListen'); if (tb) tb.hidden = true; return; }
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
    if (!box || !all.length) { var tb = $('#tabCloze'); if (tb) tb.hidden = true; return; }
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
    if (!box || !groups.length) { var tb = $('#tabGrammar'); if (tb) tb.hidden = true; return; }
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
      empty: $('#mbEmpty'), actions: $('#mbActions'), print: $('#mbPrint'), clear: $('#mbClear'), tabSub: $('#tabBook span') };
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
    function tabLabel() {
      if (!el.tabSub) return;
      var n = practice.due().length;
      el.tabSub.textContent = n ? '今天複習 ' + n + ' 題' : '答錯自動收集';
      var tb = el.tabSub.parentNode; if (tb && tb.classList) tb.classList.toggle('has-due', n > 0); // 手機上副標收起來時，用小點提示今天有要複習的題目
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
      tabLabel();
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
    function stopReview() { rv = null; render(); var b = $('[data-rv-start]', el.review) || $('#tabBook'); if (b) b.focus({ preventScroll: true }); drawerReveal(el.stats, 'start'); }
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
    practice.on(function () { tabLabel(); if (!panel.hidden) render(); });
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
      var site = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, ''), qr = qrSVG(), now = new Date(Date.now() + 8 * 3600e3);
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
  var dailyApi = { pending: function () { return false; }, sync: function () {} };
  function initDaily() {
    var box = $('#dqBox'), after = $('#dqAfter'), cta = $('#dqCta'), dateEl = $('#dqDate'), tab = $('#tabDaily');
    if (!box || !tab) return;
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
    if (!levels.length) { tab.hidden = true; return; }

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
      dailyApi.sync();
    }
    // 換程度時重新讀一次今天的紀錄（夾層開著過了午夜，也不會把前一天的狀態存回去）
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
      var url = SITE_URL.replace(/\/*$/, '/') + '#daily', ok = picked() === qz.ans;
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
      if (e.target.closest('[data-dq-book]')) { playTabs.select('tabBook', true); return; }
      if (e.target.closest('[data-dq-go]')) {
        var t = it.kind === 'gr' ? 'tabGrammar' : it.kind === 'vc' ? 'tabCards' : 'tabCloze';
        playTabs.select(t, true);
        playTabs.level(t, st.lv, it.kind === 'gr' ? it.t.id : it.kind === 'vc' ? it.u.id : it.c.id);
      }
    });
    // 「免費資源」入口（導覽列、手機選單、大螢幕右側標籤）：練過的人，今天的題目還沒做時加一個小點
    var dots = $$('#sideTab, .main-nav .nav-free, .mobile-nav .m-tool').map(function (el) {
      var sr = document.createElement('span'); sr.className = 'sr-only'; el.appendChild(sr);
      return { el: el, sr: sr };
    });
    dailyApi = {
      pending: function () { var s = load(), a = s.a[s.lv], x = itemFor(s.lv); return !(a && a.k === x.key); },
      sync: function () {
        var act = store.get('cs-activity', {}), on = !!(act && typeof act === 'object' && Object.keys(act).length) && dailyApi.pending();
        dots.forEach(function (d) { d.el.classList.toggle('has-new', on); d.sr.textContent = on ? '（今日一題還沒做）' : ''; });
      }
    };
    playTabs.on('tabDaily', function () { st = load(); markLevel(st.lv); render(); });
    practice.on(function () { dailyApi.sync(); });
    render();
  }

  function initSlowSpeech() {
    var b = $('#ttsSlow');
    if (!b || !TTS.ok) return;
    b.hidden = false;
    b.setAttribute('aria-pressed', String(TTS.slow()));
    b.addEventListener('click', function () {
      var on = !TTS.slow();
      TTS.slow(on);
      b.setAttribute('aria-pressed', String(on));
      toast(on ? '已改成慢速發音。' : '已改回正常速度。');
    });
  }

  /* ---------- 18-3. 作文升級句型（在作文體檢分頁裡切換） ---------- */
  function initPhrases() {
    var data = (PLAY.phrases || []).filter(function (g) { return g && g.rows && g.rows.length; });
    var seg = $('#ckMode'), bank = $('#phraseBank'), main = $('#ckMain'), list = $('#pbList'), filter = $('#pbLevel');
    if (!seg || !bank || !main || !list) return;
    if (!data.length) { seg.hidden = true; return; }
    var SAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg>';
    list.innerHTML = data.map(function (g) {
      return '<section class="pb-group"><h3>' + esc(g.fn) + '</h3><ul>' + g.rows.map(function (r) {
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
      $$('[data-ck]', seg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ck') === m)); });
      bank.hidden = m !== 'phrases';
      main.hidden = m !== 'check';
      if (tr) tr.hidden = m !== 'translate';
      if (m === 'translate') document.dispatchEvent(new CustomEvent('cs-translate-shown'));
      playPos.set('ck', 'mode', m);   // 下次打開「寫作翻譯」接著用同一個功能
      drawerApi.syncHash();           // 網址跟著換（#checker／#phrases／#translate）
    }
    seg.addEventListener('click', function (e) { var b = e.target.closest('[data-ck]'); if (b) setMode(b.getAttribute('data-ck')); });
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
    // 從連結指定功能（#checker、#phrases、#translate）；沒指定就維持上次用的功能
    playTabs.onLevel('tabChecker', function (k) { if (k === 'phrases' || k === 'translate' || k === 'check') setMode(k); });
    var m0 = playPos.get('ck', 'mode', 'check');
    if (m0 === 'phrases' || m0 === 'translate') setMode(m0);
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
    if (!box || !subs.length) { var tb = $('#tabSubj'); if (tb) tb.hidden = true; return; }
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
          return '<section class="sj-ns"><h3>' + esc(n.h) + '</h3><dl>' + n.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + (hide ? '<button class="nt-show" type="button" data-nt aria-label="看說明：' + esc(r[0]) + '">看說明</button><span hidden>' + esc(r[1]) + '</span>' : esc(r[1])) + '</dd></div>'; }).join('') + '</dl></section>';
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

  /* ---------- 19-2. 段考準備（v71）：文法健檢、讀書計畫、一週練習紀錄、計算紙 ---------- */
  // 程式和題目都在 prep.js（和 play.js 一起下載），這裡只把共用的工具交給它
  var prepApi = {};
  function initPrep() {
    var tb = $('#tabPrep');
    if (typeof window.CS_PREP !== 'function' || !SERIES.length) { if (tb) tb.hidden = true; return; }
    window.CS_PREP({
      $: $, $$: $$, esc: esc, store: store, practice: practice, playTabs: playTabs, playPos: playPos, myLevel: myLevel, lvLabel: lvLabel, LETTERS: LETTERS,
      SERIES: SERIES, SITE_URL: SITE_URL, api: prepApi, shuffle: shuffle, findItem: findItem, hasPrice: hasPrice, promoPrice: promoPrice, money: money, bindLinks: bindLinks,
      drawerReveal: drawerReveal, focusFirst: focusFirst, keysHTML: keysHTML, toast: toast, shareLink: shareLink,
      printSheet: printSheet, sheetHead: sheetHead, sheetBlank: sheetBlank,
      syncHash: function (id) { drawerApi.syncHash(id); }
    });
  }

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

  /* ---------- 21. 動態效果共用 ---------- */
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FINE = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var HAS_IO = 'IntersectionObserver' in window;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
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

  /* ---------- 27. 免費練習夾層（側邊抽屜） ---------- */
  var sideApi = { close: function () { return null; } };
  function initDrawer() {
    var dr = $('#practiceDrawer');
    if (!dr) return;
    var panel = $('.drawer-panel', dr), bodyEl = $('#drawerBody'), side = $('#sideTab');
    var opener = null, closeTimer = 0;
    var HASH = { '#play': 'auto', '#practice': 'auto', '#daily': 'tabDaily', '#play-cards': 'tabCards', '#play-listen': 'tabListen', '#play-cloze': 'tabCloze', '#play-grammar': 'tabGrammar', '#mistakes': 'tabBook', '#checker': 'tabChecker', '#phrases': 'tabChecker', '#translate': 'tabChecker', '#subjects': 'tabSubj', '#past-exams': 'tabExams', '#exam-prep': 'tabPrep', '#grammar-check': 'tabPrep', '#study-plan': 'tabPrep' };
    var SLUG = { tabDaily: '#daily', tabCards: '#play-cards', tabListen: '#play-listen', tabCloze: '#play-cloze', tabGrammar: '#play-grammar', tabChecker: '#checker', tabBook: '#mistakes', tabSubj: '#subjects', tabExams: '#past-exams', tabPrep: '#grammar-check' };
    function isOpen() { return !dr.hidden && dr.classList.contains('is-open'); }
    function setHash(h) { try { history.replaceState(null, '', location.pathname + location.search + (h || '')); } catch (e) { /* ignore */ } }
    // 「免費練習」入口：今天的今日一題還沒做就先開今日一題，做過了就回到上次練的那一項
    function autoTab() {
      if (dailyApi.pending()) return 'tabDaily';
      var last = store.get('cs-last-tab', ''), t = last && document.getElementById(last);
      return t && t.getAttribute('role') === 'tab' && !t.hidden ? last : 'tabCards';
    }
    function open(tabId, from) {
      flushLater();
      loadPlay(); // 題目檔還沒下載就馬上開始下載
      var lv = from && from.getAttribute ? from.getAttribute('data-play-level') : '';
      var HLV = { '#phrases': 'phrases', '#translate': 'translate', '#checker': 'check', '#grammar-check': 'gcheck', '#study-plan': 'plan' };
      if (!lv) lv = HLV[(from && from.getAttribute && from.getAttribute('href')) || (from ? '' : location.hash)] || lv;   // 連結看自己的網址，直接開網址時看網址列
      var mn = $('#mobileNav'), mt = $('#menuToggle');
      if (mn && !mn.hidden && mt) mt.click();
      clearTimeout(closeTimer);
      var fresh = !isOpen();
      if (fresh) {
        var so = sideApi.close();   // 從冊別一覽這種夾層裡打開練習：先關掉那個夾層，之後焦點回到原本的按鈕
        opener = so || from || document.activeElement;
        dr.hidden = false;
        lockScroll(true);
        void dr.offsetWidth;
        dr.classList.add('is-open');
      }
      var auto = !tabId || tabId === 'auto';
      if (auto && !playReady()) {
        // 「免費練習」入口要看今日一題做了沒，先等題目下載好再決定開哪一項
        var n = playTabs.mark();
        whenPlay(function () { if (playTabs.isLast(n) && isOpen()) show(autoTab(), lv, true); });
        return;
      }
      show(auto ? autoTab() : tabId, lv, fresh);
    }
    function show(tabId, lv, instant) {
      var tab = document.getElementById(tabId);
      if (!tab || tab.hidden) tabId = 'tabCards';
      playTabs.go(tabId, false, lv, instant);
      setHash(hashFor(tabId, lv));
      setTimeout(function () { var t = $('.play-tab[aria-selected="true"]', dr); if (t) t.focus({ preventScroll: true }); }, RM ? 0 : 320);
    }
    function close() {
      if (dr.hidden) return;
      dr.classList.remove('is-open');
      lockScroll(false);
      setHash('');
      closeTimer = setTimeout(function () { dr.hidden = true; }, RM ? 0 : 420);
      if (opener && opener.focus && document.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    // 網址跟著現在看的練習：重新整理或分享連結，都會回到同一個地方
    function hashFor(tabId, lv) {
      if (tabId === 'tabChecker') {
        var m = lv === 'phrases' || lv === 'translate' || lv === 'check' ? lv : '';
        if (!m) { var b = $('#ckMode [aria-pressed="true"]'); m = b ? b.getAttribute('data-ck') : 'check'; }
        return m === 'phrases' ? '#phrases' : m === 'translate' ? '#translate' : '#checker';
      }
      if (tabId === 'tabPrep') {
        var pm = lv === 'plan' || lv === 'gcheck' ? lv : '';
        if (!pm) { var pb = $('#ppMode [aria-pressed="true"]'); pm = pb ? pb.getAttribute('data-pp') : 'gcheck'; }
        return pm === 'plan' ? '#study-plan' : '#grammar-check';
      }
      return SLUG[tabId] || '#play-cards';
    }
    drawerApi = {
      open: open, close: close,
      syncHash: function (tabId) {
        if (!isOpen()) return;
        var t = tabId || (($('.play-tab[aria-selected="true"]', dr) || {}).id || '');
        if (t) setHash(hashFor(t));
      }
    };

    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-open-drawer]') : null;
      if (b) { e.preventDefault(); open(b.getAttribute('data-open-drawer'), b); return; }
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (a && HASH[a.getAttribute('href')]) { e.preventDefault(); open(HASH[a.getAttribute('href')], a); }
    });
    $$('[data-drawer-close]', dr).forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      var vp = $('#viewPick');
      if (vp && !vp.hidden) return; // 版面選擇視窗在最上層
      var pv = $('#pvModal'), cm = $('#copyModal');
      if ((pv && !pv.hidden) || (cm && !cm.hidden)) return; // 試閱視窗在上層時，先交給它處理
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') trapFocus(e, panel);
    }, true); // 用捕獲階段先判斷：試閱視窗開著時只關試閱，不會連夾層一起關
    // 手機：在標題列往下滑可以關閉
    var head = $('.drawer-head', dr), sy = 0;
    if (head) {
      head.addEventListener('touchstart', function (e) { sy = e.touches[0].clientY; }, { passive: true });
      head.addEventListener('touchend', function (e) { if (e.changedTouches[0].clientY - sy > 70) close(); }, { passive: true });
    }
    if (side && 'IntersectionObserver' in window) {
      // 側邊標籤在首頁大圖之後才出現，不打擾第一眼
      var hero = $('#hero');
      if (hero) new IntersectionObserver(function (es) { side.classList.toggle('is-visible', !es[0].isIntersecting); }, { threshold: 0.25 }).observe(hero);
      else side.classList.add('is-visible');
    } else if (side) side.classList.add('is-visible');
    function fromHash() { var t = HASH[location.hash]; if (t) open(t, null); }
    window.addEventListener('hashchange', fromHash);
    fromHash();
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
      '<p class="gs-check"><span>不知道從哪一冊開始？免費的文法健檢會列出要先補的文法和對應的冊別。</span><a class="btn btn-ghost" href="#grammar-check" data-play-level="gcheck">做文法健檢</a></p>' +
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
      if (drawerApi) drawerApi.close();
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
    sideApi.close = function () { if (!cur) return null; var o = opener; close(); return o; };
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

  /* ---------- 手機版／電腦版 ---------- */
  // 選擇存在瀏覽器裡（cs-view）；<head> 裡的小程式依這個值決定版面寬度。
  // 換版面一定要重新載入，手機才會用新的寬度從頭排版。
  var VIEW_KEY = 'cs-view';
  function storedView() { try { return localStorage.getItem(VIEW_KEY); } catch (e) { return null; } }
  function viewNow() { return document.documentElement.classList.contains('view-desktop') ? 'desktop' : 'mobile'; }
  function isPhoneOrTablet() {
    var touch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
    var s = window.screen ? Math.min(screen.width || 9999, screen.height || 9999) : 9999;
    return touch && s <= 1024;
  }
  function setView(v) {
    var saved = false;
    try { localStorage.setItem(VIEW_KEY, v); saved = localStorage.getItem(VIEW_KEY) === v; } catch (e) { saved = false; }
    if (v === viewNow()) return;
    var url = null;
    try { url = new URL(location.href); if (saved) url.searchParams.delete('view'); else url.searchParams.set('view', v); } catch (e) { url = null; }
    window.scrollTo(0, 0);
    if (url && url.href !== location.href) location.replace(url.href); else location.reload();
  }
  function initViewPick() {
    var force = /[?&]viewpick=1\b/.test(location.search); // 在電腦上預覽選擇視窗用
    if (!isPhoneOrTablet() && !force) return;
    var sw = $('#viewSwitch');
    if (sw && isPhoneOrTablet()) {
      var cur = viewNow();
      $$('[data-set-view]', sw).forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-set-view') === cur ? 'true' : 'false');
        b.addEventListener('click', function () { setView(b.getAttribute('data-set-view')); });
      });
      sw.hidden = false;
    }
    var pick = $('#viewPick');
    if (!pick) return;
    var q = null;
    try { q = new URLSearchParams(location.search).get('view'); } catch (e) { q = null; }
    if (!force) {
      if (storedView() || q) return;
      // 不能儲存選擇的瀏覽器：同一次瀏覽只問一次，不會每換一頁就跳出來
      try { if (sessionStorage.getItem('cs-view-asked')) return; sessionStorage.setItem('cs-view-asked', '1'); } catch (e) { /* ignore */ }
    }
    var panel = $('.viewpick-panel', pick), back = document.activeElement;
    pick.hidden = false;
    lockScroll(true);
    // 焦點放在整個視窗上（不預先選任何一個），讀螢幕軟體會先唸標題
    setTimeout(function () { if (panel) panel.focus({ preventScroll: true }); }, 60);
    function choose(v) {
      if (v === 'desktop') { setView('desktop'); return; }
      try { localStorage.setItem(VIEW_KEY, 'mobile'); } catch (e) { /* ignore */ }
      pick.hidden = true;
      lockScroll(false);
      if (back && back.focus && document.contains(back)) { try { back.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    $$('[data-pick-view]', pick).forEach(function (b) {
      b.addEventListener('click', function () { choose(b.getAttribute('data-pick-view')); });
    });
    document.addEventListener('keydown', function (e) {
      if (pick.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); choose('mobile'); }
      else if (e.key === 'Tab') { e.stopImmediatePropagation(); trapFocus(e, panel); }
    }, true);
  }

  /* ---------- 首頁考試倒數（日期在設定區 ⑤ exams） ---------- */
  var WEEK = '日一二三四五六';
  function twToday() {  // 用台灣日期算，不受手機時區影響
    var n = new Date(Date.now() + 8 * 36e5);
    return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  }
  function parseDay(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim());
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
  }
  function mdw(ms) { var d = new Date(ms); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + WEEK.charAt(d.getUTCDay()) + '）'; }
  // 考試期間：1/22–24（五～日）；跨月寫成 1/31–2/1（六～日）；只有一天就寫 5/15（六）
  function span(s, e) {
    if (!(e > s)) return mdw(s);
    var a = new Date(s), b = new Date(e), m1 = a.getUTCMonth() + 1, m2 = b.getUTCMonth() + 1;
    return m1 + '/' + a.getUTCDate() + '–' + (m2 === m1 ? '' : m2 + '/') + b.getUTCDate() + '<span class="cd-w">（' + WEEK.charAt(a.getUTCDay()) + '～' + WEEK.charAt(b.getUTCDay()) + '）</span>';
  }
  // 頁尾版權年份：2027 年起自動寫成「2026–2027」（用台灣日期）
  function initYear() {
    var y = new Date(Date.now() + 8 * 36e5).getUTCFullYear();
    $$('[data-year-from]').forEach(function (el) {
      var f = parseInt(el.getAttribute('data-year-from'), 10);
      if (f && y > f) el.textContent = f + '–' + y;
    });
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

  /* ---------- 啟動 ---------- */
  // 第一個畫面需要的先跑；其餘（夾層裡的練習、常見問題、結構化資料…）等瀏覽器有空再跑，手機開啟更快
  safe('上架狀態', initSaleState);
  safe('優惠活動', initPromo);
  safe('考試倒數', initCountdown);
  safe('版權年份', initYear);
  safe('Logo', initLogo);
  safe('手機版電腦版', initViewPick);
  safe('外部連結', initLinks);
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
  later('免費練習分頁', initPlayTabs);
  later('錯題本', initBook);
  // 這幾個要等題目檔（play.js）下載好才開始
  afterData('今日一題', initDaily);
  afterData('單字卡', initCards);
  afterData('聽音辨字', initListen);
  afterData('克漏字挑戰', initCloze);
  afterData('文法快測', initGrammar);
  afterData('作文升級句型', initPhrases);
  afterData('中譯英練習', initTranslate);
  afterData('段考準備', initPrep);
  afterData('會考加練', initSubjects);
  later('慢速發音', initSlowSpeech);
  later('作文體檢機', initChecker);
  later('團購試算', initCalc);
  later('常見問題', initFaq);
  later('數字跳動', initCounters);
  later('文字點亮', initStatement);
  later('書封傾斜', initTilt);
  later('結構化資料', injectJsonLd);
  safe('免費練習夾層', initDrawer);
  safe('收起來的內容（夾層）', initSideDrawers);
  safe('分享試閱連結', openFromUrl);
  scheduleLater();
  // 首頁顯示出來之後，有空時才在背景下載試閱頁和題目檔，不和首頁搶網路；
  // 點「免費試閱」、翻開來看、打開免費練習時則會馬上下載
  function prefetchPlay() {
    setTimeout(function () {
      var ric = window.requestIdleCallback || function (cb) { return setTimeout(cb, 1); };
      ric(function () { if (PREVIEW_ON) loadPages(); loadPlay(); }, { timeout: 3000 });
    }, 400);
  }
  if (document.readyState === 'complete') prefetchPlay(); else window.addEventListener('load', prefetchPlay);
})();
