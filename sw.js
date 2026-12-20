const CACHE_NAME = "amrmenu-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./Style.css",
  "./script.js",
  "./qrcode.min.js",
  "./pdf.worker.min.js",
  "./continental-menu.pdf",
  "./amfr-menu.pdf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin !== self.location.origin) return;

  // Network-first for config.json so permission changes apply when online, offline fallback to cache
  if (url.pathname.endsWith("/config.json")) {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first for app shell & PDFs (ignore ?t= cache-buster query when matching offline)
  event.respondWith(
    caches.match(req, { ignoreSearch: url.pathname.endsWith(".pdf") }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});