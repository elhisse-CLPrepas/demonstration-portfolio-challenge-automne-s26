import {validationS26,validationLabel,validationNotice} from '../src/validation.js'
import {readFile,writeFile,access} from 'node:fs/promises'
import {proofs,parts,productionCases} from '../src/data.js'
const out='public/documents/'
const write=(name,text)=>writeFile(out+name,text.trim()+'\n')
const link=id=>`[${id}](../sources-s25/preuves/${id}.md)`
const index=proofs.map(p=>`| ${link(p.id)} | ${p.module} | ${p.skill} | ${p.limit} |`).join('\n')
const casesMarkdown=productionCases.map(c=>`### ${c.title}\n\n${c.facts.map(([label,text])=>`**${label} :** ${text}`).join('\n\n')}\n\nPièces consultables : ${c.refs.map(link).join(' · ')}`).join('\n\n')
const portfolio='# Portfolio professionnel V1 — Challenge Automne 2026\n\nSéance S26 du 21 décembre 2026 · Pilotage : Prof. Abderrahman El Hisse · LN-IA.\n\n**Statut : CONTENU V1 VALIDÉ PAR LE PILOTE LE 25 DÉCEMBRE 2026.** Portfolio du dispositif réel ; aucun acquis individuel, témoignage ou résultat commercial inventé.\n\n'+parts.map((p,i)=>`## ${i+1}. ${p.title}\n\n${p.text}\n\n${i===3?casesMarkdown+'\n\n':''}Sources : ${p.refs.map(link).join(' · ')}\n${i===8?'\n| Preuve | Module | Compétence documentée | Limite |\n|---|---|---|---|\n'+index:''}`).join('\n\n')+'\n\n## Provenance de la reprise\n\nLes copies S25 v1.1.0 conservent leurs dates. [Manifeste S25](../sources-s25/synchronisation.json). La nouvelle recette porte sur cette démonstration S26, pas sur les anciens sites.\n'
await write('01-portfolio-professionnel-v1.md',portfolio)
await write('02-preuve-26.md',`# Preuve 26 — Construire le portfolio professionnel

Date de production : 21 décembre 2026 · Challenge LN-IA Automne 2026.

## Besoin et résultat produit

Transformer la sélection S25 en un récit professionnel contrôlable. Résultat : [portfolio V1 en neuf parties](01-portfolio-professionnel-v1.md), index unique P01–P10, matrice consolidée et présentation Vite locale.

## Entrées et versions

Copies S25 v1.1.0, commit d’origine d2cb868b8d045a053257fee1f2b79fbfefa95e22d0aca8fccb57021494074ddc. [Manifeste](../sources-s25/synchronisation.json). Les preuves et leurs limites sont conservées ; les fichiers S25 ne sont pas modifiés.

## Correction principale montrée

Le portfolio hérité séparait un index initial P01–P07 et un index complémentaire P08–P10. La version S26 réunit les dix preuves dans la partie 9 et actualise la prochaine étape vers la revue humaine et la préparation S27. [Ancien portfolio conservé](../sources-s25/documents/06-portfolio-preuves-v1.md).

## Rôles

Le pilote définit le mandat et décide de la validation. L’assistant prépare la synthèse, les documents, le code et les contrôles. La contribution historique de chaque intervenant reste limitée à ce que ses sources établissent.

## Contrôles

[Rapport qualité actuel](06-rapport-qualite.md). Les résultats exécutés sont consignés dans la recette technique lorsqu’elle est disponible ; aucun succès n’est déduit du seul présent document.

## Limites et décision

Les anciens sites, les acquisitions individuelles, les appareils physiques et le lecteur d’écran ne sont pas validés par ce travail. Aucune animation de séance n’est présumée réalisée.

${validationNotice}
Accord de publication GitHub Pages : REÇU le 21 décembre 2026 ; site déjà publié.
Prochaine action : préparer S27 et appliquer la méthode aux preuves personnelles. [Décision détaillée](09-validation-contenu-s26.md).
`)
await write('04-matrice-competences-preuves.md',`# Matrice consolidée P01–P10 — S26\n\nDix preuves héritées de S25, Modules 01 à 07. Les résultats ci-dessous portent sur le dispositif.\n\n| Preuve | Module | Compétence documentée | Limite |\n|---|---|---|---|\n${index}\n\nL’appartenance au module est donnée par la provenance, pas par le numéro Pxx. Aucune autonomie individuelle ne se déduit de cette matrice.`)
await write('03-conducteur-seance.md',`# Démonstration S26 — dix minutes

## Finalité

Montrer le passage d’une preuve à un paragraphe professionnel, puis à un portfolio en neuf parties.

| Temps | Action | Résultat à montrer |
|---|---|---|
| 0–2 min | Reprendre les dix preuves et la matrice | Le corpus S25 reste stable |
| 2–4 min | Comparer P07 et ses deux états Git | Le changement de palette et sa limite |
| 4–6 min | Ouvrir le constructeur de paragraphe | Besoin, action, IA, contrôle, résultat, limite |
| 6–8 min | Lire le portfolio complet | Neuf parties et index unique P01–P10 |
| 8–10 min | Examiner la Preuve 26 et le rapport | Distinguer contrôle technique et validation humaine |

## Transfert

Chaque candidat choisit une preuve personnelle, rédige cinq à sept phrases et ajoute un lien vérifié, une compétence et une limite. Le pilote relit ce premier bloc avant la poursuite.

## Question de contrôle

Quelle affirmation de votre paragraphe est étayée par une pièce consultable ? Que faudrait-il encore observer pour affirmer que vous savez refaire cette action ?

## Clôture

Contenu de la démonstration : validé par le pilote le 25 décembre 2026. [Décision](09-validation-contenu-s26.md). Cette validation ne certifie pas la préparation individuelle à la finale.
`)
try {await access(out+'05-journal-suivi.md')} catch {
 await write('05-journal-suivi.md',`# Journal de suivi S26\n\nFuseau : Africa/Casablanca.\n\n## 21 décembre 2026 — production locale\n\nMandat confirmé : version locale à valider d’abord.\n\n- Instructions, prompt maître et suivi qualité : rédigés.\n- Reprise du corpus S25 : copies conservées avec manifeste.\n- Portfolio et index : neuf parties et dix preuves.\n- Présentation Vite et intégration S26 : en cours de contrôle.\n- Validation pédagogique : EN ATTENTE.\n- Publication distante : NON EXÉCUTÉE.\n\nLes résultats de recette sont ajoutés après exécution. La prochaine décision appartient au pilote.`)
}
let report
try {report=JSON.parse(await readFile(out+'recette-technique.json','utf8'))} catch {}
const checks=report?.checks||[]
let pagesReport
try {pagesReport=JSON.parse(await readFile(out+'recette-pages-locale.json','utf8'))} catch {}
await write('06-rapport-qualite.md',`# Rapport qualité — Démonstration S26

## État

${validationNotice} [Décision détaillée](09-validation-contenu-s26.md). README initial validé le 21 décembre 2026 ; site publié séparément. La validation ne remplace pas les contrôles de chaque révision.

## Contrôles documentaires et de build

Le script npm run check vérifie la compilation, les dix preuves, les neuf parties, les onze rubriques, les liens Markdown locaux et les empreintes des copies héritées. Son exécution réelle est consignée dans le rapport de livraison.

## Recette technique historique conservée

${report?`Date : ${report.date}.\n\n${checks.filter(c=>c.ok).length} contrôles conformes sur ${checks.length}.\n\n| Contrôle | Résultat |\n|---|---|\n${checks.map(c=>`| ${c.name} | ${c.ok?'CONFORME':'NON CONFORME'} |`).join('\n')}\n\n[Mesures structurées](recette-technique.json).`:'NON VÉRIFIÉ tant que la recette technique n’a pas été exécutée et consignée.'}

## Recette Pages historique conservée

${pagesReport?`${pagesReport.checks.filter(c=>c.ok).length} contrôles conformes sur ${pagesReport.checks.length}, exécutés le ${pagesReport.date}. [Mesures de la recette Pages locale](recette-pages-locale.json). Bureau, mobile, rubriques actives, contrats, paginations, Projection, documents et contrastes des zones sombres ont été contrôlés.`:'Recette Pages locale non consignée.'}

## Limites

Le corpus complet du Challenge n’est pas réaudité. Les recettes historiques P08 et P09 ne sont pas rejouées. Aucun lecteur d’écran ni appareil physique testé. Aucun acquis individuel ni résultat d’animation présumé. La première publication publique a été vérifiée. Le [rapport de publication](08-publication-github-pages.md) conserve le workflow et la recette datée ; les nouvelles révisions demandent une nouvelle recette.

## Décision humaine

${validationNotice} La présente mise à jour consigne une décision humaine explicite, indépendamment des anciennes recettes. Les observations et limites historiques restent datées. [Décision et périmètre](09-validation-contenu-s26.md).
`)
console.log('Livrables S26 générés ; décision humaine du 25 décembre 2026 conservée.')

