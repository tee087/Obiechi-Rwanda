const CACHE_NAME = 'momo-rwanda-v1';
const ASSETS = [
    './',
    './index.html',
    './script.js',
    './styles.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://i.postimg.cc/yd0znr7D/images-png-mtn.png',
    'https://flagcdn.com/w40/rw.png',
    'https://momo.mtn.com/wp-content/uploads/sites/15/2022/07/Group-360.png?w=360'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
