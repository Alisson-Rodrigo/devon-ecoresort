'use client';

import { applyProps, Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Group, MathUtils, PMREMGenerator, TextureLoader } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { geologySequence } from '../../lib/geology-sequence';
import { finishes } from '../../lib/exhibit';
import { finishSurface, sandstoneSurface } from '../../lib/specimen-assets';
import { cobogoGeometry, photoRelief, rockGeometry, softFloor, strata, tileFace } from './specimen-geometry';
import { colorTexture, sandstoneMaterial } from './specimen-surfaces';

type SceneProps = {kind:'geology'|'materials';index:number;turn:number;progress:number;reduced:boolean;separation:number;departing:boolean;active:boolean};
type Motion = Pick<SceneProps,'turn'|'progress'|'reduced'|'separation'>;
type Finish = (typeof finishes)[number];
type PhotoFinish = Extract<Finish, {asset: string}>;

function Ground({height, low}: {height: number; low: boolean}) {
  const map = useMemo(() => softFloor(), []);
  useEffect(() => () => map.dispose(), [map]);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[.12, height, -.12]}>
      <planeGeometry args={[4.25, 2.85]}/>
      <meshBasicMaterial map={map} transparent depthWrite={false}/>
    </mesh>
    {!low && <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, height + .005, 0]}>
      <planeGeometry args={[8, 7]}/>
      <shadowMaterial opacity={.18} depthWrite={false}/>
    </mesh>}
  </>;
}

function Layers({turn, progress, reduced, separation, low}: Motion & {low: boolean}) {
  const specimen = useRef<Group>(null);
  const invalidate = useThree(state => state.invalidate);
  const surface = useLoader(TextureLoader, sandstoneSurface);
  const material = useMemo(() => sandstoneMaterial(surface), [surface]);
  const layers = useMemo(() => strata.map(({bottom, top}, index) => ({
    geometry: rockGeometry(index, low ? 72 : 112), center: (bottom + top) / 2,
  })), [low]);
  useEffect(() => invalidate(), [separation, turn, progress, reduced, invalidate]);
  useEffect(() => () => {
    layers.forEach(({ geometry }) => geometry.dispose());
    material.dispose();
  }, [layers, material]);

  useFrame(({camera, pointer, size}, delta) => {
    if (!specimen.current) return;
    // A stalled software frame must settle immediately instead of queuing many expensive redraws.
    const blend = reduced || delta > .14 ? 1 : 1 - Math.exp(-delta * 7);
    const scene = geologySequence(progress);
    const framing = 1 + Math.max(0, 1.49 - size.width / Math.max(1, size.height)) * .68;
    let moving = false;
    const step = (current: number, target: number) => {
      moving ||= Math.abs(current - target) > .002;
      return MathUtils.lerp(current, target, blend);
    };
    const group = specimen.current;
    group.rotation.x = step(group.rotation.x, reduced ? 0 : pointer.y * .055);
    group.rotation.y = step(group.rotation.y, -.25 + turn * .64 + scene.orbit * .67 + (reduced ? 0 : pointer.x * .105));
    group.rotation.z = -.036;
    group.position.y = step(group.position.y, separation * .54);
    camera.position.z = step(camera.position.z, (5.75 - scene.approach * .76 + separation * 1.65 + scene.landscape * .70) * framing);
    camera.position.y = step(camera.position.y, 1.15 + scene.orbit * .47 + separation * .60);
    camera.lookAt(0, .035 + separation * .26, 0);
    group.children.forEach((piece, i) => {
      piece.position.y = step(piece.position.y, layers[i].center + (i - 3) * separation * .213);
      piece.position.x = step(piece.position.x, Math.sin(i * 1.7) * separation * .115);
    });
    if (moving && !reduced) invalidate();
  });

  return <group ref={specimen}>
    {layers.map(({geometry, center}) => <mesh key={center} castShadow={!low} receiveShadow={!low}
      geometry={geometry} material={material} position={[0, center, 0]}/>)}
  </group>;
}

