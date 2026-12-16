const {chromium}=require('playwright-core');
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage();p.on('pageerror',console.error);p.on('response',r=>{if(r.status()>399)console.log(r.url())})
for(let width of [1440,390,800]){
await p.setViewportSize({width,height:900})
for(let path of ['',...require('./src/_data/gym.json').nav.map(n=>n[0]+'/')]){
await p.goto('http://127.0.0.1:4178/'+path);await p.evaluate(()=>document.fonts.ready)
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) console.log('overflow',width,path)
if(!path){await p.screenshot({path:'/tmp/fit'+width+'.png'});await p.click('.controls button:last-child');if(width<1000)await p.click('#menu')}
if(path==='spazi/'){await p.click('.gallery a');await p.keyboard.press('Escape')}
if(path==='regolamento/')await p.click('summary')
}console.log(width,'ok')}
}finally{await b.close()}})()
