'use client';

import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Group, LoadingManager, Material, Mesh, Object3D, Texture, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { cameraAt, chooseLevel, type ArchitecturalModel, type ModelLayer, type Point } from '../../lib/architectural-model';

const origin:Point=[0,0,0];
type AssetState={status:'loading';progress:number}|{status:'ready'|'error';progress:number};

function disposeModel(scene:Object3D) {
  const geometries=new Set<Mesh['geometry']>();
  const materials=new Set<Material>();
  const textures=new Set<Texture>();
  scene.traverse(node=>{
    if(!(node instanceof Mesh)) return;
    geometries.add(node.geometry);
    for(const material of Array.isArray(node.material)?node.material:[node.material]) {
      materials.add(material);
      for(const value of Object.values(material)) if(value instanceof Texture) textures.add(value);
    }
    if('skeleton' in node && node.skeleton && typeof node.skeleton==='object' && 'dispose' in node.skeleton
      && typeof node.skeleton.dispose==='function') node.skeleton.dispose();
  });
  const images=new Set<ImageBitmap>();
  for(const texture of textures){
    if(typeof ImageBitmap!=='undefined' && texture.source.data instanceof ImageBitmap) images.add(texture.source.data);
    texture.dispose();
  }
  for(const image of images) image.close();
  for(const material of materials) material.dispose();
  for(const geometry of geometries) geometry.dispose();
}

function useLayer(url:string,report:(state:AssetState)=>void,dracoPath?:string) {
  const [asset,setAsset]=useState<{url:string;scene:Object3D}|null>(null);
  useEffect(()=>{
    let active=true, model:Object3D|undefined;
    const manager=new LoadingManager();
    manager.setURLModifier(resource=>{
      if(resource.startsWith('blob:') || resource.startsWith('data:')) return resource;
      const candidate=new URL(resource,location.href);
      if(candidate.origin!==location.origin || !candidate.pathname.startsWith('/models/')) throw new Error('Recurso 3D fora do catálogo local.');
      return candidate.href;
    });
    const loader=new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder);
    const draco=dracoPath?new DRACOLoader(manager).setDecoderPath(dracoPath):undefined;
    if(draco) loader.setDRACOLoader(draco);
    const request=new AbortController();
    async function load() {
      report({status:'loading',progress:0});
      const response=await fetch(url,{signal:request.signal});
      if(!response.ok) throw new Error(`Falha no carregamento: HTTP ${response.status}`);
      const total=Number(response.headers.get('Content-Length'));
      const reader=response.body?.getReader();
      let buffer:ArrayBuffer;
      if(reader && total>0) {
        const chunks:Uint8Array[]=[];
        let received=0;
        while(true) {
          const {done,value}=await reader.read();
          if(done) break;
          chunks.push(value);received+=value.length;
          if(active) report({status:'loading',progress:Math.min(.97,received/total)});
        }
        const bytes=new Uint8Array(received);
        let offset=0;
        for(const chunk of chunks) {bytes.set(chunk,offset);offset+=chunk.length;}
        buffer=bytes.buffer;
      } else {
        reader?.releaseLock();
        buffer=await response.arrayBuffer();
      }
      const gltf=await loader.parseAsync(buffer,url.slice(0,url.lastIndexOf('/')+1));
      model=gltf.scene;
      if(!active) { disposeModel(model);return; }
      setAsset({url,scene:model});
      report({status:'ready',progress:1});
    }
    void load().catch(()=>{if(active)report({status:'error',progress:0});});
    return ()=>{active=false;request.abort();draco?.dispose();if(model)disposeModel(model);};
  },[url,report,dracoPath]);
  return asset?.url===url?asset.scene:null;
}

