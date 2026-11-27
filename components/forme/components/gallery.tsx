'use client';
import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { galleryPhotos } from '../content';
import { FormePhoto } from './photo';
export function FormeGallery() {
  const rail=useRef<HTMLDivElement>(null);const [index,setIndex]=useState(0);
  useEffect(()=>{const container=rail.current;if(!container)return;const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.intersectionRatio>.65)setIndex(Number((entry.target as HTMLElement).dataset.index));},{root:container,threshold:.65});for(const child of container.children)observer.observe(child);return()=>observer.disconnect();},[]);
  function go(next:number){const container=rail.current;const child=container?.children[Math.max(0,Math.min(2,next))] as HTMLElement|undefined;if(container&&child)container.scrollTo({left:child.offsetLeft-container.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  return <div className="forme-gallery" role="region" aria-label="Galeria de renderizações"><div ref={rail} className="forme-gallery-rail" tabIndex={0} aria-label="Fotografias; deslize ou use as setas" onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();go(index+(event.key==='ArrowRight'?1:-1));}}}>{galleryPhotos.map((photo,i)=><figure key={photo.src} data-index={i}><div className="forme-gallery-image"><FormePhoto {...photo}/></div><figcaption><h3>{photo.title}</h3><span>{photo.caption}</span></figcaption></figure>)}</div><div className="forme-gallery-controls"><span aria-live="polite">{index+1} / {galleryPhotos.length}</span><div><button aria-label="Fotografia anterior" disabled={index===0} onClick={()=>go(index-1)}><ArrowLeft size={20}/></button><button aria-label="Próxima fotografia" disabled={index===2} onClick={()=>go(index+1)}><ArrowRight size={20}/></button></div></div></div>;
}
