const CACHE_NAME = 'roll-calculator-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/constants.ts',
  '/types.ts',
  '/icon-192x192.svg',
  '/icon-512x512.svg',
  // Zasoby zewnętrzne takie jak Tailwind CSS i React z esm.sh
  // będą buforowane przez standardowy mechanizm cache przeglądarki lub podczas obsługi zdarzenia 'fetch'.
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        // Dodajemy główne zasoby aplikacji.
        // cache.addAll może się nie udać, jeśli któryś z zasobów jest niedostępny
        // lub jest odpowiedzią "opaque" bez odpowiednich nagłówków CORS.
        // Dla większej odporności, można dodawać zasoby indywidualnie i obsługiwać błędy.
        return Promise.all(
          urlsToCache.map(url => {
            return cache.add(url).catch(err => {
              console.warn(`Failed to cache ${url} during install: ${err}`);
            });
          })
        );
      })
  );
  self.skipWaiting(); // Aktywuj nowego Service Workera natychmiast
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return; // Obsługuj tylko żądania GET
  }

  // Network-First strategy: download from the server first to ensure online users see updates instantly
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // If response is valid, write/update it in the cache
        if (networkResponse && networkResponse.status === 200 && (networkResponse.type === 'basic' || networkResponse.type === 'cors')) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback to cache if offline
        return caches.match(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName); // Usuń stare wersje cache
          }
        })
      );
    })
  );
  return self.clients.claim(); // Przejmij kontrolę nad otwartymi klientami
});