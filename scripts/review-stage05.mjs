import { chromium, devices } from '@playwright/test';
import { join, resolve } from 'node:path';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000';
const output = resolve(process.env.DEVON_EXHIBIT_SCREENSHOTS ?? 'docs/screenshots/etapa-05');
const spatialReview = process.env.DEVON_SPATIAL_REVIEW === '1';
const staging = await mkdtemp(join(tmpdir(), 'devon-stage05-'));
await mkdir(output, { recursive: true });

const chapters = [
  ['origem','A origem'], ['geologia','Origem geológica'], ['capadocia','Capadócia Nordestina'],
  ['localizacao','Localização e território'], ['territorio','O território'], ['conceito','Conceito arquitetônico'],
  ['implantacao','Implantação e setorização'], ['indicadores','O território em números'],
  ['hospedagem','Hospedagem e tipologias'], ['gastronomia','Gastronomia e recepção'],
  ['lazer','Lazer e bem-estar'], ['materiais','Materialidade'], ['sustentabilidade','Sustentabilidade'],
  ['galeria','Galeria arquitetônica'], ['transformacao','A transformação'], ['contemplacao','A contemplação'], ['creditos','Créditos acadêmicos'],
];

function installMetrics() {
  window.devonMetrics = {lcp:0,cls:0,draws:0};
  const observer = new PerformanceObserver(list=>{
    for(const entry of list.getEntries()) window.devonMetrics.lcp=entry.startTime;
  });
  observer.observe({type:'largest-contentful-paint',buffered:true});
  new PerformanceObserver(list=>{
    for(const entry of list.getEntries()) if(!entry.hadRecentInput) window.devonMetrics.cls+=entry.value;
  }).observe({type:'layout-shift',buffered:true});
  const prototype = WebGL2RenderingContext.prototype;
  for (const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']) {
    const render = prototype[name];
    prototype[name] = function (...args) {
      window.devonMetrics.draws++;
      return render.apply(this,args);
    };
  }
}

const desktop={viewport:{width:1440,height:900}};
const mobile={...devices['iPhone 13'],viewport:{width:390,height:844}};
const browser = await chromium.launch();
const selectedProfiles = process.env.DEVON_REVIEW_PROFILES?.split(',');
const metricsPath = join(output,'medicoes.json');
const measurements = selectedProfiles ? await readFile(metricsPath,'utf8')
  .then(JSON.parse).catch(error=>{ if(error.code==='ENOENT') return {}; throw error; }) : {};

