// Keep BUILD in sync with the HTML marker and the versioned CSS and JS URLs.
const BUILD = 'signal-night-12';
const CACHE = 'cloudtracks-' + BUILD;
const scope = new URL(self.registration.scope);
const shellKey = new URL('index.html', scope).href;
const dataPaths = new Set(['data.js', 'jobs.js'].map(name => new URL(name, scope).pathname));
const core = [
  `styles.css?v=${BUILD}`, `app.js?v=${BUILD}`, 'data.js', 'jobs.js', 'fonts.css',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'final.svg', 'apple-touch-icon.png', 'favicon-32.png'
];
const isShell = url => url.origin === scope.origin && (url.pathname === scope.pathname || url.pathname === new URL(shellKey).pathname);
const readBuild = async response => (await response.clone().text()).match(/\bdata-build="([a-z0-9-]+)"/)?.[1];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // A CDN can briefly return the old HTML after publishing. Never activate a mixed release.
    const page = await fetch(new URL(`index.html?v=${BUILD}`, scope), {cache: 'reload'});
    if (!page.ok || await readBuild(page) !== BUILD) throw new Error('Cloud Tracks shell is not ready');
    const cache = await caches.open(CACHE);
    await cache.addAll(core.map(path => new Request(new URL(path, scope), {cache: 'reload'})));
    await cache.put(shellKey, page);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const legacy = keys.some(key => /^cloudtracks-v[1-4]$/.test(key));
    const old = keys.filter(key => key.startsWith('cloudtracks-') && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
    if (legacy) {
      // v4 and earlier have no controllerchange handler. Migrate those open app windows once.
      // Start, but do not await, navigation here: its fetch can wait for activation to finish.
      const windows = await self.clients.matchAll({type: 'window'});
      for (const client of windows) {
        if (isShell(new URL(client.url))) client.navigate(client.url).catch(() => {});
      }
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'cloudtracks-build') event.ports[0]?.postMessage(BUILD);
});

self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  if (dataPaths.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const key = new URL(url.pathname, scope).href;
      try {
        const response = await fetch(request, {cache: 'no-store'});
        if (!response.ok) throw new Error('Feed unavailable');
        await cache.put(key, response.clone()).catch(() => {});
        return response;
      } catch {
        return await cache.match(key) || Response.error();
      }
    })());
    return;
  }
  if (request.mode === 'navigate' && isShell(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok && await readBuild(response) === BUILD) return response;
      } catch {}
      return await cache.match(shellKey) || Response.error();
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && request.destination === 'font') await cache.put(request, response.clone()).catch(() => {});
    return response;
  })());
});
