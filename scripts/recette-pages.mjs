import {validationS26,validationLabel} from '../src/validation.js'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
const url=process.argv[2]||'https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/'
const label=process.argv[3]||'publique'
if(!/^[a-z-]+$/.test(label)) throw Error('Invalid report label')
const canonical='https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/'
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})})
const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce',acceptDownloads:true})
const page=await context.newPage(),checks=[],errors=[],failed=[]
const check=(name,ok)=>{checks.push({name,ok});assert.ok(ok,name)}
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(new URL(url).origin))failed.push({url:r.url(),status:r.status()})})
await mkdir('rapports',{recursive:true})
try {
 check('Accueil HTTP 200',(await page.goto(url)).status()===200)
 await page.locator('section[data-rubric]').last().waitFor({state:'attached'})
 const expected=['Accueil','Livrables','Prérequis','Méthode','Démonstration','Atelier pratique','Prompt maître','Contrôle qualité','Exemple','Préparation de S27','Ressources']
 const names=await page.locator('.section-index li a').evaluateAll(nodes=>nodes.map(n=>n.lastChild.textContent))
 check('Onze noms et ordre normalisés',JSON.stringify(names)===JSON.stringify(expected))
 check('Sommaire complet 01 à 11',JSON.stringify(await page.locator('.section-index li a span').allTextContents())===JSON.stringify(expected.map((_,i)=>String(i+1).padStart(2,'0'))))
 check('Onze sections',await page.locator('section[data-rubric]').count()===11)
 check('Onze contrats complets',await page.locator('.rubric-contract').evaluateAll(nodes=>nodes.length===11&&nodes.every(n=>n.querySelectorAll('dt').length===2&&[...n.querySelectorAll('dd')].every(d=>d.textContent.trim()))))
 const sections=await page.locator('section[data-rubric]').evaluateAll(nodes=>nodes.map(n=>({id:n.id,repere:n.querySelector('.rubric-label').textContent,links:[...n.querySelectorAll('.rubric-pagination a')].map(a=>a.getAttribute('href'))})))
 for(const [i,s] of sections.entries()) {
  check('Repère '+expected[i],s.repere.includes(`${String(i+1).padStart(2,'0')} / 11`))
  check('Pagination '+expected[i],JSON.stringify(s.links)===JSON.stringify([...(i?['#'+sections[i-1].id]:[]),...(i<10?['#'+sections[i+1].id]:[])]))
 }
 check('Décision humaine datée',(await page.locator('#controle').innerText()).includes(validationS26.dateLabel)&&(await page.locator('#controle').innerText()).includes(validationLabel))
 const decision=await (await context.request.get(new URL('documents/validation-s26.json',url).href)).json()
 check('Décision publiée concordante',JSON.stringify(decision)===JSON.stringify(validationS26))
 check('Neuf parties du portfolio',await page.locator('[data-portfolio-part]').count()===9)
 check('Dix preuves uniques',await page.locator('.proof').evaluateAll(nodes=>nodes.length===10&&new Set(nodes.map(n=>n.dataset.proof)).size===10))
 check('Trois réalisations détaillées',await page.locator('[data-production-case]').count()===3)
 check('Logo chargé',await page.locator('.brand img').evaluate(n=>n.complete&&n.naturalWidth>0))
 check('Affiche chargée',await page.locator('.hero-poster img').evaluate(n=>n.complete&&n.naturalWidth>0))
 check('URL canonique',await page.locator('link[rel="canonical"]').getAttribute('href')===canonical)
 check('Indexation publique',(await page.locator('meta[name="robots"]').getAttribute('content')).startsWith('index,follow'))
 check('Image de partage',await page.locator('meta[property="og:image"]').getAttribute('content')===canonical+'images/construire-portfolio.png')
 check('Twitter card',await page.locator('meta[name="twitter:card"]').getAttribute('content')==='summary_large_image')
 const structured=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
 check('Données structurées',structured.url===canonical&&structured['@type']==='LearningResource')
 const base=new URL(url);base.search='';base.hash=''
 for(const file of ['robots.txt','sitemap.xml','404.html']) check('Ressource publique '+file,(await context.request.get(new URL(file,base).href)).ok())
 const robots=await (await context.request.get(new URL('robots.txt',base).href)).text()
 check('Sitemap déclaré dans robots',robots.includes(canonical+'sitemap.xml')&&!robots.includes('Disallow: /'))
 for(const file of await page.locator('[data-read]').evaluateAll(nodes=>[...new Set(nodes.map(n=>n.dataset.read))])) check('Document accessible '+file,(await context.request.get(new URL(file,base).href)).ok())
 await page.locator('.section-index a[href="#methode"]').click()
 await page.waitForFunction(()=>document.querySelector('.section-index a[href="#methode"]').getAttribute('aria-current')==='location')
 check('Rubrique active unique',await page.locator('.section-index [aria-current="location"]').count()===1)
 await page.locator('.proof[data-proof="P09"] [data-read]').click()
 await page.waitForFunction(()=>document.querySelector('#document-text').textContent.includes('12bd928'))
 check('Source et provenance P09 lisibles',await page.locator('dialog').evaluate(n=>n.open))
 await page.keyboard.press('Escape')
 check('Focus restitué après lecture',await page.locator('.proof[data-proof="P09"] [data-read]').evaluate(n=>n===document.activeElement))
 const download=page.waitForEvent('download');await page.locator('#livrables a[download]').first().click()
 check('Téléchargement portfolio',(await download).suggestedFilename()==='01-portfolio-professionnel-v1.md')
 await page.locator('.section-index a[href="#demonstration"]').click()
 await page.locator('textarea[name="need"]').fill('Vérifier la démonstration publiée.')
 await page.locator('#paragraph-form button').click()
 check('Constructeur de paragraphe',(await page.locator('#paragraph-preview').textContent()).includes('Vérifier la démonstration publiée.'))
 const contrast=await page.evaluate(()=>{
  const rgb=s=>(s.match(/[\d.]+/g)||[]).slice(0,3).map(Number)
  const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
  return [...document.querySelectorAll('.hero h1,.hero .lead,.hero .eyebrow,.hero .status,.hero .rubric-contract dt,.hero .rubric-contract dd,.hero .button,.hero .rubric-pagination a,.palette-before p,.palette-before h3,footer p,footer a')].map(n=>{
   const s=getComputedStyle(n);let parent=n,bg
   while(parent){const p=getComputedStyle(parent);if(p.backgroundImage.includes('gradient')){bg=[23,43,75];break}if(p.backgroundColor!=='rgba(0, 0, 0, 0)'&&p.backgroundColor!=='transparent'){bg=rgb(p.backgroundColor);break}parent=parent.parentElement}
   const a=lum(rgb(s.color)),b=lum(bg||[247,245,239]),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
   const size=parseFloat(s.fontSize),threshold=size>=24||(size>=18.66&&parseInt(s.fontWeight)>=700)?3:4.5
   return {text:n.textContent.slice(0,65),ratio,threshold,ok:ratio>=threshold}
  })
 })
 check('Contraste des zones sombres',contrast.length>10&&contrast.every(c=>c.ok))
 await page.goto(url);await page.screenshot({path:`rapports/pages-s26-${label}-bureau.png`})
 await page.locator('#methode').screenshot({path:`rapports/pages-s26-${label}-methode.png`})
 await page.locator('[data-projection]').click()
 check('Mode Projection actif',await page.locator('html').evaluate(n=>n.classList.contains('is-projection')))
 check('Sommaire masqué en Projection',!(await page.locator('.section-index').isVisible()))
 await page.evaluate(()=>scrollTo(0,0))
 await page.screenshot({path:`rapports/pages-s26-${label}-projection.png`})
 await page.locator('[data-projection]').click()
 check('Retour au mode normal',await page.locator('.section-index').isVisible())
 await page.setViewportSize({width:390,height:844});await page.goto(url)
 await page.evaluate(()=>document.fonts.ready)
 check('Mobile sans débordement',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 check('Sommaire mobile visible',await page.locator('.section-index').isVisible())
 await page.screenshot({path:`rapports/pages-s26-${label}-mobile.png`})
 await page.locator('#methode').evaluate(n=>n.scrollIntoView({block:'start'}))
 await page.evaluate(()=>document.activeElement?.blur())
 await page.screenshot({path:`rapports/pages-s26-${label}-methode-mobile.png`})
 const target=await page.locator('header [data-workshop-return]').getAttribute('href')
 await page.locator('header [data-workshop-return]').click()
 check('Retour effectif à l’atelier',page.url()===new URL(target,url).href)
 await page.locator('#demonstration').waitFor({state:'attached'})
 check('Rubrique Démonstration de S26 retrouvée',await page.locator('#demonstration').count()===1)
 check('Aucune erreur JavaScript',errors.length===0)
 check('Aucune ressource en erreur',failed.length===0)
 await writeFile(`rapports/contrastes-pages-s26-${label}.json`,JSON.stringify(contrast,null,2)+'\n')
}finally{
 await writeFile(`rapports/recette-pages-s26-${label}.json`,JSON.stringify({url,date:new Date().toISOString(),checks,errors,failed,validationPedagogique:validationS26.status,decisionDate:validationS26.date},null,2)+'\n')
 await browser.close()
}
console.log(`${checks.length} contrôles Pages conformes (${label}).`)
