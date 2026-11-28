// Gjør appen tilgjengelig offline. Viser lagret versjon med en gang
// og henter ny versjon i bakgrunnen (vises ved neste åpning).
const CACHE = 'nakkerutine-v12';
const FILER = [
  './', 'index.html', 'style.css', 'app.js', 'exercises.js', 'meditasjon.js', 'manifest.webmanifest', 'icon.svg',
  'illustrasjoner/hoderulling-blokk.svg', 'illustrasjoner/chin-tuck.svg',
  'illustrasjoner/sideboy-nakke.svg', 'illustrasjoner/oyne-sideveis.svg',
  'illustrasjoner/ball-bakhode.svg', 'illustrasjoner/scalener-toy.svg', 'illustrasjoner/armsirkler.svg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER)).then(() => self.skipWaiting()));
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
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const lagret = await cache.match(e.request);
      const nett = fetch(e.request)
        .then(svar => { if (svar.ok) cache.put(e.request, svar.clone()); return svar; })
        .catch(() => lagret);
      return lagret || nett;
    })
  );
});
