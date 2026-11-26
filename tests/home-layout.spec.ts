import { expect, test } from '@playwright/test';

test('keeps layout, anchors and headings clear across the responsive matrix', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'The matrix already includes mobile viewports.');
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await page.locator('[data-home-motion]').waitFor();
  const sizes = [[320,568],[360,800],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1440],[844,390]];
  for (const [width,height] of sizes) {
    await page.setViewportSize({ width,height });
    await page.waitForTimeout(120);
    await expect(page.locator('.devon-home')).toHaveAttribute('data-home-triggers', '7');
    const geometry = await page.evaluate(() => {
      const sections = [...document.querySelectorAll('.devon-home main > section, .dh-credits')];
      return { width: innerWidth, scrollWidth: document.documentElement.scrollWidth, overlaps: sections.slice(1).map((node,i) => sections[i].getBoundingClientRect().bottom - node.getBoundingClientRect().top) };
    });
    expect(geometry.scrollWidth, `${width}×${height}: horizontal overflow`).toBe(geometry.width);
    expect(geometry.overlaps.every(value => value <= 1)).toBeTruthy();
    for (const heading of await page.locator('.devon-home h1, .devon-home main h2, #dh-credits-title').all()) {
      await heading.scrollIntoViewIfNeeded();
      const bounds = await heading.evaluate(node => {
        const r = node.getBoundingClientRect();
        return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: innerWidth, header: document.querySelector('.dh-header')!.getBoundingClientRect().bottom, visible: getComputedStyle(node).opacity };
      });
      // scrollIntoViewIfNeeded centers the title; native anchors reserve the chrome separately.
      expect(bounds.left, `${width}: title left`).toBeGreaterThanOrEqual(0);
      expect(bounds.right, `${width}: title right`).toBeLessThanOrEqual(bounds.width + 1);
      expect(bounds.top, `${width}: title below header`).toBeGreaterThanOrEqual(bounds.header - 1);
      expect(bounds.visible).toBe('1');
    }
    await page.locator('#creditos a[href="#chegada"]').click();
    await expect(page.locator('#dh-title')).toBeInViewport();
  }
  expect(errors).toEqual([]);
});

test('survives resize, direct links, reload, image failure and unavailable WebGL', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type.startsWith('webgl') ? null : Reflect.apply(original, this, [type,...args]);
    } as typeof original;
  });
  await page.route('**/renders/a03*.webp', route => route.abort());
  await page.goto('/#territorio');
  await expect(page.getByRole('heading', { name: 'Pertencer ao lugar.' })).toBeInViewport();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Pertencer ao lugar.' })).toBeInViewport();
  await page.goto('/#hospedagem');
  const lodgingTop = await page.locator('#hospedagem').evaluate(node => node.getBoundingClientRect().top);
  expect(lodgingTop).toBeGreaterThan(await page.locator('.dh-header').evaluate(node => node.getBoundingClientRect().bottom));
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#contemplacao').scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('[data-home-motion]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('[data-home-motion]')).toHaveCount(1);
  await expect(page.locator('canvas, .pin-spacer')).toHaveCount(0);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
