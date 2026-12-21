import {readFile,access} from 'node:fs/promises'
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
for(const name of ['01-portfolio-professionnel-v1.md','02-preuve-26.md','03-conducteur-seance.md','04-matrice-competences-preuves.md','05-journal-suivi.md','06-rapport-qualite.md','07-fiche-relecture-pilote.md']) {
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
if(!html.includes('application/ld+json')||!html.includes('noindex,nofollow')) throw Error('Métadonnées de brouillon absentes')
console.log(`10 preuves, 9 parties, 11 rubriques, 35 sources intactes et ${count} liens Markdown vérifiés.`)

if(productionCases.length!==3||new Set(productionCases.map(c=>c.id)).size!==3) throw Error('Trois réalisations distinctes attendues')
for(const c of productionCases) {
 if(!portfolio.includes(`### ${c.title}`)||c.facts.length!==5||c.refs.some(id=>!proofs.some(p=>p.id===id))) throw Error(`Réalisation incomplète : ${c.id}`)
}
const review=await readFile('dist/documents/07-fiche-relecture-pilote.md','utf8')
if(!review.includes('Validation pédagogique globale : EN ATTENTE.')) throw Error('Décision humaine altérée')

if(productionCases.some(c=>JSON.stringify(c).includes("?"))||review.includes("?")) throw Error("Encodage des nouveaux textes incorrect")
