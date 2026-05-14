const CACHE = 'cloudwillappnovo-v1';
const URLS = [
  '/cloudwillappnovo/',
  '/cloudwillappnovo/index.html',
  '/cloudwillappnovo/styles.css',
  '/cloudwillappnovo/app.js',
  '/cloudwillappnovo/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(URLS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.startsWith('chrome-extension')) return;
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request))
  );
});
