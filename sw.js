const CACHE = "cloudtracks-v4";
const CORE = ["./", "./index.html", "./styles.css", "./app.js", "./data.js", "./jobs.js", "./fonts.css",
 "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./final.svg", "./apple-touch-icon.png", "./favicon-32.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
 if (e.request.method !== "GET") return;
 const url = new URL(e.request.url);
 if (url.origin === self.location.origin && (url.pathname.endsWith("/data.js") || url.pathname.endsWith("/jobs.js"))) {
 e.respondWith(fetch(e.request).then(res => {
 const copy = res.clone();
 caches.open(CACHE).then(c => c.put(url.pathname, copy)).catch(() => {});
 return res;
 }).catch(() => caches.match(url.pathname).then(hit => hit || caches.match(e.request))));
 return;
 }
 e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
 const copy = res.clone();
 caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
 return res;
 }).catch(() => caches.match("./index.html"))));
});
