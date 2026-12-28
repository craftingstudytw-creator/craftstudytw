"""Assemble the site: index.html, free/index.html (免費學習館) and grammar/ (文法重點)

Three kinds of pages come out of the same sources (v72):
  index.html        head.html + body.html + footer.html, shared.js + home.js
  free/index.html   free_head.html + sub_header.html + free_body.html + footer.html, shared.js + free.js
  grammar/…         one light page per grammar topic, made by lessons.py from lessons.json
Each page only carries the styles it uses (css_subset.py picks them out of style.css + free.css).

The settings block (config.js) is copied as-is, so the Shopee link stays on
line 49 and the LINE link on line 50 for hand editing. Styles and the app
script are minified; readable sources live next to this script.

play.js (all free-practice questions, plus prep.js: 文法健檢 and 讀書計畫) is written
as its own file next to index.html. Only the learning hub (/free/) downloads it, so adding
questions never makes the home page heavier. Its URL carries a version taken from its
contents, so browsers never use an old copy.

pages.js (the 3 free preview pages of every book) is written the same way
(v46). The home page keeps only each book's page names inline (SAMPLE_TABS),
so the catalog knows which books can be previewed before the pages arrive.

gpages.js (v50) holds the preview pages of every volume of the grammar series
(國中英文文法專題). It is generated from the handouts (tools/site_pages.py) and
is only downloaded when someone opens a grammar preview or the volume list, so
it never adds to what every visitor downloads. Its page names and notices are
merged into the inline SAMPLE_TABS / SAMPLE_NOTICES like pages.js.

Usage:  python3 build.py            (minified, for publishing)
        python3 build.py --pretty   (readable, for debugging)
"""
import hashlib, pathlib, re, subprocess, sys

B = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(B))
sys.dont_write_bytecode = True
import css_subset, tools
A = B / 'assets'
OUT = pathlib.Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else B.parent
OUT.mkdir(parents=True, exist_ok=True)
PRETTY = '--pretty' in sys.argv

head = (B / 'head.html').read_text(encoding='utf-8')
body = (B / 'body.html').read_text(encoding='utf-8')
config = (B / 'config.js').read_text(encoding='utf-8').rstrip()
style = (B / 'style.css').read_text(encoding='utf-8').rstrip()
pages = (B / 'pages.js').read_text(encoding='utf-8').rstrip()
GP = B / 'gpages.js'
gpages = GP.read_text(encoding='utf-8').rstrip() if GP.exists() else ''
footer = (B / 'footer.html').read_text(encoding='utf-8').rstrip()
shared = (B / 'shared.js').read_text(encoding='utf-8').rstrip()


def program(name):
    """共用程式＋這一頁的程式，包在同一個函式裡（不會和別的程式撞名）"""
    return '(function () {\n' + shared + '\n' + (B / name).read_text(encoding='utf-8').rstrip() + '\n})();'


app = program('home.js')
free_app = program('free.js')
play = (B / 'play.js').read_text(encoding='utf-8').rstrip()
# v71：段考準備（文法健檢、讀書計畫、一週紀錄、計算紙）的程式和題目，接在題目檔後面一起下載
play += '\n' + (B / 'prep.js').read_text(encoding='utf-8').rstrip()
logo = (A / 'logo_inline.png.b64').read_text().strip()
fav = (A / 'favicon.png.b64').read_text().strip()

# 12/28：設定區 previewOn: false → 整站不放試閱。body.html / head.html 裡 <!--pv-->…<!--/pv--> 是只有開試閱才放的內容，
# <!--nopv-->…<!--/nopv--> 是關掉時換上的文字；關掉時另外拿掉所有寫死的「試閱」按鈕（data-preview）
_m = re.search(r'^\s*previewOn:\s*(true|false)', config, re.M)
PREVIEW_ON = not (_m and _m.group(1) == 'false')


def pv_blocks(text):
    keep, drop = ('pv', 'nopv') if PREVIEW_ON else ('nopv', 'pv')
    text = re.sub(r'<!--%s-->.*?<!--/%s-->' % (drop, drop), '', text, flags=re.S)
    text = text.replace('<!--%s-->' % keep, '').replace('<!--/%s-->' % keep, '')
    if not PREVIEW_ON:
        text = re.sub(r'[ \t]*<button[^>]*\sdata-preview="[^"]*"[^>]*>.*?</button>[ \t]*\n?', '', text, flags=re.S)
    if re.search(r'<!--/?(no)?pv-->', text):
        sys.exit('unbalanced <!--pv--> / <!--nopv--> markers')
    return text


