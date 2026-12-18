/* MOKIA Snake service worker: cache-first for the app's own files only. */
const CACHE_PREFIX = `mokia-snake:${self.registration.scope}:`;
const CACHE = `${CACHE_PREFIX}v5`;
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-maskable.svg',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {                               // app shell: network first, cached copy offline
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok && !res.redirected && (res.headers.get('content-type') || '').includes('text/html')) {
          await cache.put('./index.html', res.clone());
        }
        return res;
      } catch {
        return await cache.match('./index.html') || Response.error();
      }
    })());
    return;
  }
  url.search = '';
  if (!ASSETS.some(path => new URL(path, self.registration.scope).href === url.href)) return;
  e.respondWith(caches.open(CACHE).then(cache => cache.match(req, { ignoreSearch: true })).then(hit => hit || fetch(req)));
});
