// CPU Dining Hall Seat Watch - Service Worker
// Note: this only caches the WRAPPER shell (this page, its icons, the
// manifest). The actual app content lives cross-origin inside the
// iframe (script.google.com), which a same-origin service worker
// cannot cache or control — that's expected and fine. The wrapper
// shell caching here is what makes the icon/splash/install-banner
// appear instantly and lets the OS treat this as an installable PWA.
const CACHE_NAME = 'seat-watch-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys
          .filter(function(key) { return key !== CACHE_NAME; })
          .map(function(key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
