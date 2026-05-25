// ============================================================
//  All Clear — service worker
//  Caches the app files so it loads with no internet, and works
//  smoothly when the iPhone wakes the app from the home screen.
// ============================================================

// Bump this version any time you change index.html so iPhones
// pick up the new version (otherwise they'll keep the cached one).
// Bumped to v2: added Firebase sync.
const CACHE = 'all-clear-v2';

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
];

// Install: cache the app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: try cache first (fast, works offline), fall back to network
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