head, body = pv_blocks(head), pv_blocks(body).replace('<!--__FOOTER__-->', footer.replace('{H}', ''))

for name, chunk in [('config', config), ('app', app), ('free app', free_app)]:
    if re.search(r'</script', chunk, re.I):
        sys.exit(f'{name} contains </script')


def run(cmd, text):
    r = subprocess.run(cmd, input=text, capture_output=True, text=True, encoding='utf-8')
    if r.returncode != 0:
        sys.exit(f'{cmd[0]} failed:\n{r.stderr}')
    return r.stdout.strip()


if not PRETTY:
    play = run(['terser', '--compress', '--mangle', '--ecma', '2017', '--comments', 'false'], play)
if 'PLAY_DATA' not in play:
    sys.exit('play.js must define PLAY_DATA')
(OUT / 'play.js').write_text(play + '\n', encoding='utf-8')
play_url = 'play.js?v=' + hashlib.sha1(play.encode('utf-8')).hexdigest()[:10]

# 試閱頁（v46）：整份內容另外放 pages.js，首頁只留每本書的頁名（SAMPLE_TABS）和提醒（SAMPLE_NOTICES），只有幾百字
import json as _json
TABS_NODE = r"""
const fs = require('fs'), vm = require('vm'), ctx = {};
const g = process.argv[2] && fs.existsSync(process.argv[2]) ? fs.readFileSync(process.argv[2], 'utf8') : '';
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8') + '\n' + g +
  '\n;const __all = Object.assign({}, SAMPLE_PAGES, (typeof SAMPLE_PAGES_G === "object" && SAMPLE_PAGES_G) || {});' +
  '\n;this.__out = { tabs: Object.fromEntries(Object.entries(__all).map(([k, v]) => [k, v.map((p, i) => String(p.tab || ("第 " + (i + 1) + " 頁")))])),' +
  ' notices: Object.assign({}, (typeof SAMPLE_NOTICES === "object" && SAMPLE_NOTICES) || {}, (typeof SAMPLE_NOTICES_G === "object" && SAMPLE_NOTICES_G) || {}) };', ctx);
process.stdout.write(JSON.stringify(ctx.__out));
"""
r = subprocess.run(['node', '-e', TABS_NODE, str(B / 'pages.js'), str(GP)], capture_output=True, text=True, encoding='utf-8')
if r.returncode != 0:
    sys.exit('reading SAMPLE_PAGES failed:\n' + r.stderr)
_t = _json.loads(r.stdout)
tabs = ('var SAMPLE_TABS = ' + _json.dumps(_t['tabs'], ensure_ascii=False, separators=(',', ':')) + ';\n'
        'var SAMPLE_NOTICES = ' + _json.dumps(_t['notices'], ensure_ascii=False, separators=(',', ':')) + ';')
if re.search(r'</script', tabs, re.I):
    sys.exit('page names contain </script')
# 檔案裡的 const 改成 var：首頁已經用 var 宣告過 SAMPLE_NOTICES，再載入 pages.js 時才不會「重複宣告」而整份失效
pages, n_const = re.subn(r'^const (SAMPLE_PAGES|SAMPLE_NOTICES)\b', r'var \1', pages, flags=re.M)
if 'SAMPLE_PAGES' not in pages or re.search(r'^\s*(const|let)\s+SAMPLE_', pages, re.M):
    sys.exit('pages.js must define SAMPLE_PAGES with const/var at the start of a line')
if not PRETTY:
    pages = run(['terser', '--compress', '--mangle', '--ecma', '2017', '--comments', 'false'], pages)
(OUT / 'pages.js').write_text(pages + '\n', encoding='utf-8')
pages_url = 'pages.js?v=' + hashlib.sha1(pages.encode('utf-8')).hexdigest()[:10]