await write('07-fiche-relecture-pilote.md',`# Fiche de relecture du pilote — S26

Séance du 21 décembre 2026. Statut : VALIDATION DU CONTENU REÇUE le 25 décembre 2026.

## Validation déjà acquise

Le README autonome a été validé par le pilote. La production locale est autorisée. Le contenu de la démonstration réelle est également validé par instruction explicite du pilote le 25 décembre 2026. La grille ci-dessous est conservée pour les révisions futures ; elle ne prétend pas documenter un cochage individuel des critères.

## Documents à examiner

- [Portfolio complet](01-portfolio-professionnel-v1.md), notamment les trois réalisations de la partie 4.
- [Matrice des dix preuves](04-matrice-competences-preuves.md).
- [Preuve 26](02-preuve-26.md) et [rapport qualité](06-rapport-qualite.md).

## Relecture du récit

${parts.map((p,i)=>`- [ ] Partie ${i+1} — ${p.title} : contenu exact et utile pour le destinataire.`).join('\n')}

## Relecture des trois réalisations

${productionCases.map(c=>`- [ ] ${c.title} : besoin, action, contrôle, résultat et limite fidèles aux pièces ${c.refs.join(', ')}.`).join('\n')}

## Contributions et preuves

- [ ] Les contributions du pilote et de l’assistant sont décrites avec justesse.
- [ ] Les dix références P01–P10 sont consultables ; les dates historiques sont conservées.
- [ ] Aucun acquis individuel, témoignage ou résultat commercial n’est inventé.
- [ ] Les avant/après P07 et P09 décrivent des changements de code sans leur attribuer de gain d’apprentissage.
- [ ] Les limites des recettes historiques et des contrôles actuels sont explicites.
- [ ] Les onze rubriques, la projection et le retour vers S26 conviennent à l’animation.

## Corrections demandées

Aucune correction supplémentaire n’est demandée dans cette instruction de validation. Consigner ici les demandes ultérieures avec leur date.

## Décisions distinctes

${validationLabel}

Décision du pilote : contenu pédagogique de la démonstration réelle S26 VALIDÉ le 25 décembre 2026. [Décision détaillée](09-validation-contenu-s26.md).

Publication autonome GitHub Pages : AUTORISÉE par le pilote le 21 décembre 2026. Cette autorisation ne vaut pas validation pédagogique du portfolio.

Date : ${validationS26.dateLabel}. Validateur : ${validationS26.decidedBy}.
`)

