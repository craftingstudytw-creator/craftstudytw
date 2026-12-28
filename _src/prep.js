/* 段考準備（v71）：文法健檢、讀書計畫、一週練習紀錄、計算紙
   和題目檔一起下載（build.py 接在 play.js 後面），首頁不會變重。
   app.js 在題目檔到了之後呼叫 CS_PREP(K)，K 是共用工具（$、esc、store、practice…）。

   文法健檢的題目（CHECK）：每一冊文法專題兩題。第一題答錯，後面會再出第二題確認。
   寫法：[冊號, 一句重點, [題目, 正解, 錯1, 錯2, 錯3, 解析], [第二題…]]
   選項順序在作答時才排（每個字母出現的次數平均），所以正解固定寫在第一個。
   全部是琢學堂另外寫的加練，不是文法專題裡的題目。 */
var CS_CHECK = {
  // 三個年級先測哪 12 個（各校進度不同，也可以用「自己挑」）
  sets: {
    g7: ['G24', 'G13', 'G27', 'G28', 'G22', 'G17', 'G18', 'G19', 'G21', 'G23', 'G02', 'G01'],
    g8: ['G02', 'G05', 'G06', 'G10', 'G11', 'G14', 'G15', 'G09', 'G26', 'G01', 'G25', 'G12'],
    g9: ['G03', 'G04', 'G07', 'G08', 'G16', 'G20', 'G12', 'G09', 'G10', 'G06', 'G26', 'G11']
  },
  // 文法快測裡有同一個主題的，可以先做免費練習：[程度, 主題代號]
  free: { G03: ['jh', 'jh-pp'], G04: ['jh', 'jh-pass'], G06: ['jh', 'jh-cmp'], G07: ['jh', 'jh-rel'], G10: ['jh', 'jh-inf'], G11: ['jh', 'jh-conj'], G13: ['el', 'el-ing'], G27: ['el', 'el-there'] },
  items: [
    ['G01', '人當主詞用 spend 或 pay，東西當主詞用 cost；「花時間做某事」常用 It takes＋人＋時間＋to V。',
      ['It ______ Amy two hours to finish the report last night.', 'took', 'takes', 'spent', 'paid', '「It＋take＋人＋時間＋to V」表示花多少時間；last night 是過去，用 took。spend、pay 要用人當主詞。'],
      ['My brother ______ 800 dollars on the new shoes.', 'spent', 'cost', 'took', 'paid', '人當主詞、後面有 on，用 spent。pay 後面接 for；cost 的主詞是東西。']],
    ['G02', 'be 動詞用 was／were，一般動詞用過去式；句子裡已經有 did，動詞就要變回原形。',
      ['Kevin ______ to school by bus yesterday morning.', 'went', 'goes', 'go', 'has gone', 'yesterday morning 是明確的過去時間，用過去式 went；現在完成式 has gone 不能和 yesterday 一起用。'],
      ['______ you at home when I called last night?', 'Were', 'Did', 'Are', 'Do', 'at home 前面要用 be 動詞；last night 是過去、主詞是 you，用 Were。用 Did 的話，後面要有一般動詞。']],
    ['G03', 'since＋開始的時間點、for＋一段時間，用 have／has＋p.p.；去過用 have been to，去了還沒回來用 have gone to。',
      ['Linda ______ in Tainan since 2020, and she still lives there now.', 'has lived', 'lived', 'lives', 'live', 'since 2020 表示從那時一直到現在，用現在完成式 has lived。'],
      ['My parents have ______ Japan twice. They want to visit it again.', 'been to', 'gone to', 'go to', 'went to', '去過兩次、人已經回來了，用 have been to；have gone to 是「去了還沒回來」。']],
    ['G04', '主詞是「被做」的一方，用 be＋p.p.；時間看 be 動詞。',
      ['This bridge ______ in 1998.', 'was built', 'built', 'was building', 'is built', '橋是被蓋的，用被動；1998 是過去，所以是 was built。'],
      ['The windows ______ by the students every Friday.', 'are cleaned', 'clean', 'cleaned', 'are cleaning', '窗戶是被學生清潔的，用被動；every Friday 表示固定會做的事，用現在式 are cleaned。']],
    ['G05', '未來的事用 will＋原形動詞或 be going to＋原形動詞；看到跡象、快要發生的事用 be going to。',
      ['Look at the dark clouds! It ______ soon.', 'is going to rain', 'rains', 'rained', 'has rained', '看到烏雲，判斷快要下雨了，用 is going to rain。'],
      ['My aunt ______ us next Sunday.', 'will visit', 'visited', 'has visited', 'visit', 'next Sunday 是未來，用 will visit；will 後面接原形動詞。']],
    ['G06', '兩者相比用比較級＋than；三者以上選一個用 the＋最高級；加強比較級用 much，不用 very。',
      ['This question is ______ than that one.', 'much easier', 'more easy', 'easiest', 'very easier', '有 than 用比較級，easy 的比較級是 easier；加強比較級用 much，不能用 very。'],
      ['Amy is the ______ of the three sisters.', 'tallest', 'tall', 'taller', 'most tall', '三個人裡面選一個，用最高級 the tallest；tall 是短的字，加 -est，不用 most。']],
    ['G07', '先行詞是人用 who，是東西用 which；後面緊接名詞、表示「他的」用 whose。',
      ['The boy ______ is talking to Ms. Lin is my cousin.', 'who', 'which', 'whose', 'where', '先行詞 the boy 是人，空格後面直接接動詞 is，缺主詞，用 who。'],
      ['I have a friend ______ father is a firefighter.', 'whose', 'who', 'that', 'which', '空格後面是名詞 father，意思是「他的爸爸」，用所有格 whose。']],
    ['G08', '問句放進句子裡要改成「疑問詞＋主詞＋動詞」；沒有疑問詞時用 if／whether（是否）。',
      ['Do you know ______?', 'where he lives', 'where does he live', 'where is he living', 'he lives where', '間接問句的順序是疑問詞＋主詞＋動詞，助動詞 does 要拿掉，所以是 where he lives。'],
      ['Could you tell me ______ the library is open on Mondays?', 'whether', 'what', 'which', 'who', '意思是「圖書館星期一『是否』有開」，沒有疑問詞，用 whether。']],
    ['G09', 'make、let、have＋人＋原形動詞；see、hear 等感官動詞＋人＋原形動詞或 V-ing。',
      ['The teacher made us ______ the classroom after school.', 'clean', 'to clean', 'cleaning', 'cleaned', '使役動詞 make＋人，後面接原形動詞 clean。'],
      ['I saw Tom ______ basketball when I walked by the park.', 'playing', 'to play', 'plays', 'played', '感官動詞 see＋人，後面接 V-ing 或原形動詞；選項裡只有 playing 可以用，強調「正在打」。']],
    ['G10', 'enjoy、finish、keep、mind 後面接 V-ing；want、decide、hope、plan 後面接 to V。',
      ['My sister enjoys ______ novels before bed.', 'reading', 'to read', 'read', 'reads', 'enjoy 後面接動名詞，用 reading。'],
      ['We decided ______ the trip because of the typhoon.', 'to cancel', 'canceling', 'cancel', 'canceled', 'decide 後面接不定詞，用 to cancel。']],
    ['G11', 'because 和 so、although 和 but 不能同時出現在一個句子裡，選一個就好。',
      ['______ Ben was very tired, he still finished his homework.', 'Although', 'Because', 'But', 'So', '「很累」和「還是寫完功課」意思相反，用 Although（雖然）；用了 Although，後面就不再寫 but。'],
      ['Wash your hands ______ you eat dinner.', 'before', 'but', 'or', 'so', '洗手在吃晚餐「之前」，用 before 連接兩個有先後順序的動作。']],
    ['G12', 'too＋形容詞＋to V 是「太…而不能」；so＋形容詞＋that 句子是「如此…以至於」。',
      ['The box is ______ heavy for me to carry.', 'too', 'so', 'such', 'enough', '「太重，我搬不動」用 too…to；so 後面要接 that 句子；enough 要放在形容詞後面。'],
      ['The movie was ______ boring that many people fell asleep.', 'so', 'too', 'very', 'such', '後面有 that 句子、中間是形容詞，用 so…that；such 後面要接名詞。']],
    ['G13', '正在做的事用 be＋V-ing；過去某個動作正在進行、另一件事發生，用 was／were＋V-ing 和 when。',
      ['Be quiet! The baby ______.', 'is sleeping', 'sleeps', 'slept', 'sleep', '叫人安靜，表示寶寶「正在」睡，用現在進行式 is sleeping。'],
      ['I ______ dinner when the phone rang.', 'was cooking', 'am cooking', 'cook', 'have cooked', '電話響的時候「正在」煮晚餐，rang 是過去式，所以用過去進行式 was cooking。']],
    ['G14', '先說東西、再說人的時候：give、show、send 用 to 接人；buy、make、cook 用 for 接人。',
      ['My uncle bought a new bike ______ me.', 'for', 'to', 'at', 'of', 'buy＋東西＋for＋人，表示「買給某人」；give、send 這類動詞才用 to。'],
      ['Mr. Chen ______ his students a funny story yesterday.', 'told', 'said', 'spoke', 'talked', 'tell＋人＋東西，可以直接接兩個受詞，過去式是 told；say、speak、talk 不能這樣用。']],
    ['G15', 'look、sound、smell、taste、feel 後面接形容詞，不接副詞；後面是名詞時加 like。',
      ['The soup smells ______.', 'good', 'well', 'nicely', 'deliciously', 'smell 是連綴動詞，後面接形容詞 good；其他選項都是副詞。'],
      ['The clouds ______ sheep.', 'look like', 'look', 'looks like', 'are look', '後面是名詞 sheep，要用 look like（看起來像）；主詞 clouds 是複數，動詞不加 s。']],
    ['G16', '前面肯定，後面就否定；前面否定，後面就肯定。動詞照前面那一句，主詞換成代名詞。',
      ['Your sister can swim, ______?', "can't she", 'can she', "doesn't she", "isn't she", "前面是肯定的 can，附加問句用否定的 can't；your sister 換成 she。"],
      ['They went to the beach yesterday, ______?', "didn't they", "weren't they", "don't they", 'did they', "went 是一般動詞過去式、句子是肯定，附加問句用 didn't they。"]],
    ['G17', 'my 後面要接名詞，mine 後面不用；兩個裡的另一個用 the other。',
      ["This isn't my umbrella. ______ is blue.", 'Mine', 'My', 'Me', 'I', '「我的（雨傘）」後面沒有名詞，用所有格代名詞 Mine。'],
      ['I have two dogs. One is black, and ______ is white.', 'the other', 'another', 'other', 'others', '總共只有兩隻，一隻用 one，剩下的那一隻用 the other。']],
    ['G18', 'milk、water、bread 這類不可數名詞用 much，不加 s；要數的時候加單位，例如 two pieces of。',
      ["There isn't ______ milk in the refrigerator.", 'much', 'many', 'few', 'a few', 'milk 是不可數名詞，用 much；many、few、a few 後面都接可數名詞的複數。'],
      ["I'd like two ______ for breakfast.", 'pieces of toast', 'piece of toast', 'pieces of toasts', 'piece of toasts', '複數加在單位詞上，toast 本身不可數、不加 s，所以是 two pieces of toast。']],
    ['G19', '幾點用 at，哪一天用 on，月、年、季節用 in；交通工具用 by（不加 a／the）。',
      ['My birthday is ______ May 3rd.', 'on', 'in', 'at', 'of', '有寫到「哪一天」就用 on；只寫 May 才用 in。'],
      ['We usually go to school ______ bus.', 'by', 'on', 'in', 'with', '「搭公車」用 by bus，bus 前面不加 a 或 the。']],
    ['G20', '東西「令人…」用 -ing，人「感到…」用 -ed；過去分詞放在名詞前面，表示「被…的」。',
      ['The game was so ______ that everyone stood up and shouted.', 'exciting', 'excited', 'excite', 'excites', '比賽「令人興奮」用 exciting；人「感到興奮」才用 excited。'],
      ['The police found the ______ bike behind the school.', 'stolen', 'stealing', 'stole', 'steal', '腳踏車是「被偷的」，用過去分詞 stolen 放在名詞前面。']],
    ['G21', "must not 是「不可以」，don't have to 是「不必」；過去的能力用 could。",
      ["You ______ eat or drink in the library. It's against the rules.", 'must not', "don't have to", 'should', 'can', "against the rules 表示違反規定，用 must not（不可以）；don't have to 只是「不必」。"],
      ['My grandfather ______ swim across the river when he was young.', 'could', 'can', 'is able to', 'may', '說的是年輕時的能力，用 could；can、is able to 是現在。']],
    ['G22', '問頻率用 How often，問多久用 How long，問多遠用 How far；問「誰做的」用 Who 直接接動詞。',
      ['A: ______ do you go to the gym?　B: Twice a week.', 'How often', 'How long', 'How far', 'How many', 'Twice a week（一週兩次）是頻率，用 How often 問。'],
      ['A: ______ broke the window?　B: Jason did.', 'Who', 'Whom', 'Whose', 'How', '回答是人，而且是做動作的人（主詞），用 Who 直接接動詞。']],
    ['G23', 'a／an 看「發音」不看字母：an hour、a university；三餐、球類運動前面通常不加冠詞。',
      ['It takes ______ hour to get to the airport.', 'an', 'a', 'the', '（不加）', 'hour 的 h 不發音，開頭是母音，用 an。'],
      ['We have ______ lunch at noon every day.', '（不加）', 'a', 'an', 'the', '一般說「吃午餐」，三餐前面不加冠詞：have lunch。']],
    ['G24', '習慣、固定會做的事用現在簡單式，he／she／it 的動詞加 s；頻率副詞放在 be 動詞後面、一般動詞前面。',
      ['My mother ______ coffee every morning.', 'drinks', 'drink', 'is drinking', 'drinking', 'every morning 是習慣，用現在簡單式；主詞 my mother 是第三人稱單數，用 drinks。'],
      ['Peter ______ late for school. He always gets up early.', 'is never', 'never', 'does never', 'never be', 'late 是形容詞，前面要有 be 動詞；頻率副詞放在 be 動詞後面，所以是 is never。']],
    ['G25', 'What＋（a／an）＋形容詞＋名詞；How＋形容詞或副詞，後面沒有名詞。',
      ['______ beautiful day it is!', 'What a', 'What', 'How', 'How a', 'day 是單數可數名詞，用 What a＋形容詞＋名詞。'],
      ['______ fast the boy runs!', 'How', 'What', 'What a', 'Very', 'fast 是副詞，後面沒有名詞，用 How。']],
    ['G26', 'if 子句講未來的條件，動詞用現在式，不用 will；unless 等於 if…not（除非）。',
      ['If it ______ tomorrow, we will stay home.', 'rains', 'will rain', 'rained', 'raining', 'if 子句講未來的條件用現在簡單式 rains；will 放在主要子句。'],
      ['Hurry up! You will miss the train ______ you leave right now.', 'unless', 'if', 'because', 'and', '催人快一點，意思是「除非現在就走，不然會錯過火車」，用 unless。']],
    ['G27', '不可數名詞和單數名詞用 There is，複數名詞用 There are；「有」不用 have。',
      ['There ______ a lot of water in the bottle.', 'is', 'are', 'has', 'have', 'water 是不可數名詞，用 There is；There 後面不接 has／have。'],
      ['How many students ______ there in your class?', 'are', 'is', 'have', 'do', 'How many 後面是複數 students，用 are there。']],
    ['G28', "祈使句用原形動詞開頭；否定在前面加 Don't，形容詞前面要有 be：Don't be late。",
      ['______ late for the meeting tomorrow.', "Don't be", 'Not be', "Don't", 'No', "late 是形容詞，前面要有 be；否定祈使句是 Don't＋原形動詞，所以是 Don't be。"],
      ["Let's ______ a break, shall we?", 'take', 'to take', 'taking', 'took', "Let's 後面接原形動詞 take。"]]
  ]
};

