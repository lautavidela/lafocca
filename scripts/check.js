import {chromium} from 'playwright-core'
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {products, venue, ask} from '../src/data.js'
import sharp from 'sharp'

const out='.impeccable/review'
await mkdir(out,{recursive:true})
const browser=await chromium.launch(process.env.BROWSER_PATH ? {executablePath:process.env.BROWSER_PATH} : {channel:'chrome'})
const errors=[]
const sizes=[[1440,900],[1920,1080],[1366,768],[1024,768],[820,1180],[768,1024],[390,844],[360,800],[320,640],[844,390]]
const quick=process.argv.includes('--quick')
const url=id=>pathToFileURL(process.cwd()+'/dist/'+id+'.html').href
const page=await browser.newPage({reducedMotion:'reduce'})
page.on('console',msg=>{if(msg.type()==='error'||msg.type()==='warning')errors.push(msg.text())})
page.on('pageerror',err=>errors.push(err.message))
page.on('requestfailed',req=>{if(!req.failure().errorText.includes('ABORTED'))errors.push(req.url())})
try{
 for(const id of ['index','sandwich','modo','plan']) {
  for (const [width,height] of sizes) {
    if(quick && ![1440,390,768].includes(width))continue
    await page.setViewportSize({width,height})
    await page.goto(url(id))
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode()))})
    const metrics=await page.evaluate(()=>({
      width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,
      small:[...document.querySelectorAll('a:not(.skip-link),button,input')].filter(a=>a.clientWidth&&a.getBoundingClientRect().height<43).map(a=>a.className)
    }))
    if(metrics.width>width||metrics.height>height+2||metrics.small.length) console.log(id,width,height,metrics)
    if(metrics.width>width)errors.push('overflow '+id+' '+width)
    const name=out+'/'+id+'-'+width
    const shot=await page.screenshot({path:name+'.png',fullPage:true})
    await sharp(shot).resize({width:Math.min(width,850)}).jpeg({quality:87}).toFile(name+'.jpg')
  }
  console.log('capturas',id)
 }
 if(!quick){
  await page.setViewportSize({width:1366,height:768})
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto(url('index'))
  await page.keyboard.press('Tab')
  assert.equal(await page.locator(':focus').getAttribute('href'),'#top')
  for(const id of ['sandwich','modo','plan']){
    await page.locator('a.'+id).click()
    await page.waitForURL(url(id))
    assert.equal(await page.locator('.insta').getAttribute('href'),venue.instagram)
    assert.equal(await page.locator('.facts a').getAttribute('href'),venue.map)
    await page.waitForTimeout(1250)
    await page.screenshot({path:out+'/'+id+'-motion.png'})
    if(id==='sandwich'){
      const sticker=page.getByRole('button',{name:'Brindá con la foca'})
      await sticker.focus()
      await page.keyboard.press('Enter')
      assert.ok(await sticker.locator('.toast').evaluate(el=>el.getAnimations().length))
      await page.locator('input').first().focus()
      for(const product of products.slice(1)){
        await page.keyboard.press('ArrowRight')
        await page.locator('.showcase[data-product="'+product.id+'"]').waitFor({timeout:3500})
        assert.ok(await sticker.locator('.shades').evaluate(el=>el.getAnimations().length))
        await page.waitForTimeout(950)
        await page.screenshot({path:out+'/sandwich-'+product.id+'.jpg'})
        assert.equal(await page.locator('.order').getAttribute('href'),ask(product.name))
        assert.equal(await page.locator('.tag span').textContent(),product.name)
      }
      await page.locator('label').first().click()
      assert.equal(await page.locator('.order').getAttribute('href'),ask(products[0].name))
    }
    if(id==='modo'){
      await page.locator('.friend').click()
      assert.ok(await page.locator('.toast').evaluate(el=>el.getAnimations().length))
      await page.locator('.activate').click()
      await page.locator('dialog[open]').waitFor()
      assert.deepEqual(await page.locator('.dish').evaluateAll(list=>list.map(el=>el.getAttribute('href'))),products.map(p=>ask(p.name)))
      await page.keyboard.press('Escape')
      assert.ok(await page.locator('.activate:focus').count())
    }
    if(id==='plan'){
      assert.equal(await page.locator('.directions').getAttribute('href'),venue.map)
      for(const key of ['cenital','fachada','sesion','amigos']) {
        await page.locator('.swap').click()
        await page.locator('.main-photo .'+key).waitFor({timeout:3500})
        await page.waitForTimeout(750)
        await page.screenshot({path:out+'/plan-'+key+'.jpg'})
      }
    }
    await page.locator('.back').click()
    await page.waitForURL(url('index'))
  }
  const mobile=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  for(const id of ['sandwich','modo','plan']){
    await mobile.goto(url(id))
    if(id==='sandwich'){
      const sticker=mobile.getByRole('button',{name:'Brindá con la foca'})
      await sticker.tap()
      assert.equal(await sticker.locator('.toast').evaluate(el=>el.getAnimations().length),0)
      assert.equal(await sticker.locator('.flash').first().evaluate(el=>getComputedStyle(el).opacity),'1')
    }
    await mobile.locator(id==='modo'?'.activate':id==='plan'?'.swap':'input[value="boule"]').tap()
    await mobile.locator(id==='modo'?'dialog[open]':id==='plan'?'.main-photo .cenital':'.showcase[data-product="boule"]').waitFor({timeout:3500})
    await mobile.screenshot({path:out+'/'+id+'-touch.png'})
    if(id==='modo')await mobile.locator('.dismiss').tap()
  }
 }
 assert.deepEqual([...new Set(errors)].slice(0,4),[])
 console.log('OK')
}finally{await browser.close()}
