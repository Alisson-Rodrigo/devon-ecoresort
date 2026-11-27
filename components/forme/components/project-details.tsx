/* Adapted from FORME by Somnath Khadanga (MIT). See licenses/FORME-MIT.txt. */
'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
export function ProjectDetails({project='/projeto'}:{project?:string}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const [open,setOpen]=useState(false);
  useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;};},[open]);
  return <>
    <button ref={trigger} className="forme-project-button" aria-haspopup="dialog" onClick={()=>{dialog.current?.showModal();setOpen(true);}}>Notas do projeto <ArrowUpRight size={18}/></button>
    <dialog className="forme-project-dialog" ref={dialog} aria-labelledby="forme-notes-title" onClose={()=>{setOpen(false);trigger.current?.focus({preventScroll:true});}}>
      <button className="forme-dialog-close" aria-label="Fechar notas do projeto" onClick={()=>dialog.current?.close()}><X size={22}/></button>
      <span className="forme-eyebrow">Devon Ecoresort / Notas do projeto</span><h2 id="forme-notes-title">Uma arquitetura<br/>que nasce do território.</h2>
      <p>Projeto acadêmico de Jamille Leal Brito Rocha, desenvolvido em Arquitetura e Urbanismo na UNIFSA, em 2026.2.</p>
      <h3>Implantação e relevo</h3><p>O memorial descreve implantação escalonada, com os chalés acompanhando as cotas. Recepção e restaurante ocupam níveis sobrepostos; o lazer fica na parte mais alta.</p>
      <h3>Hospedagem</h3><p>São 25 chalés em quatro tipologias, incluindo três unidades acessíveis. As plantas e perspectivas oficiais estão reunidas na consulta acadêmica.</p>
      <h3>Matéria e ambiente</h3><p>Pedra, madeira, cerâmica e vidro compõem a materialidade. Ventilação cruzada, cobertura vegetada e geração fotovoltaica são estratégias previstas no projeto, sem resultados operacionais medidos.</p>
      <a className="forme-project-button" href={`${project}#consulta-arquitetonica`}>Abrir a consulta completa <ArrowUpRight size={18}/></a>
    </dialog>
  </>;
}
