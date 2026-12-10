import { expect,test } from '@playwright/test';
test('keeps the FORME composition contained across the required viewport matrix',async({page},info)=>{
 test.skip(info.project.name!=='desktop','A mesma matriz já inclui os perfis mobile.');test.setTimeout(120000);
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));await page.goto('/');
 for(const [width,height]of[[360,800],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080],[844,390]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(150);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),`${width}×${height}`).toBe(width);
  for(const selector of ['.forme-render-collage','.forme-interior-toolbar','.forme-interior-rail','.forme-chalet-catalog','.forme-chalet-visual:visible']){
   const elements=page.locator(selector);const count=await elements.count();expect(count,`${selector} em ${width}`).toBeGreaterThan(0);
   for(let index=0;index<count;index++){const bounds=await elements.nth(index).boundingBox();expect(bounds,`${selector} #${index} em ${width}`).not.toBeNull();expect(bounds!.x).toBeGreaterThanOrEqual(0);expect(bounds!.x+bounds!.width,`${selector} #${index} em ${width}`).toBeLessThanOrEqual(width+1);}
  }
  const sections=page.locator('.theme-forme main > section');
  const overlaps=await sections.evaluateAll(nodes=>nodes.slice(1).map((node,index)=>nodes[index].getBoundingClientRect().bottom-node.getBoundingClientRect().top));expect(overlaps.every(value=>value<=1)).toBeTruthy();
  for(const h of await page.locator('.theme-forme main h1,.theme-forme main h2:not(dialog h2)').all()){
   await h.scrollIntoViewIfNeeded();const r=await h.boundingBox();expect(r).not.toBeNull();expect(r!.x).toBeGreaterThanOrEqual(0);expect(r!.x+r!.width).toBeLessThanOrEqual(width+1);
  }
 }
 expect(errors).toEqual([]);
});
test('keeps direct anchors, reload, resize and native links working',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));await page.goto('/#hospedagem');await expect(page.locator('#forme-project-title')).toBeInViewport();await page.reload();await expect(page.locator('#forme-project-title')).toBeInViewport();
 await page.setViewportSize({width:768,height:1024});await page.setViewportSize({width:390,height:844});await page.locator('#creditos').scrollIntoViewIfNeeded();await page.getByRole('link',{name:'Voltar ao início ↑'}).click();await expect(page.locator('#forme-title')).toBeInViewport();
 const license=await page.request.get('/licenses/FORME-MIT.txt');expect(license.ok()).toBeTruthy();expect(await license.text()).toContain('Copyright (c) 2026 Somnath Khadanga');expect(errors).toEqual([]);
});
