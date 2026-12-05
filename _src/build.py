"""Assemble the single-file site: craftstudy-site/index.html

The settings block (config.js) is copied as-is, so the Shopee link stays on
line 49 and the LINE link on line 50 for hand editing. Styles and the app
script are minified; readable sources live next to this script.

play.js (all free-practice questions) is written as its own file next to
index.html. The page downloads it after it has appeared on screen, or at once
when someone opens the free-practice drawer, so adding questions never makes
the home page heavier. Its URL carries a version taken from its contents, so
browsers never use an old copy.

Usage:  python3 build.py            (minified, for publishing)
        python3 build.py --pretty   (readable, for debugging)
"""
import hashlib, pathlib, re, subprocess, sys

B = pathlib.Path(__file__).resolve().parent
A = B / 'assets'
OUT = pathlib.Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else B.parent
OUT.mkdir(parents=True, exist_ok=True)
PRETTY = '--pretty' in sys.argv

head = (B / 'head.html').read_text(encoding='utf-8')
body = (B / 'body.html').read_text(encoding='utf-8')
config = (B / 'config.js').read_text(encoding='utf-8').rstrip()
style = (B / 'style.css').read_text(encoding='utf-8').rstrip()
pages = (B / 'pages.js').read_text(encoding='utf-8').rstrip()
app = (B / 'app.js').read_text(encoding='utf-8').rstrip()
play = (B / 'play.js').read_text(encoding='utf-8').rstrip()
logo = (A / 'logo_inline.png.b64').read_text().strip()
fav = (A / 'favicon.png.b64').read_text().strip()

for name, chunk in [('config', config), ('pages', pages), ('app', app)]:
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

app = app.replace('__LOGO__', logo).replace('__PLAYJS__', play_url)
if not PRETTY:
    style = run(['csso', '--no-restructure'], style)
    pages = run(['terser', '--compress', '--mangle', '--ecma', '2017', '--comments', 'false'], pages)
    app = run(['terser', '--compress', 'passes=2', '--mangle', '--ecma', '2017', '--comments', 'false'], app)

html = (head.replace('/*__CONFIG__*/', config)
            .replace('/*__STYLE__*/', style)
            .replace('__FAVICON__', fav)
        + '\n' + body.replace('/*__PAGES__*/', pages).replace('/*__APP__*/', app))

leftover = re.findall(r'__[A-Z]+__', html)
if leftover:
    sys.exit(f'unreplaced placeholders: {leftover}')
lines = html.split('\n')
if "shopeeUrl:" not in lines[48] or "lineUrl:" not in lines[49]:
    sys.exit('settings moved: shopeeUrl must stay on line 49 and lineUrl on line 50')
(OUT / 'index.html').write_text(html, encoding='utf-8')

# ---------- per-book share pages: /b/<sku>/ ----------
# Each previewable book gets a tiny page with its own title and preview image, so a
# link pasted into LINE / Facebook shows that book. Visitors are sent straight on to
# /?book=<sku> (the free preview). Images come from og_share.py (b/<sku>/og.png).
import hashlib, html as _h, json
NODE = r"""
const fs = require('fs'), vm = require('vm'), ctx = {};
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8') + '\n' + fs.readFileSync(process.argv[2], 'utf8') +
  '\n;this.__out = { site: SITE_CONFIG.siteUrl, items: PRODUCTS, pages: Object.fromEntries(Object.entries(SAMPLE_PAGES).map(([k, v]) => [k, v.length])) };', ctx);
process.stdout.write(JSON.stringify(ctx.__out));
"""
r = subprocess.run(['node', '-e', NODE, str(B / 'config.js'), str(B / 'pages.js')], capture_output=True, text=True, encoding='utf-8')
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
  <p>正在打開《{name}》的免費試閱…<br /><a href="/?book={sku}">沒有自動打開的話，請點這裡</a></p>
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
    title = f'《{p["title"]}》免費試閱 {n} 頁'
    (d / 'index.html').write_text(SHARE_PAGE.format(
        title=_h.escape(title), desc=_h.escape(p.get('points') or ''), url=f'{site}/b/{slug}/', img=og,
        alt=_h.escape(f'《{p["title"]}》書封'), sku=sku, name=_h.escape(p['title'])), encoding='utf-8')
    made.append({'sku': sku, 'slug': slug, 'title': p['title'], 'stage': p.get('stageLabel') or '', 'subject': p.get('subject') or '',
                 'facts': p.get('facts') or [], 'includes': p.get('includes') or [], 'format': p.get('format'), 'pages': n})
(B / '_check').mkdir(exist_ok=True)
(B / '_check' / 'share.json').write_text(json.dumps(made, ensure_ascii=False, indent=1), encoding='utf-8')

# extract scripts for syntax checking
scripts = re.findall(r'<script>\n(.*?)\n  </script>', html, re.S)
chk = B / '_check'
chk.mkdir(exist_ok=True)
for i, s in enumerate(scripts):
    (chk / f's{i}.js').write_text(s, encoding='utf-8')
print('index.html', len(html.encode('utf-8')) // 1024, 'KB;', len(scripts), 'inline scripts;', 'pretty' if PRETTY else 'minified')
