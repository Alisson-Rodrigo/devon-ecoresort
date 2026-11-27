import { expect, test } from '@playwright/test';

test('uses a single-page Devon experience without technical navigation',async({page,isMobile})=>{
  const response=await page.goto('/');
  expect(await response!.text()).toContain('Capadócia Nordestina');
  await expect(page.locator('.theme-forme main > section')).toHaveCount(7);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Um lugar para sentir.');
  await expect(page.getByText('380 milhões de anos em paisagem.',{exact:true})).toBeVisible();
  await expect(page.locator('.forme-logo img')).toHaveAttribute('src','/brand/devon-ivory.svg');
  await expect(page.locator('canvas,.dh-header,.devon-home')).toHaveCount(0);
  if(isMobile){
    const menu=page.getByRole('button',{name:'Menu',exact:true});await menu.click();
    await page.getByRole('dialog',{name:'Experiência Devon'}).getByRole('link',{name:'Habitar',exact:true}).click();
    await expect(page).toHaveURL(/#hospedagem$/);await expect(page.locator('#hospedagem')).toBeFocused();
    await page.goto('/');await menu.click();await page.keyboard.press('Escape');await expect(menu).toBeFocused();
  }else{
    await page.getByRole('navigation',{name:'Navegação Devon'}).getByRole('link',{name:'Arquitetura',exact:true}).click();
    await expect(page).toHaveURL(/#territorio$/);
  }
  await expect(page.locator('.theme-forme a[href^="/projeto"], .theme-forme a[href^="/leitura/projeto"]')).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Notas do projeto'})).toHaveCount(0);
});

test('preserves FORME scroll chapters, manual views and reversibility with official images',async({page})=>{
  await page.goto('/');const section=page.locator('#territorio');
  for(const [ratio,index] of [[.02,0],[.45,1],[.9,2],[.45,1],[.02,0]]){
    await section.evaluate((node,progress)=>scrollTo({top:scrollY+node.getBoundingClientRect().top+(node.clientHeight-innerHeight)*progress,behavior:'instant'}),ratio);
    await expect(section).toHaveAttribute('data-view',String(index));
    await expect(section.locator('.forme-spatial-photo.is-active img')).toHaveAttribute('src', ['/renders/a03.webp','/renders/a06.webp','/renders/a07.webp'][index]);
  }
  await section.getByRole('button',{name:'Permanência'}).click();await expect(section).toHaveAttribute('data-view','2');
  await section.evaluate(node=>scrollTo({top:scrollY+node.getBoundingClientRect().top,behavior:'instant'}));
  await expect(section).toHaveAttribute('data-view','2');await section.getByRole('button',{name:'Seguir rolagem'}).click();await expect(section).toHaveAttribute('data-view','0');
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
});

test('reveals eight verified renders through opacity only while scrolling',async({page})=>{
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  const sequence=page.getByRole('region',{name:'Experiência Devon em renderizações'});
  await expect(sequence.locator('figure')).toHaveCount(8);
  for(const figure of await sequence.locator('figure').all()){
    await figure.scrollIntoViewIfNeeded();
    const photo=figure.locator('.forme-photo');
    await expect(photo).toHaveCSS('opacity','1');
    await expect(photo).toHaveCSS('transform','none');
    await expect(figure.locator('img')).toHaveCSS('transform','none');
    await expect.poll(()=>figure.locator('img').evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  for(const reveal of await page.locator('[data-forme-reveal]').all())await expect(reveal).toHaveCSS('transform','none');
  const rail=page.getByLabel('Carrossel de ambientes Devon',{exact:true});
  await rail.scrollIntoViewIfNeeded();
  await rail.evaluate(node=>node.scrollTo({left:0,behavior:'instant'}));
  await expect(page.getByRole('button',{name:'Ambiente anterior',exact:true})).toBeDisabled();
  await page.getByRole('button',{name:'Próximo ambiente',exact:true}).click();
  await expect(page.locator('.forme-interior-toolbar > span')).toHaveText('02 / 04');
  await expect.poll(()=>rail.evaluate(node=>node.scrollLeft)).toBeGreaterThan(0);
  await rail.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.forme-interior-toolbar > span')).toHaveText('03 / 04');
  expect(errors).toEqual([]);
});

test('supports reduced motion, static reading and no JavaScript without WebGL',async({page,browser})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  await expect(page.locator('#territorio')).toHaveAttribute('data-static','true');
  await expect(page.locator('.forme-spatial-photo')).toHaveCount(3);
  for(const photo of await page.locator('.forme-spatial-photo').all())await expect(photo).toHaveCSS('opacity','1');
  const context=await browser.newContext({javaScriptEnabled:false,viewport:page.viewportSize()!});
  try{const staticPage=await context.newPage();await staticPage.goto(page.url());await expect(staticPage.locator('main > section')).toHaveCount(7);await expect(staticPage.locator('h1')).toHaveCSS('opacity','1');await expect(staticPage.getByRole('button',{name:'Notas do projeto'})).toBeHidden();const last=staticPage.getByRole('img',{name:'Lago e arquitetura iluminada à noite'});await last.scrollIntoViewIfNeeded();await expect.poll(()=>last.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);await expect(staticPage.locator('canvas')).toHaveCount(0);await expect(staticPage.locator('.forme-chalet-panel:visible')).toHaveCount(6);}finally{await context.close();}
  await page.goto('/leitura/filme');await expect(page.locator('.theme-forme')).toHaveAttribute('data-reading','true');
});


test('explores official chalet typologies with plans and keyboard navigation',async({page})=>{
 await page.goto('/#hospedagem');
 const catalogue=page.locator('.forme-chalet-catalog');
 await expect(catalogue.getByRole('tab')).toHaveCount(6);
 await catalogue.getByRole('tab',{name:'Premium acessível',exact:true}).click();
 const panel=catalogue.getByRole('tabpanel',{name:'Premium acessível',exact:true});
 await expect(panel).toBeVisible();
 await panel.getByRole('button',{name:'Ver planta',exact:true}).click();
 await expect(panel.locator('img')).toHaveAttribute('src','/exhibit/chalets/premium-acessivel-planta.webp');
 await expect.poll(()=>panel.locator('img').evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 await catalogue.getByRole('button',{name:'Próximo chalé',exact:true}).click();
 await expect(catalogue.getByRole('tabpanel',{name:'Familiar',exact:true})).toBeVisible();
 await catalogue.getByRole('tab',{name:'Familiar',exact:true}).focus();
 await page.keyboard.press('End');
 await expect(catalogue.getByRole('tab',{name:'Padrão acessível',exact:true})).toBeFocused();
 await expect(catalogue.getByRole('tabpanel',{name:'Padrão acessível',exact:true})).toBeVisible();
 await page.keyboard.press('Home');
 await expect(catalogue.getByRole('tabpanel',{name:'Presidencial',exact:true})).toBeVisible();
});
