// Service worker mínimo: guarda las páginas visitadas para poder consultarlas sin conexión.
// Estrategia: red primero; si no hay conexión, se sirve la copia guardada.
const CACHE = 'fisioatlas-v1';

self.addEventListener('install', (e) => {
  const base = self.registration.scope;
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([base, base + 'buscar/'])).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
