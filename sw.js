/* Chess Clock service worker: lets the page open and run with no network.

   Strategy: answer from the cache at once, then quietly refresh the cached copy in the
   background, so a changed index.html reaches the phone the second time the app is opened.
   Bump VERSION when you add, rename or remove a file, so phones drop the old copies.

   Only the app's own files are handled here. Any other page that lives under the same
   address (a bigger site, say) is left alone and goes to the network as usual. */

const VERSION = 'v1';
const BASE = new URL('./', self.location).pathname;                       // e.g. "/chess-clock/"
const PREFIX = 'chess-clock:' + BASE + ':';                               // one cache family per address, so two copies on one site never touch each other
const CACHE = PREFIX + VERSION;
const FILES = [
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

const OWN = FILES.map(f => new URL(f, self.location).pathname);          // the cached files, as paths

// Some hosts redirect /index.html to /. A redirected response cannot answer a page load, so rebuild it.
function clean(res) {
  return res.redirected
    ? res.blob().then(body => new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers }))
    : Promise.resolve(res);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(FILES.map(f =>
        // 'reload' skips the browser's own HTTP cache, so a new version never stores stale files.
        fetch(new Request(f, { cache: 'reload' }))
          .then(res => {
            if (!res.ok) throw new Error(f + ' answered ' + res.status);
            return clean(res);
          })
          .then(res => cache.put(f, res))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k.startsWith(PREFIX) && k !== CACHE)
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ask the server for a fresh copy and store it. Never rejects: being offline is normal.
function refresh(key) {
  return fetch(key, { cache: 'no-cache' })
    .then(res => (res.ok ? clean(res).then(r => caches.open(CACHE).then(cache => cache.put(key, r))) : null))
    .catch(() => null);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // A page load of the app itself, whatever query string it was opened with.
  const isPage = req.mode === 'navigate' && (url.pathname === BASE || url.pathname === BASE + 'index.html');
  if (!isPage && !OWN.includes(url.pathname)) return;           // not ours: the browser handles it as usual

  const key = isPage ? 'index.html' : url.pathname;
  const found = caches.open(CACHE).then(cache => cache.match(key, { ignoreSearch: true }));

  event.respondWith(found.then(hit => hit || fetch(req)));         // answer now ...
  event.waitUntil(found.then(hit => (hit ? refresh(key) : null))); // ... and update in the background
});
