const C = 'capybara-73dce862';
const FILES = ['./', 'icon.png', 'manifest.webmanifest', 'stimme.json'];
/* Speicher voll: trotzdem weitermachen, die alte Kopie bleibt dann fuer offline liegen */
self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).catch(() => caches.delete(C)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.has(C).then(ok => ok && caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('capybara-') && k !== C).map(k => caches.delete(k))))).then(() => self.clients.claim())));
/* Mit Internet immer die neueste Fassung, sonst die gespeicherte */
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope) || r.url.endsWith('.zip')) return;
  const nav = r.mode === 'navigate', kopie = () => caches.match(r, {ignoreSearch: true}).then(m => m || (nav ? caches.match('./') : undefined));
  const netz = fetch(r.url, {cache: 'no-cache'}).then(a => { if (!a.ok) throw 0; return a; });
  const warte = new Promise(ok => setTimeout(ok, 4000)).then(kopie).then(m => m || netz);
  e.respondWith(Promise.race([netz, warte]).catch(kopie).then(a => a || Response.error()));
});
