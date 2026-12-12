/* Technical English — service worker. Cache prefix te- (scoped; never touch other apps' caches). */
const CACHE = 'te-v24';
const AC = 'te-audio';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=24',
  './app.js?v=24',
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
  './content/u1draw.js?v=24',
  './content/u14poly.js',
  './content/u2design.js',
  './content/u7acc.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(url => new Request(url, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('te-') && k !== CACHE && k !== AC).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
async function audioResponse(request) {
  const cache = await caches.open(AC);
  const key = new URL(request.url).origin + new URL(request.url).pathname;
  const saved = await cache.match(key);
  const range = request.headers.get('Range');
  if (!saved) {
    const response = await fetch(request);
    if (response.status === 200) { try { await cache.put(key, response.clone()); } catch (_) {} }
    return response;
  }
  if (!range) return saved;
  const m = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!m || (!m[1] && !m[2])) return fetch(request);
  const bytes = await saved.arrayBuffer(), n = bytes.byteLength;
  const start = m[1] ? +m[1] : Math.max(0, n - +m[2]);
  const end = Math.min(n - 1, m[1] && m[2] ? +m[2] : n - 1);
  if (start >= n || end < start) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + n}});
  return new Response(bytes.slice(start, end + 1), {status: 206, headers: {
    'Content-Range': `bytes ${start}-${end}/${n}`,
    'Content-Length': String(end - start + 1),
    'Accept-Ranges': 'bytes',
    'Content-Type': 'audio/mpeg'
  }});
}
self.addEventListener('fetch', e => {
  const request = e.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('/switch.json')) {
    e.respondWith(fetch(request).catch(() => caches.match(request)));
  } else if (/\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    e.respondWith(audioResponse(request).catch(() => fetch(request)));
  } else if (request.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(async cache => (await cache.match('./index.html')) || fetch(request)));
  } else {
    e.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
