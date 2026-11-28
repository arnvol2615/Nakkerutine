// Gjør appen tilgjengelig offline.
// Nett først: når du er på nett hentes alltid nyeste versjon av alle filer
// (så gamle og nye filer aldri blandes). Uten nett brukes lagret kopi.
const CACHE = 'nakkerutine-v14';
const FILER = [
  './', 'index.html', 'style.css', 'app.js', 'exercises.js', 'meditasjon.js', 'pose.html', 'pose.js', 'pose-figur.js', 'manifest.webmanifest', 'icon.svg',
  'illustrasjoner/hoderulling-blokk.svg', 'illustrasjoner/chin-tuck.svg',
  'illustrasjoner/sideboy-nakke.svg', 'illustrasjoner/oyne-sideveis.svg',
  'illustrasjoner/ball-bakhode.svg', 'illustrasjoner/scalener-toy.svg', 'illustrasjoner/armsirkler.svg',
];

self.addEventListener('install', e => {
  // cache: 'reload' hopper over nettleserens egen mellomlagring, så alle filer er fra samme versjon
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILER.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const svar = await fetch(e.request, { cache: 'no-cache' });
      if (svar.ok) cache.put(e.request, svar.clone());
      return svar;
    } catch {
      return (await cache.match(e.request)) || (await cache.match('index.html')) || Response.error();
    }
  })());
});
