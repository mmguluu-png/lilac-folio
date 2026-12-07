// Lilac Folio Service Worker v20 — Zero-Hang Pass-Through
// Never hijacks network/font requests so Android PWA splash screen NEVER freezes!
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
