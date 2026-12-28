const C = 'capybara-f8f7d476';
const FILES = ['./', 'index.html', 'icon.png', 'manifest.webmanifest', 'aufraeumen.css', 'aufraeumen.js'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('capybara-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.open(C).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
