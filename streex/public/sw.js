// Service worker minimal requis pour rendre l'application installable (PWA).
// Il n'intercepte pas les requêtes et ne met rien en cache, afin d'éviter tout
// contenu obsolète après une mise à jour du site.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Gestionnaire de requêtes présent (critère d'installabilité), sans effet.
self.addEventListener("fetch", () => {});
