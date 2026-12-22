import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
try {
 const p=await browser.newPage({viewport:{width:390,height:844},ignoreHTTPSErrors:process.env.PROXY_QA==='1'})
 p.setDefaultTimeout(9000)
 const base=process.env.APP_URL||'http://localhost:3000'
 await p.goto(base)
 await p.click('#example')
 await p.fill('[name="requests"]','2000')
 await p.reload()
 assert.equal(await p.inputValue('[name="requests"]'),'2000')
 await p.click('#work .primary')
 const headline=await p.textContent('#result h1')
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),390)
 await p.click('#share')
 const url=await p.locator('#url a').getAttribute('href')
 await p.goto(url)
 assert.equal(await p.textContent('#result h1'),headline)
 assert.equal(await p.locator('#lead').count(),0)
 const card=await p.locator('meta[property="og:image"]').getAttribute('content')
 const response=await p.goto(card)
 assert.equal(response.headers()['content-type'],'image/png')
 console.log('Mobile persistence, report, privacy and card OK',url)
}finally{await browser.close()}
