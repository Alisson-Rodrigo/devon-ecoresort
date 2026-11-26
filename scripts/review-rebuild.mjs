import { chromium, devices } from '@playwright/test';
import { mkdir, writeFile, copyFile } from 'node:fs/promises';
import { join } from 'node:path';
const output = 'output/playwright/devon-rebuild';
const url = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000';
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const report = { url, profiles: {}, errors: [] };
async function scroll(page, destination, duration) {
  await page.evaluate(({destination,duration}) => new Promise(resolve => {
    const from = scrollY, started = performance.now();
    function frame(now) {
      const progress = Math.min(1,(now-started)/duration);
      scrollTo({top:from+(destination-from)*progress,behavior:'instant'});
      if(progress<1) requestAnimationFrame(frame); else resolve();
    }
    requestAnimationFrame(frame);
  }), {destination,duration});
}
try {
  for (const profile of ['desktop','mobile']) {
    const viewport = profile === 'desktop' ? {width:1440,height:900} : {width:390,height:844};
    const options = {...(profile === 'mobile' ? devices['iPhone 13'] : {}),viewport};
    const context = await browser.newContext({...options,recordVideo:{dir:join(output,'raw'),size:viewport}});
    const page = await context.newPage();
    page.on('pageerror', error => report.errors.push(error.message));
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await page.locator('[data-home-motion]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.screenshot({path:join(output,`${profile}-chegada.jpg`),quality:90});
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    // Real continuous scroll with a frame for every step. No menu jumps.
    await scroll(page,height-viewport.height,profile==='desktop'?26000:24000);
    await page.waitForTimeout(400);
    await scroll(page,0,10000);
    await page.waitForTimeout(300);
    const video=page.video(); await context.close();
    await video.saveAs(join(output,`${profile}-rolagem.webm`)); await video.delete();

    const stillContext=await browser.newContext(options);
    const still=await stillContext.newPage();
    await still.goto(url,{waitUntil:'domcontentloaded'});
    await still.locator('[data-home-motion]').waitFor();
    await still.evaluate(() => document.fonts.ready);
    // Load every gallery frame through its real controls.
    await still.locator('#sentir').scrollIntoViewIfNeeded();
    for (let i=0;i<3;i++) {await still.getByRole('button',{name:'Próxima fotografia'}).click();await still.waitForTimeout(450);}
    await still.locator('.dh-gallery-rail').evaluate(node=>node.scrollTo({left:0,behavior:'instant'}));
    for(const id of ['origem','territorio','sentir','materiais','contemplacao','creditos']) {
      await still.locator('#'+id).evaluate(node=>scrollTo({top:scrollY+node.getBoundingClientRect().top-document.querySelector('.dh-header').clientHeight-20,behavior:'instant'}));
      await still.waitForTimeout(250);
      await still.screenshot({path:join(output,`${profile}-${id}.jpg`),quality:88});
    }
    for(const [name,selector,start,end] of [['expansao','.dh-expand',.95,.18],['galeria','.dh-gallery',.95,.18],['materia','.dh-material-main',.95,.2],['dia-noite','.dh-day-night',.65,.65]]) {
      const range=await still.locator(selector).evaluate((node,edges)=>{
        const r=node.getBoundingClientRect(), top=scrollY+r.top;
        return [top-innerHeight*edges[0],top+(node.matches('.dh-day-night')?r.height:0)-innerHeight*edges[1]];
      },[start,end]);
      for(const percent of [0,25,50,75,100]) {
        await still.evaluate(y=>scrollTo({top:y,behavior:'instant'}),range[0]+(range[1]-range[0])*percent/100);
        await still.waitForTimeout(100);
        await still.screenshot({path:join(output,`${profile}-${name}-${percent}.jpg`),quality:84});
      }
    }
    await still.evaluate(() => scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
    await still.waitForTimeout(150);
    await still.screenshot({path:join(output,`${profile}-completo.jpg`),fullPage:true,quality:88});
    // Separate static reading artifact includes both day and night without masks.
    await still.goto(`${url}/leitura/filme`,{waitUntil:'domcontentloaded'});
    await still.evaluate(async()=>{for(const image of document.images)image.loading='eager';await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));await document.fonts.ready;});
    await still.screenshot({path:join(output,`${profile}-leitura.jpg`),fullPage:true,quality:88});
    report.profiles[profile]={viewport,animatedHeight:height,readingHeight:await still.evaluate(()=>document.documentElement.scrollHeight)};
    await stillContext.close();
  }
  const interactionContext=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:join(output,'raw'),size:{width:1440,height:900}}});
  const interaction=await interactionContext.newPage();await interaction.goto(url);
  await interaction.getByRole('button',{name:'Menu',exact:true}).click();await interaction.waitForTimeout(500);
  await interaction.getByRole('dialog').getByRole('link',{name:'A experiência',exact:true}).click();await interaction.waitForTimeout(500);
  for(let i=0;i<3;i++){await interaction.getByRole('button',{name:'Próxima fotografia'}).click();await interaction.waitForTimeout(600);}
  await interaction.locator('.dh-gallery-rail').focus();await interaction.keyboard.press('ArrowLeft');await interaction.waitForTimeout(500);
  await interaction.getByRole('button',{name:'Menu',exact:true}).click();await interaction.keyboard.press('Escape');await interaction.waitForTimeout(400);
  const video=interaction.video();await interactionContext.close();await video.saveAs(join(output,'interacoes.webm'));await video.delete();
  for(const name of ['chegada','territorio','sentir','materiais','small']) {
    await copyFile(`/tmp/devon-before-${name}.png`,join(output,`antes-${name}.png`)).catch(()=>{});
  }
  const small=await browser.newPage({viewport:{width:320,height:568}});await small.goto(`${url}/#sentir`);await small.waitForTimeout(300);await small.screenshot({path:join(output,'depois-small.png')});await small.close();
  await writeFile(join(output,'revisao.json'),JSON.stringify(report,null,2)+'\n');
} finally {await browser.close();}
