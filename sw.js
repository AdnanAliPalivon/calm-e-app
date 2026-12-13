const CACHE = "calme-8cb98e77c9f8";
const FILES = ["./","./apple-touch-icon.png","./assets/index-Bh24j54H.js","./assets/index-y0ppVlYB.css","./cities.tsv","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match("./"))));
});
