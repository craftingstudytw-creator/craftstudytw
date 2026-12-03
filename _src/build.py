"""Assemble the single-file site: craftstudy-site/index.html

The settings block (config.js) is copied as-is, so the Shopee link stays on
line 49 and the LINE link on line 50 for hand editing. Styles and the app
script are minified; readable sources live next to this script.

Usage:  python3 build.py            (minified, for publishing)
        python3 build.py --pretty   (readable, for debugging)
"""
import pathlib, re, subprocess, sys

B = pathlib.Path(__file__).resolve().parent
A = B / 'assets'
OUT = pathlib.Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else B.parent
OUT.mkdir(parents=True, exist_ok=True)
PRETTY = '--pretty' in sys.argv

head = (B / 'head.html').read_text(encoding='utf-8')
body = (B / 'body.html').read_text(encoding='utf-8')
config = (B / 'config.js').read_text(encoding='utf-8').rstrip()
style = (B / 'style.css').read_text(encoding='utf-8').rstrip()
pages = (B / 'pages.js').read_text(encoding='utf-8').rstrip() + '\n\n' + (B / 'play.js').read_text(encoding='utf-8').rstrip()
app = (B / 'app.js').read_text(encoding='utf-8').rstrip()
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


app = app.replace('__LOGO__', logo)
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

# extract scripts for syntax checking
scripts = re.findall(r'<script>\n(.*?)\n  </script>', html, re.S)
chk = B / '_check'
chk.mkdir(exist_ok=True)
for i, s in enumerate(scripts):
    (chk / f's{i}.js').write_text(s, encoding='utf-8')
print('index.html', len(html.encode('utf-8')) // 1024, 'KB;', len(scripts), 'inline scripts;', 'pretty' if PRETTY else 'minified')
