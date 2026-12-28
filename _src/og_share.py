"""Make the LINE / Facebook preview images for the per-book share pages.

Each previewable book has a share page at /b/<sku>/ (written by build.py). This
script draws a 1200x630 preview for each one: the book cover (taken from the live
page, so it always matches the site) next to the title, level, contents and
「免費試閱 N 頁」. The image is saved as b/<sku>/og.png.

Usage (from the repo root, after build.py):
    python3 _src/og_share.py      # draws b/*/og.png
    python3 _src/og_share.py CS-JH-EN-G   # only that book (v50)
    python3 _src/build.py --out . # rebuild so the share pages point at the new images

Needs Playwright with Chrome (/usr/bin/google-chrome) and the Noto CJK fonts.
"""
import asyncio, functools, http.server, io, json, pathlib, socketserver, sys, threading

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from playwright.async_api import async_playwright

SRC = pathlib.Path(__file__).resolve().parent
ROOT = SRC.parent
SHARE = json.loads((SRC / '_check' / 'share.json').read_text(encoding='utf-8'))

W, H = 1200, 630
BG, INK, CHAR, MUTED, RULE = (245, 245, 247), (17, 17, 20), (42, 42, 46), (92, 92, 99), (212, 212, 217)   # 和 style.css 的 :root 同一組
NOTO = '/usr/share/fonts/opentype/noto/'


def font(name, size):
    return ImageFont.truetype(NOTO + name, size, index=3)  # index 3 = Traditional Chinese (TC)


SERIF_B = lambda s: font('NotoSerifCJK-Bold.ttc', s)
SANS = lambda s: font('NotoSansCJK-Regular.ttc', s)
SANS_M = lambda s: font('NotoSansCJK-Medium.ttc', s)
SANS_B = lambda s: font('NotoSansCJK-Bold.ttc', s)

NO_START = set('》」』），。、；：！？｜)]')
NO_END = set('《「『（([')


PAIRS = {'（': '）', '《': '》', '「': '」'}


def tokens(text):
    """Split into breakable pieces: each CJK character alone, runs of ASCII letters/digits together,
    and a short bracketed part such as （克漏字＋寫作） kept whole so it moves to the next line as one piece."""
    out, buf, i = [], '', 0
    while i < len(text):
        ch = text[i]
        if ch in PAIRS:
            j = text.find(PAIRS[ch], i + 1)
            if 0 < j - i <= 12:
                if buf:
                    out.append(buf); buf = ''
                out.append(text[i:j + 1]); i = j + 1
                continue
        if ch.isascii() and (ch.isalnum() or ch in "'-/+.&"):
            buf += ch
        else:
            if buf:
                out.append(buf); buf = ''
            out.append(ch)
        i += 1
    if buf:
        out.append(buf)
    return out


def wrap(draw, text, fnt, width):
    lines, line = [], ''
    for tk in tokens(text):
        trial = line + tk
        if line and draw.textlength(trial.rstrip(), font=fnt) > width:
            if tk in NO_START and line:            # keep closing marks with the word before them
                line, carry = line[:-1], line[-1]
                lines.append(line.rstrip()); line = carry + tk
            elif line[-1] in NO_END:                # an opening mark goes to the next line
                lines.append(line[:-1].rstrip()); line = line[-1] + tk
            else:
                lines.append(line.rstrip()); line = tk.lstrip()
        else:
            line = trial
    if line.strip():
        lines.append(line.strip())
    return lines


