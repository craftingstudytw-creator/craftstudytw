"""文法重點 /grammar/：把 lessons.txt 做成 28 個靜態頁面和一頁目錄（build.py 會用到）。

靜態頁面不用等程式就看得到全部內容，搜尋引擎也讀得到；只有「唸例句」「打勾看過的」用到一小段程式。
冊名、年級、分類、蝦皮連結都從設定區的「國中英文文法專題」帶進來，不用在這裡再寫一次。
"""
import html, json, pathlib, re, sys

B = pathlib.Path(__file__).resolve().parent
SITE = 'https://craftstudytw.com'
CATS = ['時態', '動詞用法', '句型', '詞類']
# 文法快測裡有同一個主題的：程度、主題代號（和 prep.js 的 CS_CHECK.free 一樣）
QUIZ = {'G03': ('jh', 'jh-pp'), 'G04': ('jh', 'jh-pass'), 'G06': ('jh', 'jh-cmp'), 'G07': ('jh', 'jh-rel'),
        'G10': ('jh', 'jh-inf'), 'G11': ('jh', 'jh-conj'), 'G13': ('el', 'el-ing'), 'G27': ('el', 'el-there')}


def load():
    out, cur, n = [], None, 0
    for raw in (B / 'lessons.txt').read_text(encoding='utf-8').split('\n'):
        n += 1
        line = raw.strip()
        if not line or line.startswith('#'):
            continue

        def bad(msg):
            sys.exit(f'lessons.txt 第 {n} 行：{msg}\n  {line}')

        if line.startswith('=='):
            f = [x.strip() for x in line[2:].split('|')]
            if len(f) != 3:
                bad('要寫成「== 冊號 | 網址 | 副標」')
            cur = {'code': f[0], 'slug': f[1], 'sub': f[2], 'lead': '', 'forms': [], 'uses': [], 'bads': []}
            out.append(cur)
            continue
        key, _, rest = line.partition(':')
        f = [x.strip() for x in rest.split(' | ')]
        if any(x.count('*') % 2 for x in f):
            bad('星號要成對')
        if key == 'lead':
            cur['lead'] = rest.strip()
        elif key == 'form':
            len(f) == 4 or bad('form 要有 4 欄')
            cur['forms'].append(f)
        elif key == 'use':
            len(f) == 2 or bad('use 要有 2 欄')
            cur['uses'].append({'h': f[0], 'p': f[1], 'ex': []})
        elif key == 'ex':
            len(f) == 2 or bad('ex 要有 2 欄')
            cur['uses'][-1]['ex'].append(f)
        elif key == 'bad':
            len(f) == 3 or bad('bad 要有 3 欄')
            cur['bads'].append(f)
        else:
            bad('看不懂這一行')
    for x in out:
        if not x['lead'] or len(x['forms']) < 3 or len(x['uses']) < 3 or len(x['bads']) < 3 or any(len(u['ex']) != 2 for u in x['uses']):
            sys.exit(f'lessons.txt：{x["code"]} 的內容不完整')
    return out


LESSONS = load()


def slugs():
    return {x['code']: x['slug'] for x in LESSONS}


esc = lambda s: html.escape(s, quote=False)
EN_RUN = re.compile(r"[A-Za-z][A-Za-z0-9’'./…\-]*(?:\s+[A-Za-z][A-Za-z0-9’'./…\-]*)*")


def mark(s, tag='b'):
    """*…* → 加粗"""
    return re.sub(r'\*([^*]+)\*', lambda m: f'<{tag}>{m.group(1)}</{tag}>', esc(s))


def plain(s):
    return s.replace('*', '')


def speak(s):
    """唸的句子：有「→」的唸後面那一句；括號裡可以省略的字照樣唸"""
    t = plain(s).split('→')[-1]
    return re.sub(r'[()（）]', '', t).replace('—', ' ').strip()


SAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg>'
BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'
PRINT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="7" rx="1.5"/><path d="M7 14h10v6H7z"/></svg>'


