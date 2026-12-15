// Service minimal : permet d'installer la page sur l'écran d'accueil. Aucune mise en cache (toujours la dernière version).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* réseau normal */ });
