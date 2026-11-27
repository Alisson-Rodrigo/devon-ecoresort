import {chromium,devices} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const out='output/playwright/forme';const url=process.env.PLAYWRIGHT_BASE_URL??'http://127.0.0.1:3000';
await mkdir(out,{recursive:true});const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});const report={url,profiles:{},errors:[]};
async function continuous(page,to,duration){await page.evaluate(({to,duration})=>new Promise(resolve=>{const from=scrollY,start=performance.now();function frame(now){const fraction=Math.min(1,(now-start)/duration);scrollTo({top:from+(to-from)*fraction,behavior:'instant'});if(fraction<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);}),{to,duration});}
try{
 for(const name of ['desktop','mobile']){
  const viewport=name==='desktop'?{width:1440,height:900}:{width:390,height:844};
  const context=await browser.newContext({...name==='mobile'?devices['iPhone 13']:{},viewport,deviceScaleFactor:1,recordVideo:{dir:join(out,'raw'),size:viewport}});
  const page=await context.newPage();page.on('pageerror',error=>report.errors.push(error.message));page.on('console',message=>{if(message.type()==='error')report.errors.push(`${message.text()} (${message.location().url})`);});
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('.forme-hero-image img').evaluate(image=>image.decode());await page.waitForTimeout(2400);
  await page.screenshot({path:join(out,`${name}-chegada.jpg`),quality:90});
  const height=await page.evaluate(()=>document.documentElement.scrollHeight);await continuous(page,height-viewport.height,28000);await page.waitForTimeout(400);await continuous(page,0,10000);
  const video=page.video();await context.close();await video.saveAs(join(out,`${name}-rolagem.webm`));await video.delete();
  const stills=await browser.newContext({...name==='mobile'?devices['iPhone 13']:{},viewport,deviceScaleFactor:1});const still=await stills.newPage();await still.goto(url);await still.waitForTimeout(1000);
  for(const id of ['origem','territorio','hospedagem','sentir','galeria-renders','contemplacao','creditos']){await still.locator('#'+id).evaluate(node=>scrollTo({top:scrollY+node.getBoundingClientRect().top,behavior:'instant'}));await still.waitForTimeout(1000);await still.screenshot({path:join(out,`${name}-${id}.jpg`),quality:88});}
  for(const progress of [0,.25,.5,.75,1]){await still.locator('#territorio').evaluate((node,p)=>scrollTo({top:scrollY+node.getBoundingClientRect().top+(node.clientHeight-innerHeight)*p,behavior:'instant'}),progress);await still.waitForTimeout(950);await still.screenshot({path:join(out,`${name}-espacial-${progress*100}.jpg`),quality:85});}
  // Use the reading composition for the complete artifact, avoiding the sticky scroll reserve.
  await still.goto(`${url}/leitura/filme`);
  await continuous(still,height-viewport.height,1000);await still.evaluate(async()=>{for(const image of document.images)image.loading='eager';await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));await document.fonts.ready;});
  await still.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await still.waitForTimeout(1000);await still.screenshot({path:join(out,`${name}-full.jpg`),fullPage:true,quality:88});
  report.profiles[name]={viewport,height,overflow:await still.evaluate(()=>document.documentElement.scrollWidth-innerWidth)};await stills.close();
 }
 const interaction=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:join(out,'raw'),size:{width:1440,height:900}}});const page=await interaction.newPage();await page.goto(url);await page.locator('#territorio').scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Aproximação'}).click();await page.waitForTimeout(1000);await page.getByRole('button',{name:'Permanência'}).click();await page.waitForTimeout(1000);await page.getByRole('button',{name:'Seguir rolagem'}).click();await page.getByRole('button',{name:'Notas do projeto'}).click();await page.waitForTimeout(1200);await page.keyboard.press('Escape');await page.locator('#galeria-renders').scrollIntoViewIfNeeded();await page.getByRole('button',{name:'Próxima fotografia'}).click();await page.waitForTimeout(1000);const video=page.video();await interaction.close();await video.saveAs(join(out,'interacoes.webm'));await video.delete();
 await writeFile(join(out,'revisao.json'),JSON.stringify(report,null,2)+'\n');console.log(report);
}finally{await browser.close();}
