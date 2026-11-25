import { chromium, devices } from '@playwright/test';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const out=process.env.DEVON_EXHIBIT_SCREENSHOTS ?? 'docs/screenshots/etapa-09';
const url=process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000';
const profile=process.argv[2] ?? 'desktop';
const mobile=profile==='mobile';
const transitions=process.argv[3]==='transicoes';
const viewport=mobile?{width:390,height:844}:{width:1440,height:900};
const staging=await mkdtemp(join(tmpdir(),'devon-stage09-'));
await mkdir(out,{recursive:true});
const browser=await chromium.launch();

try {
  const context=await browser.newContext({
    ...(mobile?devices['iPhone 13']:{}),viewport,
    recordVideo:{dir:staging,size:mobile?viewport:{width:960,height:600}},
  });
  const page=await context.newPage();
  await page.goto(url);
  await page.locator('[data-film-motion]').waitFor();
  await page.waitForFunction(()=>document.querySelector('#chegada picture img')?.naturalWidth>0);
  await page.waitForTimeout(1300);
  const sizing=await page.evaluate(()=>({
    viewport:innerHeight,
    document:document.documentElement.scrollHeight,
    acts:[...document.querySelectorAll('[data-act]')].map(element=>({
      id:element.id,top:scrollY+element.getBoundingClientRect().top,height:element.clientHeight,
    })),
  }));

  if(transitions) {
    const segments=[
      ['#chegada',.39],['#geologia',.8],['#territorio',.75],['#hospedagem',.78],
      ['#sentir',.75],['.film-material-ending',0],['#contemplacao',.12],
    ];
    for(const [selector,from] of segments) {
      await page.locator(selector).evaluate((element,ratio)=>{
        const top=scrollY+element.getBoundingClientRect().top;
        scrollTo({top:top+(element.clientHeight-innerHeight)*ratio,behavior:'instant'});
      },from);
      await page.waitForTimeout(600);
      await page.locator(selector).evaluate(element=>new Promise(resolve=>{
        const from=scrollY;
        const edge=scrollY+element.getBoundingClientRect().bottom-innerHeight+innerHeight*.26;
        const started=performance.now();
        function step(now){
          const fraction=Math.min(1,(now-started)/2400);
          scrollTo({top:from+(edge-from)*fraction,behavior:'instant'});
          if(fraction<1) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      }));
    }
  } else {
    await page.evaluate(async speed=>{
      const from=scrollY;
      const end=document.documentElement.scrollHeight-innerHeight;
      const start=performance.now();
      await new Promise(resolve=>{
        function step(now){
          const next=Math.min(end,from+(now-start)/1000*speed);
          scrollTo({top:next,behavior:'instant'});
          if(next<end) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });
    },mobile?520:450);

    await page.waitForTimeout(700);
    await page.evaluate(async speed=>{
      const from=scrollY;
      const start=performance.now();
      await new Promise(resolve=>{
        function step(now){
          const next=Math.max(0,from-(now-start)/1000*speed);
          scrollTo({top:next,behavior:'instant'});
          if(next>0) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });
    },mobile?950:840);
  }
  const video=page.video();
  await context.close();
  await video.saveAs(join(out,`${transitions?'transicoes':'navegacao'}-${profile}.webm`));
  await video.delete();

  if(!transitions) {
    const stills=await browser.newPage({...(mobile?devices['iPhone 13']:{}),viewport});
    await stills.goto(url);
    await stills.locator('[data-film-motion]').waitFor();
    const checkpoints=[
      ['abertura','#chegada',0],['saida-hero','#chegada',.76],['tempo-profundo','#geologia',.31],
      ['geologia-paisagem','#geologia',.96],['paisagem-arquitetura','#territorio',.35],['arquitetura-habitar','#territorio',.94],
      ['habitar','#hospedagem',.53],['habitar-sentir','#hospedagem',.94],['sentir-piscinas','#sentir',.38],
      ['sentir-spa','#sentir',.69],['sentir-materia','#sentir',.94],['materialidade','.film-material-room',0],
      ['materia-contemplacao','.film-material-ending',.6],['dia-noite','#contemplacao',.42],['contemplacao','#contemplacao',.96],
    ];
    for(const [name,selector,ratio] of checkpoints) {
      await stills.locator(selector).evaluate((el,p)=>{
        const start=scrollY+el.getBoundingClientRect().top-(el.matches('.film-material-room')?document.querySelector('.film-header').clientHeight:0);
        scrollTo({top:start+Math.max(0,el.clientHeight-innerHeight)*p,behavior:'instant'});
      },ratio);
      await stills.waitForTimeout(600);
      await stills.screenshot({path:join(out,`${profile}-${name}.jpg`),scale:'css',quality:86});
    }
    await stills.goto(`${url}/projeto`);
    await stills.locator('#cinema[data-motion]').waitFor();
    const technical=await stills.evaluate(()=>document.documentElement.scrollHeight);
    await writeFile(join(out,`dimensoes-${profile}.json`),JSON.stringify({...sizing,technical},null,2)+'\n');
  }
} finally { await browser.close(); }
