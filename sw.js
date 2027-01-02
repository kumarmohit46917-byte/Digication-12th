const CACHE = "digication-class12-mega-v50";
const SHELL_ASSETS = [
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(SHELL_ASSETS.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never serve stale sw.js
  if (url.pathname.endsWith("/sw.js") || url.pathname === "/sw.js") return;

  // NETWORK-FIRST for navigation & index.html so updates ALWAYS show immediately!
  const isDoc = req.mode === "navigate" || req.destination === "document" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/");
  if (isDoc) {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const cl = res.clone();
            caches.open(CACHE).then((c) => c.put(req, cl)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first + background refresh for data/*.js & icons
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const cl = res.clone();
          caches.open(CACHE).then((c) => c.put(req, cl)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
