import { expect, test, type Page } from '@playwright/test';

async function seek(page:Page,id:string,ratio:number) {
  await page.locator(id).evaluate((act,p)=>{
    const start=scrollY+act.getBoundingClientRect().top;
    scrollTo({top:start+(act.clientHeight-innerHeight)*p,behavior:'instant'});
  },ratio);
}

test('shows seven acts and opens the full technical and academic experiences',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.devon-film > [data-act]')).toHaveCount(7);
  await expect(page.locator('#atlas-implantacao')).toHaveCount(0);
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  const menu=page.getByRole('dialog',{name:'Experiência Devon'});
  await expect(menu.getByRole('navigation').getByRole('link')).toHaveCount(7);
  await menu.getByRole('link',{name:'05 Sentir'}).click();
  await expect(page).toHaveURL(/#sentir$/);
  await expect(page.locator('#sentir')).toBeFocused();
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  await menu.getByRole('link',{name:/Modo de apresentação/}).click();
  await expect(page.getByRole('complementary',{name:'Modo de apresentação'})).toContainText('1/15');
  await page.keyboard.press('Escape');
  await page.goto('/#implantacao');
  await expect(page).toHaveURL(/\/projeto#implantacao$/);
  await expect(page.locator('#atlas-implantacao')).toBeVisible();
});

test('scrubs the arrival, photographic masks, horizontal track and night in reverse',async({page})=>{
  await page.goto('/');
  await page.locator('[data-film-motion]').waitFor();
  const clip=async(selector:string)=>await page.locator(selector).evaluate(element=>getComputedStyle(element).clipPath);
  const masks = [
    ['#chegada','#chegada [data-bridge]'],
    ['#territorio','#territorio [data-shot="1"]'],
    ['#sentir','#sentir [data-shot="2"]'],
    ['#contemplacao','#contemplacao [data-shot="2"]'],
  ];
  for(const [id,selector] of masks) {
    await seek(page,id,.02);
    const initial=await clip(selector);
    await seek(page,id,.97);
    await expect.poll(()=>clip(selector)).not.toBe(initial);
    await seek(page,id,.02);
    await expect.poll(()=>clip(selector)).toBe(initial);
  }
  const rail=page.locator('.film-rail');
  await seek(page,'#hospedagem',.78);
  await expect.poll(()=>rail.evaluate(node=>node.scrollLeft)).toBeGreaterThan(300);
  await seek(page,'#hospedagem',.02);
  await expect.poll(()=>rail.evaluate(node=>node.scrollLeft)).toBeLessThan(5);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(await page.evaluate(()=>innerWidth));
});

test('keeps the complete photo sequence and archive link with reduced motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('[data-film-motion]')).toHaveCount(0);
  await page.locator('#sentir').scrollIntoViewIfNeeded();
  await expect(page.getByRole('img',{name:'Interior da sala de massagem'})).toBeVisible();
  await page.locator('#contemplacao').scrollIntoViewIfNeeded();
  await expect(page.getByRole('img',{name:'Lago e arquitetura iluminada à noite'})).toBeVisible();
  await expect(page.locator('[data-scroll-state]')).toHaveCount(0);
  await expect(page.getByRole('link',{name:/Conheça o projeto/})).toHaveAttribute('href','/projeto#consulta-arquitetonica');
});

test('keeps usable photography and geological fallback without WebGL or JavaScript',async({page,browser})=>{
  await page.addInitScript(()=>{
    const getContext=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,options?:unknown) {
      return type.startsWith('webgl')?null:Reflect.apply(getContext,this,[type,options]);
    } as typeof getContext;
  });
  await page.goto('/#geologia');
  await expect(page.locator('#geologia .specimen-fallback')).toBeVisible();
  await expect(page.locator('#geologia canvas')).toHaveCount(0);

  const context=await browser.newContext({javaScriptEnabled:false,viewport:page.viewportSize()});
  try {
    const staticPage=await context.newPage();
    await staticPage.goto(new URL('/',page.url()).href);
    await staticPage.getByRole('link',{name:'Abrir versão completa sem JavaScript'}).click();
    await expect(staticPage.locator('.devon-film > [data-act]')).toHaveCount(7);
    const photo=staticPage.getByRole('img',{name:'Lago e arquitetura iluminada à noite'});
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(()=>photo.evaluate(node=>(node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(staticPage.getByRole('link',{name:/Conheça o projeto/})).toBeVisible();
    await staticPage.getByRole('link',{name:/Lazer e bem-estar/}).click();
    await expect(staticPage).toHaveURL(/\/leitura\/projeto#lazer$/);
    await expect(staticPage.getByRole('heading',{name:'O descanso também tem planta.'})).toBeInViewport();
  } finally {
    await context.close();
  }
});
