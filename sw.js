// Service Worker para Ritmo Salsero PWA (Instalación en Celulares)
const CACHE_NAME = 'ritmo-salsero-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo_opcion_4_transparente.png',
  './assets/logo_opcion_4_transparente.webp',
  './assets/pwa-app-icon-512.png',
  './assets/pwa-app-icon-192.png',
  './assets/pwa-app-icon-180.png',
  './assets/pwa-maskable-512.png',
  './assets/site_config.json',
  './assets/site_config_loader.js',
  './assets/schedule_manager.js'
];

// Instalación: Precargar recursos esenciales
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('[PWA] Advertencia precargando cache:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activación: Limpieza de caches antiguos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Estrategia Network-First con fallback a cache para soporte sin conexión
self.addEventListener('fetch', (event) => {
  // Ignorar peticiones de extensiones de navegador o métricas de terceros
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Si la respuesta es válida y es del mismo origen, guardarla en cache
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback a cache si el usuario no tiene internet en ese momento
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