def ex_html(en, zh):
    return (f'<div class="gl-ex"><p class="gl-en" lang="en">{mark(en)}</p><p class="gl-zh">{esc(zh)}</p>'
            f'<button class="gl-say" type="button" data-say="{html.escape(speak(en))}" aria-label="唸這一句">{SAY}</button></div>')


def head(title, desc, path, ogv, extra='', og_title=''):
    og_title = og_title or title.split('｜')[0]
    return f'''<!DOCTYPE html>
<html lang="zh-Hant-TW" class="at-tool">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" id="viewportMeta" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <script>(function () {{ var v = null; try {{ v = localStorage.getItem('cs-view'); }} catch (e) {{}} if (v === 'desktop') {{ document.documentElement.classList.add('view-desktop'); var m = document.getElementById('viewportMeta'), s = window.screen ? Math.min(screen.width || 0, screen.height || 0) : 0; if (m) m.setAttribute('content', s ? 'width=1120, initial-scale=' + Math.min(1, Math.round(s / 1120 * 1000) / 1000) : 'width=1120'); }} }})();</script>
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta name="format-detection" content="telephone=no" />
  <title>{esc(title)}</title>
  <meta name="description" content="{html.escape(desc)}" />
  <link rel="canonical" href="{SITE}{path}" />
  <meta name="theme-color" content="#FFFFFF" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="zh_TW" />
  <meta property="og:site_name" content="琢學堂｜CraftStudy" />
  <meta property="og:url" content="{SITE}{path}" />
  <meta property="og:title" content="{html.escape(og_title)}" />
  <meta property="og:description" content="{html.escape(desc)}" />
  <meta property="og:image" content="{SITE}{path}og.png?v={ogv}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" href="/icon-192.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" /><link rel="manifest" href="/free/manifest.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Noto+Serif+TC:wght@600;700&display=swap" media="print" onload="this.media='all'" />
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Noto+Serif+TC:wght@600;700&display=swap" /></noscript>
  <style>
/*__STYLE__*/
  </style>
{extra}</head>
'''


SCRIPT = r'''(function () {
  'use strict';
  function $(q, r) { return (r || document).querySelector(q); }
  // 手機選單
  var t = $('#menuToggle'), n = $('#mobileNav'), h = $('#siteHeader');
  function set(o) { t.setAttribute('aria-expanded', String(o)); t.setAttribute('aria-label', o ? '關閉選單' : '開啟選單'); n.hidden = !o; }
  if (t && n) {
    t.addEventListener('click', function () { set(n.hidden); });
    document.addEventListener('click', function (e) { if (!n.hidden && !h.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !n.hidden) { set(false); t.focus(); } });
  }
  // 唸例句（手機、電腦內建的發音；和免費學習館共用「慢速發音」的設定）
  var sp = window.speechSynthesis, ok = !!(sp && window.SpeechSynthesisUtterance), v = null;
  function pick() {
    try {
      var en = (sp.getVoices() || []).filter(function (x) { return /^en[-_]/i.test(x.lang); }), us = en.filter(function (x) { return /US/i.test(x.lang); });
      v = us.filter(function (x) { return /Samantha|Google US English|Aria|Jenny|Ava|Allison/i.test(x.name); })[0] || us[0] || en[0] || null;
    } catch (e) { v = null; }
  }
  if (ok) {
    document.documentElement.classList.add('can-say'); pick();
    try { sp.addEventListener('voiceschanged', pick); } catch (e) { /* ignore */ }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-say]');
      if (!b) return;
      try {
        sp.cancel();
        var u = new SpeechSynthesisUtterance(b.getAttribute('data-say')), slow = false;
        try { slow = localStorage.getItem('cs-tts-slow') === 'true'; } catch (x) { /* ignore */ }
        u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = .85 * (slow ? .7 : 1);
        sp.speak(u);
      } catch (x) { /* ignore */ }
    });
  }
  // 看過的文法：目錄打勾，免費學習館顯示看了幾個（只存在這台裝置）
  var K = 'cs-lessons', m = {};
  try { m = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) { m = {}; }
  var c = document.body.getAttribute('data-code');
  if (c) setTimeout(function () { m[c] = 1; try { localStorage.setItem(K, JSON.stringify(m)); } catch (e) { /* ignore */ } }, 8000);
  Array.prototype.forEach.call(document.querySelectorAll('[data-gl]'), function (a) {
    if (!m[a.getAttribute('data-gl')]) return;
    a.classList.add('is-read');
    var s = document.createElement('span'); s.className = 'sr-only'; s.textContent = '（看過了）'; a.appendChild(s);
  });
  // 錯題本今天要複習的題數（側欄）
  try {
    var d = new Date(Date.now() + 288e5).toISOString().slice(0, 10), due = (JSON.parse(localStorage.getItem('cs-mistakes') || '[]') || []).filter(function (x) { return x && x.due && x.due <= d; }).length, a = $('[data-nav="mistakes"]');
    if (due && a) { var s = document.createElement('span'); s.className = 'lb-n'; s.innerHTML = '<span class="sr-only">今天要複習</span>' + due; a.appendChild(s); }
  } catch (e) { /* ignore */ }
  // 列印：找錯練習的答案一起印
  var p = $('#glPrint');
  if (p) p.addEventListener('click', function () {
    if (/\bLine\//i.test(navigator.userAgent || '')) { alert('LINE 內建瀏覽器不能列印：請點右上角選單，改用 Safari 或 Chrome 開啟後再按一次。'); return; }
    window.print();
  });
  var y = $('[data-year-from]'), yr = new Date(Date.now() + 288e5).getUTCFullYear();
  if (y && yr > 2026) y.textContent = '2026–' + yr;
})();'''


