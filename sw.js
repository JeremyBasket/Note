// Service minimal : permet d'installer la page et de recevoir ce qu'on « partage » vers Orbit. Aucune mise en cache de l'appli (toujours la dernière version).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'POST' || new URL(e.request.url).pathname !== new URL('partage', self.registration.scope).pathname) { return; /* réseau normal */ }
  // Le contenu partagé reste sur le téléphone, le temps que la page l'ajoute à la note
  e.respondWith(e.request.formData().then(function (d) {
    var mots = ['titre', 'texte', 'lien'].map(function (c) { return String(d.get(c) || '').trim(); });
    var uniques = mots.filter(function (m, i) { return m && !mots.some(function (n, j) { return j !== i && n.indexOf(m) >= 0 && (n !== m || j < i); }); });
    var fichiers = d.getAll('fichiers').filter(function (f) { return f && f.size; });
    return caches.open('orbit-partage').then(function (boite) {
      var id = Date.now(), aFaire = fichiers.map(function (f, i) {
        return boite.put('recu-' + id + '-' + i, new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-nom': encodeURIComponent(f.name || 'document') } }));
      });
      if (uniques.length) { aFaire.push(boite.put('recu-' + id + '-texte', new Response(uniques.join(' ')))); }
      return Promise.all(aFaire);
    });
  }).catch(function () {}).then(function () { return Response.redirect(new URL('./?partage=1', self.registration.scope).href, 303); }));
});
