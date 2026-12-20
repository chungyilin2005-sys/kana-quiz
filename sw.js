// 離線用的 Service Worker（2026-12-20 改成「混合型」）。
// - 開啟頁面：先連網拿最新版並更新快取，沒網路才用快取，所以改版後下次打開就是新版。
// - 本工具自己的檔案（ASSETS 清單）：先讀快取，沒有才連網。
// - 其他請求（同網域的 /tools.json、/shared/nuw.js，以及廣告、統計等外部網址）一律不攔截、不存。
// 改完檔案跑 `node tools/build-sw.mjs`，ASSETS 與 VERSION 才會更新。

// ==== 以下由 tools/build-sw.mjs 產生，請勿手改 ====
const VERSION = '32f0628dc6';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'css/style.css',
  'js/app.js',
  'js/motivation.js',
  'js/quiz.js',
  'js/srs.js',
  'js/storage.js',
  'js/tts.js',
  'js/words.js',
  'js/write.js',
  'data/kana-data.json',
  'data/words.json',
  'strokes/03042.svg',
  'strokes/03044.svg',
  'strokes/03046.svg',
  'strokes/03048.svg',
  'strokes/0304a.svg',
  'strokes/0304b.svg',
  'strokes/0304c.svg',
  'strokes/0304d.svg',
  'strokes/0304e.svg',
  'strokes/0304f.svg',
  'strokes/03050.svg',
  'strokes/03051.svg',
  'strokes/03052.svg',
  'strokes/03053.svg',
  'strokes/03054.svg',
  'strokes/03055.svg',
  'strokes/03056.svg',
  'strokes/03057.svg',
  'strokes/03058.svg',
  'strokes/03059.svg',
  'strokes/0305a.svg',
  'strokes/0305b.svg',
  'strokes/0305c.svg',
  'strokes/0305d.svg',
  'strokes/0305e.svg',
  'strokes/0305f.svg',
  'strokes/03060.svg',
  'strokes/03061.svg',
  'strokes/03062.svg',
  'strokes/03064.svg',
  'strokes/03065.svg',
  'strokes/03066.svg',
  'strokes/03067.svg',
  'strokes/03068.svg',
  'strokes/03069.svg',
  'strokes/0306a.svg',
  'strokes/0306b.svg',
  'strokes/0306c.svg',
  'strokes/0306d.svg',
  'strokes/0306e.svg',
  'strokes/0306f.svg',
  'strokes/03070.svg',
  'strokes/03071.svg',
  'strokes/03072.svg',
  'strokes/03073.svg',
  'strokes/03074.svg',
  'strokes/03075.svg',
  'strokes/03076.svg',
  'strokes/03077.svg',
  'strokes/03078.svg',
  'strokes/03079.svg',
  'strokes/0307a.svg',
  'strokes/0307b.svg',
  'strokes/0307c.svg',
  'strokes/0307d.svg',
  'strokes/0307e.svg',
  'strokes/0307f.svg',
  'strokes/03080.svg',
  'strokes/03081.svg',
  'strokes/03082.svg',
  'strokes/03084.svg',
  'strokes/03086.svg',
  'strokes/03088.svg',
  'strokes/03089.svg',
  'strokes/0308a.svg',
  'strokes/0308b.svg',
  'strokes/0308c.svg',
  'strokes/0308d.svg',
  'strokes/0308f.svg',
  'strokes/03092.svg',
  'strokes/03093.svg',
  'strokes/030a2.svg',
  'strokes/030a4.svg',
  'strokes/030a6.svg',
  'strokes/030a8.svg',
  'strokes/030aa.svg',
  'strokes/030ab.svg',
  'strokes/030ac.svg',
  'strokes/030ad.svg',
  'strokes/030ae.svg',
  'strokes/030af.svg',
  'strokes/030b0.svg',
  'strokes/030b1.svg',
  'strokes/030b2.svg',
  'strokes/030b3.svg',
  'strokes/030b4.svg',
  'strokes/030b5.svg',
  'strokes/030b6.svg',
  'strokes/030b7.svg',
  'strokes/030b8.svg',
  'strokes/030b9.svg',
  'strokes/030ba.svg',
  'strokes/030bb.svg',
  'strokes/030bc.svg',
  'strokes/030bd.svg',
  'strokes/030be.svg',
  'strokes/030bf.svg',
  'strokes/030c0.svg',
  'strokes/030c1.svg',
  'strokes/030c2.svg',
  'strokes/030c4.svg',
  'strokes/030c5.svg',
  'strokes/030c6.svg',
  'strokes/030c7.svg',
  'strokes/030c8.svg',
  'strokes/030c9.svg',
  'strokes/030ca.svg',
  'strokes/030cb.svg',
  'strokes/030cc.svg',
  'strokes/030cd.svg',
  'strokes/030ce.svg',
  'strokes/030cf.svg',
  'strokes/030d0.svg',
  'strokes/030d1.svg',
  'strokes/030d2.svg',
  'strokes/030d3.svg',
  'strokes/030d4.svg',
  'strokes/030d5.svg',
  'strokes/030d6.svg',
  'strokes/030d7.svg',
  'strokes/030d8.svg',
  'strokes/030d9.svg',
  'strokes/030da.svg',
  'strokes/030db.svg',
  'strokes/030dc.svg',
  'strokes/030dd.svg',
  'strokes/030de.svg',
  'strokes/030df.svg',
  'strokes/030e0.svg',
  'strokes/030e1.svg',
  'strokes/030e2.svg',
  'strokes/030e4.svg',
  'strokes/030e6.svg',
  'strokes/030e8.svg',
  'strokes/030e9.svg',
  'strokes/030ea.svg',
  'strokes/030eb.svg',
  'strokes/030ec.svg',
  'strokes/030ed.svg',
  'strokes/030ef.svg',
  'strokes/030f2.svg',
  'strokes/030f3.svg',
];
// ==== 產生區結束 ====

const CACHE = `kana-quiz-${VERSION}`;
const FONT_CACHE = 'kana-quiz-fonts';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('kana-quiz-') && k !== CACHE && k !== FONT_CACHE)
          .map((k) => caches.delete(k)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google 字型：先給快取，背景再更新
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(fontStaleWhileRevalidate(event));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // 開啟頁面（含 #today 等）：先連網拿最新版，成功就更新快取；沒網路才用快取的首頁
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./', copy));
          }
          return res;
        })
        .catch(() => caches.match('./', { cacheName: CACHE }).then((hit) => hit || Response.error())),
    );
    return;
  }

  // 只處理本工具自己的檔案，其他同網域檔案照一般方式連網、不存快取
  const rel = url.pathname.slice(new URL(self.registration.scope).pathname.length);
  if (!OWN.has(rel)) return;
  event.respondWith(
    caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then((hit) => hit || fetch(req)),
  );
});

const OWN = new Set(ASSETS.map((a) => (a === './' ? '' : a)));

async function fontStaleWhileRevalidate(event) {
  const cache = await caches.open(FONT_CACHE);
  const hit = await cache.match(event.request);
  const net = fetch(event.request)
    .then((res) => {
      if (res.ok || res.type === 'opaque') cache.put(event.request, res.clone());
      return res;
    })
    .catch(() => hit);
  if (hit) {
    event.waitUntil(net);
    return hit;
  }
  return net;
}
