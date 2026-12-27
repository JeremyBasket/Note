// Service d'Orbit : installer la page, recevoir ce qu'on « partage » vers Orbit, ouvrir Orbit sans réseau, envoyer un bilan en attente.
// Toujours la dernière version : le réseau passe d'abord, la copie gardée sur le téléphone ne sert que s'il manque (ou met plus de 5 secondes).
var COPIE = 'orbit-page';
var FICHIERS = ['./', 'manifest.json', 'icon-192.png', 'logo-tsc.png', 'profil-jg.png'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(COPIE).then(function (c) { return c.addAll(FICHIERS); }).catch(function () {}));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url), base = new URL('./', self.registration.scope);
  if (e.request.method === 'POST' && url.pathname === base.pathname + 'partage') { e.respondWith(recevoirPartage(e.request)); return; }
  if (e.request.method !== 'GET' || url.origin !== base.origin) { return; }
  var nom = url.pathname === base.pathname || url.pathname === base.pathname + 'index.html' ? './' : url.pathname.slice(base.pathname.length);
  if (FICHIERS.indexOf(nom) !== -1) { e.respondWith(reseauPuisCopie(e, nom)); }
});
function reseauPuisCopie(e, nom) {
  var reseau = fetch(e.request).then(function (r) {
    if (r.ok) { var double = r.clone(); e.waitUntil(caches.open(COPIE).then(function (c) { return c.put(nom, double); }).catch(function () {})); }
    return r;
  });
  function copie() { return caches.open(COPIE).then(function (c) { return c.match(nom); }); }
  return new Promise(function (ok) {
    var lent = setTimeout(function () { copie().then(function (c) { if (c) { ok(c); } }); }, 5000);
    reseau.then(function (r) { clearTimeout(lent); ok(r); }, function () { clearTimeout(lent); copie().then(function (c) { ok(c || Response.error()); }); });
  });
}
// Le contenu partagé reste sur le téléphone, le temps que la page l'ajoute à la note
function recevoirPartage(demande) {
  return demande.formData().then(function (d) {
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
  }).catch(function () {}).then(function () { return Response.redirect(new URL('./?partage=1', self.registration.scope).href, 303); });
}
// Bilan demandé sans réseau : le téléphone réveille ce service au retour du réseau, même si Orbit est fermé.
// Voir « Bilan demandé sans réseau » dans index.html : celui qui retire la demande de la boîte est celui qui l'envoie.
self.addEventListener('sync', function (e) { if (e.tag === 'bilan') { e.waitUntil(envoyerBilan()); } });
function envoyerBilan() {
  return caches.open('orbit-bilan').then(function (boite) {
    return boite.match('demande').then(function (r) {
      if (!r) { return; }
      return r.json().then(function (x) {
        return boite.delete('demande').then(function (moi) {
          if (!moi) { return; }
          return fetch(x.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(x.corps) })
            .then(function (rep) { return rep.text(); })
            .then(function (t) { return boite.put('resultat', new Response(t)); }, function (err) {
              return boite.put('demande', new Response(JSON.stringify(x))).then(function () { throw err; }); // le téléphone réessaiera
            });
        });
      });
    });
  });
}
