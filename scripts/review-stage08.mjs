import { chromium, devices } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const out=process.env.DEVON_EXHIBIT_SCREENSHOTS ?? 'docs/screenshots/etapa-08';
const url=process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000';
const mode=process.argv[2] ?? 'interacoes';
const profile=process.argv[3] ?? 'desktop';
const viewport=profile==='desktop'?{width:1440,height:900}:{width:390,height:844};
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
try {
  const context=await browser.newContext({
    ...(profile==='mobile'?devices['iPhone 13']:{}),viewport,
    ...(mode==='capturas'?{}:{recordVideo:{dir:out,size:profile==='desktop'?{width:960,height:600}:viewport}}),
  });
  const page=await context.newPage();
  const capture=async name=>{
    if(mode==='rolagem') return;
    await page.waitForTimeout(420);
    await page.screenshot({path:join(out,`${profile}-${name}.jpg`),scale:'css',quality:86});
  };
  await page.goto(url);
  await page.locator('#cinema[data-motion]').waitFor();
  await page.waitForTimeout(1100);
  if(mode==='rolagem') {
    await page.evaluate(async()=>{
      const speed=450;
      const start=performance.now();
      await new Promise(resolve=>{
        function step(now){
          const max=document.documentElement.scrollHeight-innerHeight;
          const y=(now-start)/1000*speed;
          scrollTo({top:Math.min(y,max),behavior:'instant'});
          if(y<max) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });
    });
    await page.waitForTimeout(850);
  } else {
    const menu=page.getByRole('button',{name:'Menu',exact:true});
    const chapter=async name=>{
      await menu.click();
      await page.getByRole('dialog',{name:'Capítulos'}).getByRole('link',{name,exact:true}).click();
    };
    await menu.click();
    await capture('menu');
    await page.keyboard.press('Escape');
    await chapter('Origem geológica');
    await page.locator('.geology-room').evaluate(room=>{
      const section=room.parentElement;
      const start=scrollY+section.getBoundingClientRect().top-parseFloat(getComputedStyle(room).top);
      scrollTo({top:start+.31*(section.clientHeight-room.clientHeight),behavior:'instant'});
    });
    await page.locator('[data-geology-phase="Tempo profundo"]').waitFor();
    await page.locator('#geologia canvas').waitFor();
    await capture('geologia-tempo');
    await chapter('Consulta arquitetônica');
    await capture('consulta');
    const atlas=page.locator('#atlas-implantacao');
    await atlas.getByRole('button',{name:'Setores',exact:true}).click();
    await atlas.getByRole('button',{name:'Destacar Lazer'}).click();
    await capture('setores');
    await atlas.getByRole('button',{name:'Planta de bem-estar',exact:true}).click();
    await capture('setor-planta');
    const sequence=page.locator('.implantation-sequence');
    for(const [index,name] of ['terreno','implantacao','caminhos','setorizacao','descoberta','experiencia'].entries()){
      await sequence.evaluate((element,n)=>{
        const room=element.firstElementChild;
        const start=scrollY+element.getBoundingClientRect().top-parseFloat(getComputedStyle(room).top);
        scrollTo({top:start+(n+.38)/6*(element.clientHeight-room.clientHeight),behavior:'instant'});
      },index);
      await page.locator(`.implantation-sequence[data-phase="${index+1}"]`).waitFor();
      await capture(`implantacao-${name}`);
    }
    await chapter('Hospedagem e tipologias');
    await capture('tipologias');
    const chalet=page.locator('.chalet').first();
    await chalet.getByRole('button',{name:'Planta',exact:true}).click();
    await capture('chale-planta');
    await chalet.getByRole('button',{name:'Perspectiva',exact:true}).click();
    await capture('chale-perspectiva');
    await page.getByText('Comparar plantas de chalés',{exact:true}).click();
    await page.getByLabel('Planta 2').selectOption({label:'Padrão acessível'});
    await page.locator('.comparison-grid').scrollIntoViewIfNeeded();
    await capture('comparacao');
    await chapter('Sustentabilidade');
    await page.getByRole('button',{name:'Conforto passivo',exact:true}).click();
    await capture('sustentabilidade');
    await chapter('Uma jornada pelo Devon');
    await capture('jornada');
    for(const i of [0,1,3,4,5,6]){
      await page.locator('.journey-frame').nth(i).scrollIntoViewIfNeeded();
      await capture(`jornada-${i+1}`);
    }
  }
  const video=page.video();
  await context.close();
  if(video) {
    await video.saveAs(join(out,`${mode}-${profile}.webm`));
    await video.delete();
  }
} finally { await browser.close(); }
