'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { galleryPhotos } from '../content';
import { FormePhoto } from './photo';
import { Reveal } from './reveal';

export function FormeGallery({staticContent=false}:{staticContent?:boolean}) {
  const rail=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  const interiors=galleryPhotos.slice(4);
  function goTo(index:number) {
    const node=rail.current;
    const card=node?.children[index] as HTMLElement|undefined;
    if(node && card)node.scrollTo({left:card.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <div className="forme-render-sequence" role="region" aria-label="Experiência Devon em renderizações">
    <div className="forme-editorial-story">
      <Reveal staticContent={staticContent} className="forme-editorial-copy">
        <span className="forme-story-kicker">A vida ao ar livre</span>
        <h3>O horizonte faz parte do espaço.</h3>
        <p>A água abre o primeiro plano. Ao fundo, o relevo permanece. Entre os dois, terraços, sombras e percursos aproximam a arquitetura da paisagem.</p>
        <p className="forme-story-note">Piscinas, fachadas e estrutura: quatro olhares sobre os espaços de permanência.</p>
        <a href="#ambientes-devon">Percorrer os ambientes <ArrowRight size={17}/></a>
      </Reveal>
      <div className="forme-render-collage">
        {galleryPhotos.slice(0,4).map((photo,index)=><figure key={photo.src} className={`forme-collage-piece forme-collage-piece-${index+1}`}>
          <div className="forme-collage-image"><FormePhoto {...photo}/></div>
          <Reveal staticContent={staticContent}><figcaption>{photo.caption}</figcaption></Reveal>
        </figure>)}
      </div>
    </div>
    <div className="forme-interior-story" id="ambientes-devon" tabIndex={-1}>
      <div className="forme-interior-heading">
        <Reveal staticContent={staticContent}><span className="forme-story-kicker">Da paisagem ao interior</span><h3>Outras formas<br/>de permanecer.</h3></Reveal>
        <Reveal staticContent={staticContent} className="forme-interior-intro"><p>O terraço se abre para o entorno. Nos interiores, o projeto reúne espaços de movimento, encontro e pausa.</p><span>Explore os ambientes pelo toque ou pelas setas.</span></Reveal>
      </div>
      <div className="forme-interior-toolbar"><span aria-live="polite">{String(active+1).padStart(2,'0')} <span className="forme-counter-divider">/ {String(interiors.length).padStart(2,'0')}</span></span><div><button type="button" aria-label="Ambiente anterior" disabled={active===0} onClick={()=>goTo(active-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Próximo ambiente" disabled={active===interiors.length-1} onClick={()=>goTo(active+1)}><ArrowRight size={20}/></button></div></div>
      <div className="forme-interior-rail" ref={rail} tabIndex={0} aria-label="Carrossel de ambientes Devon" onScroll={()=>{
        const node=rail.current;if(!node)return;
        let nearest=0,distance=Infinity;
        Array.from(node.children).forEach((child,index)=>{const d=Math.abs((child as HTMLElement).offsetLeft-node.scrollLeft);if(d<distance){nearest=index;distance=d;}});
        setActive(nearest);
      }} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();goTo(Math.max(0,Math.min(interiors.length-1,active+(event.key==='ArrowRight'?1:-1))));}}}>
        {interiors.map(photo=><figure key={photo.src}><div className="forme-interior-image"><FormePhoto {...photo}/></div><Reveal staticContent={staticContent}><figcaption><h4>{photo.title}</h4><span>{photo.caption}</span></figcaption></Reveal></figure>)}
      </div>
      <div className="forme-carousel-progress" aria-hidden="true">{interiors.map((photo,index)=><span key={photo.src} className={index===active?'is-active':''}/>)}</div>
    </div>
  </div>;
}