function PhotoTile({finish, low}: {finish: PhotoFinish; low: boolean}) {
  const photograph = useLoader(TextureLoader, finishSurface(finish.asset));
  const surface = colorTexture(photograph);
  const thickness = finish.pattern === 'stone' ? .20 : finish.pattern === 'clay' ? .14 : .082;
  const { backing, face, bump } = useMemo(() => {
    const relief = photoRelief(photograph.image, low);
    const amplitude = finish.pattern === 'stone' ? .112 : finish.pattern === 'clay' ? .058 : .033;
    return {
      backing: new RoundedBoxGeometry(2.18, thickness, 1.57, 2, .018),
      face: tileFace(2.18, 1.57, low ? 52 : 94, relief, amplitude),
      bump: relief.bump,
    };
  }, [finish, photograph, low, thickness]);
  useEffect(() => () => { backing.dispose(); face.dispose(); bump.dispose(); }, [backing, face, bump]);

  return <group position={[0, -.615 + thickness + .018, .02]}>
    <mesh position={[0, -.018 - thickness / 2, 0]} castShadow={!low} geometry={backing}>
      <meshStandardMaterial color={finish.pattern === 'stone' ? '#7f7464' : finish.color} roughness={.88}/>
    </mesh>
    <mesh geometry={face}>
      <meshStandardMaterial map={surface} bumpMap={bump} bumpScale={finish.pattern === 'wood' ? .038 : .087}
        roughness={finish.pattern === 'wood' ? .62 : .91}/>
    </mesh>
  </group>;
}

function Glass({low}: {low: boolean}) {
  const geometry = useMemo(() => new RoundedBoxGeometry(1.87, 1.30, .074, 2, .012), []);
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const studio = new RoomEnvironment();
    const target = generator.fromScene(studio, .065);
    studio.dispose();
    generator.dispose();
    const previous = scene.environment;
    applyProps(scene, { environment: target.texture });
    invalidate();
    return () => {
      applyProps(scene, { environment: previous });
      target.dispose();
    };
  }, [gl, scene, invalidate]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <>
    <mesh position={[0, .11, -.05]} rotation={[-.115, 0, 0]} geometry={geometry}>
      <meshPhysicalMaterial color="#cce4d7" transparent opacity={.30} transmission={.9} ior={1.50} thickness={.19}
        roughness={.104} attenuationColor="#649b80" attenuationDistance={.81} envMapIntensity={.51}/>
    </mesh>
    {[-.61, .61].map(x => <mesh key={x} position={[x, -.537, .02]} castShadow={!low}>
      <boxGeometry args={[.21, .15, .40]}/>
      <meshStandardMaterial color="#b7a892" roughness={.95}/>
    </mesh>)}
  </>;
}

const screenBlocks = [
  { x: -.39, y: -.238, color: '#a67455' },
  { x: .39, y: -.238, color: '#b17b5b' },
  { x: -.39, y: .535, color: '#af7b5b' },
  { x: .39, y: .535, color: '#a87251' },
];

function Cobogo({low}: {low: boolean}) {
  const surface = useLoader(TextureLoader, finishSurface('ceramica-porosa'));
  const geometry = useMemo(() => cobogoGeometry(low), [low]);
  const { bump } = useMemo(() => photoRelief(surface.image, low), [surface, low]);
  useEffect(() => () => { geometry.dispose(); bump.dispose(); }, [geometry, bump]);
  return <group rotation={[-.042, 0, 0]}>
    {screenBlocks.map(({x, y, color}) => <mesh key={color} geometry={geometry} position={[x, y, .04]} castShadow={!low} receiveShadow={!low}>
      <meshStandardMaterial color={color} bumpMap={bump} bumpScale={.077} roughness={.91}/>
    </mesh>)}
  </group>;
}