def lesson_page(x, i, ctx):
    v, qr = ctx['vols'][x['code']], ctx['qr'][f'/grammar/{x["slug"]}/']
    name, grade, cat, url = v[1], v[3], v[4], (v[6] if len(v) > 6 else '')
    path = f'/grammar/{x["slug"]}/'
    title = f'{name}：{x["sub"]}｜國中英文文法重點'
    desc = plain(x['lead']) + '附句型、例句、常見錯誤和找錯練習，可以列印。'
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'LearningResource', 'name': f'{name}：{x["sub"]}', 'description': desc, 'url': SITE + path, 'inLanguage': 'zh-Hant-TW', 'isAccessibleForFree': True,
         'learningResourceType': '文法重點', 'educationalLevel': '國中' + grade, 'teaches': name, 'publisher': {'@type': 'Organization', 'name': '琢學堂 CraftStudy', 'url': SITE + '/'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': '免費學習館', 'item': SITE + '/free/'},
            {'@type': 'ListItem', 'position': 2, 'name': '文法重點', 'item': SITE + '/grammar/'},
            {'@type': 'ListItem', 'position': 3, 'name': name, 'item': SITE + path}]}]}
    prev, nxt = LESSONS[i - 1] if i else None, LESSONS[i + 1] if i + 1 < len(LESSONS) else None
    vn = lambda y: ctx['vols'][y['code']][1]
    forms = ''.join(f'<div class="gl-f"><dt>{esc(a)}</dt><dd><p class="gl-pt">{esc(b)}</p>{ex_html(en, zh)}</dd></div>' for a, b, en, zh in x['forms'])
    uses = ''.join(f'<li><h3>{esc(u["h"])}</h3><p>{esc(u["p"])}</p>{"".join(ex_html(*e) for e in u["ex"])}</li>' for u in x['uses'])
    bads = ''.join(f'<li><details><summary><span class="gl-w" lang="en">{mark(w, "s")}</span><span class="gl-see">看答案</span></summary>'
                   f'<div class="gl-r"><p class="gl-en" lang="en">{mark(r)}</p><p class="gl-zh">{esc(why)}</p></div></details></li>' for w, r, why in x['bads'])
    answers = ''.join(f'<li><span lang="en">{mark(r)}</span>　{esc(why)}</li>' for w, r, why in x['bads'])   # 列印時印在最下面
    go = []
    if x['code'] in QUIZ:
        lv, tid = QUIZ[x['code']]
        go.append((f'/free/#play-grammar/{lv}/{tid}', '文法快測', '同一個主題 8 題，答完看解析', 'grammar'))
    go.append(('/free/#grammar-check', '文法健檢', '12 題找出要先補的文法', 'gcheck'))
    go.append(('/free/#study-plan', '讀書計畫', '排好段考前每天讀什麼', 'plan'))
    icons = ctx['icons']
    golist = ''.join(f'<li><a href="{a}">{icons[c]}<span><b>{b}</b><span>{d}</span></span></a></li>' for a, b, d, c in go[:3])
    price = ctx['price']
    buy = (f'<a class="btn btn-solid" href="{url}" target="_blank" rel="noopener noreferrer">到蝦皮看這一冊</a>' if url
           else f'<a class="btn btn-ghost" href="{ctx["line"]}" target="_blank" rel="noopener noreferrer">加 LINE，上架通知我</a>')
    book = f'''<aside class="gl-book" aria-label="相關的書">
        <div class="gl-cv" aria-hidden="true"><i>{x["code"]}</i><b>{esc(name)}</b><span>文法專題</span></div>
        <div class="gl-bt"><p class="gl-bh">想把{esc(name)}練熟</p><p>《國中英文文法專題 {x["code"]}　{esc(name)}》整冊 36 頁：學前診斷、選擇、改錯、句型轉換、中譯英、克漏字，附逐題詳解。PDF 電子檔{f" NT$ {price}" if price else ""}。</p></div>
        {buy}
      </aside>'''
    pn = '<nav class="gl-pn" aria-label="上一個、下一個文法">' + (f'<a href="/grammar/{prev["slug"]}/"><span>上一個</span><b>{esc(vn(prev))}</b></a>' if prev else '<span></span>') + \
         (f'<a class="is-next" href="/grammar/{nxt["slug"]}/"><span>下一個</span><b>{esc(vn(nxt))}</b></a>' if nxt else '<span></span>') + '</nav>'
    body = f'''<body class="lab-page gl-page" data-code="{x["code"]}">
  <a class="skip-link" href="#labMain">跳到主要內容</a>

{ctx["header"]}

  <div class="container lab" id="lab">
    <nav class="lab-side" aria-label="免費學習館">
      <div class="lb">
        {ctx["side"]}
      </div>
    </nav>
    <main class="lab-main gl" id="labMain" tabindex="-1">
      <div class="lab-bar" id="labBar">
        <a class="lab-back" href="/grammar/">{BACK}文法重點</a>
        <h1>{esc(name)}</h1>
      </div>
      <p class="gl-meta"><span>{esc(cat)}</span><span>{esc(grade)}</span><span class="gl-sub">{esc(x["sub"])}</span></p>
      <p class="gl-lead">{esc(x["lead"])}</p>

      <section aria-labelledby="glForm">
        <h2 id="glForm">句型</h2>
        <dl class="gl-forms">{forms}</dl>
      </section>

      <section aria-labelledby="glUse">
        <h2 id="glUse">用法</h2>
        <ol class="gl-uses">{uses}</ol>
      </section>

      <section class="gl-find" aria-labelledby="glBad">
        <h2 id="glBad">找錯練習</h2>
        <p class="gl-hint">每一句都有一個地方不對，先想一想，再點開看答案。</p>
        <p class="gl-hint gl-hp" aria-hidden="true">每一句都有一個地方不對，把正確的句子寫在下面。</p>
        <ul class="gl-bad">{bads}</ul>
      </section>
      <section class="gl-pa" aria-hidden="true"><h2>解答</h2><ol>{answers}</ol></section>

      <p class="gl-src">例句和題目都是琢學堂另外寫的，不是文法專題裡的內容。</p>
      <p class="gl-print"><button class="btn btn-ghost" type="button" id="glPrint">{PRINT}列印這一頁（A4，可存 PDF）</button></p>
      {book}
      <nav class="lab-next" aria-label="接著練"><h2>接著練</h2><ul>{golist}</ul></nav>
      {pn}
      <div class="gl-pf" aria-hidden="true"><svg viewBox="-3 -3 {qr["n"] + 6} {qr["n"] + 6}" shape-rendering="crispEdges"><path d="{qr["d"]}"/></svg><p>琢學堂 CraftStudy・文法重點<br>craftstudytw.com/grammar</p></div>
    </main>
  </div>

{ctx["footer"]}
  <script>
{ctx["script"]}
  </script>
</body>
</html>
'''
    extra = f'  <script type="application/ld+json">{ctx["dumps"](ld)}</script>\n'
    return path, head(title, desc, path, ctx['ogv'](path), extra, og_title=f'{name}：{x["sub"]}'), body


