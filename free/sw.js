/* 免費學習館的離線備份（只管 /free/）：有網路一定拿最新的網頁，沒有網路才用上次存的那一份。
   題目檔的網址有版本號，存過就直接用；換新題目時網址會變，舊的那一份會刪掉。 */
var BOX = 'cs-free-1', PAGE = '/free/', FILES = ['/play.js?v=97cf6a7f5d', '/apple-touch-icon.png', '/free/manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(BOX).then(function (c) { return c.addAll([PAGE].concat(FILES)); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('cs-free-') === 0 && k !== BOX; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return caches.open(BOX); }).then(function (c) {
    return c.keys().then(function (rs) { return Promise.all(rs.filter(function (r) { var u = new URL(r.url); return u.pathname === '/play.js' && FILES.indexOf(u.pathname + u.search) < 0; }).map(function (r) { return c.delete(r); })); });
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    if (u.pathname !== PAGE) return;
    e.respondWith(fetch(r).then(function (x) {
      if (x.ok) { var y = x.clone(); caches.open(BOX).then(function (c) { c.put(PAGE, y); }); }
      return x;
    }).catch(function () { return caches.match(PAGE).then(function (x) { return x || Response.error(); }); }));
    return;
  }
  if (u.pathname === '/play.js') e.respondWith(caches.match(r).then(function (x) {
    return x || fetch(r).then(function (y) { if (y.ok) { var z = y.clone(); caches.open(BOX).then(function (c) { c.put(r, z); }); } return y; });
  }));
  else if (FILES.indexOf(u.pathname) >= 0) e.respondWith(fetch(r).catch(function () { return caches.match(r); }));
});
