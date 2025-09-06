// Service Worker for EVA School PWA
const CACHE_NAME = 'eva-school-v1.0.0';
const urlsToCache = [
    '/',
    '/index.html',
    '/index-style.css',
    '/Achievements.html',
    '/Achievements.css',
    '/Location.html',
    '/App-req.html',
    '/App-req.css',
    '/pic/logo.svg',
    '/pic/eva-cosmetics-logo_1.png',
    '/pic/mainBG.png',
    '/pic/OM.png',
    '/pic/SD.png',
    '/pic/USAID.png',
    '/pic/IATS.png',
    '/pic/GOV.png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Return cached version or fetch from network
                if (response) {
                    return response;
                }
                return fetch(event.request);
            }
        )
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for form submissions
self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

function doBackgroundSync() {
    // Handle background sync operations
    console.log('Background sync triggered');
}

// Push notifications
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'New update from EVA School!',
        icon: 'pic/logo.svg',
        badge: 'pic/logo.svg',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Explore',
                icon: 'pic/logo.svg'
            },
            {
                action: 'close',
                title: 'Close',
                icon: 'pic/logo.svg'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification('EVA School', options)
    );
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});
