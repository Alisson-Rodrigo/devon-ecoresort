'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { acts, archivedAnchors } from '../../lib/film';
import { warmSpecimenRenderer } from '../../lib/specimen-loader';
import { OfficialBrand } from '../official-brand';

export function FilmNavigation({ reading = false }: { reading?: boolean }) {
  const project = reading ? '/leitura/projeto' : '/projeto';
  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const destination = useRef('');
  useEffect(()=>{
    const redirect = () => {
      const id = location.hash.slice(1);
      if(archivedAnchors.some(anchor=>anchor===id)) location.replace(`${project}#${id}`);
    };
    redirect();
    addEventListener('hashchange',redirect);
    return ()=>removeEventListener('hashchange',redirect);
  },[project]);
  return <>
    <a className="skip-link" href="#chegada">Ir para a narrativa</a>
    <header className="film-header">
      <a className="film-brand" href="#chegada" aria-label="Devon Ecoresort, início"><OfficialBrand tone="earth"/></a>
      <nav className="film-header-links" aria-label="Atalhos da narrativa">
        {[acts[1], acts[2], acts[3], acts[4]].map(([id, title]) =>
          <a key={id} href={`#${id}`} data-film-link={id}>{title}</a>
        )}
      </nav>
      <div className="film-header-actions">
        <a className="film-project-link devon-button" href={`${project}#consulta-arquitetonica`}>Conheça o projeto ↗</a>
        <button ref={trigger} className="menu-button" aria-haspopup="dialog" aria-controls="film-menu" onClick={()=>menu.current?.showModal()}>Menu <span className="menu-icon" aria-hidden="true"/></button>
      </div>
      <div className="film-progress" aria-hidden="true"/>
    </header>
    <dialog ref={menu} id="film-menu" className="chapter-menu film-menu" aria-labelledby="film-menu-title" onClose={()=>{
      if(destination.current) document.getElementById(destination.current)?.focus({preventScroll:true});
      else trigger.current?.focus({preventScroll:true});
      destination.current='';
    }}>
      <div className="menu-top"><h2 id="film-menu-title" className="micro">Experiência Devon</h2><form method="dialog"><button className="menu-button micro">Fechar ×</button></form></div>
      <nav aria-label="Atos do Devon">
        {acts.map(([id,title],index)=><a key={id} href={`#${id}`} data-film-link={id} onFocus={id==='origem'?warmSpecimenRenderer:undefined} onPointerEnter={id==='origem'?warmSpecimenRenderer:undefined} onClick={()=>{if(id==='origem') warmSpecimenRenderer();destination.current=id;menu.current?.close();}}>
          <span><small>{String(index+1).padStart(2,'0')}</small>{title}</span><span aria-hidden="true">↗</span></a>)}
      </nav>
      <div className="film-menu-extra">
        <a href={`${project}#consulta-arquitetonica`}>Conheça o projeto ↗</a>
        {!reading && <Link prefetch={false} href="/leitura/filme">Versão de leitura ↗</Link>}
        <a href="/projeto?apresentar=1">Modo de apresentação ↗</a>
        <a href="#creditos" onClick={()=>{destination.current='creditos';menu.current?.close();}}>Autoria ↗</a>
      </div>
    </dialog>
  </>;
}