try {
  for(const [profile,device,throttle] of [
    ['desktop',desktop,false],['mobile',mobile,false],['mobile-limitado',mobile,true],
    ...(process.env.DEVON_PREWARM==='1' ? [['mobile-com-antecipacao', mobile, true]] : []),
  ]) {
    if(selectedProfiles && !selectedProfiles.includes(profile)) continue;
    const context=await browser.newContext({
      ...device,
      ...(throttle?{}:{recordVideo:{dir:staging,size:profile==='desktop'?{width:1120,height:700}:device.viewport}}),
    });
    await context.addInitScript(installMetrics);
    const page=await context.newPage();

    if(throttle) {
      const cdp=await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
      await cdp.send('Network.emulateNetworkConditions',{
        offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,
      });
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    }

    await page.goto(baseURL,{waitUntil:'load'});
    await page.waitForFunction(()=>document.querySelector('#chegada img')?.naturalWidth>0);
    await page.waitForTimeout(throttle?2500:1100);
    const hero=await page.evaluate(()=>({
      ...window.devonMetrics,
      jsBytes:performance.getEntriesByType('resource').filter(x=>x.name.endsWith('.js')).reduce((sum,x)=>sum+x.transferSize,0),
      heroBytes:performance.getEntriesByType('resource').find(x=>x.name.includes('/renders/a01'))?.transferSize ?? 0,
      canvasAtHero:document.querySelectorAll('canvas').length,
    }));

    if(!throttle) {
      const menu=page.getByRole('button',{name:'Menu',exact:true});
      for(const [id,label] of chapters) {
        await menu.click();
        await page.getByRole('dialog',{name:'Capítulos'}).getByRole('link',{name:label,exact:true}).click();
        const section=page.locator('#'+id);
        if(id==='geologia') {
          await section.locator('canvas').waitFor({state:'visible',timeout:30000});
          if (spatialReview) {
            for (const [ratio, phase] of [[0,'descoberta'],[.17,'aproximacao'],[.32,'tempo'],[.49,'separacao'],[.66,'exploracao'],[.79,'reuniao'],[.999,'paisagem']]) {
              const destination = await section.evaluate((element,p)=>{
                const room=element.querySelector('[data-geology-room]');
                const start=element.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(room).top);
                const destination=start+(element.offsetHeight-room.offsetHeight)*p;
                window.scrollTo({top:destination,behavior:'smooth'});
                return destination;
              },ratio);
              await page.waitForTimeout(850);
              await page.evaluate(top=>window.scrollTo({top,behavior:'instant'}),destination);
              await page.waitForTimeout(500);
              await page.screenshot({path:join(output,`${profile}-geologia-${phase}.jpg`),quality:88,scale:'css'});
            }
          } else {
            await section.getByRole('button',{name:'Separar camadas'}).click();
            await section.locator('.specimen-display').evaluate(e=>e.scrollIntoView({block:'center'}));
          }
        }
        if(id==='implantacao') {
          await section.getByRole('button',{name:'Setores',exact:true}).click();
          await section.getByRole('button',{name:'Destacar Lazer'}).click();
        }
        if(id==='hospedagem') await section.getByRole('button',{name:'Próximo →'}).click();
        if(id==='transformacao') {
          await section.evaluate(element=>{
            const top=element.getBoundingClientRect().top+window.scrollY;
            const distance=element.offsetHeight-(element.firstElementChild?.getBoundingClientRect().height ?? innerHeight);
            window.scrollTo({top:top+distance*.75,behavior:'smooth'});
          });
        }
        if(id==='materiais') await section.getByRole('button',{name:'Vidro',exact:true}).click();
        await page.waitForTimeout(700);
      }
    }

    const geology=page.locator('#geologia');
    await page.waitForFunction(() => document.querySelector("#cinema")?.hasAttribute("data-motion"));
    if(profile==='mobile-com-antecipacao') {
      await geology.locator('.specimen-display').evaluate(element => {
        window.scrollTo(0,Math.max(120,element.getBoundingClientRect().top+scrollY-innerHeight-550));
      });
      await page.waitForTimeout(2700);
    }
    const start=Date.now();
    await geology.locator('.specimen-display').evaluate(e=>e.scrollIntoView({block:'center'}));
    await geology.locator('canvas').waitFor({state:'visible',timeout:30000});
    const canvasMs=Date.now()-start;
    await page.waitForTimeout(1900);
    const settledDraws=await page.evaluate(()=>window.devonMetrics.draws);
    await page.waitForTimeout(750);
    const idleDraws=await page.evaluate(previous=>window.devonMetrics.draws-previous,settledDraws);

    measurements[profile]={...hero,canvasMs,settledDraws,idleDraws};
    if(!throttle && process.env.DEVON_RECORD_PRESENTATION==='1') {
      await page.getByRole('button',{name:'Menu',exact:true}).click();
      await page.getByRole('button',{name:'Modo de apresentação ↗'}).click();
      const presentation=page.getByRole('complementary',{name:'Modo de apresentação'});
      await presentation.getByRole('button',{name:'Capítulo anterior'}).click();
      await page.waitForTimeout(1000);
      await presentation.getByRole('button',{name:'Sair',exact:true}).click();
    }
    const video=page.video();
    await context.close();
    if(video) await video.saveAs(join(output,`navegacao-${profile}.webm`));
    await writeFile(metricsPath,JSON.stringify(measurements,null,2)+'\n');
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(measurements,null,2));
