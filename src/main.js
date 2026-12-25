import { validationS26, validationNotice } from './validation.js'
﻿import './style.css'
import {project,proofs,parts,rubrics,pilotFiles,productionCases} from './data.js'
const $=s=>document.querySelector(s)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const path=p=>`${import.meta.env.BASE_URL}${p}`
const integrated=new URLSearchParams(location.search).get('integre')==='1'
const workshop=integrated?'../#demonstration':(['127.0.0.1','localhost'].includes(location.hostname)?'http://127.0.0.1:4260/#demonstration':project.workshop)
const synthesis=['127.0.0.1','localhost'].includes(location.hostname)?'http://127.0.0.1:4263/':'https://elhisse-clprepas.github.io/synthese-construction-portfolio-professionnel-S26/'
const fileLink=(file,title)=>`<a href="${path(file)}" download>${esc(title)} ↓</a>`
const readButton=(file,title)=>`<button type="button" class="text-button" data-read="${esc(file)}" data-title="${esc(title)}">Lire ${esc(title)}</button>`
const proofLinks=ids=>ids.map(id=>readButton(proofs.find(p=>p.id===id).path,id)).join(' · ')
const doc=(name,title)=>`<article class="card"><h3>${title}</h3>${readButton(`documents/${name}`,title)}<p>${fileLink(`documents/${name}`,'Télécharger le Markdown')}</p></article>`
const cases=productionCases.map(c=>`<article class="production-case" data-production-case="${c.id}"><h4>${esc(c.title)}</h4><dl class="case-facts">${c.facts.map(([label,text])=>`<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl><p>Pièces consultables : ${proofLinks(c.refs)}</p></article>`).join('')
const portfolio=parts.map((part,i)=>`<article class="portfolio-part" data-portfolio-part="${i+1}"><p class="eyebrow">Partie ${String(i+1).padStart(2,'0')} / 09</p><h3>${esc(part.title)}</h3><p>${esc(part.text)}</p>${i===3?`<div class="production-cases">${cases}</div>`:''}<p class="references">Sources : ${proofLinks(part.refs)}</p>${i===8?`<div class="proof-grid">${proofs.map(p=>`<article class="proof" data-proof="${p.id}"><p class="eyebrow">${p.id} · ${p.module}</p><h4>${esc(p.title)}</h4><p>${esc(p.skill)}</p><p>${esc(p.result)}</p><p class="limit"><strong>Limite :</strong> ${esc(p.limit)}</p>${readButton(p.path,`la source ${p.id}`)}</article>`).join('')}</div>`:''}</article>`).join('')
const panels={
accueil:`<div class="hero-grid"><div><p class="eyebrow">Cas réel · Module 07 · ${project.date}</p><h1>${project.title}</h1><p class="lead">${project.subtitle}. De dix preuves sélectionnées à un récit professionnel clair, contrôlable et utile.</p><p class="status">${project.status}</p><div class="actions"><a class="button primary" href="#exemple">Voir le portfolio complet</a><a class="button secondary" href="#demonstration">Suivre la démonstration</a></div></div><a href="${path('images/construire-portfolio.png')}" class="hero-poster"><img src="${path('images/construire-portfolio.png')}" alt="Construire son portfolio professionnel — affiche LN-IA fournie pour S26" width="1024" height="1536"></a></div><div class="stats"><span><strong>10</strong> preuves réelles</span><span><strong>9</strong> parties</span><span><strong>11</strong> rubriques</span></div><p>Les pièces documentent les réalisations du dispositif. Elles ne certifient pas les acquis individuels des participants.</p>`,
livrables:`<p>Deux livrables structurent S26. Leur contenu est validé par le pilote le 25 décembre 2026 ; les révisions ultérieures restent à contrôler.</p><div class="cards">${doc('01-portfolio-professionnel-v1.md','Portfolio professionnel V1')}${doc('02-preuve-26.md','Preuve 26 — production et contrôle')}</div><p class="note">Le portfolio est un récit sourcé. La Preuve 26 décrit sa production ; elle ne prononce pas sa validation.</p>`,
prerequis:`<p>Les copies S25 v1.1.0 sont conservées avec leurs dates et leurs limites. La vérification actuelle porte sur leur intégrité et leur usage dans cette présentation.</p><div class="cards">${doc('04-matrice-competences-preuves.md','Matrice consolidée P01–P10')}<article class="card"><h3>Corpus hérité de S25</h3>${readButton('sources-s25/documents/02-selection-preuves-portfolio.md','la sélection S25')}<p>${readButton('sources-s25/documents/04-progression-avant-apres.md','la progression S25')}</p><p>${fileLink('sources-s25/synchronisation.json','Manifeste de provenance S25')}</p></article></div><p class="note">P08 et P09 relèvent du Module 05 ; P10 du Module 06. Le numéro d’une preuve ne détermine pas son module.</p>`,
methode:`<p>La sélection existe : nous assemblons un récit adapté à son destinataire, sans recopier tout le dossier du Challenge.</p><ol class="method"><li>Besoin</li><li>Production</li><li>Compétence</li><li>Contrôle humain</li><li>Valeur et limite</li></ol><div class="parts-grid">${parts.map((part,i)=>`<a class="part-link" href="#partie-${i+1}"><span>${String(i+1).padStart(2,'0')}</span>${esc(part.title)}</a>`).join('')}</div>`,
demonstration:`<p class="lead">P07 : transformer une correction de palette en paragraphe professionnel.</p><div class="comparison"><article class="card palette-before"><p class="eyebrow">Avant · 0bf2b15</p><h3>Palette sombre</h3><p>Fond #06111f. État historique de <code>src/styles.css</code>.</p></article><article class="card palette-after"><p class="eyebrow">Après · 04fe206</p><h3>Palette claire LN-IA</h3><p>Fond #f7f5ef, texte bleu nuit et accents or.</p></article></div><p>${readButton('sources-s25/preuves/correction-palette.diff','le diff P07')} · ${readButton('sources-s25/preuves/P07.md','la provenance P07')}</p><p class="note">Ces deux états sont historiques. La comparaison établit une correction de code ; elle ne mesure pas l’apprentissage.</p><form id="paragraph-form" class="card"><h3>Construire un paragraphe à partir de la preuve</h3><p>Proposition modifiable en local. Aucune donnée n’est envoyée.</p>${[
['need','Besoin','Maintenir une identité visuelle cohérente entre les ateliers LN-IA.'],
['action','Action documentée','Comparer les deux états Git de la palette S25 et leur diff.'],
['ai','Assistance de l’IA','Préparer une synthèse des sources ; le détail des interventions historiques reste à confirmer par le pilote.'],
['control','Contrôle humain','Relire les références, distinguer le changement de code et sa portée pédagogique.'],
['result','Résultat observable','Le fichier conserve le passage d’une palette sombre à la palette claire LN-IA.'],
['limit','Limite','Aucune amélioration des apprentissages ne se déduit du diff.'],
].map(([name,label,value])=>`<label>${label}<textarea name="${name}" maxlength="800" rows="2">${value}</textarea></label>`).join('')}<button type="submit" class="button primary">Actualiser le paragraphe</button></form><article class="card paragraph-result"><p class="eyebrow">Proposition à relire · source P07</p><h3>Un récit professionnel vérifiable</h3><p id="paragraph-preview" aria-live="polite"></p><p>${readButton('sources-s25/preuves/P07.md','la fiche P07')}</p><button type="button" data-export-paragraph>Exporter ce paragraphe .md</button></article>`,
atelier:`<p>Chaque candidat choisit une preuve de son propre dossier. Il renseigne les six informations montrées, puis fait relire son premier paragraphe avant de poursuivre les neuf parties.</p><ol><li>Nommer le besoin et le destinataire.</li><li>Décrire son action et l’assistance de l’IA séparément.</li><li>Citer un contrôle réellement exécuté.</li><li>Donner un résultat observable, une limite et un lien vérifié.</li><li>Reporter les corrections dans sa Preuve 26.</li></ol>${doc('03-conducteur-seance.md','Conducteur de démonstration — dix minutes')}<p class="note">Le constructeur de paragraphe prépare du texte. Il ne valide ni la preuve, ni la compétence, ni la séance.</p>`,
'prompt-maitre':`<p>Trois fichiers définissent le mandat, la production et le suivi. Le pilote autorise la publication GitHub Pages ; la validation pédagogique reste distincte.</p><div class="cards">${pilotFiles.map(([name,title])=>`<article class="card pilot-file"><h3>${title}</h3>${readButton(`pilotage/${name}`,title)}<p>${fileLink(`pilotage/${name}`,name)}</p></article>`).join('')}</div>`,
controle:`<p>README de la démonstration : validé par le pilote le 21 décembre 2026. Initialisation et reprise de la production locale : autorisées.</p><p class="status">${validationNotice} Publication GitHub Pages : autorisée le 21 décembre 2026 et réalisée.</p><div class="cards">${doc('09-validation-contenu-s26.md','Décision de validation du contenu')}${doc('06-rapport-qualite.md','Rapport qualité')}${doc('05-journal-suivi.md','Journal de suivi')}${doc('07-fiche-relecture-pilote.md','Fiche de relecture du pilote')}</div><ul><li>Contrôle documentaire : copies, identifiants, provenance et cohérence.</li><li>Contrôle technique actuel : build, navigation, sources, export et affichage.</li><li>Recettes historiques : dates et périmètres conservés.</li><li>Validation humaine : décision explicite du pilote, distincte des tests.</li></ul><p class="note">Le lecteur d’écran, les appareils physiques et les anciens sites du corpus ne sont pas testés par la seule recette de cette présentation.</p>`,
exemple:`<p class="lead">Portfolio du dispositif réel · contenu V1 validé le ${validationS26.dateLabel}.</p><div class="actions">${fileLink('documents/01-portfolio-professionnel-v1.md','Télécharger le portfolio complet')}<button type="button" data-print>Imprimer cette présentation</button></div><div class="portfolio">${portfolio}</div>`,
'preparation-s27':`<p>Le 25 décembre 2026, le pitch doit rendre la valeur du travail compréhensible en s’appuyant sur une production et un avant/après.</p><div class="cards"><article class="card"><h3>Trois messages à préparer</h3><ol><li>Le besoin professionnel traité.</li><li>La réalisation et le contrôle humain qui l’étayent.</li><li>La prochaine étape réaliste.</li></ol></article><article class="card"><h3>À décider par le pilote</h3><p>Le contenu du portfolio est validé le 25 décembre 2026. Préparer le transfert vers les preuves personnelles et consigner les évolutions ultérieures. La publication du site est déjà autorisée et réalisée.</p></article></div>`,
ressources:`<div class="cards">${doc('08-publication-github-pages.md','Publication GitHub Pages')}${doc('01-portfolio-professionnel-v1.md','Portfolio V1')}${doc('02-preuve-26.md','Preuve 26')}${doc('04-matrice-competences-preuves.md','Matrice')}${doc('03-conducteur-seance.md','Conducteur')}</div><p>Les trois fichiers de pilotage figurent dans la rubrique Prompt maître. Les références historiques des preuves restent consultables dans le corpus inclus.</p><p class="note">Dépôt autonome : <code>${project.proposedRepo}</code>. La publication GitHub Pages est autorisée. <a href="https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/">Adresse publique de la démonstration</a>.</p><a class="button primary" href="${workshop}" target="_top" data-workshop-return>← Retour à la démonstration de l’atelier S26</a>`,
}
panels.ressources = `<article class="card"><p class="eyebrow">Votre parcours S26</p><h3>Passer de la démonstration à votre portfolio</h3><p>Retrouvez les dix questions, le suivi de progression, l’affiche LN-IA et le prompt maître participant.</p><a class="button primary" data-synthesis-link href="${synthesis}" target="_top">Ouvrir le carnet des dix questions</a><p><a data-synthesis-poster href="${synthesis}affiches/affiche-S26-dix-questions-LN-IA.png" target="_top">Consulter l’affiche des dix questions</a></p></article>` + panels.ressources
$('#app').innerHTML=`<header><div class="topbar"><a class="brand" href="#accueil"><img src="${path('images/logo-ln-ia.webp')}" alt="LN-IA" width="160" height="80"><span>S26 · Portfolio réel</span></a><div class="toolbar"><a data-synthesis-link href="${synthesis}" target="_top">Carnet des dix questions</a><a href="${workshop}" target="_top" data-workshop-return>← Atelier S26</a><button type="button" data-projection aria-pressed="false">Projection</button></div></div></header><main id="contenu" class="workspace" tabindex="-1"><nav class="section-index" aria-label="Les onze rubriques"><p class="index-heading">Les 11 rubriques</p><p class="index-caption">Synthétiser · construire · prouver</p><ol>${rubrics.map((r,i)=>`<li><a href="#${r.id}" data-rubric-link><span>${String(i+1).padStart(2,'0')}</span>${r.label}</a></li>`).join('')}</ol><button type="button" data-print>Imprimer le support ↗</button></nav><div class="lesson-content">${rubrics.map((r,i)=>`<section id="${r.id}" data-rubric="${i+1}" class="${i===0?'hero':''}" aria-labelledby="titre-${r.id}"><p class="eyebrow rubric-label">Rubrique ${String(i+1).padStart(2,'0')} / 11 · ${r.label}</p>${i===0?'':`<h2 id="titre-${r.id}">${r.label}</h2>`}${i===0?panels[r.id]:''}<dl class="rubric-contract"><div><dt>Votre action</dt><dd>${r.action}</dd></div><div><dt>Résultat attendu</dt><dd>${r.outcome}</dd></div></dl>${i===0?'':panels[r.id]}<nav class="rubric-pagination" aria-label="Navigation après ${r.label}">${i?`<a href="#${rubrics[i-1].id}">← ${rubrics[i-1].label}</a>`:''}${i<rubrics.length-1?`<a href="#${rubrics[i+1].id}">${rubrics[i+1].label} →</a>`:''}</nav></section>`).join('')}</div></main><footer><p>LAB-NUMÉRIQUE-IA · Challenge 100 Jours · Relance Automne 2026</p><p>L’IA assiste. L’humain pilote, contrôle et décide.</p><a href="${workshop}" target="_top" data-workshop-return>← Retour à l’atelier S26</a></footer><dialog id="document-dialog" aria-labelledby="document-title"><div class="dialog-toolbar"><h2 id="document-title">Document source</h2><button type="button" data-close>Fermer ×</button></div><p class="document-kind">Lecture du Markdown source · textes et dates conservés</p><pre tabindex="0" id="document-text"></pre><div class="actions"><a id="document-download" download>Télécharger .md</a><button type="button" data-copy-document>Copier le texte</button><span id="copy-status" role="status"></span></div></dialog>`
$('#accueil h1').id='titre-accueil'
for(const [i,node] of [...document.querySelectorAll('[data-portfolio-part]')].entries()) node.id=`partie-${i+1}`
let opener
const allowed=new Set([...document.querySelectorAll('[data-read]')].map(b=>b.dataset.read))
document.addEventListener('click',async event=>{
 const read=event.target.closest('[data-read]')
 if(read&&allowed.has(read.dataset.read)) {
   opener=read
   const {openDocument}=await import('./reader.js')
   await openDocument(path(read.dataset.read),read.dataset.title)
 }
 if(event.target.closest('[data-close]')) $('#document-dialog').close()
 if(event.target.closest('[data-print]')) window.print()
})
$('#document-dialog').addEventListener('close',()=>opener?.focus())
$('[data-projection]').addEventListener('click',event=>{
 const active=document.documentElement.classList.toggle('is-projection')
 event.currentTarget.setAttribute('aria-pressed',String(active))
 event.currentTarget.textContent=active?'Quitter la projection':'Projection'
})
const compose=()=>{
 const fields=new FormData($('#paragraph-form'))
 $('#paragraph-preview').textContent=['Besoin : '+fields.get('need'),'Action documentée : '+fields.get('action'),'Assistance de l’IA : '+fields.get('ai'),'Contrôle humain : '+fields.get('control'),'Résultat : '+fields.get('result'),'Limite : '+fields.get('limit')].join('\n\n')
}
$('#paragraph-form').addEventListener('submit',event=>{event.preventDefault();compose()})
compose()
$('[data-export-paragraph]').addEventListener('click',()=>{
 const text='# Proposition de paragraphe — S26\n\nStatut : À RELIRE\n\n'+$('#paragraph-preview').textContent+'\n\nSource : sources-s25/preuves/P07.md\n'
 const blob=new Blob([text],{type:'text/markdown;charset=utf-8'})
 const url=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=url;a.download='paragraphe-professionnel-s26.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
})
let scheduled=false
const update=()=>{
 const offset=$('header').getBoundingClientRect().height+40
 let current=$('#accueil')
 for(const section of document.querySelectorAll('section[data-rubric]')) if(section.getBoundingClientRect().top<=offset) current=section
 for(const link of document.querySelectorAll('[data-rubric-link]')) {
   if(link.hash===`#${current.id}`) link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
 }
 scheduled=false
}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true})
addEventListener('resize',update)
update()
