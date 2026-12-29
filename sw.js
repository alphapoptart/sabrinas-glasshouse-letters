const CACHE='glasshouse-letters-expanded-estate-20261228a';
const ASSETS=['./','index.html','core.css','v2.css','estate.css','sequel-v5.css','estate-areas.css','manifest.json','icon.svg','icon-192.png','js/storage.js','js/data.js','js/audio.js','js/plantart.js','js/game.js','js/save-migrations.js','js/minigames.js','js/visit.js','js/ui.js','js/sequel-features.js','js/sunstone-seasons.js','js/estate.js','js/sequel-v5.js','js/estate-areas.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('glasshouse-letters-') && key !== CACHE)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(response => {
    if (!response.ok) return response;
    const copy = response.clone();
    return caches.open(CACHE).then(cache => cache.put(e.request, copy))
      .catch(() => {}).then(() => response);
  }).catch(async () => (await caches.match(e.request)) ||
    (e.request.mode === 'navigate' && await caches.match('./')) ||
    Response.error()));
});
