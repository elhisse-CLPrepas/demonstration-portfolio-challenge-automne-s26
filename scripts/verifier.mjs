import {validationS26,validationLabel} from '../src/validation.js'
﻿import {readFile,access} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {proofs,parts,rubrics,productionCases} from '../src/data.js'
if(proofs.length!==10||new Set(proofs.map(p=>p.id)).size!==10||parts.length!==9||rubrics.length!==11) throw Error('Structure incohérente')
const inherited='public/sources-s25'
const manifest=JSON.parse(await readFile(`${inherited}/synchronisation.json`,'utf8'))
for(const file of manifest.files) {
 const bytes=await readFile(`${inherited}/${file.path}`)
 if(createHash('sha256').update(bytes).digest('hex')!==file.sha256) throw Error(`Source modifiée : ${file.path}`)
}
let count=0
for(const name of ['01-portfolio-professionnel-v1.md','02-preuve-26.md','03-conducteur-seance.md','04-matrice-competences-preuves.md','05-journal-suivi.md','06-rapport-qualite.md','07-fiche-relecture-pilote.md','08-publication-github-pages.md','09-validation-contenu-s26.md']) {
 const target=path.resolve('dist/documents',name)
 const text=await readFile(target,'utf8')
 for(const [,href] of text.replace(/```[\s\S]*?```/g,'').matchAll(/\]\(([^)]+)\)/g)) {
  if(/^(https?:|mailto:|#)/.test(href)) continue
  await access(path.resolve(path.dirname(target),href.split('#')[0]));count++
 }
}
const portfolio=await readFile('dist/documents/01-portfolio-professionnel-v1.md','utf8')
if([...portfolio.matchAll(/^## [1-9]\. /gm)].length!==9) throw Error('Neuf parties absentes')
for(const proof of proofs) if(!portfolio.includes(`[${proof.id}]`)) throw Error(`Index absent : ${proof.id}`)
for(const file of ['INSTRUCTIONS-PRODUCTION-S26.md','PROMPT-MAITRE-PRODUCTION-S26.md','AGENTS.md']) await access(`dist/pilotage/${file}`)
const html=await readFile('dist/index.html','utf8')
for(const token of ['application/ld+json','rel="canonical"','og:url','og:image','twitter:card','index,follow,max-image-preview:large']) if(!html.includes(token)) throw Error('Métadonnée publique absente : '+token)
const structured=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
if(structured.url!=='https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/') throw Error('URL structurée incorrecte')
const robots=await readFile('dist/robots.txt','utf8')
const sitemap=await readFile('dist/sitemap.xml','utf8')
if(robots.includes('Disallow: /')||!robots.includes('https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/sitemap.xml')||!sitemap.includes('<loc>https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/</loc>')) throw Error('Indexation publique incohérente')
for(const file of ['.nojekyll','404.html']) await access('dist/'+file)
if(process.env.VITE_BASE_PATH&&!html.includes(process.env.VITE_BASE_PATH+'assets/')) throw Error('Base Pages absente du build')
console.log(`10 preuves, 9 parties, 11 rubriques, 35 sources intactes et ${count} liens Markdown vérifiés.`)

if(productionCases.length!==3||new Set(productionCases.map(c=>c.id)).size!==3) throw Error('Trois réalisations distinctes attendues')
for(const c of productionCases) {
 if(!portfolio.includes(`### ${c.title}`)||c.facts.length!==5||c.refs.some(id=>!proofs.some(p=>p.id===id))) throw Error(`Réalisation incomplète : ${c.id}`)
}
const review=await readFile('dist/documents/07-fiche-relecture-pilote.md','utf8')
if(!review.includes(validationLabel)||!review.includes(validationS26.dateLabel))throw Error('Décision humaine absente ou incohérente')
const decision=JSON.parse(await readFile('dist/documents/validation-s26.json','utf8'))
if(JSON.stringify(decision)!==JSON.stringify(validationS26))throw Error('Décision publiée différente de la source')
if(!portfolio.includes('CONTENU V1 VALIDÉ PAR LE PILOTE LE 25 DÉCEMBRE 2026'))throw Error('Statut du portfolio incohérent')

if(productionCases.some(c=>JSON.stringify(c).includes("?"))||review.includes("?")) throw Error("Encodage des nouveaux textes incorrect")
