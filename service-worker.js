const CACHE_NAME = 'snake-pwa-v11';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Установка: кэшируем все файлы игры
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting(); // Активируем новый SW сразу
});

// Активация: удаляем старые кэши (если обновишь игру — старый кэш уберётся)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Стратегия Cache First: сначала ищем в кэше, потом в сети
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Если файл есть в кэше — отдаём его (работает офлайн)
      if (response) {
        return response;
      }
      // Если нет — идём в сеть
      return fetch(event.request);
    })
  );
});