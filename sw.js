// Hors connexion : on essaie le réseau d'abord, sinon la dernière copie enregistrée.
const CACHE = "bibliotheque-v2";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "bible.js", "manifest.webmanifest", "icone-180.png"])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const cle = url.origin + url.pathname; // une seule copie par fichier, quels que soient les paramètres
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(cle, copie)); }
      return r;
    }).catch(() => caches.match(cle))
  );
});
