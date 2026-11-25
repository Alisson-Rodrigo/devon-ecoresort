export type Point = readonly [number, number, number];
export type ModelUrl = `/models/${string}.glb` | `/models/${string}.gltf`;

export interface ModelLayer {
  id: string;
  levels: readonly { url: ModelUrl; minScreenSize: number }[];
}

export interface ArchitecturalModel {
  version: 1;
  approved: true;
  source: { file: string; sha256: string; exportView: string };
  coordinates: { units: 'm'; up: 'Y'; sourceCrs: string; sourceOrigin: Point };
  terrain: ModelLayer;
  overview?: ModelLayer;
  vegetation?: ModelLayer;
  sectors: readonly (ModelLayer & { label: string; buildings: readonly string[]; explodedOffset?: Point })[];
  viewpoints: readonly { id: string; label: string; progress: number; position: Point; target: Point;
    layers?: readonly string[];
    renderAnchor?: '#territorio' | '#hospedagem' | '#lazer' | '#gastronomia' | '#galeria';
  }[];
  hotspots: readonly { id: string; sector: string; building?: string; position: Point; label: string }[];
  dracoDecoder?: '/models/decoders/draco/';
}

const validId = (value:unknown):value is string => typeof value==='string' && /^[a-z][a-z0-9-]{0,79}$/.test(value);
const nonempty = (value:unknown):value is string => typeof value==='string' && value.trim().length>0;
const object = (value:unknown):value is Record<string,unknown> => !!value && typeof value==='object' && !Array.isArray(value);
const point = (value:unknown):value is Point => Array.isArray(value) && value.length===3 && value.every(Number.isFinite);
const unique = (ids:readonly string[])=>new Set(ids).size===ids.length;
function layer(value:unknown):value is ModelLayer {
  if(!object(value) || !validId(value.id) || !Array.isArray(value.levels) || !value.levels.length) return false;
  const levels=value.levels;
  return levels.every((item,index)=>{
    if(!object(item) || typeof item.url!=='string' || !/^\/models\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:glb|gltf)$/.test(item.url)) return false;
    return typeof item.minScreenSize==='number' && Number.isFinite(item.minScreenSize)
      && (index===0 ? item.minScreenSize===0 : item.minScreenSize>levels[index-1].minScreenSize);
  }) && unique(levels.map(item=>item.url));
}

export function isArchitecturalModel(value:unknown):value is ArchitecturalModel {
  if(!object(value) || value.version!==1 || value.approved!==true) return false;
  const {source,coordinates,terrain,overview,vegetation,sectors,viewpoints,hotspots,dracoDecoder}=value;
  if(!object(source) || !nonempty(source.file) || !nonempty(source.exportView)
    || typeof source.sha256!=='string' || !/^[a-f0-9]{64}$/.test(source.sha256)) return false;
  if(!object(coordinates) || coordinates.units!=='m' || coordinates.up!=='Y'
    || !nonempty(coordinates.sourceCrs) || !point(coordinates.sourceOrigin)) return false;
  if(!layer(terrain) || (overview!==undefined && !layer(overview)) || (vegetation!==undefined && !layer(vegetation))
    || (dracoDecoder!==undefined && dracoDecoder!=='/models/decoders/draco/')) return false;
  if(!Array.isArray(sectors) || !sectors.length || !sectors.every(sector=>
    object(sector) && nonempty(sector.label) && Array.isArray(sector.buildings) && sector.buildings.every(validId)
    && unique(sector.buildings) && (sector.explodedOffset===undefined || point(sector.explodedOffset)) && layer(sector)
  )) return false;
  const layers=[terrain,...(overview?[overview]:[]),...(vegetation?[vegetation]:[]),...sectors];
  if(!unique(layers.map(item=>item.id)) || !unique(sectors.flatMap(sector=>sector.buildings))) return false;
  if(!Array.isArray(viewpoints) || viewpoints.length<2 || !viewpoints.every((view,index)=>
    object(view) && validId(view.id) && nonempty(view.label) && point(view.position) && point(view.target)
    && typeof view.progress==='number' && view.progress>=0 && view.progress<=1
    && (index===0 ? view.progress===0 : view.progress>viewpoints[index-1].progress)
    && (view.layers===undefined || (Array.isArray(view.layers) && unique(view.layers)
      && view.layers.every(id=>sectors.some(sector=>sector.id===id))))
    && (view.renderAnchor===undefined || ['#territorio','#hospedagem','#lazer','#gastronomia','#galeria'].includes(String(view.renderAnchor)))
  ) || viewpoints.at(-1).progress!==1 || !unique(viewpoints.map(view=>view.id))) return false;
  return Array.isArray(hotspots) && hotspots.every(spot=>{
    if(!object(spot) || !validId(spot.id) || !nonempty(spot.label) || !point(spot.position)) return false;
    const sector=sectors.find(item=>item.id===spot.sector);
    return !!sector && (spot.building===undefined || sector.buildings.includes(spot.building));
  }) && unique(hotspots.map(spot=>spot.id));
}

export function chooseLevel(layer:ModelLayer,screenSize:number) {
  return layer.levels.findLast(level=>level.minScreenSize<=screenSize) ?? layer.levels[0];
}

export function cameraAt(views:ArchitecturalModel['viewpoints'],progress:number) {
  const value=Math.max(0,Math.min(1,progress));
  const next=views.findIndex(view=>view.progress>=value);
  if(next<=0) return views[0];
  const from=views[next-1], to=views[next];
  const t=(value-from.progress)/(to.progress-from.progress);
  const mix=(a:Point,b:Point):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  return {position:mix(from.position,to.position),target:mix(from.target,to.target)};
}
