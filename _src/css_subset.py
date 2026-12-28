"""只留下一個頁面用得到的樣式（build.py 會用到）。

樣式全部寫在 style.css（共用）和 free.css（免費學習館、文法重點）；每一頁只放自己用得到的規則，
首頁才不會載入練習的樣式，文法重點的每一頁也只有十幾 KB。

判斷方式很保守：一條規則裡用到的 class／id，只要有一個在這一頁的 HTML 和程式裡完全找不到，才拿掉。
程式用字串接出來的名稱（例如 'is-promo-' + 狀態）也算找得到。
"""
import re

WORD = re.compile(r'[A-Za-z_][\w-]*')


def words(*texts):
    """這一頁出現過的所有字（class、id 一定在裡面），和「字串接出來的名稱」的開頭"""
    have, pre = set(), set()
    for t in texts:
        have.update(WORD.findall(t))
        pre.update(m for m in re.findall(r'''(?<=['"`\s.#])([A-Za-z][\w-]*-)(?=['"`])''', t))
    return have, tuple(sorted(pre))


def _skip(css, i):
    """跳過註解和字串，回傳下一個位置"""
    if css.startswith('/*', i):
        j = css.find('*/', i + 2)
        return len(css) if j < 0 else j + 2
    if css[i] in '"\'':
        q, j = css[i], i + 1
        while j < len(css) and css[j] != q:
            j += 2 if css[j] == '\\' else 1
        return j + 1
    return i


def blocks(css):
    """切成一條一條：(前面的選擇器或 @規則, 大括號裡的內容或 None)"""
    out, i, start, n = [], 0, 0, len(css)
    while i < n:
        j = _skip(css, i)
        if j != i:
            i = j
            continue
        c = css[i]
        if c == ';':
            out.append((css[start:i].strip(), None)); start = i + 1
        elif c == '{':
            head, depth, k = css[start:i].strip(), 1, i + 1
            while k < n and depth:
                j = _skip(css, k)
                if j != k:
                    k = j
                    continue
                if css[k] == '{':
                    depth += 1
                elif css[k] == '}':
                    depth -= 1
                k += 1
            out.append((head, css[i + 1:k - 1])); start = i = k
            continue
        i += 1
    return out


def split_sel(sel):
    parts, depth, cur = [], 0, ''
    for ch in sel:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == ',' and not depth:
            parts.append(cur); cur = ''
        else:
            cur += ch
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def _strip_fn(sel, names):
    """拿掉 :not(…)、:is(…)、:where(…)：裡面的名稱找不到，規則還是可能有用"""
    for nm in names:
        while True:
            i = sel.find(nm + '(')
            if i < 0:
                break
            d, k = 1, i + len(nm) + 1
            while k < len(sel) and d:
                d += (sel[k] == '(') - (sel[k] == ')'); k += 1
            sel = sel[:i] + sel[k:]
    return sel


def subset(css, have, pre):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    dropped = []

    def ok(sel):
        s = re.sub(r'\[[^\]]*\]', '', _strip_fn(sel, (':not', ':is', ':where')))
        for t in re.findall(r'[.#](-?[A-Za-z_][\w-]*)', s):
            if t not in have and not any(t.startswith(p) for p in pre):
                return False
        return True

    def walk(text):
        out = []
        for head, body in blocks(text):
            if body is None:
                out.append(head + ';'); continue
            if head.startswith('@'):
                if re.match(r'@(media|supports|layer|container)\b', head):
                    inner = walk(body)
                    if inner:
                        out.append(head + '{' + inner + '}')
                else:
                    out.append(head + '{' + body + '}')
                continue
            sels = split_sel(head)
            keep = [s for s in sels if ok(s)]
            dropped.extend(s for s in sels if s not in keep)
            if keep:
                out.append(', '.join(keep) + '{' + body + '}')
        return '\n'.join(out)

    css = walk(css)
    # 沒有用到的動畫也拿掉
    used = set(WORD.findall(' '.join(re.findall(r'animation(?:-name)?\s*:\s*([^;}]+)', css))))
    css = re.sub(r'@(?:-webkit-)?keyframes\s+([\w-]+)\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}\n?', lambda m: m.group(0) if m.group(1) in used else '', css)
    return css, dropped
