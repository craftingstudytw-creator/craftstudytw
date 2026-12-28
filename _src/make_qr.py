"""產生列印用的 QR code（assets/qr.json）。網址有增加時才需要重跑：pip install segno，再 python3 _src/make_qr.py"""
import json, pathlib, sys
import segno

B = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(B)); sys.dont_write_bytecode = True
import lessons

SITE = 'https://craftstudytw.com'


def qr(url):
    q = segno.make(url, error='m', micro=False, boost_error=False)
    m = [list(r) for r in q.matrix]
    d = []
    for y, row in enumerate(m):
        x = 0
        while x < len(row):
            if row[x]:
                w = 1
                while x + w < len(row) and row[x + w]:
                    w += 1
                d.append(f'M{x} {y}h{w}v1h-{w}z'); x += w
            else:
                x += 1
    return {'n': len(m), 'd': ''.join(d)}


out = {'/free/': qr(SITE + '/free/'), '/grammar/': qr(SITE + '/grammar/')}
for s in lessons.slugs().values():
    out[f'/grammar/{s}/'] = qr(f'{SITE}/grammar/{s}/')
(B / 'assets' / 'qr.json').write_text(json.dumps(out, separators=(',', ':')), encoding='utf-8')
print(len(out), 'QR codes')