def shadowed(cover, h):
    """Resize the cover to height h and give it a soft drop shadow."""
    w = round(cover.width * h / cover.height)
    cover = cover.resize((w, h), Image.LANCZOS)
    pad = 40
    sh = Image.new('RGBA', (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([pad + 6, pad + 12, pad + w + 6, pad + h + 12], fill=(0, 0, 0, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    sh.paste(cover, (pad, pad))
    return sh, pad


def draw_card(item, covers):
    img = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(img)
    # book cover(s) on the left
    if item['format'] == 'bundle' and len(item['includes']) >= 2:
        a, pa = shadowed(covers[item['includes'][0]], 400)
        b, pb = shadowed(covers[item['includes'][1]], 400)
        img.paste(a, (70 - pa, 140 - pa), a)
        img.paste(b, (210 - pb, 90 - pb), b)
        x0 = 560
    else:
        c, pc = shadowed(covers[item['sku']], 460)
        img.paste(c, (110 - pc, 85 - pc), c)
        x0 = 520
    width = W - x0 - 80
    # text column on the right
    content = ''
    for k, v in item['facts']:
        if k == '內容':
            content = v
    title = item['title']
    size = 52
    while True:
        tf = SERIF_B(size)
        lines = wrap(d, title, tf, width)
        if len(lines) <= 3 or size <= 40:
            break
        size -= 4
    lh = round(size * 1.34)
    meta = '・'.join([x for x in [item['stage'], item['subject']] if x])
    blocks_h = 40 + 26 + len(lines) * lh + 30 + (40 if meta else 0) + (44 if content else 0) + 34 + 64
    y = max(56, (H - blocks_h) // 2)
    d.text((x0, y), '琢學堂｜CraftStudy', font=SANS_M(26), fill=MUTED)
    y += 40 + 26
    for ln in lines:
        d.text((x0, y), ln, font=tf, fill=INK)
        y += lh
    y += 30
    if meta:
        d.text((x0, y), meta, font=SANS(26), fill=MUTED)
        y += 40
    if content:
        d.text((x0, y), content, font=SANS(28), fill=CHAR)
        y += 44
    y += 34
    if item.get('preview_on', True):
        pill = f'免費試閱 {item["pages"]} 頁' if item['format'] != 'bundle' else '免費翻閱兩本的內頁'
    else:   # 12/28 不開試閱
        pill = 'PDF 電子檔・蝦皮販售' if item['format'] != 'bundle' else '兩本合購'
    pf = SANS_B(28)
    tw = d.textlength(pill, font=pf)
    d.rounded_rectangle([x0, y, x0 + tw + 56, y + 60], radius=30, fill=(255, 255, 255), outline=INK, width=2)
    d.text((x0 + 28, y + 30), pill, font=pf, fill=INK, anchor='lm')
    d.text((W - 80, H - 48), 'craftstudytw.com', font=SANS(24), fill=MUTED, anchor='rs')
    return img


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


async def grab_covers(port, skus):
    covers = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 1280, 'height': 900}, device_scale_factor=4)
        await ctx.add_init_script("localStorage.setItem('cs-view','mobile')")
        pg = await ctx.new_page()
        await pg.goto(f'http://127.0.0.1:{port}/?view=mobile')
        await pg.wait_for_timeout(1500)
        await pg.add_style_tag(content='.card-badge,.cover-hint{display:none!important}.card,.card-cover,.mini-book{transform:none!important;animation:none!important;transition:none!important;box-shadow:none!important}')
        for sku in skus:
            el = await pg.query_selector(f'#catalog [data-card="{sku}"] .card-cover .mini-book')   # 12/28：不開試閱時書封不是按鈕，改用卡片的書號找
            if not el:
                raise SystemExit(f'no cover on the page for {sku}')
            await el.scroll_into_view_if_needed()
            await pg.wait_for_timeout(400)
            shot = Image.open(io.BytesIO(await el.screenshot())).convert('RGBA')
            e = 6  # trim 1.5 px (at 4x) so no stray pixel from the page around the cover gets in
            covers[sku] = shot.crop((e, e, shot.width - e, shot.height - e))
        await b.close()
    return covers


def main():
    # 只畫指定的書：python3 _src/og_share.py CS-JH-EN-G（不指定就全部重畫）
    only = {a.upper() for a in sys.argv[1:]}
    share = [it for it in SHARE if not only or it['sku'].upper() in only]
    if only and not share:
        raise SystemExit('no share page for ' + ', '.join(sorted(only)))
    need = sorted({s for it in share for s in (it['includes'] if it['format'] == 'bundle' else [it['sku']])})
    handler = functools.partial(Quiet, directory=str(ROOT))
    with socketserver.TCPServer(('127.0.0.1', 0), handler) as srv:
        port = srv.server_address[1]
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        covers = asyncio.run(grab_covers(port, need))
        srv.shutdown()
    for it in share:
        out = ROOT / 'b' / it['slug'] / 'og.png'
        out.parent.mkdir(parents=True, exist_ok=True)
        draw_card(it, covers).save(out, optimize=True)
        print(out.relative_to(ROOT), out.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