# 文法專題的試閱頁（v50）：另外一個檔案，打開文法專題的試閱或冊別一覽時才下載
gpages_url = ''
if gpages:
    gpages = re.sub(r'^const (SAMPLE_PAGES_G|SAMPLE_NOTICES_G)\b', r'var \1', gpages, flags=re.M)
    if 'SAMPLE_PAGES_G' not in gpages or re.search(r'^\s*(const|let)\s+SAMPLE_', gpages, re.M):
        sys.exit('gpages.js must define SAMPLE_PAGES_G with const/var at the start of a line')
    if not PRETTY:
        gpages = run(['terser', '--compress', '--mangle', '--ecma', '2017', '--comments', 'false'], gpages)
    (OUT / 'gpages.js').write_text(gpages + '\n', encoding='utf-8')
    gpages_url = 'gpages.js?v=' + hashlib.sha1(gpages.encode('utf-8')).hexdigest()[:10]

def minify_js(code):
    return code if PRETTY else run(['terser', '--compress', 'passes=2', '--mangle', '--ecma', '2017', '--comments', 'false'], code)


def styles_for(css, *texts):
    """這一頁用得到的樣式"""
    have, pre = css_subset.words(*texts)
    out, dropped = css_subset.subset(css, have, pre)
    return (out if PRETTY else run(['csso', '--no-restructure'], out)), dropped


app = app.replace('__LOGO__', logo).replace('__PAGESJS__', pages_url).replace('__GPAGESJS__', gpages_url)
home_css, _drop_home = styles_for(style, head, body, app)
(B / '_check').mkdir(exist_ok=True)
(B / '_check' / 'dropped_home.json').write_text(_json.dumps(_drop_home, ensure_ascii=False), encoding='utf-8')
app = minify_js(app)

html = (head.replace('__SLUGS__', '|'.join(t['slug'][1:] for t in tools.TOOLS if t.get('tab'))).replace('/*__CONFIG__*/', config)
            .replace('/*__STYLE__*/', home_css)
            .replace('__FAVICON__', fav)
        + '\n' + body.replace('/*__TABS__*/', tabs).replace('/*__APP__*/', app))

leftover = re.findall(r'__[A-Z]+__', html)
if leftover:
    sys.exit(f'unreplaced placeholders: {leftover}')
lines = html.split('\n')
if "shopeeUrl:" not in lines[48] or "lineUrl:" not in lines[49]:
    sys.exit('settings moved: shopeeUrl must stay on line 49 and lineUrl on line 50')
(OUT / 'index.html').write_text(html, encoding='utf-8')

# ---------- 免費學習館 /free/ ----------
# 設定區只帶需要的部分（通路連結、考試日期、書名、價格、冊別），不把整份書目放進來
FREE_NODE = r"""
const fs = require('fs'), vm = require('vm'), ctx = {};
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8') + '\n;this.__c = SITE_CONFIG; this.__p = PRODUCTS;', ctx);
const c = ctx.__c, keep = ['sku', 'title', 'category', 'stageLabel', 'subject', 'format', 'status', 'show', 'price', 'priceOriginal', 'priceRange', 'ebookPrice', 'ebookUrl', 'buy', 'buyUrl', 'cover', 'volumes', 'points'];
const cfg = {}; ['siteUrl', 'shopeeUrl', 'lineUrl', 'lineId', 'portalyUrl', 'myshipUrl', 'email', 'logoImage', 'previewOn', 'exams', 'promo'].forEach(k => { if (c[k] !== undefined) cfg[k] = c[k]; });
cfg.previewOn = false;   // 免費學習館沒有試閱視窗
const items = ctx.__p.map(p => { const o = {}; keep.forEach(k => { if (p[k] !== undefined && p[k] !== null) o[k] = p[k]; }); return o; });
const live = p => !/籌備|即將推出/.test(p.status || ''), shown = items.filter(p => p.show !== false);
process.stdout.write(JSON.stringify({ cfg, items, print: shown.some(p => p.format === 'print' && live(p)), portaly: shown.some(p => live(p) && (p.buy === 'portaly' || p.ebookPrice > 0)) }));
"""
r = subprocess.run(['node', '-e', FREE_NODE, str(B / 'config.js')], capture_output=True, text=True, encoding='utf-8')
if r.returncode != 0:
    sys.exit('reading settings failed:\n' + r.stderr)
SET = _json.loads(r.stdout)
CFG = SET['cfg']