function LayerAsset({layer,screen,offset,buildingIds,selectedBuilding,hiddenBuildings,draco,onReport,onSelect,reduced,details}:{
  layer:ModelLayer;screen:number;offset:Point;buildingIds?:readonly string[];selectedBuilding?:string;hiddenBuildings:readonly string[];
  draco?:string;onReport:(id:string,status:AssetState)=>void;onSelect:(id:string,building?:string)=>void;reduced:boolean;details:boolean;
}) {
  const group=useRef<Group>(null);
  const low=layer.levels[0];
  const desired=details?chooseLevel(layer,screen):low;
  const [baseReady,setBaseReady]=useState(false);
  const [detailsReady,setDetailsReady]=useState(false);
  const invalidate=useThree(state=>state.invalidate);
  const previousOffset=useRef(new Vector3());
  const desiredOffset=useRef(new Vector3());
  useEffect(()=>{desiredOffset.current.set(...offset);invalidate();},[offset,invalidate]);

  useFrame((_,dt)=>{
    if(!group.current) return;
    const current=previousOffset.current;
    if(reduced) current.copy(desiredOffset.current);
    else current.lerp(desiredOffset.current,1-Math.exp(-Math.min(dt,.1)*7));
    group.current.position.copy(current);
    if(current.distanceToSquared(desiredOffset.current)>.00001) invalidate();
  });

  function select(event:ThreeEvent<MouseEvent>) {
    if(!buildingIds || event.delta>5) return;
    event.stopPropagation();
    for(let node:Object3D|null=event.object;node && node!==group.current;node=node.parent){
      if(buildingIds.includes(node.name)&&!hiddenBuildings.includes(node.name)){onSelect(layer.id,node.name);return;}
    }
    onSelect(layer.id);
  }
  return <group ref={group} onClick={select}>
    <Asset url={low.url} draco={draco} visible={!detailsReady || desired===low} selectedBuilding={selectedBuilding} hiddenBuildings={hiddenBuildings} onState={state=>{
      setBaseReady(state.status==='ready');onReport(layer.id,state);
    }}/>
    {baseReady && desired!==low && <Asset key={desired.url} url={desired.url} draco={draco} visible selectedBuilding={selectedBuilding} hiddenBuildings={hiddenBuildings} onState={state=>{
      setDetailsReady(state.status==='ready');onReport(layer.id,state.status==='error'?{status:'ready',progress:1}:state);
    }}/>}
  </group>;
}

function Asset({url,draco,visible,onState,selectedBuilding,hiddenBuildings}:{url:string;draco?:string;visible:boolean;onState:(state:AssetState)=>void;selectedBuilding?:string;hiddenBuildings:readonly string[]}) {
  const reporter=useRef(onState);
  useEffect(()=>{reporter.current=onState;},[onState]);
  const [relay]=useState(()=> (state:AssetState)=>reporter.current(state));
  const scene=useLayer(url,relay,draco);
  const invalidate=useThree(state=>state.invalidate);
  useEffect(()=>{
    if(!scene) return;
    const changed=hiddenBuildings.flatMap(id=>{
      const node=scene.getObjectByName(id);
      return node?[{node,visible:node.visible}]:[];
    });
    for(const {node} of changed) node.visible=false;
    invalidate();
    return ()=>{for(const {node,visible} of changed) node.visible=visible;};
  },[scene,hiddenBuildings,invalidate]);
  return scene?<group visible={visible}><primitive object={scene} dispose={null}/>
    {selectedBuilding && !hiddenBuildings.includes(selectedBuilding) && scene.getObjectByName(selectedBuilding) && <BuildingMarker object={scene.getObjectByName(selectedBuilding)!}/>}
  </group>:null;
}

function BuildingMarker({object}:{object:Object3D}) {
  const marker=useRef<Group>(null);
  const world=useRef(new Vector3());
  useFrame(()=>{
    const parent=marker.current?.parent;
    if(!parent || !marker.current) return;
    object.getWorldPosition(world.current);
    marker.current.position.copy(parent.worldToLocal(world.current));
  });
  return <group ref={marker}><Html center><span className="architecture-pin" aria-hidden="true">◆</span></Html></group>;
}

function CameraRig({look,reduced}:{look:ReturnType<typeof cameraAt>;reduced:boolean}) {
  const controls=useRef<ComponentRef<typeof OrbitControls>>(null);
  const {camera,invalidate}=useThree();
  const desired=useRef<{position:Vector3;target:Vector3}|null>(null);
  useEffect(()=>{
    desired.current={position:new Vector3(...look.position),target:new Vector3(...look.target)};
    invalidate();
  },[look,invalidate]);
  useFrame((_,dt)=>{
    if(!controls.current || !desired.current)return;
    const pose=desired.current;
    const factor=reduced?1:1-Math.exp(-Math.min(dt,.1)*6);
    camera.position.lerp(pose.position,factor);
    controls.current.target.lerp(pose.target,factor);
    controls.current.update();
    if(camera.position.distanceToSquared(pose.position)+controls.current.target.distanceToSquared(pose.target)>.0001) invalidate();
    else desired.current=null;
  });
  return <OrbitControls ref={controls} enableZoom={false} enableDamping={!reduced} onStart={()=>{desired.current=null;}}/>;
}

