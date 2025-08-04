const CACHE_NAME = 'digital-travel-canvas-v1';
// List of all the app's assets to be pre-cached.
const assetsToCache = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/constants.ts',
  '/hooks/useLocalStorage.ts',
  '/components/Icons.tsx',
  '/components/Block.tsx',
  '/components/CanvasView.tsx',
  '/components/HomePage.tsx',
  '/components/Modal.tsx',
  '/components/MapEditor.tsx',
  '/icon-192.svg',
  '/icon-512.svg',
  '/maskable-icon.svg',
  // External resources
  'https://cdn.tailwindcss.com',
  'https://esm.sh/react@^19.1.1',
  'https://esm.sh/react-dom@^19.1.1/client',
];

// Install event: opens a cache and adds all specified assets to it.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching app shell');
        return cache.addAll(assetsToCache);
      })
      .catch(error => {
        console.error('Service Worker: Failed to cache app shell', error);
      })
  );
});

// Activate event: cleans up old caches.
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event: serves assets from cache first, falling back to the network.
self.addEventListener('fetch', (event) => {
  // We only want to handle GET requests.
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request).then((response) => {
        // Return cached response if found.
        // Otherwise, fetch from the network.
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          // If we get a valid response, we clone it and cache it.
          // We can't access status of opaque responses, so we just cache them.
          if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        });

        // Return from cache, or wait for the network fetch to complete.
        return response || fetchPromise;
      });
    })
  );
});
