"""免費學習館（/free/）的練習清單。側欄、總覽的卡片、頁尾、標題都從這裡產生（build.py 會用到）。

每一項：
  id      代號（data-nav、data-tool 用）
  slug    網址（/free/ 後面的 #…；'/' 開頭的是另外一頁）
  tab     app.js 裡的練習代號（playTabs）；mode 是同一個畫面裡的功能（文法健檢／讀書計畫、作文體檢／升級句型／中譯英）
  levels  這個程度才顯示：el 國小、jh 國中、sh 高中
  audio   1 = 有發音，標題旁會出現「慢速」開關
  next    做完可以接著練的（顯示在練習下面）
"""
GROUPS = [
    ('day', '每天練'),
    ('exam', '準備考試'),
    ('eng', '英文'),
    ('write', '寫作'),
]

TOOLS = [
    dict(id='daily', g='day', slug='#daily', tab='tabDaily', name='今日一題', desc='每天換一題，答完馬上看解析', levels='el jh sh', audio=1, next='cards grammar cloze',
         icon='<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><path d="M9 14.8l2 2 4-4"/>'),
    dict(id='mistakes', g='day', slug='#mistakes', tab='tabBook', name='錯題本', desc='答錯自動收進來，到期再考一次', levels='el jh sh', audio=1, next='daily grammar cards',
         icon='<path d="M6.5 4H17a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 17 20H6.5z"/><path d="M6.5 4v16"/><path d="M10.4 9.8l4.4 4.4M14.8 9.8l-4.4 4.4"/>'),

    dict(id='gcheck', g='exam', slug='#grammar-check', tab='tabPrep', mode='gcheck', name='文法健檢', desc='12 題找出要先補的文法', levels='jh', next='lessons plan grammar',
         icon='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4L20 20"/><path d="M7.8 10.7l2 2 3.5-3.8"/>'),
    dict(id='plan', g='exam', slug='#study-plan', tab='tabPrep', mode='plan', name='讀書計畫', desc='排好段考前每天讀什麼', levels='el jh sh', next='gcheck subjects mistakes',
         icon='<path d="M11 6.5h9M11 12h9M11 17.5h9"/><path d="M4 6.4l1.4 1.4 2.4-2.6M4 11.9l1.4 1.4 2.4-2.6"/><rect x="4.2" y="16" width="3" height="3" rx=".7"/>'),
    dict(id='subjects', g='exam', slug='#subjects', tab='tabSubj', name='會考加練', desc='七科題目，附解析', levels='jh', next='exams plan mistakes',
         icon='<path d="M12.5 4h-6A1.5 1.5 0 0 0 5 5.5v13A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/><path d="M18.2 3.8a1.7 1.7 0 0 1 2.4 2.4L13 13.8l-3.2.8.8-3.2z"/>'),
    dict(id='exams', g='exam', slug='#past-exams', tab='tabExams', name='考古題', desc='會考、學測、統測、英檢官方試題', levels='el jh sh', next='subjects translate plan',
         icon='<path d="M7.5 3.5h7L19 8v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M14.2 3.7v4.6h4.6"/><path d="M9.5 13h5.5M9.5 16.5h5.5"/>'),

    dict(id='lessons', g='eng', slug='/grammar/', name='文法重點', desc='28 個國中文法，一頁看懂一個', levels='jh sh', next='',
         icon='<path d="M12 6.6C10.2 5.3 7.6 4.8 4 4.9v13.3c3.6-.1 6.2.4 8 1.7 1.8-1.3 4.4-1.8 8-1.7V4.9c-3.6-.1-6.2.4-8 1.7z"/><path d="M12 6.6v13.3"/>'),
    dict(id='grammar', g='eng', slug='#play-grammar', tab='tabGrammar', name='文法快測', desc='一個主題 8 題', levels='el jh sh', next='lessons gcheck cloze',
         icon='<path d="M3.5 18L8 6.2 12.5 18M5.1 14h5.8"/><circle cx="17.2" cy="14.8" r="3.2"/><path d="M20.4 11.6V18"/>'),
    dict(id='cards', g='eng', slug='#play-cards', tab='tabCards', name='單字卡', desc='翻卡、選擇題、聽音拼字', levels='el jh sh', audio=1, next='listen cloze daily',
         icon='<rect x="4" y="7.5" width="12" height="12.5" rx="1.8"/><path d="M8.5 4.2h9.7A1.8 1.8 0 0 1 20 6v10"/><path d="M7.5 12h5M7.5 15.5h3"/>'),
    dict(id='listen', g='eng', slug='#play-listen', tab='tabListen', name='聽音辨字', desc='分清楚發音很像的兩個字', levels='el jh', audio=1, next='cards cloze daily',
         icon='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
    dict(id='cloze', g='eng', slug='#play-cloze', tab='tabCloze', name='克漏字挑戰', desc='讀一篇短文，選出空格的答案', levels='el jh sh', next='grammar cards mistakes',
         icon='<path d="M4 6.5h16M4 12h3.5M16.5 12H20M4 17.5h11"/><rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1"/>'),

    dict(id='checker', g='write', slug='#checker', tab='tabChecker', mode='check', name='作文體檢', desc='標出重複的簡單字和常見錯誤', levels='jh sh', next='phrases translate',
         icon='<path d="M12 20h8"/><path d="M16.3 4.3a2 2 0 0 1 2.8 2.8L8.2 18l-4 1 1-4z"/>'),
    dict(id='phrases', g='write', slug='#phrases', tab='tabChecker', mode='phrases', name='升級句型', desc='同一個意思，三種程度的寫法', levels='jh sh', audio=1, next='checker translate',
         icon='<path d="M4 19.5h4.7V15h4.6v-4.5H18V6h2"/>'),
    dict(id='translate', g='write', slug='#translate', tab='tabChecker', mode='translate', name='中譯英', desc='看中文寫英文，對照兩種寫法', levels='jh sh', audio=1, next='phrases checker',
         icon='<path d="M4 6.3h8.5M8.2 4.2v2.1M10.9 6.3c-.6 3-3 5.7-6.3 7M6 9.2c1 1.9 2.8 3.3 5 4"/><path d="M12.4 20l4-9.2 4 9.2M13.9 16.8h5"/>'),
]

HOME_ICON = '<path d="M4 11.6L12 5l8 6.6"/><path d="M6.5 10v9.5h11V10"/>'


def svg(inner, cls=''):
    return f'<svg{(" class=%r" % cls).replace(chr(39), chr(34)) if cls else ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{inner}</svg>'


CHEV = '<svg class="lh-ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'


def side_html(current=''):
    """電腦版左邊的側欄（文法重點那幾頁也用同一個；那邊的連結要加 /free/）"""
    base = '/free/' if current else ''
    out = [f'<a class="lb-i" href="{"/free/" if current else "#home"}" data-nav="home">{svg(HOME_ICON)}<span>總覽</span></a>']
    for gid, gname in GROUPS:
        out.append(f'<p class="lb-g" id="lbg-{gid}">{gname}</p><ul aria-labelledby="lbg-{gid}">')
        for t in TOOLS:
            if t['g'] != gid:
                continue
            href = t['slug'] if t['slug'].startswith('/') else base + t['slug']
            cur = ' aria-current="page"' if t['id'] == current else ''
            out.append(f'<li><a class="lb-i" href="{href}" data-nav="{t["id"]}"{cur}>{svg(t["icon"])}<span>{t["name"]}</span></a></li>')
        out.append('</ul>')
    return '\n        '.join(out)


def groups_html():
    """總覽：每一組一張白卡，一項一列（「每天練」的兩項在上面的「今天」那張卡，這裡不重複）"""
    out = []
    for gid, gname in GROUPS:
        if gid == 'day':
            continue
        out.append(f'<section class="lh-g" data-g="{gid}" aria-labelledby="lhg-{gid}">\n          <h2 id="lhg-{gid}">{gname}</h2>\n          <ul>')
        for t in TOOLS:
            if t['g'] != gid:
                continue
            out.append(f'            <li data-levels="{t["levels"]}"><a class="lh-i" href="{t["slug"]}" data-tool="{t["id"]}"><span class="lh-ic">{svg(t["icon"])}</span>'
                       f'<span class="lh-tx"><b>{t["name"]}</b><span>{t["desc"]}</span></span><span class="lh-st" data-st="{t["id"]}"></span>{CHEV}</a></li>')
        out.append('          </ul>\n        </section>')
    return '\n        '.join(out)


def tools_json():
    import json
    keep = ('id', 'slug', 'tab', 'mode', 'name', 'desc', 'levels', 'audio', 'next')
    return json.dumps([{k: t[k] for k in keep if t.get(k)} for t in TOOLS], ensure_ascii=False, separators=(',', ':'))
