import { expect, test } from '@playwright/test';

test('títulos nas âncoras ficam abaixo do cabeçalho e o progresso fica no topo', async ({page}) => {
  await page.goto('/projeto');
  await page.locator('#cinema[data-motion]').waitFor();
  for (const [id, label] of [['geologia','Origem geológica'],['implantacao','Implantação e setorização'],['materiais','Materialidade'],['sustentabilidade','Sustentabilidade']]) {
    await page.getByRole('button',{name:'Menu',exact:true}).click();
    await page.getByRole('dialog',{name:'Capítulos'}).getByRole('link',{name:label,exact:true}).click();
    await expect.poll(()=>page.locator(`#${id} h2`).evaluate(heading=>{
      const header = document.querySelector('.site-header')!.getBoundingClientRect();
      const progress = document.querySelector('.progress')!.getBoundingClientRect();
      const bounds = heading.getBoundingClientRect();
      return bounds.top >= header.bottom - 2 && bounds.top < innerHeight && progress.bottom <= header.bottom;
    })).toBe(true);
  }
});

test('geologia separa, reúne e revela a paisagem em rolagem reversível',async ({page})=>{
  await page.goto('/projeto#geologia');
  await page.locator('#cinema[data-motion]').waitFor();
  const geology=page.locator('.specimen--geology');
  for(const [ratio, phase] of [[.16,'Aproximação'],[.47,'Separação'],[.65,'Exploração'],[.76,'Reunião'],[.99,'Paisagem'],[.65,'Exploração'],[.01,'Descoberta']] as const) {
    await geology.evaluate((specimen,progress)=>{
      const room = specimen.closest<HTMLElement>('[data-geology-room]')!;
      const section = room.parentElement!;
      const start = scrollY + section.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(room).top);
      window.scrollTo({top:start + (section.offsetHeight-room.offsetHeight)*progress,behavior:'instant'});
    },ratio);
    await expect(geology).toHaveAttribute('data-geology-phase',phase);
    if (phase === 'Paisagem') {
      await expect.poll(()=>geology.locator('.geology-landscape img').evaluate(image=>{
        const room=image.closest('[data-geology-room]')!.getBoundingClientRect();
        const bounds=image.getBoundingClientRect();
        return Math.abs(bounds.width-room.width);
      })).toBeLessThan(2);
    }
  }
});
