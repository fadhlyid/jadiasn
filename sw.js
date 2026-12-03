/* Service worker sederhana: network-first, fallback ke cache agar bisa dibuka offline. */
const CACHE = 'jadiasn-v2';
const ASSETS = [
  './', 'index.html', 'strategi.html', 'jurus.html', 'twk.html', 'tiu.html', 'tkp.html',
  'latihan.html', 'hitung.html', 'rencana.html',
  'assets/style.css', 'assets/common.js', 'assets/questions.js',
  'assets/quiz.js', 'assets/drill.js', 'assets/planner.js', 'assets/flashcards.js',
  'manifest.webmanifest', 'assets/icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
