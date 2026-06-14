const fs = require('fs');
const order = ['recursivite', 'poo', 'tris', 'diviser-pour-regner', 'programmation-dynamique', 'gloutons', 'listes-piles-files', 'dictionnaires', 'arbres', 'graphes', 'bases-de-donnees', 'architecture-os', 'reseaux', 'langages-calculabilite'];
const chaps = order.map(id => {
  const d = JSON.parse(fs.readFileSync('chapters/' + id + '.json', 'utf8'));
  if (d.id !== id) throw new Error('id mismatch ' + id + ' vs ' + d.id);
  return d;
});
const header = `/* ============================================================
   AGORA NSI — Données de révision
   Numérique et Sciences Informatiques · Terminale générale
   Programme réforme 2019/2021 · Bac 2026.
   Rendu : KaTeX pour la complexité ($O(n^2)$…), HTML <code>/<pre> pour le code.
   ⚙️  Fichier généré : éditer les sources dans chapters/*.json puis
       relancer  node build-data.cjs  (NE PAS éditer à la main).
   ============================================================ */

const BAC_DATE = "2026-06-16";
const DAILY_GOAL = 30;

const LEVELS = [
  { xp: 0,    name: "Débutant·e" },
  { xp: 150,  name: "Codeur·euse" },
  { xp: 400,  name: "Algorithmicien·ne" },
  { xp: 800,  name: "Développeur·euse" },
  { xp: 1400, name: "Architecte logiciel" },
  { xp: 2200, name: "Hacker·euse éthique" },
  { xp: 3200, name: "Ingénieur·e système" },
  { xp: 4600, name: "Maître·sse du code" },
  { xp: 6500, name: "Légende du bac" }
];

`;
const body = 'const CHAPITRES = ' + JSON.stringify(chaps, null, 2) + ';\n';
fs.writeFileSync('data-nsi.js', header + body);
const fn = new Function(header + body + '\nreturn {CHAPITRES};');
const r = fn();
let tq = 0, tf = 0, tv = 0, tm = 0;
r.CHAPITRES.forEach(c => { tq += c.qcm.length; tf += c.flash.length; tv += c.vraifaux.length; tm += c.qmethode.length; });
console.log('OK data-nsi.js — ' + r.CHAPITRES.length + ' chapitres');
console.log('Total : ' + tq + ' QCM, ' + tf + ' flashcards, ' + tv + ' vrai/faux, ' + tm + ' « quelle méthode » = ' + (tq + tf + tv + tm) + ' items.');
