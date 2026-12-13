const CACHE = "calme-6de5d872e898";
const FILES = ["./","./apple-touch-icon.png","./assets/index-Bs1y0dyq.js","./assets/index-DJMMlZWN.css","./cities.tsv","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match("./"))));
});
