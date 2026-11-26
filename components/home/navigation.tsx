'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { homeChapters } from '../../lib/home';
import { archivedAnchors } from '../../lib/film';

export function HomeNavigation({ project }: { project: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const destination = useRef('');
  const [active, setActive] = useState('chegada');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const redirect = () => {
      if (archivedAnchors.some(id => `#${id}` === location.hash)) location.replace(`${project}${location.hash}`);
    };
    redirect();
    addEventListener('hashchange', redirect);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px' });
    for (const [id] of homeChapters) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }
    return () => { observer.disconnect(); removeEventListener('hashchange', redirect); };
  }, [project]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  function close() { dialog.current?.close(); }
  return <>
    <a className="dh-skip" href="#experiencia">Ir para o conteúdo</a>
    <header className="dh-header" data-tone={active === 'contemplacao' ? 'night' : 'day'}>
      <a className="dh-brand" href="#chegada" aria-label="Devon Ecoresort, início"><Image src={active === 'contemplacao' ? '/brand/devon-ivory.svg' : '/brand/devon-earth.svg'} alt="Devon Ecoresort" width={618} height={190} unoptimized priority/></a>
      <span className="dh-header-location">São José do Piauí</span>
      <a className="dh-header-project" href={project}>O projeto</a>
      <button ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-controls="dh-menu" onClick={() => { dialog.current?.showModal(); setOpen(true); }}>Menu <span className="dh-menu-lines" aria-hidden="true"/></button>
    </header>
    <dialog ref={dialog} id="dh-menu" className="dh-menu" aria-labelledby="dh-menu-title" onClose={() => {
      setOpen(false);
      if (destination.current) document.getElementById(destination.current)?.focus({ preventScroll: true });
      else trigger.current?.focus({ preventScroll: true });
      destination.current = '';
    }}>
      <div className="dh-menu-top"><h2 id="dh-menu-title">Experiência Devon</h2><button onClick={close} autoFocus>Fechar <span aria-hidden="true">×</span></button></div>
      <nav aria-label="Percurso Devon">{homeChapters.map(([id, title]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { destination.current = id; close(); }}>{title}</a>)}</nav>
      <div className="dh-menu-bottom"><a href={`${project}#consulta-arquitetonica`}>Conheça o projeto</a><a href="/projeto?apresentar=1">Modo de apresentação</a><a href="#creditos" onClick={() => { destination.current = 'creditos'; close(); }}>Autoria</a></div>
    </dialog>
  </>;
}
