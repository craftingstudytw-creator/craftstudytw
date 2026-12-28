"""分享圖（1200×630）：免費學習館 /free/、文法重點 /grammar/ 和每一個文法。

用法（在網站根目錄，build.py 之後）：
    python3 _src/og_learn.py          # 全部重畫
    python3 _src/og_learn.py G03      # 只畫某一個文法
    python3 _src/build.py --out .     # 再跑一次，分享圖的網址才會換新版本

需要 Pillow 和 Noto CJK 字型。
"""
import json, pathlib, re, subprocess, sys

from PIL import Image, ImageDraw, ImageFont

SRC = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SRC)); sys.dont_write_bytecode = True
import lessons

ROOT = SRC.parent
W, H = 1200, 630
BG, INK, CHAR, MUTED, RULE = (249, 249, 248), (22, 22, 22), (44, 44, 44), (90, 90, 90), (211, 211, 207)
NOTO = '/usr/share/fonts/opentype/noto/'
serif = lambda s: ImageFont.truetype(NOTO + 'NotoSerifCJK-Bold.ttc', s, index=3)
sans = lambda s: ImageFont.truetype(NOTO + 'NotoSansCJK-Regular.ttc', s, index=3)
sans_m = lambda s: ImageFont.truetype(NOTO + 'NotoSansCJK-Medium.ttc', s, index=3)


def english(size, bold=False):
    for p in (('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf' if bold else '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'),
              ('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf')):
        if pathlib.Path(p).exists():
            return ImageFont.truetype(p, size)
    return serif(size)


def base():
    im = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, 40, W - 40, H - 40], radius=26, fill=(255, 255, 255), outline=RULE, width=2)
    logo = Image.open(ROOT / 'logo.png').convert('RGBA').resize((64, 64), Image.LANCZOS)
    im.paste(logo, (92, 84), logo)
    d.text((172, 116), '琢學堂', font=serif(32), fill=INK, anchor='lm')
    return im, d


def fit(d, text, make, size, width, low):
    while size > low and d.textlength(text, font=make(size)) > width:
        size -= 2
    return make(size)


def sentence(d, x, y, text, size, width):
    """例句：*星號* 裡的字加粗、加底線；太長就縮小，再不行就換行"""
    while size > 34 and d.textlength(text.replace('*', ''), font=english(size, True)) > width:
        size -= 2
    r, b = english(size), english(size, True)
    cx = x
    for k, part in enumerate(re.split(r'\*', text)):
        for word in re.findall(r'\S+\s*|\s+', part):
            f = b if k % 2 else r
            w = d.textlength(word, font=f)
            if cx + d.textlength(word.rstrip(), font=f) > x + width:
                cx = x; y += round(size * 1.45)
            d.text((cx, y), word, font=f, fill=INK, anchor='ls')
            if k % 2:
                d.line([cx, y + 9, cx + d.textlength(word.rstrip(), font=f), y + 9], fill=INK, width=3)
            cx += w
    return y


def lesson_card(x, v):
    im, d = base()
    d.text((W - 92, 116), '文法重點', font=sans_m(28), fill=MUTED, anchor='rm')
    d.text((92, 268), v[1], font=fit(d, v[1], serif, 92, W - 184, 56), fill=INK, anchor='ls')
    d.text((92, 324), x['sub'], font=fit(d, x['sub'], sans, 34, W - 184, 26), fill=MUTED, anchor='ls')
    d.line([92, 372, W - 92, 372], fill=RULE, width=2)
    en, zh = next(((f[2], f[3]) for f in x['forms'] if '*' in f[2]), (x['forms'][0][2], x['forms'][0][3]))
    y = sentence(d, 92, 444, en, 50, W - 184)
    d.text((92, y + 56), zh, font=sans(32), fill=CHAR, anchor='ls')
    d.text((W - 92, H - 74), 'craftstudytw.com/grammar', font=sans(24), fill=MUTED, anchor='rs')
    return im


def big_card(tag, title, sub, items, url):
    im, d = base()
    d.text((W - 92, 116), tag, font=sans_m(28), fill=MUTED, anchor='rm')
    d.text((92, 280), title, font=serif(96), fill=INK, anchor='ls')
    d.text((92, 340), sub, font=fit(d, sub, sans, 36, W - 184, 28), fill=MUTED, anchor='ls')
    x, y, f = 92, 400, sans_m(30)
    for t in items:
        w = d.textlength(t, font=f) + 52
        if x + w > W - 92:
            x = 92; y += 74
        d.rounded_rectangle([x, y, x + w, y + 58], radius=29, fill=(255, 255, 255), outline=INK, width=2)
        d.text((x + w / 2, y + 28), t, font=f, fill=INK, anchor='mm')
        x += w + 14
    d.text((W - 92, H - 74), url, font=sans(24), fill=MUTED, anchor='rs')
    return im


def save(im, path):
    p = ROOT / path.strip('/')
    p.mkdir(parents=True, exist_ok=True)
    im.quantize(64, dither=Image.Dither.NONE).save(p / 'og.png', optimize=True)


def volumes():
    r = subprocess.run(['node', '-e', "const fs=require('fs'),vm=require('vm'),c={};vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8')+';this.p=PRODUCTS',c);process.stdout.write(JSON.stringify(c.p.find(x=>x.format==='series').volumes))", str(SRC / 'config.js')], capture_output=True, text=True, encoding='utf-8')
    return {v[0]: v for v in json.loads(r.stdout)}


if __name__ == '__main__':
    only, vols = sys.argv[1:], volumes()
    if not only:
        save(big_card('免費・不用登入', '免費學習館', '國小到高中的線上練習，錯題自動收集，每一項都能列印', ['今日一題', '文法健檢', '文法重點', '單字卡', '會考加練', '讀書計畫', '克漏字', '作文體檢'], 'craftstudytw.com/free'), '/free/')
        save(big_card('免費・可以列印', '國中文法重點', f'{len(lessons.LESSONS)} 個文法，一頁看懂一個', ['現在完成式', '被動語態', '關係代名詞', '間接問句', '不定詞與動名詞', '比較級與最高級'], 'craftstudytw.com/grammar'), '/grammar/')
    for x in lessons.LESSONS:
        if not only or x['code'] in only:
            save(lesson_card(x, vols[x['code']]), f'/grammar/{x["slug"]}/')
    print('done')
