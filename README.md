# Démonstration réelle S26 — Portfolio professionnel

Version locale à valider · 21 décembre 2026 · LN-IA.

La démonstration reprend le corpus réel S25 pour construire un portfolio en neuf parties, une Preuve 26, un index unique P01–P10 et une matrice consolidée. L’interface suit les onze rubriques normalisées LN-IA et utilise Vite 8.4.5, des ressources locales et un lecteur de documents chargé à la demande.

## Consulter

Node.js 24 requis. Double-cliquer sur `Lancer-Demonstration-S26.cmd`, ou exécuter :

```powershell
npm ci
npm run check
npm start
```

Présentation locale : http://127.0.0.1:4262. Le retour vers l’atelier local utilise http://127.0.0.1:4260/#demonstration. Garder la console du serveur ouverte ; Ctrl+C pour l’arrêter.

Les trois fichiers de pilotage sont dans `public/pilotage/`. Le portfolio et les autres livrables sont dans `public/documents/`. Les copies sources S25 sont dans `public/sources-s25/`, avec leur manifeste et leurs dates.

## Intégration dans S26

Depuis la racine de l’atelier parent :

```powershell
npm --prefix demonstration-portfolio-s26 run check
node scripts/synchroniser-portfolio-s26.mjs
npm run check
```

La copie générée dans `public/portfolio-s26/` utilise une base relative. Le paramètre fixe `?integre=1` active le lien de retour vers `../#demonstration`. Il ne permet pas de choisir une destination arbitraire. La présentation fonctionne dans le cadre S26 ou en grand.

## Dépôt local et publication préparée

Dépôt proposé : `elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26`. Aucun dépôt distant, push ou publication n’est exécuté avant l’accord explicite du pilote. Le dépôt Git local est autonome ; node_modules, dist, caches et captures en sont exclus.

Le workflow Pages est préparé à déclenchement manuel uniquement. Après validation : confirmer le nom du dépôt et le format Git demandé par le serveur, configurer le remote, pousser sans force, activer Pages, adapter les métadonnées publiques et retirer noindex/Disallow si l’indexation est autorisée, puis lancer le workflow. La base prévue est `/demonstration-portfolio-challenge-automne-s26/`. Tester l’URL publique et le retour vers le site S26 avant de déclarer la publication terminée.

Le code source est local ; la publication ne constitue pas une validation pédagogique ni une certification individuelle. Les recettes historiques P08/P09 restent distinctes des contrôles actuels.

## Ressources et droits

Logo et affiche LN-IA fournis par le pilote. Polices Inter et Barlow Condensed avec licences OFL conservées dans `src/fonts/`. Les extraits S25 gardent leurs références et limites. Aucun accès aux fichiers privés du Challenge n’est nécessaire pour consulter cette présentation.

## Versionnement distant autorisé

Le 21 décembre 2026, le pilote a demandé le commit local propre puis le versionnement distant de cette démonstration. Destination retenue : [elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26](https://github.com/elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26).

Cette autorisation porte sur le dépôt et ses sources. La validation pédagogique reste en attente ; le workflow Pages conserve son déclenchement manuel. Les métadonnées de brouillon et les limitations d’indexation sont conservées jusqu’à la décision de publication du site.

Le dépôt de l’atelier parent et ses fichiers non suivis sont indépendants de ce versionnement.

### Pousser depuis ce dépôt Windows

Le dépôt source local est SHA-256. Le serveur GitHub de ce dépôt exige SHA-1 ; le push direct est incompatible. Utiliser :

```powershell
powershell -ExecutionPolicy Bypass -File scripts/publier-github.ps1
```

Ce script exige un dépôt propre, convertit l’historique de `main` dans un dépôt nu SHA-1 exclu de Git, puis pousse sans force et vérifie la référence distante. Les identifiants de commits diffèrent entre les deux formats ; le contenu des fichiers et la succession des commits sont conservés. Le script ne déclenche pas le workflow Pages manuel.

## Publication GitHub Pages

Publication autorisée par le pilote le 21 décembre 2026. Adresse prévue : https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/

Pages utilise GitHub Actions ; lancer manuellement le workflow pages.yml depuis main après les contrôles et le push via scripts/publier-github.ps1. La base Vite est /demonstration-portfolio-challenge-automne-s26/. Les métadonnées publiques, le sitemap et robots.txt sont inclus. La validation pédagogique du portfolio V1 reste distincte de la mise en ligne.

## Site en ligne et recette reproductible

La première publication du 21 décembre 2026 a réussi : [ouvrir la démonstration](https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/).

Lire le [rapport de publication et ses limites](public/documents/08-publication-github-pages.md). La première recette publique comprend 79 contrôles conformes ; ses mesures datées sont conservées. La validation pédagogique globale reste en attente.

Pour refaire la recette navigateur depuis ce dépôt autonome :

```powershell
npm ci
npx playwright install chromium
npm run recette:pages
```

Playwright est fixé dans les dépendances de développement. Pour réutiliser un navigateur déjà installé, définir PLAYWRIGHT_CHROMIUM_EXECUTABLE avec son chemin. Les captures et rapports de nouvelle exécution sont écrits dans rapports/ et exclus de Git. Le script accepte une URL et un libellé de rapport en arguments.

Pour publier une révision contrôlée : commit propre, scripts/publier-github.ps1, puis déclenchement manuel de pages.yml sur main. Rejouer ensuite la recette publique.
