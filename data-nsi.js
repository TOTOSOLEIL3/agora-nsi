/* ============================================================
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

const CHAPITRES = [
  {
    "id": "recursivite",
    "tag": "Programmation",
    "title": "Récursivité",
    "intro": "Une fonction récursive est une fonction qui s'appelle elle-même. Au lieu de répéter une instruction avec une boucle, on résout un problème en le ramenant à une version plus petite du même problème, jusqu'à atteindre un cas simple qu'on sait résoudre directement. C'est un outil puissant pour les parcours d'arbres, le diviser-pour-régner et tout ce qui a une structure « emboîtée ». Mais attention : sans cas de base correct, on tombe dans une récursion infinie qui fait planter Python (<code>RecursionError</code>).",
    "objectifs": [
      "Définir une fonction récursive et distinguer cas de base et cas récursif",
      "Comprendre le rôle de la pile d'appels et savoir dérouler un appel récursif à la main",
      "Écrire des fonctions récursives classiques : factorielle, somme, puissance, Fibonacci",
      "Comparer récursivité et itération (lisibilité, coût, terminaison)",
      "Identifier les pièges : cas de base oublié, débordement de pile, complexité exponentielle de Fibonacci naïf"
    ],
    "cours": [
      {
        "t": "Définition : cas de base et cas récursif",
        "d": "Une fonction est <b>récursive</b> si elle s'appelle elle-même dans son propre corps. Toute fonction récursive doit comporter au moins un <b>cas de base</b> (condition d'arrêt qui renvoie un résultat sans nouvel appel) et un <b>cas récursif</b> (qui se rappelle sur un problème <i>plus petit</i> se rapprochant du cas de base). Exemple, la factorielle : <pre><code>def fact(n):\n    if n &lt;= 1:        # cas de base\n        return 1\n    return n * fact(n - 1)   # cas recursif</code></pre> Ici <code>fact(3)</code> = 3 × <code>fact(2)</code> = 3 × 2 × <code>fact(1)</code> = 3 × 2 × 1 = 6."
      },
      {
        "t": "La pile d'appels (call stack)",
        "d": "Quand une fonction en appelle une autre, Python <b>empile</b> un cadre (frame) contenant les variables locales et l'endroit où reprendre. Avec la récursivité, chaque appel non terminé reste empilé tant que les appels « enfants » ne sont pas finis : on descend (<i>empilement</i>) jusqu'au cas de base, puis on remonte (<i>dépilement</i>) en combinant les résultats. Pour <code>fact(3)</code>, on empile fact(3), fact(2), fact(1) ; fact(1) renvoie 1, puis fact(2) renvoie 2, puis fact(3) renvoie 6. La taille maximale de la pile est la <b>profondeur de récursion</b>."
      },
      {
        "t": "Récursivité linéaire vs récursivité multiple",
        "d": "On parle de récursivité <b>linéaire</b> (ou simple) quand chaque appel ne déclenche qu'un seul appel récursif (factorielle, somme, puissance). On parle de récursivité <b>multiple</b> quand un appel en déclenche plusieurs : Fibonacci naïf appelle <code>fib(n-1)</code> ET <code>fib(n-2)</code>, ce qui donne un arbre d'appels qui explose. <pre><code>def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</code></pre> Cette version recalcule sans cesse les mêmes valeurs : sa complexité est $O(2^n)$, exponentielle. Une version itérative (ou mémoïsée) est en $O(n)$."
      },
      {
        "t": "Terminaison et débordement de pile",
        "d": "Une fonction récursive <b>termine</b> si chaque appel récursif se rapproche strictement du cas de base et que celui-ci est atteignable (souvent : un argument entier qui décroît vers 0). Si on oublie le cas de base, ou si on s'en éloigne, les appels s'enchaînent à l'infini : Python limite la profondeur (≈ 1000 par défaut) et lève une <code>RecursionError: maximum recursion depth exceeded</code>. On peut consulter ou modifier cette limite avec <code>sys.getrecursionlimit()</code> et <code>sys.setrecursionlimit()</code>, mais augmenter la limite ne corrige pas un cas de base manquant."
      },
      {
        "t": "Récursivité vs itération",
        "d": "Tout calcul récursif peut s'écrire de façon <b>itérative</b> (avec une boucle) et inversement. La version récursive est souvent plus <b>lisible</b> et colle à la définition mathématique ou à la structure des données (arbres, fractales, diviser-pour-régner). La version itérative consomme en général <b>moins de mémoire</b> (pas de pile d'appels qui grandit) et évite le risque de <code>RecursionError</code>. Exemple itératif de la factorielle : <pre><code>def fact_iter(n):\n    r = 1\n    for k in range(2, n + 1):\n        r = r * k\n    return r</code></pre>"
      }
    ],
    "formulaireTitre": "Fonctions récursives classiques et leur complexité",
    "formulaire": [
      [
        "Factorielle <code>fact(n)</code>",
        "renvoie 1 si n&lt;=1, sinon n*fact(n-1) — $O(n)$"
      ],
      [
        "Somme 0..n <code>somme(n)</code>",
        "renvoie 0 si n==0, sinon n+somme(n-1) — $O(n)$"
      ],
      [
        "Puissance <code>puiss(x,n)</code>",
        "renvoie 1 si n==0, sinon x*puiss(x,n-1) — $O(n)$"
      ],
      [
        "Exponentiation rapide",
        "x^n via x^(n/2) au carré — $O(\\log n)$"
      ],
      [
        "Fibonacci naïf <code>fib(n)</code>",
        "fib(n-1)+fib(n-2) — exponentiel $O(2^n)$"
      ],
      [
        "Fibonacci itératif / mémoïsé",
        "linéaire $O(n)$"
      ],
      [
        "Recherche dichotomique récursive",
        "$O(\\log n)$ sur tableau trié"
      ],
      [
        "Parcours d'un arbre (taille, hauteur)",
        "$O(n)$, n = nombre de noeuds"
      ],
      [
        "Inversion d'une chaîne",
        "renvoie '' si vide, sinon ch[-1]+inverse(ch[:-1]) — $O(n)$"
      ],
      [
        "PGCD d'Euclide récursif",
        "pgcd(a,b)=pgcd(b, a%b), cas de base b==0"
      ]
    ],
    "methodes": [
      {
        "t": "Écrire une fonction récursive correcte",
        "etapes": [
          "Identifier le cas de base : la plus petite entrée qu'on sait résoudre directement (souvent n==0, n==1, liste vide).",
          "Écrire le return du cas de base, sans appel récursif.",
          "Écrire le cas récursif en supposant que la fonction « marche déjà » sur l'entrée plus petite (hypothèse de récurrence).",
          "Vérifier que l'argument se rapproche strictement du cas de base à chaque appel (sinon récursion infinie).",
          "Tester sur de petites valeurs en déroulant la pile à la main."
        ]
      },
      {
        "t": "Dérouler un appel récursif à la main",
        "etapes": [
          "Partir de l'appel initial, ex. fact(3).",
          "Empiler chaque appel en remplaçant n par sa valeur jusqu'au cas de base (fact(3)->fact(2)->fact(1)).",
          "Au cas de base, écrire la valeur renvoyée (fact(1)=1).",
          "Remonter en dépilant : substituer chaque résultat dans l'appel parent (fact(2)=2*1=2, fact(3)=3*2=6).",
          "Le résultat final est la valeur renvoyée par l'appel initial."
        ]
      },
      {
        "t": "Transformer une récursion en itération",
        "etapes": [
          "Repérer la variable qui décroît (le paramètre du cas récursif).",
          "Créer un accumulateur initialisé à la valeur du cas de base.",
          "Remplacer l'appel récursif par une boucle for ou while qui combine l'accumulateur à chaque étape.",
          "Renvoyer l'accumulateur à la fin.",
          "Cela supprime la pile d'appels et donc le risque de RecursionError."
        ]
      }
    ],
    "annales": [
      {
        "y": 2025,
        "s": "Fonction récursive de parcours d'un arbre binaire (calcul de taille / hauteur) et déroulé des appels",
        "loc": "Métropole"
      },
      {
        "y": 2024,
        "s": "Écriture d'une fonction récursive sur une liste et comparaison avec sa version itérative",
        "loc": "Amérique du Nord"
      },
      {
        "y": 2023,
        "s": "Récursivité et pile d'appels : compléter une fonction récursive et identifier le cas de base",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège classique : oublier le cas de base (ou ne jamais l'atteindre) => récursion infinie et <code>RecursionError</code>. Deuxième piège : croire que Fibonacci récursif naïf est efficace alors qu'il est exponentiel $O(2^n)$ car il recalcule les mêmes valeurs (utiliser la mémoïsation ou l'itératif en $O(n)$). Troisième piège : confondre cas de base et cas récursif, ou écrire un appel récursif qui ne se rapproche pas de l'arrêt (ex. <code>fact(n)</code> qui appelle <code>fact(n)</code> au lieu de <code>fact(n-1)</code>).",
    "qcm": [
      {
        "q": "Qu'est-ce qu'une fonction récursive ?",
        "opts": [
          "Une fonction qui contient une boucle while",
          "Une fonction qui s'appelle elle-même",
          "Une fonction qui renvoie plusieurs valeurs",
          "Une fonction sans argument"
        ],
        "ok": 1,
        "why": "La récursivité, c'est exactement une fonction qui s'appelle elle-même dans son propre corps."
      },
      {
        "q": "À quoi sert le cas de base dans une fonction récursive ?",
        "opts": [
          "À accélérer le calcul",
          "À arrêter la récursion en renvoyant un résultat sans nouvel appel",
          "À déclarer les variables",
          "À gérer les exceptions"
        ],
        "ok": 1,
        "why": "Le cas de base est la condition d'arrêt : il renvoie directement un résultat, ce qui stoppe la descente récursive."
      },
      {
        "q": "Que se passe-t-il si on oublie le cas de base ?",
        "opts": [
          "La fonction renvoie 0",
          "La fonction est plus rapide",
          "La récursion devient infinie et lève une RecursionError",
          "Python ignore la fonction"
        ],
        "ok": 2,
        "why": "Sans cas de base, les appels s'enchaînent sans fin jusqu'à dépasser la limite de profondeur : RecursionError."
      },
      {
        "q": "Quelle est la complexité de la fonction Fibonacci récursive naïve fib(n) ?",
        "opts": [
          "$O(2^n)$",
          "$O(n)$",
          "$O(\\log n)$",
          "$O(1)$"
        ],
        "ok": 0,
        "why": "Chaque appel en déclenche deux autres, et les mêmes valeurs sont recalculées : la complexité est exponentielle $O(2^n)$."
      },
      {
        "q": "Que renvoie cette fonction pour fact(4) ?\n<pre><code>def fact(n):\n    if n &lt;= 1:\n        return 1\n    return n * fact(n - 1)</code></pre>",
        "opts": [
          "10",
          "16",
          "24",
          "4"
        ],
        "ok": 2,
        "why": "fact(4) = 4*3*2*1 = 24. C'est la factorielle de 4."
      },
      {
        "q": "Comment s'appelle la zone mémoire qui empile les appels de fonction en attente ?",
        "opts": [
          "La file d'attente",
          "La pile d'appels (call stack)",
          "Le tas (heap)",
          "Le cache"
        ],
        "ok": 1,
        "why": "Les appels de fonction sont gérés par la pile d'appels (call stack) : LIFO, dernier empilé, premier dépilé."
      },
      {
        "q": "Quelle exception Python est levée quand la profondeur de récursion est dépassée ?",
        "opts": [
          "ValueError",
          "IndexError",
          "RecursionError",
          "OverflowError"
        ],
        "ok": 2,
        "why": "Python lève RecursionError: maximum recursion depth exceeded quand la pile dépasse la limite (≈ 1000)."
      },
      {
        "q": "Quelle affirmation est vraie sur récursivité et itération ?",
        "opts": [
          "Un calcul récursif ne peut jamais s'écrire de façon itérative",
          "Tout calcul récursif peut aussi s'écrire de façon itérative",
          "L'itératif lève toujours une RecursionError",
          "La récursivité est toujours plus rapide"
        ],
        "ok": 1,
        "why": "Récursivité et itération sont équivalentes en puissance : tout calcul récursif a une version itérative et inversement."
      },
      {
        "q": "Dans une récursivité dite « multiple », un appel...",
        "opts": [
          "ne déclenche aucun appel récursif",
          "déclenche exactement un appel récursif",
          "déclenche plusieurs appels récursifs",
          "ne possède pas de cas de base"
        ],
        "ok": 2,
        "why": "Récursivité multiple = un appel en déclenche plusieurs (ex. Fibonacci appelle fib(n-1) et fib(n-2))."
      },
      {
        "q": "Que renvoie somme(3) ?\n<pre><code>def somme(n):\n    if n == 0:\n        return 0\n    return n + somme(n - 1)</code></pre>",
        "opts": [
          "3",
          "6",
          "0",
          "9"
        ],
        "ok": 1,
        "why": "somme(3) = 3 + 2 + 1 + 0 = 6 : c'est la somme des entiers de 0 à n."
      },
      {
        "q": "Quelle condition garantit la terminaison d'une fonction récursive ?",
        "opts": [
          "L'argument augmente à chaque appel",
          "Chaque appel se rapproche strictement d'un cas de base atteignable",
          "On utilise sys.setrecursionlimit",
          "La fonction ne prend aucun paramètre"
        ],
        "ok": 1,
        "why": "Il faut que chaque appel se rapproche du cas de base et que ce cas soit atteignable, sinon la récursion ne s'arrête pas."
      },
      {
        "q": "Quel est l'avantage principal d'une version itérative par rapport à la récursive équivalente ?",
        "opts": [
          "Elle est toujours plus lisible",
          "Elle évite la pile d'appels et donc le risque de RecursionError",
          "Elle donne un résultat différent",
          "Elle n'a pas besoin de cas de base"
        ],
        "ok": 1,
        "why": "L'itératif n'empile pas de cadres d'appel : il consomme moins de mémoire et évite le débordement de pile."
      }
    ],
    "flash": [
      {
        "front": "Qu'est-ce qu'une fonction récursive ?",
        "back": "Une fonction qui s'appelle elle-même."
      },
      {
        "front": "Quels sont les deux ingrédients indispensables d'une fonction récursive ?",
        "back": "Un cas de base (arrêt) et un cas récursif (appel sur un problème plus petit)."
      },
      {
        "front": "Rôle du cas de base ?",
        "back": "Stopper la récursion en renvoyant un résultat sans nouvel appel."
      },
      {
        "front": "Que se passe-t-il sans cas de base atteignable ?",
        "back": "Récursion infinie => RecursionError (dépassement de la pile)."
      },
      {
        "front": "Complexité de Fibonacci récursif naïf ?",
        "back": "$O(2^n)$ (exponentielle, valeurs recalculées)."
      },
      {
        "front": "Complexité de Fibonacci itératif ou mémoïsé ?",
        "back": "$O(n)$ (linéaire)."
      },
      {
        "front": "Comment s'appelle la mémoire qui gère les appels en attente ?",
        "back": "La pile d'appels (call stack)."
      },
      {
        "front": "Factorielle récursive en Python ?",
        "back": "def fact(n): return 1 if n&lt;=1 else n*fact(n-1)"
      },
      {
        "front": "Récursivité linéaire vs multiple ?",
        "back": "Linéaire = 1 appel récursif par appel ; multiple = plusieurs (ex. Fibonacci)."
      },
      {
        "front": "Comment vérifier la limite de récursion en Python ?",
        "back": "sys.getrecursionlimit() (et sys.setrecursionlimit pour la changer)."
      },
      {
        "front": "Condition de terminaison d'une récursion ?",
        "back": "Chaque appel se rapproche strictement d'un cas de base atteignable."
      },
      {
        "front": "Avantage de l'itératif sur le récursif ?",
        "back": "Pas de pile d'appels qui grandit : moins de mémoire, pas de RecursionError."
      }
    ],
    "vraifaux": [
      {
        "q": "Une fonction récursive doit obligatoirement avoir un cas de base.",
        "v": true,
        "why": "Sans cas de base, la récursion ne s'arrête jamais : RecursionError."
      },
      {
        "q": "Fibonacci récursif naïf a une complexité linéaire $O(n)$.",
        "v": false,
        "why": "Il est exponentiel $O(2^n)$ car il recalcule les mêmes valeurs ; c'est la version itérative/mémoïsée qui est en $O(n)$."
      },
      {
        "q": "Tout calcul récursif peut aussi s'écrire de manière itérative.",
        "v": true,
        "why": "Récursivité et itération sont équivalentes en puissance d'expression."
      },
      {
        "q": "Les appels récursifs sont gérés par la pile d'appels.",
        "v": true,
        "why": "Chaque appel non terminé est empilé, puis dépilé quand il renvoie son résultat."
      },
      {
        "q": "Augmenter sys.setrecursionlimit corrige un cas de base manquant.",
        "v": false,
        "why": "Cela repousse seulement la limite ; sans cas de base, la récursion reste infinie."
      },
      {
        "q": "Dans la récursivité multiple, un appel déclenche plusieurs appels récursifs.",
        "v": true,
        "why": "C'est exactement la définition (ex. fib(n-1)+fib(n-2))."
      },
      {
        "q": "Une version itérative consomme en général moins de mémoire que la version récursive équivalente.",
        "v": true,
        "why": "L'itératif n'empile pas de cadres d'appel, contrairement au récursif."
      },
      {
        "q": "fact(0) avec le cas de base n&lt;=1 renvoie 0.",
        "v": false,
        "why": "Le cas de base renvoie 1 (0! = 1), pas 0."
      },
      {
        "q": "La profondeur de récursion correspond à la taille maximale atteinte par la pile d'appels.",
        "v": true,
        "why": "C'est le nombre maximal d'appels empilés simultanément."
      },
      {
        "q": "Une fonction récursive est forcément plus rapide que son équivalent itératif.",
        "v": false,
        "why": "Faux : elle est souvent plus lisible mais pas plus rapide, et peut être bien plus lente (Fibonacci naïf)."
      }
    ],
    "qmethode": [
      {
        "q": "On veut calculer n! sans risque de RecursionError pour de très grands n. Quelle approche choisir ?",
        "opts": [
          "Une boucle itérative avec accumulateur",
          "Fibonacci récursif",
          "Augmenter setrecursionlimit à l'infini",
          "Supprimer le cas de base"
        ],
        "ok": 0,
        "why": "L'itératif n'empile pas d'appels : pas de débordement de pile, quel que soit n."
      },
      {
        "q": "Comment rendre Fibonacci récursif efficace (passer de $O(2^n)$ à $O(n)$) ?",
        "opts": [
          "Mémoïser les résultats déjà calculés",
          "Retirer le cas de base",
          "Ajouter un troisième appel récursif",
          "Augmenter la limite de récursion"
        ],
        "ok": 0,
        "why": "La mémoïsation stocke les valeurs déjà calculées et évite de les recalculer : on passe en $O(n)$."
      },
      {
        "q": "Pour parcourir un arbre binaire et compter ses noeuds, quelle technique est la plus naturelle ?",
        "opts": [
          "Une fonction récursive (1 + appel sur sous-arbre gauche + appel sur sous-arbre droit)",
          "Une seule boucle for",
          "Une recherche dichotomique",
          "Un tri par insertion"
        ],
        "ok": 0,
        "why": "Les arbres ont une structure récursive : compter = 1 + taille(gauche) + taille(droite), cas de base = arbre vide."
      },
      {
        "q": "Une fonction récursive boucle à l'infini. Quelle est la première chose à vérifier ?",
        "opts": [
          "Que le cas de base existe et est atteint, et que l'argument se rapproche de l'arrêt",
          "La vitesse du processeur",
          "La version de Python",
          "La taille de l'écran"
        ],
        "ok": 0,
        "why": "Une récursion infinie vient presque toujours d'un cas de base manquant ou d'un argument qui ne décroît pas."
      },
      {
        "q": "On veut calculer x^n en $O(\\log n)$ de façon récursive. Quelle méthode ?",
        "opts": [
          "Exponentiation rapide : x^n = (x^(n/2))^2 (et *x si n impair)",
          "x*x*...*x avec n appels",
          "fib(n)",
          "Une recherche linéaire"
        ],
        "ok": 0,
        "why": "L'exponentiation rapide divise l'exposant par 2 à chaque étape : $O(\\log n)$ au lieu de $O(n)$."
      },
      {
        "q": "Pour inverser une chaîne de caractères récursivement, quel est le bon cas de base ?",
        "opts": [
          "La chaîne vide (renvoyer '')",
          "Une chaîne de 100 caractères",
          "Quand n vaut 2^n",
          "Il n'en faut pas"
        ],
        "ok": 0,
        "why": "Le cas de base est la plus petite entrée : la chaîne vide, dont l'inverse est elle-même ('')."
      },
      {
        "q": "Quand préférer une solution récursive à une solution itérative ?",
        "opts": [
          "Quand le problème a une structure naturellement récursive (arbres, diviser-pour-régner) et que la lisibilité prime",
          "Toujours, c'est plus rapide",
          "Jamais, c'est interdit au bac",
          "Uniquement pour les très grandes données"
        ],
        "ok": 0,
        "why": "La récursivité brille sur les structures emboîtées (arbres, fractales, diviser-pour-régner) où elle est plus lisible."
      }
    ]
  },
  {
    "id": "poo",
    "tag": "Programmation",
    "title": "Programmation orientée objet",
    "intro": "La programmation orientée objet (POO) est un paradigme qui consiste à regrouper, dans une même entité appelée <b>objet</b>, des <b>données</b> (les attributs) et des <b>traitements</b> qui agissent sur ces données (les méthodes). En Python, on décrit un type d'objets grâce à une <b>classe</b>, qui sert de modèle. À partir de cette classe, on crée des <b>instances</b> (les objets concrets). Ce chapitre couvre le vocabulaire exact attendu au bac, la définition d'une classe, le constructeur, le rôle de self, et la notion d'encapsulation.",
    "objectifs": [
      "Connaître et employer le vocabulaire exact : classe, objet (instance), attribut, méthode.",
      "Définir une classe en Python avec le mot-clé <code>class</code> et un constructeur <code>__init__</code>.",
      "Comprendre le rôle de <code>self</code> et instancier un objet (créer une instance).",
      "Distinguer attribut et méthode, et distinguer la classe (le modèle) de l'instance (l'objet créé).",
      "Écrire et utiliser la méthode spéciale <code>__str__</code> pour l'affichage d'un objet.",
      "Comprendre la notion d'encapsulation (regrouper données et traitements, contrôler l'accès)."
    ],
    "cours": [
      {
        "t": "Classe, objet, attribut, méthode",
        "d": "Une <b>classe</b> est un modèle (un plan de construction) qui décrit une catégorie d'objets. Un <b>objet</b>, aussi appelé <b>instance</b>, est un exemplaire concret créé à partir d'une classe. Un <b>attribut</b> est une variable attachée à un objet (sa donnée, son état). Une <b>méthode</b> est une fonction définie dans la classe qui agit sur l'objet (son comportement). Exemple : la classe <code>Point</code> est le modèle ; <code>p = Point(2, 3)</code> est un objet ; <code>x</code> et <code>y</code> sont des attributs ; <code>distance_origine()</code> est une méthode."
      },
      {
        "t": "Définir une classe et le constructeur __init__",
        "d": "On définit une classe avec le mot-clé <code>class</code> suivi du nom de la classe (par convention avec une majuscule). Le <b>constructeur</b> est la méthode spéciale <code>__init__(self, ...)</code> ; il est appelé automatiquement au moment de l'instanciation et sert à initialiser les <b>attributs d'instance</b>.<pre><code>class Point:\\n    def __init__(self, x, y):\\n        self.x = x\\n        self.y = y</code></pre>Ici <code>self.x</code> et <code>self.y</code> sont les attributs d'instance, créés à partir des paramètres <code>x</code> et <code>y</code>."
      },
      {
        "t": "Le rôle de self",
        "d": "<code>self</code> désigne l'<b>objet courant</b>, c'est-à-dire l'instance sur laquelle la méthode est appelée. Il doit être le <b>premier paramètre</b> de chaque méthode d'instance. Quand on écrit <code>p.distance_origine()</code>, Python passe automatiquement <code>p</code> comme valeur de <code>self</code> : on n'écrit donc pas l'objet entre les parenthèses. Pour accéder à un attribut ou appeler une autre méthode depuis l'intérieur de la classe, on écrit <code>self.attribut</code> ou <code>self.methode()</code>."
      },
      {
        "t": "Instanciation et appel de méthode",
        "d": "<b>Instancier</b>, c'est créer un objet en appelant la classe comme une fonction : <code>p = Point(2, 3)</code>. Cet appel déclenche <code>__init__</code>. On accède ensuite à un attribut avec <code>p.x</code> et on appelle une méthode avec <code>p.distance_origine()</code>.<pre><code>class Point:\\n    def __init__(self, x, y):\\n        self.x = x\\n        self.y = y\\n    def distance_origine(self):\\n        return (self.x ** 2 + self.y ** 2) ** 0.5\\n\\np = Point(3, 4)\\nprint(p.x)                    # 3\\nprint(p.distance_origine())   # 5.0</code></pre>"
      },
      {
        "t": "Méthode spéciale __str__ et encapsulation",
        "d": "La méthode spéciale <code>__str__(self)</code> renvoie une <b>chaîne de caractères</b> décrivant l'objet ; elle est utilisée automatiquement par <code>print()</code> et <code>str()</code>.<pre><code>class Point:\\n    def __init__(self, x, y):\\n        self.x = x\\n        self.y = y\\n    def __str__(self):\\n        return \\\"Point(\\\" + str(self.x) + \\\", \\\" + str(self.y) + \\\")\\\"\\n\\nprint(Point(1, 2))   # Point(1, 2)</code></pre>L'<b>encapsulation</b> consiste à regrouper dans l'objet ses données et les traitements associés, et à n'exposer que ce qui est utile, en passant par les méthodes plutôt qu'en manipulant directement les attributs. Cela protège l'état interne de l'objet et facilite la maintenance."
      }
    ],
    "formulaireTitre": "Squelette et syntaxe d'une classe",
    "formulaire": [
      [
        "Définir une classe",
        "<code>class Point:</code>"
      ],
      [
        "Constructeur",
        "<code>def __init__(self, x, y):</code>"
      ],
      [
        "Créer un attribut d'instance",
        "<code>self.x = x</code>"
      ],
      [
        "Définir une méthode",
        "<code>def deplacer(self, dx):</code>"
      ],
      [
        "Instancier un objet",
        "<code>p = Point(2, 3)</code>"
      ],
      [
        "Lire un attribut",
        "<code>p.x</code>"
      ],
      [
        "Appeler une méthode",
        "<code>p.distance_origine()</code>"
      ],
      [
        "Affichage personnalisé",
        "<code>def __str__(self):</code> ... <code>return ...</code>"
      ],
      [
        "Premier paramètre obligatoire",
        "<code>self</code> (l'objet courant)"
      ]
    ],
    "methodes": [
      {
        "t": "Écrire une classe complète",
        "etapes": [
          "Choisir un nom de classe avec une majuscule : <code>class Compte:</code>.",
          "Définir le constructeur <code>def __init__(self, ...):</code> avec <code>self</code> en premier paramètre.",
          "Initialiser chaque attribut d'instance avec <code>self.attribut = ...</code>.",
          "Ajouter les méthodes, chacune ayant <code>self</code> comme premier paramètre.",
          "Ajouter éventuellement <code>__str__(self)</code> pour un affichage lisible."
        ]
      },
      {
        "t": "Utiliser une classe (instancier et manipuler)",
        "etapes": [
          "Créer un objet en appelant la classe : <code>c = Compte(\\\"Théo\\\", 100)</code>.",
          "Accéder à un attribut : <code>c.solde</code>.",
          "Appeler une méthode (sans repasser l'objet) : <code>c.deposer(50)</code>.",
          "Afficher l'objet avec <code>print(c)</code> si <code>__str__</code> est définie."
        ]
      },
      {
        "t": "Repérer attribut ou méthode",
        "etapes": [
          "Un attribut stocke une donnée : on y accède sans parenthèses (<code>c.solde</code>).",
          "Une méthode est un traitement : on l'appelle avec des parenthèses (<code>c.deposer(50)</code>).",
          "Dans la classe, un attribut s'écrit <code>self.solde</code> et une méthode <code>def deposer(self, ...):</code>."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Définir une classe Pile (POO) avec ses méthodes empiler, depiler et est_vide, puis l'utiliser comme structure de données.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Compléter une classe modélisant une file ou une carte : écrire le constructeur __init__, initialiser les attributs et coder une méthode.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Implémenter une structure de données (pile/file) sous forme de classe Python : identifier attributs et méthodes, écrire __init__.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège n°1 est d'oublier <code>self</code> en premier paramètre des méthodes : sans lui, l'appel <code>p.methode()</code> provoque une erreur. Pièges fréquents aussi : confondre la <b>classe</b> (le modèle) et l'<b>instance</b> (l'objet créé) ; confondre un <b>attribut</b> (donnée, sans parenthèses) et une <b>méthode</b> (traitement, avec parenthèses) ; oublier d'initialiser un attribut dans <code>__init__</code> ; et croire qu'on peut utiliser un objet sans l'avoir instancié (c'est l'instanciation <code>p = Point(2, 3)</code> qui appelle <code>__init__</code>).",
    "qcm": [
      {
        "q": "Comment s'appelle un exemplaire concret créé à partir d'une classe ?",
        "opts": [
          "Un attribut",
          "Une instance",
          "Une méthode",
          "Un constructeur"
        ],
        "ok": 1,
        "why": "Un exemplaire concret d'une classe est appelé une instance (ou objet). La classe n'est que le modèle."
      },
      {
        "q": "Quel mot-clé permet de définir une classe en Python ?",
        "opts": [
          "<code>def</code>",
          "<code>object</code>",
          "<code>class</code>",
          "<code>new</code>"
        ],
        "ok": 2,
        "why": "On définit une classe avec le mot-clé <code>class</code>. <code>def</code> sert pour les fonctions et méthodes."
      },
      {
        "q": "Quel est le nom de la méthode appelée automatiquement lors de l'instanciation (le constructeur) ?",
        "opts": [
          "<code>__init__</code>",
          "<code>__str__</code>",
          "<code>__new__</code>",
          "<code>__main__</code>"
        ],
        "ok": 0,
        "why": "Le constructeur est <code>__init__(self, ...)</code> ; il initialise les attributs d'instance dès la création de l'objet."
      },
      {
        "q": "Que désigne <code>self</code> dans une méthode ?",
        "opts": [
          "La classe elle-même",
          "L'objet (l'instance) sur lequel la méthode est appelée",
          "Le module courant",
          "Un attribut nommé self"
        ],
        "ok": 1,
        "why": "<code>self</code> désigne l'objet courant, c'est-à-dire l'instance sur laquelle la méthode est appelée."
      },
      {
        "q": "Soit la classe <code>Point</code> avec <code>__init__(self, x, y)</code>. Comment crée-t-on un objet ?",
        "opts": [
          "<code>Point.x = 2</code>",
          "<code>p = Point(2, 3)</code>",
          "<code>p = new Point(2, 3)</code>",
          "<code>p = Point.__init__(2, 3)</code>"
        ],
        "ok": 1,
        "why": "On instancie en appelant la classe comme une fonction : <code>p = Point(2, 3)</code>. Cet appel déclenche <code>__init__</code>."
      },
      {
        "q": "Dans <code>def __init__(self, x, y):</code>, que sont <code>x</code> et <code>y</code> ?",
        "opts": [
          "Des méthodes",
          "Des classes",
          "Des paramètres du constructeur",
          "Des instances"
        ],
        "ok": 2,
        "why": "<code>x</code> et <code>y</code> sont les paramètres du constructeur, utilisés pour initialiser les attributs d'instance <code>self.x</code> et <code>self.y</code>."
      },
      {
        "q": "Comment appelle-t-on une méthode <code>distance()</code> sur un objet <code>p</code> ?",
        "opts": [
          "<code>distance(p)</code>",
          "<code>p.distance</code>",
          "<code>p.distance()</code>",
          "<code>Point.distance</code>"
        ],
        "ok": 2,
        "why": "On appelle une méthode avec la notation pointée et des parenthèses : <code>p.distance()</code>. Python passe automatiquement <code>p</code> comme <code>self</code>."
      },
      {
        "q": "Quelle méthode spéciale est utilisée par <code>print(p)</code> pour afficher un objet ?",
        "opts": [
          "<code>__print__</code>",
          "<code>__repr__</code>",
          "<code>__str__</code>",
          "<code>__show__</code>"
        ],
        "ok": 2,
        "why": "<code>print()</code> utilise la méthode <code>__str__(self)</code>, qui doit renvoyer une chaîne de caractères décrivant l'objet."
      },
      {
        "q": "Quelle est la différence entre un attribut et une méthode ?",
        "opts": [
          "Un attribut est une donnée de l'objet, une méthode est un traitement",
          "Un attribut a des parenthèses, une méthode non",
          "Il n'y a aucune différence",
          "Une méthode stocke une valeur, un attribut s'exécute"
        ],
        "ok": 0,
        "why": "Un attribut stocke une donnée (l'état de l'objet) ; une méthode est une fonction qui agit sur l'objet (son comportement) et s'appelle avec des parenthèses."
      },
      {
        "q": "À l'intérieur d'une méthode, comment accède-t-on à l'attribut <code>solde</code> de l'objet courant ?",
        "opts": [
          "<code>solde</code>",
          "<code>this.solde</code>",
          "<code>self.solde</code>",
          "<code>Compte.solde</code>"
        ],
        "ok": 2,
        "why": "Depuis l'intérieur de la classe, on accède à un attribut d'instance avec <code>self.solde</code>. Python n'utilise pas <code>this</code>."
      },
      {
        "q": "En quoi consiste l'encapsulation ?",
        "opts": [
          "À copier une classe dans une autre",
          "À regrouper données et traitements dans l'objet et contrôler l'accès aux données",
          "À exécuter plusieurs objets en parallèle",
          "À supprimer les attributs inutiles"
        ],
        "ok": 1,
        "why": "L'encapsulation regroupe dans l'objet ses données et les traitements associés, et privilégie l'accès via les méthodes pour protéger l'état interne."
      },
      {
        "q": "Que se passe-t-il si on oublie <code>self</code> dans la définition d'une méthode d'instance ?",
        "opts": [
          "Rien, c'est optionnel",
          "L'appel de la méthode sur un objet provoque une erreur",
          "La classe ne peut pas être définie",
          "L'objet devient une classe"
        ],
        "ok": 1,
        "why": "Sans <code>self</code> en premier paramètre, l'objet passé automatiquement par Python n'a pas de paramètre où aller : l'appel <code>p.methode()</code> lève une erreur d'arguments."
      }
    ],
    "flash": [
      {
        "front": "Qu'est-ce qu'une classe ?",
        "back": "Un modèle (plan) qui décrit une catégorie d'objets : ses attributs et ses méthodes."
      },
      {
        "front": "Qu'est-ce qu'un objet (ou instance) ?",
        "back": "Un exemplaire concret créé à partir d'une classe, possédant ses propres valeurs d'attributs."
      },
      {
        "front": "Qu'est-ce qu'un attribut ?",
        "back": "Une variable attachée à un objet : elle stocke une donnée (l'état de l'objet)."
      },
      {
        "front": "Qu'est-ce qu'une méthode ?",
        "back": "Une fonction définie dans une classe qui agit sur l'objet (son comportement)."
      },
      {
        "front": "À quoi sert <code>__init__</code> ?",
        "back": "C'est le constructeur : appelé à l'instanciation, il initialise les attributs d'instance."
      },
      {
        "front": "Que désigne <code>self</code> ?",
        "back": "L'objet courant : l'instance sur laquelle la méthode est appelée. C'est le 1er paramètre de chaque méthode."
      },
      {
        "front": "Comment instancier un objet de la classe <code>Point</code> ?",
        "back": "<code>p = Point(2, 3)</code> — on appelle la classe comme une fonction, ce qui déclenche <code>__init__</code>."
      },
      {
        "front": "Comment appeler la méthode <code>aire()</code> sur un objet <code>r</code> ?",
        "back": "<code>r.aire()</code> — notation pointée avec parenthèses ; <code>r</code> est passé comme <code>self</code>."
      },
      {
        "front": "À quoi sert <code>__str__</code> ?",
        "back": "À renvoyer une chaîne décrivant l'objet ; utilisée automatiquement par <code>print()</code> et <code>str()</code>."
      },
      {
        "front": "Comment créer un attribut d'instance dans le constructeur ?",
        "back": "<code>self.nom = valeur</code> à l'intérieur de <code>__init__</code>."
      },
      {
        "front": "Qu'est-ce que l'encapsulation ?",
        "back": "Regrouper dans l'objet ses données et ses traitements, et contrôler l'accès aux données via les méthodes."
      },
      {
        "front": "Différence attribut / méthode à l'usage ?",
        "back": "Attribut : <code>obj.x</code> (sans parenthèses). Méthode : <code>obj.f()</code> (avec parenthèses)."
      }
    ],
    "vraifaux": [
      {
        "q": "Une classe et une instance sont la même chose.",
        "v": false,
        "why": "La classe est le modèle ; l'instance est un objet concret créé à partir de ce modèle. On peut créer plusieurs instances d'une même classe."
      },
      {
        "q": "Le constructeur d'une classe Python s'appelle <code>__init__</code>.",
        "v": true,
        "why": "<code>__init__(self, ...)</code> est le constructeur ; il est appelé automatiquement lors de l'instanciation pour initialiser les attributs."
      },
      {
        "q": "Le premier paramètre d'une méthode d'instance doit être <code>self</code>.",
        "v": true,
        "why": "Par convention et fonctionnement de Python, <code>self</code> (l'objet courant) est le premier paramètre de toute méthode d'instance."
      },
      {
        "q": "On peut utiliser un objet sans jamais l'instancier.",
        "v": false,
        "why": "Il faut d'abord créer l'objet, par exemple <code>p = Point(2, 3)</code> ; c'est l'instanciation qui appelle <code>__init__</code>."
      },
      {
        "q": "Un attribut s'appelle avec des parenthèses, comme <code>p.x()</code>.",
        "v": false,
        "why": "Un attribut s'utilise sans parenthèses : <code>p.x</code>. Les parenthèses servent à appeler une méthode."
      },
      {
        "q": "<code>self</code> désigne la classe elle-même.",
        "v": false,
        "why": "<code>self</code> désigne l'instance (l'objet courant) sur laquelle la méthode est appelée, pas la classe."
      },
      {
        "q": "La méthode <code>__str__</code> doit renvoyer une chaîne de caractères.",
        "v": true,
        "why": "<code>__str__(self)</code> renvoie une chaîne ; elle est utilisée par <code>print()</code> et <code>str()</code> pour afficher l'objet."
      },
      {
        "q": "L'encapsulation consiste à regrouper données et traitements dans un même objet.",
        "v": true,
        "why": "C'est bien le principe : l'objet rassemble ses attributs (données) et ses méthodes (traitements), et l'accès aux données passe idéalement par les méthodes."
      },
      {
        "q": "Deux instances d'une même classe partagent forcément les mêmes valeurs d'attributs.",
        "v": false,
        "why": "Chaque instance a ses propres valeurs d'attributs : <code>Point(1, 2)</code> et <code>Point(5, 9)</code> ont des coordonnées différentes."
      },
      {
        "q": "Pour appeler une méthode sur un objet <code>p</code>, on écrit <code>p.methode()</code> sans repasser <code>p</code>.",
        "v": true,
        "why": "Python passe automatiquement <code>p</code> comme valeur de <code>self</code> ; on n'écrit donc pas l'objet entre les parenthèses."
      }
    ],
    "qmethode": [
      {
        "q": "Tu veux modéliser un compte bancaire avec un solde et des opérations (déposer, retirer). Quelle approche ?",
        "opts": [
          "Définir une classe Compte avec un attribut solde et des méthodes deposer/retirer",
          "Utiliser une seule variable globale solde",
          "Créer une fonction par opération sans classe",
          "Mettre tout dans une liste"
        ],
        "ok": 0,
        "why": "La POO est adaptée : une classe Compte regroupe la donnée (attribut solde) et les traitements (méthodes deposer/retirer) dans un même objet — c'est l'encapsulation."
      },
      {
        "q": "Tu dois initialiser les attributs d'un objet au moment de sa création. Où écris-tu ce code ?",
        "opts": [
          "Dans une méthode appelée à la main après création",
          "Dans le constructeur <code>__init__</code>",
          "En dehors de la classe",
          "Dans <code>__str__</code>"
        ],
        "ok": 1,
        "why": "L'initialisation des attributs d'instance se fait dans le constructeur <code>__init__</code>, appelé automatiquement lors de l'instanciation."
      },
      {
        "q": "Tu veux que <code>print(objet)</code> affiche une description lisible de l'objet. Que fais-tu ?",
        "opts": [
          "Renommer la classe",
          "Définir une méthode <code>__str__(self)</code> qui renvoie une chaîne",
          "Ajouter un attribut texte",
          "Utiliser une fonction globale afficher()"
        ],
        "ok": 1,
        "why": "Définir <code>__str__(self)</code> retournant une chaîne permet à <code>print()</code> et <code>str()</code> d'afficher automatiquement une description lisible de l'objet."
      },
      {
        "q": "Dans une méthode de la classe, tu veux modifier l'attribut <code>solde</code> de l'objet courant. Comment l'écris-tu ?",
        "opts": [
          "<code>solde = ...</code>",
          "<code>self.solde = ...</code>",
          "<code>Compte.solde = ...</code>",
          "<code>this.solde = ...</code>"
        ],
        "ok": 1,
        "why": "Pour agir sur l'attribut de l'objet courant, on passe par <code>self</code> : <code>self.solde = ...</code>. Écrire <code>solde</code> seul créerait une variable locale sans effet sur l'objet."
      },
      {
        "q": "Tu veux représenter plusieurs points distincts (chacun avec ses coordonnées). Quelle est la bonne démarche ?",
        "opts": [
          "Créer plusieurs instances de la classe Point",
          "Créer plusieurs classes Point",
          "Réutiliser le même objet en changeant ses attributs à chaque fois",
          "Utiliser une seule variable"
        ],
        "ok": 0,
        "why": "On crée plusieurs instances : <code>p1 = Point(1, 2)</code>, <code>p2 = Point(5, 9)</code>. Chaque instance possède ses propres valeurs d'attributs."
      },
      {
        "q": "Tu lis du code et vois <code>p.taille</code> sans parenthèses, et <code>p.grandir()</code> avec parenthèses. Comment les identifies-tu ?",
        "opts": [
          "Les deux sont des méthodes",
          "<code>taille</code> est un attribut, <code>grandir()</code> est une méthode",
          "Les deux sont des attributs",
          "<code>taille</code> est une classe"
        ],
        "ok": 1,
        "why": "Sans parenthèses on accède à un attribut (donnée) : <code>p.taille</code> ; avec parenthèses on appelle une méthode (traitement) : <code>p.grandir()</code>."
      },
      {
        "q": "Ta méthode lève une erreur car Python dit qu'elle reçoit un argument de trop. Quelle cause vérifies-tu en premier ?",
        "opts": [
          "Le nom de la classe",
          "L'oubli de <code>self</code> en premier paramètre de la méthode",
          "L'indentation du fichier",
          "L'absence de <code>__str__</code>"
        ],
        "ok": 1,
        "why": "Si <code>self</code> manque, Python passe quand même l'objet automatiquement et la méthode reçoit un argument de trop : il faut ajouter <code>self</code> en premier paramètre."
      }
    ]
  },
  {
    "id": "tris",
    "tag": "Algorithmique",
    "title": "Algorithmes de tri",
    "intro": "Trier, c'est ranger les éléments d'un tableau dans l'ordre (croissant le plus souvent). C'est un classique du programme de Terminale NSI car il permet de tout réviser d'un coup : boucles, récursivité, invariant de boucle, terminaison et surtout l'analyse de complexité. On distingue les tris quadratiques en $O(n^2)$ (sélection, insertion), simples mais lents, et les tris efficaces en $O(n\\log n)$ (fusion, rapide) qui reposent sur le paradigme « diviser pour régner ».",
    "objectifs": [
      "Écrire et expliquer le tri par sélection et le tri par insertion, et reconnaître leur complexité $O(n^2)$.",
      "Comprendre le paradigme « diviser pour régner » et l'appliquer au tri fusion en $O(n\\log n)$.",
      "Décrire le tri rapide (pivot, partition) et savoir que sa complexité est $O(n\\log n)$ en moyenne mais $O(n^2)$ au pire.",
      "Énoncer un invariant de boucle et justifier la terminaison d'un algorithme de tri.",
      "Comparer les complexités au meilleur, en moyenne et au pire cas selon le tri.",
      "Définir un tri stable et savoir lesquels le sont."
    ],
    "cours": [
      {
        "t": "Tri par sélection",
        "d": "Principe : à chaque étape, on cherche le minimum de la partie non triée et on l'échange avec le premier élément de cette partie. Invariant de boucle : après l'étape i, les i premières cases contiennent les i plus petits éléments, déjà triés. Le nombre de comparaisons est toujours le même : $\\frac{n(n-1)}{2}$, donc la complexité est $O(n^2)$ dans tous les cas (meilleur, moyen, pire).<pre><code>def tri_selection(t):\n    n = len(t)\n    for i in range(n):\n        i_min = i\n        for j in range(i + 1, n):\n            if t[j] &lt; t[i_min]:\n                i_min = j\n        t[i], t[i_min] = t[i_min], t[i]\n    return t</code></pre>"
      },
      {
        "t": "Tri par insertion",
        "d": "Principe : on insère chaque élément à sa place dans la partie déjà triée à sa gauche, comme on trie des cartes à jouer. Invariant : à la fin de l'étape i, le sous-tableau t[0..i] est trié. Au meilleur cas (tableau déjà trié) il est en $O(n)$ ; au pire cas (tableau trié à l'envers) il est en $O(n^2)$.<pre><code>def tri_insertion(t):\n    for i in range(1, len(t)):\n        cle = t[i]\n        j = i - 1\n        while j &gt;= 0 and t[j] &gt; cle:\n            t[j + 1] = t[j]\n            j = j - 1\n        t[j + 1] = cle\n    return t</code></pre>"
      },
      {
        "t": "Tri fusion (diviser pour régner)",
        "d": "Paradigme « diviser pour régner » : on coupe le tableau en deux moitiés, on trie récursivement chacune, puis on fusionne les deux moitiés triées. La fusion de deux listes triées coûte $O(n)$, et la profondeur de récursion est $\\log_2 n$, d'où une complexité $O(n\\log n)$ dans tous les cas. Inconvénient : il a besoin d'un tableau auxiliaire (pas un tri « en place »).<pre><code>def fusion(g, d):\n    res = []\n    i = j = 0\n    while i &lt; len(g) and j &lt; len(d):\n        if g[i] &lt;= d[j]:\n            res.append(g[i]); i += 1\n        else:\n            res.append(d[j]); j += 1\n    return res + g[i:] + d[j:]\n\ndef tri_fusion(t):\n    if len(t) &lt;= 1:\n        return t\n    m = len(t) // 2\n    return fusion(tri_fusion(t[:m]), tri_fusion(t[m:]))</code></pre>"
      },
      {
        "t": "Tri rapide (quicksort)",
        "d": "Principe : on choisit un pivot, on partitionne le tableau en deux parties (les éléments plus petits que le pivot, les éléments plus grands), puis on trie récursivement chaque partie. En moyenne la partition est équilibrée et la complexité est $O(n\\log n)$. Mais si le pivot est toujours mal choisi (par exemple sur un tableau déjà trié avec un pivot en bout), les partitions sont déséquilibrées et la complexité dégénère en $O(n^2)$.<pre><code>def tri_rapide(t):\n    if len(t) &lt;= 1:\n        return t\n    pivot = t[0]\n    petits = [x for x in t[1:] if x &lt;= pivot]\n    grands = [x for x in t[1:] if x &gt; pivot]\n    return tri_rapide(petits) + [pivot] + tri_rapide(grands)</code></pre>"
      },
      {
        "t": "Tri stable et comparaison",
        "d": "Un tri est dit <strong>stable</strong> s'il conserve l'ordre relatif initial de deux éléments égaux. Le tri par insertion et le tri fusion sont stables ; le tri par sélection et le tri rapide (dans leurs versions usuelles) ne le sont pas. La stabilité est utile quand on trie selon plusieurs critères successifs. Bilan : sélection et insertion sont simples mais lents ($O(n^2)$) ; fusion et rapide sont efficaces ($O(n\\log n)$), le rapide étant souvent le plus rapide en pratique malgré son pire cas en $O(n^2)$."
      }
    ],
    "formulaireTitre": "Complexités à connaître",
    "formulaire": [
      [
        "Tri par sélection (tous cas)",
        "$O(n^2)$"
      ],
      [
        "Tri par insertion (meilleur cas)",
        "$O(n)$"
      ],
      [
        "Tri par insertion (pire cas)",
        "$O(n^2)$"
      ],
      [
        "Tri fusion (tous cas)",
        "$O(n\\log n)$"
      ],
      [
        "Tri rapide (en moyenne)",
        "$O(n\\log n)$"
      ],
      [
        "Tri rapide (pire cas)",
        "$O(n^2)$"
      ],
      [
        "Nb de comparaisons (sélection)",
        "$\\frac{n(n-1)}{2}$"
      ],
      [
        "Coût d'une fusion de 2 listes triées",
        "$O(n)$"
      ]
    ],
    "methodes": [
      {
        "t": "Prouver la terminaison d'une boucle de tri",
        "etapes": [
          "Identifier un variant de boucle : une quantité entière positive qui décroît strictement à chaque tour.",
          "Pour le tri par insertion, la boucle while utilise j qui décroît strictement et est minoré par -1 : la boucle se termine.",
          "Pour les boucles for, le nombre de tours est borné par n, donc la terminaison est immédiate.",
          "Conclure : le variant atteint sa borne, donc l'algorithme s'arrête."
        ]
      },
      {
        "t": "Énoncer un invariant de boucle",
        "etapes": [
          "Trouver une propriété vraie avant la boucle (initialisation).",
          "Montrer que si elle est vraie au début d'un tour, elle reste vraie à la fin (conservation).",
          "Pour le tri par sélection : « après l'étape i, t[0..i] contient les i+1 plus petits éléments triés ».",
          "En sortie de boucle, l'invariant donne le résultat : le tableau entier est trié."
        ]
      },
      {
        "t": "Choisir le bon tri",
        "etapes": [
          "Petit tableau ou presque déjà trié → tri par insertion ($O(n)$ au meilleur cas).",
          "Besoin d'une garantie $O(n\\log n)$ dans tous les cas → tri fusion.",
          "Besoin de rapidité en pratique et en place → tri rapide (attention au pire cas $O(n^2)$).",
          "Besoin de conserver l'ordre des éléments égaux → tri stable (insertion ou fusion)."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Tri par insertion : compléter le code, donner l'invariant et la complexité au pire cas.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Tri fusion : implémenter la fonction de fusion et justifier la complexité en $O(n\\log n)$.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Comparaison des complexités tri par sélection / tri fusion sur des tableaux de grande taille.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège classique : croire que le tri rapide est toujours en $O(n\\log n)$. C'est faux : son pire cas (pivot toujours mal choisi, par exemple sur un tableau déjà trié) est en $O(n^2)$. Autre confusion fréquente : mélanger les familles. Sélection et insertion sont en $O(n^2)$ ; fusion et rapide (en moyenne) sont en $O(n\\log n)$. Enfin, n'oubliez jamais de justifier la terminaison (variant) et l'invariant si l'énoncé le demande.",
    "qcm": [
      {
        "q": "Quelle est la complexité du tri par sélection dans le pire des cas ?",
        "opts": [
          "$O(n)$",
          "$O(n\\log n)$",
          "$O(n^2)$",
          "$O(\\log n)$"
        ],
        "ok": 2,
        "why": "Le tri par sélection effectue toujours $\\frac{n(n-1)}{2}$ comparaisons, soit $O(n^2)$ dans tous les cas."
      },
      {
        "q": "Quel tri repose sur le paradigme « diviser pour régner » avec une étape de fusion ?",
        "opts": [
          "Le tri par insertion",
          "Le tri fusion",
          "Le tri par sélection",
          "Le tri à bulles"
        ],
        "ok": 1,
        "why": "Le tri fusion divise le tableau en deux, trie chaque moitié récursivement puis fusionne les résultats triés."
      },
      {
        "q": "Quelle est la complexité du tri par insertion sur un tableau déjà trié (meilleur cas) ?",
        "opts": [
          "$O(n)$",
          "$O(n^2)$",
          "$O(n\\log n)$",
          "$O(1)$"
        ],
        "ok": 0,
        "why": "Si le tableau est déjà trié, la boucle interne ne fait aucun décalage : une seule comparaison par élément, donc $O(n)$."
      },
      {
        "q": "Quelle est la complexité moyenne du tri rapide ?",
        "opts": [
          "$O(n^2)$",
          "$O(n)$",
          "$O(\\log n)$",
          "$O(n\\log n)$"
        ],
        "ok": 3,
        "why": "En moyenne les partitions sont équilibrées, ce qui donne une complexité de $O(n\\log n)$."
      },
      {
        "q": "Dans quel cas le tri rapide a-t-il une complexité en $O(n^2)$ ?",
        "opts": [
          "Quand le tableau est vide",
          "Quand le pivot est systématiquement mal choisi (partitions déséquilibrées)",
          "Quand le tableau contient des doublons",
          "Jamais, il est toujours en $O(n\\log n)$"
        ],
        "ok": 1,
        "why": "Si chaque partition isole un seul élément, on a n niveaux de récursion à coût $O(n)$, soit $O(n^2)$."
      },
      {
        "q": "Qu'appelle-t-on un tri stable ?",
        "opts": [
          "Un tri qui ne plante jamais",
          "Un tri qui conserve l'ordre relatif des éléments égaux",
          "Un tri en place sans mémoire supplémentaire",
          "Un tri toujours en $O(n\\log n)$"
        ],
        "ok": 1,
        "why": "Un tri est stable s'il préserve l'ordre d'apparition initial de deux éléments de même valeur."
      },
      {
        "q": "Lequel de ces tris est stable ?",
        "opts": [
          "Le tri par sélection",
          "Le tri rapide usuel",
          "Le tri par insertion",
          "Aucun des tris classiques"
        ],
        "ok": 2,
        "why": "Le tri par insertion (et le tri fusion) sont stables ; sélection et rapide usuel ne le sont pas."
      },
      {
        "q": "Quel est le coût de la fusion de deux listes déjà triées de longueurs totales n ?",
        "opts": [
          "$O(n)$",
          "$O(n^2)$",
          "$O(\\log n)$",
          "$O(n\\log n)$"
        ],
        "ok": 0,
        "why": "On parcourt chaque liste une seule fois, en comparant les têtes : le coût est linéaire, $O(n)$."
      },
      {
        "q": "Quelle structure de raisonnement prouve qu'une boucle de tri donne le bon résultat ?",
        "opts": [
          "La récurrence forte",
          "L'invariant de boucle",
          "La dichotomie",
          "Le variant de boucle"
        ],
        "ok": 1,
        "why": "L'invariant de boucle est la propriété conservée à chaque tour qui, en sortie, garantit la correction."
      },
      {
        "q": "Qu'est-ce qu'un variant de boucle sert à prouver ?",
        "opts": [
          "La correction du résultat",
          "La complexité exacte",
          "La terminaison de la boucle",
          "La stabilité du tri"
        ],
        "ok": 2,
        "why": "Le variant est une quantité entière positive qui décroît strictement : il garantit que la boucle s'arrête."
      },
      {
        "q": "Parmi ces tris, lequel garantit $O(n\\log n)$ même dans le pire cas ?",
        "opts": [
          "Le tri rapide",
          "Le tri par insertion",
          "Le tri fusion",
          "Le tri par sélection"
        ],
        "ok": 2,
        "why": "Le tri fusion est en $O(n\\log n)$ dans tous les cas, contrairement au tri rapide dont le pire cas est $O(n^2)$."
      },
      {
        "q": "Quelle est la profondeur de récursion du tri fusion sur un tableau de taille n ?",
        "opts": [
          "$n$",
          "$\\log_2 n$",
          "$n^2$",
          "$n\\log n$"
        ],
        "ok": 1,
        "why": "On divise par deux à chaque appel : la profondeur de l'arbre de récursion est de l'ordre de $\\log_2 n$."
      }
    ],
    "flash": [
      {
        "front": "Complexité du tri par sélection ?",
        "back": "$O(n^2)$ dans tous les cas (toujours $\\frac{n(n-1)}{2}$ comparaisons)."
      },
      {
        "front": "Complexité du tri par insertion au meilleur cas ?",
        "back": "$O(n)$ (tableau déjà trié, aucun décalage)."
      },
      {
        "front": "Complexité du tri par insertion au pire cas ?",
        "back": "$O(n^2)$ (tableau trié à l'envers)."
      },
      {
        "front": "Complexité du tri fusion ?",
        "back": "$O(n\\log n)$ dans tous les cas."
      },
      {
        "front": "Complexité du tri rapide en moyenne / au pire ?",
        "back": "$O(n\\log n)$ en moyenne, $O(n^2)$ au pire."
      },
      {
        "front": "Principe du tri par sélection ?",
        "back": "Chercher le minimum de la partie non triée et l'échanger avec son premier élément."
      },
      {
        "front": "Principe du tri par insertion ?",
        "back": "Insérer chaque élément à sa place dans la partie déjà triée à sa gauche."
      },
      {
        "front": "Que signifie « diviser pour régner » ?",
        "back": "Découper le problème en sous-problèmes, les résoudre récursivement, puis combiner les solutions."
      },
      {
        "front": "Qu'est-ce qu'un tri stable ?",
        "back": "Un tri qui conserve l'ordre relatif initial des éléments de valeurs égales."
      },
      {
        "front": "Quels tris classiques sont stables ?",
        "back": "Le tri par insertion et le tri fusion."
      },
      {
        "front": "À quoi sert un invariant de boucle ?",
        "back": "À prouver la correction : c'est une propriété conservée à chaque tour."
      },
      {
        "front": "À quoi sert un variant de boucle ?",
        "back": "À prouver la terminaison : entier positif qui décroît strictement à chaque tour."
      }
    ],
    "vraifaux": [
      {
        "q": "Le tri par sélection a la même complexité dans tous les cas.",
        "v": true,
        "why": "Il effectue toujours $\\frac{n(n-1)}{2}$ comparaisons, soit $O(n^2)$ quel que soit le tableau."
      },
      {
        "q": "Le tri rapide est toujours en $O(n\\log n)$.",
        "v": false,
        "why": "Son pire cas (partitions déséquilibrées) est en $O(n^2)$ ; il n'est en $O(n\\log n)$ qu'en moyenne."
      },
      {
        "q": "Le tri fusion utilise le paradigme « diviser pour régner ».",
        "v": true,
        "why": "Il divise le tableau en deux, trie récursivement chaque moitié puis fusionne."
      },
      {
        "q": "Le tri par insertion est en $O(n)$ sur un tableau déjà trié.",
        "v": true,
        "why": "Aucun décalage n'est nécessaire : une comparaison par élément, soit un coût linéaire."
      },
      {
        "q": "Le tri fusion trie en place sans mémoire supplémentaire.",
        "v": false,
        "why": "Le tri fusion nécessite un tableau auxiliaire pour la fusion : il n'est pas en place."
      },
      {
        "q": "Un invariant de boucle sert à prouver la terminaison d'un algorithme.",
        "v": false,
        "why": "L'invariant prouve la correction ; c'est le variant qui prouve la terminaison."
      },
      {
        "q": "Le tri par insertion et le tri fusion sont des tris stables.",
        "v": true,
        "why": "Tous deux conservent l'ordre relatif initial des éléments égaux."
      },
      {
        "q": "La fusion de deux listes triées se fait en temps linéaire.",
        "v": true,
        "why": "On parcourt chaque liste une seule fois en comparant les têtes : coût $O(n)$."
      },
      {
        "q": "Le tri par sélection est plus rapide asymptotiquement que le tri fusion.",
        "v": false,
        "why": "$O(n^2)$ croît bien plus vite que $O(n\\log n)$ : le tri fusion est plus efficace pour les grands tableaux."
      },
      {
        "q": "Le tri rapide choisit un pivot et partitionne le tableau autour de lui.",
        "v": true,
        "why": "C'est exactement son principe : pivot, puis séparation en éléments plus petits et plus grands."
      }
    ],
    "qmethode": [
      {
        "q": "On doit trier un tableau presque déjà trié de petite taille. Quel tri privilégier ?",
        "opts": [
          "Le tri par insertion",
          "Le tri par sélection",
          "Le tri fusion",
          "Le tri rapide"
        ],
        "ok": 0,
        "why": "Sur un tableau presque trié, le tri par insertion approche $O(n)$ et reste très simple."
      },
      {
        "q": "On veut une garantie de complexité $O(n\\log n)$ même dans le pire des cas. Quel tri choisir ?",
        "opts": [
          "Le tri rapide",
          "Le tri fusion",
          "Le tri par insertion",
          "Le tri par sélection"
        ],
        "ok": 1,
        "why": "Seul le tri fusion garantit $O(n\\log n)$ dans tous les cas ; le tri rapide dégénère en $O(n^2)$ au pire."
      },
      {
        "q": "On trie une liste d'élèves par note, puis on veut conserver l'ordre alphabétique pour les ex æquo. Quelle propriété faut-il ?",
        "opts": [
          "La récursivité",
          "Le tri en place",
          "La stabilité du tri",
          "La complexité $O(n)$"
        ],
        "ok": 2,
        "why": "Un tri stable préserve l'ordre initial (alphabétique) des éléments de même note."
      },
      {
        "q": "On veut prouver qu'une boucle while d'un tri se termine. Quel outil utiliser ?",
        "opts": [
          "Un invariant de boucle",
          "Un variant de boucle",
          "Une preuve par récurrence sur n",
          "Un test unitaire"
        ],
        "ok": 1,
        "why": "Le variant (quantité entière positive strictement décroissante) prouve la terminaison."
      },
      {
        "q": "On veut prouver qu'un tri renvoie bien un tableau trié. Quel outil utiliser ?",
        "opts": [
          "Un invariant de boucle",
          "Un variant de boucle",
          "Un chronomètre",
          "Le pire cas"
        ],
        "ok": 0,
        "why": "L'invariant de boucle, conservé à chaque tour, garantit en sortie que le tableau est trié (correction)."
      },
      {
        "q": "On observe qu'un tri rapide devient très lent sur des données déjà triées. Quelle est l'explication ?",
        "opts": [
          "Le tableau est trop petit",
          "Le pivot crée des partitions déséquilibrées, d'où $O(n^2)$",
          "Le tri rapide n'est pas stable",
          "Le tri rapide n'est pas récursif"
        ],
        "ok": 1,
        "why": "Avec un pivot en bout sur un tableau trié, une partition est vide : on tombe sur le pire cas $O(n^2)$."
      },
      {
        "q": "On doit trier un très grand tableau et la rapidité pratique prime, en place. Quel tri est souvent retenu ?",
        "opts": [
          "Le tri par sélection",
          "Le tri par insertion",
          "Le tri rapide",
          "Le tri à bulles"
        ],
        "ok": 2,
        "why": "Le tri rapide est en moyenne le plus rapide en pratique et se fait en place (contrairement au tri fusion)."
      }
    ]
  },
  {
    "id": "diviser-pour-regner",
    "tag": "Algorithmique",
    "title": "Diviser pour régner",
    "intro": "Diviser pour régner (en anglais <em>divide and conquer</em>) est un paradigme de conception d'algorithmes. L'idée : au lieu d'attaquer un gros problème d'un seul bloc, on le coupe en sous-problèmes plus petits du même type, on les résout (souvent récursivement), puis on assemble leurs solutions pour obtenir la réponse globale. Ce schéma transforme des algorithmes naïfs en $O(n)$ ou $O(n^2)$ en algorithmes bien plus rapides comme $O(\\log n)$ ou $O(n\\log n)$. Les grands classiques au programme : la recherche dichotomique, le tri fusion, l'exponentiation rapide et la rotation d'image.",
    "objectifs": [
      "Énoncer les trois étapes du paradigme : diviser, régner, combiner.",
      "Reconnaître qu'un algorithme relève du paradigme diviser pour régner.",
      "Écrire et comprendre la recherche dichotomique et le tri fusion en Python.",
      "Justifier le gain de complexité par rapport à une approche naïve.",
      "Associer chaque algorithme classique à sa complexité ($O(\\log n)$, $O(n\\log n)$...).",
      "Distinguer diviser pour régner d'une simple récursivité."
    ],
    "cours": [
      {
        "t": "Les trois étapes",
        "d": "Un algorithme diviser pour régner se déroule toujours en trois temps. <strong>1. DIVISER</strong> : on découpe le problème en plusieurs sous-problèmes de même nature mais de taille plus petite (souvent deux moitiés). <strong>2. RÉGNER</strong> : on résout chaque sous-problème, généralement par un appel récursif ; quand la taille devient assez petite (le cas de base, par exemple un tableau d'un seul élément), on résout directement. <strong>3. COMBINER</strong> : on assemble les solutions des sous-problèmes pour reconstruire la solution du problème initial. L'étape de combinaison est essentielle : c'est elle qui distingue le paradigme d'une récursivité quelconque."
      },
      {
        "t": "Recherche dichotomique",
        "d": "Pour chercher une valeur dans un <strong>tableau trié</strong>, on compare la cible à l'élément du milieu. Si elle est plus petite, on recommence dans la moitié gauche ; si elle est plus grande, dans la moitié droite ; sinon on a trouvé. À chaque étape la zone de recherche est divisée par deux, d'où une complexité en $O(\\log n)$. La combinaison ici est triviale (on renvoie directement le résultat de la moitié explorée). <strong>Attention</strong> : la dichotomie ne fonctionne que si le tableau est trié."
      },
      {
        "t": "Tri fusion",
        "d": "Le tri fusion (<em>merge sort</em>) coupe le tableau en deux moitiés (DIVISER), trie récursivement chaque moitié (RÉGNER), puis fusionne les deux moitiés triées en parcourant simultanément leurs éléments du plus petit au plus grand (COMBINER). La fusion de deux sous-tableaux de taille totale $n$ coûte $O(n)$, et il y a $\\log n$ niveaux de découpage, d'où une complexité globale en $O(n\\log n)$, bien meilleure que le $O(n^2)$ du tri par sélection ou par insertion dans le pire cas."
      },
      {
        "t": "Exponentiation rapide",
        "d": "Pour calculer $x^n$, l'approche naïve fait $n-1$ multiplications, soit $O(n)$. L'exponentiation rapide remarque que $x^n = (x^{n/2})^2$ si $n$ est pair, et $x^n = x \\times (x^{(n-1)/2})^2$ si $n$ est impair. On divise donc l'exposant par deux à chaque étape : la complexité tombe à $O(\\log n)$ multiplications."
      },
      {
        "t": "Lien avec la récursivité et gain de complexité",
        "d": "Le paradigme s'exprime presque toujours par des appels récursifs : la fonction s'appelle elle-même sur des données plus petites jusqu'au cas de base. Tout algorithme diviser pour régner est récursif, mais l'inverse est faux : une fonction récursive qui ne découpe pas le problème en sous-problèmes indépendants (par exemple le calcul de la factorielle) n'est pas du diviser pour régner. Le gain vient du fait que diviser la taille par deux à chaque étape engendre un coût logarithmique au lieu de linéaire."
      }
    ],
    "formulaireTitre": "Algorithmes classiques et complexités",
    "formulaire": [
      [
        "Recherche dichotomique (tableau trié)",
        "$O(\\log n)$"
      ],
      [
        "Recherche séquentielle (naïve)",
        "$O(n)$"
      ],
      [
        "Tri fusion (merge sort)",
        "$O(n\\log n)$"
      ],
      [
        "Tri par insertion / sélection (pire cas)",
        "$O(n^2)$"
      ],
      [
        "Exponentiation rapide",
        "$O(\\log n)$"
      ],
      [
        "Exponentiation naïve",
        "$O(n)$"
      ],
      [
        "Fusion de deux tableaux triés (taille n)",
        "$O(n)$"
      ],
      [
        "Rotation d'image par blocs (n pixels)",
        "$O(n)$"
      ],
      [
        "Nombre de niveaux de découpage par moitié",
        "$\\log_2 n$"
      ]
    ],
    "methodes": [
      {
        "t": "Écrire un algorithme diviser pour régner",
        "etapes": [
          "Identifier le cas de base (problème assez petit pour être résolu directement, ex. tableau de 0 ou 1 élément).",
          "DIVISER : découper les données en sous-problèmes de même nature et de taille moitié.",
          "RÉGNER : résoudre chaque sous-problème par un appel récursif.",
          "COMBINER : fusionner / assembler les solutions partielles en la solution finale.",
          "Vérifier que la taille décroît à chaque appel pour garantir l'arrêt."
        ]
      },
      {
        "t": "Coder une recherche dichotomique",
        "etapes": [
          "S'assurer que le tableau est trié (condition indispensable).",
          "Initialiser deux indices g = 0 et d = len(t) - 1.",
          "Tant que g &lt;= d : calculer m = (g + d) // 2.",
          "Si t[m] == cible renvoyer m ; si t[m] &lt; cible faire g = m + 1 ; sinon d = m - 1.",
          "Si la boucle se termine sans trouver, renvoyer une valeur d'échec (ex. -1)."
        ]
      },
      {
        "t": "Coder un tri fusion",
        "etapes": [
          "Si le tableau a 0 ou 1 élément, il est déjà trié : le renvoyer (cas de base).",
          "DIVISER : couper le tableau en deux moitiés à l'indice du milieu.",
          "RÉGNER : trier récursivement chaque moitié.",
          "COMBINER : fusionner les deux moitiés triées avec deux indices qui avancent.",
          "Renvoyer le tableau fusionné."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Recherche dichotomique dans un tableau trié et analyse de sa complexité logarithmique.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Tri fusion : compléter la fonction de fusion et justifier la complexité $O(n\\log n)$.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Algorithme récursif diviser pour régner et étude du nombre d'appels.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège le plus fréquent : oublier l'étape de COMBINAISON et croire que tout algorithme récursif est du diviser pour régner. La factorielle est récursive mais ne découpe pas le problème en sous-problèmes indépendants : ce n'est pas du diviser pour régner. Autre erreur classique : appliquer la recherche dichotomique à un tableau NON trié, ce qui donne des résultats faux.",
    "qcm": [
      {
        "q": "Quelles sont les trois étapes du paradigme diviser pour régner, dans l'ordre ?",
        "opts": [
          "Trier, chercher, fusionner",
          "Diviser, régner, combiner",
          "Initialiser, boucler, renvoyer",
          "Découper, trier, afficher"
        ],
        "ok": 1,
        "why": "Le paradigme se décompose en DIVISER (découper en sous-problèmes), RÉGNER (résoudre récursivement), puis COMBINER (assembler les solutions)."
      },
      {
        "q": "Quelle est la complexité de la recherche dichotomique dans un tableau de taille n ?",
        "opts": [
          "$O(n)$",
          "$O(n^2)$",
          "$O(\\log n)$",
          "$O(n\\log n)$"
        ],
        "ok": 2,
        "why": "À chaque étape la zone de recherche est divisée par deux, ce qui donne environ $\\log_2 n$ étapes, soit $O(\\log n)$."
      },
      {
        "q": "Quelle est la complexité du tri fusion ?",
        "opts": [
          "$O(n\\log n)$",
          "$O(n^2)$",
          "$O(\\log n)$",
          "$O(n)$"
        ],
        "ok": 0,
        "why": "Il y a $\\log n$ niveaux de découpage et chaque niveau coûte $O(n)$ pour la fusion, soit $O(n\\log n)$ au total."
      },
      {
        "q": "Quelle condition est INDISPENSABLE pour appliquer la recherche dichotomique ?",
        "opts": [
          "Le tableau doit contenir des entiers",
          "Le tableau doit être trié",
          "Le tableau doit avoir une taille paire",
          "Le tableau ne doit pas contenir de doublons"
        ],
        "ok": 1,
        "why": "La dichotomie compare la cible au milieu pour éliminer une moitié : cela n'a de sens que si le tableau est trié."
      },
      {
        "q": "Dans le tri fusion, que fait précisément l'étape de COMBINAISON ?",
        "opts": [
          "Elle coupe le tableau en deux",
          "Elle trie chaque moitié récursivement",
          "Elle fusionne deux sous-tableaux déjà triés en un seul trié",
          "Elle choisit l'élément pivot"
        ],
        "ok": 2,
        "why": "La combinaison du tri fusion est l'opération de fusion : parcourir deux tableaux triés pour produire un seul tableau trié."
      },
      {
        "q": "Quelle est la complexité de l'exponentiation rapide pour calculer $x^n$ ?",
        "opts": [
          "$O(n)$",
          "$O(\\log n)$",
          "$O(n^2)$",
          "$O(1)$"
        ],
        "ok": 1,
        "why": "On divise l'exposant par deux à chaque étape grâce à $x^n = (x^{n/2})^2$, d'où environ $\\log_2 n$ multiplications, soit $O(\\log n)$."
      },
      {
        "q": "Parmi ces algorithmes, lequel n'est PAS un exemple de diviser pour régner ?",
        "opts": [
          "Tri fusion",
          "Recherche dichotomique",
          "Calcul itératif d'une somme avec une boucle",
          "Exponentiation rapide"
        ],
        "ok": 2,
        "why": "Une simple boucle qui additionne les éléments ne découpe pas le problème en sous-problèmes : ce n'est pas du diviser pour régner."
      },
      {
        "q": "Pourquoi le tri fusion est-il préférable au tri par insertion sur de grands tableaux ?",
        "opts": [
          "Parce qu'il utilise moins de mémoire",
          "Parce que sa complexité $O(n\\log n)$ est meilleure que le $O(n^2)$ du pire cas du tri par insertion",
          "Parce qu'il ne nécessite pas que le tableau soit trié",
          "Parce qu'il est plus simple à écrire"
        ],
        "ok": 1,
        "why": "Sur de grands tableaux, $n\\log n$ croît bien plus lentement que $n^2$, donc le tri fusion est nettement plus rapide."
      },
      {
        "q": "Combien de niveaux de découpage par moitié successifs un problème de taille n engendre-t-il (avant d'atteindre la taille 1) ?",
        "opts": [
          "$n$ niveaux",
          "$n^2$ niveaux",
          "environ $\\log_2 n$ niveaux",
          "2 niveaux"
        ],
        "ok": 2,
        "why": "Diviser la taille par deux à chaque étape jusqu'à atteindre 1 demande environ $\\log_2 n$ divisions."
      },
      {
        "q": "Dans une recherche dichotomique, après avoir comparé la cible au milieu m et constaté que la cible est plus grande que t[m], que fait-on ?",
        "opts": [
          "On cherche dans la moitié gauche",
          "On cherche dans la moitié droite",
          "On renvoie -1",
          "On recommence depuis le début"
        ],
        "ok": 1,
        "why": "Le tableau étant trié, si la cible est plus grande que t[m], elle ne peut se trouver que dans la moitié droite."
      },
      {
        "q": "Qu'est-ce que le cas de base dans un algorithme diviser pour régner ?",
        "opts": [
          "Le premier appel de la fonction",
          "Le problème devenu assez petit pour être résolu directement sans nouvel appel récursif",
          "L'étape de combinaison des solutions",
          "Le plus grand sous-problème"
        ],
        "ok": 1,
        "why": "Le cas de base arrête la récursion : par exemple un tableau de 0 ou 1 élément est déjà trié, on le renvoie tel quel."
      },
      {
        "q": "Quelle affirmation est correcte sur le lien entre récursivité et diviser pour régner ?",
        "opts": [
          "Tout algorithme récursif est du diviser pour régner",
          "Tout algorithme diviser pour régner est récursif, mais l'inverse est faux",
          "Diviser pour régner exclut la récursivité",
          "Les deux notions sont strictement équivalentes"
        ],
        "ok": 1,
        "why": "Le paradigme s'appuie sur la récursion, mais une fonction récursive (ex. factorielle) qui ne découpe pas en sous-problèmes indépendants n'est pas du diviser pour régner."
      }
    ],
    "flash": [
      {
        "front": "Quelles sont les 3 étapes du paradigme diviser pour régner ?",
        "back": "Diviser (découper en sous-problèmes), Régner (résoudre récursivement), Combiner (assembler les solutions)."
      },
      {
        "front": "Complexité de la recherche dichotomique ?",
        "back": "$O(\\log n)$ (la zone de recherche est divisée par deux à chaque étape)."
      },
      {
        "front": "Complexité du tri fusion ?",
        "back": "$O(n\\log n)$ ($\\log n$ niveaux, $O(n)$ par niveau)."
      },
      {
        "front": "Condition indispensable à la recherche dichotomique ?",
        "back": "Le tableau doit être TRIÉ."
      },
      {
        "front": "Complexité de l'exponentiation rapide ?",
        "back": "$O(\\log n)$ (on divise l'exposant par deux à chaque étape)."
      },
      {
        "front": "Que fait l'étape COMBINER dans le tri fusion ?",
        "back": "Elle fusionne deux sous-tableaux déjà triés en un seul tableau trié, en coût $O(n)$."
      },
      {
        "front": "Pourquoi le tri fusion bat le tri par insertion sur de grands tableaux ?",
        "back": "$O(n\\log n)$ croît bien plus lentement que $O(n^2)$ (pire cas du tri par insertion)."
      },
      {
        "front": "Tout algorithme récursif est-il du diviser pour régner ?",
        "back": "Non. Le diviser pour régner est récursif, mais une récursivité sans découpage en sous-problèmes (ex. factorielle) n'en est pas."
      },
      {
        "front": "Qu'est-ce que le cas de base ?",
        "back": "Le problème assez petit pour être résolu directement, qui arrête la récursion (ex. tableau de 0 ou 1 élément)."
      },
      {
        "front": "Identité utilisée par l'exponentiation rapide ?",
        "back": "$x^n = (x^{n/2})^2$ si n pair, $x^n = x \\times (x^{(n-1)/2})^2$ si n impair."
      },
      {
        "front": "Complexité de l'exponentiation NAÏVE ?",
        "back": "$O(n)$ (on fait $n-1$ multiplications successives)."
      },
      {
        "front": "Donne 4 exemples classiques de diviser pour régner.",
        "back": "Recherche dichotomique, tri fusion, exponentiation rapide, rotation d'image."
      }
    ],
    "vraifaux": [
      {
        "q": "La recherche dichotomique fonctionne sur n'importe quel tableau, trié ou non.",
        "v": false,
        "why": "Faux : la dichotomie EXIGE un tableau trié, sinon éliminer une moitié n'a aucun sens et le résultat est faux."
      },
      {
        "q": "Le tri fusion a une complexité de $O(n\\log n)$.",
        "v": true,
        "why": "Vrai : $\\log n$ niveaux de découpage, chacun en $O(n)$ pour la fusion."
      },
      {
        "q": "Tout algorithme diviser pour régner est récursif.",
        "v": true,
        "why": "Vrai : le paradigme s'appuie sur des appels récursifs jusqu'au cas de base."
      },
      {
        "q": "Toute fonction récursive relève du paradigme diviser pour régner.",
        "v": false,
        "why": "Faux : la factorielle est récursive mais ne découpe pas le problème en sous-problèmes indépendants."
      },
      {
        "q": "L'étape de combinaison est facultative dans le paradigme diviser pour régner.",
        "v": false,
        "why": "Faux : la combinaison des solutions partielles est une étape essentielle du paradigme."
      },
      {
        "q": "L'exponentiation rapide calcule $x^n$ en $O(\\log n)$ multiplications.",
        "v": true,
        "why": "Vrai : on divise l'exposant par deux à chaque étape grâce à $x^n = (x^{n/2})^2$."
      },
      {
        "q": "La recherche dichotomique a une complexité de $O(n)$.",
        "v": false,
        "why": "Faux : elle est en $O(\\log n)$ car la zone de recherche est divisée par deux à chaque étape."
      },
      {
        "q": "Dans le tri fusion, on commence par fusionner avant de découper.",
        "v": false,
        "why": "Faux : on découpe d'abord (diviser), on trie les moitiés (régner), puis on fusionne (combiner)."
      },
      {
        "q": "Le gain du diviser pour régner vient du fait que diviser la taille par deux donne un coût logarithmique.",
        "v": true,
        "why": "Vrai : passer de $n$ à $\\log n$ étapes est la source du gain de complexité."
      },
      {
        "q": "Un tri par insertion est plus efficace qu'un tri fusion sur un très grand tableau quelconque.",
        "v": false,
        "why": "Faux : le pire cas du tri par insertion est $O(n^2)$, bien moins bon que le $O(n\\log n)$ du tri fusion."
      }
    ],
    "qmethode": [
      {
        "q": "On veut chercher rapidement si une valeur est présente dans un tableau déjà trié. Quelle méthode choisir ?",
        "opts": [
          "La recherche dichotomique",
          "Une boucle de recherche séquentielle",
          "Un tri fusion",
          "Une exponentiation rapide"
        ],
        "ok": 0,
        "why": "Le tableau est trié : la dichotomie trouve la valeur en $O(\\log n)$, bien plus vite que le parcours séquentiel en $O(n)$."
      },
      {
        "q": "On doit trier un très grand tableau en garantissant une complexité $O(n\\log n)$ même dans le pire cas. Quelle approche diviser pour régner ?",
        "opts": [
          "Le tri par insertion",
          "Le tri fusion",
          "La recherche dichotomique",
          "L'exponentiation rapide"
        ],
        "ok": 1,
        "why": "Le tri fusion garantit $O(n\\log n)$ dans tous les cas, contrairement au tri par insertion en $O(n^2)$ au pire."
      },
      {
        "q": "On veut calculer $2^{1000}$ avec le moins de multiplications possible. Quelle méthode ?",
        "opts": [
          "Multiplier 2 par lui-même 999 fois",
          "L'exponentiation rapide",
          "La recherche dichotomique",
          "Le tri fusion"
        ],
        "ok": 1,
        "why": "L'exponentiation rapide divise l'exposant par deux à chaque étape : environ $\\log_2 1000 \\approx 10$ étapes au lieu de 999."
      },
      {
        "q": "Un élève code une fonction récursive mais elle ne se termine jamais. Quel élément a-t-il probablement oublié ?",
        "opts": [
          "L'étape de combinaison",
          "Le cas de base qui arrête la récursion",
          "Le tri du tableau",
          "L'affichage du résultat"
        ],
        "ok": 1,
        "why": "Sans cas de base, la fonction s'appelle indéfiniment : il faut un test qui résout directement le petit problème et stoppe la récursion."
      },
      {
        "q": "On applique une recherche dichotomique et on obtient des résultats faux. Quelle est la cause la plus probable ?",
        "opts": [
          "Le tableau n'est pas trié",
          "Le tableau contient des doublons",
          "Le tableau est trop grand",
          "La taille du tableau est impaire"
        ],
        "ok": 0,
        "why": "La dichotomie suppose un tableau trié ; appliquée à un tableau non trié, elle élimine de mauvaises moitiés et renvoie des résultats faux."
      },
      {
        "q": "Pour analyser pourquoi un algorithme diviser pour régner est efficace, sur quoi raisonne-t-on ?",
        "opts": [
          "Le nombre de niveaux de découpage et le coût par niveau",
          "La couleur des données",
          "Le nombre de variables utilisées",
          "La longueur du code source"
        ],
        "ok": 0,
        "why": "La complexité se déduit du nombre de niveaux (souvent $\\log n$) multiplié par le coût de chaque niveau (souvent $O(n)$ pour la combinaison)."
      },
      {
        "q": "On hésite à qualifier un algorithme de diviser pour régner. Quel critère est décisif ?",
        "opts": [
          "Il utilise une boucle while",
          "Il découpe le problème en sous-problèmes de même nature puis combine leurs solutions",
          "Il manipule un tableau",
          "Il affiche un résultat à la fin"
        ],
        "ok": 1,
        "why": "Le critère est le découpage en sous-problèmes indépendants de même nature suivi d'une combinaison : sans cela, ce n'est pas du diviser pour régner."
      }
    ]
  },
  {
    "id": "programmation-dynamique",
    "tag": "Algorithmique",
    "title": "Programmation dynamique",
    "intro": "La programmation dynamique est une méthode de conception d'algorithmes qui s'applique aux problèmes dont la solution se construit à partir de solutions de sous-problèmes qui <strong>se chevauchent</strong> (un même sous-problème revient plusieurs fois). L'idée clé : calculer chaque sous-problème <strong>une seule fois</strong> et mémoriser son résultat pour le réutiliser, au lieu de le recalculer. On gagne ainsi spectaculairement en temps, souvent en passant d'une complexité exponentielle à une complexité polynomiale.",
    "objectifs": [
      "Comprendre le principe : sous-problèmes qui se chevauchent + mémorisation des résultats.",
      "Distinguer l'approche descendante (mémoïsation, top-down) de l'approche ascendante (itérative, bottom-up).",
      "Savoir implémenter Fibonacci en mémoïsé et en itératif, et justifier le gain de complexité.",
      "Appliquer la programmation dynamique au rendu de monnaie et au sac à dos.",
      "Différencier programmation dynamique, diviser pour régner et algorithmes gloutons."
    ],
    "cours": [
      {
        "t": "Sous-problèmes qui se chevauchent",
        "d": "Un problème se prête à la programmation dynamique quand on peut l'exprimer à partir de sous-problèmes plus petits, et que ces sous-problèmes <strong>réapparaissent</strong> plusieurs fois lors du calcul. Exemple : pour calculer $F(5)$ avec $F(n)=F(n-1)+F(n-2)$, on a besoin de $F(3)$ pour calculer $F(5)$ et $F(4)$ : il est recalculé deux fois. Plus $n$ grandit, plus le nombre de recalculs explose. La programmation dynamique supprime ces recalculs en stockant chaque valeur déjà obtenue."
      },
      {
        "t": "Mémoïsation (top-down)",
        "d": "On garde l'algorithme récursif naturel, mais on ajoute un <strong>cache</strong> (souvent un dictionnaire) : avant de calculer un sous-problème, on regarde s'il est déjà dans le cache ; si oui on renvoie la valeur stockée, sinon on la calcule puis on l'enregistre. C'est l'approche <em>descendante</em> : on part du gros problème et on descend vers les petits à la demande.<pre><code>cache = {}\ndef fib(n):\n    if n &lt; 2:\n        return n\n    if n in cache:\n        return cache[n]\n    cache[n] = fib(n-1) + fib(n-2)\n    return cache[n]</code></pre>"
      },
      {
        "t": "Approche ascendante (bottom-up)",
        "d": "On résout d'abord les plus petits sous-problèmes et on remonte vers le grand, en remplissant un <strong>tableau</strong>. Aucune récursion, donc pas de risque de dépassement de pile. Pour Fibonacci, il suffit même de garder les deux dernières valeurs.<pre><code>def fib(n):\n    if n &lt; 2:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n+1):\n        a, b = b, a + b\n    return b</code></pre>Cette version est en temps $O(n)$ et en espace $O(1)$."
      },
      {
        "t": "Gain de complexité",
        "d": "Fibonacci récursif naïf recalcule sans cesse les mêmes valeurs : sa complexité en temps est $O(2^n)$ (exponentielle, inutilisable dès $n\\\\approx 40$). Avec la mémoïsation ou l'approche ascendante, chaque valeur $F(k)$ pour $k$ de $0$ à $n$ n'est calculée qu'une fois : la complexité tombe à $O(n)$. C'est l'essence de la programmation dynamique : transformer un coût exponentiel en coût polynomial."
      },
      {
        "t": "PD vs diviser pour régner vs glouton",
        "d": "<strong>Diviser pour régner</strong> (ex. tri fusion) découpe en sous-problèmes <em>indépendants</em> qui ne se chevauchent pas : aucun intérêt à mémoriser. <strong>Programmation dynamique</strong> s'applique quand les sous-problèmes <em>se recoupent</em> : la mémorisation devient décisive. Un <strong>algorithme glouton</strong> fait à chaque étape le choix qui semble localement le meilleur, sans revenir en arrière : c'est rapide mais ne donne pas toujours l'optimum (ex. rendu de monnaie avec certains systèmes de pièces), alors que la PD explore toutes les combinaisons utiles et garantit l'optimum."
      }
    ],
    "formulaireTitre": "Repères et formules clés",
    "formulaire": [
      [
        "Fibonacci (relation)",
        "$F(0)=0,\\\\ F(1)=1,\\\\ F(n)=F(n-1)+F(n-2)$"
      ],
      [
        "Fibonacci naïf (temps)",
        "$O(2^n)$"
      ],
      [
        "Fibonacci mémoïsé / itératif (temps)",
        "$O(n)$"
      ],
      [
        "Mémoïsation = ",
        "récursif (top-down) + cache (dictionnaire)"
      ],
      [
        "Ascendant = ",
        "itératif (bottom-up) + tableau"
      ],
      [
        "Rendu de monnaie (récurrence)",
        "$\\\\text{nb}(m)=1+\\\\min_{p\\\\le m}\\\\text{nb}(m-p)$, avec $\\\\text{nb}(0)=0$"
      ],
      [
        "Sac à dos (récurrence)",
        "$K(i,c)=\\\\max\\\\big(K(i-1,c),\\\\ v_i+K(i-1,c-w_i)\\\\big)$"
      ],
      [
        "Condition d'emploi de la PD",
        "sous-problèmes qui se chevauchent + sous-structure optimale"
      ],
      [
        "Sac à dos par PD (temps)",
        "$O(n\\\\times C)$ pour $n$ objets et capacité $C$"
      ]
    ],
    "methodes": [
      {
        "t": "Transformer un récursif naïf en mémoïsé",
        "etapes": [
          "Écrire la version récursive naturelle avec son ou ses cas de base.",
          "Créer un cache (dictionnaire) accessible par la fonction.",
          "En début d'appel, tester si l'argument est déjà une clé du cache ; si oui, renvoyer la valeur stockée.",
          "Sinon, calculer le résultat, l'enregistrer dans le cache, puis le renvoyer.",
          "Vérifier que chaque sous-problème n'est calculé qu'une seule fois (gain de complexité)."
        ]
      },
      {
        "t": "Concevoir une solution ascendante (bottom-up)",
        "etapes": [
          "Identifier les plus petits sous-problèmes (cas de base) et les placer dans un tableau.",
          "Trouver la relation de récurrence reliant un sous-problème aux plus petits.",
          "Remplir le tableau dans l'ordre croissant des tailles, des petits vers le grand.",
          "Lire la solution finale dans la dernière case (ou la case visée) du tableau.",
          "Optionnel : si seules les dernières valeurs servent, ne garder que celles-ci pour réduire l'espace."
        ]
      },
      {
        "t": "Reconnaître qu'un problème relève de la PD",
        "etapes": [
          "Le problème se décompose-t-il en sous-problèmes plus petits du même type ?",
          "Les mêmes sous-problèmes reviennent-ils plusieurs fois (chevauchement) ?",
          "La solution optimale se construit-elle à partir de solutions optimales des sous-problèmes (sous-structure optimale) ?",
          "Si oui aux trois : appliquer la PD (mémoïsation ou ascendant) plutôt qu'un calcul redondant."
        ]
      }
    ],
    "annales": [
      {
        "y": 2025,
        "s": "Suite récurrente et fonction mémoïsée : comparer les complexités d'une version naïve et d'une version avec cache",
        "loc": "Métropole"
      },
      {
        "y": 2024,
        "s": "Rendu de monnaie : nombre minimal de pièces, comparaison glouton / programmation dynamique",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Programmation dynamique sur un tableau (parcours optimal / suite), justification du gain de temps",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège classique est de confondre programmation dynamique et diviser pour régner : en diviser pour régner les sous-problèmes sont indépendants et ne se recoupent pas, donc mémoriser ne sert à rien ; en PD ils se chevauchent, et c'est justement la mémorisation qui apporte le gain. Autre erreur fréquente : écrire un récursif mais oublier le cache, ce qui fait retomber sur la complexité exponentielle. Enfin, ne pas confondre la PD (qui explore et garantit l'optimum) avec un algorithme glouton (choix local immédiat, qui n'est pas toujours optimal).",
    "qcm": [
      {
        "q": "Quelle propriété caractérise les problèmes adaptés à la programmation dynamique ?",
        "opts": [
          "Les sous-problèmes sont totalement indépendants",
          "Les sous-problèmes se chevauchent et reviennent plusieurs fois",
          "Le problème n'a pas de cas de base",
          "Le problème ne peut pas être résolu récursivement"
        ],
        "ok": 1,
        "why": "La PD est utile précisément quand les mêmes sous-problèmes se recoupent : on les calcule une fois et on mémorise le résultat."
      },
      {
        "q": "Quelle est la complexité en temps du calcul naïf récursif de Fibonacci ?",
        "opts": [
          "$O(n)$",
          "$O(n^2)$",
          "$O(2^n)$",
          "$O(\\\\log n)$"
        ],
        "ok": 2,
        "why": "Sans mémorisation, chaque appel en déclenche deux et les mêmes valeurs sont recalculées : la complexité est exponentielle, $O(2^n)$."
      },
      {
        "q": "Après mémoïsation, quelle devient la complexité en temps de Fibonacci ?",
        "opts": [
          "$O(n)$",
          "$O(2^n)$",
          "$O(n!)$",
          "$O(n^3)$"
        ],
        "ok": 0,
        "why": "Chaque valeur $F(k)$ n'est calculée qu'une seule fois grâce au cache : on passe à $O(n)$."
      },
      {
        "q": "Quel terme désigne l'approche descendante de la programmation dynamique ?",
        "opts": [
          "Bottom-up",
          "Mémoïsation (top-down)",
          "Diviser pour régner",
          "Force brute"
        ],
        "ok": 1,
        "why": "La mémoïsation est l'approche top-down : on garde la récursion naturelle et on ajoute un cache."
      },
      {
        "q": "Quelle structure de données utilise typiquement l'approche ascendante (bottom-up) ?",
        "opts": [
          "Une pile d'appels récursifs",
          "Un tableau rempli des petits sous-problèmes vers le grand",
          "Une liste chaînée triée",
          "Aucune structure"
        ],
        "ok": 1,
        "why": "Le bottom-up remplit un tableau en partant des plus petits sous-problèmes et en remontant, sans récursion."
      },
      {
        "q": "Qu'est-ce qui distingue la programmation dynamique de « diviser pour régner » ?",
        "opts": [
          "La PD ne fonctionne que sur des tableaux",
          "En PD les sous-problèmes se chevauchent, pas en diviser pour régner",
          "Diviser pour régner est toujours plus lent",
          "La PD n'utilise jamais de récursion"
        ],
        "ok": 1,
        "why": "En diviser pour régner les sous-problèmes sont indépendants ; en PD ils se recoupent, d'où l'intérêt de mémoriser."
      },
      {
        "q": "Dans une fonction mémoïsée, que fait-on avant de calculer un sous-problème ?",
        "opts": [
          "On le recalcule systématiquement",
          "On vérifie s'il est déjà dans le cache",
          "On vide le cache",
          "On affiche le résultat"
        ],
        "ok": 1,
        "why": "On teste d'abord la présence dans le cache : si le résultat existe, on le renvoie sans le recalculer."
      },
      {
        "q": "Quel est un avantage de l'approche ascendante (itérative) sur la mémoïsation récursive ?",
        "opts": [
          "Elle est toujours plus simple à écrire",
          "Elle évite le risque de dépassement de la pile d'appels",
          "Elle donne un résultat différent",
          "Elle ne nécessite pas de cas de base"
        ],
        "ok": 1,
        "why": "Sans récursion, le bottom-up n'empile pas d'appels et évite le dépassement de pile pour de grandes valeurs."
      },
      {
        "q": "Quelle erreur fait retomber un algorithme de PD sur une complexité exponentielle ?",
        "opts": [
          "Utiliser un tableau trop grand",
          "Oublier de mémoriser les résultats des sous-problèmes",
          "Trier les données d'abord",
          "Ajouter un cas de base"
        ],
        "ok": 1,
        "why": "Sans mémorisation, les sous-problèmes sont recalculés : on retrouve le coût exponentiel du naïf."
      },
      {
        "q": "Le problème du rendu de monnaie (nombre minimal de pièces) cherche à :",
        "opts": [
          "Trier les pièces par valeur",
          "Minimiser le nombre de pièces pour atteindre un montant",
          "Compter le nombre total de pièces disponibles",
          "Mélanger les pièces aléatoirement"
        ],
        "ok": 1,
        "why": "Il s'agit de rendre un montant donné avec le moins de pièces possible, ce que la PD résout en explorant les choix."
      },
      {
        "q": "Pourquoi un algorithme glouton peut-il échouer sur le rendu de monnaie ?",
        "opts": [
          "Il est trop lent",
          "Choisir toujours la plus grosse pièce ne donne pas toujours le minimum",
          "Il ne termine jamais",
          "Il utilise trop de mémoire"
        ],
        "ok": 1,
        "why": "Avec certains systèmes de pièces, le choix glouton de la plus grosse pièce ne mène pas à la solution optimale ; la PD, elle, garantit l'optimum."
      },
      {
        "q": "Dans le problème du sac à dos résolu par PD, la complexité est de l'ordre de :",
        "opts": [
          "$O(n\\\\times C)$ pour $n$ objets et capacité $C$",
          "$O(2^n)$",
          "$O(\\\\log n)$",
          "$O(n!)$"
        ],
        "ok": 0,
        "why": "La table de PD a une case par couple (objet, capacité), d'où une complexité $O(n\\\\times C)$."
      }
    ],
    "flash": [
      {
        "front": "Principe de la programmation dynamique ?",
        "back": "Résoudre des sous-problèmes qui se chevauchent en mémorisant leurs résultats pour ne pas les recalculer."
      },
      {
        "front": "Mémoïsation (top-down) ?",
        "back": "Garder la récursion naturelle + un cache (dictionnaire) : on calcule un sous-problème une seule fois."
      },
      {
        "front": "Approche ascendante (bottom-up) ?",
        "back": "Approche itérative qui remplit un tableau des petits sous-problèmes vers le grand, sans récursion."
      },
      {
        "front": "Complexité de Fibonacci naïf ?",
        "back": "$O(2^n)$ (exponentielle)."
      },
      {
        "front": "Complexité de Fibonacci mémoïsé ?",
        "back": "$O(n)$ (linéaire)."
      },
      {
        "front": "Différence PD / diviser pour régner ?",
        "back": "En PD les sous-problèmes se chevauchent (mémoriser est utile) ; en diviser pour régner ils sont indépendants."
      },
      {
        "front": "Différence PD / glouton ?",
        "back": "Le glouton fait un choix local immédiat, pas toujours optimal ; la PD explore et garantit l'optimum."
      },
      {
        "front": "Que stocke-t-on dans le cache d'une mémoïsation ?",
        "back": "Le résultat de chaque sous-problème déjà calculé, indexé par ses arguments."
      },
      {
        "front": "Conséquence d'oublier la mémorisation ?",
        "back": "On recalcule les sous-problèmes et on retombe sur une complexité exponentielle."
      },
      {
        "front": "Deux conditions pour appliquer la PD ?",
        "back": "Sous-problèmes qui se chevauchent + sous-structure optimale."
      },
      {
        "front": "Récurrence du sac à dos ?",
        "back": "$K(i,c)=\\\\max(K(i-1,c),\\\\ v_i+K(i-1,c-w_i))$."
      },
      {
        "front": "Avantage du bottom-up sur le récursif ?",
        "back": "Pas de récursion donc pas de dépassement de la pile d'appels ; souvent moins d'espace."
      }
    ],
    "vraifaux": [
      {
        "q": "La programmation dynamique mémorise les résultats des sous-problèmes pour éviter de les recalculer.",
        "v": true,
        "why": "C'est exactement son principe : un sous-problème n'est calculé qu'une fois puis réutilisé."
      },
      {
        "q": "En diviser pour régner, les sous-problèmes se chevauchent autant qu'en programmation dynamique.",
        "v": false,
        "why": "En diviser pour régner les sous-problèmes sont indépendants ; le chevauchement est propre à la PD."
      },
      {
        "q": "La mémoïsation est une approche descendante (top-down).",
        "v": true,
        "why": "On part du problème global et on descend récursivement vers les petits, en mémorisant au passage."
      },
      {
        "q": "L'approche ascendante (bottom-up) utilise généralement la récursion.",
        "v": false,
        "why": "Le bottom-up est itératif : il remplit un tableau, sans appels récursifs."
      },
      {
        "q": "Fibonacci calculé naïvement par récursion a une complexité linéaire.",
        "v": false,
        "why": "Sa complexité est exponentielle, $O(2^n)$, à cause des recalculs ; elle devient linéaire seulement avec mémorisation."
      },
      {
        "q": "Oublier de mémoriser dans un algorithme de PD peut faire retomber sur une complexité exponentielle.",
        "v": true,
        "why": "Sans cache, les sous-problèmes sont recalculés, ce qui ramène au coût du naïf."
      },
      {
        "q": "Un algorithme glouton donne toujours la solution optimale du rendu de monnaie.",
        "v": false,
        "why": "Selon le système de pièces, le choix glouton peut échouer ; seule la PD garantit l'optimum."
      },
      {
        "q": "La programmation dynamique peut s'implémenter aussi bien en top-down qu'en bottom-up.",
        "v": true,
        "why": "Mémoïsation (top-down) et tableau itératif (bottom-up) sont les deux mises en œuvre classiques."
      },
      {
        "q": "Le cache d'une mémoïsation est souvent un dictionnaire indexé par les arguments du sous-problème.",
        "v": true,
        "why": "Le dictionnaire associe chaque argument déjà rencontré à son résultat, pour une recherche immédiate."
      },
      {
        "q": "La programmation dynamique s'applique même si les sous-problèmes ne se recoupent jamais.",
        "v": false,
        "why": "Sans chevauchement, mémoriser n'apporte rien : c'est un cas pour diviser pour régner, pas pour la PD."
      }
    ],
    "qmethode": [
      {
        "q": "On doit calculer $F(50)$ pour la suite de Fibonacci de façon efficace. Quelle méthode choisir ?",
        "opts": [
          "Mémoïsation ou approche ascendante (PD)",
          "Récursion naïve sans cache",
          "Tri des valeurs",
          "Recherche dichotomique"
        ],
        "ok": 0,
        "why": "Les sous-problèmes se chevauchent : la PD (cache ou tableau) ramène le coût à $O(n)$, contre $O(2^n)$ pour le naïf."
      },
      {
        "q": "On veut le nombre minimal de pièces pour rendre un montant, en garantissant l'optimum. Quelle approche ?",
        "opts": [
          "Algorithme glouton (toujours la plus grosse pièce)",
          "Programmation dynamique",
          "Tri des pièces uniquement",
          "Parcours en largeur d'un arbre binaire de recherche"
        ],
        "ok": 1,
        "why": "Le glouton n'est pas toujours optimal selon le système de pièces ; la PD explore les combinaisons et garantit le minimum."
      },
      {
        "q": "Un algorithme de tri fusion découpe le tableau en deux moitiés indépendantes. Cela relève de :",
        "opts": [
          "Programmation dynamique",
          "Diviser pour régner",
          "Algorithme glouton",
          "Mémoïsation"
        ],
        "ok": 1,
        "why": "Les sous-problèmes sont indépendants et ne se chevauchent pas : c'est du diviser pour régner, pas de la PD."
      },
      {
        "q": "Vous avez écrit une fonction récursive correcte mais beaucoup trop lente car elle recalcule les mêmes valeurs. Que faire en priorité ?",
        "opts": [
          "Ajouter un cache (mémoïsation)",
          "Supprimer le cas de base",
          "Trier les arguments",
          "Augmenter la profondeur de récursion"
        ],
        "ok": 0,
        "why": "Ajouter un cache évite les recalculs et fait chuter la complexité : c'est la mémoïsation."
      },
      {
        "q": "Vous voulez éviter tout risque de dépassement de la pile d'appels pour de très grandes entrées. Quelle mise en œuvre de PD privilégier ?",
        "opts": [
          "Approche ascendante itérative (bottom-up)",
          "Mémoïsation récursive profonde",
          "Récursion naïve",
          "Diviser pour régner récursif"
        ],
        "ok": 0,
        "why": "Le bottom-up est itératif : il n'empile pas d'appels et évite le dépassement de pile."
      },
      {
        "q": "Sac à dos : maximiser la valeur emportée sans dépasser la capacité, avec optimum garanti. Quelle approche ?",
        "opts": [
          "Algorithme glouton sur le rapport valeur/poids",
          "Programmation dynamique (table objets × capacité)",
          "Tri fusion",
          "Recherche dichotomique"
        ],
        "ok": 1,
        "why": "Le sac à dos a une sous-structure optimale et des sous-problèmes qui se chevauchent : la PD en $O(n\\\\times C)$ garantit l'optimum, contrairement au glouton."
      },
      {
        "q": "Pour décider si la PD est pertinente, quelle question est la plus discriminante ?",
        "opts": [
          "Les sous-problèmes se chevauchent-ils ?",
          "Le tableau est-il trié ?",
          "Y a-t-il plus de 10 éléments ?",
          "Le langage est-il Python ?"
        ],
        "ok": 0,
        "why": "Le chevauchement des sous-problèmes (avec sous-structure optimale) est la condition décisive pour employer la PD."
      }
    ]
  },
  {
    "id": "gloutons",
    "tag": "Algorithmique",
    "title": "Algorithmes gloutons",
    "intro": "Un algorithme glouton (greedy en anglais) construit une solution étape par étape : à chaque étape, il fait le choix qui paraît le MEILLEUR sur le moment (le plus avantageux localement), sans jamais revenir en arrière sur une décision déjà prise. C'est une stratégie simple et rapide, mais elle ne garantit PAS d'obtenir la meilleure solution possible : pour certains problèmes le résultat est optimal, pour d'autres il ne l'est pas.",
    "objectifs": [
      "Comprendre le principe glouton : choix localement optimal et irréversible à chaque étape.",
      "Mettre en œuvre un glouton sur le rendu de monnaie et le sac à dos fractionnaire.",
      "Savoir qu'un glouton est rapide mais pas toujours optimal, et le justifier par un contre-exemple.",
      "Distinguer la stratégie gloutonne de la programmation dynamique (qui garantit l'optimum).",
      "Identifier sur un problème si une approche gloutonne est pertinente (ordonnancement, sélection d'activités)."
    ],
    "cours": [
      {
        "t": "Le principe glouton",
        "d": "On construit la solution morceau par morceau. À chaque étape on dispose de plusieurs choix possibles : on prend celui qui semble le meilleur <em>localement</em> (selon un critère simple, par exemple « la plus grosse pièce qui rentre » ou « l'activité qui finit le plus tôt »). Ce choix est <strong>définitif</strong> : on ne le remet jamais en question par la suite. L'algorithme avance ainsi sans explorer toutes les combinaisons, ce qui le rend rapide."
      },
      {
        "t": "Rendu de monnaie",
        "d": "Rendre une somme avec le moins de pièces/billets possible. Le glouton choisit à chaque étape la plus grande valeur inférieure ou égale à ce qu'il reste à rendre. Avec le système euro usuel (1, 2, 5, 10, 20, 50…) cet algorithme donne toujours le nombre minimal de pièces : on dit que ce système est <em>canonique</em>. Mais avec un système quelconque il peut échouer. Exemple : pièces {1, 3, 4} pour rendre 6. Le glouton prend 4, puis 1, puis 1 → <strong>3 pièces</strong> ; l'optimum est 3 + 3 → <strong>2 pièces</strong>."
      },
      {
        "t": "Sac à dos fractionnaire",
        "d": "On a un sac de capacité C et des objets ayant chacun une masse et une valeur. Dans la version <strong>fractionnaire</strong>, on peut prendre une <em>fraction</em> d'un objet (comme du sable ou de la farine). Stratégie gloutonne : trier les objets par rapport valeur/masse décroissant, puis remplir le sac avec les meilleurs en coupant le dernier si besoin. Ici le glouton donne toujours la solution <strong>optimale</strong>. Attention : pour le sac à dos « entier » (objets indivisibles), le glouton n'est pas optimal — il faut la programmation dynamique."
      },
      {
        "t": "Sélection d'activités (ordonnancement)",
        "d": "On a des activités avec un début et une fin ; on veut en réaliser le plus possible sans chevauchement (une seule salle). Glouton optimal : trier les activités par <strong>heure de fin croissante</strong>, puis prendre à chaque fois la première activité compatible (qui commence après la fin de la précédente sélectionnée). Choisir par durée la plus courte ou par début le plus tôt, en revanche, ne donne pas l'optimum."
      },
      {
        "t": "Glouton ou pas glouton ?",
        "d": "Le glouton est intéressant quand il est <strong>prouvé optimal</strong> pour le problème (rendu de monnaie en système canonique, sac fractionnaire, sélection d'activités). Quand il ne l'est pas, on utilise d'autres méthodes : <strong>programmation dynamique</strong> (qui combine des sous-solutions et garantit l'optimum) ou exploration complète (force brute, exponentielle). Le glouton reste utile comme heuristique rapide quand on accepte une solution « bonne » sans garantie d'optimalité."
      }
    ],
    "formulaireTitre": "Repères : gloutons vs autres approches",
    "formulaire": [
      [
        "Principe glouton",
        "à chaque étape, choix le meilleur localement, irréversible"
      ],
      [
        "Rendu monnaie (système usuel €)",
        "glouton optimal (système canonique)"
      ],
      [
        "Rendu monnaie {1,3,4} pour 6",
        "glouton : 4+1+1 (3 pièces) ; optimal : 3+3 (2 pièces)"
      ],
      [
        "Sac à dos fractionnaire",
        "trier par valeur/masse décroissant → glouton optimal"
      ],
      [
        "Sac à dos entier (indivisible)",
        "glouton NON optimal → programmation dynamique"
      ],
      [
        "Sélection d'activités",
        "trier par fin croissante → glouton optimal"
      ],
      [
        "Complexité typique d'un glouton",
        "souvent $O(n \\log n)$ (tri) puis $O(n)$ (parcours)"
      ],
      [
        "Glouton vs prog. dynamique",
        "glouton : rapide, pas toujours optimal ; PD : optimum garanti, plus coûteuse"
      ]
    ],
    "methodes": [
      {
        "t": "Appliquer un glouton (rendu de monnaie)",
        "etapes": [
          "Trier les valeurs de pièces par ordre décroissant.",
          "Tant qu'il reste une somme à rendre : prendre la plus grande pièce inférieure ou égale à ce reste.",
          "Ajouter cette pièce à la solution et soustraire sa valeur au reste.",
          "Répéter jusqu'à ce que le reste vaille 0 ; ne jamais revenir sur une pièce déjà choisie."
        ]
      },
      {
        "t": "Glouton du sac à dos fractionnaire",
        "etapes": [
          "Calculer pour chaque objet le rapport valeur / masse.",
          "Trier les objets par rapport décroissant.",
          "Parcourir les objets : si l'objet entier rentre, le prendre entièrement.",
          "Sinon, prendre la fraction qui remplit exactement la capacité restante, puis s'arrêter."
        ]
      },
      {
        "t": "Montrer qu'un glouton n'est PAS optimal",
        "etapes": [
          "Construire un petit exemple concret (peu d'objets / un système de pièces non standard).",
          "Dérouler l'algorithme glouton et noter la solution qu'il produit.",
          "Trouver à la main une meilleure solution pour le même exemple.",
          "Conclure : ce contre-exemple suffit à prouver que le glouton n'est pas toujours optimal."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Algorithme glouton de rendu de monnaie et discussion de son optimalité",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Sélection d'activités / sac à dos : stratégie gloutonne et comparaison",
        "loc": "Centres étrangers"
      },
      {
        "y": 2022,
        "s": "Rendu de monnaie glouton et limites sur un système de pièces particulier",
        "loc": "Métropole"
      }
    ],
    "piege": "Le piège classique : croire qu'un algorithme glouton donne TOUJOURS la solution optimale. C'est faux. Contre-exemple imparable : rendre 6 avec les pièces {1, 3, 4} → le glouton prend 4+1+1 (3 pièces) alors que 3+3 (2 pièces) est mieux. Pour garantir l'optimum quand le glouton échoue, on utilise la programmation dynamique. Autre erreur : penser pouvoir « revenir en arrière » dans un glouton — par définition les choix sont irréversibles.",
    "qcm": [
      {
        "q": "Quel est le principe d'un algorithme glouton ?",
        "opts": [
          "Explorer toutes les combinaisons possibles puis garder la meilleure",
          "Faire à chaque étape le choix qui semble le meilleur localement, sans revenir en arrière",
          "Découper le problème en sous-problèmes et mémoriser leurs solutions",
          "Tester des solutions au hasard jusqu'à en trouver une correcte"
        ],
        "ok": 1,
        "why": "Le glouton choisit à chaque étape l'option localement la plus avantageuse, de façon définitive (irréversible)."
      },
      {
        "q": "Un algorithme glouton donne-t-il toujours la solution optimale ?",
        "opts": [
          "Oui, toujours, c'est sa définition",
          "Oui, à condition que le problème soit récursif",
          "Non, seulement pour certains problèmes",
          "Non, il ne donne jamais l'optimum"
        ],
        "ok": 2,
        "why": "Le glouton est optimal pour certains problèmes (sac fractionnaire, sélection d'activités, monnaie canonique) mais pas pour d'autres."
      },
      {
        "q": "Pour rendre 6 avec les pièces {1, 3, 4}, que rend l'algorithme glouton ?",
        "opts": [
          "3 + 3, soit 2 pièces",
          "4 + 1 + 1, soit 3 pièces",
          "1 + 1 + 1 + 1 + 1 + 1, soit 6 pièces",
          "4 + 2, soit 2 pièces"
        ],
        "ok": 1,
        "why": "Le glouton prend d'abord la plus grosse pièce ≤ 6, soit 4, puis 1 et 1 : 3 pièces. L'optimum 3+3 (2 pièces) lui échappe."
      },
      {
        "q": "Sur quel critère le glouton classique de la sélection d'activités trie-t-il ?",
        "opts": [
          "Par heure de fin croissante",
          "Par durée la plus courte",
          "Par heure de début croissante",
          "Par nombre de chevauchements croissant"
        ],
        "ok": 0,
        "why": "Trier par heure de fin croissante puis prendre chaque activité compatible donne le maximum d'activités (glouton optimal)."
      },
      {
        "q": "Dans le sac à dos FRACTIONNAIRE, sur quel critère le glouton trie-t-il les objets ?",
        "opts": [
          "Par masse croissante",
          "Par valeur croissante",
          "Par rapport valeur/masse décroissant",
          "Par ordre alphabétique"
        ],
        "ok": 2,
        "why": "On remplit d'abord avec les objets ayant le meilleur rapport valeur/masse ; ce glouton est optimal pour la version fractionnaire."
      },
      {
        "q": "Pour quel problème un glouton n'est-il PAS optimal ?",
        "opts": [
          "Le sac à dos fractionnaire",
          "La sélection d'activités (tri par fin)",
          "Le rendu de monnaie avec le système euro usuel",
          "Le sac à dos entier (objets indivisibles)"
        ],
        "ok": 3,
        "why": "Pour le sac à dos avec objets indivisibles, le glouton échoue : il faut la programmation dynamique pour garantir l'optimum."
      },
      {
        "q": "Une décision prise par un algorithme glouton est :",
        "opts": [
          "Provisoire et révisée à la fin",
          "Définitive : on ne revient jamais dessus",
          "Choisie au hasard parmi les options",
          "Recalculée à chaque nouvelle étape"
        ],
        "ok": 1,
        "why": "Le caractère irréversible des choix est au cœur de la stratégie gloutonne ; c'est ce qui la rend rapide mais parfois sous-optimale."
      },
      {
        "q": "Qu'est-ce qu'un système de pièces dit « canonique » ?",
        "opts": [
          "Un système où le glouton donne toujours le nombre minimal de pièces",
          "Un système qui ne contient que des nombres premiers",
          "Un système où toutes les pièces ont la même valeur",
          "Un système sans pièce de 1"
        ],
        "ok": 0,
        "why": "Dans un système canonique (comme l'euro usuel), l'algorithme glouton de rendu de monnaie est garanti optimal."
      },
      {
        "q": "Quelle est la complexité typique d'un algorithme glouton qui commence par trier les données ?",
        "opts": [
          "$O(1)$",
          "$O(2^n)$",
          "$O(n \\log n)$",
          "$O(n!)$"
        ],
        "ok": 2,
        "why": "Le tri coûte $O(n \\log n)$ et domine le parcours en $O(n)$ : le glouton est nettement plus rapide qu'une exploration exponentielle."
      },
      {
        "q": "Quelle méthode garantit l'optimum là où le glouton échoue (ex. sac à dos entier) ?",
        "opts": [
          "La programmation dynamique",
          "Un autre algorithme glouton",
          "Le tri fusion",
          "La recherche dichotomique"
        ],
        "ok": 0,
        "why": "La programmation dynamique combine les solutions de sous-problèmes et garantit l'optimum, au prix d'un coût plus élevé."
      },
      {
        "q": "Pourquoi un algorithme glouton est-il généralement rapide ?",
        "opts": [
          "Parce qu'il mémorise tous les sous-résultats dans un tableau",
          "Parce qu'il n'explore qu'un seul chemin, sans backtracking ni toutes les combinaisons",
          "Parce qu'il utilise la récursivité",
          "Parce qu'il teste toutes les solutions en parallèle"
        ],
        "ok": 1,
        "why": "Il avance directement par choix locaux sans explorer l'arbre complet des possibilités, d'où sa rapidité."
      },
      {
        "q": "Comment prouver de façon sûre qu'un glouton n'est pas optimal pour un problème ?",
        "opts": [
          "En mesurant son temps d'exécution",
          "En montrant qu'il est récursif",
          "En exhibant un contre-exemple où une autre solution est meilleure",
          "En vérifiant qu'il trie les données"
        ],
        "ok": 2,
        "why": "Un seul contre-exemple où la sortie gloutonne est battue par une meilleure solution suffit à réfuter l'optimalité."
      }
    ],
    "flash": [
      {
        "front": "Principe d'un algorithme glouton ?",
        "back": "À chaque étape, faire le choix le meilleur localement, de manière définitive (sans revenir en arrière)."
      },
      {
        "front": "Un glouton est-il toujours optimal ?",
        "back": "Non. Optimal pour certains problèmes seulement (monnaie canonique, sac fractionnaire, sélection d'activités)."
      },
      {
        "front": "Rendu de 6 avec {1,3,4} : glouton vs optimal ?",
        "back": "Glouton : 4+1+1 (3 pièces). Optimal : 3+3 (2 pièces)."
      },
      {
        "front": "Système de pièces canonique ?",
        "back": "Système où le glouton de rendu de monnaie donne toujours le minimum de pièces (ex. euro usuel)."
      },
      {
        "front": "Critère de tri du sac à dos fractionnaire ?",
        "back": "Rapport valeur/masse décroissant ; le glouton est alors optimal."
      },
      {
        "front": "Sac à dos entier (objets indivisibles) : glouton ?",
        "back": "Non optimal. Il faut la programmation dynamique."
      },
      {
        "front": "Critère de tri de la sélection d'activités ?",
        "back": "Heure de fin croissante, puis prendre chaque activité compatible."
      },
      {
        "front": "Caractère des choix d'un glouton ?",
        "back": "Irréversibles : aucune décision n'est remise en cause ensuite."
      },
      {
        "front": "Complexité typique d'un glouton avec tri ?",
        "back": "$O(n \\log n)$ (le tri domine), bien plus rapide qu'une exploration exponentielle."
      },
      {
        "front": "Glouton vs programmation dynamique ?",
        "back": "Glouton : rapide, pas toujours optimal. PD : optimum garanti mais plus coûteuse."
      },
      {
        "front": "Comment réfuter l'optimalité d'un glouton ?",
        "back": "Donner un contre-exemple où une autre solution fait mieux."
      },
      {
        "front": "Pourquoi un glouton est-il rapide ?",
        "back": "Il suit un seul chemin par choix locaux, sans tester toutes les combinaisons."
      }
    ],
    "vraifaux": [
      {
        "q": "Un algorithme glouton donne toujours la solution optimale.",
        "v": false,
        "why": "Faux : il n'est optimal que pour certains problèmes. Contre-exemple : rendre 6 avec {1,3,4}."
      },
      {
        "q": "Un algorithme glouton ne revient jamais sur un choix déjà fait.",
        "v": true,
        "why": "Vrai : ses décisions sont irréversibles, c'est le cœur de la stratégie."
      },
      {
        "q": "Avec le système de pièces euro usuel, le glouton de rendu de monnaie est optimal.",
        "v": true,
        "why": "Vrai : ce système est canonique, le glouton rend le minimum de pièces."
      },
      {
        "q": "Pour le sac à dos fractionnaire, trier par valeur/masse décroissant donne l'optimum.",
        "v": true,
        "why": "Vrai : c'est le glouton optimal de la version fractionnaire du sac à dos."
      },
      {
        "q": "Le glouton est optimal pour le sac à dos avec objets indivisibles.",
        "v": false,
        "why": "Faux : pour le sac à dos entier il échoue ; il faut la programmation dynamique."
      },
      {
        "q": "La programmation dynamique garantit l'optimum, contrairement au glouton.",
        "v": true,
        "why": "Vrai : la PD combine les sous-solutions et garantit l'optimum (mais coûte plus cher)."
      },
      {
        "q": "Un seul contre-exemple suffit à prouver qu'un glouton n'est pas optimal.",
        "v": true,
        "why": "Vrai : il suffit d'un cas où une autre solution fait mieux pour réfuter l'optimalité."
      },
      {
        "q": "Un algorithme glouton explore toutes les combinaisons avant de décider.",
        "v": false,
        "why": "Faux : c'est justement ce qu'il ne fait PAS ; il avance par choix locaux, d'où sa rapidité."
      },
      {
        "q": "Pour la sélection d'activités, trier par durée la plus courte donne toujours l'optimum.",
        "v": false,
        "why": "Faux : c'est le tri par heure de fin croissante qui est optimal, pas par durée."
      },
      {
        "q": "Un algorithme glouton est généralement plus rapide qu'une exploration exhaustive.",
        "v": true,
        "why": "Vrai : il ne suit qu'un chemin de choix locaux, souvent en $O(n \\log n)$."
      }
    ],
    "qmethode": [
      {
        "q": "Rendre une somme avec le minimum de pièces dans le système euro usuel.",
        "opts": [
          "Algorithme glouton (plus grosse pièce ≤ reste, à chaque étape)",
          "Force brute sur toutes les combinaisons de pièces",
          "Recherche dichotomique",
          "Tri fusion des pièces uniquement"
        ],
        "ok": 0,
        "why": "Le système euro est canonique : le glouton donne directement le minimum de pièces."
      },
      {
        "q": "Garantir l'optimum du rendu de monnaie avec un système de pièces quelconque.",
        "opts": [
          "Programmation dynamique",
          "Algorithme glouton",
          "Parcours en largeur d'un graphe",
          "Recherche séquentielle"
        ],
        "ok": 0,
        "why": "Le glouton peut échouer sur un système non canonique ; la programmation dynamique garantit l'optimum."
      },
      {
        "q": "Remplir un sac de capacité donnée avec des objets divisibles pour maximiser la valeur.",
        "opts": [
          "Glouton par rapport valeur/masse décroissant",
          "Glouton par masse croissante",
          "Programmation dynamique obligatoire",
          "Tri rapide des objets puis arrêt"
        ],
        "ok": 0,
        "why": "Sac à dos fractionnaire : le glouton trié par valeur/masse décroissant est optimal."
      },
      {
        "q": "Maximiser le nombre d'activités réalisées sans chevauchement dans une seule salle.",
        "opts": [
          "Glouton : trier par heure de fin croissante, prendre les compatibles",
          "Glouton : trier par heure de début croissante",
          "Force brute sur tous les sous-ensembles d'activités",
          "Glouton : trier par durée décroissante"
        ],
        "ok": 0,
        "why": "Le glouton par heure de fin croissante donne le maximum d'activités compatibles (optimal)."
      },
      {
        "q": "Choisir des objets indivisibles dans un sac pour maximiser la valeur (sac à dos entier).",
        "opts": [
          "Programmation dynamique",
          "Algorithme glouton par valeur/masse",
          "Algorithme glouton par valeur décroissante",
          "Recherche dichotomique"
        ],
        "ok": 0,
        "why": "Avec des objets indivisibles, le glouton n'est pas optimal ; la programmation dynamique garantit le meilleur choix."
      },
      {
        "q": "Prouver à un correcteur qu'un algorithme glouton donné n'est pas optimal.",
        "opts": [
          "Exhiber un contre-exemple où une autre solution est meilleure",
          "Mesurer son temps d'exécution",
          "Montrer qu'il utilise un tri",
          "Vérifier qu'il termine toujours"
        ],
        "ok": 0,
        "why": "Un contre-exemple battu par une meilleure solution suffit à réfuter l'optimalité."
      },
      {
        "q": "Obtenir vite une solution « correcte » sans exiger l'optimum, sur un gros problème.",
        "opts": [
          "Utiliser un algorithme glouton comme heuristique rapide",
          "Faire systématiquement de la force brute",
          "Utiliser une recherche dichotomique",
          "Trier les données et s'arrêter là"
        ],
        "ok": 0,
        "why": "Quand on accepte une bonne solution sans garantie, le glouton est un bon compromis rapidité/qualité."
      }
    ]
  },
  {
    "id": "listes-piles-files",
    "tag": "Structures de données",
    "title": "Listes, piles et files",
    "intro": "Une structure de données est une façon d'organiser des informations en mémoire. On distingue le <strong>type abstrait</strong> (l'interface : quelles opérations sont disponibles et ce qu'elles font) de l'<strong>implémentation</strong> (comment on les réalise concrètement, par exemple avec une liste Python). Trois structures linéaires sont au programme : la <strong>liste</strong> (accès indexé), la <strong>pile</strong> (LIFO, le dernier entré est le premier sorti) et la <strong>file</strong> (FIFO, le premier entré est le premier sorti).",
    "objectifs": [
      "Distinguer un type abstrait de données de son implémentation (interface &ne; réalisation).",
      "Connaître l'interface d'une pile (LIFO) : empiler, dépiler, sommet, est_vide.",
      "Connaître l'interface d'une file (FIFO) : enfiler, défiler, est_vide.",
      "Implémenter pile et file en Python à l'aide d'une liste.",
      "Citer les applications classiques : appels récursifs, « annuler », BFS, file d'attente.",
      "Maîtriser les complexités des opérations de base."
    ],
    "cours": [
      {
        "t": "Type abstrait vs implémentation",
        "d": "Un <strong>type abstrait de données</strong> (TAD) décrit un ensemble d'opérations et leur comportement, sans dire comment elles sont programmées : c'est le <em>quoi</em>, pas le <em>comment</em>. L'<strong>implémentation</strong> est un choix concret de réalisation (avec une liste, un tableau, une liste chaînée…). Un même TAD « pile » peut avoir plusieurs implémentations différentes, mais l'utilisateur n'en voit que l'interface. Cette séparation interface/implémentation permet de changer la réalisation sans modifier le code qui utilise la structure."
      },
      {
        "t": "La liste : accès indexé",
        "d": "La liste (ou tableau dynamique) range des éléments dans un ordre, chacun repéré par un <strong>indice</strong>. En Python, <code>t[i]</code> donne directement l'élément d'indice <code>i</code> en temps constant $O(1)$ : c'est l'<strong>accès indexé</strong>. Ajouter en fin avec <code>append</code> est amorti en $O(1)$, mais insérer ou supprimer en début ou au milieu coûte $O(n)$ car il faut décaler les éléments."
      },
      {
        "t": "La pile (stack) — LIFO",
        "d": "Une pile fonctionne en <strong>LIFO</strong> (<em>Last In, First Out</em>) : le dernier élément empilé est le premier dépilé, comme une pile d'assiettes. Opérations : <strong>empiler</strong> (push) ajoute au sommet, <strong>dépiler</strong> (pop) retire et renvoie le sommet, on peut consulter le <strong>sommet</strong> sans le retirer, et tester si la pile est <strong>vide</strong>. Applications : gestion des appels de fonctions (pile d'exécution), fonction « annuler » (Ctrl+Z), évaluation d'expressions, parcours en profondeur."
      },
      {
        "t": "La file (queue) — FIFO",
        "d": "Une file fonctionne en <strong>FIFO</strong> (<em>First In, First Out</em>) : le premier élément enfilé est le premier défilé, comme une file d'attente. Opérations : <strong>enfiler</strong> ajoute en <strong>queue</strong>, <strong>défiler</strong> retire et renvoie l'élément en <strong>tête</strong>, et tester si la file est vide. Applications : files d'attente (impression, serveur), gestion de tâches, et surtout le parcours en largeur (BFS) d'un graphe ou d'un arbre."
      },
      {
        "t": "Implémentation en Python avec une liste",
        "d": "On peut réaliser une pile avec une liste où le sommet est la fin : empiler = <code>p.append(x)</code>, dépiler = <code>p.pop()</code>, tous deux en $O(1)$. Pour une file, défiler avec <code>f.pop(0)</code> retire en tête mais coûte $O(n)$ (décalage de tous les éléments) ; en pratique on préfère <code>collections.deque</code> qui offre <code>append</code> et <code>popleft</code> en $O(1)$. Exemple de pile :<pre><code>pile = []\\npile.append(3)   # empiler\\npile.append(7)\\nsommet = pile[-1]  # consulter le sommet -> 7\\nx = pile.pop()     # depiler -> 7\\nvide = (len(pile) == 0)  # est_vide</code></pre>"
      }
    ],
    "formulaireTitre": "Opérations & complexités",
    "formulaire": [
      [
        "Accès indexé liste <code>t[i]</code>",
        "$O(1)$"
      ],
      [
        "<code>append(x)</code> en fin de liste",
        "$O(1)$ amorti"
      ],
      [
        "Insertion/suppression en début/milieu",
        "$O(n)$"
      ],
      [
        "Pile : empiler (push) / dépiler (pop)",
        "$O(1)$"
      ],
      [
        "Pile : consulter le sommet",
        "$O(1)$"
      ],
      [
        "File avec <code>deque</code> : enfiler / défiler",
        "$O(1)$"
      ],
      [
        "File avec liste : <code>pop(0)</code> (défiler)",
        "$O(n)$"
      ],
      [
        "Tester est_vide (<code>len == 0</code>)",
        "$O(1)$"
      ],
      [
        "Pile = LIFO (Last In First Out)",
        "dernier entré, premier sorti"
      ],
      [
        "File = FIFO (First In First Out)",
        "premier entré, premier sorti"
      ]
    ],
    "methodes": [
      {
        "t": "Implémenter une pile (avec une liste)",
        "etapes": [
          "Choisir le sommet = fin de la liste (indice -1).",
          "empiler(x) : <code>pile.append(x)</code>.",
          "depiler() : vérifier non vide, puis <code>return pile.pop()</code>.",
          "sommet() : <code>return pile[-1]</code> sans retirer.",
          "est_vide() : <code>return len(pile) == 0</code>."
        ]
      },
      {
        "t": "Implémenter une file (avec deque)",
        "etapes": [
          "Importer : <code>from collections import deque</code>.",
          "Créer : <code>file = deque()</code>.",
          "enfiler(x) : ajouter en queue avec <code>file.append(x)</code>.",
          "defiler() : retirer la tête avec <code>file.popleft()</code> en $O(1)$.",
          "Éviter <code>liste.pop(0)</code> sur une liste classique, qui est en $O(n)$."
        ]
      },
      {
        "t": "Choisir entre pile et file",
        "etapes": [
          "Repérer l'ordre voulu de traitement des éléments.",
          "Si on doit ressortir d'abord le plus récemment ajouté : pile (LIFO).",
          "Si on doit traiter dans l'ordre d'arrivée : file (FIFO).",
          "Exemples LIFO : annuler, appels récursifs, parcours en profondeur.",
          "Exemples FIFO : file d'attente, parcours en largeur (BFS)."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Implémentation d'une file avec deux piles et gestion d'une file d'attente",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Structure de pile : empiler/dépiler et vérification d'un parenthésage correct",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Type abstrait file appliqué à une simulation de file d'attente",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Ne confonds pas <strong>LIFO</strong> (pile : le dernier arrivé sort en premier) et <strong>FIFO</strong> (file : le premier arrivé sort en premier). Ne confonds pas non plus l'<strong>interface</strong> (les opérations disponibles : empiler, défiler…) avec l'<strong>implémentation</strong> (le code concret, par ex. une liste). Enfin, dépiler ou défiler une structure <strong>vide</strong> doit être traité comme un cas d'erreur : vérifie toujours est_vide avant.",
    "qcm": [
      {
        "q": "Une pile (stack) fonctionne selon le principe :",
        "opts": [
          "FIFO (premier entré, premier sorti)",
          "LIFO (dernier entré, premier sorti)",
          "accès aléatoire par indice",
          "tri automatique des éléments"
        ],
        "ok": 1,
        "why": "Une pile est LIFO : le dernier élément empilé est le premier dépilé, comme une pile d'assiettes."
      },
      {
        "q": "Une file (queue) fonctionne selon le principe :",
        "opts": [
          "LIFO (dernier entré, premier sorti)",
          "tri par valeur croissante",
          "FIFO (premier entré, premier sorti)",
          "accès indexé en $O(1)$"
        ],
        "ok": 2,
        "why": "Une file est FIFO : le premier enfilé est le premier défilé, comme une file d'attente."
      },
      {
        "q": "Que désigne le « type abstrait de données » d'une pile ?",
        "opts": [
          "Le code Python qui la réalise",
          "L'interface : les opérations et leur comportement, sans le détail de réalisation",
          "La quantité de mémoire utilisée",
          "La liste interne stockant les valeurs"
        ],
        "ok": 1,
        "why": "Le type abstrait décrit le QUOI (les opérations et leur sens), pas le COMMENT (l'implémentation)."
      },
      {
        "q": "Quelle est la complexité de l'accès indexé <code>t[i]</code> dans une liste Python ?",
        "opts": [
          "$O(1)$",
          "$O(n)$",
          "$O(\\\\log n)$",
          "$O(n^2)$"
        ],
        "ok": 0,
        "why": "L'accès direct par indice se fait en temps constant $O(1)$."
      },
      {
        "q": "Pour une pile implémentée avec une liste (sommet = fin), quelle opération dépile ?",
        "opts": [
          "<code>pile.pop(0)</code>",
          "<code>pile.append(x)</code>",
          "<code>pile.pop()</code>",
          "<code>pile[0]</code>"
        ],
        "ok": 2,
        "why": "<code>pile.pop()</code> retire et renvoie le dernier élément (le sommet) en $O(1)$."
      },
      {
        "q": "Quelle application repose naturellement sur une pile ?",
        "opts": [
          "Le parcours en largeur (BFS) d'un graphe",
          "La gestion des appels de fonctions récursifs",
          "Une file d'attente d'impression",
          "Un tri fusion"
        ],
        "ok": 1,
        "why": "Les appels de fonctions sont gérés par la pile d'exécution (LIFO) : le dernier appel revient en premier."
      },
      {
        "q": "Quelle structure est utilisée pour le parcours en largeur (BFS) ?",
        "opts": [
          "Une file (FIFO)",
          "Une pile (LIFO)",
          "Un dictionnaire trié",
          "Un arbre binaire de recherche"
        ],
        "ok": 0,
        "why": "Le BFS visite les sommets dans l'ordre de découverte : on utilise une file (FIFO)."
      },
      {
        "q": "Pourquoi préfère-t-on <code>collections.deque</code> à une liste pour une file ?",
        "opts": [
          "deque trie automatiquement",
          "<code>popleft()</code> défile en $O(1)$ alors que <code>pop(0)</code> est en $O(n)$",
          "deque consomme moins de mémoire dans tous les cas",
          "deque interdit les doublons"
        ],
        "ok": 1,
        "why": "Sur une liste, <code>pop(0)</code> décale tous les éléments ($O(n)$) ; <code>deque.popleft()</code> est en $O(1)$."
      },
      {
        "q": "Que se passe-t-il si on dépile une pile vide sans précaution ?",
        "opts": [
          "On obtient 0",
          "Cela crée une erreur (cas à gérer)",
          "La pile se remplit toute seule",
          "On obtient l'élément précédent"
        ],
        "ok": 1,
        "why": "Dépiler une structure vide est une erreur : il faut tester est_vide avant d'appeler pop."
      },
      {
        "q": "Dans une pile, l'opération qui lit le sommet sans le retirer :",
        "opts": [
          "dépile et renvoie l'élément",
          "consulte le sommet en le laissant dans la pile",
          "vide la pile",
          "ajoute un élément"
        ],
        "ok": 1,
        "why": "Consulter le sommet (peek) renvoie l'élément du dessus sans modifier la pile, en $O(1)$."
      },
      {
        "q": "Insérer un élément au début d'une liste Python de taille $n$ coûte :",
        "opts": [
          "$O(1)$",
          "$O(\\\\log n)$",
          "$O(n)$",
          "$O(n^2)$"
        ],
        "ok": 2,
        "why": "Insérer en début oblige à décaler les $n$ éléments existants : c'est en $O(n)$."
      },
      {
        "q": "Soit une pile vide. On empile A, B, C puis on dépile une fois. Quel élément sort ?",
        "opts": [
          "A",
          "B",
          "C",
          "rien, la pile est vide"
        ],
        "ok": 2,
        "why": "LIFO : le dernier empilé (C) est le premier dépilé."
      }
    ],
    "flash": [
      {
        "front": "Que signifie LIFO ?",
        "back": "Last In, First Out : le dernier entré est le premier sorti. C'est le principe de la <strong>pile</strong>."
      },
      {
        "front": "Que signifie FIFO ?",
        "back": "First In, First Out : le premier entré est le premier sorti. C'est le principe de la <strong>file</strong>."
      },
      {
        "front": "Opérations de base d'une pile ?",
        "back": "empiler (push), dépiler (pop), consulter le sommet, est_vide."
      },
      {
        "front": "Opérations de base d'une file ?",
        "back": "enfiler (ajout en queue), défiler (retrait en tête), est_vide."
      },
      {
        "front": "Différence entre type abstrait et implémentation ?",
        "back": "Le type abstrait = l'interface (les opérations et leur sens). L'implémentation = la réalisation concrète (ex. avec une liste)."
      },
      {
        "front": "Complexité de l'accès indexé <code>t[i]</code> ?",
        "back": "$O(1)$ (temps constant)."
      },
      {
        "front": "Comment empiler/dépiler avec une liste Python ?",
        "back": "empiler : <code>p.append(x)</code> ; dépiler : <code>p.pop()</code> ; les deux en $O(1)$."
      },
      {
        "front": "Coût de <code>liste.pop(0)</code> ?",
        "back": "$O(n)$ : il faut décaler tous les éléments restants."
      },
      {
        "front": "Quelle classe Python pour une file efficace ?",
        "back": "<code>collections.deque</code> : <code>append</code> (enfiler) et <code>popleft</code> (défiler) en $O(1)$."
      },
      {
        "front": "Application typique d'une pile ?",
        "back": "Gestion des appels récursifs, fonction « annuler » (Ctrl+Z), parcours en profondeur, évaluation d'expressions."
      },
      {
        "front": "Application typique d'une file ?",
        "back": "File d'attente, parcours en largeur (BFS) d'un graphe ou d'un arbre."
      },
      {
        "front": "Comment tester si une pile/file est vide ?",
        "back": "<code>len(structure) == 0</code>, en $O(1)$."
      }
    ],
    "vraifaux": [
      {
        "q": "Dans une pile, le premier élément empilé est le premier dépilé.",
        "v": false,
        "why": "Faux : une pile est LIFO. C'est le dernier empilé qui est dépilé en premier. Le FIFO est la file."
      },
      {
        "q": "Une file fonctionne selon le principe FIFO.",
        "v": true,
        "why": "Vrai : premier entré, premier sorti, comme une file d'attente."
      },
      {
        "q": "Le type abstrait et l'implémentation d'une structure sont la même chose.",
        "v": false,
        "why": "Faux : le type abstrait est l'interface (les opérations) ; l'implémentation est la réalisation concrète."
      },
      {
        "q": "L'accès à un élément d'une liste par son indice se fait en $O(1)$.",
        "v": true,
        "why": "Vrai : l'accès indexé est en temps constant."
      },
      {
        "q": "Sur une liste Python, <code>pop()</code> (en fin) et <code>pop(0)</code> (en début) ont la même complexité.",
        "v": false,
        "why": "Faux : <code>pop()</code> est en $O(1)$, mais <code>pop(0)</code> est en $O(n)$ à cause du décalage."
      },
      {
        "q": "Une pile peut servir à gérer la fonction « annuler » (Ctrl+Z).",
        "v": true,
        "why": "Vrai : la dernière action effectuée est la première annulée, ce qui correspond au LIFO."
      },
      {
        "q": "Le parcours en largeur (BFS) utilise une pile.",
        "v": false,
        "why": "Faux : le BFS utilise une file (FIFO). C'est le parcours en profondeur qui utilise une pile."
      },
      {
        "q": "On peut dépiler une pile vide sans aucun problème.",
        "v": false,
        "why": "Faux : dépiler une structure vide est une erreur ; il faut tester est_vide avant."
      },
      {
        "q": "<code>collections.deque</code> permet d'enfiler et défiler en $O(1)$.",
        "v": true,
        "why": "Vrai : <code>append</code> et <code>popleft</code> de deque sont en temps constant."
      },
      {
        "q": "Un même type abstrait peut avoir plusieurs implémentations différentes.",
        "v": true,
        "why": "Vrai : par exemple une pile peut être réalisée avec une liste, un tableau ou une liste chaînée."
      }
    ],
    "qmethode": [
      {
        "q": "On veut une structure où l'on ressort toujours le dernier élément ajouté. Laquelle choisir ?",
        "opts": [
          "Une pile (LIFO)",
          "Une file (FIFO)",
          "Un dictionnaire",
          "Un arbre binaire"
        ],
        "ok": 0,
        "why": "« Dernier ajouté = premier sorti » correspond exactement au comportement LIFO d'une pile."
      },
      {
        "q": "On simule une file d'attente où les clients sont servis dans l'ordre d'arrivée. Quelle structure ?",
        "opts": [
          "Une pile (LIFO)",
          "Une file (FIFO)",
          "Une liste triée",
          "Un graphe"
        ],
        "ok": 1,
        "why": "L'ordre d'arrivée respecté = FIFO, donc une file."
      },
      {
        "q": "On doit défiler très souvent en tête. Quelle implémentation choisir pour rester efficace ?",
        "opts": [
          "Une liste avec <code>pop(0)</code>",
          "Une liste avec <code>pop()</code>",
          "<code>collections.deque</code> avec <code>popleft()</code>",
          "Un dictionnaire"
        ],
        "ok": 2,
        "why": "<code>deque.popleft()</code> est en $O(1)$, alors que <code>pop(0)</code> sur une liste est en $O(n)$."
      },
      {
        "q": "Pour implémenter une pile avec une liste, comment réaliser « empiler » ?",
        "opts": [
          "<code>liste.insert(0, x)</code>",
          "<code>liste.append(x)</code>",
          "<code>liste.pop()</code>",
          "<code>liste[0] = x</code>"
        ],
        "ok": 1,
        "why": "On prend le sommet en fin de liste : empiler = <code>append</code>, en $O(1)$."
      },
      {
        "q": "On veut parcourir un graphe en largeur (BFS). Quelle structure auxiliaire utiliser ?",
        "opts": [
          "Une pile",
          "Une file",
          "Une liste triée",
          "Un tableau de hachage"
        ],
        "ok": 1,
        "why": "Le BFS explore par niveaux successifs : on stocke les sommets à visiter dans une file (FIFO)."
      },
      {
        "q": "On veut vérifier qu'une expression est bien parenthésée. Quelle structure est adaptée ?",
        "opts": [
          "Une file",
          "Une pile",
          "Un dictionnaire",
          "Un arbre AVL"
        ],
        "ok": 1,
        "why": "On empile chaque parenthèse ouvrante et on dépile à chaque fermante : c'est un usage classique de la pile."
      },
      {
        "q": "Le code appelant ne doit pas dépendre de la réalisation interne d'une structure. Quel principe respecter ?",
        "opts": [
          "Séparer l'interface (type abstrait) de l'implémentation",
          "Toujours utiliser une liste Python",
          "Stocker tout dans un dictionnaire",
          "Trier les données avant chaque opération"
        ],
        "ok": 0,
        "why": "Séparer interface et implémentation permet de changer la réalisation sans toucher au code utilisateur."
      },
      {
        "q": "On gère le bouton « précédent » d'un navigateur (revenir à la page d'avant). Quelle structure ?",
        "opts": [
          "Une file (FIFO)",
          "Une pile (LIFO)",
          "Une liste triée",
          "Un graphe orienté"
        ],
        "ok": 1,
        "why": "On revient à la dernière page visitée d'abord : comportement LIFO, donc une pile."
      }
    ]
  },
  {
    "id": "dictionnaires",
    "tag": "Structures de données",
    "title": "Dictionnaires et hachage",
    "intro": "Le dictionnaire (ou tableau associatif) associe à chaque <b>clé</b> une <b>valeur</b>. Contrairement au tableau indexé par des entiers $0, 1, 2, \\ldots$, on accède à une donnée par sa clé. Grâce aux <b>tables de hachage</b>, l'accès, l'insertion et la suppression se font en moyenne en $O(1)$, ce qui en fait l'une des structures les plus utilisées en informatique (index, cache, comptage, configuration...).",
    "objectifs": [
      "Comprendre la notion de structure associative clé &rarr; valeur.",
      "Manipuler un dictionnaire Python : création, accès, insertion, test d'appartenance, parcours.",
      "Connaître les contraintes sur les clés (uniques et immuables).",
      "Expliquer le principe d'une fonction de hachage et d'une table de hachage.",
      "Comprendre ce qu'est une collision et savoir qu'elle doit être gérée.",
      "Connaître la complexité moyenne $O(1)$ des opérations et ses limites."
    ],
    "cours": [
      {
        "t": "Dictionnaire : une structure clé &rarr; valeur",
        "d": "Un <b>dictionnaire</b> est une collection de couples (clé, valeur). On retrouve une valeur à partir de sa clé, et non à partir d'une position. En Python on l'écrit entre accolades :<pre><code>d = {\"Alice\": 17, \"Bob\": 18}\nd[\"Alice\"]   # renvoie 17\nd = {}        # dictionnaire vide</code></pre>Chaque clé n'apparaît qu'une seule fois. C'est une structure <b>mutable</b> : on peut la modifier après création."
      },
      {
        "t": "Opérations de base",
        "d": "Insertion ou modification : <code>d[cle] = valeur</code> (crée la clé si absente, écrase sinon). Test d'appartenance d'une <b>clé</b> : <code>cle in d</code> (renvoie un booléen). Suppression : <code>del d[cle]</code>. Nombre de couples : <code>len(d)</code>. Accès à une clé absente avec <code>d[cle]</code> lève une <code>KeyError</code> ; pour éviter cela on utilise <code>d.get(cle, defaut)</code> qui renvoie une valeur par défaut."
      },
      {
        "t": "Parcourir un dictionnaire",
        "d": "Par défaut, parcourir un dictionnaire parcourt ses <b>clés</b> :<pre><code>for cle in d:\n    print(cle, d[cle])</code></pre>Trois méthodes pratiques : <code>d.keys()</code> donne les clés, <code>d.values()</code> les valeurs, et <code>d.items()</code> les couples (clé, valeur) :<pre><code>for cle, val in d.items():\n    print(cle, \"-&gt;\", val)</code></pre>"
      },
      {
        "t": "Contraintes sur les clés : uniques et immuables",
        "d": "Une clé doit être <b>unique</b> (réaffecter une clé existante écrase l'ancienne valeur) et <b>immuable</b> (hachable). On peut donc utiliser <code>str</code>, <code>int</code>, <code>float</code>, <code>bool</code> ou <code>tuple</code> (de valeurs immuables) comme clé, mais <b>pas une liste</b> ni un dictionnaire : <code>d[[1,2]] = 3</code> lève <code>TypeError: unhashable type: 'list'</code>. Les <b>valeurs</b>, elles, peuvent être de n'importe quel type."
      },
      {
        "t": "Fonction de hachage et table de hachage",
        "d": "Sous le capot, un dictionnaire est implémenté par une <b>table de hachage</b>. Une <b>fonction de hachage</b> transforme une clé en un entier, qui sert d'<b>indice</b> dans un tableau interne. Comme on calcule directement la position, l'accès est en moyenne en $O(1)$ : pas besoin de parcourir toute la structure. Quand deux clés différentes donnent le même indice, on parle de <b>collision</b> ; la table doit alors les gérer (par exemple en chaînant les couples au même indice). Avec une bonne fonction de hachage, les collisions restent rares et la complexité reste $O(1)$ en moyenne."
      }
    ],
    "formulaireTitre": "Opérations sur un dictionnaire Python",
    "formulaire": [
      [
        "Créer un dictionnaire vide",
        "<code>d = {}</code>"
      ],
      [
        "Créer avec des couples",
        "<code>d = {\"a\": 1, \"b\": 2}</code>"
      ],
      [
        "Lire / insérer / modifier",
        "<code>d[cle] = valeur</code>"
      ],
      [
        "Accès à une valeur",
        "<code>d[cle]</code> (KeyError si absente)"
      ],
      [
        "Accès sécurisé",
        "<code>d.get(cle, defaut)</code>"
      ],
      [
        "Tester une clé",
        "<code>cle in d</code>"
      ],
      [
        "Supprimer une clé",
        "<code>del d[cle]</code>"
      ],
      [
        "Nombre de couples",
        "<code>len(d)</code>"
      ],
      [
        "Parcourir clés / valeurs / couples",
        "<code>d.keys()</code>, <code>d.values()</code>, <code>d.items()</code>"
      ],
      [
        "Complexité moyenne accès/insertion",
        "$O(1)$"
      ]
    ],
    "methodes": [
      {
        "t": "Compter les occurrences d'éléments",
        "etapes": [
          "Créer un dictionnaire vide : <code>compteur = {}</code>.",
          "Parcourir chaque élément de la collection.",
          "Si l'élément n'est pas encore une clé, l'initialiser à 0 (ou utiliser <code>compteur.get(e, 0)</code>).",
          "Incrémenter : <code>compteur[e] = compteur.get(e, 0) + 1</code>.",
          "À la fin, <code>compteur</code> associe chaque élément à son nombre d'apparitions."
        ]
      },
      {
        "t": "Choisir entre liste et dictionnaire",
        "etapes": [
          "Si on accède aux données par une position / un rang &rarr; liste (tableau).",
          "Si on accède aux données par un identifiant (nom, code, clé) &rarr; dictionnaire.",
          "Pour tester rapidement la présence d'un élément parmi beaucoup : dictionnaire (ou ensemble), test en $O(1)$ contre $O(n)$ pour une liste.",
          "Vérifier que les clés envisagées sont immuables (sinon le dictionnaire est impossible)."
        ]
      },
      {
        "t": "Parcourir clés et valeurs ensemble",
        "etapes": [
          "Utiliser <code>d.items()</code> qui renvoie les couples (clé, valeur).",
          "Décomposer dans la boucle : <code>for cle, val in d.items():</code>.",
          "Utiliser <code>cle</code> et <code>val</code> directement dans le corps de la boucle.",
          "Ne pas supposer d'ordre particulier autre que l'ordre d'insertion."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Exercice sur le traitement de données en table (CSV) : enregistrements représentés par des dictionnaires, parcours et filtrage selon des clés.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Comptage d'occurrences à l'aide d'un dictionnaire et complétion d'une fonction Python parcourant une collection.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Manipulation de dictionnaires : accès par clé, test d'appartenance et construction d'un dictionnaire à partir de données.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Trois pièges classiques : (1) utiliser une <b>clé mutable</b> comme une liste lève <code>TypeError: unhashable type</code> &mdash; on utilise un tuple à la place ; (2) réaffecter une clé existante <b>écrase</b> silencieusement l'ancienne valeur, car une clé est unique ; (3) <code>cle in d</code> teste la présence d'une <b>clé</b>, pas d'une valeur. Enfin, un dictionnaire n'est <b>pas trié</b> : il conserve l'ordre d'insertion mais ne classe pas les clés, et l'accès $O(1)$ est une moyenne (les collisions peuvent ponctuellement le dégrader).",
    "qcm": [
      {
        "q": "Comment crée-t-on un dictionnaire vide en Python ?",
        "opts": [
          "<code>d = []</code>",
          "<code>d = {}</code>",
          "<code>d = ()</code>",
          "<code>d = dict[]</code>"
        ],
        "ok": 1,
        "why": "<code>{}</code> crée un dictionnaire vide. <code>[]</code> crée une liste et <code>()</code> un tuple vide."
      },
      {
        "q": "Quelle instruction associe la valeur 17 à la clé \"Alice\" ?",
        "opts": [
          "<code>d[\"Alice\"] == 17</code>",
          "<code>d.add(\"Alice\", 17)</code>",
          "<code>d[\"Alice\"] = 17</code>",
          "<code>d(\"Alice\") = 17</code>"
        ],
        "ok": 2,
        "why": "On affecte avec <code>d[cle] = valeur</code>. <code>==</code> est une comparaison, et <code>.add</code> n'existe pas pour les dictionnaires."
      },
      {
        "q": "Que teste l'expression <code>\"Bob\" in d</code> ?",
        "opts": [
          "Si \"Bob\" est une valeur de d",
          "Si \"Bob\" est une clé de d",
          "Si d contient au moins 1 élément",
          "Si \"Bob\" est un tuple"
        ],
        "ok": 1,
        "why": "<code>in</code> sur un dictionnaire teste la présence d'une <b>clé</b>, pas d'une valeur."
      },
      {
        "q": "Quelle est la complexité moyenne de l'accès à une valeur par sa clé ?",
        "opts": [
          "$O(1)$",
          "$O(\\log n)$",
          "$O(n)$",
          "$O(n^2)$"
        ],
        "ok": 0,
        "why": "Grâce au hachage, l'accès se fait en moyenne en temps constant $O(1)$."
      },
      {
        "q": "Lequel de ces objets NE peut PAS servir de clé de dictionnaire ?",
        "opts": [
          "Un entier",
          "Une chaîne de caractères",
          "Un tuple d'entiers",
          "Une liste"
        ],
        "ok": 3,
        "why": "Une liste est mutable donc non hachable : elle ne peut pas être une clé. Les autres sont immuables."
      },
      {
        "q": "Que renvoie <code>d.items()</code> ?",
        "opts": [
          "Les clés seulement",
          "Les valeurs seulement",
          "Les couples (clé, valeur)",
          "Le nombre d'éléments"
        ],
        "ok": 2,
        "why": "<code>.items()</code> donne les couples (clé, valeur), idéal pour parcourir les deux ensemble."
      },
      {
        "q": "Que se passe-t-il si on exécute <code>d[\"x\"] = 1</code> puis <code>d[\"x\"] = 5</code> ?",
        "opts": [
          "d contient deux clés \"x\"",
          "La valeur de \"x\" est 5 (écrasée)",
          "Une erreur est levée",
          "La valeur de \"x\" est 1"
        ],
        "ok": 1,
        "why": "Une clé est unique : la seconde affectation écrase la valeur. <code>d[\"x\"]</code> vaut 5."
      },
      {
        "q": "À quoi sert une fonction de hachage dans une table de hachage ?",
        "opts": [
          "À trier les clés par ordre croissant",
          "À transformer une clé en indice du tableau interne",
          "À compter les éléments",
          "À supprimer les doublons de valeurs"
        ],
        "ok": 1,
        "why": "La fonction de hachage transforme la clé en un entier servant d'indice, ce qui permet l'accès direct en $O(1)$."
      },
      {
        "q": "Qu'appelle-t-on une collision dans une table de hachage ?",
        "opts": [
          "Deux dictionnaires identiques",
          "Deux clés différentes donnant le même indice",
          "Une clé associée à deux valeurs",
          "Une clé mutable"
        ],
        "ok": 1,
        "why": "Il y a collision quand deux clés distinctes sont hachées vers le même indice ; la table doit gérer ce cas."
      },
      {
        "q": "Comment accéder à la valeur de \"score\" en évitant une erreur si la clé est absente ?",
        "opts": [
          "<code>d[\"score\"]</code>",
          "<code>d.get(\"score\", 0)</code>",
          "<code>d in \"score\"</code>",
          "<code>get(d, \"score\")</code>"
        ],
        "ok": 1,
        "why": "<code>d.get(cle, defaut)</code> renvoie la valeur par défaut si la clé est absente, sans lever <code>KeyError</code>."
      },
      {
        "q": "Que fait <code>for k in d:</code> par défaut ?",
        "opts": [
          "Parcourt les valeurs",
          "Parcourt les couples (clé, valeur)",
          "Parcourt les clés",
          "Lève une erreur"
        ],
        "ok": 2,
        "why": "Itérer directement sur un dictionnaire parcourt ses clés."
      },
      {
        "q": "Quelle structure est la mieux adaptée pour associer un numéro étudiant à son nom ?",
        "opts": [
          "Une liste de noms",
          "Un dictionnaire numéro &rarr; nom",
          "Un entier",
          "Une chaîne de caractères"
        ],
        "ok": 1,
        "why": "L'association d'un identifiant (numéro) à une donnée (nom) est exactement le rôle d'un dictionnaire."
      }
    ],
    "flash": [
      {
        "front": "Qu'est-ce qu'un dictionnaire ?",
        "back": "Une structure associative qui relie des <b>clés</b> à des <b>valeurs</b> ; on accède à une valeur par sa clé."
      },
      {
        "front": "Créer un dictionnaire vide en Python ?",
        "back": "<code>d = {}</code>"
      },
      {
        "front": "Ajouter ou modifier un couple ?",
        "back": "<code>d[cle] = valeur</code>"
      },
      {
        "front": "Tester si une clé existe ?",
        "back": "<code>cle in d</code> (booléen)"
      },
      {
        "front": "Parcourir les couples (clé, valeur) ?",
        "back": "<code>for cle, val in d.items():</code>"
      },
      {
        "front": "Que renvoient .keys(), .values(), .items() ?",
        "back": "Respectivement les clés, les valeurs et les couples (clé, valeur)."
      },
      {
        "front": "Quels types peuvent être des clés ?",
        "back": "Des types <b>immuables</b> : <code>int</code>, <code>str</code>, <code>float</code>, <code>bool</code>, <code>tuple</code> (pas de liste)."
      },
      {
        "front": "Complexité moyenne d'accès/insertion ?",
        "back": "$O(1)$ grâce au hachage."
      },
      {
        "front": "Qu'est-ce qu'une fonction de hachage ?",
        "back": "Une fonction qui transforme une clé en un indice d'un tableau interne."
      },
      {
        "front": "Qu'est-ce qu'une collision ?",
        "back": "Deux clés différentes hachées vers le même indice ; la table de hachage doit la gérer."
      },
      {
        "front": "Accès sécurisé à une clé peut-être absente ?",
        "back": "<code>d.get(cle, defaut)</code> renvoie <code>defaut</code> si absente."
      },
      {
        "front": "Que se passe-t-il en réaffectant une clé existante ?",
        "back": "L'ancienne valeur est <b>écrasée</b> : une clé est unique."
      }
    ],
    "vraifaux": [
      {
        "q": "On accède à la valeur d'un dictionnaire par sa clé, pas par une position.",
        "v": true,
        "why": "C'est la définition d'une structure associative."
      },
      {
        "q": "Une liste peut servir de clé de dictionnaire.",
        "v": false,
        "why": "Une liste est mutable donc non hachable : <code>TypeError</code>. Il faut un type immuable (ex. tuple)."
      },
      {
        "q": "Une même clé peut apparaître plusieurs fois dans un dictionnaire.",
        "v": false,
        "why": "Les clés sont uniques ; réaffecter une clé écrase sa valeur."
      },
      {
        "q": "L'accès à une valeur par sa clé est en moyenne en $O(1)$.",
        "v": true,
        "why": "Le hachage permet un accès direct en temps constant en moyenne."
      },
      {
        "q": "Une collision se produit quand deux clés différentes donnent le même indice.",
        "v": true,
        "why": "C'est la définition d'une collision dans une table de hachage."
      },
      {
        "q": "Les valeurs d'un dictionnaire doivent obligatoirement être immuables.",
        "v": false,
        "why": "Seules les <b>clés</b> doivent être immuables ; les valeurs peuvent être de n'importe quel type."
      },
      {
        "q": "Un dictionnaire trie automatiquement ses clés par ordre croissant.",
        "v": false,
        "why": "Un dictionnaire n'est pas trié ; il conserve l'ordre d'insertion mais ne classe pas les clés."
      },
      {
        "q": "<code>cle in d</code> teste la présence d'une valeur dans d.",
        "v": false,
        "why": "Cet opérateur teste la présence d'une <b>clé</b>, pas d'une valeur."
      },
      {
        "q": "<code>d.get(cle, 0)</code> évite une KeyError si la clé est absente.",
        "v": true,
        "why": "<code>.get</code> renvoie la valeur par défaut au lieu de lever une exception."
      },
      {
        "q": "Un tuple d'entiers peut être utilisé comme clé.",
        "v": true,
        "why": "Un tuple de valeurs immuables est hachable, donc utilisable comme clé."
      }
    ],
    "qmethode": [
      {
        "q": "On veut compter combien de fois chaque mot apparaît dans un texte. Quelle structure choisir ?",
        "opts": [
          "Un dictionnaire mot &rarr; nombre",
          "Une liste de mots",
          "Un entier",
          "Un tuple"
        ],
        "ok": 0,
        "why": "Associer chaque mot à son compteur est l'usage typique d'un dictionnaire (clé = mot, valeur = nombre)."
      },
      {
        "q": "On doit vérifier très souvent si un identifiant est présent parmi des millions d'identifiants. Quelle structure privilégier ?",
        "opts": [
          "Une liste (test en $O(n)$)",
          "Un dictionnaire ou un ensemble (test en $O(1)$)",
          "Une chaîne",
          "Un tuple trié"
        ],
        "ok": 1,
        "why": "Le test d'appartenance est en moyenne $O(1)$ avec un dictionnaire/ensemble contre $O(n)$ pour une liste."
      },
      {
        "q": "On veut associer des coordonnées (x, y) à une couleur. Quel type pour la clé ?",
        "opts": [
          "Une liste [x, y]",
          "Un tuple (x, y)",
          "Deux entiers séparés",
          "Une chaîne modifiable"
        ],
        "ok": 1,
        "why": "Un tuple <code>(x, y)</code> est immuable donc hachable : il convient comme clé, contrairement à une liste."
      },
      {
        "q": "On veut parcourir un dictionnaire en utilisant à la fois les clés et les valeurs. Quelle méthode ?",
        "opts": [
          "<code>d.keys()</code>",
          "<code>d.values()</code>",
          "<code>d.items()</code>",
          "<code>len(d)</code>"
        ],
        "ok": 2,
        "why": "<code>.items()</code> renvoie les couples (clé, valeur), parfait pour les utiliser ensemble."
      },
      {
        "q": "On veut incrémenter un compteur sans planter si la clé n'existe pas encore. Quelle approche ?",
        "opts": [
          "<code>c[e] = c[e] + 1</code>",
          "<code>c[e] = c.get(e, 0) + 1</code>",
          "<code>c[e] += e</code>",
          "<code>c.add(e)</code>"
        ],
        "ok": 1,
        "why": "<code>c.get(e, 0)</code> renvoie 0 si la clé est absente, évitant la <code>KeyError</code> au premier passage."
      },
      {
        "q": "On stocke une fiche élève {\"nom\": ..., \"age\": ...}. Comment représenter un ensemble de fiches ?",
        "opts": [
          "Une liste de dictionnaires",
          "Un dictionnaire de dictionnaires uniquement",
          "Un seul entier",
          "Une chaîne géante"
        ],
        "ok": 0,
        "why": "Une liste de dictionnaires (table d'enregistrements) est la représentation classique des données en table."
      },
      {
        "q": "On constate qu'une donnée a disparu après <code>d[cle] = nouvelle</code>. Cause probable ?",
        "opts": [
          "Le dictionnaire est trié",
          "La clé existait déjà : la valeur a été écrasée",
          "Les dictionnaires sont en lecture seule",
          "in ne marche pas"
        ],
        "ok": 1,
        "why": "Comme les clés sont uniques, réaffecter une clé existante écrase l'ancienne valeur."
      }
    ]
  },
  {
    "id": "arbres",
    "tag": "Structures de données",
    "title": "Arbres",
    "intro": "Un arbre est une structure de données hiérarchique : un ensemble de nœuds organisés en niveaux à partir d'une racine unique, chaque nœud (sauf la racine) ayant exactement un parent. Contrairement aux structures linéaires (liste, pile, file), un arbre branche : c'est la structure idéale pour représenter une hiérarchie (arborescence de fichiers, arbre généalogique, expression mathématique) ou pour accélérer la recherche. Ce chapitre fixe d'abord le vocabulaire EXACT (souvent piégeux : hauteur vs profondeur, taille vs hauteur), puis étudie les arbres binaires, les arbres binaires de recherche (ABR) qui permettent une recherche en $O(\\log n)$ quand ils sont équilibrés, et enfin les quatre parcours classiques (préfixe, infixe, suffixe, largeur).",
    "objectifs": [
      "Maîtriser le vocabulaire exact des arbres : racine, nœud, feuille, fils, parent, sous-arbre, branche, arête, arbre vide.",
      "Distinguer sans hésiter la taille (nombre de nœuds), la hauteur de l'arbre et la profondeur (niveau) d'un nœud.",
      "Définir un arbre binaire et reconnaître un arbre binaire complet ou parfait ; relier nombre de nœuds et hauteur.",
      "Connaître la propriété d'un arbre binaire de recherche (ABR) et y rechercher / insérer une valeur en $O(h)$.",
      "Écrire et reconnaître les parcours en profondeur (préfixe, infixe, suffixe) et en largeur, et savoir que l'infixe d'un ABR donne les valeurs triées.",
      "Implémenter un arbre binaire en Python (classe Nœud) et coder ses parcours récursifs."
    ],
    "cours": [
      {
        "t": "Vocabulaire de base",
        "d": "Un <b>arbre</b> est constitué de <b>nœuds</b> reliés par des <b>arêtes</b>. Le nœud du sommet est la <b>racine</b> (un seul, sans parent). Chaque nœud a un unique <b>parent</b> (sauf la racine) et zéro, un ou plusieurs <b>fils</b> (ou enfants). Un nœud sans fils est une <b>feuille</b> ; un nœud qui a au moins un fils est un nœud interne. Tout nœud, avec l'ensemble de ses descendants, forme un <b>sous-arbre</b>. Une <b>branche</b> est un chemin de la racine jusqu'à une feuille. L'<b>arbre vide</b> est l'arbre sans aucun nœud : c'est le cas de base de presque toutes les fonctions récursives sur les arbres."
      },
      {
        "t": "Taille, hauteur, profondeur",
        "d": "Trois mesures à ne JAMAIS confondre. La <b>taille</b> = nombre total de nœuds de l'arbre. La <b>profondeur</b> (ou <b>niveau</b>) d'un nœud = nombre d'arêtes entre la racine et ce nœud (la racine est à la profondeur 0). La <b>hauteur</b> de l'arbre = la plus grande profondeur atteinte, c'est-à-dire la longueur de la plus longue branche (un arbre réduit à sa racine a une hauteur de 0 ; l'arbre vide une hauteur conventionnellement de -1). Mémo : la <b>profondeur</b> se mesure POUR UN nœud (descendant depuis la racine), la <b>hauteur</b> caractérise l'arbre ENTIER (sa branche la plus longue)."
      },
      {
        "t": "Arbre binaire",
        "d": "Un <b>arbre binaire</b> est un arbre où chaque nœud a au plus 2 fils, distingués et ordonnés : un <b>fils gauche</b> et un <b>fils droit</b> (l'ordre compte, et un nœud peut avoir un fils gauche sans fils droit). Cas particuliers : un arbre binaire est <b>complet</b> (parfait) lorsque tous les niveaux sont entièrement remplis. Un arbre binaire parfait de hauteur $h$ possède exactement $2^{h+1}-1$ nœuds (1 à la racine, 2 au niveau 1, 4 au niveau 2…). Conséquence majeure : un arbre binaire de $n$ nœuds a une hauteur d'au moins $O(\\log n)$, et au plus $n-1$ (cas dégénéré « peigne » où chaque nœud n'a qu'un fils, l'arbre se comporte alors comme une liste)."
      },
      {
        "t": "Arbre binaire de recherche (ABR)",
        "d": "Un <b>ABR</b> (en anglais BST, <i>Binary Search Tree</i>) est un arbre binaire qui respecte une propriété d'ordre sur les clés : pour tout nœud, <b>toutes</b> les valeurs du sous-arbre gauche sont &lt; à la valeur du nœud, et <b>toutes</b> celles du sous-arbre droit sont &gt; à la valeur du nœud (gauche &lt; nœud &lt; droite). Pour <b>rechercher</b> une valeur : on la compare à la racine, puis on descend à gauche si elle est plus petite, à droite si elle est plus grande, jusqu'à la trouver ou tomber sur un arbre vide. Chaque comparaison élimine un sous-arbre entier : la recherche et l'<b>insertion</b> coûtent $O(h)$, soit $O(\\log n)$ si l'arbre est équilibré, mais $O(n)$ s'il est dégénéré en peigne."
      },
      {
        "t": "Les parcours d'arbre",
        "d": "<b>Parcourir</b> un arbre = visiter tous ses nœuds dans un ordre. On distingue deux familles. (1) Le <b>parcours en profondeur</b> (récursif), décliné en trois ordres selon le moment où l'on traite la racine par rapport à ses sous-arbres : <b>préfixe</b> (racine, puis gauche, puis droite), <b>infixe</b> (gauche, racine, droite) et <b>suffixe</b> (gauche, droite, racine). (2) Le <b>parcours en largeur</b> visite les nœuds niveau par niveau, de gauche à droite ; il s'implémente avec une <b>file</b> (FIFO) : on défile un nœud, on le traite, on enfile ses fils. Propriété essentielle : le parcours <b>infixe d'un ABR</b> visite les valeurs dans l'ordre <b>croissant</b> (trié)."
      }
    ],
    "formulaireTitre": "Vocabulaire & propriétés",
    "formulaire": [
      [
        "Racine",
        "Unique nœud sans parent, au sommet de l'arbre."
      ],
      [
        "Feuille",
        "Nœud sans aucun fils (nœud externe)."
      ],
      [
        "Taille",
        "Nombre total de nœuds de l'arbre."
      ],
      [
        "Profondeur (niveau) d'un nœud",
        "Nombre d'arêtes de la racine à ce nœud ; racine = profondeur 0."
      ],
      [
        "Hauteur de l'arbre",
        "Plus grande profondeur = longueur de la plus longue branche ; arbre vide = -1, racine seule = 0."
      ],
      [
        "Arbre binaire",
        "Chaque nœud a au plus 2 fils ordonnés : fils gauche et fils droit."
      ],
      [
        "Arbre binaire parfait de hauteur $h$",
        "Tous les niveaux remplis : exactement $2^{h+1}-1$ nœuds."
      ],
      [
        "Propriété ABR",
        "Pour tout nœud : sous-arbre gauche &lt; nœud &lt; sous-arbre droit."
      ],
      [
        "Recherche / insertion dans un ABR",
        "$O(h)$, soit $O(\\log n)$ si équilibré, $O(n)$ si dégénéré (peigne)."
      ],
      [
        "Parcours infixe d'un ABR",
        "Visite les valeurs dans l'ordre croissant (trié)."
      ]
    ],
    "methodes": [
      {
        "t": "Calculer taille et hauteur récursivement",
        "etapes": [
          "Cas de base : un arbre vide a une taille de 0 et une hauteur de -1.",
          "Taille : retourner 1 + taille(sous-arbre gauche) + taille(sous-arbre droit).",
          "Hauteur : retourner 1 + max(hauteur(gauche), hauteur(droit)).",
          "Vérifier la cohérence sur un petit exemple dessiné (racine seule : taille 1, hauteur 0)."
        ]
      },
      {
        "t": "Rechercher une valeur dans un ABR",
        "etapes": [
          "Si l'arbre est vide : la valeur est absente, retourner False.",
          "Comparer la valeur cherchée à la clé de la racine.",
          "Si égales : trouvée, retourner True.",
          "Si la valeur cherchée est &lt; à la racine : descendre récursivement dans le sous-arbre gauche.",
          "Sinon (valeur &gt; racine) : descendre dans le sous-arbre droit. Coût $O(h)$."
        ]
      },
      {
        "t": "Effectuer un parcours en profondeur (récursif)",
        "etapes": [
          "Cas de base : si l'arbre est vide, ne rien faire (s'arrêter).",
          "Préfixe : traiter la racine, PUIS parcourir gauche, PUIS droite.",
          "Infixe : parcourir gauche, PUIS traiter la racine, PUIS droite (donne le tri sur un ABR).",
          "Suffixe : parcourir gauche, PUIS droite, PUIS traiter la racine.",
          "Le nom (préfixe/infixe/suffixe) indique la position du traitement de la racine."
        ]
      },
      {
        "t": "Effectuer un parcours en largeur (avec une file)",
        "etapes": [
          "Créer une file et y enfiler la racine.",
          "Tant que la file n'est pas vide : défiler un nœud (le plus ancien, FIFO).",
          "Traiter ce nœud (l'afficher / l'ajouter au résultat).",
          "Enfiler son fils gauche puis son fils droit (s'ils existent).",
          "Résultat : les nœuds sont visités niveau par niveau, de gauche à droite."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Implémentation d'un arbre binaire de recherche par une classe Python : méthodes d'insertion et de recherche, comptage des nœuds, parcours infixe pour obtenir les clés triées.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Arbre binaire représentant une expression / une structure hiérarchique : calcul de la taille et de la hauteur par récursivité, identification des feuilles, parcours en profondeur.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Manipulation d'un arbre binaire (vocabulaire, hauteur, parcours) et raisonnement sur l'efficacité de la recherche dans un ABR selon qu'il est équilibré ou non.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Les confusions classiques (et lourdement sanctionnées) : (1) HAUTEUR vs PROFONDEUR — la profondeur se mesure pour UN nœud (depuis la racine), la hauteur caractérise l'arbre entier (sa branche la plus longue). (2) TAILLE vs HAUTEUR — la taille compte les nœuds, la hauteur mesure une longueur de branche : un arbre peut avoir une grande taille et une petite hauteur (équilibré) ou l'inverse. (3) Croire que la recherche dans un ABR est TOUJOURS en $O(\\log n)$ : c'est $O(h)$, et $h$ ne vaut $\\log n$ QUE si l'arbre est équilibré ; un ABR dégénéré en peigne donne $O(n)$, comme une liste. (4) Oublier que c'est le parcours INFIXE (et pas préfixe ni suffixe) d'un ABR qui restitue les valeurs TRIÉES.",
    "qcm": [
      {
        "q": "Dans un arbre, comment appelle-t-on un nœud qui n'a aucun fils ?",
        "opts": [
          "Une racine",
          "Une feuille",
          "Une branche",
          "Une arête"
        ],
        "ok": 1,
        "why": "Un nœud sans fils est une feuille (nœud externe). La racine est le nœud sans parent ; une branche est un chemin racine→feuille ; une arête relie deux nœuds."
      },
      {
        "q": "Quelle est la TAILLE d'un arbre ?",
        "opts": [
          "La longueur de sa plus longue branche",
          "Le nombre de feuilles",
          "Le nombre total de nœuds",
          "La profondeur de la racine"
        ],
        "ok": 2,
        "why": "La taille = nombre total de nœuds de l'arbre. La plus longue branche, c'est la hauteur ; ne pas confondre."
      },
      {
        "q": "Quelle est la profondeur (le niveau) de la racine d'un arbre ?",
        "opts": [
          "0",
          "1",
          "-1",
          "Égale à la hauteur de l'arbre"
        ],
        "ok": 0,
        "why": "La racine est à la profondeur 0 (zéro arête la sépare d'elle-même). On descend ensuite : ses fils sont à la profondeur 1, etc."
      },
      {
        "q": "La HAUTEUR d'un arbre est définie comme :",
        "opts": [
          "Le nombre de ses nœuds internes",
          "La plus grande profondeur atteinte (longueur de la plus longue branche)",
          "Le nombre de ses feuilles",
          "Le nombre de fils de la racine"
        ],
        "ok": 1,
        "why": "La hauteur = la plus grande profondeur = la longueur de la plus longue branche, de la racine jusqu'à la feuille la plus éloignée."
      },
      {
        "q": "Dans un arbre binaire, combien de fils un nœud peut-il avoir au maximum ?",
        "opts": [
          "1",
          "2",
          "3",
          "Un nombre quelconque"
        ],
        "ok": 1,
        "why": "Par définition d'un arbre binaire, chaque nœud a au plus 2 fils (un fils gauche et/ou un fils droit). Un arbre quelconque autorise un nombre arbitraire de fils."
      },
      {
        "q": "Un arbre binaire parfait (complet) de hauteur $h$ contient exactement combien de nœuds ?",
        "opts": [
          "$h+1$",
          "$2h$",
          "$2^{h+1}-1$",
          "$2^h$"
        ],
        "ok": 2,
        "why": "Tous les niveaux remplis : $1 + 2 + 4 + \\dots + 2^h = 2^{h+1}-1$ nœuds. Pour $h=2$ : $2^3-1 = 7$ nœuds."
      },
      {
        "q": "Quelle est la propriété caractéristique d'un arbre binaire de recherche (ABR) ?",
        "opts": [
          "Tous les niveaux sont remplis",
          "Pour tout nœud : sous-arbre gauche &lt; nœud &lt; sous-arbre droit",
          "Chaque feuille est à la même profondeur",
          "La racine contient la plus grande valeur"
        ],
        "ok": 1,
        "why": "L'ABR impose un ordre : à gauche les valeurs plus petites que le nœud, à droite les plus grandes (gauche &lt; nœud &lt; droite). Les autres propositions décrivent d'autres notions."
      },
      {
        "q": "Quel parcours d'un ABR restitue les valeurs dans l'ordre croissant (trié) ?",
        "opts": [
          "Le parcours préfixe",
          "Le parcours infixe",
          "Le parcours suffixe",
          "Le parcours en largeur"
        ],
        "ok": 1,
        "why": "Le parcours infixe (gauche, racine, droite) d'un ABR visite les clés dans l'ordre croissant, grâce à la propriété d'ordre de l'ABR."
      },
      {
        "q": "Dans quel ordre le parcours PRÉFIXE traite-t-il les éléments ?",
        "opts": [
          "Racine, sous-arbre gauche, sous-arbre droit",
          "Sous-arbre gauche, racine, sous-arbre droit",
          "Sous-arbre gauche, sous-arbre droit, racine",
          "Niveau par niveau"
        ],
        "ok": 0,
        "why": "Préfixe = la racine est traitée en PREMIER, puis le sous-arbre gauche, puis le droit. Le préfixe « pré » rappelle que la racine vient avant."
      },
      {
        "q": "Quelle structure de données utilise-t-on pour réaliser un parcours en LARGEUR ?",
        "opts": [
          "Une pile (LIFO)",
          "Une file (FIFO)",
          "Un dictionnaire",
          "Un ABR"
        ],
        "ok": 1,
        "why": "Le parcours en largeur utilise une file (FIFO) : on enfile la racine, puis on défile en enfilant les fils, ce qui visite les nœuds niveau par niveau."
      },
      {
        "q": "Quelle est la complexité de la recherche d'une valeur dans un ABR de hauteur $h$ ?",
        "opts": [
          "$O(1)$",
          "$O(h)$",
          "$O(n^2)$",
          "$O(n \\log n)$"
        ],
        "ok": 1,
        "why": "À chaque étape on descend d'un niveau en éliminant un sous-arbre : le coût est en $O(h)$. Si l'arbre est équilibré, $h \\approx \\log n$, d'où $O(\\log n)$."
      },
      {
        "q": "Un ABR contenant $n$ valeurs est dégénéré en « peigne » (chaque nœud n'a qu'un seul fils). Quelle est alors la complexité de la recherche ?",
        "opts": [
          "$O(\\log n)$",
          "$O(1)$",
          "$O(n)$",
          "$O(2^n)$"
        ],
        "ok": 2,
        "why": "Un peigne a une hauteur $h = n-1$ : il se comporte comme une liste, donc la recherche est en $O(n)$. L'efficacité en $O(\\log n)$ suppose un arbre équilibré."
      }
    ],
    "flash": [
      {
        "front": "Qu'est-ce que la racine d'un arbre ?",
        "back": "L'unique nœud du sommet, sans parent. Tout autre nœud descend d'elle."
      },
      {
        "front": "Qu'est-ce qu'une feuille ?",
        "back": "Un nœud sans aucun fils (nœud externe)."
      },
      {
        "front": "Définis la TAILLE d'un arbre.",
        "back": "Le nombre total de nœuds de l'arbre."
      },
      {
        "front": "Définis la PROFONDEUR (niveau) d'un nœud.",
        "back": "Le nombre d'arêtes entre la racine et ce nœud. La racine est à la profondeur 0."
      },
      {
        "front": "Définis la HAUTEUR d'un arbre.",
        "back": "La plus grande profondeur atteinte = la longueur de la plus longue branche. Racine seule : 0 ; arbre vide : -1."
      },
      {
        "front": "Qu'est-ce qu'un arbre binaire ?",
        "back": "Un arbre où chaque nœud a au plus 2 fils ordonnés : un fils gauche et un fils droit."
      },
      {
        "front": "Combien de nœuds dans un arbre binaire parfait de hauteur $h$ ?",
        "back": "$2^{h+1}-1$ nœuds (tous les niveaux remplis)."
      },
      {
        "front": "Quelle est la propriété d'un ABR (BST) ?",
        "back": "Pour tout nœud : sous-arbre gauche &lt; nœud &lt; sous-arbre droit."
      },
      {
        "front": "Coût d'une recherche/insertion dans un ABR ?",
        "back": "$O(h)$ : $O(\\log n)$ si équilibré, $O(n)$ si dégénéré en peigne."
      },
      {
        "front": "Cite les trois parcours en profondeur.",
        "back": "Préfixe (racine-gauche-droite), infixe (gauche-racine-droite), suffixe (gauche-droite-racine)."
      },
      {
        "front": "Que donne le parcours infixe d'un ABR ?",
        "back": "Les valeurs dans l'ordre croissant (triées)."
      },
      {
        "front": "Quelle structure pour un parcours en largeur ?",
        "back": "Une file (FIFO) : on défile un nœud et on enfile ses fils, niveau par niveau."
      }
    ],
    "vraifaux": [
      {
        "q": "Dans un arbre, chaque nœud (sauf la racine) a exactement un parent.",
        "v": true,
        "why": "C'est la définition même d'un arbre : un seul parent par nœud, sauf la racine qui n'en a aucun."
      },
      {
        "q": "La hauteur et la profondeur désignent exactement la même chose.",
        "v": false,
        "why": "La profondeur se mesure POUR UN nœud (distance à la racine) ; la hauteur caractérise l'arbre entier (sa plus longue branche)."
      },
      {
        "q": "Un arbre binaire est un arbre dont chaque nœud a exactement 2 fils.",
        "v": false,
        "why": "Au PLUS 2 fils : un nœud peut avoir 0, 1 ou 2 fils. « Exactement 2 » serait trop restrictif."
      },
      {
        "q": "Le parcours infixe d'un ABR visite les valeurs dans l'ordre croissant.",
        "v": true,
        "why": "Grâce à la propriété gauche &lt; nœud &lt; droite, l'ordre infixe (gauche, racine, droite) produit les clés triées."
      },
      {
        "q": "La recherche dans un ABR est toujours en $O(\\log n)$.",
        "v": false,
        "why": "Elle est en $O(h)$. $h \\approx \\log n$ seulement si l'arbre est équilibré ; un ABR dégénéré en peigne donne $O(n)$."
      },
      {
        "q": "Le parcours en largeur d'un arbre s'implémente naturellement avec une pile (LIFO).",
        "v": false,
        "why": "Le parcours en largeur utilise une FILE (FIFO). La pile sert plutôt aux parcours en profondeur."
      },
      {
        "q": "Un arbre vide est un arbre valide, qui sert de cas de base aux fonctions récursives sur les arbres.",
        "v": true,
        "why": "L'arbre vide (aucun nœud) est le cas d'arrêt naturel de la récursivité (taille 0, hauteur -1)."
      },
      {
        "q": "Une branche est un chemin allant de la racine jusqu'à une feuille.",
        "v": true,
        "why": "Une branche relie la racine à une feuille en suivant les arêtes ; sa longueur contribue à la hauteur."
      },
      {
        "q": "Dans un arbre binaire de recherche, insérer une nouvelle valeur peut se faire en $O(h)$.",
        "v": true,
        "why": "On descend depuis la racine en suivant la propriété d'ordre jusqu'à un emplacement vide : autant d'étapes que la hauteur, donc $O(h)$."
      },
      {
        "q": "Le parcours suffixe traite la racine en premier.",
        "v": false,
        "why": "Le suffixe traite la racine en DERNIER (gauche, droite, racine). C'est le préfixe qui traite la racine en premier."
      }
    ],
    "qmethode": [
      {
        "q": "On veut récupérer toutes les clés d'un ABR déjà triées dans l'ordre croissant, sans trier ensuite. Quelle méthode choisir ?",
        "opts": [
          "Un parcours infixe de l'ABR",
          "Un parcours préfixe puis un tri",
          "Un parcours en largeur",
          "Un parcours suffixe"
        ],
        "ok": 0,
        "why": "Le parcours infixe d'un ABR fournit directement les valeurs triées : aucun tri supplémentaire n'est nécessaire."
      },
      {
        "q": "On souhaite calculer la hauteur d'un arbre binaire. Quelle approche est la plus adaptée ?",
        "opts": [
          "Une fonction récursive : 1 + max(hauteur(gauche), hauteur(droit)), avec arbre vide → -1",
          "Compter le nombre total de nœuds",
          "Faire un parcours en largeur et compter les nœuds",
          "Compter uniquement les feuilles"
        ],
        "ok": 0,
        "why": "La hauteur se calcule récursivement : hauteur(vide) = -1, sinon 1 + max des hauteurs des deux sous-arbres. Compter les nœuds donne la taille, pas la hauteur."
      },
      {
        "q": "On veut visiter les nœuds d'un arbre niveau par niveau, de gauche à droite. Quelle méthode utiliser ?",
        "opts": [
          "Un parcours en profondeur récursif",
          "Un parcours en largeur avec une file",
          "Un parcours infixe",
          "Une recherche dichotomique"
        ],
        "ok": 1,
        "why": "Le parcours en largeur, implémenté avec une file (FIFO), visite les nœuds niveau par niveau de gauche à droite."
      },
      {
        "q": "On doit tester si une valeur appartient à un grand ensemble de nombres, avec des recherches très fréquentes. On envisage un ABR. Quelle condition garantit l'efficacité en $O(\\log n)$ ?",
        "opts": [
          "Que l'ABR soit équilibré",
          "Que les valeurs soient toutes paires",
          "Que l'arbre soit un peigne",
          "Que la racine soit la plus petite valeur"
        ],
        "ok": 0,
        "why": "La recherche est en $O(h)$ ; elle n'atteint $O(\\log n)$ que si l'arbre est équilibré (hauteur minimale). Un peigne donnerait $O(n)$."
      },
      {
        "q": "On veut écrire une expression arithmétique sous forme postfixée (notation polonaise inverse) à partir de son arbre binaire d'expression. Quel parcours utiliser ?",
        "opts": [
          "Le parcours suffixe (post-ordre)",
          "Le parcours préfixe",
          "Le parcours infixe",
          "Le parcours en largeur"
        ],
        "ok": 0,
        "why": "Le parcours suffixe (gauche, droite, racine) traite les opérandes avant l'opérateur : il produit exactement la notation postfixée."
      },
      {
        "q": "Pour compter le nombre de nœuds (la taille) d'un arbre binaire, quelle formule récursive appliquer ?",
        "opts": [
          "taille(vide) = 0 ; sinon 1 + taille(gauche) + taille(droit)",
          "1 + max(taille(gauche), taille(droit))",
          "taille(gauche) × taille(droit)",
          "Le nombre de niveaux de l'arbre"
        ],
        "ok": 0,
        "why": "On compte la racine (1) plus récursivement les nœuds des deux sous-arbres ; l'arbre vide compte 0. Le max donnerait la hauteur, pas la taille."
      },
      {
        "q": "On insère successivement dans un ABR initialement vide les valeurs déjà triées 1, 2, 3, 4, 5. Que faut-il craindre ?",
        "opts": [
          "Que l'arbre dégénère en peigne et que la recherche devienne $O(n)$",
          "Que les valeurs soient mal ordonnées",
          "Que le parcours infixe ne soit plus trié",
          "Que l'arbre devienne parfaitement équilibré"
        ],
        "ok": 0,
        "why": "Insérer des valeurs déjà triées dans un ABR simple crée un peigne (chaque nœud n'a qu'un fils droit) de hauteur $n-1$ : la recherche dégénère en $O(n)$."
      },
      {
        "q": "On veut vérifier qu'une valeur est présente dans un ABR. Quelle stratégie suit-on à chaque nœud ?",
        "opts": [
          "Comparer à la clé du nœud puis descendre à gauche si plus petit, à droite si plus grand",
          "Parcourir tous les nœuds un par un",
          "Toujours descendre à gauche d'abord",
          "Faire un parcours en largeur complet"
        ],
        "ok": 0,
        "why": "On exploite la propriété d'ordre de l'ABR : une comparaison oriente vers un seul sous-arbre, ce qui donne une recherche en $O(h)$ au lieu de tout parcourir."
      }
    ]
  },
  {
    "id": "graphes",
    "tag": "Structures de données",
    "title": "Graphes",
    "intro": "Un graphe modélise des objets (les <b>sommets</b>) reliés par des relations (les <b>arêtes</b>) : réseaux sociaux, routes, pages web, labyrinthes... Au bac NSI, on attend que tu saches le <b>vocabulaire</b>, les deux <b>représentations</b> (matrice et liste d'adjacence) et surtout les deux <b>parcours</b> : en largeur (BFS, avec une file) et en profondeur (DFS, avec une pile ou la récursivité). Mémo central : <b>BFS = file</b>, <b>DFS = pile</b>.",
    "objectifs": [
      "Maîtriser le vocabulaire : sommet, arête, orienté/non orienté, pondéré, degré, voisins, chemin, cycle, connexe.",
      "Représenter un graphe par une matrice d'adjacence ET par une liste d'adjacence (dictionnaire), et comparer leur coût mémoire.",
      "Implémenter le parcours en largeur (BFS) avec une file et comprendre qu'il donne le plus court chemin en nombre d'arêtes.",
      "Implémenter le parcours en profondeur (DFS) avec une pile ou par récursivité.",
      "Appliquer un parcours pour tester l'accessibilité, détecter un cycle ou trouver un chemin entre deux sommets."
    ],
    "cours": [
      {
        "t": "Vocabulaire de base",
        "d": "Un <b>graphe</b> est un ensemble de <b>sommets</b> (ou nœuds) reliés par des <b>arêtes</b>. Dans un graphe <b>non orienté</b>, une arête {A, B} relie A et B dans les deux sens (relation symétrique, ex. « être ami avec »). Dans un graphe <b>orienté</b>, un <b>arc</b> A&rarr;B va de A vers B seulement (ex. « suivre » sur un réseau social). Un graphe est <b>pondéré</b> quand chaque arête porte un poids (distance, coût, durée). Le <b>degré</b> d'un sommet est son nombre de voisins (pour un graphe orienté on distingue degré entrant et degré sortant). Deux sommets reliés par une arête sont <b>voisins</b> ou <b>adjacents</b>."
      },
      {
        "t": "Chemin, cycle, connexité",
        "d": "Un <b>chemin</b> est une suite de sommets consécutifs reliés par des arêtes ; sa <b>longueur</b> est le nombre d'arêtes parcourues. Un <b>cycle</b> est un chemin qui revient à son sommet de départ sans réutiliser deux fois la même arête. Un graphe non orienté est <b>connexe</b> s'il existe un chemin entre n'importe quelle paire de sommets (tout est « d'un seul tenant »). Tester la connexité revient à lancer un parcours depuis un sommet et vérifier qu'on atteint bien tous les autres."
      },
      {
        "t": "Représentation 1 : matrice d'adjacence",
        "d": "On numérote les $n$ sommets de $0$ à $n-1$ et on construit une matrice $M$ de taille $n \\times n$ où $M[i][j] = 1$ s'il existe une arête de $i$ vers $j$, sinon $0$ (on met le poids à la place du 1 si le graphe est pondéré). Pour un graphe non orienté la matrice est <b>symétrique</b> ($M[i][j] = M[j][i]$). <b>Avantage</b> : tester si $i$ et $j$ sont voisins se fait en $O(1)$. <b>Inconvénient</b> : elle occupe toujours $O(n^2)$ cases, ce qui est très coûteux pour un graphe <b>creux</b> (peu d'arêtes) : 1000 sommets &rarr; un million de cases même presque vides.\n<pre><code>M = [\n    [0, 1, 1, 0],\n    [1, 0, 0, 1],\n    [1, 0, 0, 1],\n    [0, 1, 1, 0],\n]</code></pre>"
      },
      {
        "t": "Représentation 2 : liste d'adjacence",
        "d": "À chaque sommet on associe la <b>liste de ses voisins</b>. En Python on utilise typiquement un <b>dictionnaire</b> dont les clés sont les sommets et les valeurs la liste de leurs voisins. <b>Avantage</b> : on ne stocke que les arêtes existantes, soit $O(n + a)$ en mémoire (avec $a$ le nombre d'arêtes) — idéal pour les graphes creux. <b>Inconvénient</b> : tester si $i$ et $j$ sont voisins demande de parcourir la liste de $i$.\n<pre><code>G = {\n    \"A\": [\"B\", \"C\"],\n    \"B\": [\"A\", \"D\"],\n    \"C\": [\"A\", \"D\"],\n    \"D\": [\"B\", \"C\"],\n}</code></pre>"
      },
      {
        "t": "Parcours en largeur (BFS) et en profondeur (DFS)",
        "d": "Parcourir un graphe = visiter tous les sommets atteignables depuis un départ, sans tourner en rond. On marque donc les sommets <b>déjà visités</b>. Le <b>parcours en largeur</b> (BFS, <i>Breadth-First Search</i>) utilise une <b>FILE</b> (FIFO) : on explore <b>niveau par niveau</b>, d'abord les voisins directs, puis leurs voisins, etc. Conséquence clé : dans un graphe non pondéré, BFS trouve le <b>plus court chemin en nombre d'arêtes</b>. Le <b>parcours en profondeur</b> (DFS, <i>Depth-First Search</i>) utilise une <b>PILE</b> (LIFO) — ou la <b>récursivité</b>, qui s'appuie sur la pile d'appels : on s'enfonce le plus loin possible avant de revenir en arrière. Les deux parcours servent à tester l'accessibilité, la connexité ou détecter un cycle."
      }
    ],
    "formulaireTitre": "Représentations, parcours et codes essentiels",
    "formulaire": [
      [
        "Matrice d'adjacence : taille mémoire",
        "$O(n^2)$, $M[i][j]=1$ si arête $i\\to j$"
      ],
      [
        "Liste d'adjacence : taille mémoire",
        "$O(n + a)$ ($a$ = nombre d'arêtes)"
      ],
      [
        "Tester une arête : matrice / liste",
        "$O(1)$ / $O(\\deg(i))$"
      ],
      [
        "BFS — structure utilisée",
        "une FILE (FIFO), explore niveau par niveau"
      ],
      [
        "DFS — structure utilisée",
        "une PILE (LIFO) ou la récursivité"
      ],
      [
        "BFS dans un graphe non pondéré",
        "donne le plus court chemin en nb d'arêtes"
      ],
      [
        "Complexité BFS / DFS (liste d'adj.)",
        "$O(n + a)$"
      ],
      [
        "Graphe non orienté : arêtes / degrés",
        "$\\sum \\deg = 2 \\times$ (nombre d'arêtes)"
      ],
      [
        "File en Python (efficace)",
        "<code>from collections import deque</code> ; <code>popleft()</code>"
      ],
      [
        "Pile en Python",
        "une liste : <code>pile.append(x)</code> / <code>pile.pop()</code>"
      ]
    ],
    "methodes": [
      {
        "t": "Parcours en largeur (BFS) avec une file",
        "etapes": [
          "Créer une file contenant le sommet de départ et un ensemble <code>vus</code> contenant ce départ.",
          "Tant que la file n'est pas vide : défiler un sommet <code>s</code> avec <code>popleft()</code> et le traiter.",
          "Pour chaque voisin de <code>s</code> non encore dans <code>vus</code> : l'ajouter à <code>vus</code> et l'enfiler.",
          "Code type :\n<pre><code>from collections import deque\n\ndef bfs(G, depart):\n    vus = {depart}\n    file = deque([depart])\n    ordre = []\n    while file:\n        s = file.popleft()\n        ordre.append(s)\n        for v in G[s]:\n            if v not in vus:\n                vus.add(v)\n                file.append(v)\n    return ordre</code></pre>"
        ]
      },
      {
        "t": "Parcours en profondeur (DFS) récursif",
        "etapes": [
          "Utiliser un ensemble <code>vus</code> partagé entre les appels (passé en paramètre).",
          "Marquer le sommet courant comme vu, puis le traiter.",
          "Rappeler la fonction sur chaque voisin non encore vu.",
          "Code type :\n<pre><code>def dfs(G, s, vus=None):\n    if vus is None:\n        vus = set()\n    vus.add(s)\n    for v in G[s]:\n        if v not in vus:\n            dfs(G, v, vus)\n    return vus</code></pre>"
        ]
      },
      {
        "t": "Tester l'accessibilité / l'existence d'un chemin",
        "etapes": [
          "Lancer un parcours (BFS ou DFS) depuis le sommet de départ.",
          "Récupérer l'ensemble des sommets visités.",
          "L'arrivée est accessible si elle appartient à cet ensemble ; le graphe est connexe si l'ensemble contient TOUS les sommets."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Épreuve pratique : implémenter une classe Graphe par liste d'adjacence puis un parcours en largeur (BFS) avec une file.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Modélisation par graphe (réseau / labyrinthe) : matrice d'adjacence, recherche de voisins et d'un chemin entre deux sommets.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Représentation d'un graphe et parcours en profondeur (DFS) récursif pour tester l'accessibilité.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège n°1 : inverser les structures des parcours. <b>BFS = FILE</b> (largeur, niveau par niveau, plus court chemin) ; <b>DFS = PILE</b> ou récursivité (profondeur). Ne les échange jamais ! Autre piège : oublier de marquer les sommets visités &rarr; le parcours tourne en boucle infinie sur les cycles. Enfin, ne confonds pas <b>orienté</b> (arc à sens unique A&rarr;B) et <b>non orienté</b> (arête à double sens), et n'oublie pas qu'une matrice d'adjacence coûte $O(n^2)$ même pour un graphe creux : préfère alors la liste d'adjacence.",
    "qcm": [
      {
        "q": "Quelle structure de données est utilisée par le parcours en largeur (BFS) ?",
        "opts": [
          "Une pile (LIFO)",
          "Une file (FIFO)",
          "Un dictionnaire trié",
          "Un arbre binaire"
        ],
        "ok": 1,
        "why": "Le BFS explore niveau par niveau : on enfile les voisins et on les défile dans l'ordre d'arrivée, ce qui correspond à une file (FIFO)."
      },
      {
        "q": "Quel parcours utilise une pile (ou la récursivité) ?",
        "opts": [
          "Le parcours en profondeur (DFS)",
          "Le parcours en largeur (BFS)",
          "Le tri fusion",
          "La recherche dichotomique"
        ],
        "ok": 0,
        "why": "Le DFS s'enfonce le plus loin possible avant de revenir : il s'appuie sur une pile (LIFO), ou sur la pile d'appels via la récursivité."
      },
      {
        "q": "Dans un graphe NON pondéré, quel parcours donne le plus court chemin en nombre d'arêtes ?",
        "opts": [
          "Le DFS récursif",
          "Le DFS itératif",
          "Le BFS",
          "Aucun des deux"
        ],
        "ok": 2,
        "why": "Le BFS explore par couches de distance croissante : le premier moment où il atteint un sommet correspond au plus petit nombre d'arêtes."
      },
      {
        "q": "Combien de cases occupe la matrice d'adjacence d'un graphe à $n$ sommets ?",
        "opts": [
          "$n$",
          "$2n$",
          "$n^2$",
          "$n \\times a$ avec $a$ le nombre d'arêtes"
        ],
        "ok": 2,
        "why": "La matrice est de taille $n \\times n$, soit $n^2$ cases, qu'il y ait beaucoup ou peu d'arêtes."
      },
      {
        "q": "Pour un graphe CREUX (peu d'arêtes), quelle représentation est la plus économe en mémoire ?",
        "opts": [
          "La matrice d'adjacence",
          "La liste d'adjacence",
          "Les deux occupent autant",
          "Cela dépend du sommet de départ"
        ],
        "ok": 1,
        "why": "La liste d'adjacence ne stocke que les arêtes existantes ($O(n+a)$), alors que la matrice occupe toujours $O(n^2)$ même pour un graphe creux."
      },
      {
        "q": "Dans la matrice d'adjacence d'un graphe NON orienté, que peut-on dire ?",
        "opts": [
          "Elle est toujours diagonale",
          "Elle est symétrique : $M[i][j]=M[j][i]$",
          "Elle ne contient que des 1",
          "Elle est de taille $n \\times a$"
        ],
        "ok": 1,
        "why": "Une arête non orientée relie i et j dans les deux sens, donc $M[i][j]=M[j][i]$ : la matrice est symétrique."
      },
      {
        "q": "Qu'est-ce que le degré d'un sommet dans un graphe non orienté ?",
        "opts": [
          "Le nombre de cycles qui le traversent",
          "Le nombre de ses voisins (arêtes incidentes)",
          "Sa distance au sommet de départ",
          "Son numéro dans la matrice"
        ],
        "ok": 1,
        "why": "Le degré d'un sommet est son nombre d'arêtes incidentes, c'est-à-dire son nombre de voisins."
      },
      {
        "q": "En Python, quelle structure représente le plus naturellement une liste d'adjacence ?",
        "opts": [
          "Un dictionnaire {sommet : [voisins]}",
          "Un entier",
          "Une chaîne de caractères",
          "Un tuple unique"
        ],
        "ok": 0,
        "why": "On associe à chaque sommet la liste de ses voisins : un dictionnaire dont les clés sont les sommets convient parfaitement."
      },
      {
        "q": "Pourquoi faut-il marquer les sommets déjà visités lors d'un parcours ?",
        "opts": [
          "Pour accélérer l'affichage",
          "Pour éviter de boucler indéfiniment sur les cycles",
          "Pour économiser la matrice",
          "Pour rendre le graphe orienté"
        ],
        "ok": 1,
        "why": "Sans marquage, un cycle ferait revisiter sans fin les mêmes sommets : le parcours ne se terminerait jamais."
      },
      {
        "q": "Un graphe non orienté est dit CONNEXE lorsque :",
        "opts": [
          "Il possède au moins un cycle",
          "Il existe un chemin entre toute paire de sommets",
          "Sa matrice est pleine de 1",
          "Tous les sommets ont le même degré"
        ],
        "ok": 1,
        "why": "La connexité signifie qu'on peut relier n'importe quels deux sommets par un chemin : le graphe est « d'un seul tenant »."
      },
      {
        "q": "Dans un graphe ORIENTÉ, un arc A&rarr;B signifie que :",
        "opts": [
          "On peut aller de A vers B et de B vers A",
          "On peut aller de A vers B seulement",
          "A et B sont identiques",
          "A et B ne sont pas voisins"
        ],
        "ok": 1,
        "why": "Un arc est à sens unique : A&rarr;B autorise le passage de A vers B, mais pas l'inverse sauf s'il existe aussi l'arc B&rarr;A."
      },
      {
        "q": "Avec une liste d'adjacence, quelle est la complexité d'un parcours BFS ou DFS complet ?",
        "opts": [
          "$O(1)$",
          "$O(n^2)$",
          "$O(n + a)$",
          "$O(2^n)$"
        ],
        "ok": 2,
        "why": "Chaque sommet est visité une fois et chaque arête examinée une fois : la complexité est $O(n + a)$ avec la liste d'adjacence."
      }
    ],
    "flash": [
      {
        "front": "Quelle structure utilise le BFS ?",
        "back": "Une FILE (FIFO) : on explore niveau par niveau."
      },
      {
        "front": "Quelle structure utilise le DFS ?",
        "back": "Une PILE (LIFO), ou la récursivité (pile d'appels)."
      },
      {
        "front": "Que veulent dire BFS et DFS ?",
        "back": "BFS = Breadth-First Search (largeur) ; DFS = Depth-First Search (profondeur)."
      },
      {
        "front": "Quel parcours donne le plus court chemin (en nb d'arêtes) dans un graphe non pondéré ?",
        "back": "Le BFS (parcours en largeur)."
      },
      {
        "front": "Taille mémoire d'une matrice d'adjacence ?",
        "back": "$O(n^2)$ : une matrice $n \\times n$, même pour un graphe creux."
      },
      {
        "front": "Taille mémoire d'une liste d'adjacence ?",
        "back": "$O(n + a)$ : on ne stocke que les arêtes existantes."
      },
      {
        "front": "Degré d'un sommet ?",
        "back": "Son nombre de voisins (arêtes incidentes)."
      },
      {
        "front": "Graphe orienté vs non orienté ?",
        "back": "Orienté : arc à sens unique A&rarr;B. Non orienté : arête à double sens."
      },
      {
        "front": "Qu'est-ce qu'un graphe connexe ?",
        "back": "Un graphe où il existe un chemin entre toute paire de sommets."
      },
      {
        "front": "Comment représenter une liste d'adjacence en Python ?",
        "back": "Un dictionnaire : <code>{sommet : [voisins]}</code>."
      },
      {
        "front": "Pourquoi marquer les sommets visités ?",
        "back": "Pour ne pas boucler indéfiniment sur les cycles."
      },
      {
        "front": "Comment tester l'accessibilité d'un sommet ?",
        "back": "Lancer BFS/DFS depuis le départ et vérifier qu'il est dans les sommets visités."
      }
    ],
    "vraifaux": [
      {
        "q": "Le parcours en largeur (BFS) utilise une file.",
        "v": true,
        "why": "Vrai : la file (FIFO) permet d'explorer les sommets niveau par niveau."
      },
      {
        "q": "Le parcours en profondeur (DFS) utilise une file.",
        "v": false,
        "why": "Faux : le DFS utilise une PILE (LIFO) ou la récursivité, pas une file."
      },
      {
        "q": "Dans un graphe non pondéré, le BFS donne le plus court chemin en nombre d'arêtes.",
        "v": true,
        "why": "Vrai : le BFS explore par distances croissantes, donc il atteint chaque sommet par le chemin le plus court."
      },
      {
        "q": "La matrice d'adjacence d'un graphe à n sommets occupe toujours $n^2$ cases.",
        "v": true,
        "why": "Vrai : elle est de taille $n \\times n$, indépendamment du nombre d'arêtes."
      },
      {
        "q": "Pour un graphe creux, la matrice d'adjacence est plus économe que la liste d'adjacence.",
        "v": false,
        "why": "Faux : pour un graphe creux, la liste d'adjacence ($O(n+a)$) est bien plus économe que la matrice ($O(n^2)$)."
      },
      {
        "q": "Dans un graphe non orienté, la matrice d'adjacence est symétrique.",
        "v": true,
        "why": "Vrai : une arête {i, j} donne $M[i][j]=M[j][i]=1$."
      },
      {
        "q": "Un arc A&rarr;B dans un graphe orienté permet d'aller aussi de B vers A.",
        "v": false,
        "why": "Faux : un arc est à sens unique ; il faudrait l'arc B&rarr;A pour le sens inverse."
      },
      {
        "q": "Sans marquage des sommets visités, un parcours peut boucler indéfiniment sur un cycle.",
        "v": true,
        "why": "Vrai : c'est pour cela qu'on garde un ensemble des sommets déjà vus."
      },
      {
        "q": "Un graphe connexe possède forcément un cycle.",
        "v": false,
        "why": "Faux : un arbre est connexe et n'a aucun cycle. Connexité et présence de cycle sont indépendantes."
      },
      {
        "q": "Tester si deux sommets sont voisins est en $O(1)$ avec une matrice d'adjacence.",
        "v": true,
        "why": "Vrai : il suffit de lire $M[i][j]$, un accès direct en temps constant."
      }
    ],
    "qmethode": [
      {
        "q": "On veut trouver le plus court chemin (en nombre d'arêtes) d'un sommet à un autre dans un graphe non pondéré. Quel parcours choisir ?",
        "opts": [
          "Un parcours en largeur (BFS)",
          "Un parcours en profondeur (DFS)",
          "Un tri rapide",
          "Une recherche dichotomique"
        ],
        "ok": 0,
        "why": "Le BFS explore par distances croissantes : il garantit le plus court chemin en nombre d'arêtes dans un graphe non pondéré."
      },
      {
        "q": "Le graphe a très peu d'arêtes mais des milliers de sommets. Quelle représentation choisir pour économiser la mémoire ?",
        "opts": [
          "La liste d'adjacence",
          "La matrice d'adjacence",
          "Une seule grande chaîne de caractères",
          "Un seul entier"
        ],
        "ok": 0,
        "why": "Pour un graphe creux, la liste d'adjacence ($O(n+a)$) évite de gaspiller le $O(n^2)$ d'une matrice presque vide."
      },
      {
        "q": "On veut implémenter un DFS très simplement, sans gérer explicitement de structure de données. Quelle approche ?",
        "opts": [
          "La récursivité (la pile d'appels fait le travail)",
          "Une boucle avec une file",
          "Un dictionnaire trié par degré",
          "Une matrice triangulaire"
        ],
        "ok": 0,
        "why": "La récursivité s'appuie sur la pile d'appels du programme, qui joue le rôle de la pile du DFS : c'est l'écriture la plus concise."
      },
      {
        "q": "On veut savoir si un graphe non orienté est connexe. Quelle méthode ?",
        "opts": [
          "Lancer un parcours depuis un sommet et vérifier qu'on atteint tous les autres",
          "Compter les arêtes uniquement",
          "Trier les sommets par numéro",
          "Vérifier que la matrice est carrée"
        ],
        "ok": 0,
        "why": "Si un seul parcours (BFS ou DFS) atteint tous les sommets, le graphe est connexe ; sinon il a plusieurs composantes."
      },
      {
        "q": "On doit tester très souvent si deux sommets précis sont reliés, dans un graphe dense. Quelle représentation privilégier ?",
        "opts": [
          "La matrice d'adjacence (test en $O(1)$)",
          "La liste d'adjacence (test en $O(\\deg)$)",
          "Une pile",
          "Une file"
        ],
        "ok": 0,
        "why": "La matrice permet de lire $M[i][j]$ en $O(1)$ ; pour un graphe dense, son coût mémoire $O(n^2)$ est de toute façon justifié."
      },
      {
        "q": "Dans un labyrinthe modélisé par un graphe, on cherche la sortie en le moins de déplacements possible. Quel parcours ?",
        "opts": [
          "BFS (plus court chemin en nombre d'arêtes)",
          "DFS récursif",
          "Tri par insertion",
          "Parcours infixe d'un arbre"
        ],
        "ok": 0,
        "why": "Chaque déplacement = une arête. Le BFS donne le chemin le plus court en nombre d'arêtes, donc le moins de déplacements."
      },
      {
        "q": "On veut explorer toutes les pages atteignables depuis une page web (graphe orienté) sans se soucier de l'ordre ni du plus court chemin. Quelle méthode suffit ?",
        "opts": [
          "Un parcours (DFS ou BFS) en marquant les pages visitées",
          "Trier les pages par titre",
          "Calculer la matrice puis l'inverser",
          "Compter seulement les degrés"
        ],
        "ok": 0,
        "why": "Un simple parcours avec marquage visite une fois chaque sommet accessible ; le choix BFS/DFS importe peu si l'ordre n'est pas demandé."
      }
    ]
  },
  {
    "id": "bases-de-donnees",
    "tag": "Bases de données",
    "title": "Bases de données & SQL",
    "intro": "Une base de données relationnelle organise l'information dans des tables (relations) reliées entre elles par des clés. Le langage SQL permet d'interroger et de modifier ces données. C'est un chapitre très souvent tombé au bac : maîtriser <code>SELECT</code>, les jointures et les agrégations rapporte beaucoup de points faciles.",
    "objectifs": [
      "Connaître le vocabulaire du modèle relationnel : relation/table, attribut/colonne, enregistrement/ligne, domaine.",
      "Comprendre le rôle d'une clé primaire (identifiant unique, non NULL) et d'une clé étrangère (intégrité référentielle).",
      "Écrire des requêtes d'interrogation : <code>SELECT … FROM … WHERE</code>, <code>ORDER BY</code>, <code>DISTINCT</code>.",
      "Utiliser les fonctions d'agrégation et le regroupement : <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>, <code>GROUP BY</code>, <code>HAVING</code>.",
      "Écrire une jointure entre deux tables avec <code>JOIN … ON …</code>.",
      "Modifier les données : <code>INSERT INTO</code>, <code>UPDATE … SET</code>, <code>DELETE FROM</code>."
    ],
    "cours": [
      {
        "t": "Le modèle relationnel",
        "d": "Une base de données relationnelle est un ensemble de <b>relations</b> (les tables). Chaque table a des <b>attributs</b> (les colonnes, chacune avec un <b>domaine</b> = type de valeurs autorisées : entier, texte, date…) et des <b>enregistrements</b> (les lignes, aussi appelés n-uplets ou tuples). Exemple : une table <code>Eleve(id, nom, classe)</code> a trois attributs ; chaque ligne décrit un élève."
      },
      {
        "t": "Clé primaire",
        "d": "La <b>clé primaire</b> est un attribut (ou un groupe d'attributs) qui identifie de façon <b>unique</b> chaque enregistrement de la table. Deux lignes ne peuvent pas avoir la même valeur de clé primaire, et cette valeur ne peut <b>jamais être NULL</b>. Souvent c'est un identifiant numérique, ex. <code>id</code>."
      },
      {
        "t": "Clé étrangère et intégrité référentielle",
        "d": "Une <b>clé étrangère</b> est un attribut d'une table qui <b>référence la clé primaire d'une autre table</b>. Elle crée le lien entre les tables. L'<b>intégrité référentielle</b> impose que toute valeur de clé étrangère existe bien comme clé primaire dans la table référencée : on ne peut pas réserver un livre dont l'<code>id</code> n'existe pas dans la table <code>Livre</code>."
      },
      {
        "t": "Le SGBD",
        "d": "Le <b>SGBD</b> (Système de Gestion de Base de Données, ex. SQLite, PostgreSQL, MySQL) est le logiciel qui stocke les données, exécute les requêtes SQL, contrôle les contraintes (clés, types, unicité), gère l'accès simultané de plusieurs utilisateurs et garantit la cohérence des données. L'utilisateur ne manipule jamais les fichiers directement : il passe par le SGBD via SQL."
      },
      {
        "t": "Le langage SQL",
        "d": "<b>SQL</b> (Structured Query Language) est le langage standard pour interroger et modifier une base relationnelle. La requête de base est <code>SELECT colonnes FROM table WHERE condition</code>. On peut trier (<code>ORDER BY</code>), supprimer les doublons (<code>DISTINCT</code>), regrouper (<code>GROUP BY</code>) et relier des tables (<code>JOIN</code>). Attention : le test d'égalité s'écrit avec un seul <code>=</code>."
      }
    ],
    "formulaireTitre": "Mémo SQL",
    "formulaire": [
      [
        "<code>SELECT nom FROM Eleve WHERE classe = 'TG1'</code>",
        "Sélectionner certaines colonnes selon une condition"
      ],
      [
        "<code>SELECT * FROM Eleve ORDER BY nom</code>",
        "Tout sélectionner et trier par nom (croissant ; <code>DESC</code> pour décroissant)"
      ],
      [
        "<code>SELECT DISTINCT classe FROM Eleve</code>",
        "Lister les valeurs sans doublon"
      ],
      [
        "<code>SELECT COUNT(*) FROM Eleve</code>",
        "Compter le nombre de lignes"
      ],
      [
        "<code>SELECT classe, AVG(note) FROM Eleve GROUP BY classe</code>",
        "Moyenne par groupe (regroupement)"
      ],
      [
        "<code>SELECT classe, COUNT(*) FROM Eleve GROUP BY classe HAVING COUNT(*) &gt; 30</code>",
        "Filtrer sur un résultat d'agrégation"
      ],
      [
        "<code>SELECT * FROM Emprunt JOIN Livre ON Emprunt.id_livre = Livre.id</code>",
        "Jointure : relier deux tables sur leurs clés"
      ],
      [
        "<code>INSERT INTO Eleve (nom, classe) VALUES ('Léa', 'TG2')</code>",
        "Insérer un nouvel enregistrement"
      ],
      [
        "<code>UPDATE Eleve SET classe = 'TG3' WHERE id = 5</code>",
        "Modifier des enregistrements existants"
      ],
      [
        "<code>DELETE FROM Eleve WHERE id = 5</code>",
        "Supprimer des enregistrements (avec condition !)"
      ]
    ],
    "methodes": [
      {
        "t": "Écrire une requête de sélection avec condition",
        "etapes": [
          "Identifier la ou les colonnes voulues (après <code>SELECT</code>) ; <code>*</code> pour tout.",
          "Indiquer la table source après <code>FROM</code>.",
          "Ajouter la condition après <code>WHERE</code> (égalité avec un seul <code>=</code>, comparaisons <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>).",
          "Combiner plusieurs conditions avec <code>AND</code> / <code>OR</code>.",
          "Trier si besoin avec <code>ORDER BY colonne</code> (ajouter <code>DESC</code> pour l'ordre décroissant)."
        ]
      },
      {
        "t": "Écrire une jointure entre deux tables",
        "etapes": [
          "Repérer la clé étrangère d'une table et la clé primaire qu'elle référence dans l'autre.",
          "Écrire <code>FROM TableA JOIN TableB ON TableA.cle_etrangere = TableB.cle_primaire</code>.",
          "Ne JAMAIS oublier la condition <code>ON</code> : sans elle on obtient un produit cartésien (toutes les combinaisons).",
          "Sélectionner les colonnes voulues en préfixant par le nom de la table si une colonne existe dans les deux.",
          "Ajouter au besoin un <code>WHERE</code> pour filtrer le résultat de la jointure."
        ]
      },
      {
        "t": "Calculer un agrégat par groupe",
        "etapes": [
          "Choisir la fonction d'agrégation : <code>COUNT</code> (nombre), <code>SUM</code> (somme), <code>AVG</code> (moyenne), <code>MIN</code>/<code>MAX</code>.",
          "Indiquer la colonne de regroupement après <code>GROUP BY</code>.",
          "Mettre dans le <code>SELECT</code> la colonne de groupe et l'agrégat.",
          "Pour filtrer AVANT le regroupement : utiliser <code>WHERE</code>. Pour filtrer SUR l'agrégat : utiliser <code>HAVING</code>."
        ]
      }
    ],
    "annales": [
      {
        "y": 2025,
        "s": "Base d'un club d'arts martiaux : tables adherent, kimono, location avec clés primaires/étrangères ; requêtes SELECT, jointure et INSERT (sujet 25-NSIJ1JA1, Asie).",
        "loc": "Asie"
      },
      {
        "y": 2024,
        "s": "Bases de données relationnelles et requêtes SQL : sélection avec condition, jointure entre tables et fonctions d'agrégation.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Modèle relationnel : repérer clé primaire et clé étrangère, écrire des requêtes SELECT/JOIN et une mise à jour UPDATE.",
        "loc": "Métropole"
      }
    ],
    "piege": "Cinq pièges classiques au bac : (1) le test d'égalité en SQL s'écrit avec UN SEUL <code>=</code> (pas <code>==</code>) ; (2) une clé primaire est unique ET non NULL — jamais de doublon ni de valeur vide ; (3) dans une jointure, ne jamais oublier la condition <code>ON</code>, sinon on obtient un produit cartésien (toutes les combinaisons de lignes) ; (4) <code>WHERE</code> filtre les lignes AVANT le regroupement, <code>HAVING</code> filtre APRÈS sur les agrégats ; (5) un <code>DELETE FROM Table</code> sans <code>WHERE</code> efface TOUTES les lignes de la table (idem <code>UPDATE</code> sans <code>WHERE</code> modifie tout).",
    "qcm": [
      {
        "q": "Que renvoie <code>SELECT nom FROM Eleve WHERE classe = 'TG1'</code> ?",
        "opts": [
          "Toutes les colonnes des élèves de TG1",
          "Le nom des élèves dont la classe est TG1",
          "Le nombre d'élèves de TG1",
          "Le nom de tous les élèves"
        ],
        "ok": 1,
        "why": "On sélectionne la colonne <code>nom</code>, restreinte aux lignes où <code>classe = 'TG1'</code>."
      },
      {
        "q": "Quelle propriété caractérise une clé primaire ?",
        "opts": [
          "Elle peut être NULL",
          "Elle peut être identique pour deux lignes",
          "Elle identifie chaque ligne de façon unique et non NULL",
          "Elle référence une autre table"
        ],
        "ok": 2,
        "why": "La clé primaire est un identifiant unique et jamais NULL. Référencer une autre table, c'est le rôle de la clé étrangère."
      },
      {
        "q": "Comment écrire une requête comptant le nombre total d'enregistrements de la table <code>Livre</code> ?",
        "opts": [
          "<code>SELECT SUM(*) FROM Livre</code>",
          "<code>SELECT COUNT(*) FROM Livre</code>",
          "<code>COUNT Livre</code>",
          "<code>SELECT TOTAL FROM Livre</code>"
        ],
        "ok": 1,
        "why": "<code>COUNT(*)</code> compte les lignes. <code>SUM</code> additionne des valeurs numériques, ce n'est pas un compteur de lignes."
      },
      {
        "q": "À quoi sert <code>DISTINCT</code> dans <code>SELECT DISTINCT classe FROM Eleve</code> ?",
        "opts": [
          "Trier les classes",
          "Compter les classes",
          "Supprimer les doublons du résultat",
          "Filtrer les classes vides"
        ],
        "ok": 2,
        "why": "<code>DISTINCT</code> élimine les valeurs en double : chaque classe n'apparaît qu'une fois."
      },
      {
        "q": "Que fait <code>DELETE FROM Eleve</code> (sans <code>WHERE</code>) ?",
        "opts": [
          "Supprime un seul élève",
          "Supprime la table entière (structure comprise)",
          "Supprime tous les enregistrements de la table",
          "Renvoie une erreur de syntaxe"
        ],
        "ok": 2,
        "why": "Sans <code>WHERE</code>, <code>DELETE FROM</code> efface TOUTES les lignes. La table existe encore mais vide ; supprimer la structure serait <code>DROP TABLE</code>."
      },
      {
        "q": "Quelle requête relie correctement les tables <code>Emprunt</code> et <code>Livre</code> ?",
        "opts": [
          "<code>SELECT * FROM Emprunt, Livre</code>",
          "<code>SELECT * FROM Emprunt JOIN Livre ON Emprunt.id_livre = Livre.id</code>",
          "<code>SELECT * FROM Emprunt JOIN Livre</code>",
          "<code>SELECT * FROM Emprunt WHERE Livre</code>"
        ],
        "ok": 1,
        "why": "Une jointure correcte précise la condition <code>ON</code> reliant la clé étrangère à la clé primaire. Sans <code>ON</code> on obtient un produit cartésien."
      },
      {
        "q": "Quel mot-clé trie le résultat par note décroissante ?",
        "opts": [
          "<code>GROUP BY note DESC</code>",
          "<code>ORDER BY note DESC</code>",
          "<code>SORT note DESC</code>",
          "<code>ORDER note DOWN</code>"
        ],
        "ok": 1,
        "why": "<code>ORDER BY note DESC</code> trie en ordre décroissant. <code>GROUP BY</code> sert à regrouper, pas à trier."
      },
      {
        "q": "Que renvoie <code>SELECT classe, AVG(note) FROM Eleve GROUP BY classe</code> ?",
        "opts": [
          "La moyenne générale de tous les élèves",
          "La moyenne des notes pour chaque classe",
          "La note maximale par classe",
          "Le nombre d'élèves par classe"
        ],
        "ok": 1,
        "why": "<code>GROUP BY classe</code> forme un groupe par classe, et <code>AVG(note)</code> calcule la moyenne des notes dans chaque groupe."
      },
      {
        "q": "Quelle clause filtre un résultat d'agrégation (ex. garder les classes de plus de 30 élèves) ?",
        "opts": [
          "<code>WHERE COUNT(*) &gt; 30</code>",
          "<code>HAVING COUNT(*) &gt; 30</code>",
          "<code>FILTER COUNT(*) &gt; 30</code>",
          "<code>GROUP BY COUNT(*) &gt; 30</code>"
        ],
        "ok": 1,
        "why": "<code>HAVING</code> filtre après le regroupement, sur les agrégats. <code>WHERE</code> filtre les lignes avant le <code>GROUP BY</code> et ne peut pas porter sur <code>COUNT(*)</code>."
      },
      {
        "q": "Comment ajouter un élève nommé 'Léa' en classe 'TG2' dans la table <code>Eleve(nom, classe)</code> ?",
        "opts": [
          "<code>UPDATE Eleve SET nom = 'Léa'</code>",
          "<code>INSERT INTO Eleve (nom, classe) VALUES ('Léa', 'TG2')</code>",
          "<code>ADD ('Léa','TG2') TO Eleve</code>",
          "<code>SELECT 'Léa' INTO Eleve</code>"
        ],
        "ok": 1,
        "why": "<code>INSERT INTO … VALUES …</code> ajoute une ligne. <code>UPDATE</code> modifie des lignes existantes, il n'en crée pas."
      },
      {
        "q": "Dans <code>UPDATE Eleve SET classe = 'TG3' WHERE id = 5</code>, que se passe-t-il ?",
        "opts": [
          "Tous les élèves passent en TG3",
          "L'élève d'id 5 voit sa classe devenir TG3",
          "Une nouvelle ligne est créée",
          "L'élève d'id 5 est supprimé"
        ],
        "ok": 1,
        "why": "<code>UPDATE … SET … WHERE id = 5</code> ne modifie que la ligne ciblée par la condition."
      },
      {
        "q": "Que se passe-t-il si on insère une clé étrangère qui ne correspond à aucune clé primaire existante ?",
        "opts": [
          "L'insertion réussit normalement",
          "Le SGBD refuse : violation de l'intégrité référentielle",
          "La valeur est mise à NULL automatiquement",
          "Une nouvelle table est créée"
        ],
        "ok": 1,
        "why": "L'intégrité référentielle impose que toute clé étrangère référence une clé primaire existante ; sinon le SGBD rejette l'opération."
      }
    ],
    "flash": [
      {
        "front": "Qu'est-ce qu'une relation dans le modèle relationnel ?",
        "back": "Une table : un ensemble d'enregistrements (lignes) décrits par des attributs (colonnes)."
      },
      {
        "front": "Clé primaire : deux propriétés ?",
        "back": "Unique (aucun doublon) et jamais NULL ; elle identifie chaque ligne."
      },
      {
        "front": "Rôle d'une clé étrangère ?",
        "back": "Référencer la clé primaire d'une autre table pour relier les deux (intégrité référentielle)."
      },
      {
        "front": "Qu'est-ce qu'un SGBD ?",
        "back": "Le logiciel qui stocke, interroge et protège les données (SQLite, PostgreSQL, MySQL…)."
      },
      {
        "front": "Structure de base d'une requête SQL ?",
        "back": "<code>SELECT colonnes FROM table WHERE condition</code>."
      },
      {
        "front": "Comment supprimer les doublons d'un résultat ?",
        "back": "Avec <code>DISTINCT</code> : <code>SELECT DISTINCT colonne FROM table</code>."
      },
      {
        "front": "Les 5 fonctions d'agrégation ?",
        "back": "<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>."
      },
      {
        "front": "À quoi sert <code>GROUP BY</code> ?",
        "back": "Regrouper les lignes par valeur d'une colonne pour calculer un agrégat par groupe."
      },
      {
        "front": "Syntaxe d'une jointure ?",
        "back": "<code>FROM A JOIN B ON A.cle_etrangere = B.cle_primaire</code>."
      },
      {
        "front": "Comment ajouter une ligne ?",
        "back": "<code>INSERT INTO table (col1, col2) VALUES (v1, v2)</code>."
      },
      {
        "front": "Comment modifier des lignes existantes ?",
        "back": "<code>UPDATE table SET colonne = valeur WHERE condition</code>."
      },
      {
        "front": "WHERE vs HAVING ?",
        "back": "<code>WHERE</code> filtre les lignes avant le regroupement ; <code>HAVING</code> filtre après, sur les agrégats."
      }
    ],
    "vraifaux": [
      {
        "q": "Le test d'égalité en SQL s'écrit avec deux signes : <code>==</code>.",
        "v": false,
        "why": "Faux : en SQL l'égalité s'écrit avec UN SEUL <code>=</code>, ex. <code>WHERE id = 5</code>."
      },
      {
        "q": "Une clé primaire peut prendre la valeur NULL.",
        "v": false,
        "why": "Faux : la clé primaire est toujours non NULL (et unique)."
      },
      {
        "q": "Une clé étrangère référence la clé primaire d'une autre table.",
        "v": true,
        "why": "Vrai : c'est sa définition, elle assure le lien et l'intégrité référentielle."
      },
      {
        "q": "<code>DELETE FROM Eleve</code> sans <code>WHERE</code> supprime toutes les lignes de la table.",
        "v": true,
        "why": "Vrai : sans condition, toutes les lignes sont effacées."
      },
      {
        "q": "Oublier la condition <code>ON</code> d'une jointure produit un produit cartésien.",
        "v": true,
        "why": "Vrai : sans <code>ON</code>, chaque ligne de A est combinée avec chaque ligne de B."
      },
      {
        "q": "<code>COUNT(*)</code> additionne les valeurs d'une colonne numérique.",
        "v": false,
        "why": "Faux : <code>COUNT(*)</code> compte les lignes. C'est <code>SUM</code> qui additionne des valeurs."
      },
      {
        "q": "<code>ORDER BY</code> sert à trier les résultats d'une requête.",
        "v": true,
        "why": "Vrai : <code>ORDER BY colonne</code> trie (croissant par défaut, <code>DESC</code> pour décroissant)."
      },
      {
        "q": "<code>HAVING</code> permet de filtrer sur le résultat d'une fonction d'agrégation.",
        "v": true,
        "why": "Vrai : <code>HAVING</code> agit après le <code>GROUP BY</code>, sur les agrégats (ex. <code>COUNT(*) &gt; 30</code>)."
      },
      {
        "q": "<code>INSERT INTO</code> sert à modifier une ligne existante.",
        "v": false,
        "why": "Faux : <code>INSERT INTO</code> ajoute une nouvelle ligne ; modifier se fait avec <code>UPDATE</code>."
      },
      {
        "q": "Le SGBD garantit le respect des contraintes (unicité, intégrité référentielle).",
        "v": true,
        "why": "Vrai : c'est l'un des rôles essentiels du SGBD."
      }
    ],
    "qmethode": [
      {
        "q": "On veut le nom des livres empruntés et le nom de l'emprunteur, à partir de deux tables liées par une clé étrangère. Quelle méthode ?",
        "opts": [
          "Une jointure <code>JOIN … ON …</code> entre les deux tables",
          "Un simple <code>SELECT</code> sur une seule table",
          "Un <code>GROUP BY</code>",
          "Un <code>DELETE</code>"
        ],
        "ok": 0,
        "why": "Les informations sont réparties dans deux tables reliées : il faut une jointure sur la clé étrangère / clé primaire."
      },
      {
        "q": "On veut la note moyenne par classe. Quelle méthode ?",
        "opts": [
          "<code>SELECT classe, AVG(note) … GROUP BY classe</code>",
          "<code>SELECT AVG(note) FROM Eleve</code>",
          "<code>ORDER BY note</code>",
          "<code>DISTINCT classe</code>"
        ],
        "ok": 0,
        "why": "« Par classe » = regroupement : <code>GROUP BY classe</code> avec l'agrégat <code>AVG(note)</code>."
      },
      {
        "q": "On veut la liste des classes existantes, sans répétition. Quelle méthode ?",
        "opts": [
          "<code>SELECT DISTINCT classe FROM Eleve</code>",
          "<code>SELECT classe FROM Eleve</code>",
          "<code>COUNT(classe)</code>",
          "<code>GROUP BY note</code>"
        ],
        "ok": 0,
        "why": "Pour éliminer les doublons d'une colonne, on utilise <code>DISTINCT</code>."
      },
      {
        "q": "On veut faire passer l'élève d'id 7 en classe 'TG4'. Quelle méthode ?",
        "opts": [
          "<code>UPDATE Eleve SET classe = 'TG4' WHERE id = 7</code>",
          "<code>INSERT INTO Eleve …</code>",
          "<code>DELETE FROM Eleve WHERE id = 7</code>",
          "<code>SELECT classe FROM Eleve</code>"
        ],
        "ok": 0,
        "why": "Modifier une ligne existante se fait avec <code>UPDATE … SET … WHERE</code> en ciblant l'<code>id</code>."
      },
      {
        "q": "On veut seulement les classes ayant plus de 30 élèves. Quelle méthode ?",
        "opts": [
          "<code>GROUP BY classe HAVING COUNT(*) &gt; 30</code>",
          "<code>WHERE COUNT(*) &gt; 30</code>",
          "<code>ORDER BY classe</code>",
          "<code>DISTINCT classe</code>"
        ],
        "ok": 0,
        "why": "Le filtre porte sur un agrégat (<code>COUNT(*)</code>) après regroupement : c'est <code>HAVING</code>, pas <code>WHERE</code>."
      },
      {
        "q": "On veut les élèves de la classe 'TG1', triés par nom. Quelle méthode ?",
        "opts": [
          "<code>SELECT * FROM Eleve WHERE classe = 'TG1' ORDER BY nom</code>",
          "<code>GROUP BY nom</code>",
          "<code>HAVING classe = 'TG1'</code>",
          "<code>DELETE FROM Eleve WHERE classe = 'TG1'</code>"
        ],
        "ok": 0,
        "why": "Sélection filtrée (<code>WHERE</code>) puis tri (<code>ORDER BY nom</code>) ; un seul <code>=</code> dans la condition."
      },
      {
        "q": "On veut ajouter un nouveau livre dans la table <code>Livre</code>. Quelle méthode ?",
        "opts": [
          "<code>INSERT INTO Livre (titre, auteur) VALUES (…)</code>",
          "<code>UPDATE Livre SET …</code>",
          "<code>SELECT * FROM Livre</code>",
          "<code>JOIN Livre ON …</code>"
        ],
        "ok": 0,
        "why": "Créer un nouvel enregistrement = <code>INSERT INTO … VALUES …</code>."
      }
    ]
  },
  {
    "id": "architecture-os",
    "tag": "Architecture & réseaux",
    "title": "Architecture & systèmes d'exploitation",
    "intro": "Un ordinateur, c'est du matériel piloté par du logiciel. Ce chapitre relie les deux : d'abord le modèle de von Neumann qui décrit comment une machine exécute un programme stocké en mémoire (unité de commande, UAL, mémoire, entrées-sorties, bus), puis le système d'exploitation qui partage ces ressources entre plusieurs programmes. On y voit la vie d'un processus, l'ordonnancement par le système, le temps partagé, l'interblocage, et enfin le système de fichiers avec les commandes shell de base et les droits. La distinction clé à graver : un programme est un fichier inerte sur le disque, un processus est ce programme en cours d'exécution.",
    "objectifs": [
      "Décrire le modèle de von Neumann et le rôle de chaque unité (commande, UAL, mémoire, E/S, bus).",
      "Expliquer la notion de programme stocké et le rôle du processeur (registres, horloge).",
      "Distinguer un programme d'un processus et nommer les états d'un processus (prêt, élu, bloqué).",
      "Comprendre l'ordonnancement, le temps partagé et le phénomène d'interblocage (deadlock).",
      "Utiliser les commandes shell de base pour naviguer dans un système de fichiers (chemins absolu/relatif).",
      "Identifier le rôle du système d'exploitation dans la gestion des ressources et des droits."
    ],
    "cours": [
      {
        "t": "Le modèle de von Neumann",
        "d": "La quasi-totalité des ordinateurs suivent le modèle proposé par John von Neumann (1945). La machine est organisée autour de quatre grands composants reliés par des bus : l'<b>unité de commande</b> (elle lit, décode et déclenche l'exécution des instructions), l'<b>unité arithmétique et logique (UAL)</b> qui effectue les calculs (additions, comparaisons, opérations logiques ET/OU), la <b>mémoire</b> (qui stocke à la fois les données ET les instructions du programme) et les <b>entrées-sorties (E/S)</b> qui communiquent avec l'extérieur (clavier, écran, disque, réseau). L'unité de commande et l'UAL forment ensemble le <b>processeur</b> (CPU). Les composants échangent via des <b>bus</b> : le bus de données (transporte les valeurs), le bus d'adresses (désigne la case mémoire visée) et le bus de commande (signaux de contrôle, lecture/écriture)."
      },
      {
        "t": "Programme stocké et processeur",
        "d": "L'idée centrale de von Neumann est le <b>programme stocké</b> : les instructions sont rangées en mémoire au même titre que les données, codées en binaire. Le processeur les exécute une par une dans un cycle répété : lire l'instruction (fetch), la décoder, l'exécuter. Pour cela il dispose de <b>registres</b>, mémoires internes minuscules mais ultra-rapides : le compteur ordinal (ou compteur de programme) qui pointe l'adresse de la prochaine instruction, le registre d'instruction, et des registres de travail (accumulateurs). Le rythme est donné par l'<b>horloge</b> : à chaque coup d'horloge (mesuré en hertz, GHz pour des milliards par seconde) le processeur avance. Une fréquence plus élevée signifie plus d'opérations par seconde, mais aussi plus de chaleur dégagée."
      },
      {
        "t": "Le système d'exploitation",
        "d": "Le <b>système d'exploitation</b> (OS : Linux, Windows, macOS, Android…) est le logiciel qui sert d'<b>intermédiaire entre le matériel et les autres logiciels</b>. Sans lui, chaque application devrait piloter elle-même le disque, l'écran ou le réseau. Ses rôles principaux : <b>gérer les ressources</b> (processeur, mémoire vive, périphériques, fichiers) et les répartir entre les programmes ; offrir une <b>interface</b> au programmeur (les appels système : ouvrir un fichier, créer un processus…) et à l'utilisateur (interface graphique ou ligne de commande, le shell) ; assurer la <b>protection</b> (un programme ne doit pas écraser la mémoire d'un autre). C'est l'OS qui décide quel programme utilise le processeur à un instant donné."
      },
      {
        "t": "Processus, états et ordonnancement",
        "d": "Un <b>processus</b> est un <b>programme en cours d'exécution</b> : il possède son code, ses données et son contexte (registres, mémoire allouée). Un même programme peut donner naissance à plusieurs processus. Comme un seul cœur ne peut exécuter qu'un processus à la fois, l'OS fait du <b>temps partagé</b> : il alterne très vite entre les processus, donnant l'illusion qu'ils s'exécutent simultanément. Le composant qui choisit le prochain processus à faire tourner est l'<b>ordonnanceur</b> (scheduler). Un processus passe par trois états : <b>prêt</b> (il attend le processeur), <b>élu</b> (il s'exécute, il a le processeur) et <b>bloqué</b> (il attend un événement, par exemple la fin d'une lecture disque ou une saisie clavier). Transitions typiques : prêt → élu (l'ordonnanceur le choisit), élu → prêt (son temps de calcul est écoulé), élu → bloqué (il demande une ressource indisponible), bloqué → prêt (la ressource arrive)."
      },
      {
        "t": "Interblocage, système de fichiers et droits",
        "d": "L'<b>interblocage</b> (deadlock) survient quand plusieurs processus s'attendent <b>mutuellement</b> et indéfiniment : le processus A détient la ressource R1 et réclame R2, pendant que B détient R2 et réclame R1. Aucun ne peut avancer ni libérer ce qu'il garde : ils sont bloqués pour toujours. L'OS organise aussi le stockage via le <b>système de fichiers</b> : une arborescence de répertoires partant de la <b>racine</b> (notée <code>/</code> sous Unix/Linux). On désigne un fichier par un <b>chemin absolu</b> (qui part de la racine, ex. <code>/home/theo/cours.txt</code>) ou un <b>chemin relatif</b> (qui part du répertoire courant, ex. <code>cours.txt</code> ou <code>../docs/cours.txt</code>). Chaque fichier porte des <b>droits/permissions</b> (lecture r, écriture w, exécution x) accordés au propriétaire, au groupe et aux autres ; on les modifie avec <code>chmod</code>."
      }
    ],
    "formulaireTitre": "Commandes shell utiles",
    "formulaire": [
      [
        "<code>pwd</code>",
        "Affiche le chemin du répertoire courant (print working directory)"
      ],
      [
        "<code>ls -l</code>",
        "Liste le contenu du répertoire (option -l = détails, droits, taille)"
      ],
      [
        "<code>cd dossier</code>",
        "Change de répertoire ; <code>cd ..</code> remonte d'un niveau, <code>cd /</code> va à la racine"
      ],
      [
        "<code>mkdir projet</code>",
        "Crée un nouveau répertoire (make directory)"
      ],
      [
        "<code>cat fichier.txt</code>",
        "Affiche le contenu d'un fichier texte"
      ],
      [
        "<code>cp src dst</code>",
        "Copie un fichier ou un répertoire (copy)"
      ],
      [
        "<code>mv src dst</code>",
        "Déplace ou renomme un fichier (move)"
      ],
      [
        "<code>rm fichier</code>",
        "Supprime un fichier (remove) ; <code>rm -r</code> pour un dossier"
      ],
      [
        "<code>chmod u+x prog</code>",
        "Modifie les droits (ici : ajoute le droit d'exécution au propriétaire)"
      ],
      [
        "<code>man ls</code>",
        "Affiche le manuel d'une commande (aide intégrée)"
      ]
    ],
    "methodes": [
      {
        "t": "Naviguer dans l'arborescence avec le shell",
        "etapes": [
          "Affiche où tu te trouves avec <code>pwd</code>.",
          "Liste le contenu pour voir les sous-dossiers disponibles avec <code>ls -l</code>.",
          "Entre dans un sous-dossier avec <code>cd nom_du_dossier</code> (chemin relatif).",
          "Pour remonter d'un cran utilise <code>cd ..</code> ; pour aller directement quelque part, donne un chemin absolu commençant par <code>/</code>.",
          "Re-vérifie ta position avec <code>pwd</code> avant toute action destructive (rm, mv)."
        ]
      },
      {
        "t": "Distinguer programme et processus dans un exercice",
        "etapes": [
          "Repère si l'énoncé parle d'un fichier au repos sur le disque : c'est un programme.",
          "Repère s'il parle d'exécution, d'états, de mémoire occupée ou d'ordonnancement : c'est un processus.",
          "Rappelle-toi qu'un seul programme peut engendrer plusieurs processus (ex. plusieurs onglets d'un navigateur).",
          "Pour décrire la vie du processus, place-le dans l'un des trois états : prêt, élu ou bloqué.",
          "Justifie chaque changement d'état par sa cause (choix de l'ordonnanceur, attente d'une E/S, fin du quantum de temps)."
        ]
      },
      {
        "t": "Reconnaître une situation d'interblocage",
        "etapes": [
          "Identifie au moins deux processus et au moins deux ressources partagées.",
          "Vérifie que chaque processus détient une ressource ET en attend une autre.",
          "Vérifie que les attentes forment un cycle (A attend B qui attend A).",
          "Conclus : si le cycle existe et qu'aucune ressource n'est libérée, c'est un interblocage ; aucun processus ne pourra avancer."
        ]
      }
    ],
    "annales": [
      {
        "y": 2024,
        "s": "Exercice sur les processus : description des états (prêt, élu, bloqué) et du rôle de l'ordonnanceur dans un système à temps partagé.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Système de fichiers et commandes shell : navigation dans une arborescence, chemins absolus/relatifs et lecture des permissions.",
        "loc": "Métropole"
      },
      {
        "y": 2022,
        "s": "Architecture de von Neumann et notion d'interblocage entre processus se partageant des ressources.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Le piège n°1 : confondre PROGRAMME et PROCESSUS. Un programme est un fichier inerte stocké sur le disque ; un processus est ce programme une fois lancé, en cours d'exécution en mémoire. Un même programme peut donner plusieurs processus à la fois. Piège n°2 : croire qu'un processus bloqué attend le processeur — non, le bloqué attend un événement extérieur (E/S), c'est le processus PRÊT qui attend le processeur. Piège n°3 : confondre chemin absolu (part toujours de la racine <code>/</code>) et chemin relatif (part du répertoire courant). Si un chemin commence par <code>/</code>, il est absolu.",
    "qcm": [
      {
        "q": "Dans le modèle de von Neumann, quel composant effectue les calculs arithmétiques et logiques ?",
        "opts": [
          "L'unité de commande",
          "L'UAL (unité arithmétique et logique)",
          "Le bus de données",
          "La mémoire vive"
        ],
        "ok": 1,
        "why": "L'UAL réalise les opérations (additions, comparaisons, ET/OU). L'unité de commande, elle, lit et décode les instructions."
      },
      {
        "q": "Qu'est-ce qu'un processus ?",
        "opts": [
          "Un fichier exécutable sur le disque",
          "Un programme en cours d'exécution",
          "Un composant matériel du processeur",
          "Un répertoire du système de fichiers"
        ],
        "ok": 1,
        "why": "Un processus est un programme en cours d'exécution, avec son contexte (registres, mémoire). Le fichier sur le disque, lui, est le programme."
      },
      {
        "q": "Quels sont les trois états classiques d'un processus ?",
        "opts": [
          "Ouvert, fermé, suspendu",
          "Prêt, élu, bloqué",
          "Compilé, exécuté, terminé",
          "Lecture, écriture, exécution"
        ],
        "ok": 1,
        "why": "Un processus est soit prêt (attend le processeur), soit élu (s'exécute), soit bloqué (attend un événement comme une E/S)."
      },
      {
        "q": "Quel composant logiciel décide quel processus obtient le processeur ?",
        "opts": [
          "L'ordonnanceur (scheduler) du système d'exploitation",
          "L'UAL",
          "Le compteur ordinal",
          "Le bus de commande"
        ],
        "ok": 0,
        "why": "L'ordonnanceur, partie de l'OS, choisit le prochain processus à exécuter et organise le temps partagé."
      },
      {
        "q": "Qu'est-ce qu'un interblocage (deadlock) ?",
        "opts": [
          "Un processus qui consomme tout le processeur",
          "Une situation où des processus s'attendent mutuellement et indéfiniment",
          "Une erreur de compilation du programme",
          "La saturation de la mémoire vive"
        ],
        "ok": 1,
        "why": "Dans un interblocage, chaque processus détient une ressource et attend une ressource détenue par un autre : un cycle d'attente bloque tout le monde."
      },
      {
        "q": "Quelle commande affiche le chemin du répertoire courant ?",
        "opts": [
          "<code>cd</code>",
          "<code>ls</code>",
          "<code>pwd</code>",
          "<code>cat</code>"
        ],
        "ok": 2,
        "why": "<code>pwd</code> (print working directory) affiche le répertoire dans lequel on se trouve. <code>cd</code> change de répertoire, <code>ls</code> liste le contenu."
      },
      {
        "q": "Lequel de ces chemins est un chemin ABSOLU ?",
        "opts": [
          "<code>cours.txt</code>",
          "<code>../docs/cours.txt</code>",
          "<code>./cours.txt</code>",
          "<code>/home/theo/cours.txt</code>"
        ],
        "ok": 3,
        "why": "Un chemin absolu commence par la racine <code>/</code>. Les autres partent du répertoire courant : ce sont des chemins relatifs."
      },
      {
        "q": "Quel est le rôle principal d'un système d'exploitation ?",
        "opts": [
          "Compiler les programmes en langage machine",
          "Servir d'intermédiaire entre le matériel et les logiciels et gérer les ressources",
          "Fournir le courant électrique aux composants",
          "Stocker définitivement les données sur le disque"
        ],
        "ok": 1,
        "why": "L'OS fait l'interface matériel/logiciel et répartit les ressources (processeur, mémoire, périphériques) entre les programmes."
      },
      {
        "q": "Que désigne le \"programme stocké\" dans le modèle de von Neumann ?",
        "opts": [
          "Les instructions sont rangées en mémoire comme les données",
          "Le programme est gravé une fois pour toutes dans le processeur",
          "Le programme est conservé uniquement sur le réseau",
          "Le programme ne peut pas être modifié"
        ],
        "ok": 0,
        "why": "L'apport de von Neumann : instructions et données cohabitent dans la même mémoire, codées en binaire ; le processeur lit les instructions une à une."
      },
      {
        "q": "Quel registre indique l'adresse de la prochaine instruction à exécuter ?",
        "opts": [
          "L'accumulateur",
          "Le compteur ordinal (compteur de programme)",
          "Le registre de données mémoire",
          "Le bus d'adresses"
        ],
        "ok": 1,
        "why": "Le compteur ordinal pointe l'adresse de la prochaine instruction ; il est incrémenté à chaque cycle (ou modifié lors d'un saut)."
      },
      {
        "q": "Un processus passe de l'état \"élu\" à l'état \"bloqué\". Quelle en est la cause la plus probable ?",
        "opts": [
          "L'ordonnanceur l'a choisi",
          "Il attend une entrée-sortie (ex. lecture disque ou clavier)",
          "Son calcul est terminé avec succès",
          "Il vient d'être créé"
        ],
        "ok": 1,
        "why": "Un processus se bloque quand il réclame une ressource ou un événement non encore disponible, typiquement une E/S. Il redeviendra prêt quand la ressource arrivera."
      },
      {
        "q": "Quelle commande supprime un fichier sous Unix/Linux ?",
        "opts": [
          "<code>mv</code>",
          "<code>cp</code>",
          "<code>rm</code>",
          "<code>mkdir</code>"
        ],
        "ok": 2,
        "why": "<code>rm</code> (remove) supprime un fichier ; <code>rm -r</code> supprime un répertoire et son contenu. <code>mv</code> déplace, <code>cp</code> copie, <code>mkdir</code> crée un dossier."
      }
    ],
    "flash": [
      {
        "front": "Quels sont les composants du modèle de von Neumann ?",
        "back": "Unité de commande, UAL (unité arithmétique et logique), mémoire, entrées-sorties, le tout relié par des bus."
      },
      {
        "front": "Différence entre programme et processus ?",
        "back": "Le programme est un fichier inerte sur le disque ; le processus est ce programme en cours d'exécution en mémoire."
      },
      {
        "front": "Que fait l'unité de commande ?",
        "back": "Elle lit, décode et déclenche l'exécution des instructions (elle pilote le processeur)."
      },
      {
        "front": "Quels sont les trois états d'un processus ?",
        "back": "Prêt (attend le processeur), élu (s'exécute), bloqué (attend un événement / une E/S)."
      },
      {
        "front": "Qu'est-ce que l'ordonnanceur ?",
        "back": "Le composant de l'OS qui choisit quel processus prêt obtient le processeur (gère le temps partagé)."
      },
      {
        "front": "Qu'est-ce qu'un interblocage (deadlock) ?",
        "back": "Plusieurs processus s'attendent mutuellement et indéfiniment ; chacun détient une ressource que l'autre réclame."
      },
      {
        "front": "Que fait la commande <code>pwd</code> ?",
        "back": "Elle affiche le chemin du répertoire courant (print working directory)."
      },
      {
        "front": "Chemin absolu vs chemin relatif ?",
        "back": "L'absolu part de la racine <code>/</code> ; le relatif part du répertoire courant (ex. <code>../</code> remonte d'un cran)."
      },
      {
        "front": "Que désigne la notion de \"programme stocké\" ?",
        "back": "Les instructions sont rangées en mémoire, au même titre que les données, et exécutées une à une par le processeur."
      },
      {
        "front": "Rôle du compteur ordinal ?",
        "back": "Registre qui contient l'adresse de la prochaine instruction à exécuter."
      },
      {
        "front": "Que mesure la fréquence d'horloge du processeur ?",
        "back": "Le nombre de cycles par seconde (en Hz, GHz = milliards/s) : plus elle est haute, plus le CPU exécute d'opérations."
      },
      {
        "front": "Quelles permissions Unix existent sur un fichier ?",
        "back": "Lecture (r), écriture (w), exécution (x), pour le propriétaire, le groupe et les autres ; modifiées avec <code>chmod</code>."
      }
    ],
    "vraifaux": [
      {
        "q": "Un programme et un processus sont la même chose.",
        "v": false,
        "why": "Le programme est un fichier sur le disque ; le processus est ce programme en cours d'exécution. Un programme peut donner plusieurs processus."
      },
      {
        "q": "Dans le modèle de von Neumann, les instructions et les données sont stockées dans la même mémoire.",
        "v": true,
        "why": "C'est l'idée du programme stocké : instructions et données cohabitent dans la mémoire, codées en binaire."
      },
      {
        "q": "Un processus à l'état \"bloqué\" attend que le processeur se libère.",
        "v": false,
        "why": "Le bloqué attend un événement extérieur (une E/S). C'est le processus PRÊT qui attend le processeur."
      },
      {
        "q": "Le système d'exploitation sert d'intermédiaire entre le matériel et les logiciels.",
        "v": true,
        "why": "C'est son rôle central : offrir une interface et gérer/partager les ressources matérielles entre les programmes."
      },
      {
        "q": "En temps partagé, l'OS exécute réellement plusieurs processus exactement en même temps sur un seul cœur.",
        "v": false,
        "why": "Sur un seul cœur, l'OS alterne très vite entre les processus : c'est une illusion de simultanéité, pas une exécution réellement parallèle."
      },
      {
        "q": "Un chemin commençant par <code>/</code> est un chemin absolu.",
        "v": true,
        "why": "Le <code>/</code> initial désigne la racine du système de fichiers : le chemin est donc absolu, indépendant du répertoire courant."
      },
      {
        "q": "Un interblocage peut se résoudre tout seul si on attend assez longtemps.",
        "v": false,
        "why": "Par définition, les processus s'attendent indéfiniment et aucun ne libère sa ressource : l'attente ne débloque rien, il faut une intervention."
      },
      {
        "q": "L'UAL et l'unité de commande font partie du processeur (CPU).",
        "v": true,
        "why": "Le processeur regroupe l'unité de commande (lecture/décodage) et l'UAL (calculs)."
      },
      {
        "q": "La commande <code>cd ..</code> remonte au répertoire parent.",
        "v": true,
        "why": "<code>..</code> désigne le répertoire parent ; <code>cd ..</code> permet donc de remonter d'un niveau dans l'arborescence."
      },
      {
        "q": "La commande <code>cp</code> sert à supprimer un fichier.",
        "v": false,
        "why": "<code>cp</code> copie un fichier (copy). C'est <code>rm</code> (remove) qui supprime."
      }
    ],
    "qmethode": [
      {
        "q": "On te demande de décrire ce qui se passe quand un programme \"attend une saisie clavier\". Quel concept mobiliser ?",
        "opts": [
          "Le passage du processus à l'état bloqué (attente d'une E/S)",
          "Un interblocage entre deux processus",
          "Une erreur de chemin absolu",
          "Le rôle de l'UAL"
        ],
        "ok": 0,
        "why": "Attendre une E/S (clavier) fait passer le processus de l'état élu à l'état bloqué ; il redeviendra prêt à la saisie."
      },
      {
        "q": "Deux processus se partagent deux ressources et plus rien n'avance. Quelle notion appliquer ?",
        "opts": [
          "Le temps partagé",
          "L'interblocage (deadlock) : chercher un cycle d'attente mutuelle",
          "Le programme stocké",
          "La fréquence d'horloge"
        ],
        "ok": 1,
        "why": "Blocage total avec attentes croisées de ressources = interblocage. On vérifie le cycle : A attend B, B attend A."
      },
      {
        "q": "Tu dois te rendre dans un dossier dont tu connais le chemin depuis la racine. Quelle approche ?",
        "opts": [
          "Utiliser un chemin relatif partant du dossier courant",
          "Utiliser un chemin absolu commençant par <code>/</code>",
          "Utiliser <code>rm</code> pour y accéder",
          "Modifier les permissions avec <code>chmod</code>"
        ],
        "ok": 1,
        "why": "Connaître le chemin depuis la racine = chemin absolu (commence par <code>/</code>) ; il fonctionne quel que soit le répertoire courant."
      },
      {
        "q": "L'énoncé parle d'un \"fichier exécutable enregistré sur le disque\". Comment le qualifier ?",
        "opts": [
          "C'est un processus",
          "C'est un programme",
          "C'est un registre",
          "C'est un bus"
        ],
        "ok": 1,
        "why": "Au repos sur le disque, c'est un programme. Il ne deviendra un processus qu'une fois lancé en mémoire."
      },
      {
        "q": "On te demande quel élément du processeur effectue une comparaison entre deux nombres. Que réponds-tu ?",
        "opts": [
          "L'unité de commande",
          "L'UAL",
          "La mémoire vive",
          "Le système de fichiers"
        ],
        "ok": 1,
        "why": "Les opérations arithmétiques ET logiques (dont les comparaisons) sont réalisées par l'UAL."
      },
      {
        "q": "Tu veux vérifier les droits de lecture/écriture d'un fichier avant de le modifier. Quelle commande utiliser ?",
        "opts": [
          "<code>ls -l</code> pour afficher les permissions",
          "<code>pwd</code> pour afficher le répertoire",
          "<code>mkdir</code> pour créer un dossier",
          "<code>cat</code> pour vider le fichier"
        ],
        "ok": 0,
        "why": "<code>ls -l</code> affiche les permissions (rwx) de chaque fichier ; on les change ensuite avec <code>chmod</code> si besoin."
      },
      {
        "q": "Sur un ordinateur à un seul cœur, plusieurs applications semblent tourner en même temps. Comment l'expliquer ?",
        "opts": [
          "Par le temps partagé : l'ordonnanceur alterne rapidement les processus",
          "Par un interblocage",
          "Par le modèle de von Neumann",
          "Par un chemin relatif"
        ],
        "ok": 0,
        "why": "Le temps partagé donne l'illusion du parallélisme : l'ordonnanceur bascule très vite d'un processus à l'autre."
      }
    ]
  },
  {
    "id": "reseaux",
    "tag": "Architecture & réseaux",
    "title": "Réseaux & protocoles",
    "intro": "Internet relie des milliards de machines grâce à une idée simple : on découpe les données en petits morceaux appelés <b>paquets</b>, et chaque paquet voyage tout seul jusqu'à destination. Pour que ça marche, on organise les protocoles en <b>couches</b> (modèle TCP/IP). Ce chapitre couvre l'adressage (IP et MAC), le découpage en réseaux (masque), les protocoles de transport (TCP fiable contre UDP rapide), le routage (RIP contre OSPF), l'architecture client/serveur et la sécurisation des échanges (HTTPS).",
    "objectifs": [
      "Comprendre la commutation de paquets et le modèle en couches TCP/IP (accès réseau, internet, transport, application).",
      "Expliquer l'encapsulation des données au fil des couches.",
      "Distinguer adresse IP (logique, couche internet) et adresse MAC (physique, couche accès réseau), et savoir lire un masque de sous-réseau.",
      "Comparer les protocoles de transport TCP (orienté connexion, fiable) et UDP (sans connexion, rapide, non fiable).",
      "Décrire le rôle des routeurs et comparer les protocoles de routage RIP (nombre de sauts) et OSPF (coût/débit, plus court chemin).",
      "Identifier l'architecture client/serveur et les principes de sécurisation des communications (chiffrement, HTTPS)."
    ],
    "cours": [
      {
        "t": "Commutation de paquets et modèle en couches TCP/IP",
        "d": "Plutôt que de réserver un circuit dédié de bout en bout (commutation de circuits, comme l'ancien téléphone), Internet utilise la <b>commutation de paquets</b> : le message est découpé en petits paquets indépendants qui peuvent emprunter des routes différentes puis sont réassemblés à l'arrivée (on partage les liens, et un lien tombé est contourné). Pour organiser tout cela, le modèle TCP/IP empile <b>4 couches</b>, de la plus haute à la plus basse : <b>application</b> (HTTP, HTTPS, DNS, SMTP), <b>transport</b> (TCP, UDP), <b>internet</b> (IP, qui gère l'adressage et le routage), <b>accès réseau</b> (Ethernet, Wi-Fi, adresses MAC). Chaque couche rend service à celle du dessus et ignore le détail des autres. En descendant à l'émission, chaque couche enveloppe les données d'un <b>en-tête</b> : c'est l'<b>encapsulation</b> (segment TCP &gt; paquet/datagramme IP &gt; trame Ethernet) ; à la réception on retire les en-têtes un par un en remontant (désencapsulation)."
      },
      {
        "t": "Adressage : IP et MAC, masque et réseau",
        "d": "Une <b>adresse MAC</b> (couche accès réseau) est l'identifiant physique unique de la carte réseau, écrit en usine, sur 48 bits (ex. <code>00:1A:2B:3C:4D:5E</code>) ; elle ne change pas et sert seulement sur le réseau local. Une <b>adresse IPv4</b> (couche internet) est logique, sur 32 bits notés en 4 octets de 0 à 255 (ex. <code>192.168.1.10</code>) ; elle dépend du réseau où la machine est connectée. Le <b>masque de sous-réseau</b> (ex. <code>255.255.255.0</code> ou <code>/24</code>) sépare l'adresse en partie <b>réseau</b> (bits à 1 du masque) et partie <b>machine</b> (bits à 0). Deux machines communiquent directement si elles ont la même adresse réseau ; sinon elles passent par un routeur (la passerelle)."
      },
      {
        "t": "Transport : TCP et UDP",
        "d": "<b>TCP</b> (Transmission Control Protocol) est <b>orienté connexion</b> : il ouvre une connexion (poignée de main en 3 temps), numérote les segments, attend un <b>accusé de réception</b> pour chaque envoi, retransmet ce qui est perdu et remet les données dans l'ordre. Il est donc <b>fiable</b> mais plus lent (web, mail, transfert de fichiers). <b>UDP</b> (User Datagram Protocol) est <b>sans connexion</b> : il envoie les datagrammes sans accusé ni réordonnancement. Il est <b>rapide et léger mais non fiable</b> (perte possible) ; idéal quand la vitesse prime sur la fiabilité : jeux en ligne, streaming, voix/visio, DNS."
      },
      {
        "t": "Routage : routeurs, RIP et OSPF",
        "d": "Les <b>routeurs</b> interconnectent les réseaux et acheminent chaque paquet vers sa destination en consultant leur <b>table de routage</b>. Les <b>protocoles de routage</b> servent à construire automatiquement ces tables. <b>RIP</b> (Routing Information Protocol) choisit la route avec le plus petit <b>nombre de sauts</b> (routeurs traversés), simple mais ignore le débit des liens et plafonne à 15 sauts. <b>OSPF</b> (Open Shortest Path First) attribue à chaque lien un <b>coût</b> dépendant du débit (un lien rapide a un coût faible) et calcule le <b>plus court chemin</b> au sens du coût total. OSPF, plus fin, privilégie donc les liens performants même s'ils comptent plus de sauts."
      },
      {
        "t": "Client/serveur et sécurisation (HTTPS)",
        "d": "Dans l'architecture <b>client/serveur</b>, le <b>client</b> (navigateur, application) envoie une requête, le <b>serveur</b> traite et renvoie une réponse ; un serveur sert plusieurs clients. Un <b>port</b> identifie l'application visée sur la machine (ex. 80 pour HTTP). Sans protection, les données circulent en clair et peuvent être lues ou modifiées. <b>HTTPS</b> = HTTP + <b>chiffrement</b> via TLS : les données sont chiffrées (confidentialité), leur intégrité est vérifiée, et un <b>certificat</b> authentifie le serveur. HTTPS utilise le port 443. Le chiffrement repose sur des clés ; aujourd'hui on combine chiffrement asymétrique (échange de clé) et symétrique (échange rapide des données)."
      }
    ],
    "formulaireTitre": "Mémo : protocoles, ports et couches TCP/IP",
    "formulaire": [
      [
        "Couche application",
        "HTTP, HTTPS, DNS, SMTP, FTP — dialogue entre logiciels"
      ],
      [
        "Couche transport",
        "TCP (fiable) et UDP (rapide) — port source/destination"
      ],
      [
        "Couche internet",
        "IP — adressage logique et routage des paquets"
      ],
      [
        "Couche accès réseau",
        "Ethernet, Wi-Fi — adresses MAC, trames sur le lien local"
      ],
      [
        "HTTP / HTTPS",
        "ports 80 / 443 — web (HTTPS = chiffré via TLS)"
      ],
      [
        "DNS",
        "port 53 (souvent UDP) — traduit un nom de domaine en adresse IP"
      ],
      [
        "SMTP",
        "port 25 — envoi de courrier électronique"
      ],
      [
        "Adresse IPv4",
        "32 bits = 4 octets (0-255), ex. 192.168.1.10 — logique"
      ],
      [
        "Adresse MAC",
        "48 bits, ex. 00:1A:2B:3C:4D:5E — physique, fixée en usine"
      ],
      [
        "Masque /24",
        "255.255.255.0 — 24 bits de réseau, 8 bits de machine"
      ]
    ],
    "methodes": [
      {
        "t": "Déterminer si deux machines sont sur le même réseau",
        "etapes": [
          "Récupérer les deux adresses IP et le masque de sous-réseau commun.",
          "Appliquer un ET logique bit à bit entre chaque IP et le masque pour obtenir l'adresse réseau de chacune.",
          "Comparer les deux adresses réseau obtenues.",
          "Si elles sont identiques : même réseau, communication directe ; sinon, il faut passer par un routeur (la passerelle)."
        ]
      },
      {
        "t": "Choisir entre TCP et UDP pour une application",
        "etapes": [
          "Se demander si la perte d'une donnée est grave (fichier, page web, mot de passe) ou tolérable (image vidéo, son).",
          "Si la fiabilité et l'ordre sont indispensables : choisir TCP (accusés de réception, retransmission).",
          "Si la vitesse et la faible latence priment et qu'une perte est acceptable : choisir UDP.",
          "Conclure avec un exemple : web/mail/transfert → TCP ; streaming/jeu/visio/DNS → UDP."
        ]
      },
      {
        "t": "Comparer deux routes avec RIP puis OSPF",
        "etapes": [
          "Repérer les chemins possibles entre source et destination sur le schéma du réseau.",
          "Avec RIP : compter le nombre de sauts (routeurs traversés) de chaque chemin et garder le plus petit.",
          "Avec OSPF : additionner les coûts des liens de chaque chemin (un lien rapide a un coût plus faible).",
          "Garder le chemin de coût total minimal ; remarquer qu'OSPF peut préférer un chemin plus long en sauts mais plus rapide."
        ]
      }
    ],
    "annales": [
      {
        "y": 2025,
        "s": "Réseau d'un établissement : lecture d'un schéma, calcul d'adresses réseau à partir d'un masque, comparaison des routes selon RIP (sauts) et OSPF (coût), justification du protocole choisi.",
        "loc": "Métropole"
      },
      {
        "y": 2024,
        "s": "Protocoles de transport : situations imposant TCP ou UDP à justifier, principe de l'accusé de réception, et rôle de l'encapsulation dans le modèle TCP/IP.",
        "loc": "Métropole"
      },
      {
        "y": 2023,
        "s": "Adressage et couches : distinction adresse IP / adresse MAC, identification de la couche de chaque protocole, et table de routage à compléter.",
        "loc": "Centres étrangers"
      }
    ],
    "piege": "Les confusions classiques : TCP est FIABLE (accusés, retransmission) mais plus lent, UDP est RAPIDE mais NON fiable — ne pas inverser. RIP optimise le NOMBRE DE SAUTS, OSPF le COÛT/débit (plus court chemin) — OSPF peut donc choisir un chemin avec plus de sauts. L'adresse IP est LOGIQUE (couche internet, change selon le réseau) alors que la MAC est PHYSIQUE (couche accès réseau, fixée en usine). Enfin, attention à ne pas mélanger les couches : IP est en couche internet, TCP/UDP en transport, HTTP en application.",
    "qcm": [
      {
        "q": "Dans le modèle TCP/IP, sur quelle couche travaille le protocole IP ?",
        "opts": [
          "Couche application",
          "Couche transport",
          "Couche internet",
          "Couche accès réseau"
        ],
        "ok": 2,
        "why": "IP gère l'adressage logique et le routage : c'est la couche internet. TCP/UDP sont en transport, HTTP en application."
      },
      {
        "q": "Quel protocole de transport garantit la fiabilité grâce aux accusés de réception ?",
        "opts": [
          "UDP",
          "TCP",
          "IP",
          "HTTP"
        ],
        "ok": 1,
        "why": "TCP est orienté connexion : il numérote les segments et attend un accusé de réception, retransmettant ce qui est perdu."
      },
      {
        "q": "Une adresse MAC se situe sur quelle couche et a quelle nature ?",
        "opts": [
          "Couche internet, logique",
          "Couche accès réseau, physique",
          "Couche transport, logique",
          "Couche application, physique"
        ],
        "ok": 1,
        "why": "La MAC est l'identifiant physique de la carte réseau (couche accès réseau). L'adresse logique (IP) est en couche internet."
      },
      {
        "q": "Quel protocole de routage choisit la route ayant le plus petit nombre de sauts ?",
        "opts": [
          "OSPF",
          "TCP",
          "RIP",
          "DNS"
        ],
        "ok": 2,
        "why": "RIP utilise comme métrique le nombre de sauts (routeurs traversés). OSPF, lui, utilise un coût lié au débit."
      },
      {
        "q": "Pour un appel vidéo en direct, quel protocole de transport est le plus adapté ?",
        "opts": [
          "UDP",
          "TCP",
          "IP",
          "SMTP"
        ],
        "ok": 0,
        "why": "En visio, la vitesse prime et une perte d'image est tolérable : UDP, rapide et sans accusé, est préféré à TCP."
      },
      {
        "q": "Que désigne l'encapsulation des données ?",
        "opts": [
          "Le chiffrement des données par HTTPS",
          "L'ajout d'un en-tête par chaque couche en descendant",
          "Le découpage d'un fichier en paquets égaux",
          "La compression des données avant l'envoi"
        ],
        "ok": 1,
        "why": "En descendant les couches, chaque couche enveloppe les données avec son propre en-tête (segment → paquet IP → trame)."
      },
      {
        "q": "Sur combien de bits est codée une adresse IPv4 ?",
        "opts": [
          "48 bits",
          "64 bits",
          "16 bits",
          "32 bits"
        ],
        "ok": 3,
        "why": "IPv4 = 32 bits, écrits en 4 octets de 0 à 255 (ex. 192.168.1.10). La MAC, elle, fait 48 bits."
      },
      {
        "q": "À quoi sert le masque de sous-réseau ?",
        "opts": [
          "À chiffrer les paquets IP",
          "À séparer la partie réseau de la partie machine d'une adresse IP",
          "À compter le nombre de sauts d'une route",
          "À identifier l'application visée"
        ],
        "ok": 1,
        "why": "Le masque indique quels bits de l'IP désignent le réseau (bits à 1) et quels bits désignent la machine (bits à 0)."
      },
      {
        "q": "Que signifie le S de HTTPS par rapport à HTTP ?",
        "opts": [
          "Le serveur est plus rapide",
          "Les échanges sont chiffrés via TLS",
          "Le protocole utilise UDP",
          "Les pages sont compressées"
        ],
        "ok": 1,
        "why": "HTTPS = HTTP + TLS : confidentialité (chiffrement), intégrité et authentification du serveur par certificat (port 443)."
      },
      {
        "q": "Quel principe de transmission Internet utilise pour acheminer les données ?",
        "opts": [
          "La commutation de circuits",
          "La commutation de paquets",
          "Un circuit dédié réservé",
          "La diffusion en continu unique"
        ],
        "ok": 1,
        "why": "Internet découpe les données en paquets indépendants qui peuvent suivre des routes différentes puis sont réassemblés."
      },
      {
        "q": "Entre deux chemins, OSPF préfère celui qui a...",
        "opts": [
          "le coût total le plus faible (liens rapides)",
          "le plus de routeurs traversés",
          "l'adresse IP la plus basse",
          "le plus grand nombre de sauts"
        ],
        "ok": 0,
        "why": "OSPF additionne les coûts des liens (un lien rapide coûte moins) et garde le plus court chemin au sens du coût, pas des sauts."
      },
      {
        "q": "Quel port est habituellement associé à HTTPS ?",
        "opts": [
          "port 80",
          "port 25",
          "port 53",
          "port 443"
        ],
        "ok": 3,
        "why": "HTTPS utilise le port 443 ; HTTP utilise le 80, DNS le 53, SMTP le 25."
      }
    ],
    "flash": [
      {
        "front": "Les 4 couches du modèle TCP/IP (de haut en bas) ?",
        "back": "Application, transport, internet, accès réseau."
      },
      {
        "front": "TCP : connexion et fiabilité ?",
        "back": "Orienté connexion, fiable : numérotation, accusés de réception, retransmission, remise dans l'ordre. Plus lent."
      },
      {
        "front": "UDP : connexion et fiabilité ?",
        "back": "Sans connexion, rapide mais non fiable (pas d'accusé, perte possible). Pour streaming, jeux, visio, DNS."
      },
      {
        "front": "Adresse IPv4 : taille et format ?",
        "back": "32 bits = 4 octets de 0 à 255, ex. 192.168.1.10. Adresse logique (couche internet)."
      },
      {
        "front": "Adresse MAC : taille et nature ?",
        "back": "48 bits, ex. 00:1A:2B:3C:4D:5E. Adresse physique fixée en usine (couche accès réseau)."
      },
      {
        "front": "Métrique du protocole RIP ?",
        "back": "Le nombre de sauts (routeurs traversés). On garde le chemin avec le moins de sauts."
      },
      {
        "front": "Métrique du protocole OSPF ?",
        "back": "Le coût (lié au débit du lien) ; on cherche le plus court chemin au sens du coût total."
      },
      {
        "front": "Qu'est-ce que l'encapsulation ?",
        "back": "Chaque couche ajoute son en-tête autour des données en descendant : segment TCP → paquet IP → trame Ethernet."
      },
      {
        "front": "Rôle d'un routeur ?",
        "back": "Interconnecter des réseaux et acheminer chaque paquet vers sa destination via sa table de routage."
      },
      {
        "front": "HTTP / HTTPS : ports et différence ?",
        "back": "HTTP port 80 (en clair), HTTPS port 443 (chiffré via TLS : confidentialité, intégrité, authentification)."
      },
      {
        "front": "Rôle du masque de sous-réseau ?",
        "back": "Séparer l'adresse IP en partie réseau (bits à 1) et partie machine (bits à 0)."
      },
      {
        "front": "Architecture client/serveur ?",
        "back": "Le client envoie une requête, le serveur traite et répond. Un serveur sert plusieurs clients."
      }
    ],
    "vraifaux": [
      {
        "q": "TCP attend un accusé de réception et retransmet les données perdues.",
        "v": true,
        "why": "C'est le principe de la fiabilité de TCP : numérotation, accusés et retransmission."
      },
      {
        "q": "UDP est plus fiable que TCP.",
        "v": false,
        "why": "UDP est plus rapide mais NON fiable : pas d'accusé ni de réordonnancement. C'est TCP qui est fiable."
      },
      {
        "q": "RIP choisit la route avec le plus petit nombre de sauts.",
        "v": true,
        "why": "La métrique de RIP est bien le nombre de routeurs traversés."
      },
      {
        "q": "OSPF se base uniquement sur le nombre de sauts comme RIP.",
        "v": false,
        "why": "OSPF utilise un coût lié au débit ; il peut préférer un chemin plus long en sauts mais plus rapide."
      },
      {
        "q": "L'adresse IP est physique et inscrite en usine sur la carte réseau.",
        "v": false,
        "why": "C'est la MAC qui est physique et fixée en usine. L'IP est logique et dépend du réseau."
      },
      {
        "q": "Le protocole IP appartient à la couche internet du modèle TCP/IP.",
        "v": true,
        "why": "IP gère l'adressage logique et le routage : c'est bien la couche internet."
      },
      {
        "q": "Dans la commutation de paquets, tous les paquets suivent obligatoirement le même chemin.",
        "v": false,
        "why": "Chaque paquet est indépendant et peut emprunter une route différente ; ils sont réassemblés à l'arrivée."
      },
      {
        "q": "HTTPS chiffre les échanges grâce à TLS.",
        "v": true,
        "why": "HTTPS ajoute à HTTP le chiffrement TLS, garantissant confidentialité, intégrité et authentification du serveur."
      },
      {
        "q": "Une adresse IPv4 est codée sur 32 bits.",
        "v": true,
        "why": "IPv4 = 32 bits, soit 4 octets de 0 à 255."
      },
      {
        "q": "DNS sert à transformer une adresse MAC en adresse IP.",
        "v": false,
        "why": "Le DNS traduit un nom de domaine (ex. lycee.fr) en adresse IP, pas une MAC en IP."
      }
    ],
    "qmethode": [
      {
        "q": "On veut savoir si 192.168.1.10 et 192.168.2.20 (masque 255.255.255.0) sont sur le même réseau. Quelle méthode ?",
        "opts": [
          "Appliquer le masque (ET logique) à chaque IP et comparer les adresses réseau obtenues",
          "Comparer le nombre de sauts entre les deux",
          "Comparer les adresses MAC",
          "Regarder le port de destination"
        ],
        "ok": 0,
        "why": "Avec un /24, les troisièmes octets diffèrent (1 et 2) : adresses réseau différentes, il faut donc un routeur."
      },
      {
        "q": "Une application de jeu en ligne a besoin d'un minimum de latence et tolère quelques pertes. Quel transport ?",
        "opts": [
          "TCP pour la fiabilité",
          "UDP pour la rapidité",
          "HTTP",
          "RIP"
        ],
        "ok": 1,
        "why": "Quand la vitesse prime et qu'une perte est acceptable, on choisit UDP (sans accusé, donc plus rapide)."
      },
      {
        "q": "Sur un schéma réseau, comment trouver la route choisie par RIP ?",
        "opts": [
          "Additionner les coûts des liens",
          "Compter le nombre de sauts de chaque chemin et garder le plus petit",
          "Chiffrer les paquets",
          "Lire l'adresse MAC du destinataire"
        ],
        "ok": 1,
        "why": "RIP minimise le nombre de routeurs traversés ; on compte les sauts de chaque chemin possible."
      },
      {
        "q": "Pour transférer un fichier sans aucune perte de données, quel protocole de transport ?",
        "opts": [
          "UDP",
          "TCP",
          "OSPF",
          "DNS"
        ],
        "ok": 1,
        "why": "Le transfert de fichier exige une fiabilité totale : TCP avec ses accusés de réception et retransmissions."
      },
      {
        "q": "Deux chemins relient A à B : l'un de 3 sauts sur liens lents, l'autre de 4 sauts sur liens rapides. Lequel OSPF choisit-il a priori ?",
        "opts": [
          "Celui de 3 sauts (moins de routeurs)",
          "Celui de 4 sauts si son coût total est plus faible",
          "Toujours le premier trouvé",
          "Aucun, OSPF ne route pas"
        ],
        "ok": 1,
        "why": "OSPF compare les coûts (liés au débit) : un chemin plus long en sauts mais plus rapide peut avoir un coût total inférieur."
      },
      {
        "q": "Pour analyser l'ordre dans lequel les en-têtes sont ajoutés à un message envoyé, quelle notion mobiliser ?",
        "opts": [
          "Le masque de sous-réseau",
          "L'encapsulation dans les couches TCP/IP",
          "La commutation de circuits",
          "Le chiffrement TLS"
        ],
        "ok": 1,
        "why": "L'encapsulation décrit l'ajout successif d'en-têtes en descendant les couches (application → accès réseau)."
      },
      {
        "q": "Une requête web doit être sécurisée pour protéger un mot de passe. Que faut-il utiliser ?",
        "opts": [
          "HTTP sur le port 80",
          "HTTPS (TLS) sur le port 443",
          "UDP",
          "RIP"
        ],
        "ok": 1,
        "why": "HTTPS chiffre les échanges via TLS (port 443), évitant que le mot de passe circule en clair."
      }
    ]
  },
  {
    "id": "langages-calculabilite",
    "tag": "Langages",
    "title": "Langages, paradigmes & calculabilité",
    "intro": "Un même problème peut s'écrire de plusieurs façons selon le <b>paradigme</b> de programmation choisi : impératif (suite d'instructions qui modifient des variables), fonctionnel (composition de fonctions sans effet de bord) ou orienté objet (objets qui regroupent données et méthodes). Bien programmer, c'est aussi <b>découper</b> en fonctions et modules réutilisables, puis <b>mettre au point</b> son code : jeux de tests, assertions, gestion des exceptions, traque des erreurs. Enfin, la théorie de la <b>calculabilité</b> pose une limite fondamentale : il existe des problèmes qu'aucun programme ne pourra jamais résoudre. Le plus célèbre est le <b>problème de l'arrêt</b>, prouvé <b>indécidable</b> par Turing : pas « trop dur », mais <b>impossible</b>.",
    "objectifs": [
      "Reconnaître les paradigmes impératif, fonctionnel et orienté objet sur un extrait de code",
      "Découper un programme en fonctions et modules, et utiliser une bibliothèque avec import",
      "Mettre au point un programme : jeu de tests, assertions, types d'erreurs et débogage",
      "Gérer les exceptions avec try / except et spécifier une fonction (préconditions, docstring)",
      "Comprendre les notions d'algorithme, de machine de Turing et la thèse de Church-Turing",
      "Savoir que le problème de l'arrêt est indécidable (aucun programme ne peut le décider en général)"
    ],
    "cours": [
      {
        "t": "Les paradigmes de programmation",
        "d": "Un <b>paradigme</b> est une façon de structurer un programme. <b>Impératif</b> : on décrit une suite d'instructions qui modifient l'état (variables, affectations, boucles) — c'est le style le plus courant en Python débutant. <b>Fonctionnel</b> : on enchaîne des fonctions qui calculent à partir de leurs arguments, sans effet de bord ni modification de variable globale (ex. <code>map</code>, <code>filter</code>, fonctions <code>lambda</code>, récursivité). <b>Orienté objet (POO)</b> : on regroupe données (attributs) et traitements (méthodes) dans des <b>objets</b> issus de <b>classes</b>. Python est <b>multi-paradigme</b> : il permet les trois. <pre><code># impératif\ns = 0\nfor x in [1, 2, 3]:\n    s = s + x\n\n# fonctionnel\ns = sum(map(lambda x: x, [1, 2, 3]))\n\n# oriente objet\nclass Compteur:\n    def __init__(self):\n        self.s = 0\n    def ajoute(self, x):\n        self.s += x</code></pre>"
      },
      {
        "t": "Programmation modulaire : fonctions, modules, bibliothèques",
        "d": "Programmer de façon <b>modulaire</b>, c'est découper un gros problème en <b>fonctions</b> courtes, chacune avec un rôle clair, puis regrouper des fonctions liées dans des <b>modules</b> (fichiers <code>.py</code>) et des <b>bibliothèques</b> (ensembles de modules). Avantages : code plus lisible, <b>réutilisable</b>, testable indépendamment, et maintenable. On importe un module avec <code>import</code> : <pre><code>import math            # tout le module\nfrom math import sqrt  # une seule fonction\nimport math as m       # avec un alias\n\nprint(math.pi)\nprint(sqrt(16))\nprint(m.cos(0))</code></pre> On peut aussi importer ses propres modules : si on écrit <code>outils.py</code>, on fait <code>import outils</code> puis <code>outils.ma_fonction()</code>."
      },
      {
        "t": "Mise au point : types d'erreurs et jeu de tests",
        "d": "On distingue trois familles d'erreurs. <b>Erreur de syntaxe</b> : le code est mal écrit, Python refuse même de l'exécuter (<code>SyntaxError</code>, ex. un <code>:</code> ou une parenthèse oubliés). <b>Erreur d'exécution</b> (runtime) : le code démarre mais plante en cours de route (division par zéro, indice hors limites — <code>ZeroDivisionError</code>, <code>IndexError</code>…). <b>Erreur sémantique / logique</b> : le programme s'exécute sans planter mais donne un <b>résultat faux</b> (mauvaise formule, condition inversée) — la plus sournoise. Pour les débusquer, on prépare un <b>jeu de tests</b> : des cas d'entrée avec le résultat attendu, incluant les <b>cas limites</b> (0, liste vide, valeur négative). Le <b>débogage</b> consiste à localiser et corriger l'erreur (lecture du message, <code>print</code> intermédiaires, exécution pas à pas)."
      },
      {
        "t": "Assertions, tests unitaires et spécification",
        "d": "Une <b>assertion</b> vérifie qu'une condition est vraie à un endroit du code ; si elle est fausse, Python lève une <code>AssertionError</code> et stoppe le programme. <pre><code>def moyenne(notes):\n    \"\"\"Renvoie la moyenne d'une liste non vide de nombres.\"\"\"\n    assert len(notes) &gt; 0, \"la liste ne doit pas etre vide\"\n    return sum(notes) / len(notes)</code></pre> L'assertion sert à vérifier une <b>précondition</b> ou un invariant pendant le développement — <b>pas</b> à gérer une saisie utilisateur erronée (pour cela, on utilise <code>try / except</code>). La <b>spécification</b> d'une fonction décrit ce qu'elle fait sans dire comment : son rôle, ses <b>préconditions</b> (ce que doivent respecter les arguments) et ce qu'elle renvoie. On l'écrit dans la <b>docstring</b> (texte entre triples guillemets). Un <b>test unitaire</b> vérifie automatiquement une fonction : <pre><code>assert moyenne([10, 20]) == 15\nassert moyenne([4]) == 4</code></pre>"
      },
      {
        "t": "Gestion des exceptions avec try / except",
        "d": "Une <b>exception</b> est une erreur d'exécution que l'on peut <b>intercepter</b> pour éviter que le programme plante. On place le code « à risque » dans un bloc <code>try</code> et la réaction dans <code>except</code> : <pre><code>def lire_entier():\n    try:\n        n = int(input(\"Entre un entier : \"))\n        return n\n    except ValueError:\n        print(\"Ce n'est pas un entier valide.\")\n        return None</code></pre> On peut cibler un type précis (<code>except ZeroDivisionError</code>) et il vaut mieux le faire plutôt que de tout attraper aveuglément. C'est l'outil adapté pour gérer une <b>erreur prévisible côté utilisateur ou fichier</b> (saisie invalide, fichier absent), là où l'assertion sert au contrôle interne pendant le développement."
      },
      {
        "t": "Calculabilité, décidabilité et problème de l'arrêt",
        "d": "Un <b>algorithme</b> est une suite finie et non ambiguë d'instructions qui résout un problème en un nombre fini d'étapes. Pour formaliser « ce qui est calculable », Turing a inventé en 1936 un modèle abstrait, la <b>machine de Turing</b> (ruban infini, tête de lecture/écriture, jeu de règles). La <b>thèse de Church-Turing</b> affirme que tout ce qui est <b>calculable</b> (par un humain suivant une méthode, ou par n'importe quel ordinateur) l'est par une machine de Turing : tous les langages de programmation usuels ont donc la même puissance de calcul (« Turing-complets »). Un problème de décision est <b>décidable</b> s'il existe un algorithme qui répond toujours oui ou non en un temps fini. Or certains problèmes sont <b>indécidables</b> : le plus célèbre est le <b>problème de l'arrêt</b> — <i>peut-on écrire un programme qui, recevant n'importe quel programme P et n'importe quelle entrée, dit à coup sûr si P s'arrête ou tourne à l'infini ?</i> Turing a <b>prouvé que non</b> : un tel programme ne peut pas exister. Ce n'est pas une question de puissance de l'ordinateur, c'est une <b>impossibilité de principe</b>."
      }
    ],
    "formulaireTitre": "Mémo : paradigmes, mise au point & calculabilité",
    "formulaire": [
      [
        "Paradigme impératif",
        "suite d'instructions qui modifient l'état (variables, boucles, affectations)"
      ],
      [
        "Paradigme fonctionnel",
        "composition de fonctions sans effet de bord (map, filter, lambda, récursivité)"
      ],
      [
        "Paradigme objet (POO)",
        "objets = données (attributs) + traitements (méthodes), issus de classes"
      ],
      [
        "Programmation modulaire",
        "découper en fonctions / modules / bibliothèques réutilisables"
      ],
      [
        "<code>import</code>",
        "charger un module : <code>import math</code>, <code>from math import sqrt</code>"
      ],
      [
        "Erreur de syntaxe",
        "code mal écrit, refus avant exécution (<code>SyntaxError</code>)"
      ],
      [
        "Erreur d'exécution",
        "plante pendant l'exécution (<code>ZeroDivisionError</code>, <code>IndexError</code>…)"
      ],
      [
        "Erreur logique / sémantique",
        "s'exécute mais résultat faux (la plus difficile à voir)"
      ],
      [
        "<code>assert</code>",
        "vérifie une condition interne ; sinon <code>AssertionError</code>"
      ],
      [
        "<code>try / except</code>",
        "intercepter une exception pour éviter le plantage"
      ],
      [
        "Spécification / docstring",
        "rôle + préconditions + valeur renvoyée d'une fonction"
      ],
      [
        "Problème de l'arrêt",
        "indécidable : aucun programme ne peut décider en général si un programme s'arrête"
      ]
    ],
    "methodes": [
      {
        "t": "Reconnaître le paradigme d'un extrait de code",
        "etapes": [
          "Cherche des classes (<code>class</code>), des objets et des méthodes (<code>self</code>) : si oui, c'est de l'orienté objet.",
          "Cherche des affectations qui modifient des variables, des boucles for/while : signe du style impératif.",
          "Cherche des fonctions pures enchaînées sans effet de bord (<code>map</code>, <code>filter</code>, <code>lambda</code>, récursivité) : style fonctionnel.",
          "Souviens-toi qu'un même calcul peut s'écrire dans les trois styles, et que Python est multi-paradigme.",
          "Conclure par le trait dominant de l'extrait, pas par le langage utilisé."
        ]
      },
      {
        "t": "Mettre au point une fonction avec un jeu de tests",
        "etapes": [
          "Écris la spécification : rôle, préconditions, ce que la fonction renvoie (dans la docstring).",
          "Ajoute des assertions pour vérifier les préconditions sur les arguments.",
          "Prépare des cas de test avec résultat attendu, y compris les cas limites (0, liste vide, négatif).",
          "Traduis chaque cas en <code>assert fonction(entree) == attendu</code> et lance le programme.",
          "Si un assert échoue, lis le message, localise l'erreur (print intermédiaires) et corrige."
        ]
      },
      {
        "t": "Identifier le type d'une erreur",
        "etapes": [
          "Le code refuse de démarrer et affiche SyntaxError : c'est une erreur de syntaxe (parenthèse, deux-points, indentation).",
          "Le code démarre puis s'interrompt avec un message (Traceback) : c'est une erreur d'exécution (runtime).",
          "Le code s'exécute jusqu'au bout mais le résultat est faux : c'est une erreur logique / sémantique.",
          "Pour les erreurs d'exécution prévisibles, entoure le code d'un <code>try / except</code> ciblé.",
          "Pour les erreurs logiques, compare le résultat obtenu au résultat attendu via un jeu de tests."
        ]
      },
      {
        "t": "Choisir entre assert et try / except",
        "etapes": [
          "Demande-toi qui provoque l'erreur : un bug interne (programmeur) ou une entrée externe (utilisateur, fichier) ?",
          "Bug interne / précondition à garantir pendant le développement : utilise <code>assert</code>.",
          "Erreur prévisible côté utilisateur ou ressource (saisie, fichier absent) : utilise <code>try / except</code>.",
          "Cible le type d'exception attendu (<code>except ValueError</code>) plutôt qu'un except nu.",
          "Ne jamais utiliser une assertion pour valider une saisie utilisateur en production."
        ]
      }
    ],
    "annales": [
      {
        "y": 2025,
        "s": "Mise au point d'un programme : compléter des assertions, écrire un jeu de tests et identifier le type d'erreur",
        "loc": "Métropole"
      },
      {
        "y": 2024,
        "s": "Gestion des exceptions avec try / except et spécification d'une fonction (préconditions, docstring)",
        "loc": "Centres étrangers"
      },
      {
        "y": 2023,
        "s": "Question de cours sur le problème de l'arrêt et la notion de problème indécidable",
        "loc": "Amérique du Nord"
      }
    ],
    "piege": "Le piège majeur : croire que le <b>problème de l'arrêt</b> est seulement « très difficile ». Non : il est <b>indécidable</b>, c'est-à-dire qu'aucun programme ne pourra <b>jamais</b> le résoudre dans le cas général, quelle que soit la puissance de la machine — c'est une impossibilité prouvée. Deuxième piège : confondre <b>assert</b> et <b>try / except</b> — l'assertion vérifie une condition interne pendant le développement (et lève <code>AssertionError</code>), elle ne sert <b>pas</b> à gérer une erreur de saisie utilisateur. Troisième piège : mélanger les <b>types d'erreurs</b> — la syntaxe empêche le code de démarrer, l'exécution le fait planter en cours, la logique donne un résultat faux sans message. Quatrième piège : confondre les paradigmes (un code avec <code>class</code> et <code>self</code> est objet, pas fonctionnel).",
    "qcm": [
      {
        "q": "Quel extrait relève du paradigme orienté objet ?",
        "opts": [
          "for x in liste: total += x",
          "class Point: def __init__(self): ...",
          "resultat = map(f, liste)",
          "if n &gt; 0: print(n)"
        ],
        "ok": 1,
        "why": "La présence d'une classe (class) avec ses méthodes et self caractérise la programmation orientée objet."
      },
      {
        "q": "Qu'est-ce que la programmation modulaire ?",
        "opts": [
          "Tout écrire dans un seul gros fichier",
          "Découper le programme en fonctions et modules réutilisables",
          "Utiliser uniquement des variables globales",
          "Éviter les fonctions"
        ],
        "ok": 1,
        "why": "Programmer modulaire, c'est découper en fonctions/modules au rôle clair, réutilisables et testables séparément."
      },
      {
        "q": "Quelle instruction permet d'utiliser le module math ?",
        "opts": [
          "include math",
          "import math",
          "use math",
          "require math"
        ],
        "ok": 1,
        "why": "En Python, on charge un module avec import (ex. import math, ou from math import sqrt)."
      },
      {
        "q": "Un programme s'exécute entièrement mais affiche un résultat faux. De quel type d'erreur s'agit-il ?",
        "opts": [
          "Erreur de syntaxe",
          "Erreur d'exécution",
          "Erreur logique (sémantique)",
          "Erreur d'import"
        ],
        "ok": 2,
        "why": "Quand le code tourne sans planter mais donne un mauvais résultat, l'erreur est logique / sémantique."
      },
      {
        "q": "Que provoque une assertion dont la condition est fausse ?",
        "opts": [
          "Elle est ignorée",
          "Elle lève une AssertionError et arrête le programme",
          "Elle corrige automatiquement la valeur",
          "Elle affiche un avertissement et continue"
        ],
        "ok": 1,
        "why": "Si la condition d'un assert est fausse, Python lève une AssertionError et interrompt l'exécution."
      },
      {
        "q": "Quel est le rôle de la docstring d'une fonction ?",
        "opts": [
          "Accélérer l'exécution",
          "Décrire le rôle, les préconditions et la valeur renvoyée",
          "Gérer les exceptions",
          "Importer des modules"
        ],
        "ok": 1,
        "why": "La docstring contient la spécification : ce que fait la fonction, ses préconditions et ce qu'elle renvoie."
      },
      {
        "q": "Quelle structure permet d'intercepter une erreur d'exécution sans planter ?",
        "opts": [
          "if / else",
          "for / while",
          "try / except",
          "def / return"
        ],
        "ok": 2,
        "why": "try / except place le code à risque dans try et la réaction à l'erreur dans except."
      },
      {
        "q": "Que dit la thèse de Church-Turing ?",
        "opts": [
          "Tout programme finit par s'arrêter",
          "Tout ce qui est calculable l'est par une machine de Turing",
          "Python est plus puissant que le C",
          "Aucun problème n'est décidable"
        ],
        "ok": 1,
        "why": "La thèse de Church-Turing : ce qui est calculable l'est par une machine de Turing ; tous les langages usuels ont la même puissance."
      },
      {
        "q": "Le problème de l'arrêt est...",
        "opts": [
          "décidable mais très lent",
          "indécidable : aucun programme ne peut le résoudre en général",
          "résolu par les ordinateurs quantiques",
          "une erreur de syntaxe"
        ],
        "ok": 1,
        "why": "Turing a prouvé qu'aucun programme ne peut décider en général si un programme quelconque s'arrête : c'est indécidable."
      },
      {
        "q": "Quelle erreur empêche le programme de démarrer ?",
        "opts": [
          "Erreur logique",
          "Erreur d'exécution",
          "Erreur de syntaxe",
          "AssertionError"
        ],
        "ok": 2,
        "why": "Une erreur de syntaxe (SyntaxError) est détectée avant l'exécution : le code ne démarre même pas."
      },
      {
        "q": "Dans quel cas utiliser try / except plutôt qu'une assertion ?",
        "opts": [
          "Pour vérifier une précondition interne pendant le développement",
          "Pour gérer une saisie utilisateur potentiellement invalide",
          "Pour accélérer une boucle",
          "Pour définir une classe"
        ],
        "ok": 1,
        "why": "try / except gère les erreurs prévisibles côté utilisateur ou fichier ; l'assert sert au contrôle interne."
      },
      {
        "q": "Lequel de ces extraits relève du paradigme fonctionnel ?",
        "opts": [
          "s = 0 ; for x in t: s += x",
          "list(map(lambda x: x*x, t))",
          "class Pile: ...",
          "while True: ..."
        ],
        "ok": 1,
        "why": "map avec une fonction lambda, sans effet de bord, est caractéristique du style fonctionnel."
      }
    ],
    "flash": [
      {
        "front": "Paradigme impératif ?",
        "back": "Suite d'instructions qui modifient l'état (variables, boucles, affectations)."
      },
      {
        "front": "Paradigme fonctionnel ?",
        "back": "Composition de fonctions sans effet de bord (map, filter, lambda, récursivité)."
      },
      {
        "front": "Paradigme orienté objet ?",
        "back": "Objets regroupant données (attributs) et traitements (méthodes), définis par des classes."
      },
      {
        "front": "Programmation modulaire ?",
        "back": "Découper le programme en fonctions / modules / bibliothèques réutilisables."
      },
      {
        "front": "Comment importer un module en Python ?",
        "back": "import module, ou from module import fonction."
      },
      {
        "front": "Les trois types d'erreurs ?",
        "back": "Syntaxe (refus avant exécution), exécution (plante en cours), logique (résultat faux)."
      },
      {
        "front": "À quoi sert assert ?",
        "back": "Vérifier une condition interne ; sinon AssertionError. Pas pour gérer une saisie utilisateur."
      },
      {
        "front": "À quoi sert try / except ?",
        "back": "Intercepter une exception (erreur d'exécution) pour éviter que le programme plante."
      },
      {
        "front": "Qu'est-ce que la spécification d'une fonction ?",
        "back": "Son rôle, ses préconditions et sa valeur renvoyée, écrits dans la docstring."
      },
      {
        "front": "Qu'est-ce qu'un algorithme ?",
        "back": "Une suite finie et non ambiguë d'instructions résolvant un problème en un nombre fini d'étapes."
      },
      {
        "front": "Que dit la thèse de Church-Turing ?",
        "back": "Tout ce qui est calculable l'est par une machine de Turing."
      },
      {
        "front": "Le problème de l'arrêt est-il décidable ?",
        "back": "Non : il est indécidable. Aucun programme ne peut décider en général si un programme s'arrête."
      }
    ],
    "vraifaux": [
      {
        "q": "Python permet de programmer dans plusieurs paradigmes (impératif, fonctionnel, objet).",
        "v": true,
        "why": "Python est multi-paradigme : on peut écrire un même calcul dans les trois styles."
      },
      {
        "q": "Une erreur de syntaxe empêche le programme de démarrer.",
        "v": true,
        "why": "Le SyntaxError est détecté avant l'exécution : le code ne se lance pas."
      },
      {
        "q": "Une erreur logique provoque toujours un message d'erreur (Traceback).",
        "v": false,
        "why": "Non : le programme s'exécute sans planter, il donne juste un résultat faux. C'est ce qui la rend difficile à voir."
      },
      {
        "q": "Une assertion sert à gérer proprement une saisie utilisateur incorrecte.",
        "v": false,
        "why": "Faux : l'assertion vérifie une condition interne (précondition). Pour la saisie utilisateur, on utilise try / except."
      },
      {
        "q": "try / except permet d'éviter qu'une exception fasse planter le programme.",
        "v": true,
        "why": "Le bloc except intercepte l'exception levée dans try et permet de réagir au lieu de planter."
      },
      {
        "q": "Le problème de l'arrêt deviendra décidable avec des ordinateurs plus puissants.",
        "v": false,
        "why": "Faux : c'est une impossibilité de principe prouvée par Turing, indépendante de la puissance de la machine."
      },
      {
        "q": "La thèse de Church-Turing affirme que tous les langages de programmation usuels ont la même puissance de calcul.",
        "v": true,
        "why": "Ils sont tous Turing-complets : ce qui est calculable l'est dans n'importe lequel d'entre eux."
      },
      {
        "q": "La docstring d'une fonction décrit comment elle est implémentée ligne par ligne.",
        "v": false,
        "why": "La spécification (docstring) dit ce que fait la fonction (rôle, préconditions, valeur renvoyée), pas le détail du code."
      },
      {
        "q": "Découper un programme en modules le rend plus lisible et réutilisable.",
        "v": true,
        "why": "C'est tout l'intérêt de la programmation modulaire : lisibilité, réutilisation, tests indépendants."
      },
      {
        "q": "Une division par zéro provoque une erreur d'exécution, pas une erreur de syntaxe.",
        "v": true,
        "why": "Le code est syntaxiquement correct ; il plante seulement pendant l'exécution (ZeroDivisionError)."
      }
    ],
    "qmethode": [
      {
        "q": "Tu veux garantir qu'une fonction n'est jamais appelée avec une liste vide pendant le développement. Quel outil ?",
        "opts": [
          "Une assertion sur len(liste) &gt; 0",
          "Un try / except autour de l'appel",
          "Une boucle while",
          "Un import"
        ],
        "ok": 0,
        "why": "Garantir une précondition interne pendant le développement, c'est exactement le rôle d'un assert."
      },
      {
        "q": "L'utilisateur peut taper n'importe quoi quand on lui demande un entier. Comment éviter le plantage ?",
        "opts": [
          "Entourer int(input(...)) d'un try / except ValueError",
          "Mettre un assert",
          "Ajouter un commentaire",
          "Augmenter la limite de récursion"
        ],
        "ok": 0,
        "why": "Une saisie utilisateur invalide est une erreur prévisible côté utilisateur : on la gère avec try / except."
      },
      {
        "q": "On te demande si un programme générique peut décider, pour tout programme, s'il s'arrête. Que réponds-tu ?",
        "opts": [
          "C'est impossible : le problème de l'arrêt est indécidable",
          "Oui, avec assez de mémoire",
          "Oui, en quelques secondes",
          "Seulement en langage fonctionnel"
        ],
        "ok": 0,
        "why": "Le problème de l'arrêt est indécidable : aucun programme ne peut le résoudre dans le cas général (preuve de Turing)."
      },
      {
        "q": "Ton code s'exécute sans message d'erreur mais le résultat est faux. Que fais-tu en premier ?",
        "opts": [
          "Comparer le résultat obtenu à l'attendu via un jeu de tests, puis traquer l'erreur logique",
          "Réinstaller Python",
          "Ajouter un try / except",
          "Changer d'ordinateur"
        ],
        "ok": 0,
        "why": "Un résultat faux sans plantage est une erreur logique : on la localise avec un jeu de tests et des print intermédiaires."
      },
      {
        "q": "Tu veux réutiliser une fonction écrite dans ton fichier outils.py depuis un autre programme. Comment ?",
        "opts": [
          "import outils puis outils.ma_fonction()",
          "copier-coller le code à chaque fois",
          "renommer le fichier en .txt",
          "utiliser un assert"
        ],
        "ok": 0,
        "why": "On importe son propre module avec import outils, puis on appelle outils.ma_fonction() : c'est la programmation modulaire."
      },
      {
        "q": "Tu dois documenter ce que fait une fonction et ce qu'elle exige de ses arguments. Où l'écris-tu ?",
        "opts": [
          "Dans la docstring (spécification : rôle, préconditions, valeur renvoyée)",
          "Dans un except",
          "Dans un fichier image",
          "Nulle part, c'est inutile"
        ],
        "ok": 0,
        "why": "La spécification d'une fonction s'écrit dans sa docstring : rôle, préconditions et valeur renvoyée."
      },
      {
        "q": "On te montre du code avec class, __init__ et self. Quel paradigme reconnais-tu ?",
        "opts": [
          "Orienté objet",
          "Fonctionnel pur",
          "Aucun, c'est de l'assembleur",
          "Impératif uniquement"
        ],
        "ok": 0,
        "why": "class, __init__ et self sont les marqueurs de la programmation orientée objet."
      }
    ]
  }
];