function CS_PREP(K) {
  var $ = K.$, $$ = K.$$, esc = K.esc, store = K.store, practice = K.practice, LETTERS = K.LETTERS;
  var WD = ['日', '一', '二', '三', '四', '五', '六'];
  function utc(d) { return Date.parse(d + 'T00:00:00Z'); }
  function addDays(d, n) { return new Date(utc(d) + n * 864e5).toISOString().slice(0, 10); }
  function diff(a, b) { return Math.round((utc(b) - utc(a)) / 864e5); }
  function wdi(d) { return new Date(utc(d)).getUTCDay(); }
  function md(d) { var p = String(d).split('-'); return (+p[1]) + '/' + (+p[2]); }
  function mdw(d) { return md(d) + '（' + WD[wdi(d)] + '）'; }
  function isDay(d) { return /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(utc(d)); }
  function site() { return K.SITE_URL.replace(/\/+$/, '') + '/'; }
  function clean(a) { return Array.isArray(a) ? a : []; }

  /* ---------- 分頁裡的兩個功能：文法健檢、讀書計畫 ---------- */
  var seg = $('#ppMode'), gcBox = $('#gcMain'), plBox = $('#dpMain');
  if (!seg || !gcBox || !plBox) return;
  var mode = K.playPos.get('prep', 'mode', 'gcheck') === 'plan' ? 'plan' : 'gcheck';
  function setMode(m, keep) {
    mode = m === 'plan' ? 'plan' : 'gcheck';
    if (!keep) K.playPos.set('prep', 'mode', mode);
    $$('[data-pp]', seg).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pp') === mode)); });
    gcBox.hidden = mode !== 'gcheck'; plBox.hidden = mode !== 'plan';
    if (mode === 'plan') renderPlan(); else if (!gc.on) renderCheck();
    K.syncHash('tabPrep');
  }
  seg.addEventListener('click', function (e) { var b = e.target.closest('[data-pp]'); if (b && b.getAttribute('aria-pressed') !== 'true') setMode(b.getAttribute('data-pp')); });
  // 換到下一個畫面（開始、結果、計畫…）時回到分頁最上面，上緣才不會被切到
  function top() { K.drawerReveal($('#panelPrep'), 'start'); }
  K.playTabs.onLevel('tabPrep', function (k) { if (k === 'gcheck' || k === 'plan') setMode(k); });
  K.playTabs.on('tabPrep', function () { if (mode === 'plan') renderPlan(); });

  /* ==================== 文法健檢 ==================== */
  var CK = {}; CS_CHECK.items.forEach(function (x) { CK[x[0]] = { v: x[0], tip: x[1], qs: [x[2], x[3]] }; });
  var series = K.SERIES[0], VOL = {};
  if (series) series.volumes.forEach(function (v) { VOL[v[0]] = v; });
  var CODES = CS_CHECK.items.map(function (x) { return x[0]; }).filter(function (c) { return !!VOL[c]; });
  var SETS = [['g7', '七年級'], ['g8', '八年級'], ['g9', '九年級'], ['me', '自己挑']];
  function name(c) { return VOL[c] ? VOL[c][1] : c; }
  function skuOf(c) { return series.sku.slice(0, series.sku.lastIndexOf('-') + 1) + c; }
  // on：正在作答；list：這一輪的題目 [{c 冊號, r 第幾題（0／1）, o 選項, a 正解位置, pick}]；main：前面有幾題是第一輪
  var gc = { set: K.playPos.get('prep', 'set', 'g8'), mine: clean(K.playPos.get('prep', 'mine', [])).filter(function (c) { return CODES.indexOf(c) >= 0; }), on: false, list: [], main: 0, i: 0 };
  if (!SETS.some(function (s) { return s[0] === gc.set; })) gc.set = 'g8';
  function last() {
    var r = store.get('cs-check', null);
    if (!r || !isDay(r.d) || !r.res || typeof r.res !== 'object') return null;
    var res = {}; Object.keys(r.res).forEach(function (c) { if (VOL[c] && CK[c]) res[c] = r.res[c]; });
    return Object.keys(res).length ? { d: r.d, res: res, set: r.set, bad: clean(r.bad) } : null;
  }
  // 結果代號：0 會了｜1 再練一下（第一題錯、第二題對）｜2 先補（兩題都錯）｜3 先補（還沒學過）
  function group(res, k) { return Object.keys(res).filter(function (c) { return k === 'need' ? res[c] >= 2 : res[c] === k; }).sort(); }
  function weakOf(r) { return r ? group(r.res, 'need').concat(group(r.res, 1)) : []; }
  function scope() { return gc.set === 'me' ? gc.mine.slice() : CS_CHECK.sets[gc.set].filter(function (c) { return VOL[c] && CK[c]; }); }
  function renderCheck() {
    gc.on = false;
    if (!CODES.length) { gcBox.innerHTML = '<p class="panel-intro">文法健檢暫時讀取不到，請稍後再試。</p>'; return; }
    var r = last(), n = scope().length, me = gc.set === 'me';
    var weak = r ? weakOf(r).length : 0;
    gcBox.innerHTML =
      '<p class="panel-intro">一個文法出一題，找出國中文法要先補哪幾個。答錯的會再出一題確認，最後列出重點和對應的冊別。</p>' +
      (r ? '<div class="rv-bar is-quiet gc-last"><div class="rv-txt"><p class="rv-k">上次健檢：' + mdw(r.d) + '</p><p class="rv-d">' + (weak ? '有 ' + weak + ' 個文法可以再加強。' : '測過的文法都會了。') + '</p></div><button class="btn btn-ghost" type="button" data-gc-last>看結果</button></div>' : '') +
      '<div class="lv-row gc-scope"><div class="set"><span class="set-k" aria-hidden="true">範圍</span><div class="seg" role="group" aria-label="選擇範圍">' +
        SETS.map(function (s) { return '<button type="button" data-gc-set="' + s[0] + '" aria-pressed="' + (s[0] === gc.set) + '">' + s[1] + '</button>'; }).join('') + '</div></div></div>' +
      (me
        ? '<p class="gc-hint">看這次段考考哪些文法，勾起來就好。</p><div class="gc-pick" role="group" aria-label="挑要測的文法">' + CODES.map(function (c) {
            return '<button class="chip" type="button" data-gc-c="' + c + '" aria-pressed="' + (gc.mine.indexOf(c) >= 0) + '">' + esc(name(c)) + '</button>';
          }).join('') + '</div>'
        : '<p class="gc-hint">這次會測：' + scope().map(function (c) { return esc(name(c)); }).join('、') + '。各校進度不同，範圍不一樣就用「自己挑」。</p>') +
      '<div class="gc-start"><button class="btn btn-solid" type="button" data-gc-start' + (n ? '' : ' disabled') + '>開始健檢</button><span class="gc-n" role="status">' + (n ? n + ' 題' : '先挑至少一個文法') + '</span></div>' +
      '<p class="gc-src">題目是琢學堂免費加練，不是文法專題裡的題目。</p>';
  }
  // 正解的位置平均分在四個字母，而且不會連續三題同一個字母
  function spots(n, prev) {
    var out = [], p = prev || [];
    for (var t = 0; t < 40; t++) {
      var bag = [];
      while (bag.length < n) bag = bag.concat(K.shuffle([0, 1, 2, 3]));
      out = bag.slice(0, n);
      var all = p.concat(out), ok = true;
      for (var i = 2; i < all.length; i++) if (all[i] === all[i - 1] && all[i] === all[i - 2]) { ok = false; break; }
      if (ok) break;
    }
    return out;
  }
  function make(codes, r, prev) {
    var sp = spots(codes.length, prev);
    return codes.map(function (c, i) {
      var q = CK[c].qs[r], o = K.shuffle(q.slice(2, 5));
      o.splice(sp[i], 0, q[1]);
      return { c: c, r: r, q: q[0], o: o, a: sp[i], why: q[5], pick: null };
    });
  }
  function start(codes) {
    gc.on = true; gc.i = 0;
    gc.list = make(codes, 0);
    gc.main = codes.length;
    renderQ();
    top();
  }
  function stem(s) { return esc(s).replace(/_{3,}/g, '<span class="gr-blank">＿＿＿</span>'); }
  function renderQ() {
    var x = gc.list[gc.i], second = gc.i >= gc.main, n = second ? gc.list.length - gc.main : gc.main, k = second ? gc.i - gc.main : gc.i;
    gcBox.innerHTML =
      '<p class="ls-status q-bar"><span class="mono">第 ' + (k + 1) + ' / ' + n + ' 題</span><span>' + (second ? '答錯的再確認一次' : '文法健檢') + '</span></p>' +
      '<div class="cz-q gr-q gc-q"><p class="cz-qh">' + (second ? '<em>再確認</em>' : '') + '選出最適合的答案，做完再一起看解析</p>' +
      '<p class="cz-stem" lang="en">' + stem(x.q) + '</p><div class="cz-opts">' +
        x.o.map(function (o, i) { return '<button class="cz-opt" type="button" data-pick="' + i + '"><span class="mono">(' + LETTERS[i] + ')</span><span lang="en">' + esc(o) + '</span></button>'; }).join('') +
      '</div><div class="gc-nav"><button class="btn-text" type="button" data-gc-skip>還沒學過，跳過</button>' +
        (gc.i > 0 && gc.i !== gc.main ? '<button class="btn-text" type="button" data-gc-back>上一題</button>' : '') +
        '<button class="btn-text" type="button" data-gc-quit>先不做了</button></div>' +
      K.keysHTML(4).replace('，Enter 下一題', '') + '</div>';
  }
  function log(x) {
    if (x.pick === null || x.pick < 0) return;   // 跳過的不算練習題數，也不收進錯題本
    practice.log(x.pick === x.a, { t: 'gr', k: 'h:' + x.c + ':' + x.r, tag: '文法・' + name(x.c), q: x.q, o: x.o, a: x.a, why: x.why });
  }
  function answer(k) {
    gc.list[gc.i].pick = k;
    gc.i++;
    if (gc.i === gc.main && gc.list.length === gc.main) {
      // 第一輪做完：答錯的（不含「還沒學過」）每個再出一題
      gc.list.forEach(log);
      var again = gc.list.filter(function (x) { return x.pick >= 0 && x.pick !== x.a; }).map(function (x) { return x.c; });
      if (again.length) gc.list = gc.list.concat(make(again, 1, gc.list.slice(-2).map(function (x) { return x.a; })));
    }
    if (gc.i < gc.list.length) { renderQ(); K.focusFirst(gcBox); top(); return; }
    gc.list.slice(gc.main).forEach(log);
    var res = {};
    gc.list.slice(0, gc.main).forEach(function (x) { res[x.c] = x.pick === x.a ? 0 : x.pick < 0 ? 3 : 2; });
    gc.list.slice(gc.main).forEach(function (x) { res[x.c] = x.pick === x.a ? 1 : 2; });
    var bad = gc.list.filter(function (x) { return x.pick !== x.a; }).map(function (x) { return { c: x.c, q: x.q, o: x.o, a: x.a, p: x.pick, why: x.why }; });
    store.set('cs-check', { d: practice.day(), set: gc.set, res: res, bad: bad });
    gc.on = false;
    renderResult();
    top();
    var h = $('.gc-rh', gcBox); if (h) h.focus({ preventScroll: true });
  }
  function buyHTML(c) {
    var p = K.findItem(skuOf(c));
    if (!p) return '';
    if (!VOL[c][6]) return '<a class="btn btn-ghost gc-buy" href="#" data-buy="' + esc(p.sku) + '" target="_blank" rel="noopener noreferrer" aria-label="加 LINE 上架通知：' + esc(c + ' ' + name(c)) + '">上架通知我</a>';
    return '<a class="btn btn-ghost gc-buy" href="#" data-buy="' + esc(p.sku) + '" target="_blank" rel="noopener noreferrer" aria-label="到蝦皮買這一冊：' + esc(c + ' ' + name(c)) + '">買這一冊' + (K.hasPrice(p) ? '<span>' + K.money(K.promoPrice(p.price)) + '</span>' : '') + '</a>';
  }
  function badHTML(r, c) {
    return r.bad.filter(function (b) { return b.c === c; }).map(function (b) {
      return '<div class="gc-bad"><p class="gc-bq" lang="en">' + stem(b.q) + '</p>' +
        '<p class="gc-ba">正解：<b lang="en">' + esc(b.o[b.a]) + '</b>' + (b.p >= 0 ? '　你選：<span lang="en">' + esc(b.o[b.p]) + '</span>' : '') + '</p><p class="gc-bw">' + esc(b.why) + '</p></div>';
    }).join('');
  }
  function itemHTML(r, c) {
    var f = CS_CHECK.free[c], bad = badHTML(r, c);
    return '<li class="gc-item"><div class="gc-main"><p class="gv-top"><span class="gv-code">' + esc(c) + '</span><span class="gv-cat">' + esc(VOL[c][4] || '') + '</span>' + (r.res[c] === 3 ? '<span class="gc-new">還沒學過</span>' : '') + '</p>' +
      '<h4 class="gv-t">' + esc(name(c)) + '</h4><p class="gc-tip">' + esc(CK[c].tip) + '</p>' +
      (bad ? '<details class="gc-det"><summary>' + (r.res[c] === 3 ? '看題目和解析' : '看答錯的題目') + '</summary>' + bad + '</details>' : '') + '</div>' +
      '<div class="gc-acts">' + buyHTML(c) + (f ? '<button class="btn-text" type="button" data-gc-free="' + c + '">先做免費練習</button>' : '') + '</div></li>';
  }
  function renderResult() {
    var r = last();
    if (!r) { renderCheck(); return; }
    var need = group(r.res, 'need'), more = group(r.res, 1), ok = group(r.res, 0), weak = need.concat(more);
    function sec(t, d, list) { return list.length ? '<section class="gc-sec"><h3>' + t + '<span>' + d + '</span></h3><ul class="gc-list">' + list.map(function (c) { return itemHTML(r, c); }).join('') + '</ul></section>' : ''; }
    function box(n, t) { return '<div class="bk-stat"><b>' + n + '</b><span>' + t + '</span></div>'; }
    gcBox.innerHTML =
      '<h3 class="gc-rh" tabindex="-1">' + mdw(r.d) + ' 健檢結果</h3>' +
      '<div class="bk-stats gc-stats">' + box(need.length, '先補') + box(more.length, '再練一下') + box(ok.length, '會了') + '</div>' +
      '<p class="gc-hint">' + (weak.length ? (need.length ? '從「先補」開始，一次補一個就好。' : '觀念大致有了，再練幾題會更穩。') : '這次測的文法都會了，可以換一個範圍再測。') + '每個文法只出一到兩題，是快速檢查，不是成績。</p>' +
      sec('先補', '兩題都錯，或還沒學過', need) + sec('再練一下', '第一題錯，第二題對了', more) +
      (ok.length ? '<section class="gc-sec"><h3>會了</h3><p class="gc-ok">' + ok.map(function (c) { return esc(name(c)); }).join('、') + '</p></section>' : '') +
      '<div class="pe-actions gc-end">' +
        (weak.length ? '<button class="btn btn-solid" type="button" data-gc-plan>排進讀書計畫</button>' : '') +
        '<button class="btn ' + (weak.length ? 'btn-ghost' : 'btn-solid') + '" type="button" data-gc-again>' + (weak.length ? '重新健檢' : '換一個範圍') + '</button>' +
        '<button class="btn btn-ghost" type="button" data-gc-share>傳給家長</button>' +
        '<button class="btn btn-ghost" type="button" data-gc-print>列印結果</button></div>';
    K.bindLinks(gcBox);
  }
  function checkText() {
    var r = last(), need = group(r.res, 'need'), more = group(r.res, 1), ok = group(r.res, 0);
    function nm(l) { return l.map(function (c) { return name(c); }).join('、'); }
    return '【琢學堂】國中文法健檢 ' + md(r.d) +
      '\n先補：' + (need.length ? nm(need) : '沒有') + '\n再練一下：' + (more.length ? nm(more) : '沒有') + '\n會了：' + ok.length + ' 個文法' +
      '\n每個文法只出一到兩題，是快速檢查，不是成績。';
  }
  function checkSheet() {
    var r = last(), need = group(r.res, 'need'), more = group(r.res, 1), ok = group(r.res, 0);
    function rows(l) {
      return l.map(function (c) {
        return '<li><p class="pq-stem"><b>' + esc(c + '　' + name(c)) + '</b>' + (r.res[c] === 3 ? '（還沒學過）' : '') + '</p><p class="gp-tip">' + esc(CK[c].tip) + '</p>' +
          r.bad.filter(function (b) { return b.c === c; }).map(function (b) {
            return '<p class="gp-q"><span lang="en">' + K.sheetBlank(b.q) + '</span>　正解：<b lang="en">' + esc(b.o[b.a]) + '</b></p><p class="gp-w">' + esc(b.why) + '</p>';
          }).join('') + '</li>';
      }).join('');
    }
    return '<div class="ps-page pq">' + K.sheetHead('免費學習單', '國中文法健檢結果', mdw(r.d) + '　每個文法出一到兩題，是快速檢查，不是成績') + '<p class="pw-name">姓名<i></i></p>' +
      (need.length ? '<h2 class="pw-h">先補<small>兩題都錯，或還沒學過</small></h2><ul class="pq-list gp-list">' + rows(need) + '</ul>' : '') +
      (more.length ? '<h2 class="pw-h">再練一下<small>第一題錯，第二題對了</small></h2><ul class="pq-list gp-list">' + rows(more) + '</ul>' : '') +
      (ok.length ? '<h2 class="pw-h">會了</h2><p class="gp-tip">' + ok.map(function (c) { return esc(name(c)); }).join('、') + '</p>' : '') + '</div>';
  }
  gcBox.addEventListener('click', function (e) {
    var t = e.target, b;
    if ((b = t.closest('[data-pick]'))) { answer(+b.getAttribute('data-pick')); return; }
    if (t.closest('[data-gc-skip]')) { answer(-1); return; }
    if (t.closest('[data-gc-back]')) { gc.i--; gc.list[gc.i].pick = null; renderQ(); K.focusFirst(gcBox); return; }
    if (t.closest('[data-gc-quit]')) { renderCheck(); K.focusFirst(gcBox, '[data-gc-start]'); return; }
    if ((b = t.closest('[data-gc-set]'))) {
      gc.set = b.getAttribute('data-gc-set'); K.playPos.set('prep', 'set', gc.set); renderCheck();
      K.focusFirst(gcBox, '[data-gc-set="' + gc.set + '"]'); return;
    }
    if ((b = t.closest('[data-gc-c]'))) {
      var c = b.getAttribute('data-gc-c'), i = gc.mine.indexOf(c);
      if (i >= 0) gc.mine.splice(i, 1); else gc.mine.push(c);
      K.playPos.set('prep', 'mine', gc.mine);
      b.setAttribute('aria-pressed', String(i < 0));
      var sb = $('[data-gc-start]', gcBox), n = gc.mine.length;
      sb.disabled = !n; $('.gc-n', gcBox).textContent = n ? n + ' 題' : '先挑至少一個文法';
      return;
    }
    if (t.closest('[data-gc-start]')) { var s = scope(); if (s.length) { start(s); K.focusFirst(gcBox); } return; }
    if (t.closest('[data-gc-last]')) { renderResult(); top(); return; }
    if (t.closest('[data-gc-again]')) { renderCheck(); top(); K.focusFirst(gcBox, '[data-gc-start]'); return; }
    if (t.closest('[data-gc-plan]')) { form = null; editing = true; setMode('plan'); top(); K.focusFirst(plBox, 'input, button'); return; }
    if (t.closest('[data-gc-share]')) { K.shareLink(site() + '#grammar-check', '國中文法健檢', checkText(), '已複製健檢結果，可以貼到 LINE。'); return; }
    if (t.closest('[data-gc-print]')) { K.printSheet(checkSheet()); return; }
    if ((b = t.closest('[data-gc-free]'))) { var f = CS_CHECK.free[b.getAttribute('data-gc-free')]; K.playTabs.go('tabGrammar'); K.playTabs.level('tabGrammar', f[0], f[1]); }
  });

  /* ==================== 讀書計畫 ==================== */
  var SUBJ = {
    el: ['國語', '數學', '英語', '自然', '社會'],
    jh: ['國文', '英語', '數學', '自然', '歷史', '地理', '公民'],
    sh: ['國文', '英文', '數學', '物理', '化學', '生物', '地科', '歷史', '地理', '公民']
  };
  var MAXDAYS = 28, form = null, editing = false;
  function plan() {
    var p = store.get('cs-plan', null);
    if (!p || !isDay(p.date) || !Array.isArray(p.days)) return null;
    p.days = p.days.filter(function (x) { return x && isDay(x.d) && Array.isArray(x.t); });
    return p.days.length ? p : null;
  }
  function savePlan(p) { store.set('cs-plan', p); }
  function newForm(p) {
    var lv = p && SUBJ[p.lv] ? p.lv : K.myLevel.get() || 'jh';
    var f = { lv: lv, date: p && isDay(p.date) && p.date > practice.day() ? p.date : addDays(practice.day(), 14), off: p ? clean(p.off).slice() : [], g: true, subs: {} };
    SUBJ[lv].forEach(function (n) { f.subs[n] = { on: true, u: 3, w: false }; });
    if (p && p.lv === lv) {
      SUBJ[lv].forEach(function (n) { f.subs[n].on = false; });
      clean(p.subs).forEach(function (s) { if (f.subs[s.n]) f.subs[s.n] = { on: true, u: Math.min(8, Math.max(1, +s.u || 3)), w: !!s.w }; });
    }
    return f;
  }
  // 把每一科拆成一串：讀重點 → 隔天以後寫題目 →（比較弱的科目）再隔兩天以上，把錯的題目再寫一次
  var GAP = [0, 1, 2], STEP = ['讀重點', '寫題目', '錯的題目再寫一次'];
  function chainsOf(f, weak) {
    var on = SUBJ[f.lv].filter(function (n) { return f.subs[n] && f.subs[n].on; });
    on.sort(function (a, b) { return (f.subs[b].w ? 1 : 0) - (f.subs[a].w ? 1 : 0); });
    var out = [], maxU = 0;
    on.forEach(function (n) { maxU = Math.max(maxU, f.subs[n].u); });
    for (var u = 1; u <= maxU; u++) on.forEach(function (n) {
      var s = f.subs[n];
      if (u > s.u) return;
      out.push({ sub: n, steps: (s.w ? [0, 1, 2] : [0, 1]).map(function (k) { return { x: n + '第 ' + u + ' 單元：' + STEP[k], c: n + u, s: k, k: 's', n: n }; }) });
    });
    if (f.g) weak.forEach(function (c, i) {
      out.splice(Math.min(out.length, i * 3), 0, { sub: '文法', steps: [
        { x: '補文法「' + name(c) + '」：看重點和例句', c: c, s: 0, k: 'g', g: c, n: '文法' },
        { x: '補文法「' + name(c) + '」：寫練習題', c: c, s: 1, k: 'g', g: c, n: '文法' }] });
    });
    return out;
  }
  // 平均分到每一天：先放來不及的，再放隔天該寫的題目，最後放新的單元；同一天盡量換科目
  function spread(chains, m) {
    var out = [];
    chains.forEach(function (c, i) { c.i = i; c.next = 0; c.last = -9; });
    function left() { var n = 0; chains.forEach(function (c) { n += c.steps.length - c.next; }); return n; }
    for (var d = 0; d < m; d++) {
      var cap = Math.ceil(left() / (m - d)), today = [], used = {}, moved = {};
      for (;;) {
        var best = null, bs = 1e9;
        chains.forEach(function (c) {
          if (c.next >= c.steps.length || moved[c.i]) return;
          var st = c.steps[c.next];
          if (c.next > 0 && d - c.last < GAP[st.s]) return;
          var need = 1;
          for (var j = c.next + 1; j < c.steps.length; j++) need += GAP[c.steps[j].s];
          var late = m - d <= need;
          if (today.length >= cap && !late) return;
          var score = (late ? -100 : 0) + 10 * (used[c.sub] || 0) + (c.next > 0 ? -5 - Math.min(4, d - c.last) : 0) + c.i * .01;
          if (score < bs) { bs = score; best = c; }
        });
        if (!best) break;
        today.push(best.steps[best.next]); best.next++; best.last = d; moved[best.i] = 1; used[best.sub] = (used[best.sub] || 0) + 1;
      }
      out.push(today);
    }
    // 天數太少、排不完的，接在最後一天
    chains.forEach(function (c) { while (c.next < c.steps.length) { if (!out.length) out.push([]); out[out.length - 1].push(c.steps[c.next++]); } });
    return out;
  }
  function studyDays(date, off, from) {
    var end = addDays(date, -1), s = from, first = addDays(date, -MAXDAYS), ds = [];
    if (s < first) s = first;
    for (var d = s; d < end; d = addDays(d, 1)) if (off.indexOf(wdi(d)) < 0) ds.push(d);
    return { ds: ds, end: end };
  }
  function task(x) { return { x: x.x, c: x.c, s: x.s, k: x.k, g: x.g, n: x.n, ok: 0 }; }
  function finalTasks() { return [{ x: '把錯題和重點再看一次，不讀新的內容', k: 'f', ok: 0 }, { x: '準備好考試用品，早點睡', k: 'f', ok: 0 }]; }
  function lay(chains, date, off, from) {
    var sd = studyDays(date, off, from), days = [];
    if (sd.ds.length) spread(chains, sd.ds.length).forEach(function (t, i) { days.push({ d: sd.ds[i], t: t.map(task) }); });
    var fin = [];
    if (!sd.ds.length) chains.forEach(function (c) { c.steps.forEach(function (s) { fin.push(task(s)); }); });
    if (sd.end >= from) days.push({ d: sd.end, t: fin.concat(finalTasks()) });
    return days;
  }
  function weakAll() { return weakOf(last()); }
  function weakNow() { return weakAll().slice(0, 6); }   // 一次最多排 6 個，不然一天的量會太多
  function makePlan(f) {
    var subs = SUBJ[f.lv].filter(function (n) { return f.subs[n].on; }).map(function (n) { return { n: n, u: f.subs[n].u, w: f.subs[n].w ? 1 : 0 }; });
    return { v: 1, lv: f.lv, date: f.date, off: f.off.slice(), subs: subs, made: practice.day(), days: lay(chainsOf(f, f.lv === 'jh' ? weakNow() : []), f.date, f.off, practice.day()) };
  }
  // 沒做完的：從今天起，把還沒打勾的重新平均分到剩下的日子（做完的留在原本那一天）
  function replan(p) {
    var t = practice.day(), by = {}, order = [];
    p.days.forEach(function (x) { x.t.forEach(function (k) { if (k.ok || k.k === 'f') return; if (!by[k.c]) { by[k.c] = { sub: k.n, steps: [] }; order.push(k.c); } by[k.c].steps.push(k); }); });
    order.forEach(function (c) { by[c].steps.sort(function (a, b) { return a.s - b.s; }); });
    var keep = p.days.map(function (x) { return { d: x.d, t: x.t.filter(function (k) { return k.ok; }) }; }).filter(function (x) { return x.t.length; });
    lay(order.map(function (c) { return by[c]; }), p.date, clean(p.off), t).forEach(function (x) {
      var same = keep.filter(function (y) { return y.d === x.d; })[0];
      var doneF = same ? same.t.filter(function (k) { return k.k === 'f'; }).map(function (k) { return k.x; }) : [];
      var add = x.t.filter(function (k) { return doneF.indexOf(k.x) < 0; });
      if (same) same.t = same.t.concat(add); else keep.push({ d: x.d, t: add });
    });
    keep.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    p.days = keep;
    return p;
  }
  function count(p) { var n = 0, k = 0; p.days.forEach(function (x) { x.t.forEach(function (t) { n++; if (t.ok) k++; }); }); return { n: n, ok: k }; }
  function summary(f) {
    var t = practice.day();
    if (!isDay(f.date) || f.date <= t) return { bad: '考試日期要選明天以後。' };
    if (!SUBJ[f.lv].some(function (n) { return f.subs[n].on; })) return { bad: '至少選一科。' };
    var p = makePlan(f), n = 0, max = 0, days = 0;
    p.days.forEach(function (x) { var c = x.t.filter(function (k) { return k.k !== 'f'; }).length; n += c; if (c) days++; if (c > max) max = c; });
    var st = p.days[0] ? p.days[0].d : t, txt = '共 ' + n + ' 項，分在 ' + days + ' 天，一天最多 ' + max + ' 項。';
    if (st > t) txt += '離考試還很久，從 ' + mdw(st) + ' 開始就好。';
    if (max > 6) txt += '一天的量偏多，可以把單元數調少，或少休息一天。';
    return { txt: txt };
  }
  function renderForm() {
    if (!form) form = newForm(plan());
    var f = form, weak = f.lv === 'jh' ? weakNow() : [], sm = summary(f), n = isDay(f.date) ? diff(practice.day(), f.date) : 0;
    plBox.innerHTML =
      '<p class="panel-intro">填考試日期和範圍，幫你排好每天讀什麼：先讀重點，隔天以後才寫題目，比較弱的科目多練一次，考前一天只複習。</p>' +
      '<div class="lv-row"><div class="set"><span class="set-k" aria-hidden="true">程度</span><div class="seg" role="group" aria-label="選擇程度">' +
        ['el', 'jh', 'sh'].map(function (k) { return '<button type="button" data-dp-lv="' + k + '" aria-pressed="' + (k === f.lv) + '">' + esc(K.lvLabel(k)) + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="dp-f"><label class="dp-l" for="dpDate">考試第一天</label><div class="dp-date"><input type="date" id="dpDate" value="' + esc(f.date) + '" min="' + addDays(practice.day(), 1) + '" /><span id="dpLeft">' + (n > 0 ? '還有 ' + n + ' 天' : '') + '</span></div></div>' +
      '<div class="dp-f"><p class="dp-l" id="dpSubL">科目和範圍<span>幾個單元（課、章）；不考的點一下科目取消</span></p><ul class="dp-subs" aria-labelledby="dpSubL">' +
        SUBJ[f.lv].map(function (nm) {
          var s = f.subs[nm];
          return '<li class="' + (s.on ? '' : 'is-off') + '" data-dp-n="' + nm + '"><button class="chip" type="button" data-dp-on aria-pressed="' + s.on + '">' + nm + '</button>' +
            '<div class="dp-step"' + (s.on ? '' : ' hidden') + '><button type="button" data-dp-u="-1" aria-label="' + nm + '少一個單元"' + (s.u <= 1 ? ' disabled' : '') + '>−</button><output aria-live="polite">' + s.u + '</output><button type="button" data-dp-u="1" aria-label="' + nm + '多一個單元"' + (s.u >= 8 ? ' disabled' : '') + '>＋</button></div>' +
            '<label class="fc-filter"' + (s.on ? '' : ' hidden') + '><input type="checkbox" data-dp-w' + (s.w ? ' checked' : '') + ' /><span>比較弱</span></label></li>';
        }).join('') + '</ul></div>' +
      '<div class="dp-f"><p class="dp-l" id="dpOffL">哪幾天不排<span>例如要補習的日子</span></p><div class="dp-off" role="group" aria-labelledby="dpOffL">' +
        [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<button class="chip" type="button" data-dp-off="' + d + '" aria-label="星期' + WD[d] + '不排" aria-pressed="' + (f.off.indexOf(d) >= 0) + '">' + WD[d] + '</button>'; }).join('') + '</div></div>' +
      (weak.length ? '<div class="dp-f"><label class="fc-filter dp-g"><input type="checkbox" data-dp-g' + (f.g ? ' checked' : '') + ' /><span>把健檢要加強的文法排進去：' + weak.map(function (c) { return esc(name(c)); }).join('、') + (weakAll().length > weak.length ? '（先排 ' + weak.length + ' 個，補完再測一次）' : '') + '</span></label></div>' : '') +
      '<p class="dp-sum" id="dpSum" role="status">' + esc(sm.txt || sm.bad) + '</p>' +
      '<div class="pe-actions dp-go"><button class="btn btn-solid" type="button" data-dp-make' + (sm.bad ? ' disabled' : '') + '>排出計畫</button>' + (plan() ? '<button class="btn btn-ghost" type="button" data-dp-cancel>回到原本的計畫</button>' : '') + '</div>';
  }
  function refresh() {
    var sm = summary(form), s = $('#dpSum', plBox), b = $('[data-dp-make]', plBox);
    if (s) s.textContent = sm.txt || sm.bad;
    if (b) b.disabled = !!sm.bad;
    var n = isDay(form.date) ? diff(practice.day(), form.date) : 0, l = $('#dpLeft', plBox);
    if (l) l.textContent = n > 0 ? '還有 ' + n + ' 天' : '';
  }
  function taskHTML(t, di, ti) {
    var link = '';
    if (t.g && VOL[t.g]) link = t.s === 1 && CS_CHECK.free[t.g] ? '<button class="btn-text" type="button" data-dp-free="' + esc(t.g) + '">免費練習</button>'
      : VOL[t.g][6] ? '<a class="btn-text" href="#" data-buy="' + esc(skuOf(t.g)) + '" target="_blank" rel="noopener noreferrer" aria-label="到蝦皮看 ' + esc(t.g + ' ' + name(t.g)) + '">' + esc(t.g) + ' 這一冊</a>' : '';
    return '<li><label class="dp-t"><input type="checkbox" data-dp-ok="' + di + ':' + ti + '"' + (t.ok ? ' checked' : '') + ' /><span>' + esc(t.x) + '</span></label>' + link + '</li>';
  }
  function progHTML(p) {
    var c = count(p);
    return '<div class="meter-label"><span>完成</span><span class="mono">' + c.ok + ' / ' + c.n + '</span></div><div class="meter-track"><div class="meter-fill" style="width:' + (c.n ? Math.round(c.ok / c.n * 100) : 0) + '%"></div></div>';
  }
  function renderPlan() {
    var p = plan();
    if (editing || !p) { renderForm(); return; }
    var t = practice.day(), left = diff(t, p.date), c = count(p);
    if (left < 0) {
      plBox.innerHTML = '<div class="play-end"><p class="pe-msg">這次的考試結束了，計畫完成 ' + c.ok + ' / ' + c.n + ' 項。</p><div class="pe-actions"><button class="btn btn-solid" type="button" data-dp-new>排下一次的計畫</button></div></div>';
      return;
    }
    var miss = 0, ti = -1, next = null;
    p.days.forEach(function (x, i) {
      if (x.d < t) miss += x.t.filter(function (k) { return !k.ok && k.k !== 'f'; }).length;
      if (x.d === t) ti = i;
      if (x.d > t && !next) next = x;
    });
    var today = left === 0 ? '<p class="dp-rest">今天考試，加油！</p>'
      : ti >= 0 ? '<ul class="dp-ts">' + p.days[ti].t.map(function (k, j) { return taskHTML(k, ti, j); }).join('') + '</ul>'
      : '<p class="dp-rest">' + (next ? (c.ok || p.days[0].d < t ? '今天不用讀，' : '還不用開始，') + '下一次是 ' + mdw(next.d) + '。' : '今天沒有排進度。') + '</p>';
    plBox.innerHTML =
      '<div class="dp-top"><div><p class="dp-ex">考試 ' + mdw(p.date) + '</p><p class="dp-cd">' + (left ? '還有 <b>' + left + '</b> 天' : '就是今天') + '</p></div><div class="dp-prog" id="dpProg">' + progHTML(p) + '</div></div>' +
      (miss && left > 0 ? '<div class="rv-bar dp-miss"><div class="rv-txt"><p class="rv-k">前幾天有 <b>' + miss + '</b> 項還沒做</p><p class="rv-d">可以平均分到剩下的日子，不用一次補完。</p></div><button class="btn btn-solid" type="button" data-dp-re>重新分配</button></div>' : '') +
      '<section class="dp-day is-today"><h3>今天<span>' + mdw(t) + '</span></h3>' + today + '</section>' +
      '<details class="dp-all"><summary>看整份計畫</summary><ol>' + p.days.map(function (x, i) {
        return '<li class="' + (x.d < t ? 'is-past' : x.d === t ? 'is-now' : '') + '"><p class="dp-d">' + mdw(x.d) + (x.d === t ? '<span>今天</span>' : '') + '</p><ul class="dp-ts">' + x.t.map(function (k, j) { return taskHTML(k, i, j); }).join('') + '</ul></li>';
      }).join('') + '</ol></details>' +
      '<div class="pe-actions dp-end"><button class="btn btn-ghost" type="button" data-dp-print>列印計畫（A4，可存 PDF）</button><button class="btn btn-ghost" type="button" data-dp-edit>改範圍重排</button></div>' +
      '<p class="gc-src">計畫只存在這台裝置。要在別的地方看，可以先列印或存成 PDF。</p>';
    K.bindLinks(plBox);
  }
  function planSheet(p) {
    return '<div class="ps-page pq">' + K.sheetHead('免費學習單', '段考讀書計畫', '考試 ' + mdw(p.date) + '，做完打勾') + '<p class="pw-name">姓名<i></i></p>' +
      '<table class="dpp"><thead><tr><th>日期</th><th>要做的事</th></tr></thead><tbody>' + p.days.map(function (x) {
        return '<tr><td>' + mdw(x.d) + '</td><td>' + x.t.map(function (k) { return '<span class="dpp-t"><i>' + (k.ok ? '✓' : '') + '</i>' + esc(k.x) + '</span>'; }).join('') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  plBox.addEventListener('click', function (e) {
    var t = e.target, b, li;
    if ((b = t.closest('[data-dp-lv]'))) {
      var lv = b.getAttribute('data-dp-lv');
      if (lv === form.lv) return;
      K.myLevel.set(lv);
      var keep = form; form = newForm(null); form.lv = lv; form.date = keep.date; form.off = keep.off; form.subs = {};
      SUBJ[lv].forEach(function (n) { form.subs[n] = keep.subs[n] || { on: true, u: 3, w: false }; });
      renderForm(); K.focusFirst(plBox, '[data-dp-lv="' + lv + '"]'); return;
    }
    li = t.closest('[data-dp-n]');
    if (li && (t.closest('[data-dp-on]') || t.closest('[data-dp-u]'))) {
      var nm = li.getAttribute('data-dp-n'), s = form.subs[nm], u = t.closest('[data-dp-u]');
      if (u) s.u = Math.min(8, Math.max(1, s.u + (+u.getAttribute('data-dp-u')))); else s.on = !s.on;
      li.classList.toggle('is-off', !s.on);
      $('[data-dp-on]', li).setAttribute('aria-pressed', String(s.on));
      $('.dp-step', li).hidden = !s.on; $('.fc-filter', li).hidden = !s.on;
      $('output', li).textContent = s.u;
      $('[data-dp-u="-1"]', li).disabled = s.u <= 1; $('[data-dp-u="1"]', li).disabled = s.u >= 8;
      refresh(); return;
    }
    if ((b = t.closest('[data-dp-off]'))) {
      var d = +b.getAttribute('data-dp-off'), i = form.off.indexOf(d);
      if (i >= 0) form.off.splice(i, 1); else if (form.off.length < 6) form.off.push(d); else { K.toast('至少留一天讀書。'); return; }
      b.setAttribute('aria-pressed', String(i < 0)); refresh(); return;
    }
    if (t.closest('[data-dp-make]')) {
      if (summary(form).bad) return;
      savePlan(makePlan(form)); editing = false; form = null; renderPlan(); top();
      K.focusFirst(plBox, '[data-dp-ok], [data-dp-print]'); return;
    }
    if (t.closest('[data-dp-cancel]')) { editing = false; form = null; renderPlan(); return; }
    if (t.closest('[data-dp-new]')) { editing = true; form = newForm(null); renderPlan(); K.focusFirst(plBox, 'button, input'); return; }
    if (t.closest('[data-dp-edit]')) { editing = true; form = null; renderPlan(); top(); K.focusFirst(plBox, 'button, input'); return; }
    if (t.closest('[data-dp-re]')) { var p = plan(); if (p) { savePlan(replan(p)); renderPlan(); K.toast('重新分配好了。'); K.focusFirst(plBox, '[data-dp-ok]'); } return; }
    if (t.closest('[data-dp-print]')) { var q = plan(); if (q) K.printSheet(planSheet(q)); return; }
    if ((b = t.closest('[data-dp-free]'))) { var f = CS_CHECK.free[b.getAttribute('data-dp-free')]; K.playTabs.go('tabGrammar'); K.playTabs.level('tabGrammar', f[0], f[1]); }
  });
  plBox.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'dpDate') { form.date = t.value; refresh(); return; }
    if (t.hasAttribute('data-dp-w')) { form.subs[t.closest('[data-dp-n]').getAttribute('data-dp-n')].w = t.checked; refresh(); return; }
    if (t.hasAttribute('data-dp-g')) { form.g = t.checked; refresh(); return; }
    if (t.hasAttribute('data-dp-ok')) {
      var p = plan(), k = t.getAttribute('data-dp-ok').split(':');
      if (!p || !p.days[+k[0]] || !p.days[+k[0]].t[+k[1]]) return;
      p.days[+k[0]].t[+k[1]].ok = t.checked ? 1 : 0;
      savePlan(p);
      $$('[data-dp-ok="' + t.getAttribute('data-dp-ok') + '"]', plBox).forEach(function (x) { x.checked = t.checked; });   // 「今天」和「整份計畫」是同一項
      $('#dpProg', plBox).innerHTML = progHTML(p);
      var c = count(p); if (c.ok === c.n) K.toast('整份計畫都完成了！');
    }
  });

  /* ==================== 一週練習紀錄（錯題本裡，傳給家長或列印） ==================== */
  var TN = { vc: '單字', ls: '聽音辨字', cz: '克漏字', gr: '文法', tr: '中譯英', chi: '國文', eng: '英語', math: '數學', sci: '自然', his: '歷史', geo: '地理', civ: '公民' };
  function weekData() {
    var w = practice.week(), days = 0, n = 0, from = w[0].d, tl = practice.tally(), types = [], an = 0, ak = 0;
    w.forEach(function (x) { n += x.n; if (x.n) days++; });
    Object.keys(TN).forEach(function (k) { var c = tl[k]; if (c && c[0]) { types.push([TN[k], c[0], c[1]]); an += c[0]; ak += c[1]; } });
    var tags = {};
    practice.book().forEach(function (e) { if (e.d >= from && e.tag) tags[e.tag] = (tags[e.tag] || 0) + 1; });
    var weak = Object.keys(tags).sort(function (a, b) { return tags[b] - tags[a]; }).slice(0, 3).map(function (t) { return [t.replace(/^會考加練・/, ''), tags[t]]; });
    return { from: from, to: w[6].d, days: days, n: n, types: types, an: an, ak: ak, weak: weak, due: practice.due().length, book: practice.book().length, week: w };
  }
  function pct(a, b) { return Math.round(a / b * 100) + '%'; }
  function weekText() {
    var x = weekData();
    return '【琢學堂】一週練習紀錄 ' + md(x.from) + '～' + md(x.to) +
      '\n練了 ' + x.days + ' 天，共 ' + x.n + ' 題' + (x.an ? '，答對率 ' + pct(x.ak, x.an) : '') +
      (x.types.length ? '\n' + x.types.map(function (t) { return t[0] + ' ' + t[1] + ' 題（對 ' + t[2] + '）'; }).join('、') : '') +
      (x.weak.length ? '\n這週比較常錯：' + x.weak.map(function (t) { return t[0]; }).join('、') : '') +
      (x.due ? '\n今天要複習：' + x.due + ' 題' : '');
  }
  function weekSheet() {
    var x = weekData();
    return '<div class="ps-page pq">' + K.sheetHead('練習紀錄', '一週練習紀錄', mdw(x.from) + '～' + mdw(x.to)) + '<p class="pw-name">姓名<i></i></p>' +
      '<h2 class="pw-h">這七天</h2><table class="dpp wkp"><thead><tr>' + x.week.map(function (d) { return '<th>' + mdw(d.d) + '</th>'; }).join('') + '<th>合計</th></tr></thead><tbody><tr>' +
        x.week.map(function (d) { return '<td>' + (d.n ? d.n + ' 題' : '－') + '</td>'; }).join('') + '<td><b>' + x.n + ' 題</b></td></tr></tbody></table>' +
      (x.types.length ? '<h2 class="pw-h">各項練習</h2><table class="dpp"><thead><tr><th>項目</th><th>題數</th><th>答對</th><th>答對率</th></tr></thead><tbody>' +
        x.types.map(function (t) { return '<tr><td>' + t[0] + '</td><td>' + t[1] + '</td><td>' + t[2] + '</td><td>' + pct(t[2], t[1]) + '</td></tr>'; }).join('') + '</tbody></table>' : '') +
      (x.weak.length ? '<h2 class="pw-h">這週比較常錯</h2><ul class="pq-list">' + x.weak.map(function (t) { return '<li>' + esc(t[0]) + '（錯題本裡有 ' + t[1] + ' 題）</li>'; }).join('') + '</ul>' : '') +
      '<h2 class="pw-h">家長的話</h2><i class="pq-write"></i><i class="pq-write"></i><i class="pq-write"></i></div>';
  }
  K.api.week = function (k) {
    if (k === 'print') K.printSheet(weekSheet());
    else K.shareLink(site(), '一週練習紀錄', weekText(), '已複製一週練習紀錄，可以貼到 LINE。');
  };

  /* ==================== 計算紙（會考加練：數學、自然） ==================== */
  (function () {
    var box = $('#sjPad');
    if (!box || !window.PointerEvent) return;
    var open = false, key = '', cv = null, cx = null, lines = [], cur = null, erase = false;
    var IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.2-4.6L16.4 4.2a1.7 1.7 0 0 1 2.4 0l1 1a1.7 1.7 0 0 1 0 2.4L8.6 18.8 4 20z"/></svg>';
    function draw() {
      if (!cx) return;
      var r = window.devicePixelRatio || 1;
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.scale(r, r);
      cx.lineCap = 'round'; cx.lineJoin = 'round';
      lines.forEach(line);
    }
    function line(l) {
      cx.globalCompositeOperation = l.e ? 'destination-out' : 'source-over';
      cx.strokeStyle = '#161616'; cx.lineWidth = l.e ? 22 : 2.2;
      cx.beginPath(); cx.moveTo(l.p[0][0], l.p[0][1]);
      if (l.p.length === 1) cx.lineTo(l.p[0][0] + .1, l.p[0][1]);
      for (var i = 1; i < l.p.length; i++) cx.lineTo(l.p[i][0], l.p[i][1]);
      cx.stroke();
      cx.globalCompositeOperation = 'source-over';
    }
    function size() {
      if (!cv || !cv.clientWidth) return;
      var r = window.devicePixelRatio || 1;
      cv.width = Math.round(cv.clientWidth * r); cv.height = Math.round(cv.clientHeight * r);
      draw();
    }
    function tools() {
      $$('[data-pad]', box).forEach(function (b) {
        var k = b.getAttribute('data-pad');
        if (k === 'pen') b.setAttribute('aria-pressed', String(!erase));
        if (k === 'era') b.setAttribute('aria-pressed', String(erase));
        if (k === 'undo' || k === 'clear') b.disabled = !lines.length;
      });
    }
    function render() {
      box.innerHTML = '<button class="btn btn-ghost pad-t" type="button" data-pad="toggle" aria-expanded="' + open + '">' + IC + (open ? '收起計算紙' : '打開計算紙') + '</button>' +
        (open ? '<div class="pad-box"><div class="pad-bar"><div class="seg" role="group" aria-label="筆或橡皮擦"><button type="button" data-pad="pen" aria-pressed="true">筆</button><button type="button" data-pad="era" aria-pressed="false">橡皮擦</button></div>' +
          '<button class="btn-text" type="button" data-pad="undo">復原</button><button class="btn-text" type="button" data-pad="clear">清空</button></div><canvas class="pad-cv" role="img" aria-label="計算紙，可以用手指、觸控筆或滑鼠寫"></canvas></div>' : '');
      cv = $('canvas', box); cx = cv ? cv.getContext('2d') : null;
      if (cv) {
        cv.addEventListener('pointerdown', function (e) {
          if (e.button) return;
          e.preventDefault();
          try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
          cur = { id: e.pointerId, e: erase, p: [pt(e)] }; lines.push(cur); line(cur); tools();
        });
        cv.addEventListener('pointermove', function (e) {
          if (!cur || e.pointerId !== cur.id) return;
          var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
          (ev.length ? ev : [e]).forEach(function (x) { cur.p.push(pt(x)); });
          draw();
        });
        ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function (e) { if (cur && e.pointerId === cur.id) cur = null; }); });
        size();
      }
      tools();
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pad]');
      if (!b) return;
      var k = b.getAttribute('data-pad');
      if (k === 'toggle') { open = !open; erase = false; render(); K.focusFirst(box, '[data-pad="toggle"]'); if (open) K.drawerReveal($('.pad-box', box)); return; }
      if (k === 'pen') erase = false;
      if (k === 'era') erase = true;
      if (k === 'undo') lines.pop();
      if (k === 'clear') lines = [];
      if (k === 'undo' || k === 'clear') { draw(); if (!lines.length) K.focusFirst(box, '[data-pad="pen"]'); }
      tools();
    });
    window.addEventListener('resize', size);
    // 會考加練換題時會通知這裡：換題就換一張新的計算紙；同一題作答後還看得到剛剛的算式
    K.api.pad = function (subj, q) {
      var on = subj === 'math' || subj === 'sci';
      if (!on || q === null) { box.hidden = true; return; }
      box.hidden = false;
      if (q !== key) { key = q; lines = []; render(); } else size();
    };
  })();

  setMode(mode, true);
}
