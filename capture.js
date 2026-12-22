import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
await mkdir('media',{recursive:true})
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
try{
 const ctx=await browser.newContext({viewport:{width:1360,height:900},recordVideo:{dir:'media',size:{width:1360,height:900}}})
 const page=await ctx.newPage()
 const shot=async name=>{
  await page.waitForTimeout(2000)
  await page.screenshot({path:'media/'+name+'.png'})
 }
 await page.goto(process.env.APP_URL||'http://localhost:3000')
 await page.waitForSelector('#lines select')
 await shot('home')
 await page.click('#example')
 await page.fill('[name=requests]','250000')
 await shot('workloads')
 await page.click('#work .primary')
 await page.waitForSelector('#result h1')
 await shot('report')
 await page.locator('#result .option').first().scrollIntoViewIfNeeded()
 await page.waitForTimeout(3000)
 await page.close()
 await page.video().saveAs('media/demo.webm')
 await page.video().delete()
 await ctx.close()
}finally{await browser.close()}
