import { expect, test } from '@playwright/test';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

test('groups navigation and connects official drawings to sector views and chalet comparisons',async({page})=>{
  await page.goto('/projeto');
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  const menu=page.getByRole('dialog',{name:'Capítulos'});
  for(const label of ['Origem','Arquitetura','Experiências','Legado']) await expect(menu.getByRole('heading',{name:label,exact:true})).toBeVisible();
  await menu.getByRole('link',{name:'Consulta arquitetônica'}).click();
  await expect(page.locator('#consulta-arquitetonica')).toHaveAttribute('open','');
  await page.locator('#atlas-implantacao').getByRole('button',{name:'Setores',exact:true}).click();
  await page.getByRole('button',{name:'Destacar Recepção e restaurante'}).click();
  await expect(page.getByRole('img',{name:'Recorte do setor Recepção e restaurante na prancha oficial'})).toBeVisible();
  await page.getByRole('button',{name:'Planta do restaurante',exact:true}).click();
  await expect(page.getByRole('img',{name:'Planta oficial · Recepção e restaurante'})).toHaveAttribute('src',/planta-restaurante/);
  await page.locator('#hospedagem').scrollIntoViewIfNeeded();
  await page.getByText('Comparar plantas de chalés',{exact:true}).click();
  await page.getByLabel('Planta 2').selectOption({label:'Padrão acessível'});
  await expect(page.getByRole('img',{name:'Planta comparativa · Padrão acessível'})).toBeVisible();
});

test('runs six implantation moments forwards and backwards and accepts manual override',async({page})=>{
  await page.goto('/projeto#implantacao');
  await page.locator('#cinema[data-motion]').waitFor();
  const sequence=page.locator('.implantation-sequence');
  for(const phase of [1,2,3,4,5,6,2]) {
    await sequence.evaluate((element,n)=>{
      const room=element.firstElementChild!;
      const pin=parseFloat(getComputedStyle(room).top);
      window.scrollTo({top:scrollY+element.getBoundingClientRect().top-pin+(element.clientHeight-room.clientHeight)*(n-.6)/6,behavior:'instant'});
    },phase);
    await expect(sequence).toHaveAttribute('data-phase',String(phase));
  }
  await sequence.getByRole('button',{name:'Os caminhos'}).click();
  await expect(sequence).toHaveAttribute('data-phase','3');
  await sequence.getByRole('button',{name:'Retomar percurso'}).click();
  await expect(sequence.getByRole('button',{name:'Retomar percurso'})).toHaveCount(0);
});

test('parses isolated GLB geometry with the local Three loader',async()=>{
  const header=Buffer.from(JSON.stringify({asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'fixture-only',mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],buffers:[{byteLength:36}],bufferViews:[{buffer:0,byteLength:36}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,1,0]}]}));
  const jsonLength=Math.ceil(header.length/4)*4;
  const glb=new Uint8Array(28+jsonLength+36);
  const view=new DataView(glb.buffer);
  [0x46546c67,2,glb.length,jsonLength,0x4e4f534a].forEach((value,i)=>view.setUint32(i*4,value,true));
  glb.fill(32,20,20+jsonLength);
  glb.set(header,20);
  view.setUint32(20+jsonLength,36,true);
  view.setUint32(24+jsonLength,0x004e4942,true);
  const vertices=[0,0,0,1,0,0,0,1,0];
  vertices.forEach((value,i)=>view.setFloat32(28+jsonLength+i*4,value,true));
  const model=await new GLTFLoader().parseAsync(glb.buffer,'');
  expect(model.scene.getObjectByName('fixture-only')).toHaveProperty('isMesh',true);
});
