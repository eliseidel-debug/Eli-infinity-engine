self.addEventListener('install', function(event) {
    console.log('Infinity Engine Service Worker Installed');
});

self.addEventListener('fetch', function(event) {
    event.respondWith(fetch(event.request));
});
