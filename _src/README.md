# 琢學堂官網原始檔

這個資料夾是 `index.html` 的原始檔。資料夾名稱用底線開頭，GitHub Pages 不會把它放到網站上，訪客看不到。

## 日常維護
- 只要改蝦皮、LINE 連結或價格：直接改網站根目錄 `index.html` 最上面的「設定區」就好（蝦皮在第 49 行、LINE 在第 50 行）。
- 改完設定區後，請把同樣的修改也抄到這裡的 `config.js`，下次重新產生網站時才不會被蓋掉。

## 檔案
| 檔案 | 內容 |
| --- | --- |
| `config.js` | 設定區：網址、通路連結、書目與價格 |
| `head.html` | `<head>`：標題、描述、分享圖、字型 |
| `body.html` | 頁面結構 |
| `style.css` | 樣式 |
| `pages.js` | 每本書的試閱頁內容 |
| `gpages.js` | 國中英文文法專題每一冊的試閱頁（程式產生：講義資料夾的 `tools/site_pages.py`；打開文法專題的試閱或冊別一覽時才下載） |
| `play.js` | 免費練習的題目（單字卡、聽音辨字、克漏字） |
| `prep.js` | 段考準備：文法健檢的題目和程式、讀書計畫、一週練習紀錄、計算紙（build.py 接在 play.js 後面，一起下載） |
| `app.js` | 互動功能 |
| `assets/` | 內嵌的 Logo 與網站小圖示 |
| `build.py` | 把以上檔案組成單一 `index.html` |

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
- 新增一冊時，`prep.js` 的 `CS_CHECK.items` 也加一行（一句重點＋兩題），文法健檢才測得到那一冊。
