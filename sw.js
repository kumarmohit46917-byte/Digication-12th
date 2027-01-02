const CACHE = "digication-class12-mega-v47";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./data/physics.js",
  "./data/chemistry.js",
  "./data/maths.js",
  "./data/numericals.js",
  "./data/biology.js",
  "./data/derivations.js",
  "./data/pcmb_notes.js",
  "./data/videos.js",
  "./data/copy_notes.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(ASSETS.map((u) => c.add(u).catch(() => {}))))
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
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res && res.ok) {
        const cl = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, cl)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