def dumps(x):
    return _json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def fixed_links(text):
    """免費學習館、文法重點的頁首頁尾：購買通路直接寫成連結，用不到的項目拿掉（這兩種頁面不用等程式才有連結）"""
    for need, on in (('print', SET['print']), ('portaly', SET['portaly'])):
        if not on:
            text = re.sub(r'[ \t]*<li[^>]*\sdata-needs="%s"[^>]*>.*?</li>\n' % need, '', text)
    text = re.sub(r'\s(?:data-needs="[^"]*"|data-sale="[^"]*"|data-goto-cat="[^"]*")', '', text).replace('<li hidden>', '<li>')
    for ch, key in (('shopee', 'shopeeUrl'), ('line', 'lineUrl'), ('myship', 'myshipUrl'), ('portaly', 'portalyUrl')):
        text = text.replace('href="#" data-channel="%s"' % ch, 'href="%s"' % CFG.get(key, '/#plans'))
    return text


sub_header = fixed_links((B / 'sub_header.html').read_text(encoding='utf-8').rstrip()).replace('__SHOPEE__', CFG['shopeeUrl']).replace('__LINE__', CFG['lineUrl'])
sub_footer = fixed_links(footer.replace('{H}', '/')).replace('<span class="logo" data-logo></span>', '<span class="logo"><img class="logo-img" src="/apple-touch-icon.png" alt="" width="96" height="96" loading="lazy" /></span>')
if 'loading="lazy"' not in sub_footer:
    sys.exit('footer.html: logo slot not found')
# 文法重點是靜態頁面：「複製信箱」要靠程式，這裡不放
static_footer = re.sub(r'\s*<button type="button" id="copyMail">.*?</button>', '', re.sub(r'\s*<div class="view-switch".*?</div>\s*</div>', '', sub_footer, flags=re.S))
sub_style = style + '\n' + (B / 'free.css').read_text(encoding='utf-8').rstrip()

import lessons
LESSON_SLUGS = lessons.slugs()
QR = _json.loads((B / 'assets' / 'qr.json').read_text(encoding='utf-8'))

free_body = (B / 'free_body.html').read_text(encoding='utf-8')
free_body = (free_body.replace('<!--__HEADER__-->', sub_header).replace('<!--__FOOTER__-->', sub_footer)
             .replace('<!--__SIDE__-->', tools.side_html()).replace('<!--__GROUPS__-->', tools.groups_html()).replace('__CHEV__', tools.CHEV))
free_head = (B / 'free_head.html').read_text(encoding='utf-8')
slugs = [t['slug'][1:] for t in tools.TOOLS if t.get('tab')]
ld = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': '琢學堂免費學習館', 'url': 'https://craftstudytw.com/free/', 'inLanguage': 'zh-Hant-TW', 'isAccessibleForFree': True,
      'description': '國小到高中的免費練習：單字、文法、會考題、克漏字、作文體檢和段考讀書計畫，不用登入。',
      'publisher': {'@type': 'Organization', 'name': '琢學堂 CraftStudy', 'url': 'https://craftstudytw.com/'},
      'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': t['name'], 'url': 'https://craftstudytw.com' + (t['slug'] if t['slug'].startswith('/') else '/free/' + t['slug'])} for i, t in enumerate(tools.TOOLS)]}}
data_js = ('var SITE_CONFIG=' + dumps(CFG) + ';\nvar PRODUCTS=' + dumps(SET['items']) + ';\nvar CS_TOOLS=' + tools.tools_json() + ';\nvar CS_LESSONS=' + dumps(LESSON_SLUGS) + ';')
# 列印的學習單上，QR code 直接開到免費學習館
free_app, _n = re.subn(r"var QR_SITE = \{.*?\};", lambda m: 'var QR_SITE = ' + dumps(dict(site='https://craftstudytw.com', **QR['/free/'])) + ';', free_app, count=1)
if _n != 1:
    sys.exit('shared.js: QR_SITE not found')
free_app = free_app.replace('__LOGO__', logo).replace('__PLAYJS__', '/' + play_url)
free_css, _drop_free = styles_for(sub_style, free_head, free_body, free_app, (B / 'prep.js').read_text(encoding='utf-8'), '"motif-"')
(B / '_check' / 'dropped_free.json').write_text(_json.dumps(_drop_free, ensure_ascii=False), encoding='utf-8')
FREE = OUT / 'free'
FREE.mkdir(exist_ok=True)


