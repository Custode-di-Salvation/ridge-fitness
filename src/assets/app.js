const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}})
const controls=document.querySelector('.controls')
if(controls){
 const labels=controls.dataset.labels.split('|'),photo=document.querySelector('#slide')
 let i=0
 controls.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{
 i=(i+(k?1:-1)+labels.length)%labels.length
 photo.src='/assets/'+(i+1)+'-1660.webp'
 photo.alt=labels[i]
 controls.querySelector('output').textContent='0'+(i+1)+' / 09'
 })
}
const modal=document.querySelector('dialog')
if(modal){
 document.querySelectorAll('.gallery a').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 const img=modal.querySelector('img')
 img.src=a.href
 img.alt=a.firstElementChild.alt
 modal.showModal()
 })
 modal.onclick=e=>{if(e.target.tagName!=='IMG')modal.close()}
}
function showSection(){
 const target=document.getElementById(location.hash.slice(1))
 if(target?.matches('details')){target.open=true;target.scrollIntoView({block:'center'})}
}
showSection()
window.addEventListener('hashchange',showSection)
