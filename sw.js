const CACHE_NAME = "jeetrack-shell-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app.html",
  "./manifest.json",
  "./app-manifest.json",
  "./assets/jeetrack.css",
  "./assets/jeetrack-data.js",
  "./assets/jeetrack-core.js",
  "./assets/jeetrack-logo.svg",
  "./assets/jeetrack-mark.svg",
  "./jeetrack_icon_180.png",
  "./jeetrack_icon_192.png",
  "./jeetrack_icon_512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("jeetrack-shell-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("./index.html")))
    );
    return;
  }

  // Same-origin static assets (CSS, JS, SVG, icons): stale-while-revalidate for instant offline opens
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request).then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
