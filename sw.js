const CACHE_NAME = 'offline-player-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/sw.js'
];

// --- 1. Installation: Cache essential assets ---
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache and cached assets.');
                return cache.addAll(urlsToCache);
            })
    );
});

// --- 2. Fetching: Serve cached assets when offline ---
self.addEventListener('fetch', event => {
    // Only intercept requests for the cached assets (HTML, CSS, SW)
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached response if found
                if (response) {
                    return response;
                }
                // Otherwise, fetch from the network
                return fetch(event.request);
            })
    );
});

// --- 3. Activation: Clean up old caches ---
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName); // Delete old caches
                    }
                })
            );
        })
    );
});