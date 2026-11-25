'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BoxGeometry, Group, MathUtils, Mesh } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { geologySequence } from '../../lib/geology-sequence';
import { finishes } from '../../lib/exhibit';
import { rockGeometry, softFloor, strata, surfaceMaps } from './specimen-geometry';

type SceneProps = {kind:'geology'|'materials';index:number;turn:number;progress:number;reduced:boolean;separation:number;departing:boolean};
type Motion = Pick<SceneProps,'turn'|'progress'|'reduced'|'separation'>;

function Ground({low}:{low:boolean}) {
  const map=useMemo(() => softFloor(),[]);
  useEffect(()=>()=>map.dispose(),[map]);
  return <>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.48,0]}>
      <planeGeometry args={[4.2,3.1]}/><meshBasicMaterial map={map} transparent depthWrite={false}/>
    </mesh>
    {!low && <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-1.47,0]}>
      <planeGeometry args={[7,6]}/><shadowMaterial opacity={.28}/>
    </mesh>}
  </>;
}

function Layers({turn,progress,reduced,separation,low}:Motion & {low:boolean}) {
  const group=useRef<Group>(null);
  const pieces=useRef<Group>(null);
  const invalidate=useThree(state=>state.invalidate);
  useEffect(()=>invalidate(),[separation,turn,progress,reduced,invalidate]);
  const layers=useMemo(()=>strata.map(({color,bottom,top},i)=>({
    geometry:rockGeometry(i,low?48:76),
    textures:surfaceMaps(color,'stone',low?128:256),
    center:(bottom+top)/2,
  })),[low]);
  useEffect(()=>()=>layers.forEach(({geometry,textures})=>{
    geometry.dispose();textures.map.dispose();textures.bump.dispose();
  }),[layers]);

  useFrame(({camera,pointer,size},delta)=>{
    if (!group.current || !pieces.current) return;
    const blend=reduced?1:1-Math.exp(-Math.min(delta,.1)*6);
    const scene=geologySequence(progress);
    const framing=1+Math.max(0,1.42-size.width/Math.max(1,size.height))*.62;
    const goals={
      x:reduced?0:pointer.y*.10,
      y:-.31+turn*.65+scene.orbit*.88+(reduced?0:pointer.x*.19),
      z:(5.65-scene.approach*.9+separation*1.75+scene.landscape*.96)*framing,
      lift:.74+scene.orbit*.68,
      spread:separation*.29,
    };
    let moving=false;
    const step=(current:number,target:number)=>{
      moving ||= Math.abs(current-target)>.002;
      return MathUtils.lerp(current,target,blend);
    };
    group.current.rotation.x=step(group.current.rotation.x,goals.x);
    group.current.rotation.y=step(group.current.rotation.y,goals.y);
    group.current.rotation.z=-.11;
    camera.position.z=step(camera.position.z,goals.z);
    camera.position.y=step(camera.position.y,goals.lift);
    camera.lookAt(0,.075+scene.approach*.11,0);
    pieces.current.children.forEach((piece,i)=>{
      piece.position.y=step(piece.position.y,layers[i].center+(i-3)*goals.spread);
      piece.position.x=step(piece.position.x,Math.sin(i*1.7)*separation*.19);
    });
    if (moving && !reduced) invalidate();
  });

  return <group ref={group}><group ref={pieces}>
    {layers.map(({geometry,textures,center},i)=><mesh key={i} castShadow={!low} receiveShadow={!low} geometry={geometry} position={[0,center,0]}>
      <meshStandardMaterial map={textures.map} bumpMap={textures.bump} bumpScale={.075} roughness={.94}/>
    </mesh>)}
  </group></group>;
}

