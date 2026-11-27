import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const output='output/playwright/devon-rebuild';
const url=process.env.PLAYWRIGHT_BASE_URL??'http://127.0.0.1:3000';
await mkdir(output,{recursive:true});
const browser=await chromium.launch();
try {
  const measurements=[];
  for(let iteration=0;iteration<3;iteration++) {
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
    const page=await context.newPage();const client=await context.newCDPSession(page);
    await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});
    await client.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
    await client.send('Emulation.setCPUThrottlingRate',{rate:4});
    await page.addInitScript(()=>{
      window.__devonMetrics={lcp:0,cls:0};
      new PerformanceObserver(list=>{for(const entry of list.getEntries()) {window.__devonMetrics.lcp=entry.startTime;window.__devonMetrics.lcpElement=entry.element?.outerHTML.slice(0,250);}}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__devonMetrics.cls+=entry.value;}).observe({type:'layout-shift',buffered:true});
    });
    await page.goto(url,{waitUntil:'load'});await page.waitForTimeout(2000);
    measurements.push(await page.evaluate(()=>({...window.__devonMetrics,resources:performance.getEntriesByType('resource').map(({name,transferSize,initiatorType,startTime,responseEnd,duration})=>({name:new URL(name).pathname,transferSize,initiatorType,startTime,responseEnd,duration})),navigation:performance.getEntriesByType('navigation')[0].toJSON()})));
    await context.close();
  }
  await writeFile(`${output}/metricas.json`,JSON.stringify({profile:{viewport:'390×844',cache:false,latencyMs:150,downloadBytesPerSecond:200000,uploadBytesPerSecond:93750,cpuSlowdown:4},measurements,INP:'Não medido: sem amostragem de interações Event Timing suficiente.'},null,2)+'\n');

  const audits=[];
  for(const [name,viewport] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
    const page=await browser.newPage({viewport});await page.goto(url);await page.addScriptTag({path:'/tmp/devon-a11y/node_modules/axe-core/axe.min.js'});
    for(const state of ['page','menu']) {
      if(state==='menu')await page.getByRole('button',{name:'Menu',exact:true}).click();
      audits.push({profile:name,state,...await page.evaluate(async()=>{const {violations,incomplete,passes}=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return{violations,incomplete,passes:passes.length};})});
    }
    await page.close();
  }
  await writeFile(`${output}/acessibilidade.json`,JSON.stringify(audits,null,2)+'\n');
  console.log(JSON.stringify({lcp:measurements.map(x=>x.lcp),cls:measurements.map(x=>x.cls),axe:audits.map(x=>({profile:x.profile,state:x.state,violations:x.violations.map(v=>({id:v.id,count:v.nodes.length}))}))},null,2));
} finally {await browser.close();}
