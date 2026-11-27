'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { archivedAnchors } from '../../../lib/film';
const links=[['origem','Conceito'],['territorio','Arquitetura'],['hospedagem','Habitar'],['sentir','Experiência'],['galeria-renders','Galeria'],['creditos','Autoria']];
export function FormeNavigation({project}:{project:string}) {
  const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
  const target=useRef('');const [open,setOpen]=useState(false);
  useEffect(()=>{const redirect=()=>{const id=location.hash.slice(1);if(archivedAnchors.some(anchor=>anchor===id))location.replace(`${project}${location.hash}`);};redirect();addEventListener('hashchange',redirect);return()=>removeEventListener('hashchange',redirect);},[project]);
  useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;};},[open]);
  return <><header className="forme-nav"><a href="#chegada" className="forme-logo" aria-label="Devon Ecoresort, início"><Image src="/brand/devon-ivory.svg" width={618} height={190} alt="Devon Ecoresort" unoptimized priority/></a><nav aria-label="Navegação Devon"><a href="#territorio">Arquitetura</a><a href="#origem">Conceito</a><a href={project}>O projeto <ArrowUpRight size={14}/></a></nav><button ref={trigger} className="forme-menu-trigger" aria-haspopup="dialog" aria-expanded={open} aria-controls="forme-menu" onClick={()=>{dialog.current?.showModal();setOpen(true);}}>Menu <Menu size={19}/></button><a className="forme-nav-cta" href="#creditos">Autoria <ArrowUpRight size={15}/></a></header>
    <dialog ref={dialog} id="forme-menu" className="forme-project-dialog forme-menu" aria-labelledby="forme-menu-title" onClose={()=>{setOpen(false);if(target.current)document.getElementById(target.current)?.focus({preventScroll:true});else trigger.current?.focus({preventScroll:true});target.current='';}}>
      <div className="forme-menu-top"><h2 id="forme-menu-title">Experiência Devon</h2><button aria-label="Fechar menu" onClick={()=>dialog.current?.close()}><X size={22}/></button></div>
      <nav aria-label="Percurso Devon">{links.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>{target.current=id;dialog.current?.close();}}>{label}<ArrowUpRight size={18}/></a>)}</nav><a href={project}>Conheça o projeto completo</a><a href="/projeto?apresentar=1">Modo de apresentação</a>
    </dialog>
  </>;
}
