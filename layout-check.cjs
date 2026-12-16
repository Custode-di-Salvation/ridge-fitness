const {chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 for(const width of [320,390,720,945,1131,1440,1920,2262]){
 await p.setViewportSize({width,height:900})
 let count=0
 for(const [path] of [[''],...require('./src/_data/gym.json').nav]){
 await p.goto('http://127.0.0.1:4178/'+(path?path+'/':''))
 await p.evaluate(()=>document.fonts.ready)
 const result=await p.evaluate(()=>{
 const blocks=[...document.querySelectorAll('details')]
 blocks.forEach(d=>d.open=true)
 const errors=[]
 if(document.documentElement.scrollWidth>innerWidth)errors.push('overflow')
 for(const e of document.querySelectorAll('main p,h1,h2,summary,.prices div,.btn,.row')){
 const r=e.getBoundingClientRect()
 if(r.left<0||r.right>innerWidth+1||e.scrollWidth>e.clientWidth+1)errors.push(e.innerText.slice(0,30))
 if(e.matches('.article p')&&Math.abs(r.width-e.parentElement.clientWidth+parseFloat(getComputedStyle(e.parentElement).paddingLeft)+parseFloat(getComputedStyle(e.parentElement).paddingRight))>1)errors.push('narrow '+e.innerText.slice(0,20))
 }
 return {n:blocks.length,errors}
 })
 count+=result.n
 if(result.errors.length){console.log(width,path,result.errors);process.exitCode=1}
 if(width===1440&&path==='domande-frequenti'){await p.evaluate(()=>document.querySelectorAll('details').forEach((d,i)=>d.open=i===2));await p.screenshot({path:'/tmp/faq-ridge.png',fullPage:true})}
 }
 console.log(width,count)
 }
 }finally{await b.close()}
})()
