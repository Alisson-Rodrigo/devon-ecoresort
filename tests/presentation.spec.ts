import { expect, test } from '@playwright/test';
import { join } from 'node:path';

test('presents the fifteen chapters, respects control focus and exits without fullscreen support',async({page},info)=>{
  await page.addInitScript(()=>{
    Object.defineProperty(Element.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.reject(new Error('Tela cheia indisponível'))});
  });
  await page.goto('/projeto');
  const menu=page.getByRole('button',{name:'Menu',exact:true});
  await menu.click();
  await page.getByRole('button',{name:'Modo de apresentação ↗'}).click();
  const controls=page.getByRole('complementary',{name:'Modo de apresentação'});
  await expect(controls).toContainText('1/15');
  await expect(menu).toBeHidden();
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#origem$/);
  await expect(controls).toContainText('2/15');
  const toggle=controls.getByRole('button',{name:'Mostrar navegação'});
  await toggle.focus();
  await page.keyboard.press('ArrowRight');
  await expect(controls).toContainText('2/15');
  await toggle.click();
  await expect(menu).toBeVisible();
  await controls.getByRole('button',{name:'Próximo capítulo'}).click();
  await expect(page).toHaveURL(/#geologia$/);
  await expect(controls).toContainText('3/15');
  const out=process.env.DEVON_EXHIBIT_SCREENSHOTS;
  if(out) {
    await controls.getByRole('button',{name:'Ocultar navegação'}).click();
    await expect(menu).toBeHidden();
    const stage=page.locator('#geologia .specimen-display');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.locator('canvas')).toBeVisible();
    await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))));
    await page.screenshot({path:join(out,`${info.project.name}-apresentacao.jpg`),scale:'css',quality:87});
  }
  await page.keyboard.press('Escape');
  await expect(controls).toHaveCount(0);
  await expect(menu).toBeVisible();
});
