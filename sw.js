const CACHE = 'handwerker-blitz-v2';
const ASSETS = [
  './index.html','./assets/styles.css','./assets/app.js','./assets/config.js','./manifest.webmanifest',
  './images/icons/icon-192.png','./images/icons/icon-512.png','./images/branding/logo.png',
  './services/index.html','./quick-price/index.html','./portfolio/index.html','./about/index.html','./contact/index.html',
  './legal/impressum.html','./legal/datenschutz.html'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; }).catch(() => caches.match('./index.html'))));
});