def ver(path):
    return hashlib.md5(path.read_bytes()).hexdigest()[:8] if path.exists() else '0'


free_html = (free_head.replace('__SLUGS__', '|'.join(slugs)).replace('__OGV__', ver(FREE / 'og.png')).replace('__FAVICON__', fav).replace('__PLAYJS__', play_url)
             .replace('/*__STYLE__*/', free_css).replace('__LD__', dumps(ld))
             + free_body.replace('/*__DATA__*/', data_js).replace('/*__APP__*/', minify_js(free_app)))
left = re.findall(r'__[A-Z]+__', free_html)
if left:
    sys.exit(f'free page: unreplaced placeholders {left}')
(FREE / 'index.html').write_text(free_html, encoding='utf-8')
# 離線備份：只管 /free/（sw.js 換了內容，瀏覽器下次打開就會更新）
(FREE / 'sw.js').write_text((B / 'sw.js').read_text(encoding='utf-8').replace('__PLAYJS__', '/' + play_url), encoding='utf-8')
print('free/index.html', len(free_html.encode('utf-8')) // 1024, 'KB')

# ---------- 文法重點 /grammar/ ----------
series = next(p for p in SET['items'] if p.get('format') == 'series' and p.get('volumes'))
vols = {v[0]: v for v in series['volumes']}
_missing = [c for c in LESSON_SLUGS if c not in vols] + [c for c in vols if c not in LESSON_SLUGS]
if _missing:
    sys.exit(f'文法重點和文法專題的冊別對不起來：{_missing}')
less_script = minify_js(lessons.SCRIPT)
made_pages = lessons.build(OUT, {
    'vols': vols, 'price': series.get('price'), 'line': CFG['lineUrl'], 'qr': QR, 'dumps': dumps, 'header': sub_header, 'footer': static_footer,
    'side': tools.side_html('lessons'), 'icons': {t['id']: tools.svg(t['icon']) for t in tools.TOOLS}, 'script': less_script,
    'styles': lambda *texts: styles_for(sub_style, *texts, lessons.SCRIPT)[0],
    'ogv': lambda path: ver(OUT / path.strip('/') / 'og.png'),
})
print('grammar/', len(made_pages), 'pages')

# ---------- sitemap ----------
import datetime
today = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).date().isoformat()
sm = OUT / 'sitemap.xml'
old = dict(re.findall(r'<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>', sm.read_text(encoding='utf-8'))) if sm.exists() else {}
stamp = B / 'assets' / 'sitemap.json'
was = _json.loads(stamp.read_text()) if stamp.exists() else {}
now, rows = {}, []
for loc, freq, pri in [('/', 'weekly', '1.0'), ('/free/', 'weekly', '0.9')] + [(p, 'monthly', '0.8' if p == '/grammar/' else '0.7') for p in made_pages] + [('/privacy.html', 'yearly', '0.3')]:
    page = OUT / (loc.strip('/') if loc.endswith('.html') else loc.strip('/') + '/index.html' if loc != '/' else 'index.html')
    now[loc] = hashlib.sha1(page.read_bytes()).hexdigest()[:12]
    url = 'https://craftstudytw.com' + loc
    mod = old.get(url, today) if was.get(loc) in (None, now[loc]) else today   # 內容有變才更新日期
    rows.append(f'  <url>\n    <loc>{url}</loc>\n    <lastmod>{mod}</lastmod>\n    <changefreq>{freq}</changefreq>\n    <priority>{pri}</priority>\n  </url>')
sm.write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(rows) + '\n</urlset>\n', encoding='utf-8')
stamp.write_text(_json.dumps(now), encoding='utf-8')

