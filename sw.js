// Offline cache for The Revisionists: Player. Bump VERSION to push an update.
const VERSION = "rev-player-2026-12-16a";
const FILES = ["./", "01%20The%20world%20of%2020XX.html", "02%20Halden%20Bay%202003.html", "04%20Core%20rules%20and%20rolls.html", "05%20Combat%20and%20firearms.html", "06%20Gear%20and%20tech.html", "07%20Superpowers.html", "08%20Making%20a%20character.html", "09%20Time%20travel%20and%20Paradox.html", "10%20Money%20heists%20and%20downtime.html", "Character%20Sheet.html", "Wiki.html", "index.html", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match("./"))));
});
