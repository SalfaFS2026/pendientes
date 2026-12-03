/* Pendientes del equipo: permite instalar la app. Siempre busca la versión más nueva
   en internet; si no hay señal, muestra la última copia guardada. */
const CACHE = "pendientes-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match("./"))));
});
