import { expect, test } from '@playwright/test';

test('uses FORME composition with Devon identity and preserved academic access',async({page,isMobile})=>{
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
  await page.goto('/#implantacao');await expect(page).toHaveURL(/\/projeto#implantacao$/);await expect(page.locator('#atlas-implantacao')).toBeVisible();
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

test('opens the original FORME notes dialog with verified Devon content and returns focus',async({page})=>{
  await page.goto('/#hospedagem');const button=page.getByRole('button',{name:'Notas do projeto'});await button.click();
  const dialog=page.getByRole('dialog',{name:'Uma arquitetura que nasce do território.'});await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('25 chalés');await expect(dialog).toContainText('UNIFSA');await page.keyboard.press('Escape');await expect(button).toBeFocused();await expect(page.locator('body')).not.toHaveCSS('overflow','hidden');
});

test('navigates official render gallery by controls and keyboard',async({page})=>{
  await page.goto('/#galeria-renders');const next=page.getByRole('button',{name:'Próxima fotografia'});
  for(const number of [2,3]){await next.click();await expect(page.locator('.forme-gallery-controls > span')).toHaveText(`${number} / 3`);}
  await expect(next).toBeDisabled();await page.locator('.forme-gallery-rail').focus();await page.keyboard.press('ArrowLeft');await expect(page.locator('.forme-gallery-controls > span')).toHaveText('2 / 3');
});

test('supports reduced motion, static reading and no JavaScript without WebGL',async({page,browser})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  await expect(page.locator('#territorio')).toHaveAttribute('data-static','true');
  await expect(page.locator('.forme-spatial-photo')).toHaveCount(3);
  for(const photo of await page.locator('.forme-spatial-photo').all())await expect(photo).toHaveCSS('opacity','1');
  const context=await browser.newContext({javaScriptEnabled:false,viewport:page.viewportSize()!});
  try{const staticPage=await context.newPage();await staticPage.goto(page.url());await expect(staticPage.locator('main > section')).toHaveCount(7);await expect(staticPage.locator('h1')).toHaveCSS('opacity','1');await expect(staticPage.getByRole('button',{name:'Notas do projeto'})).toBeHidden();const last=staticPage.getByRole('img',{name:'Lago e arquitetura iluminada à noite'});await last.scrollIntoViewIfNeeded();await expect.poll(()=>last.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);await expect(staticPage.locator('canvas')).toHaveCount(0);}finally{await context.close();}
  await page.goto('/leitura/filme');await expect(page.locator('.theme-forme')).toHaveAttribute('data-reading','true');
});
