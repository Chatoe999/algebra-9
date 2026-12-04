/* Офлайн-кэш приложения. Версию поднимать при изменении файлов. */
const CACHE = "algebra9-v10";

const ASSETS = [
  "./",
  "index.html",
  "privacy.html",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "css/tokens.css",
  "css/base.css",
  "css/components.css",
  "js/app.js",
  "js/state.js",
  "js/ui.js",
  "js/i18n.js",
  "js/pwa.js",
  "js/graph.js",
  "js/math/parser.js",
  "js/math/check.js",
  "js/content/index.js",
  "js/content/localize.js",
  "js/content/quadratic.js",
  "js/content/inequalities.js",
  "js/content/systems.js",
  "js/content/arithmetic.js",
  "js/content/geometric.js",
  "js/content/combinatorics.js",
  "js/content/powers.js",
  "js/content/applied.js",
  "js/content/equations.js",
  "js/content/functions.js",
  "js/content/modulus.js",
  "js/content/practical.js",
  "js/content/en/quadratic.js",
  "js/content/en/inequalities.js",
  "js/content/en/systems.js",
  "js/content/en/arithmetic.js",
  "js/content/en/geometric.js",
  "js/content/en/combinatorics.js",
  "js/content/en/powers.js",
  "js/content/en/applied.js",
  "js/content/en/equations.js",
  "js/content/en/functions.js",
  "js/content/en/modulus.js",
  "js/content/en/practical.js",
  "js/views/catalog.js",
  "js/views/lessons.js",
  "js/views/map.js",
  "js/views/lesson.js",
  "js/views/oge.js",
  "js/views/errors.js",
  "js/views/profile.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match("index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
