import { expect, test, type Locator } from '@playwright/test';

async function seek(chapter: Locator, progress: number) {
  await chapter.evaluate((node, position) => {
    const start = scrollY + node.getBoundingClientRect().top;
    scrollTo({ top: start + (node.clientHeight - innerHeight) * position, behavior: 'instant' });
  }, progress);
}

async function approach(image: Locator, visiblePixels: number) {
  await image.evaluate((node, pixels) => {
    scrollTo({ top: scrollY + node.getBoundingClientRect().top - innerHeight + pixels, behavior: 'instant' });
  }, visiblePixels);
}

const cases = [
  { route: '/', section: '#sentir', scene: '#sentir [data-shot="2"]', text: 'Da amplitude do terra', photo: 'Entrada do spa com sinalização e madeira', asset: '/exhibit/a13.webp', motion: '[data-film-motion]' },
  { route: '/projeto', section: '#jornada', scene: '#jornada', text: 'Um horizonte aberto', photo: 'Entre dois níveis · Apresentação acadêmica · slide 31', asset: '/exhibit/architecture/volumetria-recepcao-restaurante-02.webp', motion: '#cinema[data-motion]' },
] as const;

for (const { route, section, scene, text, photo, asset, motion } of cases) {
  test(`downloads and mounts ${section} as the reader approaches`, async ({ page }) => {
    const requests: string[] = [];
    const scripts: Promise<string>[] = [];
    page.on('request', request => requests.push(new URL(request.url()).pathname));
    page.on('response', response => {
      if (response.ok() && response.request().resourceType() === 'script') scripts.push(response.text().catch(() => ''));
    });
    const response = await page.goto(route);
    await page.locator(motion).waitFor();
    expect(await response!.text()).not.toContain(text);
    expect((await Promise.all(scripts)).join('\n')).not.toContain(text);
    const chapter = page.locator(section);
    await expect(chapter.getByRole('heading')).toHaveCount(0);
    const image = page.locator(scene).getByRole('img', { name: photo, includeHidden: true, exact: true });
    await expect(image).toHaveCount(0);
    expect(requests).not.toContain(asset);

    await chapter.evaluate(node => {
      scrollTo({ top: scrollY + node.getBoundingClientRect().top - innerHeight - 200, behavior: 'instant' });
    });
    await expect(chapter.getByText(text, { exact: false })).toHaveCount(1);
    expect((await Promise.all(scripts)).join('\n')).toContain(text);

    const firstBlock = chapter.locator(route === '/' ? '[data-shot="0"]' : 'header h2').first();
    const laterBlock = chapter.locator(route === '/' ? '.film-stage-copy h2' : 'figure:nth-of-type(2) .journey-image img');
    await expect(firstBlock).toHaveAttribute('data-scroll-state', 'waiting');
    await expect(firstBlock).toHaveCSS('opacity', '0');
    await expect(laterBlock).toHaveCSS('opacity', '0');

    await chapter.evaluate(node => {
      scrollTo({ top: scrollY + node.getBoundingClientRect().top - innerHeight * .55, behavior: 'instant' });
    });
    await expect(firstBlock).toHaveAttribute('data-scroll-state', 'shown');
    await expect(firstBlock).toHaveCSS('opacity', '1');
    await expect(laterBlock).toHaveCSS('opacity', '0');

    if (route === '/') {
      const shots = chapter.locator('[data-shot] > img');
      const detail = chapter.locator('.film-stage-copy p');
      const link = chapter.locator('.film-stage-copy a');
      await seek(chapter, .02);
      await expect(shots.nth(0)).toHaveAttribute('src', '/exhibit/a15.webp');
      for (const index of [1, 2, 3]) expect(await shots.nth(index).getAttribute('src')).toBeNull();
      await expect(detail).toHaveAttribute('data-scroll-state', 'waiting');
      await expect(link).toHaveAttribute('data-scroll-state', 'waiting');

      await seek(chapter, .12);
      await expect(detail).toHaveAttribute('data-scroll-state', 'shown');
      await expect(link).toHaveAttribute('data-scroll-state', 'waiting');

      await seek(chapter, .21);
      await expect(link).toHaveAttribute('data-scroll-state', 'shown');
      await expect(shots.nth(1)).toHaveAttribute('src', '/exhibit/a21.webp');
      expect(await shots.nth(2).getAttribute('src')).toBeNull();
      expect(await shots.nth(3).getAttribute('src')).toBeNull();

      await seek(chapter, .49);
      await expect(shots.nth(2)).toHaveAttribute('src', '/exhibit/a13.webp');
      expect(await shots.nth(3).getAttribute('src')).toBeNull();

      await seek(chapter, .76);
      await expect(shots.nth(3)).toHaveAttribute('src', '/exhibit/a17.webp');
    }

    await laterBlock.scrollIntoViewIfNeeded();
    await expect(laterBlock).toHaveCSS('opacity', '1');
    if (route === '/projeto') await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(requests).toContain(asset);

    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(image).toHaveAttribute('src', asset);
    await expect(firstBlock).toHaveAttribute('data-scroll-state', 'shown');
  });
}

