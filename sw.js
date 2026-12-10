// BitePlan service worker: offline app shell + meal reminder notifications.
// Built by pwa/swPlugin.ts, which fills in the version and the file list.
// It never touches localStorage, so plans, recipes and backups are unaffected.
const VERSION = '136d84daf079'
const PRECACHE = ["./","assets/index-BDfiJq0B.js","assets/index-Ctikk1uz.css","favicon.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"]
const CACHE = `biteplan-${VERSION}` // only this build's cache is ever read

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

// Drop caches from older builds so updates never leave a stale app behind.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('biteplan-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // Pages: network first so a new version shows as soon as you're online, cached copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) caches.open(CACHE).then((c) => c.put('index.html', res.clone()))
          return res
        })
        .catch(() => caches.open(CACHE).then((c) => c.match('index.html'))),
    )
    return
  }
  // Hashed assets and icons: cache first, then network (and keep a copy).
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic') caches.open(CACHE).then((c) => c.put(req, res.clone()))
          return res
        }),
    ),
  )
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow('./'))),
  )
})
