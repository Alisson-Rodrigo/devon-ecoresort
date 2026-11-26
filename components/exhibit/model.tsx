'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { geologySequence } from '../../lib/geology-sequence';
import { finishes } from '../../lib/exhibit';
import { finishSurface } from '../../lib/specimen-assets';
import { loadSpecimenRenderer, warmSpecimenRenderer } from '../../lib/specimen-loader';
import { subscribeViewport } from '../../lib/viewport-motion';
import { Plate } from './visual';

const ModelCanvas = dynamic(loadSpecimenRenderer, {ssr:false});
let supportsWebGL: boolean | undefined;

function detectWebGL() {
  if (supportsWebGL !== undefined) return supportsWebGL;
  const gl = document.createElement('canvas').getContext('webgl2');
  supportsWebGL = Boolean(gl);
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return supportsWebGL;
}

class RendererBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state = {failed:false};
  static getDerivedStateFromError() {return {failed:true};}
  render() {return this.state.failed ? null : this.props.children;}
}

function allowSpeculativeLoad() {
  const connection = (navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
  return !connection?.saveData && !['slow-2g','2g'].includes(connection?.effectiveType ?? '');
}

export function Model({kind,cinematic=false}:{kind:'geology'|'materials';cinematic?:boolean}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [capable,setCapable] = useState(false);
  const [reduced,setReduced] = useState(false);
  const [manual,setManual] = useState<boolean|null>(null);
  const [turn,setTurn] = useState(0);
  const [index,setIndex] = useState(0);
  const [departing,setDeparting] = useState(false);
  const changeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);

  useEffect(()=>()=>{if(changeTimer.current) clearTimeout(changeTimer.current);},[]);
  function chooseMaterial(next:number) {
    if(changeTimer.current) clearTimeout(changeTimer.current);
    if(next===index || reduced || !capable) {
      setDeparting(false);
      setIndex(next);
      return;
    }
    const finish = finishes[next];
    if ('asset' in finish) {
      const preview = new Image();
      preview.src = finishSurface(finish.asset);
    }
    setDeparting(true);
    changeTimer.current=setTimeout(()=>{setIndex(next);setDeparting(false);changeTimer.current=null;},260);
  }
  const [progress,setProgress] = useState(0);
  useEffect(()=>{
    const element=host.current;
    if(!element || !visible || reduced || (!cinematic && kind!=='geology')) return;
    const room=element.closest<HTMLElement>('[data-geology-room]');
    const section=room?.parentElement;
    let start=0;
    let distance=0;
    return subscribeViewport(({y,height,layout})=>{
      if(layout) {
        if(kind==='geology' && room && section) {
          const style=getComputedStyle(room);
          distance=style.position==='sticky' ? section.offsetHeight-room.offsetHeight : 0;
          start=y+section.getBoundingClientRect().top-(parseFloat(style.top)||0);
        } else if(cinematic) {
          const bounds=element.getBoundingClientRect();
          distance=height+bounds.height;
          start=y+bounds.top-height;
        }
      }
      const next=distance>0 ? Math.max(0,Math.min(1,(y-start)/distance)) : 0;
      setProgress(Math.round(next*1000)/1000);
    });
  },[cinematic,kind,visible,reduced]);
  useEffect(() => {
    if (kind!=='geology' || !host.current || !allowSpeculativeLoad() || !('IntersectionObserver' in window)) return;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inRange = false;
    const anticipate = () => {
      if (!inRange || window.scrollY < 96) return;
      nearby.disconnect();
      stop();
      const warm = () => { if (detectWebGL()) warmSpecimenRenderer(); };
      if ('requestIdleCallback' in window) idle=window.requestIdleCallback(warm,{timeout:650});
      else timer=setTimeout(warm,180);
    };
    const nearby = new IntersectionObserver(([entry]) => {
      inRange = entry.isIntersecting;
      anticipate();
    },{rootMargin:'900px 0px'});
    nearby.observe(host.current);
    const stop=subscribeViewport(anticipate);
    return () => {
      nearby.disconnect();
      stop();
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
    };
  },[kind]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    query.addEventListener('change',sync);
    const observer = new IntersectionObserver(([entry]) => {
      sync();
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setCapable(detectWebGL());
    },{threshold:.05});
    if (host.current) observer.observe(host.current);
    return () => {observer.disconnect();query.removeEventListener('change',sync);};
  },[]);
  const sequence=geologySequence(reduced?0:progress);
  const exploded=manual===true;
  const separation=manual===null?sequence.spread:Number(manual);
  const item = finishes[index];
  const application = [
    ['/renders/a06.webp','Revestimento de pedra visível no pórtico · render A06'],
    ['/exhibit/a02.webp','Estrutura de madeira aparente · render A02'],
    ['/renders/a03.webp','Cobertura de telha cerâmica · render A03'],
    ['/exhibit/a15.webp','Panorama da fachada envidraçada · render A15'],
    ['/exhibit/materials/moodboard.webp','Moodboard de materiais · memorial acadêmico'],
  ][index];
  const preview = kind === 'geology' ? '/exhibit/geology/arenito-paisagem.webp'
    : 'asset' in item ? finishSurface(item.asset) : application[0];
  return <div className={`specimen specimen--${kind}`} ref={host} data-geology-phase={kind==='geology'?sequence.phase:undefined}
    style={kind==='geology'?{
      '--geology-land':`${sequence.landscape*100}%`, '--geology-number':String(.14+sequence.number*.63), '--geology-object':String(1-sequence.landscape*.72),
    } as React.CSSProperties:undefined}>
    {kind==='materials' && <div className="exhibit-tools material-tabs" aria-label="Materiais arquitetônicos">{finishes.map((finish,i)=><button key={finish.name} aria-pressed={i===index} onClick={()=>chooseMaterial(i)}><i style={{background:finish.color}} aria-hidden="true"/>{finish.name}</button>)}</div>}
    <div className="specimen-stage" data-departing={departing || undefined}>
      <div className="specimen-display" data-exploded={exploded || undefined}>
        {kind==='geology' && <>
          <div className="geology-landscape" aria-hidden={sequence.landscape<.9}>
            <Plate src="/exhibit/geology/figura-03-cidade-encantada.webp" alt="Afloramentos da Cidade Encantada na Capadócia Nordestina" caption="Cidade Encantada · Rocha, 2026"/>
          </div>
          <span className="geology-number" aria-hidden="true">380.000.000</span>
        </>}
        <div className="specimen-fallback" aria-hidden="true" style={{'--sample-preview': `url("${preview}")`} as React.CSSProperties}/>
        {capable && <RendererBoundary><div className="specimen-canvas" aria-hidden="true"><ModelCanvas active={visible} {...{kind,index,turn,progress,reduced,separation,departing}}/></div></RendererBoundary>}
      </div>
      <div className="specimen-bar">
        <span>{kind==='geology'?'Arenito · representação conceitual':'Amostra volumétrica ilustrativa'}</span>
        {kind==='geology' && <span className="geology-phase">{sequence.phase}</span>}
        {capable && <div className="exhibit-tools">
          <button onClick={()=>setTurn(value=>value+1)}>Girar ↻</button>
          {kind==='geology' && <button aria-pressed={exploded} onClick={()=>setManual(value=>value!==true)}>{exploded?'Reunir camadas':'Separar camadas'}</button>}
          {kind==='geology' && manual!==null && !reduced && <button onClick={()=>setManual(null)}>Retomar rolagem</button>}
        </div>}
      </div>
    </div>
    {kind==='materials' && <div className="material-note" aria-live="polite">
      <Plate src={application[0]} alt={application[1]} caption={application[1]} className="material-application"/>
      <p className="specimen-note"><strong>{item.name}.</strong> {item.description}</p>
    </div>}
  </div>;
}
