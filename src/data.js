import { validationS26 } from './validation.js'
export const project = {
  title:'Synthétiser et construire le portfolio professionnel',
  subtitle:'Le cas réel du Challenge 100 Jours LN-IA — Automne 2026',
  date:'21 décembre 2026', status:`Contenu du portfolio V1 validé le ${validationS26.dateLabel}`,
  proposedRepo:'demonstration-portfolio-challenge-automne-s26',
  workshop:'https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/#demonstration',
}
export const proofs = [
  ['P01','M01','Un atelier de départ structuré','Concevoir un parcours de formation','Le support organise la leçon, les prompts, les modèles et la conservation des réponses.','La présence du support ne mesure pas les acquis des participants.'],
  ['P02','M02','Un audit qui distingue build et publication','Qualifier un résultat technique','Le rapport constate une compilation réussie et un échec Pages.','Rapport du 10 octobre 2026 ; aucun état public actuel ne se déduit de ce constat historique.'],
  ['P03','M03','Des supports harmonisés pour l’automne','Adapter et contrôler les supports','Le rapport documente les affiches, les versions et leur harmonisation au cycle Automne.','Les résultats historiques restent datés ; les tests non rejoués restent signalés.'],
  ['P04','M04','Un bilan de contrôle à mi-parcours','Conserver une recette et ses limites','Le bilan S15 réunit manifeste, ressources et contrôles du pack.','Aucun pourcentage de réussite ni niveau de maîtrise ne se déduit du jalon.'],
  ['P05','M05','Une synchronisation traçable entre ateliers','Organiser les sources et les versions','La trace décrit copies, sauvegardes et séparation des dépôts S17 et S18.','La synchronisation ne prouve pas une réalisation personnelle des participants.'],
  ['P06','M06','Une recette d’atelier documentée','Vérifier un support avant animation','Le rapport S24 distingue le contrôle de build et la vérification visuelle restante.','Les personnages fictifs des exercices ne sont pas utilisés comme preuves réelles.'],
  ['P07','M07','Une identité visuelle corrigée dans Git','Montrer une correction réelle et versionnée','Deux états Git et leur diff documentent le retour à une palette claire LN-IA.','Le diff établit un changement de code, sans mesurer les apprentissages.'],
  ['P08','M05','Une PWA publiée avec une recette traçable','Livrer une application progressive','Les sources incluent manifeste, worker et recette Pages du 30 novembre ; une recette distincte du 18 décembre documente le hors connexion en navigateur isolé.','Installation système et mise à jour d’une installation existante non testées dans ces pièces.'],
  ['P09','M05','Un bouton de mise à jour PWA corrigé','Corriger un comportement et conserver les états Git','Le diff ajoute un contrôleur actif à la condition d’affichage et masque le bouton dans le cas contraire.','Le test Edge du 2 décembre est historique ; les deux versions publiques ne sont pas rejouées ici.'],
  ['P10','M06','Un dépôt Git–GitHub S23 synchronisé','Isoler un projet et synchroniser sans forcer','La trace documente le dépôt autonome, la relecture de l’index et le push normal.','La pièce ne revendique aucune publication Pages du dépôt S23.'],
].map(([id,module,title,skill,result,limit])=>({id,module,title,skill,result,limit,path:`sources-s25/preuves/${id}.md`}))
export const parts = [
  {title:'Mon activité ou mon projet',text:'Le projet présenté est la conception, la production et la maintenance du Challenge 100 Jours LN-IA — Relance Automne 2026, sous le pilotage du Prof. Abderrahman El Hisse. Ce portfolio décrit le dispositif réellement produit, et non le parcours individuel supposé d’un participant.',refs:['P01','P03']},
  {title:'Le besoin traité',text:'Les participants et le formateur ont besoin d’ateliers cohérents, de ressources utilisables et d’une méthode pour conserver les preuves, contrôler les résultats et expliquer une progression professionnelle.',refs:['P01','P04','P06']},
  {title:'Mon point de départ',text:'Les productions et leurs rapports sont répartis dans les dossiers du Challenge. La reprise S25 a constitué une sélection et une matrice. S26 transforme ce corpus en un récit accessible avec un index unique ; elle ne recommence pas la sélection sans motif.',refs:['P05','P10']},
  {title:'Mes productions principales',text:'Trois ensembles structurent la valeur du dispositif : concevoir et adapter les supports (P01, P03) ; contrôler et documenter les livraisons (P02, P04, P06, P08) ; organiser les versions et rendre les corrections traçables (P05, P07, P09, P10). Chaque fiche précise le résultat observable et sa limite.',refs:['P01','P02','P03','P04','P05','P06','P07','P08','P09','P10']},
  {title:'Une progression avant/après',text:'Pour la palette S25, le fichier src/styles.css est conservé aux commits 0bf2b15 et 04fe206. Le diff montre le passage d’un fond sombre à la palette claire LN-IA. P09 ajoute un autre exemple, comportemental : le bouton de mise à jour exige un worker en attente et un contrôleur actif. Ces corrections documentent le code ; elles ne mesurent pas un gain d’apprentissage.',refs:['P07','P09']},
  {title:'Ma méthode de travail avec l’IA',text:'Le pilote définit le besoin et décide de l’usage pédagogique. L’assistant examine le corpus disponible, propose la synthèse et prépare les fichiers et le code. Les contrôles techniques rendent le résultat inspectable. Les contributions détaillées aux réalisations historiques restent celles que leurs sources permettent d’établir ; elles ne sont pas déduites du seul propriétaire Git.',refs:['P02','P06','P10']},
  {title:'Ce que les réalisations documentent',text:'Les pièces documentent la conception d’ateliers, l’organisation des versions, la qualification des résultats et la correction de supports. Pour affirmer « je sais refaire », chaque candidat doit expliquer puis reproduire une action sur ses propres productions. Cette démonstration ne certifie aucun acquis individuel.',refs:['P01','P02','P05','P07']},
  {title:'Ma prochaine étape professionnelle',text:'À la suite de la validation du contenu reçue le 25 décembre 2026, préparer pour S27 une production à démontrer, un avant/après et trois messages essentiels. Appliquer la méthode à des preuves personnelles et consigner toute correction ultérieure. Aucune observation d’animation ou de participant n’est inventée.',refs:['P07','P09']},
  {title:'Index unique de mes preuves',text:'Dix preuves couvrent les Modules 01 à 07. L’index ci-dessous relie chaque identifiant à sa compétence, à sa source incluse et à sa limite. Les références historiques des fiches conservent leurs dates.',refs:proofs.map(p=>p.id)},
]
export const rubrics = [
 ['accueil','Accueil','Comprendre le passage de la sélection S25 au récit S26.','Un portfolio réel et son périmètre explicite.'],
 ['livrables','Livrables','Ouvrir le portfolio V1 et la Preuve 26.','Deux livrables consultables et téléchargeables.'],
 ['prerequis','Prérequis','Vérifier les dix preuves et la matrice héritées.','Un corpus identifié, préservé et accessible.'],
 ['methode','Méthode','Parcourir les neuf parties et la chaîne de preuve.','Un récit organisé par valeur pour son destinataire.'],
 ['demonstration','Démonstration','Transformer P07 en un paragraphe professionnel.','Une proposition traçable, avec résultat et limite.'],
 ['atelier','Atelier pratique','Appliquer la méthode à une preuve personnelle.','Un premier bloc relu avant de poursuivre.'],
 ['prompt-maitre','Prompt maître','Lire les trois fichiers de pilotage.','Un cadre de production et de contrôle explicite.'],
 ['controle','Contrôle qualité','Examiner les sources et les limites de validation.','Une décision humaine distincte des contrôles techniques.'],
 ['exemple','Exemple','Lire le portfolio complet et son index unique.','Neuf parties reliées aux dix preuves.'],
 ['preparation-s27','Préparation de S27','Choisir une production, un avant/après et trois messages.','Une base de pitch à préparer pour le 25 décembre.'],
 ['ressources','Ressources','Retrouver les documents et revenir à S26.','Des accès locaux cohérents et une publication préparée.'],
].map(([id,label,action,outcome])=>({id,label,action,outcome}))
export const pilotFiles=[['INSTRUCTIONS-PRODUCTION-S26.md','Instructions de séance et de production'],['PROMPT-MAITRE-PRODUCTION-S26.md','Prompt maître de production'],['AGENTS.md','Agent de suivi et de contrôle qualité']]

