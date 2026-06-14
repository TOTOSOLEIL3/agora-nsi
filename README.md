# AGORA NSI 💻

Site de révision du **bac de spécialité NSI (Numérique et Sciences Informatiques, Terminale générale, programme réforme 2019)**, jumeau d'[AGORA philo](https://agora-philo.fr) et [AGORA Maths](https://totosoleil3.github.io/agora-maths/). Mini-jeux + fiches de cours, pour réviser en jouant.

**Tout le programme : 14 chapitres**, ~576 questions. Pour chaque chapitre, une fiche (cours, mémo, méthodes, annales, piège) + 4 mini-jeux.

## Les 4 jeux (par chapitre)
- **QCM** — choisis la bonne réponse parmi les pièges classiques (souvent avec du code à lire).
- **Flashcards** — recto/verso, les notions clés à retourner.
- **Vrai / Faux** — démonte les contresens.
- **Quelle méthode ?** — la bonne approche pour chaque type de problème.

Plus **Le Grand Mélange** : 12 questions tirées au sort dans tous les chapitres.

## Les chapitres
Récursivité · POO · Algorithmes de tri · Diviser pour régner · Programmation dynamique · Algorithmes gloutons · Listes, piles & files · Dictionnaires & hachage · Arbres · Graphes · Bases de données & SQL · Architecture & systèmes · Réseaux & protocoles · Langages, paradigmes & calculabilité.

## Technique
- HTML/CSS/JS statiques, aucune dépendance de build, hébergé sur **GitHub Pages**.
- Code rendu en HTML (`<code>`/`<pre>`), complexités via **KaTeX** ($O(n\log n)$).
- Design « éditorial néo-brutaliste » partagé avec AGORA (`styles.css`).
- Contenu data-driven : un fichier `chapters/*.json` par chapitre, assemblé par `node build-data.cjs`. Validation : `node validate.cjs`.

XP, niveaux et records en local (`localStorage`, préfixe `agora_nsi_`).

> ⚠️ À chaque mise en prod : bumper `?v=N` sur les `<script>`/`<link>` dans `index.html` pour casser le cache.
