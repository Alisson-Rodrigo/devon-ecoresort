import { expect, test } from '@playwright/test';
import { join } from 'node:path';
import { atlas } from '../lib/exhibit';

test('opens chapters, changes atlas layers and explores the galleries', async ({page}, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/projeto');
  const menu = page.getByRole('button', {name:'Menu', exact:true});
  const dialog = page.getByRole('dialog', {name:'Capítulos'});
  const directory = process.env.DEVON_EXHIBIT_SCREENSHOTS;

  async function capture(id:string) {
    if (!directory) return;
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.screenshot({path:join(directory,`${info.project.name}-${id}.jpg`),quality:86,scale:'css'});
  }

  for (const {id,title} of atlas) {
    await menu.click();
    await dialog.getByRole('link',{name:title,exact:true}).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const section = page.locator(`#${id}`);
    await expect(section.getByRole('heading',{level:2})).toBeInViewport();
    if (id==='geologia' || id==='materiais') {
      await section.locator('.specimen-display').scrollIntoViewIfNeeded();
      await expect(section.locator('canvas')).toBeVisible({timeout:10000});
      const centerModel = async () => {
        await section.locator('.specimen-display').evaluate(element => element.scrollIntoView({block:'center'}));
        await page.evaluate(() => new Promise<void>(resolve => {
          const start = performance.now();
          function wait(now:number) {
            if (now - start > 600) resolve();
            else requestAnimationFrame(wait);
          }
          requestAnimationFrame(wait);
        }));
      };
      await centerModel();
      if (id==='geologia') {
        await capture('geologia');
        await section.getByRole('button',{name:'Girar'}).click();
        await section.getByRole('button',{name:'Separar camadas'}).click();
        await expect(section.getByRole('button',{name:'Reunir camadas'})).toHaveAttribute('aria-pressed','true');
        await centerModel();
        await capture('geologia-explodida');
      } else {
        await section.getByRole('button',{name:'Cerâmica vermelha'}).click();
        await expect(section.locator('.specimen-note')).toContainText('tijolinho');
        await centerModel();
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
        await capture('materiais');
      }
    } else {
      await capture(id);
    }
  }

  const map = page.locator('#localizacao');
  await map.getByRole('button',{name:'Terreno',exact:true}).click();
  await expect(map.getByRole('heading',{name:'Terreno',exact:true})).toBeVisible();
  const plan = page.locator('#implantacao');
  await plan.getByRole('button',{name:'Setores',exact:true}).click();
  await plan.getByRole('button',{name:'Destacar Lazer',exact:true}).click();
  await expect(plan.getByRole('heading',{name:'Lazer',exact:true})).toBeVisible();
  await plan.locator('.plan-wrap').scrollIntoViewIfNeeded();
  await capture('implantacao-hotspots');
  const enlarge = plan.getByRole('button',{name:'Ampliar prancha'});
  await enlarge.click();
  const enlargedPlan = plan.getByRole('dialog',{name:'Prancha ampliada'});
  await expect(enlargedPlan).toBeVisible();
  await enlargedPlan.getByRole('button',{name:'Zoom 2×',exact:true}).click();
  await expect(enlargedPlan.getByRole('button',{name:'Ajustar à janela',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.keyboard.press('Escape');
  await expect(enlarge).toBeFocused();
  await plan.getByRole('button',{name:'Fluxos e acessos',exact:true}).click();
  await expect(plan.locator('.flow-caption')).toContainText('carrinhos de golfe');

  const lodging = page.locator('#hospedagem').getByRole('article').first();
  await lodging.getByRole('button',{name:'Planta',exact:true}).click();
  await expect(lodging.getByRole('img',{name:'Presidencial · Planta'})).toBeVisible();

  if (info.project.name === 'desktop') {
    const rail = page.locator('.chalet-rail');
    await page.locator('.chalet-sequence').evaluate(element => {
      window.scrollTo(0, element.getBoundingClientRect().top + scrollY + innerHeight);
    });
    await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeGreaterThan(500);
  }
  const sustainability = page.locator('#sustentabilidade');
  await sustainability.getByRole('button',{name:'Conforto passivo',exact:true}).click();
  await expect(sustainability.getByRole('img',{name:/Telhado verde/})).toBeVisible();

  const gallery = page.locator('#galeria');
  await gallery.getByRole('button',{name:'Paisagem',exact:true}).click();
  await expect(gallery.locator('.gallery-spread button')).toHaveCount(1);
  await gallery.getByRole('button',{name:/Ampliar: Cidade Encantada/}).click();
  await expect(gallery.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(gallery.getByRole('dialog')).toBeHidden();
  await menu.click();
  await dialog.getByRole('link',{name:'Créditos acadêmicos',exact:true}).click();
  await expect(page.getByText('Jamille Leal Brito Rocha',{exact:true})).toBeInViewport();
  await capture('encerramento');
  expect(errors).toEqual([]);
});

test('keeps a useful exhibit when WebGL is disabled', async ({page}) => {
  await page.addInitScript(() => {
    const createContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, options?: unknown) {
      if (type.startsWith('webgl')) return null;
      return Reflect.apply(createContext,this,[type,options]);
    } as typeof createContext;
  });
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/projeto#geologia');
  await expect(page.locator('#geologia canvas')).toHaveCount(0);
  await expect(page.locator('#geologia .specimen-fallback')).toBeVisible();
  await page.goto('/projeto#materiais');
  await page.getByRole('button',{name:'Cobogó',exact:true}).click();
  await expect(page.locator('.specimen-note')).toContainText('painéis de cobogó');
});
