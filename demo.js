// Données de la version démo d'Orbit : tout est inventé, rien n'est lu ni écrit ailleurs que dans cet onglet.
(function () {
  'use strict';
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function plus(jour, n) { var d = new Date(jour + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); }
  function lundi(jour) { return plus(jour, -((new Date(jour + 'T12:00:00').getDay() + 6) % 7)); }
  function jjmm(jour) { return jour.slice(8) + '/' + jour.slice(5, 7); }
  var auj = iso(new Date()), L = lundi(auj);

  function creer() {
    var n = 0, taches = [], cartes = [], blocs = [], evs = [];
    // j : jour compté depuis aujourd'hui (null = sans date)
    function T(titre, j, domaine, o) {
      o = o || {};
      var t = { id: 'demot' + (++n), url: '', titre: titre, statut: 'À faire', echeance: j == null ? null : plus(auj, j), domaine: domaine,
        proPerso: /Conseil|Applis|CCBB|Formation/.test(domaine) ? 'Pro' : 'Perso', urgent: false, important: false, codeRouge: false, attente: '', notes: '', message: '', envoyerA: '', projets: [], bloc: false, faitLe: null, modif: plus(auj, -2) + 'T10:00' };
      for (var k in o) { if (k !== 'absolu') { t[k] = o[k]; } }
      taches.push(t);
      if (o.absolu) { cartes.push({ id: 'democ' + n, titre: '⭐ ' + titre, jour: t.echeance < auj ? auj : t.echeance, heure: ('0' + o.absolu).slice(-2), moment: '⭐ À faire absolument', type: 'Priorité', lieu: '', source: 'tache:' + t.id }); }
      return t;
    }
    function ui(o) { var r = { urgent: true, important: true }; for (var k in o) { r[k] = o[k]; } return r; }
    // Aujourd'hui
    T('Prévenir les familles : gymnase fermé ce soir', 0, 'CCBB', ui({ codeRouge: true, absolu: 1, message: 'Bonjour à tous, le gymnase est fermé ce soir. L\'entraînement est déplacé à demain, même heure. Merci de confirmer. À demain !' }));
    T('Envoyer le devis au club des Trois Vallées', 0, 'Terrain Sud Conseil', ui({ absolu: 2, message: 'Bonjour Paul, voici le devis dont nous avons parlé. Je reste disponible si tu as des questions. Bonne journée !' }));
    T('Payer l\'assurance de la voiture', 0, 'Administratif et argent', ui({ absolu: 3 }));
    T('Préparer la séance des U13 garçons', 0, 'CCBB', { important: true, statut: 'En cours' });
    T('Répondre au mail de la mairie', 0, 'CCBB', { urgent: true });
    T('Acheter les ampoules du garage', 0, 'Maison');
    T('Relire la présentation du projet pédagogique', 0, 'Terrain Sud Conseil', { important: true });
    // En retard
    T('Commander les maillots des U11', -3, 'CCBB', ui({}));
    T('Rendre le livre à la médiathèque', -5, 'Maison');
    T('Mettre à jour les contacts du club', -1, 'CCBB', { important: true });
    T('Finir le module sur la gestion de projet', -8, 'Formation et apprentissage', { important: true, statut: 'En cours' });
    // Les autres jours
    T('Appeler le président du club des Trois Vallées', 1, 'Terrain Sud Conseil', ui({ absolu: 1 }));
    T('Boucler le dossier de subvention', 1, 'CCBB', ui({ absolu: 2 }));
    T('Tailler la haie', 1, 'Jardin');
    T('Réserver le minibus du tournoi', 2, 'CCBB', ui({ absolu: 1 }));
    T('Tester la caisse de la buvette', 2, 'Applis', { important: true });
    T('Acheter le cadeau d\'anniversaire de Léa', 2, 'Soirées et copains', { urgent: true });
    T('Écrire le compte rendu de la réunion', 3, 'Terrain Sud Conseil', ui({ absolu: 1 }));
    T('Apprendre le deuxième couplet', 3, 'Musique et chant', { important: true });
    T('Faire les courses du repas', 4, 'Maison', { urgent: true });
    T('Mettre en ligne la nouvelle page du site', 5, 'Applis', { important: true });
    T('Préparer le point avec Karim', 6, 'Terrain Sud Conseil', ui({ absolu: 1 }));
    T('Contrôle technique de la voiture', 9, 'Administratif et argent', { important: true });
    T('Préparer le stage de printemps', 20, 'CCBB', { important: true });
    T('Écrire la plaquette de présentation', 15, 'Terrain Sud Conseil', { important: true });
    T('Trier les photos du club', null, 'CCBB');
    T('Essayer un nouveau jeu de société', null, 'Jeux de société');
    T('Reprendre les étirements', null, 'Santé et forme', { important: true });
    T('Réponse de Paul pour la salle', 2, 'CCBB', { statut: 'En attente', attente: 'Paul', modif: plus(auj, -9) + 'T10:00' });
    T('Retour de Karim sur le contrat', null, 'Terrain Sud Conseil', { statut: 'En attente', attente: 'Karim', important: true, modif: plus(auj, -4) + 'T10:00' });

    // Blocs, sur deux semaines. k : 0 = lundi
    function B(k, moment, titre, domaine, horaire, quoi) {
      var jour = plus(L, k), passe = jour < auj;
      blocs.push({ id: 'demob' + (++n), url: '', titre: titre, jour: jour, moment: moment, domaine: domaine, horaire: horaire || '', quoi: quoi || '', fait: passe && k % 3 !== 1, moitie: passe && k % 3 === 1 });
    }
    [0, 7].forEach(function (s) {
      B(s, 'Matin', 'Point de la semaine', 'Notion et Claude', '9 h à 10 h', 'Bilan de la semaine passée, planning, mails, veilles');
      B(s, 'Matin', 'Définir les tarifs', 'Terrain Sud Conseil', '10 h à 12 h', 'Trois formules, avec un prix pour les petits clubs');
      B(s, 'Après-midi', 'Dossier de subvention', 'Basket', '14 h à 17 h');
      B(s + 1, 'Matin', 'Diagnostic du club des Trois Vallées', 'Terrain Sud Conseil', '9 h à 12 h', 'Environ 3 h : lire les réponses et écrire les 5 constats');
      B(s + 1, 'Après-midi', 'Chant', 'Perso', '14 h à 15 h');
      B(s + 1, 'Après-midi', 'Préparer la réunion des coachs', 'Basket', '15 h à 17 h');
      B(s + 2, 'Matin', 'Site internet : page d\'accueil', 'Notion et Claude', '9 h à 12 h');
      B(s + 3, 'Matin', 'Présentation du projet pédagogique', 'Terrain Sud Conseil', '9 h à 12 h', 'Relire, raccourcir et répéter une fois à voix haute');
      B(s + 3, 'Après-midi', 'Mails et appels du club', 'Basket', '14 h à 15 h 30');
      B(s + 4, 'Matin', 'Plaquette de présentation', 'Terrain Sud Conseil', '9 h à 11 h');
      B(s + 4, 'Matin', 'Chant', 'Perso', '11 h à 12 h');
      B(s + 4, 'Après-midi', 'Jardin : haie et potager', 'Perso', '14 h à 17 h');
      B(s + 4, 'Soir', 'Soirée jeux chez Léa', 'Repos et amis', '');
      B(s + 5, 'Après-midi', 'Table de marque et buvette', 'Basket', '13 h 30 à 17 h');
      B(s + 6, 'Matin', 'Marche en forêt', 'Repos et amis', '10 h à 12 h');
      B(s + 6, 'Après-midi', 'Repos', 'Repos et amis', '');
    });
    function E(k, h1, h2, titre, agenda, fam, lieu, invites) {
      var j = plus(L, k);
      evs.push({ id: 'demoe' + (++n), agenda: agenda, famille: fam, titre: titre, journee: !h1, debut: j + 'T' + (h1 || '00:00'), fin: (h1 ? j : plus(j, 1)) + 'T' + (h2 || '00:00'), lieu: lieu || '', invites: invites || [], description: '' });
    }
    [0, 7].forEach(function (s) {
      var C = 'Calendrier CCBB', P = 'Mon agenda';
      E(s, '18:30', '19:30', 'Réunion du bureau', P, 'Perso', 'Salle du club');
      E(s + 1, '12:15', '13:45', 'Déjeuner avec Paul', P, 'Perso', 'Restaurant du centre');
      E(s + 1, '17:30', '18:30', 'Séance de sport', P, 'Perso');
      E(s + 2, '14:00', '15:30', 'Entraînement U11', C, 'Basket', 'Gymnase');
      E(s + 2, '15:30', '17:00', 'Entraînement U13 garçons', C, 'Basket', 'Gymnase');
      E(s + 2, '19:00', '20:00', 'Visio avec Karim : contrat', P, 'Perso', 'Visio', ['karim@exemple.fr']);
      E(s + 3, '16:00', '17:00', 'Rendez-vous au club des Trois Vallées', P, 'Perso', 'Mairie', ['paul@exemple.fr']);
      E(s + 3, '18:30', '20:00', 'Entraînement U15 garçons 2', C, 'Basket', 'Gymnase');
      E(s + 4, '18:00', '19:30', 'Entraînement U13 garçons', C, 'Basket', 'Gymnase');
      E(s + 5, null, null, 'Fête du village', P, 'Perso');
      E(s + 5, '11:00', '12:30', 'Match U11 (domicile)', C, 'Basket', 'Gymnase');
      E(s + 5, '15:00', '16:45', 'Match U13 garçons (domicile)', C, 'Basket', 'Gymnase');
      E(s + 5, '18:00', '19:30', 'Match U18 filles (domicile)', C, 'Basket', 'Gymnase');
      E(s + 6, '12:30', '15:00', 'Repas de famille', P, 'Perso', 'À la maison');
    });
    cartes.push({ id: 'demofixe', titre: '🎂 Anniversaire de Léa', jour: plus(L, 4), heure: '', moment: 'Journée', type: 'Perso et amis', lieu: '', source: 'fixe:demo' });
    var plan = ['Définir l\'offre', 'Fixer les tarifs', 'Écrire la plaquette', 'Trouver deux clubs pour essayer'].map(function (t, i) {
      return { id: 'demok' + i, url: '', titre: 'Bloc 0' + (i + 1) + ' : ' + t, statut: i < 1 ? 'Fait' : i === 1 ? 'En cours' : 'À faire', bloc: true, domaine: 'Terrain Sud Conseil', proPerso: 'Pro', echeance: null, notes: '', message: '', envoyerA: '', projets: [] };
    });
    return {
      jour: auj, taches: taches, faites: [], cartes: cartes, blocs: blocs, evs: evs, plan: plan, energie: [], habitudes: [], bilan: null, tri: 0,
      rituels: [['Lire ma journée', '2 minutes'], ['Choisir mes 3 priorités', ''], ['Chanter', '15 minutes'], ['Lire les mails importants', ''], ['Bouger un peu', '10 minutes']].map(function (r, i) { return { id: 'demor' + i, titre: r[0], detail: r[1], fait: i === 0 }; }),
      veilles: [{ id: 'demov1', url: 'https://www.ffbb.com', sujet: 'Aides pour les clubs sportifs', domaine: 'Terrain Sud Conseil', pro: true, edition: plus(auj, -2), retenir: 'Exemple de veille : trois aides à regarder avant la fin du mois.' }],
      idees: [['Carte de fidélité pour la buvette', 'À trier', 'CCBB'], ['Vidéo de présentation d\'une minute', 'Retenue', 'Terrain Sud Conseil'], ['Tournoi de pétanque du club', 'Plus tard', 'CCBB']].map(function (x, i) { return { id: 'demoi' + i, url: '', titre: x[0], statut: x[1], domaine: x[2], detail: 'Idée inventée pour la démo.' }; }),
      equipe: [['Écrire le contenu des séances', 'Stéphane', 2], ['Relire le contrat', 'Jérémy', 1], ['Choisir le nom de l\'offre', 'Les deux', 4]].map(function (x, i) { return { id: 'demoq' + i, url: '', titre: x[0], statut: 'À faire', responsable: x[1], par: 'Jérémy', echeance: plus(auj, x[2]), priorite: i ? 'Moyenne' : 'Haute', notes: '' }; })
    };
  }

  // Le texte du matin est écrit à partir des mêmes données que la semaine
  function texteMatin(e) {
    var prio = e.cartes.filter(function (c) { return /^tache:/.test(c.source) && c.jour === auj; });
    return '## 🎯 Ce que tu fais aujourd\'hui\n' + prio.map(function (c, i) { return (i + 1) + '. **' + c.titre.replace(/^(⭐|✅)\s*/, '') + '**'; }).join('\n') +
      '\n## 🌙 Cette nuit, j\'ai rangé\n- 3 tâches créées (devis, minibus, cadeau de Léa)\n- 1 tâche fermée : commander les ballons\n- 1 idée gardée : carte de fidélité pour la buvette' + (e.tri ? '\n- Tri relancé à la main : rien de nouveau' : '') +
      '\n## ✉️ Mail\n- Mairie : question sur le créneau du gymnase';
  }
  function texteBilan(e) {
    var b = e.blocs.filter(function (x) { return x.jour === auj; });
    return '## 🧱 Mes blocs\n' + (b.map(function (x) { return '- ' + x.moment + ' · ' + x.titre + ' : ' + (x.fait ? 'fait' : x.moitie ? 'à moitié fait' : 'non coché'); }).join('\n') || '- Aucun bloc') +
      '\n## ✅ Fait aujourd\'hui\n' + (e.faites.map(function (t) { return '- ' + t.titre; }).join('\n') || '- Rien de coché pour l\'instant') +
      '\n## ⏳ Pas fait\n' + (e.taches.filter(function (t) { return t.echeance && t.echeance <= auj; }).map(function (t) { return '- ' + t.titre; }).join('\n') || '- Tout est fait') +
      '\n## 📅 Demain\n' + (e.blocs.filter(function (x) { return x.jour === plus(auj, 1); }).map(function (x) { return '- ' + (x.horaire || x.moment) + ' · ' + x.titre; }).join('\n') || '- Rien de prévu') +
      '\n## ❓ À confirmer\n1. Les blocs non cochés sont-ils faits ?\n2. Je reporte les tâches en retard à lundi ?';
  }

  window.demoOrbit = function (c, memoire) {
    var e; try { e = JSON.parse(memoire.getItem('nev:demo') || 'null'); } catch (err) { e = null; }
    if (!e || e.jour !== auj) { e = creer(); }
    function trouver(l, id) { return l.filter(function (x) { return x.id === id; })[0]; }
    function carte(prefixe, id) { return e.cartes.filter(function (x) { return x.source === prefixe + id; }); }
    function toutes() { return e.taches.concat(e.plan); }
    function finir(id, fait) {
      var de = fait ? e.taches : e.faites, vers = fait ? e.faites : e.taches, t = trouver(de, id) || trouver(e.plan, id); if (!t) { return; }
      t.statut = fait ? 'Fait' : 'À faire'; t.faitLe = fait ? auj : null;
      if (de.indexOf(t) !== -1) { de.splice(de.indexOf(t), 1); vers.push(t); }
      carte('tache:', id).forEach(function (k) { k.titre = k.titre.replace(/^(⭐|✅)/, fait ? '✅' : '⭐'); });
    }
    function dater(id, date) { var t = trouver(toutes(), id); if (t) { t.echeance = date; } if (date) { carte('tache:', id).forEach(function (k) { k.jour = date; }); } }
    var r = { ok: true };
    switch (c.action) {
      case 'lire': r = { v: 9, notion: true, matin: { titre: 'Aujourd\'hui, ' + jjmm(auj) + ' · préparé à ' + (e.tri ? e.tri : '6h41'), texte: texteMatin(e) }, bilan: e.bilan || { titre: 'Bilan du ' + jjmm(plus(auj, -1)), texte: '## ✅ Fait\n- Exemple de bilan d\'hier' } }; break;
      case 'trier': e.tri = new Date().toTimeString().slice(0, 5).replace(':', 'h'); r = 'ok'; break;
      case 'lancer': e.bilan = { titre: 'Bilan du ' + jjmm(auj) + ' · ' + new Date().toTimeString().slice(0, 5).replace(':', 'h'), texte: texteBilan(e) }; r = 'ok'; break;
      case 'taches': r = { aujourdhui: auj, taches: e.taches }; break;
      case 'faites': r = { taches: e.faites }; break;
      case 'cocher': finir(c.id, true); break;
      case 'decocher': finir(c.id, false); break;
      case 'reporter': dater(c.id, c.date); break;
      case 'tache_modifier':
        var t = trouver(toutes().concat(e.faites), c.id); if (t) {
          for (var k in c.champs) { if (k !== 'statut' && k !== 'echeance') { t[k] = c.champs[k]; } }
          if ('echeance' in c.champs) { dater(c.id, c.champs.echeance); }
          if (c.champs.statut) { if ((c.champs.statut === 'Fait') !== (t.statut === 'Fait')) { finir(c.id, c.champs.statut === 'Fait'); } t.statut = c.champs.statut; }
        } break;
      case 'semaine':
        var fin = plus(c.debut, (c.jours || 7) - 1), dedans = function (x) { return x.jour >= c.debut && x.jour <= fin; };
        r = { debut: c.debut, jours: c.jours, blocs: e.blocs.filter(dedans), cartes: e.cartes.filter(dedans), evenements: e.evs.filter(function (x) { return x.debut.slice(0, 10) <= fin && x.fin > c.debut + 'T00:00'; }).sort(function (a, b) { return a.debut < b.debut ? -1 : 1; }) }; break;
      case 'bloc': var b = trouver(e.blocs, c.id); if (b) { b.fait = c.etat === 'fait'; b.moitie = c.etat === 'moitie'; } break;
      case 'bloc_reporter': var bb = trouver(e.blocs, c.id); if (bb) { bb.jour = c.date; } break;
      case 'rituels': r = { rituels: e.rituels }; break;
      case 'rituel': trouver(e.rituels, c.id).fait = !!c.fait; break;
      case 'projets': r = { projets: [['Terrain Sud Conseil', 'Projet principal', 25], ['Club des Trois Vallées', 'Club pilote', 60], ['Caisse de la buvette', 'Appli', 90], ['Album photo du club', 'Perso', 5]].map(function (x, i) { return { id: 'demop' + i, url: '', titre: x[0], groupe: x[1], avancement: x[2], statut: 'En cours', phase: 'Production', prochaine: ['Fixer les tarifs', 'Écrire le diagnostic', 'Tester avec les bénévoles', 'Trier les photos'][i] }; }) }; break;
      case 'projet': r = { reste: 'Fixer les tarifs, puis écrire la plaquette.', taches: e.plan.concat(e.taches.filter(function (x) { return x.domaine === 'Terrain Sud Conseil'; }).slice(0, 4)) }; break;
      case 'contenu': r = { texte: '- Page inventée pour la démo' }; break;
      case 'idees': r = { idees: e.idees }; break;
      case 'idee_statut': trouver(e.idees, c.id).statut = c.statut; break;
      case 'equipe': r = { aujourdhui: auj, taches: e.equipe, projets: [], reunions: [{ id: 'demom', url: '', titre: 'Point d\'équipe', date: plus(auj, 2) + 'T10:00', avec: 'Stéphane', odj: 'Offre et tarifs' }] }; break;
      case 'equipe_statut': if (c.statut === 'Fait') { e.equipe = e.equipe.filter(function (x) { return x.id !== c.id; }); } break;
      case 'equipe_reporter': trouver(e.equipe, c.id).echeance = c.date; break;
      case 'equipe_ajouter': e.equipe.push({ id: 'demoq' + Date.now(), url: '', titre: c.titre, statut: 'À faire', responsable: c.responsable, par: 'Jérémy', echeance: c.echeance || null, notes: '' }); break;
      case 'prep': r = { mails: [] }; break;
      case 'veilles': r = { veilles: e.veilles }; break;
      case 'veille_lue': e.veilles = e.veilles.filter(function (x) { return x.id !== c.id; }); break;
      case 'habitudes': r = { faits: e.habitudes }; break;
      case 'habitude': e.habitudes = e.habitudes.filter(function (x) { return !(x[0] === c.date && x[1] === c.nom); }); if (c.fait) { e.habitudes.push([c.date, c.nom]); } break;
      case 'energie': e.energie = [[auj, c.valeur]]; break;
      case 'bilans': r = { faites: e.faites.map(function (x) { return { le: x.faitLe, domaine: x.domaine }; }), blocs: e.blocs.filter(function (x) { return x.jour <= auj; }), energie: e.energie }; break;
      default: r = { erreur: 'pas prévu dans la démo' };
    }
    memoire.setItem('nev:demo', JSON.stringify(e));
    return Promise.resolve(typeof r === 'string' ? r : JSON.stringify(r));
  };
})();
