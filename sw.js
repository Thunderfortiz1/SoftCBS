const CACHE = 'softcbs-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => {
      return cache.addAll([
        'index.html',
        'manifest.json',
        'icon-192.png',
        'icon-512.png',
        'mobile/javascript/jquery-3.5.1.min.js',
        'mobile/javascript/config.js',
        'mobile/javascript/main.js',
        'mobile/javascript/LoadingJS.js',
        'mobile/style/style.css',
        'mobile/style/player.css',
        'mobile/style/template.css',
        'mobile/style/phoneTemplate.css',
        'mobile/style/scrollbar.css',
      ]);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => {
      return cached || fetch(e.request);
    })
  );
});
