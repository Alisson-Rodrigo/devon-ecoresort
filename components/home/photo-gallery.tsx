'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Photo = { src: string; alt: string; title: string; caption: string; position: string };
export function PhotoGallery({ photos }: { photos: readonly Photo[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const container = rail.current;
    if (!container) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.intersectionRatio > .6) setIndex(Number((entry.target as HTMLElement).dataset.index));
    }, { root: container, threshold: .6 });
    for (const child of container.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);
  function move(delta: number) {
    const target = rail.current?.children[Math.max(0, Math.min(photos.length - 1, index + delta))] as HTMLElement | undefined;
    if (target && rail.current) rail.current.scrollTo({ left: target.offsetLeft - rail.current.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <div className="dh-gallery" role="region" aria-roledescription="galeria" aria-label="Ambientes do projeto">
    <div ref={rail} className="dh-gallery-rail" tabIndex={0} aria-label="Fotografias; use as setas do teclado ou deslize" onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); }
    }}>
      {photos.map((photo, i) => <figure key={photo.src} data-index={i}>
        <div className="dh-gallery-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 88vw, 75vw" unoptimized loading="lazy" style={{ objectPosition: photo.position }}/></div>
        <figcaption><h3>{photo.title}</h3><span>{photo.caption}</span></figcaption>
      </figure>)}
    </div>
    <div className="dh-gallery-controls"><span aria-live="polite" aria-atomic="true">{index + 1} de {photos.length} <span className="dh-gallery-hint">· Deslize para explorar</span></span><div><button aria-label="Fotografia anterior" disabled={index === 0} onClick={() => move(-1)}>Anterior</button><button aria-label="Próxima fotografia" disabled={index === photos.length - 1} onClick={() => move(1)}>Próxima</button></div></div>
  </div>;
}
