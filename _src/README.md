# 琢學堂官網原始檔

這個資料夾是整個網站（首頁、免費學習館 `/free/`、文法重點 `/grammar/`）的原始檔。資料夾名稱用底線開頭，GitHub Pages 不會把它放到網站上，訪客看不到。

## 日常維護
- 只要改蝦皮、LINE 連結或價格：直接改網站根目錄 `index.html` 最上面的「設定區」就好（蝦皮在第 49 行、LINE 在第 50 行）。
- 改完設定區後，請把同樣的修改也抄到這裡的 `config.js`，再跑一次 `build.py`：免費學習館和文法重點的連結、價格也是從 `config.js` 帶進去的，只改 `index.html` 不會跟著變。

## 檔案
| 檔案 | 內容 |
| --- | --- |
| `config.js` | 設定區：網址、通路連結、書目與價格 |
| `head.html` | `<head>`：標題、描述、分享圖、字型 |
| `body.html` | 首頁結構 |
| `footer.html` | 頁尾（三種頁面共用；`{H}` 在首頁是空的，在其他頁是 `/`） |
| `free_head.html`、`free_body.html` | 免費學習館 `/free/` 的 `<head>` 和結構 |
| `sub_header.html` | 免費學習館、文法重點的頁首 |
| `tools.py` | 免費學習館的練習清單（名稱、網址、適用程度、圖示、做完接著練什麼）：側欄和總覽都從這裡產生 |
| `lessons.txt` | 文法重點的內容：一個文法一段，寫法在檔案最上面 |
| `lessons.py` | 把 `lessons.txt` 做成 `/grammar/` 的頁面 |
| `style.css` | 樣式（首頁和共用） |
| `free.css` | 樣式（免費學習館、文法重點） |
| `css_subset.py` | 每一頁只放用得到的樣式 |
| `pages.js` | 每本書的試閱頁內容 |
| `gpages.js` | 國中英文文法專題每一冊的試閱頁（程式產生：講義資料夾的 `tools/site_pages.py`；打開文法專題的試閱或冊別一覽時才下載） |
| `play.js` | 免費練習的題目（只有免費學習館會下載） |
| `prep.js` | 文法健檢的題目和程式、讀書計畫、一週練習紀錄、計算紙（build.py 接在 play.js 後面，一起下載） |
| `shared.js` | 共用程式 |
| `home.js` | 首頁程式 |
| `free.js` | 免費學習館程式：總覽、所有練習、錯題本 |
| `assets/` | 內嵌的 Logo、網站小圖示、列印用的 QR code |
| `build.py` | 把以上檔案組成網站（`index.html`、`play.js`、`pages.js`、`gpages.js`、`free/`、`grammar/`、`b/`、`sitemap.xml`） |
| `og_share.py`、`og_learn.py` | 畫分享圖（書；免費學習館和文法重點） |
| `make_qr.py` | 產生列印用的 QR code（新增文法重點時才要重跑） |

## 重新產生網站
需要 Python 3、Node.js，以及 `npm i -g terser csso-cli`。

```bash
python3 _src/build.py --out .          # 產生壓縮版 index.html 到網站根目錄
python3 _src/build.py --pretty --out /tmp/site   # 產生好讀的版本（除錯用）
```

`build.py` 會檢查蝦皮與 LINE 連結是否還在第 49、50 行。

## 國中英文文法專題（系列）
- 設定區裡是一筆 `format: 'series'`，每一冊寫在 `volumes`（冊號、主題、關鍵字、適用年級、分類、這一冊講什麼）。冊數和「G01–G28」會自動算。
- 新增一冊：`volumes` 加一行 → 講義資料夾跑 `python3 tools/site_pages.py`（重新產生 `gpages.js`）→ `python3 _src/build.py --out .` → `python3 _src/og_share.py CS-JH-EN-G`（冊數變了，分享圖要重畫）→ 再跑一次 build.py。
- 新增一冊時，`prep.js` 的 `CS_CHECK.items` 也加一行（一句重點＋兩題），文法健檢才測得到那一冊；`lessons.txt` 也加一段文法重點，再跑 `make_qr.py`、`og_learn.py`（冊別對不起來時 `build.py` 會停下來提醒）。

## 網址
- `/free/` 是總覽，`/free/#play-cards` 這種是一項練習，`/free/#play-grammar/jh/jh-pp` 可以直接打開某個程度的某個主題。
- 以前的 `/#daily`、`/#mistakes`、`/#grammar-check` 等連結會自動轉到 `/free/`（`head.html` 最上面那一段程式）。
