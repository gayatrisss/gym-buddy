// Network first, so updates show up right away; falls back to the cached copy when offline.
const CACHE = 'gym-buddy-v20';
const FILES = ['/', '/index.html', '/config.js', '/program.js', '/suggest.js', '/exercises.js', '/vendor/supabase-2.119.2.js', '/manifest.webmanifest', '/icons/apple-touch-icon.png', '/icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
    .catch(() => caches.match(req).then(r => r || caches.match('/index.html'))));
});
