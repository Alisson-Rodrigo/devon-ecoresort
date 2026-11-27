'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { atlas } from '../lib/exhibit';
import { chapters } from '../lib/narrative';
import { warmSpecimenRenderer } from '../lib/specimen-loader';
import { subscribeViewport } from '../lib/viewport-motion';
import { OfficialBrand } from './official-brand';

const navigation = [chapters[0], chapters[1], ...atlas.slice(0,3), chapters[2], ...atlas.slice(3), chapters[3], chapters[4], { id:'creditos', title:'Créditos acadêmicos' }];

const chapterGroups = [
  ['Origem',['chegada','origem','geologia','capadocia','localizacao']],
  ['Arquitetura',['conceito','implantacao','indicadores']],
  ['Experiências',['hospedagem','gastronomia','lazer','materiais']],
  ['Legado',['sustentabilidade','galeria','creditos']],
] as const;

const presentationChapters = navigation.filter(({id})=>!['territorio','transformacao','contemplacao'].includes(id));

export function SiteNavigation({ reading = false }: { reading?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLElement>(null);
  const destination = useRef<string | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [presenting,setPresenting]=useState(false);
  const [quiet,setQuiet]=useState(true);
  const [slide,setSlide]=useState(0);
  const ownsFullscreen=useRef(false);

  const goToSlide=useCallback((index:number)=>{
    const next=Math.max(0,Math.min(index,presentationChapters.length-1));
    const {id}=presentationChapters[next];
    if(id==='geologia') warmSpecimenRenderer();
    const section=document.getElementById(id);
    if(!section) return;
    setSlide(next);
    history.replaceState(history.state,'',`#${id}`);
    section.scrollIntoView({block:'start'});
    section.focus({preventScroll:true});
  },[]);

  function startPresentation() {
    const chapter=presentationChapters.findIndex(item=>item.id===navigation[activeChapter].id);
    setPresenting(true);
    destination.current=presentationChapters[Math.max(0,chapter)].id;
    dialog.current?.close();
    goToSlide(Math.max(0,chapter));
    if(!document.fullscreenElement && document.documentElement.requestFullscreen) {
      ownsFullscreen.current=true;
      void document.documentElement.requestFullscreen().catch(()=>{ownsFullscreen.current=false;});
    }
  }

  useEffect(()=>{
    if(location.hash==='#consulta-arquitetonica') {
      const consultation=document.querySelector<HTMLDetailsElement>('#consulta-arquitetonica');
      if(consultation) consultation.open=true;
    }
    const search=new URLSearchParams(location.search);
    if(search.get('apresentar')!=='1') return;
    const frame=requestAnimationFrame(()=>{
      search.delete('apresentar');
      history.replaceState(history.state,'',location.pathname+(search.size?`?${search}`:'')+location.hash);
      setPresenting(true);
      goToSlide(0);
    });
    return ()=>cancelAnimationFrame(frame);
  },[goToSlide]);

  const endPresentation=useCallback(()=>{
    setPresenting(false);
    if(ownsFullscreen.current && document.fullscreenElement) void document.exitFullscreen().catch(()=>undefined);
    ownsFullscreen.current=false;
    menuButton.current?.focus({preventScroll:true});
  },[]);

  useEffect(()=>{
    if(!presenting) return;
    const root=document.documentElement;
    root.dataset.presentation=quiet?'quiet':'open';
    const keydown=(event:KeyboardEvent)=>{
      if(event.defaultPrevented || document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if(event.key==='Escape') { event.preventDefault(); endPresentation(); return; }
      const target=event.target;
      if(target instanceof HTMLElement && target.closest('a,button,input,select,textarea,summary,[contenteditable],.chalet-rail,.plan-scroll,[data-arrow-controls]')) return;
      if(event.key==='ArrowRight' || event.key==='ArrowLeft') {
        event.preventDefault();
        goToSlide(slide+(event.key==='ArrowRight'?1:-1));
      }
    };
    const fullscreenChanged=()=>{
      if(ownsFullscreen.current && !document.fullscreenElement) endPresentation();
    };
    addEventListener('keydown',keydown);
    document.addEventListener('fullscreenchange',fullscreenChanged);
    return ()=>{
      delete root.dataset.presentation;
      removeEventListener('keydown',keydown);
      document.removeEventListener('fullscreenchange',fullscreenChanged);
    };
  },[presenting,quiet,slide,endPresentation,goToSlide]);

  useEffect(() => {
    const milestones = new Map<string, { top: number; height: number }>();
    const previous = new Map<string, string>();
    let distance = 0;

    return subscribeViewport(({ y, height, layout }) => {
      if (layout) {
        distance = document.documentElement.scrollHeight - height;
        for (const {id} of navigation) {
          const bounds = document.getElementById(id)?.getBoundingClientRect();
          if (bounds) milestones.set(id, { top: y + bounds.top, height: bounds.height });
        }
      }

      const midpoint = y + height / 2;
      const chapter = navigation.findLastIndex(({id}) => (milestones.get(id)?.top ?? Infinity) <= midpoint);
      const current=Math.max(0,chapter);
      setActiveChapter(current);
      if(presenting) {
        const projected=presentationChapters.findIndex(item=>item.id===navigation[current].id);
        if(projected>=0) setSlide(projected);
      }
      function write(key: string, fraction: number) {
        const value = fraction.toFixed(4);
        if (value === previous.get(key)) return;
        previous.set(key, value);
        progress.current?.style.setProperty(key, value);
      }
      write('--journey', distance > 0 ? Math.min(1, y / distance) : 0);

      chapters.forEach(({id}, index) => {
        const bounds = milestones.get(id);
        if (!bounds?.height) return;
        write(`--progress-${index}`, Math.min(1, Math.max(0, (midpoint - bounds.top) / bounds.height)));
      });
    });
  }, [presenting]);

  function restoreFocus() {
    if (destination.current) {
      document.getElementById(destination.current)?.focus({ preventScroll: true });
      destination.current = null;
      return;
    }
    menuButton.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <a className="skip-link" href="#chegada">Ir para a narrativa</a>
      <header className="site-header" data-exhibit={atlas.some(({id})=>id===navigation[activeChapter].id) || undefined} data-light={atlas.some(({id}, i)=>id===navigation[activeChapter].id && i!==5) || undefined}>
        <a href="#chegada" className="header-brand" aria-label="Devon Ecoresort, início"><OfficialBrand tone="earth"/></a>
        <span className="project-label micro">Projeto acadêmico</span>
        <button ref={menuButton} className="menu-button micro" aria-haspopup="dialog" aria-controls="chapter-menu" onClick={() => dialog.current?.showModal()}>
          Menu <span className="menu-icon" aria-hidden="true" />
        </button>
      </header>
      <nav ref={progress} className="progress" data-atlas={atlas.some(({id})=>id===navigation[activeChapter].id) || undefined} aria-label="Progresso da narrativa">
        {chapters.map(({ id, title }, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={title}
            aria-current={navigation[activeChapter]?.id === id ? 'location' : undefined}
            style={{ '--fill': `var(--progress-${index}, 0)` } as React.CSSProperties}
          ><span /></a>
        ))}
        <span className="current-chapter micro">{navigation[activeChapter].title}</span>
      </nav>
      <dialog id="chapter-menu" className="chapter-menu" ref={dialog} onClose={restoreFocus} aria-labelledby="menu-title">
        <div className="menu-top">
          <h2 id="menu-title" className="micro">Capítulos</h2>
          <form method="dialog">
            <button className="menu-button micro">Fechar <span aria-hidden="true">×</span></button>
          </form>
        </div>
        <nav aria-label="Capítulos do Devon Ecoresort">
          {chapterGroups.map(([group,ids])=><div className="chapter-group" key={group}>
            <h3 className="micro">{group}</h3>
            {navigation.filter(({id})=>(ids as readonly string[]).includes(id)).map(({ id, title }) => (
            <a key={id} href={`#${id}`}
              onPointerEnter={id==='geologia'?warmSpecimenRenderer:undefined}
              onFocus={id==='geologia'?warmSpecimenRenderer:undefined} aria-current={navigation[activeChapter]?.id === id ? 'location' : undefined} onClick={() => {
              if(id==='geologia') warmSpecimenRenderer();
              if(presenting){
                const index=presentationChapters.findIndex(chapter=>chapter.id===id);
                if(index>=0) setSlide(index);
              }
              destination.current = id;
              dialog.current?.close();
            }}>
              <span>{title}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
          {group==='Arquitetura' && <a href="#consulta-arquitetonica" onClick={()=>{
            const consultation=document.querySelector<HTMLDetailsElement>('#consulta-arquitetonica');
            if(consultation) consultation.open=true;
            destination.current='consulta-arquitetonica';
            dialog.current?.close();
          }}>Consulta arquitetônica <span aria-hidden="true">↗</span></a>}
          {group==='Experiências' && <a href="#jornada" onClick={()=>{
            destination.current='jornada';
            dialog.current?.close();
          }}>Uma jornada pelo Devon <span aria-hidden="true">↗</span></a>}
          </div>)}
          <div className="chapter-group chapter-interludes"><h3 className="micro">Interlúdios</h3>
            {navigation.filter(({id})=>['territorio','transformacao','contemplacao'].includes(id)).map(({id,title})=><a key={id} href={`#${id}`} onClick={()=>{
              destination.current=id;
              dialog.current?.close();
            }}>{title} <span aria-hidden="true">↗</span></a>)}
          </div>
        </nav>
        {!reading && <Link className="reading-access micro" prefetch={false} href="/leitura/projeto">Versão de leitura ↗</Link>}
        <button className="presentation-entry micro" hidden={presenting} onClick={startPresentation}>Modo de apresentação ↗</button>
      </dialog>
      {presenting && <aside className="presentation-controls" aria-label="Modo de apresentação">
        <p aria-live="polite"><span>{slide+1}/{presentationChapters.length}</span> {presentationChapters[slide].title}</p>
        <button type="button" aria-label="Capítulo anterior" disabled={slide===0} onClick={()=>goToSlide(slide-1)}>←</button>
        <button type="button" aria-label="Próximo capítulo" disabled={slide===presentationChapters.length-1} onClick={()=>goToSlide(slide+1)}>→</button>
        <button type="button" aria-pressed={quiet} onClick={()=>setQuiet(value=>!value)}>{quiet?'Mostrar navegação':'Ocultar navegação'}</button>
        <button type="button" onClick={endPresentation}>Sair</button>
      </aside>}
    </>
  );
}
