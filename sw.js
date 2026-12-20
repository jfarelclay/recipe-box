// Offline copy of Recipe Box: opens instantly from the copy saved on the device and
// refreshes it in the background. The publish workflow stamps __BUILD__ with the
// version, so each publish gets a fresh cache and the old one is cleared (no manual bumping).
const VERSION = '__BUILD__';
const CACHE = 'recipe-box-' + VERSION;
const SCOPE = new URL('./', self.location).href;
const PAGE = SCOPE;                                   // the app is one page: ./ and ./index.html share one saved copy
const SHELL = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map(p => {
      const url = new URL(p, SCOPE).href;
      return fetch(new Request(url, { cache: 'reload' })).then(r => r.ok && c.put(url, r)).catch(() => {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);   // also clears the old hand-numbered caches
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/version.json')) return;                // update checks always go to the network

  // The app page: saved copy at once, refreshed in the background.
  // An update tap (…?v=new) waits for the network so the new version loads.
  if (req.mode === 'navigate' && url.href.startsWith(SCOPE)) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const fresh = fetch(new Request(PAGE, { cache: 'no-cache' }))
        .then(r => { if (r.ok) c.put(PAGE, r.clone()); return r; })
        .catch(() => null);
      const saved = await c.match(PAGE);
      if (url.searchParams.has('v') || !saved) return (await fresh) || saved || new Response('Recipe Box is offline and has not been saved on this device yet.', { status: 503 });
      e.waitUntil(fresh);
      return saved;
    })());
    return;
  }

  // Icons, manifest and fonts: saved copy first, saved on first use.
  if (!url.href.startsWith(SCOPE) && !STATIC_HOSTS.includes(url.hostname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: url.href.startsWith(SCOPE) });
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') c.put(req, r.clone());
    return r;
  })());
});