def index_page(ctx):
    path = '/grammar/'
    title = '國中英文文法重點：28 個文法，一頁看懂一個｜琢學堂'
    desc = '國中英文 28 個文法重點：現在完成式、被動語態、關係代名詞、不定詞與動名詞、間接問句…每個文法一頁，有句型、例句、常見錯誤和找錯練習，免費、可以列印。'
    groups = ''
    for c in CATS:
        its = [x for x in LESSONS if ctx['vols'][x['code']][4] == c]
        if not its:
            continue
        lis = ''.join(f'<li><a href="/grammar/{x["slug"]}/" data-gl="{x["code"]}"><b>{esc(ctx["vols"][x["code"]][1])}</b><span>{esc(ctx["vols"][x["code"]][2])}</span></a></li>' for x in its)
        groups += f'<section class="gx-g" aria-labelledby="gx{CATS.index(c)}"><h2 id="gx{CATS.index(c)}">{c}</h2><ul>{lis}</ul></section>\n        '
    ld = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': '國中英文文法重點', 'url': SITE + path, 'inLanguage': 'zh-Hant-TW', 'isAccessibleForFree': True, 'description': desc,
          'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': ctx['vols'][x['code']][1], 'url': f'{SITE}/grammar/{x["slug"]}/'} for k, x in enumerate(LESSONS)]}}
    body = f'''<body class="lab-page gl-page">
  <a class="skip-link" href="#labMain">跳到主要內容</a>

{ctx["header"]}

  <div class="container lab" id="lab">
    <nav class="lab-side" aria-label="免費學習館">
      <div class="lb">
        {ctx["side"]}
      </div>
    </nav>
    <main class="lab-main gx" id="labMain" tabindex="-1">
      <div class="lab-bar" id="labBar">
        <a class="lab-back" href="/free/">{BACK}總覽</a>
        <h1>文法重點</h1>
      </div>
      <p class="gx-intro">國中 {len(LESSONS)} 個文法，一頁看懂一個，每一頁都能列印。</p>
      <p class="gx-check"><span>不知道從哪個開始？12 題找出要先補的文法。</span><a class="btn btn-ghost" href="/free/#grammar-check">做文法健檢</a></p>
      <div class="gx-groups">
        {groups}</div>
    </main>
  </div>

{ctx["footer"]}
  <script>
{ctx["script"]}
  </script>
</body>
</html>
'''
    extra = f'  <script type="application/ld+json">{ctx["dumps"](ld)}</script>\n'
    return path, head(title, desc, path, ctx['ogv'](path), extra, og_title='國中英文文法重點：28 個文法，一頁看懂一個'), body


def build(out, ctx):
    """回傳做好的網址清單（sitemap 用）"""
    pages = [index_page(ctx)] + [lesson_page(x, i, ctx) for i, x in enumerate(LESSONS)]
    made = []
    css = {}
    for path, hd, body in pages:
        kind = 'x' if path == '/grammar/' else 'l'
        if kind not in css:   # 目錄一份、內容頁一份：28 頁的結構一樣，樣式也一樣
            css[kind] = ctx['styles'](hd, body)
        d = out / path.strip('/')
        d.mkdir(parents=True, exist_ok=True)
        (d / 'index.html').write_text(hd.replace('/*__STYLE__*/', css[kind]) + body, encoding='utf-8')
        made.append(path)
    return made