function Sample({index,turn,reduced,low,departing,progress}:Pick<SceneProps,'index'|'turn'|'reduced'|'departing'|'progress'> & {low:boolean}) {
  const group=useRef<Group>(null);
  const sample=useRef<Mesh>(null);
  const invalidate=useThree(state=>state.invalidate);
  const finish=finishes[index];
  const texture=useMemo(()=>surfaceMaps(finish.color,finish.pattern,low?128:256),[finish,low]);
  const geometry=useMemo(()=>{
    if(finish.pattern==='stone') {
      const rock=rockGeometry(3,low?36:60);
      rock.scale(.65,2.3,.81);
      return rock;
    }
    if(finish.pattern==='glass') return new BoxGeometry(1.94,1.4,.075);
    return new RoundedBoxGeometry(1.9,1.19,finish.pattern==='clay'?.45:.27,low?2:4,.053);
  },[finish,low]);
  useEffect(()=>()=>{texture.map.dispose();texture.bump.dispose();geometry.dispose();},[texture,geometry]);
  const elapsed=useRef(0);
  useEffect(()=>{elapsed.current=0;invalidate();},[index,turn,reduced,departing,invalidate]);
  useEffect(()=>invalidate(),[progress,invalidate]);
  useFrame(({camera,pointer},delta)=>{
    if(!group.current) return;
    elapsed.current+=Math.min(delta,.06);
    const opening=reduced?1:Math.min(1,elapsed.current*(departing?3.85:2.3));
    const blend=reduced?1:1-Math.exp(-Math.min(delta,.1)*7);
    const target=.61+turn*.68+(reduced?0:pointer.x*.35+progress*.95);
    const tilt=.13+(reduced?0:-pointer.y*.23);
    group.current.rotation.y=MathUtils.lerp(group.current.rotation.y,target,blend);
    group.current.rotation.x=MathUtils.lerp(group.current.rotation.x,tilt,blend);
    const ease=MathUtils.smoothstep(opening,0,1);
    group.current.scale.setScalar(departing?1.18-.8*ease:.44+.74*ease);
    group.current.position.x=departing?ease*1.45:(ease-1)*1.35;
    group.current.position.y=-.19+opening*.15;
    camera.position.set(finish.pattern==='wood'?-.38:.19,finish.pattern==='glass'?1.72:1.06,finish.pattern==='screen'?4.85:4.54);
    camera.lookAt(0,-.12,0);
    if(sample.current && finish.pattern==='stone') sample.current.rotation.z=-.07;
    if(!reduced && (opening<1 || Math.abs(target-group.current.rotation.y)>.002 || Math.abs(tilt-group.current.rotation.x)>.002)) invalidate();
  });
  return <>
    {finish.pattern!=='glass' && finish.pattern!=='wood' && <mesh position={[0,-1.14,0]} receiveShadow>
      <cylinderGeometry args={[1.08,1.19,.54,48]} />
      <meshStandardMaterial color={finish.pattern==='stone'?'#8b7561':'#b09a7a'} roughness={.9}/>
    </mesh>}
    <group ref={group}>
      {finish.pattern==='screen' ? Array.from({length:6},(_,i)=><mesh key={i} castShadow={!low} position={i<3?[(i-1)*.64,0,0]:[0,(i-4)*.49,0]}>
        <boxGeometry args={i<3?[.19,1.19,.43]:[1.5,.16,.43]}/>
        <meshStandardMaterial map={texture.map} bumpMap={texture.bump} bumpScale={.044} roughness={.83}/>
      </mesh>) : <mesh ref={sample} geometry={geometry} castShadow={!low} rotation={finish.pattern==='stone'?[.38,0,0]:[0,0,-.11]}>
        <meshPhysicalMaterial map={finish.pattern==='glass'?null:texture.map} color={finish.pattern==='glass'?'#86b4a7':'white'} bumpMap={finish.pattern==='glass'?null:texture.bump} bumpScale={.049} roughness={finish.pattern==='glass'?.12:.74} metalness={.1} transparent={finish.pattern==='glass'} opacity={finish.pattern==='glass'?.54:1} clearcoat={finish.pattern==='glass'?.92:.11}/>
      </mesh>}
    </group>
  </>;
}

function QualityMonitor() {
  const slowFrames=useRef(0);
  const firstFrame=useRef(true);
  useFrame(({gl,viewport,setDpr},delta)=>{
    if (firstFrame.current) {
      firstFrame.current=false;
      requestAnimationFrame(()=>{gl.domElement.dataset.frameReady='true';});
    }
    if (viewport.dpr<=1 || delta>.14) return;
    slowFrames.current = delta>.035 ? slowFrames.current+1 : Math.max(0,slowFrames.current-1);
    if (slowFrames.current>=8) setDpr(1);
  });
  return null;
}

export default function ModelCanvas({kind,index,turn,progress,reduced,separation,departing}:SceneProps) {
  const [low]=useState(()=>matchMedia('(pointer: coarse)').matches || navigator.hardwareConcurrency<=4);
  const wake=useRef<()=>void>(()=>{});
  return <Canvas frameloop="demand" dpr={[1,low?1.12:1.55]} camera={{position:[0,1.3,5.3],fov:35}}
    shadows={!low} gl={{alpha:true,antialias:!low,powerPreference:'low-power'}}
    onCreated={({invalidate})=>{wake.current=invalidate;invalidate();}} onPointerMove={()=>{if(!reduced) wake.current();}}>
    <hemisphereLight args={['#f4eddf','#8c7157',2.4]}/>
    <directionalLight castShadow={!low} position={[-3.4,5.6,3.2]} color="#ffdbb0" intensity={2.25} shadow-mapSize={[512,512]} shadow-bias={-.0004} shadow-normalBias={.025}/>
    <directionalLight position={[3,1,-4]} color="#a9bcd2" intensity={1.65}/>
    <QualityMonitor/>
    <Ground low={low}/>
    {kind==='geology'?<Layers {...{turn,progress,reduced,low,separation}}/>:<Sample {...{index,turn,reduced,low,departing,progress}}/>}
  </Canvas>;
}
