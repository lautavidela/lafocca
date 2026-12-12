import {chromium} from 'playwright-core'
import sharp from 'sharp'
import {mkdir} from 'node:fs/promises'

const browser=await chromium.launch({channel:'chrome'})
const out='.impeccable/review/site'
await mkdir(out,{recursive:true})
try{
const sizes=[[1440,900],[390,844],[768,1024],[1920,1080],[1366,768],[360,800]]
for(const [width,height] of sizes){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
 const base='http://127.0.0.1:4173/'
 p.on('pageerror',e=>console.log('ERR',e.message))
 p.on('console',m=>{if(m.type()==='error') console.log(m.text())})
 const parts=[]
 const w=width>=1300?405:width<=390?198:310
 const h=Math.round(height*w/width)
 async function shot(name,sel){
   if(sel) await p.locator(sel).first().evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}))
   if(sel==='#modo') await p.waitForTimeout(660)
   await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&i.getBoundingClientRect().top<innerHeight&&i.getBoundingClientRect().bottom>0).map(i=>i.decode().catch(()=>null)))})
   const path=out+'/'+name+'-'+width+'.png'
   const screen=await p.screenshot({path})
   parts.push({input:await sharp(screen).resize(w,h).png().toBuffer(),top:h*Math.floor(parts.length/3),left:w*(parts.length%3)})
 }
 await p.goto(base)
 await shot('home')
 for(const id of ['la-focca','focaccias','capas','abrir','vermuteria','modo','como','ubicacion']){
   if(id==='capas') await p.locator('.stack-actions button').click()
   if(id==='modo'){
     await p.emulateMedia({reducedMotion:'no-preference'})
     await p.waitForSelector('#modo.is-live')
     await p.waitForTimeout(400)
   }
   if(id==='capas'){
     await p.locator('#capas').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}))
     await p.locator('.stack-actions button').click()
     await p.waitForTimeout(150)
     await p.screenshot({path:out+'/cerrada-'+width+'.png'})
     await p.locator('.stack-actions button').click()
   }
   await shot(id,'#'+id)
   if(id==='modo') await p.emulateMedia({reducedMotion:'reduce'})
 }
 await p.goto(base+'menu/')
 await shot('menu')
 await p.screenshot({path:out+'/carta-'+width+'.png',fullPage:true})
 await p.locator('.entry').nth(1).click()
 await shot('detalle')
 await p.locator('.add').click()
 await p.locator('.dock').click()
 await shot('pedido')
 await sharp({create:{width:w*3,height:h*4,channels:3,background:'#fff'}}).composite(parts).jpeg({quality:88}).toFile(out+'/muestra-'+width+'.jpg')
 await p.close()
 console.log(width)
}
}finally{await browser.close()}
