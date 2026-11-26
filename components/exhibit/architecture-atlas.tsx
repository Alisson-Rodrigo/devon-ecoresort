'use client';

import { useEffect, useRef, useState } from 'react';
import { chalets } from '../../lib/exhibit';
import { subscribeViewport } from '../../lib/viewport-motion';
import { Plate } from './visual';

const movements = [
  ['O terreno','masterplan/topografia-terreno.webp','As cotas aproximadas de +310 a +340 m orientam o escalonamento.'],
  ['A implantação','masterplan/implantacao-geral.webp','Os blocos se distribuem entre o acesso e as cotas elevadas.'],
  ['Os caminhos','masterplan/fluxos-acessos.svg','A prancha distingue veículos de hóspedes, serviço e carrinhos de golfe. O memorial também descreve percursos a pé entre os chalés.'],
  ['Os setores','masterplan/setorizacao.svg','Guarita, acolhimento, hospedagem, lazer e infraestrutura de apoio aparecem no desenho oficial.'],
  ['A descoberta','architecture/aerea-chegada-lazer.webp','A vista aérea aproxima os níveis que abrigam recepção, restaurante e lazer.'],
  ['A experiência','a21.webp','Em escala humana, o terraço das piscinas abre a vista para o horizonte.'],
] as const;

export function ImplantationSequence() {
  const host=useRef<HTMLDivElement>(null);
  const [phase,setPhase]=useState(0);
  const [manual,setManual]=useState<number|null>(null);
  const current=manual??phase;
  useEffect(()=>{
    const element=host.current;
    const room=element?.firstElementChild;
    if(!element || !room) return;
    if (!('IntersectionObserver' in window)) return;
    let stop: (() => void) | undefined;
    let start=0;
    let distance=0;
    const observer=new IntersectionObserver(([entry])=>{
      stop?.();
      stop=entry.isIntersecting ? subscribeViewport(({ y, layout })=>{
        if(layout) {
          const style=getComputedStyle(room);
          distance=style.position==='sticky' ? element.offsetHeight-room.clientHeight : 0;
          start=y+element.getBoundingClientRect().top-(parseFloat(style.top)||0);
        }
        const next=distance>0 ? Math.floor((y-start)/distance*movements.length) : 0;
        setPhase(Math.max(0,Math.min(movements.length-1,next)));
      }) : undefined;
    },{rootMargin:'120px 0px'});
    observer.observe(element);
    return ()=>{observer.disconnect();stop?.();};
  },[]);
  const [title,asset,description]=movements[current];
  return <div className="implantation-sequence" ref={host} data-phase={current+1}>
    <div className="implantation-room">
      <div className="implantation-frame" data-phase={current+1}>
        <Plate src={`/exhibit/${asset}`} alt={title} className="implantation-image"/>
      </div>
      <div className="implantation-caption">
        <div><p className="micro">A arquitetura nasce do território</p><h3>{title}</h3><p>{description}</p></div>
        <div className="exhibit-tools implantation-steps" aria-label="Momentos da implantação">
          {movements.map(([name],i)=><button key={name} aria-pressed={current===i} onClick={()=>setManual(i)}>{name}</button>)}
          {manual!==null && <button className="implantation-resume" onClick={()=>setManual(null)}>Retomar percurso</button>}
        </div>
      </div>
    </div>
    <noscript><style>{'.implantation-steps { display:none; }'}</style>
      <ol className="implantation-static">
        {movements.map(([name,src,summary])=><li key={src}><a href={`/exhibit/${src}`}>{name} ↗</a><p>{summary}</p></li>)}
      </ol>
    </noscript>
  </div>;
}

export function ChaletComparison() {
  const [left,setLeft]=useState(1);
  const [right,setRight]=useState(2);
  return <details className="editorial-detail chalet-comparison">
    <summary>Comparar plantas de chalés</summary>
    <p>As pranchas são apresentadas em seu enquadramento original. Consulte as cotas de cada desenho para comparar dimensões.</p>
    <div className="comparison-grid" data-image-sequence="vertical">
      {([[left,setLeft],[right,setRight]] as const).map(([value,set],i)=>{
        const [name,id,description]=chalets[value];
        const src=`/exhibit/chalets/${id}-planta.webp`;
        return <div key={i}>
          <label>Planta {i+1} <select value={value} onChange={event=>set(Number(event.target.value))}>
            {chalets.map(([label,key],index)=><option key={key} value={index}>{label}</option>)}
          </select></label>
          <Plate src={src} alt={`Planta comparativa · ${name}`} caption={description}/>
          <a href={src}>Consultar planta integral ↗</a>
        </div>;
      })}
    </div>
  </details>;
}
