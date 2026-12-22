/* Sobha Cricket Carnival 2027 - offline cache
   Page: network first (so updates show), falls back to the saved copy after 4 s or when offline.
   Images, scripts, fonts, QR reader: served from the saved copy, refreshed in the background.
   Registrations (script.google.com) are never cached. */
const CACHE = "scc27-v11";
const CORE = ["./", "index.html", "poster.js", "logo.webp", "ruby-mavericks.webp", "ruby-2.webp",
  "ruby-platinum.webp", "garrison.webp", "aspire-titans.webp", "elite.webp", "snaowa.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), ms))]);

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || /script\.google(usercontent)?\.com$/.test(url.hostname)) return;

  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await timeout(fetch(req, { cache: "no-cache" }), 4000);   // always check for a newer page
        if (res.ok) cache.put(/live\.html$/.test(url.pathname) ? "live.html" : "index.html", res.clone());
        return res;
      } catch (err) {
        if (/live\.html$/.test(url.pathname)) return (await cache.match("live.html")) || Response.error();
        return (await cache.match("index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  const cacheable = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: url.origin === location.origin });
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
