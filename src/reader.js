export async function openDocument(url,title) {
  const dialog=document.querySelector('#document-dialog')
  document.querySelector('#document-title').textContent=title
  const text=document.querySelector('#document-text')
  text.textContent='Chargement du document…'
  const download=document.querySelector('#document-download')
  download.href=url
  document.querySelector('#copy-status').textContent=''
  dialog.showModal()
  try {
    const response=await fetch(url)
    if(!response.ok) throw new Error(`HTTP ${response.status}`)
    text.textContent=await response.text()
  } catch(error) {
    text.textContent=`Document indisponible : ${error.message}. Vous pouvez réessayer ou utiliser le téléchargement.`
  }
  document.querySelector('[data-copy-document]').onclick=async()=>{
    try {await navigator.clipboard.writeText(text.textContent);document.querySelector('#copy-status').textContent='Texte copié.'}
    catch {document.querySelector('#copy-status').textContent='Copie indisponible. Sélectionnez le texte manuellement.'}
  }
}