await write('09-validation-contenu-s26.md',`# Décision du pilote — validation du contenu S26

${validationNotice}

## Décision et provenance

${validationS26.decision}

Origine : ${validationS26.source}. Aucune validation n’est déduite de la seule compilation.

## Périmètre

${validationS26.scope} : récit professionnel en neuf parties, présentation des dix preuves P01–P10 et de leurs limites, méthode IA/humain, conducteur et Preuve 26.

## Limites conservées

${validationS26.limits.map(text=>'- '+text).join('\n')}

Les cases de la grille de relecture ne sont pas cochées automatiquement. Les éventuels paragraphes saisis ensuite par un participant et les futures révisions ne sont pas validés par anticipation.

## Repères chronologiques

- 21 décembre 2026 : séance S26, validation initiale du README et autorisation de publication ; première mise en ligne documentée.
- 25 décembre 2026 : validation explicite du contenu par le pilote.

Les anciens rapports et affiches restent des instantanés historiques ; consulter la présente décision pour le statut actuel.

## Suite

Préparer le pitch S27, sélectionner une production, un avant/après et trois messages ; appliquer la méthode à des preuves personnelles.
`)
await writeFile(out+'validation-s26.json',JSON.stringify(validationS26,null,2)+'\n')
let currentReport
try{currentReport=JSON.parse(await readFile('rapports/recette-pages-s26-validation-locale.json','utf8'))}catch{try{currentReport=JSON.parse(await readFile(out+'recette-validation-locale.json','utf8'))}catch{}}
if(currentReport){
 const reportFile=out+'06-rapport-qualite.md'
 const text=await readFile(reportFile,'utf8')
 await writeFile(reportFile,text+`\n## Recette de la révision validée\n\nDate d’exécution : ${currentReport.date}. ${currentReport.checks.filter(c=>c.ok).length} contrôles conformes sur ${currentReport.checks.length}. Les mesures actuelles sont conservées dans [la recette de validation](recette-validation-locale.json). Ce contrôle technique ne change pas la date de la décision humaine.\n`)
 await writeFile(out+'recette-validation-locale.json',JSON.stringify(currentReport,null,2)+'\n')
}
