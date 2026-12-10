import { expect, test, type Page } from '@playwright/test';
import { join } from 'node:path';

async function moveWithinScene(page: Page, id: string, fraction: number) {
  await page.locator(`#${id}`).evaluate((section, progress) => {
    const { top, height } = section.getBoundingClientRect();
    const frame = section.firstElementChild!.getBoundingClientRect();
    window.scrollTo(0, top + window.scrollY + (height - frame.height) * progress);
  }, fraction);
}

test('shows the five scenes and reverses the day-to-night transition', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });

  await page.goto('/projeto');
  await expect(page.locator('#cinema')).toHaveAttribute('data-motion', 'true');
  const brand = page.getByRole('heading', { name: 'DEVON ECORESORT' }).getByRole('img');
  await expect(brand).toHaveAttribute('src', '/brand/devon-ivory.svg');
  await expect.poll(() => brand.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(618);
  await expect(page.getByRole('link', { name: 'Devon Ecoresort, início' }).getByRole('img')).toHaveAttribute('src', '/brand/devon-earth.svg');
  const hero = page.locator('#chegada .render img');
  const source = info.project.name === 'mobile' ? 'a01-mobile.webp' : 'a01.webp';
  await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain(source);
  await expect(page.locator('.arrival-line').last()).toHaveCSS('opacity', '1');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => window.innerWidth));

  async function capture(name: string) {
    const directory = process.env.DEVON_SCREENSHOTS;
    if (!directory) return;
    await page.screenshot({ path: join(directory, `${info.project.name}-${name}.jpg`), quality: 89 });
  }

  await capture('01-chegada');
  await moveWithinScene(page, 'chegada', 0.9);
  await expect.poll(() => page.locator('.arrival-copy').evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(0.2);
  await moveWithinScene(page, 'chegada', 0);
  await expect(page.locator('.arrival-copy')).toHaveCSS('opacity', '1');

  await page.getByRole('link', { name: 'Role para explorar' }).click();
  await expect(page).toHaveURL(/#origem$/);
  await expect(page.locator('.origin-copy')).toHaveCSS('opacity', '1');
  await capture('02-origem');

  const progress = page.getByRole('navigation', { name: 'Progresso da narrativa' });
  await progress.getByRole('link', { name: 'O território' }).click();
  await expect(progress.getByRole('link', { name: 'O território' })).toHaveAttribute('aria-current', 'location');
  await expect(page.locator('.territory-copy')).toHaveCSS('opacity', '1');
  await expect.poll(() => page.locator('#territorio img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await capture('03-territorio');

  const day = page.locator('#transformacao .render--a06');
  const night = page.locator('#transformacao .render--a07');
  await progress.getByRole('link', { name: 'A transformação' }).click();
  await expect(day).toHaveCSS('opacity', '1');
  await expect(night).toHaveCSS('opacity', '0');
  await expect.poll(() => day.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  expect(await night.locator('img').getAttribute('src')).toBeNull();
  await capture('04-portico-dia');
  await moveWithinScene(page, 'transformacao', 0.5);
  await expect.poll(() => day.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(0.03);
  await expect.poll(() => night.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(0.03);
  await moveWithinScene(page, 'transformacao', 0.84);
  await expect(night).toHaveCSS('opacity', '1');
  await expect(day).toHaveCSS('opacity', '0');
  await expect.poll(() => night.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await capture('04-portico-noite');
  await moveWithinScene(page, 'transformacao', 0.14);
  await expect(day).toHaveCSS('opacity', '1');
  await expect(night).toHaveCSS('opacity', '0');

  await progress.getByRole('link', { name: 'A contemplação' }).click();
  await expect(page.locator('.contemplation-copy')).toHaveCSS('opacity', '1');
  await expect.poll(() => page.locator('#contemplacao img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await capture('05-contemplacao');
  await page.getByRole('link', { name: 'Créditos do projeto' }).click();
  await expect(page).toHaveURL(/#creditos$/);
  await expect(page.getByText('Jamille Leal Brito Rocha', { exact: true })).toBeInViewport();
  expect(errors).toEqual([]);
});

test('navigates by keyboard and restores focus from the menu', async ({ page }) => {
  await page.goto('/projeto');
  await expect(page.locator('#cinema')).toHaveAttribute('data-motion', 'true');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Capítulos' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Fechar' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.press('Enter');
  await dialog.getByRole('link', { name: 'O território', exact: true }).press('Enter');
  await expect(page).toHaveURL(/#territorio$/);
  await expect(page.locator('#territorio')).toBeFocused();
});

test('keeps a direct chapter link in view after motion initializes', async ({ page }) => {
  await page.goto('/projeto#transformacao');
  await expect(page.locator('#cinema')).toHaveAttribute('data-motion', 'true');
  await expect(page.locator('#transformacao h2')).toBeInViewport();
  await expect(page.locator('#transformacao .render--a07 img')).toHaveAttribute('src','/renders/a07.webp');
});

test('presents both renders without motion when requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projeto');
  await expect(page.locator('#cinema')).not.toHaveAttribute('data-motion');
  await page.getByRole('link', { name: 'A transformação' }).click();
  await expect(page.locator('#transformacao .scene-frame')).toHaveCSS('position', 'relative');
  await expect(page.locator('#transformacao .render--a06')).toHaveCSS('opacity', '1');
  await expect(page.locator('#transformacao .render--a07')).toHaveCSS('opacity', '1');
});

test('preserves the storyboard without JavaScript', async ({ browser }, info) => {
  const tab = await browser.newPage({ javaScriptEnabled: false, baseURL: info.project.use.baseURL });
  await tab.goto('/projeto');
  await tab.getByRole('link', { name: 'Abrir versão completa sem JavaScript' }).click();
  await expect(tab.getByRole('heading', { name: 'DEVON ECORESORT' })).toBeVisible();
  await tab.getByRole('link', { name: 'A contemplação' }).press('Enter');
  await expect(tab.getByRole('heading', { name: /O tempo desacelera/ })).toBeInViewport();
  await tab.close();
});
