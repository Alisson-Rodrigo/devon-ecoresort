'use client';

import Image from 'next/image';
import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { chalets } from '../../../lib/exhibit';
import { Reveal } from './reveal';

const subscribe=()=>()=>{};

export function FormeChalets({staticContent=false}:{staticContent?:boolean}) {
  const interactive=useSyncExternalStore(subscribe,()=>true,()=>false)&&!staticContent;
  const [active,setActive]=useState(0);
  const [plan,setPlan]=useState(false);
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const startX=useRef<number|null>(null);
  function select(index:number,focus=false){setActive((index+chalets.length)%chalets.length);setPlan(false);if(focus)tabs.current[(index+chalets.length)%chalets.length]?.focus();}
  return <Reveal staticContent={staticContent} className="forme-chalet-catalog">
    <div className="forme-chalet-types" role="tablist" aria-label="Tipos de chalés" aria-orientation="vertical">
      {chalets.map(([name,id],index)=><button key={id} ref={node=>{tabs.current[index]=node;}} type="button" role="tab" id={`chalet-tab-${id}`} aria-selected={active===index} aria-controls={`chalet-panel-${id}`} tabIndex={active===index?0:-1} onClick={()=>select(index)} onKeyDown={event=>{
        const destination=event.key==='Home'?0:event.key==='End'?chalets.length-1:['ArrowDown','ArrowRight'].includes(event.key)?active+1:['ArrowUp','ArrowLeft'].includes(event.key)?active-1:null;
        if(destination!==null){event.preventDefault();select(destination,true);}
      }}><span>{name}</span><ArrowRight size={17}/></button>)}
      <p>25 chalés na proposta.<br/>{' '}Quatro tipologias, com variantes acessíveis Premium e Padrão.</p>
    </div>
    <div className="forme-chalet-panels" onTouchStart={event=>{startX.current=event.touches[0].clientX;}} onTouchEnd={event=>{if(startX.current!==null){const distance=event.changedTouches[0].clientX-startX.current;if(Math.abs(distance)>60)select(active+(distance<0?1:-1));startX.current=null;}}}>
      {chalets.map(([name,id,description],index)=><article key={id} role="tabpanel" id={`chalet-panel-${id}`} aria-labelledby={`chalet-tab-${id}`} tabIndex={0} hidden={interactive&&active!==index} className="forme-chalet-panel">
        <div className="forme-chalet-visual"><Image src={`/exhibit/chalets/${id}-${plan&&active===index?'planta':'volume'}.webp`} alt={`${name}: ${plan&&active===index?'planta arquitetônica':'perspectiva oficial'}`} fill unoptimized sizes="(max-width: 800px) 86vw, 60vw" loading="lazy"/><span>{plan&&active===index?'Planta arquitetônica':'Perspectiva'}</span></div>
        <div className="forme-chalet-description"><div><h3>{name}</h3><p>{description}</p>{id.includes('acessivel')&&<small>A perspectiva é compartilhada com a tipologia {id.startsWith('premium')?'Premium':'Padrão'}. Consulte a planta para ver a variante acessível.</small>}</div>
          <div className="forme-chalet-view" aria-label={`Visualização: ${name}`}><button type="button" aria-pressed={!plan} onClick={()=>setPlan(false)}>Perspectiva</button><button type="button" aria-pressed={plan} onClick={()=>setPlan(true)}>Ver planta</button>{plan&&active===index&&<a href={`/exhibit/chalets/${id}-planta.webp`} target="_blank" rel="noreferrer">Ampliar planta ↗</a>}</div>
        </div>
      </article>)}
      <div className="forme-chalet-controls"><span aria-live="polite">{String(active+1).padStart(2,'0')} / {String(chalets.length).padStart(2,'0')}</span><p>Apresentação acadêmica · Tipologias de hospedagem</p><div><button type="button" aria-label="Chalé anterior" onClick={()=>select(active-1)}><ArrowLeft size={19}/></button><button type="button" aria-label="Próximo chalé" onClick={()=>select(active+1)}><ArrowRight size={19}/></button></div></div>
    </div>
  </Reveal>;
}
