/* =====================================================================
   琢學堂｜CraftStudy — 共用程式（首頁和免費學習館都會用到）
   build.py 會組成兩份：首頁 = shared.js + home.js；免費學習館 = shared.js + free.js。
   全部功能都在訪客的瀏覽器本機執行，不連任何伺服器、不蒐集任何資料。
   ===================================================================== */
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
  // 手動複製視窗的關閉鈕、Esc（v72 搬到這裡：原本和試閱寫在一起，關掉試閱時這個視窗就關不掉）
  function initCopyModal() {
    var m = $('#copyModal');
    if (!m) return;
    $$('[data-close]', m).forEach(function (b) { b.addEventListener('click', closeCopyModal); });
    document.addEventListener('keydown', function (e) {
      if (m.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeCopyModal(); }
      else if (e.key === 'Tab') { e.stopImmediatePropagation(); trapFocus(e, $('.copy-panel', m)); }
    }, true);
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
  function trapFocus(e, container) {
    var f = $$('a[href], button:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  var QR_SITE = { site: 'https://craftstudytw.com', n: 25, d: 'M0 0h7v1h-7zM8 0h2v1h-2zM12 0h3v1h-3zM16 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM11 1h2v1h-2zM14 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h2v1h-2zM13 2h2v1h-2zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h4v1h-4zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM11 4h2v1h-2zM15 4h2v1h-2zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM13 5h2v1h-2zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM9 8h3v1h-3zM14 8h1v1h-1zM18 8h1v1h-1zM21 8h1v1h-1zM23 8h2v1h-2zM1 9h2v1h-2zM4 9h2v1h-2zM8 9h1v1h-1zM11 9h2v1h-2zM14 9h1v1h-1zM16 9h2v1h-2zM19 9h1v1h-1zM23 9h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h2v1h-2zM13 10h1v1h-1zM17 10h1v1h-1zM19 10h1v1h-1zM1 11h1v1h-1zM3 11h2v1h-2zM8 11h1v1h-1zM11 11h1v1h-1zM13 11h2v1h-2zM18 11h2v1h-2zM21 11h2v1h-2zM1 12h1v1h-1zM3 12h4v1h-4zM8 12h1v1h-1zM11 12h3v1h-3zM15 12h4v1h-4zM20 12h1v1h-1zM22 12h3v1h-3zM1 13h3v1h-3zM5 13h1v1h-1zM7 13h1v1h-1zM10 13h2v1h-2zM13 13h8v1h-8zM24 13h1v1h-1zM1 14h7v1h-7zM9 14h1v1h-1zM14 14h1v1h-1zM20 14h1v1h-1zM22 14h2v1h-2zM0 15h1v1h-1zM2 15h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM12 15h1v1h-1zM17 15h4v1h-4zM24 15h1v1h-1zM2 16h1v1h-1zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h1v1h-1zM16 16h9v1h-9zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h1v1h-1zM15 17h2v1h-2zM20 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h3v1h-3zM13 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM22 18h3v1h-3zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h3v1h-3zM12 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM10 20h2v1h-2zM14 20h1v1h-1zM16 20h6v1h-6zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h1v1h-1zM11 21h3v1h-3zM15 21h1v1h-1zM17 21h2v1h-2zM20 21h5v1h-5zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h1v1h-1zM11 22h3v1h-3zM15 22h1v1h-1zM17 22h2v1h-2zM20 22h1v1h-1zM22 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h1v1h-1zM12 23h4v1h-4zM17 23h1v1h-1zM20 23h1v1h-1zM22 23h1v1h-1zM0 24h7v1h-7zM8 24h2v1h-2zM11 24h4v1h-4zM19 24h6v1h-6z' };
  function qrSVG() {
    if (SITE_URL.replace(/\/+$/, '') !== QR_SITE.site) return '';
    var q = 3, s = QR_SITE.n + q * 2;
    return '<svg class="ps-qr" viewBox="' + (-q) + ' ' + (-q) + ' ' + s + ' ' + s + '" shape-rendering="crispEdges" aria-hidden="true"><rect x="' + (-q) + '" y="' + (-q) + '" width="' + s + '" height="' + s + '" fill="#fff"/><path fill="#000" d="' + QR_SITE.d + '"/></svg>';
  }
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
  var store = {
    get: function (k, d) { try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無痕模式等情況：不記錄 */ } }
  };
  /* ---------- 21. 動態效果共用 ---------- */
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FINE = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var HAS_IO = 'IntersectionObserver' in window;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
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
