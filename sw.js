// First Episode service worker: makes the app open offline.
// Bump VERSION whenever you change any file listed in CORE.
const VERSION = 'v2';
const CACHE = 'first-episode-' + VERSION;
const CORE = ['/', '/404.html', '/favicon.svg', '/manifest.webmanifest',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png', '/icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('first-episode-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Pages: network first so updates show up, cached copy when offline.
    e.respondWith(fetch(req)
      .then(res => { const copy = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put('/', copy)); return res; })
      .catch(() => caches.match('/')));
    return;
  }
  // Icons and other files: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
