# Démonstration réelle S26 — Portfolio professionnel

**Contenu pédagogique validé par le pilote le 25 décembre 2026 · LN-IA**

## Validation du contenu reçue

Le Prof. Abderrahman El Hisse a explicitement validé le contenu de la démonstration réelle S26 et demandé d’inscrire cette décision dans le README, puis de poursuivre la mise à jour des autres fichiers du dossier.

| Repère | Décision ou état |
|---|---|
| Séance S26 | 21 décembre 2026 |
| Validation initiale du README | Reçue le 21 décembre 2026 |
| Publication GitHub Pages | Autorisée et réalisée ; workflows manuels |
| Validation pédagogique du contenu | **VALIDÉE le 25 décembre 2026** |
| Origine de la décision | Instruction explicite du pilote dans la conversation |
| Fuseau de référence | Africa/Casablanca |

La décision porte sur le récit du dispositif, les neuf parties du portfolio, la présentation des dix preuves P01–P10 et de leurs limites, la méthode IA/humain, le conducteur et la Preuve 26. Elle ne certifie aucun acquis individuel et ne déclare pas une séance animée ni un appareil physique testé.

Lire la [décision détaillée et son périmètre](public/documents/09-validation-contenu-s26.md). Le statut est défini dans [src/validation.js](src/validation.js), repris par les générateurs, les contrôles et l’interface. Il ne revient pas à « en attente » lors d’une compilation.

## Présentation et livrables

Cette démonstration reprend le corpus réel S25 pour construire un portfolio en neuf parties, une Preuve 26, un index unique P01–P10 et une matrice consolidée. L’interface suit les onze rubriques LN-IA, avec Vite, logo, polices locales et lecteur de documents accessible.

- [Portfolio professionnel V1](public/documents/01-portfolio-professionnel-v1.md).
- [Preuve 26](public/documents/02-preuve-26.md), [conducteur](public/documents/03-conducteur-seance.md) et [matrice](public/documents/04-matrice-competences-preuves.md).
- [Journal de suivi](public/documents/05-journal-suivi.md), [rapport qualité](public/documents/06-rapport-qualite.md) et [fiche de décision du pilote](public/documents/07-fiche-relecture-pilote.md).
- [Rapport de première publication](public/documents/08-publication-github-pages.md) et [validation actuelle](public/documents/09-validation-contenu-s26.md).

## Consulter et contrôler en local

Node.js 24 ou supérieur requis. Double-cliquer sur `Lancer-Demonstration-S26.cmd`, ou exécuter depuis ce dossier :

```powershell
npm ci
npm run check
npm start
```

Présentation : http://127.0.0.1:4262/ . Retour vers l’atelier local : http://127.0.0.1:4260/#demonstration . Laisser le serveur ouvert ; Ctrl+C pour l’arrêter.

Les fichiers de pilotage sont dans `public/pilotage/`, les livrables dans `public/documents/` et les sources historiques dans `public/sources-s25/` avec leur manifeste.

Pour rejouer la recette navigateur sur le serveur local actif :

```powershell
npx playwright install chromium
npm run recette:pages -- http://127.0.0.1:4262/ validation-locale
```

Les captures et mesures actuelles vont dans `rapports/`, exclu de Git. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` permet de choisir un navigateur installé. Recompiler ensuite actualise le rapport qualité à partir de cette recette, sans modifier les rapports historiques.

## Navigation et intégration à S26

- [Démonstration publique](https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/).
- [Présentation S26](https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/#demonstration).
- [Carnet des dix questions](https://elhisse-clprepas.github.io/synthese-construction-portfolio-professionnel-S26/).

Depuis la racine de l’atelier parent :

```powershell
npm --prefix demonstration-portfolio-s26 run check
node scripts/synchroniser-portfolio-s26.mjs
npm run check
```

La copie `public/portfolio-s26/` utilise une base relative. Le paramètre fixe `?integre=1` active le retour `../#demonstration` sans accepter de destination arbitraire. La décision de validation accompagne cette copie.

## Historique, affiches et limites

La première publication du 21 décembre 2026 et ses 79 contrôles restent documentées dans le rapport 08 et ses mesures datées. Leur mention « validation en attente » décrit la situation de cette date ; le statut actuel est la décision du 25 décembre, dans le document 09.

Les onze affiches illustrées sont des synthèses historiques locales, distinctes des documents actualisés. Leurs images et les sources ayant servi à leur création sont conservées, avec empreintes et dates. La galerie indique le statut actuel séparément : les anciens textes intégrés aux images ne sont pas réécrits comme s’ils avaient été créés après validation. La validation du contenu ne vaut pas approbation individuelle de chaque illustration.

Aucun acquis individuel, résultat d’animation, test sur appareil physique ou test de lecteur d’écran n’est déduit de la validation. Les recettes P08/P09 ne sont pas rejouées par cette seule décision.

## Versionnement et publication

Dépôt autonome : [elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26](https://github.com/elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26). Le dépôt de l’atelier parent et ses fichiers non suivis restent indépendants.

Source locale : SHA-256 ; copie GitHub : SHA-1. Après les contrôles et un commit propre :

```powershell
powershell -ExecutionPolicy Bypass -File scripts/publier-github.ps1
```

Le script convertit l’historique dans un dépôt nu exclu de Git, vérifie l’identité des contenus, pousse sans force et contrôle la référence distante. Les identifiants diffèrent entre formats. Le workflow Pages reste à déclenchement manuel sur `main`, après le push. Rejouer ensuite `npm run recette:pages` sur l’URL publique.

Le build public utilise `/demonstration-portfolio-challenge-automne-s26/`. Les métadonnées, le sitemap et robots.txt sont publics. Les prochaines révisions techniques restent à contrôler même après validation du contenu.

## Suite du travail

Préparer S27 : une production à démontrer, un avant/après, trois messages essentiels et une prochaine étape réaliste. Conserver le journal et les décisions lors des corrections futures. Ne pas déduire de cette validation que chaque participant est prêt pour la finale.

## Ressources et droits

Logo et affiche LN-IA fournis par le pilote ; polices Inter et Barlow Condensed avec licences OFL locales. Les extraits S25 conservent leurs références et limites. Aucun accès aux dossiers privés du Challenge n’est nécessaire pour consulter cette présentation.
