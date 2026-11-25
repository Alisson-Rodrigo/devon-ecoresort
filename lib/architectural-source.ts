import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isArchitecturalModel } from './architectural-model';

export async function readArchitecturalModel() {
  const root=join(process.cwd(),'public');
  let source:string;
  try {
    source=await readFile(join(root,'models','manifest.json'),'utf8');
  } catch(error) {
    if((error as NodeJS.ErrnoException).code==='ENOENT') return null;
    throw error;
  }
  const model:unknown=JSON.parse(source);
  if(!isArchitecturalModel(model)) throw new Error('Manifesto arquitetônico inválido ou sem aprovação.');
  const layers=[model.terrain,model.overview,model.vegetation,...model.sectors];
  await Promise.all(layers.flatMap(layer=>layer?.levels.map(level=>access(join(root,level.url.slice(1)))) ?? []));
  return model;
}
