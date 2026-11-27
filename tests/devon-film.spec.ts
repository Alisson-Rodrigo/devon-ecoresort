import { expect, test } from '@playwright/test';

// The old seven pinned acts are replaced by six flow sections and the authorship.
// Technical-route tests remain in the existing suites.
test('serves six complete photographic experiences and academic credits in HTML', async ({ page }) => {
  const response = await page.goto('/');
  expect(await response!.text()).toContain('Da amplitude do terraço');
  await expect(page.locator('.devon-home main > section')).toHaveCount(6);
  await expect(page.locator('h1')).toHaveText('380 milhões de anos em paisagem.');
  const arrival = page.locator('.dh-arrival-frame img');
  await expect.poll(() => arrival.evaluate(node => (node as HTMLImageElement).currentSrc)).toMatch(/optimized\/a01(-mobile)?\.avif$/);
  await expect(arrival).toHaveAttribute('src', '/renders/a01.webp');
  await expect(page.locator('#atlas-implantacao, canvas, .progressive-slot')).toHaveCount(0);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const menu = page.getByRole('dialog', { name: 'Experiência Devon' });
  await expect(menu.getByRole('navigation').getByRole('link')).toHaveCount(6);
  await menu.getByRole('link', { name: 'A experiência', exact: true }).click();
  await expect(page).toHaveURL(/#sentir$/);
  await expect(page.locator('#sentir')).toBeFocused();
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await page.goto('/#implantacao');
  await expect(page).toHaveURL(/\/projeto#implantacao$/);
  await expect(page.locator('#atlas-implantacao')).toBeVisible();
});

test('reverses four bounded photographic transitions without changing section geometry', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-home-motion="ready"]').waitFor();
  const cases = [
    ['.dh-expand', '.dh-expand', .95, .18],
    ['.dh-gallery', '.dh-gallery-image', .95, .18],
    ['.dh-material-main', '.dh-material-main', .95, .20],
    ['.dh-day-night', '.dh-night-layer', .65, .65],
  ] as const;
  for (const [trigger, target, start, end] of cases) {
    const coordinates = await page.locator(trigger).evaluate((node, edges) => {
      const rect = node.getBoundingClientRect();
      const top = scrollY + rect.top;
      return [top - innerHeight * edges[0], top + (node.matches('.dh-day-night') ? rect.height : 0) - innerHeight * edges[1]];
    }, [start, end]);
    const height = await page.locator(trigger).evaluate(node => node.getBoundingClientRect().height);
    const states: string[] = [];
    for (const progress of [0, .25, .5, .75, 1, .5, 0]) {
      await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), coordinates[0] + (coordinates[1] - coordinates[0]) * progress);
      await page.waitForTimeout(60);
      states.push(await page.locator(target).first().evaluate(node => getComputedStyle(node).clipPath));
      expect(await page.locator(trigger).evaluate(node => node.getBoundingClientRect().height)).toBeCloseTo(height, 0);
    }
    expect(new Set(states).size).toBeGreaterThan(3);
    expect(states.at(-1)).toBe(states[0]);
  }
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
});

test('navigates the gallery with buttons and keyboard, including the last photograph', async ({ page, isMobile }) => {
  await page.goto('/#sentir');
  // Gallery has a named container and native horizontal scroll; no global wheel handling.
  const rail = page.locator('.dh-gallery-rail');
  await rail.scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Fotografia anterior' })).toBeDisabled();
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Próxima fotografia' }).click();
    await expect(page.locator('.dh-gallery-controls > span')).toContainText(`${i + 2} de 4`);
  }
  await expect(page.getByRole('button', { name: 'Próxima fotografia' })).toBeDisabled();
  await rail.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.dh-gallery-controls > span')).toContainText('3 de 4');
  await expect(page.getByRole('img', { name: 'Interior da sala de massagem' })).toBeInViewport();
  if (isMobile) {
    const session = await page.context().newCDPSession(page);
    const box = (await rail.boundingBox())!;
    const width = page.viewportSize()!.width;
    const y = Math.max(90, box.y + Math.min(150, box.height / 3));
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: width * .85, y }] });
    for (let step = 1; step <= 15; step++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: width * (.85 - .73 * step / 15), y }] });
      await page.waitForTimeout(12);
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(page.locator('.dh-gallery-controls > span')).toContainText('4 de 4');
    await session.detach();
  }

});

test('retains every image and native navigation without animation, WebGL or JavaScript', async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('[data-home-motion]')).toHaveCount(0);
  await page.locator('#contemplacao').scrollIntoViewIfNeeded();
  await expect(page.getByRole('img', { name: 'Pórtico de madeira durante o dia' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Mesmo pórtico sob iluminação noturna' })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: page.viewportSize()! });
  try {
    const staticPage = await context.newPage();
    await staticPage.goto(new URL('/', page.url()).href);
    await expect(staticPage.locator('main > section')).toHaveCount(6);
    const night = staticPage.getByRole('img', { name: 'Lago e arquitetura iluminada à noite' });
    await night.scrollIntoViewIfNeeded();
    await expect.poll(() => night.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(staticPage.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();
    await expect(staticPage.getByRole('link', { name: 'Conheça o projeto completo' })).toBeVisible();
    await expect(staticPage.locator('canvas')).toHaveCount(0);
  } finally { await context.close(); }
});
