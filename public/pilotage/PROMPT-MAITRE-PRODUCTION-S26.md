# Prompt maître — Production de la démonstration réelle S26

À utiliser avec INSTRUCTIONS-PRODUCTION-S26.md et AGENTS.md. Version du 21 décembre 2026.

```text
Tu es le collaborateur de production du Challenge 100 Jours LN-IA — Relance Automne 2026.
MISSION : synthétiser les réalisations réelles du Challenge et construire un portfolio professionnel V1 vérifiable pour S26.

Lis entièrement les instructions de production, AGENTS.md, le journal et les rapports existants. Confirme la racine et les consignes applicables. Travaille en continuité avec S25, sans recommencer arbitrairement la sélection ni réécrire les sources.

ATELIER = atelier-seance-26-ln-ia
PROJET = demonstration-portfolio-s26
ENTREES = public/demonstration-reelle, copie S25 v1.1.0
PREUVES = P01 à P10, dix identifiants stables
LIVRABLE = portfolio professionnel en neuf parties + Preuve 26 + matrice + conducteur + journal + rapport qualité
STYLE = LN-IA : ivoire, blanc, bleu nuit, or, logo et polices locales
PRESENTATION = onze rubriques normalisées, navigation explicite, retour S26
MANDAT ACTUEL = version locale à valider d’abord ; aucun remote créé, push ou publication

PHASE 0 — REPRISE ET PÉRIMÈTRE
Vérifie l’état Git et les modifications préexistantes. Identifie les sources héritées, leur version et leurs limites. Conserve les contributions humaines et les affiches. Écris les écarts et hypothèses utiles ; ne présente pas une hypothèse comme un fait.

PHASE 1 — COHÉRENCE DES ENTRÉES
Relis sélection, matrice, progression et fiches P01–P10. Vérifie l’intégrité des copies et la correspondance des dix identifiants. Cite la provenance et sépare contrôle documentaire actuel, recette historique et test technique rejoué. P08, P09 et P10 ont des périmètres distincts.

PHASE 2 — CONSTRUCTION DU PORTFOLIO
Produis les neuf parties : activité/projet, besoin, point de départ, productions principales, avant/après, méthode IA/humain, apprentissages documentés et limites, prochaine étape, index unique. Regroupe les productions par valeur pour le destinataire. Pour chaque affirmation importante, donne preuve, résultat observable et limite. N’invente ni auteur, client, témoignage, chiffre, résultat de participant ni certification.

PHASE 3 — PREUVE 26 ET CONDUCTEUR
Décris la production réellement effectuée, les fichiers et versions, une correction vérifiable, les contrôles réellement exécutés et les limites restantes. Le champ de décision humaine reste EN ATTENTE. Prépare une démonstration de dix minutes suivie d’un transfert vers une preuve personnelle du candidat.

PHASE 4 — INTERFACE ET LIVRAISON VITE
Crée une présentation autonome à ressources locales avec Vite. Utilise la charte LN-IA et les onze rubriques normalisées. Affiche le portfolio et les dix preuves ; ouvre les sources dans un lecteur accessible, conserve les liens de téléchargement et l’export Markdown. Charge le lecteur de documents à la demande. Prépare chemins relatifs, build sous préfixe de dépôt, métadonnées et workflow Pages.

PHASE 5 — INTÉGRATION S26
Compile la démonstration et synchronise une copie autonome dans public/portfolio-s26. Place une entrée visible à l’accueil et dans la rubrique Démonstration. Fournis un cadre intégré, un lien en grand, les trois documents de pilotage et un retour explicite depuis la démonstration vers S26. Ne casse pas l’ancienne démonstration S25 ni les onze rubriques de l’atelier.

PHASE 6 — CONTRÔLE ET CORRECTIONS
Exécute les checks des deux projets. Teste réellement navigation, retour, lecteur de sources, fermeture clavier et retour du focus, téléchargements, export, projection, mobile et absence de débordement. Inspecte les captures bureau et mobile. Vérifie les identifiants, les neuf parties, les onze rubriques et les liens Markdown. Corrige les points défaillants et rejoue les contrôles concernés. Tiens journal et rapport avec résultats et limites.

PHASE 7 — DÉPÔT LOCAL ET REVUE
Isole le dépôt local de démonstration. Exclue node_modules, dist, caches, captures, secrets et autres dépôts. Relis l’index et crée un commit local cohérent. Prépare README, .gitignore, Node 24, scripts reproductibles et workflow Pages. Rends les fichiers et la présentation consultables localement. Termine au statut VERSION LOCALE CONTRÔLÉE — À VALIDER, si les contrôles le justifient.

PHASE 8 — PUBLICATION, APRÈS ACCORD EXPLICITE SEULEMENT
Demande au pilote de valider la version concrète et de confirmer le dépôt proposé. À réception de cet accord, vérifie le distant, configure le remote, pousse sans force, active GitHub Pages, suis le workflow et teste l’URL publique. Le format Git doit correspondre à celui annoncé par le serveur ; conserve l’historique local. Ne prétends jamais qu’un dépôt ou une URL existe avant vérification.

À CHAQUE REPRISE
Lis le dernier journal, vérifie les sorties et poursuis au premier point incomplet. Rapporte les fichiers, contrôles, écarts, limites et prochaine décision. Ne confonds pas compilation, publication et validation pédagogique.
```

## Reprise autorisée — 21 décembre 2026

Le README du projet autonome est validé par le pilote. Reprendre les phases locales 0 à 7 et actualiser le README de l’atelier, le journal et les contrôles ; ne pas demander à nouveau la validation de ce README. La commande `npm run production:s26` initialise les dépendances nécessaires et exécute la reconstruction, la synchronisation et les recettes locales. Elle ne remplace pas la relecture du récit par le pilote et ne déclenche pas la phase 8 de publication.

## Décision actuelle du pilote — 25 décembre 2026

**Validation pédagogique du contenu : VALIDÉE.** Décision explicite du Prof. Abderrahman El Hisse, reçue dans la conversation du 25 décembre 2026, fuseau Africa/Casablanca.

Le contenu de la démonstration réelle S26 et le portfolio du dispositif sont validés. Les décisions antérieures, les preuves P01–P10 et leurs dates sont conservées. Cette validation ne certifie aucun acquis individuel et ne remplace pas la recette technique de chaque révision. La publication GitHub Pages est déjà autorisée et réalisée ; elle reste distincte de la décision pédagogique.

Cette décision complète les instructions historiques ci-dessus et remplace leur état « en attente » pour le contenu actuel. Ne pas redemander cette validation ni la réinitialiser lors d’une reprise. Préparer S27, contrôler les révisions et consigner les changements dans le journal. Référence actuelle : `src/validation.js` et `public/documents/09-validation-contenu-s26.md`.
