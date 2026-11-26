// Service Worker para Ritmo Salsero PWA (Instalación en Celulares)
const CACHE_NAME = "ritmo-salsero-v40";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/logo_opcion_4_transparente.png",
  "./assets/logo_opcion_4_transparente.webp",
  "./assets/pwa-app-icon-512.png",
  "./assets/pwa-app-icon-192.png",
  "./assets/pwa-app-icon-180.png",
  "./assets/pwa-maskable-512.png",
  "./assets/site_config.json",
  "./assets/site_config_loader.js",
  "./assets/analytics_tracker.js",
  "./assets/chatbot.js",
  "./assets/digital_pass.js",
  "./assets/schedule_manager.js",
  "./assets/profesor_manuel_gonzales.webp",
  "./assets/profesor_manuel_gonzales.png"
];

// Instalación: Precargar recursos esenciales y activar de inmediato
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn("[PWA] Advertencia precargando cache:", err);
      });
    })
  );
  self.skipWaiting();
});

// Activación: Limpieza agresiva de TODOS los caches antiguos
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[PWA] Purgando cache antiguo:", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Estrategia Network-First con bypass para archivos dinámicos
self.addEventListener("fetch", (event) => {
  if (!event.request.url.startsWith("http")) return;

  const url = event.request.url;
  const isDynamicAsset = url.includes("site_config") || url.includes("profesor") || url.includes("admin") || url.includes("?v=");

  if (isDynamicAsset) {
    // Para configuración y fotos de profesores, SIEMPRE ir a red primero
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const respClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, respClone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Para el resto de activos, Network-First estándar con fallback a cache offline
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === "basic") {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
      })
  );
});
