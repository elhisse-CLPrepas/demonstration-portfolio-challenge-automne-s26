# Livraison locale — Démonstration réelle S26

21 décembre 2026 · LN-IA · Validation du pilote en attente.

## Trois fichiers de pilotage

- `public/pilotage-demonstration/INSTRUCTIONS-PRODUCTION-S26.md`
- `public/pilotage-demonstration/PROMPT-MAITRE-PRODUCTION-S26.md`
- `public/pilotage-demonstration/AGENTS.md`

Ils sont lisibles, copiables et téléchargeables dans la rubrique Démonstration de l’atelier. Leurs copies sont incluses dans la présentation autonome.

## Production concrète

Projet autonome : `demonstration-portfolio-s26/`. Six livrables Markdown : portfolio V1, Preuve 26, conducteur, matrice consolidée, journal et rapport qualité. Le portfolio possède neuf parties et un index unique des dix preuves réelles P01–P10.

La présentation autonome adopte les onze rubriques LN-IA, le logo, les polices locales et l’affiche fournie. Le lecteur Markdown est chargé à la demande. Les sources historiques sont affichées comme texte, sans exécuter leur contenu. Un constructeur de paragraphe permet la reformulation locale et l’export Markdown, sans envoi de données.

La copie `public/portfolio-s26/` est autonome et vérifiée par manifeste. Le lien en grand, le cadre intégré et le retour vers S26 sont fonctionnels. L’ancienne démonstration S25 est conservée dans un panneau complémentaire.

## Accès locaux

- Atelier : http://127.0.0.1:4260/#demonstration
- Démonstration intégrée en grand : http://127.0.0.1:4260/portfolio-s26/index.html?integre=1
- Présentation autonome : http://127.0.0.1:4262/
- Lanceur autonome : `demonstration-portfolio-s26/Lancer-Demonstration-S26.cmd`

Les serveurs locaux doivent rester ouverts pendant la consultation. Les deux lanceurs peuvent les redémarrer après leur arrêt.

## Contrôles exécutés

- Build et vérification autonomes : dix preuves, neuf parties, onze rubriques, 35 fichiers sources S25 intacts et 64 liens Markdown locaux.
- Build réussi sous le préfixe `/demonstration-portfolio-challenge-automne-s26/`, puis reconstruction avec base relative pour l’intégration locale.
- Recette de démonstration : 63 contrôles conformes, dont trois documents complets, téléchargements, copie traitée, sources, fermeture clavier et restitution du focus, modification et export du paragraphe, projection, mobile et aller/retour S26.
- Recette de l’atelier complet après intégration : 62 contrôles conformes, sans exception JavaScript ni ressource locale en erreur.
- Captures accueil bureau, mobile, portfolio et mise en avant dans l’atelier inspectées.
- Installation npm du projet autonome : zéro vulnérabilité signalée.

Mesures : `rapports/recette-demo-s26.json`, `rapports/recette-local.json` et rapport inclus dans le projet autonome.

## Dépôt et publication

Le dépôt local de démonstration est isolé du dépôt de l’atelier. Les dépendances, dist, caches et captures en sont exclus. Le dossier autonome est ignoré dans le dépôt parent pour éviter un dépôt imbriqué accidentel.

Le nom de dépôt distant est proposé dans les instructions. Le workflow GitHub Pages est préparé à déclenchement manuel ; il n’est pas exécuté. Les métadonnées noindex et robots Disallow identifient cette édition comme brouillon local. Leur passage en mode public fait partie de la préparation après accord.

Aucun dépôt distant, remote, push ou déploiement n’est créé pour cette production. Le site S26 déjà publié n’est pas modifié par les changements locaux.

## Limites et décision attendue

Les pièces sources S25 sont des copies datées, pas une nouvelle recette des anciens sites. Aucun appareil physique ni lecteur d’écran testé ; aucun résultat individuel ou d’animation présumé. Le détail des contributions historiques reste soumis aux sources et à la revue du pilote.

Statut proposé : VERSION LOCALE CONTRÔLÉE — À VALIDER. Le pilote doit relire la synthèse et confirmer les corrections ou la validation ; la publication nécessite ensuite son accord explicite.