function Sample({index, turn, reduced, low, departing, progress}: Omit<SceneProps,'kind'|'separation'|'active'> & {low: boolean}) {
  const specimen = useRef<Group>(null);
  const invalidate = useThree(state => state.invalidate);
  const finish = finishes[index];
  const base = useMemo(() => new RoundedBoxGeometry(2.64, .108, 1.90, 2, .027), []);
  useEffect(() => () => base.dispose(), [base]);
  useEffect(() => invalidate(), [index, turn, reduced, departing, progress, invalidate]);
  useFrame(({camera, pointer, size}, delta) => {
    if (!specimen.current) return;
    const group = specimen.current;
    const solid = 'asset' in finish;
    const viewpoint = solid ? 1.96 : 1.10;
    const framing = 1 + Math.max(0, 1.32 - size.width / Math.max(1, size.height)) * .4;
    const blend = reduced || delta > .14 ? 1 : 1 - Math.exp(-delta * 8);
    const angle = (solid ? -.31 : -.36) + turn * .65 + (reduced ? 0 : .23 * progress + pointer.x * .12);
    const scale = departing && !reduced ? .965 : 1;
    group.rotation.y = MathUtils.lerp(group.rotation.y, angle, blend);
    group.scale.setScalar(MathUtils.lerp(group.scale.x, scale, blend));
    camera.position.set(.10, viewpoint, (solid ? 4.42 : 4.58) * framing);
    camera.lookAt(0, solid ? -.37 : -.08, 0);
    if (!reduced && (Math.abs(angle - group.rotation.y) > .002 || Math.abs(group.scale.x - scale) > .002)) invalidate();
  });

  return <group ref={specimen}>
    <mesh position={[0, -.671, 0]} castShadow={!low} receiveShadow={!low} geometry={base}>
      <meshStandardMaterial color="#b7a488" roughness={.94}/>
    </mesh>
    {'asset' in finish ? <PhotoTile finish={finish} low={low}/>
      : finish.pattern === 'glass' ? <Glass low={low}/> : <Cobogo low={low}/>}
  </group>;
}

function QualityMonitor() {
  const slowFrames = useRef(0);
  const firstFrame = useRef(true);
  useFrame(({gl, viewport, setDpr}, delta) => {
    if (firstFrame.current) {
      firstFrame.current = false;
      requestAnimationFrame(() => { gl.domElement.dataset.frameReady = 'true'; });
    }
    if (viewport.dpr <= 1 || delta > .14) return;
    slowFrames.current = delta > .035 ? slowFrames.current + 1 : Math.max(0, slowFrames.current - 1);
    if (slowFrames.current >= 8) setDpr(1);
  });
  return null;
}

export default function ModelCanvas({kind, index, turn, progress, reduced, separation, departing, active}: SceneProps) {
  const [low] = useState(() => matchMedia('(pointer: coarse)').matches || navigator.hardwareConcurrency <= 4);
  const wake = useRef<() => void>(() => {});
  useEffect(() => { if (active) wake.current(); }, [active]);
  return <Canvas frameloop={active ? 'demand' : 'never'} dpr={[1, low ? 1.12 : 1.55]} camera={{position: [0, 1.2, 5.8], fov: 35}}
    shadows={!low} gl={{alpha: true, antialias: true, powerPreference: 'low-power'}}
    onCreated={({gl, invalidate}) => {
      gl.transmissionResolutionScale = low ? .4 : .62;
      wake.current = invalidate;
      invalidate();
    }} onPointerMove={() => { if (!reduced) wake.current(); }}>
    <hemisphereLight args={['#f3f2ef', '#a89580', 1.65]}/>
    <directionalLight castShadow={!low} position={[-3.4, 5.6, 3.2]} color="#fff5e8" intensity={2.65}
      shadow-mapSize={[1024, 1024]} shadow-bias={-.00025} shadow-normalBias={.028}
      shadow-camera-left={-3.1} shadow-camera-right={3.1} shadow-camera-top={3} shadow-camera-bottom={-3}/>
    <directionalLight position={[3.4, 1.6, -3.8]} color="#e5ebf3" intensity={.68}/>
    <Suspense fallback={null}>
      <Ground height={kind === 'geology' ? -.976 : -.729} low={low}/>
      {kind === 'geology' ? <Layers {...{turn, progress, reduced, low, separation}}/>
        : <Sample {...{index, turn, reduced, low, departing, progress}}/>}
      <QualityMonitor/>
    </Suspense>
  </Canvas>;
}
