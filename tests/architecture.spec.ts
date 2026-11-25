import { expect, test } from '@playwright/test';
import { cameraAt, chooseLevel, isArchitecturalModel, type ArchitecturalModel } from '../lib/architectural-model';

const model:ArchitecturalModel={
  version:1, approved:true,
  source:{file:'fixture',sha256:'a'.repeat(64),exportView:'test-only'},
  coordinates:{units:'m',up:'Y',sourceCrs:'test-local',sourceOrigin:[0,0,0]},
  terrain:{id:'ground',levels:[{url:'/models/terrain.glb',minScreenSize:0}]},
  sectors:[{id:'sector',label:'Setor',buildings:['element-a'],levels:[
    {url:'/models/low.glb',minScreenSize:0},{url:'/models/high.glb',minScreenSize:900},
  ]}],
  viewpoints:[
    {id:'start',label:'Início',progress:0,position:[0,10,20],target:[0,0,0]},
    {id:'end',label:'Final',progress:1,position:[4,6,8],target:[2,0,0]},
  ],
  hotspots:[{id:'pin',sector:'sector',building:'element-a',label:'Ponto',position:[1,1,1]}],
};

test('validates an approved manifest and rejects external assets and orphaned markers',()=>{
  expect(isArchitecturalModel(model)).toBe(true);
  expect(isArchitecturalModel({...model,approved:false})).toBe(false);
  expect(isArchitecturalModel({...model,hotspots:[{...model.hotspots[0],building:'missing'}]})).toBe(false);
  expect(isArchitecturalModel({...model,terrain:{...model.terrain,levels:[{url:'https://example.org/terrain.glb',minScreenSize:0}]}})).toBe(false);
  expect(isArchitecturalModel({...model,viewpoints:[model.viewpoints[1],model.viewpoints[0]]})).toBe(false);
  expect(isArchitecturalModel({...model,overview:{...model.terrain}})).toBe(false);
});

test('selects progressive detail and interpolates camera poses reversibly',()=>{
  expect(chooseLevel(model.sectors[0],650).url).toBe('/models/low.glb');
  expect(chooseLevel(model.sectors[0],900).url).toBe('/models/high.glb');
  expect(cameraAt(model.viewpoints,.5)).toEqual({position:[2,8,14],target:[1,0,0]});
  expect(cameraAt(model.viewpoints,2).position).toEqual([4,6,8]);
});

test('keeps the public plan and never requests architectural geometry without a manifest',async({page})=>{
  const requests:string[]=[];
  page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/models/'))requests.push(request.url());});
  await page.goto('/projeto#implantacao');
  await expect(page.locator('#implantacao').getByRole('button',{name:'Setores',exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Abrir modelo arquitetônico 3D'})).toHaveCount(0);
  expect(requests).toEqual([]);
});