# ---------- per-book share pages: /b/<sku>/ ----------
# Each previewable book gets a tiny page with its own title and preview image, so a
# link pasted into LINE / Facebook shows that book. Visitors are sent straight on to
# /?book=<sku> (the free preview). Images come from og_share.py (b/<sku>/og.png).
import hashlib, html as _h, json
NODE = r"""
const fs = require('fs'), vm = require('vm'), ctx = {};
const g = process.argv[3] && fs.existsSync(process.argv[3]) ? fs.readFileSync(process.argv[3], 'utf8') : '';
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8') + '\n' + fs.readFileSync(process.argv[2], 'utf8') + '\n' + g +
  '\n;const __all = Object.assign({}, SAMPLE_PAGES, (typeof SAMPLE_PAGES_G === "object" && SAMPLE_PAGES_G) || {});' +
  '\n;this.__out = { site: SITE_CONFIG.siteUrl, items: PRODUCTS, pages: Object.fromEntries(Object.entries(__all).map(([k, v]) => [k, v.length])) };', ctx);
process.stdout.write(JSON.stringify(ctx.__out));
"""
r = subprocess.run(['node', '-e', NODE, str(B / 'config.js'), str(B / 'pages.js'), str(GP)], capture_output=True, text=True, encoding='utf-8')
if r.returncode != 0:
    sys.exit('reading PRODUCTS for share pages failed:\n' + r.stderr)
data = json.loads(r.stdout)
site = (data.get('site') or 'https://craftstudytw.com/').rstrip('/')
share = [p for p in data['items']
         if p.get('preview') and data['pages'].get(p.get('sku')) and not re.search('籌備|即將推出', p.get('status') or '')
         and (p.get('show') is not False or p.get('format') == 'bundle')]
SHARE_PAGE = """<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}｜琢學堂 CraftStudy</title>
  <meta name="description" content="{desc}" />
  <meta name="robots" content="noindex, follow" />
  <meta name="theme-color" content="#F9F9F8" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="zh_TW" />
  <meta property="og:site_name" content="琢學堂｜CraftStudy" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{desc}" />
  <meta property="og:url" content="{url}" />
  <meta property="og:image" content="{img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{alt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" href="/apple-touch-icon.png" />
  <script>location.replace('/?book={sku}' + location.hash);</script>
  <style>body{{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#F9F9F8;color:#2C2C2C;font:16px/1.8 -apple-system,BlinkMacSystemFont,"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif;text-align:center}}a{{color:#161616}}</style>
</head>
<body>
  <p>正在打開《{name}》的{opening}…<br /><a href="/?book={sku}">沒有自動打開的話，請點這裡</a></p>
</body>
</html>
"""
made = []
for p in share:
    sku = p['sku']; slug = sku.lower(); n = data['pages'][sku]
    d = OUT / 'b' / slug
    d.mkdir(parents=True, exist_ok=True)
    img = d / 'og.png'
    if img.exists():
        og = f'{site}/b/{slug}/og.png?v=' + hashlib.md5(img.read_bytes()).hexdigest()[:8]
    else:
        og = f'{site}/og-image.png?v=8'
        print(f'note: {slug} has no og.png yet (run og_share.py); using the site image')
    title = f'《{p["title"]}》免費試閱 {n} 頁' if PREVIEW_ON else f'《{p["title"]}》'
    (d / 'index.html').write_text(SHARE_PAGE.format(
        title=_h.escape(title), desc=_h.escape(p.get('points') or ''), url=f'{site}/b/{slug}/', img=og,
        alt=_h.escape(f'《{p["title"]}》書封'), sku=sku, name=_h.escape(p['title']),
        opening='免費試閱' if PREVIEW_ON else '介紹'), encoding='utf-8')
    facts = p.get('facts') or []
    if p.get('format') == 'series' and p.get('volumes'):
        facts = [[k, f"{len(p['volumes'])} 冊・{v}" if k == '內容' else v] for k, v in facts]
    made.append({'sku': sku, 'slug': slug, 'title': p['title'], 'stage': p.get('stageLabel') or '', 'subject': p.get('subject') or '',
                 'facts': facts, 'includes': p.get('includes') or [], 'format': p.get('format'), 'pages': n, 'preview_on': PREVIEW_ON})
(B / '_check').mkdir(exist_ok=True)
(B / '_check' / 'share.json').write_text(json.dumps(made, ensure_ascii=False, indent=1), encoding='utf-8')

# extract scripts for syntax checking
scripts = re.findall(r'<script>\n(.*?)\n[ \t]*</script>', html, re.S)   # v47：首頁標題旁也有一段（縮排不同）
chk = B / '_check'
chk.mkdir(exist_ok=True)
for i, s in enumerate(scripts):
    (chk / f's{i}.js').write_text(s, encoding='utf-8')
print('index.html', len(html.encode('utf-8')) // 1024, 'KB;', len(scripts), 'inline scripts;', 'pretty' if PRETTY else 'minified')
