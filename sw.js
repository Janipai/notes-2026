// Offline-nødplan: gemmer appens filer, så den kan åbnes uden internet.
// Netværk først (så nye ændringer altid hentes), cache som reserve.
const CACHE = "op30-v2";
const FILES = ["./", "index.html", "admin.html", "style.css", "config.js", "store.js", "app.js", "admin.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return;
  e.respondWith(
    fetch(req, same ? { cache: "no-store" } : undefined).then(res => {
      if (res.ok) {
        const copy = res.clone();
        const key = same && url.pathname.endsWith("config.json") ? new Request(url.origin + url.pathname) : req;
        caches.open(CACHE).then(c => c.put(key, copy));
      }
      return res;
    }).catch(() => caches.match(same && url.pathname.endsWith("config.json") ? new Request(url.origin + url.pathname) : req, { ignoreSearch: true }))
  );
});
