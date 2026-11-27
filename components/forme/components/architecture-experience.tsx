/* Adapted from FORME by Somnath Khadanga (MIT). See licenses/FORME-MIT.txt.
   Official Devon photographs replace the fictional procedural pavilion. */
'use client';
import { useState, useSyncExternalStore } from 'react';
const preference = '(prefers-reduced-motion: reduce)';
const subscribe = (change: () => void) => { const query = matchMedia(preference); query.addEventListener('change', change); return () => query.removeEventListener('change', change); };
const getPreference = () => matchMedia(preference).matches;
const getServerPreference = () => false;
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useArchitectureScroll } from '../hooks/use-architecture-scroll';
import { spatialViews } from '../content';
import { FormePhoto } from './photo';

export function ArchitectureExperience({staticContent=false}:{staticContent?:boolean}) {
  const {section,chapter}=useArchitectureScroll();
  const [view,setView]=useState<number|null>(null);
  const reduced=useSyncExternalStore(subscribe,getPreference,getServerPreference);
  const current=view??chapter;
  const staticView=staticContent||!!reduced;
  return <section ref={section} className="forme-experience" id="territorio" data-static={staticView||undefined} data-view={current} aria-labelledby="forme-explore-title" tabIndex={-1}>
    <div className="forme-experience-sticky">
      <div className="forme-experience-heading"><span className="forme-eyebrow">02 / Implantação e paisagem</span><h2 id="forme-explore-title">{spatialViews[current].title}</h2><p>{spatialViews[current].description}</p></div>
      <div className="forme-scene" role="group" aria-label="Percurso fotográfico pela arquitetura">
        {spatialViews.map((photo,index)=><figure key={photo.src} className={`forme-spatial-photo ${index===current?'is-active':''}`}>
          <FormePhoto {...photo}/><figcaption>{photo.caption}</figcaption>
        </figure>)}
      </div>
      <div className="forme-view-picker" role="group" aria-label="Vistas do projeto">{spatialViews.map((photo,index)=><button key={photo.name} aria-pressed={current===index} onClick={()=>setView(index)}><span>0{index+1}</span>{photo.name}<ArrowUpRight size={14}/></button>)}<button className="forme-follow" aria-pressed={view===null} onClick={()=>setView(null)}><RotateCcw size={14}/> Seguir rolagem</button></div>
      <div className="forme-scene-caption"><span>Devon Ecoresort · Renderizações oficiais</span><span>{view===null?'Explore pela rolagem ↓':'Vista selecionada'}</span></div>
    </div>
  </section>;
}