export const productionCases = [
 {id:'supports',title:'Concevoir un parcours et harmoniser ses supports',refs:['P01','P03'],facts:[
 ['Besoin','Disposer de supports cohérents pour animer le cycle Automne.'],
 ['Action documentée','Structurer le premier atelier autour de la leçon, des prompts et des modèles ; documenter ensuite les adaptations des affiches et des versions.'],
 ['Contrôle','Relier chaque affirmation aux pièces P01 et P03, en conservant les dates des rapports.'],
 ['Résultat observable','Un parcours organisé et une harmonisation des supports sont documentés dans le corpus.'],
 ['Limite','Ces pièces ne mesurent ni les acquis des participants ni leur autonomie.']
 ]},
 {id:'livraisons',title:'Qualifier une livraison avant son utilisation',refs:['P02','P04','P06','P08'],facts:[
 ['Besoin','Savoir précisément ce qui fonctionne et ce qui reste à vérifier avant une animation.'],
 ['Action documentée','Conserver les audits, le manifeste et les recettes ; distinguer compilation, publication, affichage et fonctionnement hors connexion.'],
 ['Contrôle','P02 constate un build réussi et un échec Pages le 10 octobre. P06 conserve la vérification visuelle restante. P08 sépare la recette du 30 novembre du contrôle hors connexion du 18 décembre.'],
 ['Résultat observable','Les livraisons disposent de constats consultables et de périmètres de contrôle explicites.'],
 ['Limite','Les anciens sites ne sont pas retestés ici. Installation système et mise à jour d’une installation existante ne sont pas établies par P08.']
 ]},
 {id:'versions',title:'Rendre les versions et les corrections traçables',refs:['P05','P07','P09','P10'],facts:[
 ['Besoin','Retrouver les états du travail et expliquer une correction sans perdre la provenance.'],
 ['Action documentée','Séparer les dépôts et conserver les sauvegardes ; comparer la palette S25 et les conditions du bouton de mise à jour ; documenter la synchronisation S23.'],
 ['Contrôle','P07 relie deux états Git au diff de palette. P09 montre la condition worker en attente et contrôleur actif. P10 conserve la relecture de l’index et le push normal.'],
 ['Résultat observable','Les changements de code et les opérations de versionnement sont rattachés à des pièces identifiées.'],
 ['Limite','Le test Edge du 2 décembre reste historique. P10 ne prouve pas une publication Pages ; aucun gain d’apprentissage ne se déduit des commits.']
 ]},
]
