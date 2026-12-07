/* Technical English — service worker. Cache prefix te- (scoped; never touch other apps' caches). */
const CACHE = 'te-v23';
const AC = 'te-audio';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './content/u30.js',
  './content/u31.js',
  './content/u32.js',
  './content/u16.js',
  './content/u15.js',
  './content/u4.js',
  './content/u28.js',
  './content/u17.js',
  './content/u27.js',
  './content/u5loc.js',
  './content/u10.js',
  './content/u12.js',
  './content/u13.js',
  './content/u3.js',
  './content/u5mat.js',
  './content/u26.js',
  './content/u6circ.js',
  './content/u1draw.js',
  './content/u14poly.js',
  './content/u2design.js',
  './content/u7acc.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('te-') && k !== CACHE && k !== AC).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin !== location.origin) return;
  // switch.json is always network-first (owner kill switch must be fresh)
  if (url.pathname.endsWith('/switch.json')) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  // audio: cache-first from the persistent te-audio cache
  if (/\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(AC).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      const f = await fetch(e.request);
      if (f.ok) { try { await c.put(e.request, f.clone()); } catch (err) {} }
      return f;
    }));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
