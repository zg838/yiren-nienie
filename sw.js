// 异人捏捏所 · 离线缓存 Service Worker
const CACHE = 'nienai-v1';
const CORE = ['./index.html', './three.min.js', './voice_data.js', './manifest.json', './cover.png', './icon-192.png', './icon-512.png', './audio/nienie_jingle.mp3'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.status === 200 && new URL(req.url).origin === location.origin) {
        const cp = res.clone();
        caches.open(CACHE).then((c) => c.put(req, cp));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