export default function ViewerCanvas({model}:{model:ArchitecturalModel}) {
  const [visible,setVisible]=useState<string[]>([]);
  const [hiddenBuildings,setHiddenBuildings]=useState<string[]>([]);
  const [selected,setSelected]=useState<{id:string;building?:string}|null>(null);
  const [night,setNight]=useState(false);
  const [exploded,setExploded]=useState(false);
  const [follow,setFollow]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [progress,setProgress]=useState(0);
  const [viewIndex,setViewIndex]=useState(0);
  const [zoom,setZoom]=useState(1);
  const [assets,setAssets]=useState<Record<string,AssetState>>({});
  const [onScreen,setOnScreen]=useState(true);
  const [screen,setScreen]=useState(0);
  const stage=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const query=matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>setReduced(query.matches);
    const observer=new IntersectionObserver(([entry])=>{change();setOnScreen(entry.isIntersecting);});
    const size=new ResizeObserver(([entry])=>setScreen(entry.contentRect.width));
    if(stage.current){observer.observe(stage.current);size.observe(stage.current);}
    query.addEventListener('change',change);
    return ()=>{observer.disconnect();size.disconnect();query.removeEventListener('change',change);};
  },[]);
  useEffect(()=>{
    if(!follow||reduced||!onScreen) return;
    let frame=0;
    const sync=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        const bounds=stage.current?.getBoundingClientRect();
        if(bounds)setProgress(Math.max(0,Math.min(1,(innerHeight-bounds.top)/(innerHeight+bounds.height))));
      });
    };
    addEventListener('scroll',sync,{passive:true});
    sync();
    return ()=>{removeEventListener('scroll',sync);cancelAnimationFrame(frame);};
  },[follow,onScreen,reduced]);

  const landmark=follow&&!reduced
    ? model.viewpoints.findLast(view=>view.progress<=progress) ?? model.viewpoints[0]
    : model.viewpoints[viewIndex];
  const storyLayers=landmark.layers;
  const analytical=visible.length>0 || storyLayers!==undefined || !model.overview || exploded;
  const shown=model.sectors.filter(layer=>analytical && (visible.length?visible.includes(layer.id):storyLayers===undefined || storyLayers.includes(layer.id)));
  const active=[model.terrain,...(model.vegetation?[model.vegetation]:[]),...(!analytical&&model.overview?[model.overview]:shown)];
  const states=active.map(layer=>assets[layer.id]);
  const failures=states.filter(state=>state?.status==='error').length;
  const ready=states.length>0 && states.every(state=>state?.status==='ready');
  const loaded=Math.round(states.reduce((sum,state)=>sum+(state?.progress ?? 0),0)*100/states.length);
  const [look,setLook]=useState(()=>cameraAt(model.viewpoints,0));
  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      const pose=cameraAt(model.viewpoints,follow&&!reduced?progress:model.viewpoints[viewIndex].progress);
      setLook({target:pose.target,position:pose.position.map((value,i)=>pose.target[i]+(value-pose.target[i])/zoom) as [number,number,number]});
    });
    return ()=>cancelAnimationFrame(frame);
  },[model.viewpoints,follow,reduced,progress,viewIndex,zoom]);
  function report(id:string,state:AssetState){
    setAssets(old=>{
      const previous=old[id];
      if(previous?.status===state.status && Math.abs(previous.progress-state.progress)<.02) return old;
      return {...old,[id]:state};
    });
  }
  function select(id:string,building?:string){setSelected({id,building});}
  function showSector(id:string){setVisible(current=>current.includes(id)?current.filter(item=>item!==id):[...current,id]);select(id);}
  return <div className="architectural-canvas-area">
    <div className="exhibit-tools" aria-label="Controles do modelo">
      <button onClick={()=>{setVisible(model.sectors.map(layer=>layer.id));setHiddenBuildings([]);setSelected(null);setExploded(false);setFollow(false);}}>Implantação completa</button>
      <button disabled={zoom>=2.5} onClick={()=>setZoom(value=>Math.min(2.5,value*1.27))}>Aproximar +</button>
      <button disabled={zoom<=.55} onClick={()=>setZoom(value=>Math.max(.55,value/1.27))}>Afastar −</button>
      <button aria-pressed={night} onClick={()=>setNight(!night)}>{night?'Luz diurna':'Luz noturna'}</button>
      {model.sectors.some(layer=>layer.explodedOffset) && <button aria-pressed={exploded} onClick={()=>setExploded(!exploded)}>Vista explodida</button>}
      <button aria-pressed={follow&&!reduced} disabled={reduced} onClick={()=>setFollow(!follow)}>Câmera pela rolagem</button>
      {model.viewpoints.map((view,index)=><button key={view.id} aria-pressed={!follow&&viewIndex===index} onClick={()=>{setFollow(false);setViewIndex(index);setLook(cameraAt(model.viewpoints,view.progress));}}>{view.label}</button>)}
    </div>
    <div className="exhibit-tools" aria-label="Visibilidade dos setores">
      {model.sectors.map(layer=><button key={layer.id} aria-pressed={visible.includes(layer.id)} onClick={()=>showSector(layer.id)}>{layer.label}</button>)}
    </div>
    <p className="architecture-status" role="status">{!onScreen?'Modelo pausado.':failures?'Um ou mais arquivos não carregaram. A prancha oficial continua disponível.':ready?'Modelo carregado. Arraste para girar ou use as vistas.':`Carregando modelos · ${loaded}%`}</p>
    <div className="architecture-stage" ref={stage} data-architecture-stage>
      {onScreen&&<Canvas camera={{position:[...model.viewpoints[0].position],near:.1,far:5000,fov:43}} dpr={[1,1.4]} frameloop="demand">
        <color attach="background" args={[night?'#16222e':'#e8e0d0']}/>
        <hemisphereLight args={[night?'#98b8ff':'#ffffff','#776149',night?1.1:2.2]}/>
        <directionalLight position={[36,78,-42]} color={night?'#a7bbff':'#ffe1b7'} intensity={night?1.1:2.4}/>
        <CameraRig look={look} reduced={reduced}/>
        {active.map(layer=>{
          const sector=model.sectors.find(item=>item.id===layer.id);
          return <LayerAsset key={layer.id} layer={layer} screen={screen} offset={exploded&&sector?.explodedOffset?sector.explodedOffset:origin}
            buildingIds={sector?.buildings} hiddenBuildings={hiddenBuildings} selectedBuilding={selected?.id===layer.id?selected.building:undefined} draco={model.dracoDecoder}
            onSelect={select} onReport={report} reduced={reduced} details={selected?.id===layer.id}/>;
        })}
        {model.hotspots.filter(spot=>shown.some(layer=>layer.id===spot.sector)).map(spot=>{
          const sector=model.sectors.find(layer=>layer.id===spot.sector);
          const offset=exploded&&sector?.explodedOffset?sector.explodedOffset:origin;
          return <Html center key={spot.id} position={spot.position.map((axis,i)=>axis+offset[i]) as [number,number,number]}>
            <button className="architecture-pin" aria-label={spot.label} onClick={()=>select(spot.sector,spot.building)}>+</button>
          </Html>;
        })}
      </Canvas>}
    </div>
    <div className="exhibit-tools" aria-label="Elementos do modelo">
      {model.hotspots.map(spot=><button key={spot.id} aria-pressed={selected?.id===spot.sector&&selected.building===spot.building} onClick={()=>{setVisible([spot.sector]);select(spot.sector,spot.building);}}>{spot.label}</button>)}
      {selected?.building && <button aria-pressed={hiddenBuildings.includes(selected.building)} onClick={()=>{
        const id=selected.building!;
        setHiddenBuildings(old=>old.includes(id)?old.filter(item=>item!==id):[...old,id]);
      }}>{hiddenBuildings.includes(selected.building)?'Mostrar edifício selecionado':'Ocultar edifício selecionado'}</button>}
      {shown.find(layer=>layer.id===selected?.id)?.buildings.map(id=><button key={id} aria-pressed={selected?.building===id} onClick={()=>select(selected!.id,id)}>{id}</button>)}
    </div>
    {landmark.renderAnchor && <p className="architecture-status"><a href={landmark.renderAnchor}>Ver renderizações oficiais ↗</a></p>}
    <p className="architecture-status" aria-live="polite">{selected?model.sectors.find(layer=>layer.id===selected.id)?.label+(selected.building?` · ${selected.building}`:''):'Implantação oficial'} · <a href="#implantacao">Voltar à prancha</a></p>
  </div>;
}