test('loads the three leisure plates at separate scroll positions', async ({ page }) => {
  await page.goto('/projeto');
  await page.locator('#cinema[data-motion]').waitFor();
  await page.locator('#lazer').evaluate(node => {
    scrollTo({ top: scrollY + node.getBoundingClientRect().top - innerHeight - 200, behavior: 'instant' });
  });
  const photos = page.locator('#lazer .leisure-spread img[data-scroll-image]');
  await expect(photos).toHaveCount(3);

  await approach(photos.nth(0), 40);
  await expect(photos.nth(0)).toHaveAttribute('src', '/exhibit/a21.webp');
  await expect(photos.nth(1)).toHaveCSS('opacity', '0');
  await expect(photos.nth(2)).toHaveCSS('opacity', '0');

  await approach(photos.nth(1), -28);
  await expect(photos.nth(1)).toHaveAttribute('data-image-loaded', '');
  await expect(photos.nth(1)).toHaveCSS('opacity', '0');
  await expect(photos.nth(2)).toHaveCSS('opacity', '0');
  // With the resources already available, remaining still cannot release either frame.
  await photos.nth(1).evaluate(element => new Promise<void>((resolve, reject) => {
    const observer = new MutationObserver(() => {
      observer.disconnect();
      reject(new Error('A imagem apareceu sem a rolagem avançar.'));
    });
    observer.observe(element, { attributeFilter: ['data-image-visible'] });
    setTimeout(() => { observer.disconnect(); resolve(); }, 500);
  }));

  await approach(photos.nth(1), 35);
  await expect(photos.nth(1)).toHaveAttribute('src', '/exhibit/a17.webp');
  await expect(photos.nth(1)).toHaveCSS('opacity', '1');
  await expect(photos.nth(2)).toHaveCSS('opacity', '0');

  await approach(photos.nth(2), 145);
  await expect(photos.nth(2)).toHaveAttribute('src', '/exhibit/wellness/planta-lazer-bem-estar.webp');
  await expect(photos.nth(2)).toHaveCSS('opacity', '1');
});

test('keeps the previous map visible while the selected map downloads', async ({ page }) => {
  await page.goto('/projeto#localizacao');
  const plate = page.locator('#localizacao .map-plate');
  const image = plate.locator('img[data-scroll-image]');
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveCSS('opacity', '1');
  const original = await image.evaluate(node => (node as HTMLImageElement).currentSrc);

  let finish!: () => void;
  const pending = new Promise<void>(resolve => { finish = resolve; });
  await page.route('**/mapa-terreno.webp', async route => {
    await pending;
    await route.continue();
  });
  try {
    await page.locator('#localizacao').getByRole('button', { name: 'Terreno', exact: true }).click();
    await expect(image).toHaveAttribute('src', /mapa-terreno\.webp$/);
    await expect(image).toHaveCSS('opacity', '0');
    const previous = plate.locator('img[data-image-buffer]');
    await expect(previous).toHaveAttribute('src', original);
    await expect(previous).toHaveCSS('opacity', '1');
  } finally {
    finish();
  }
  await expect(image).toHaveCSS('opacity', '1');
  await expect(plate.locator('img[data-image-buffer]')).toHaveCount(0);
});
