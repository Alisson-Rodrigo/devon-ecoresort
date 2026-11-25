'use client';

import { useRef, useState } from 'react';
import { chalets, maps, sectors } from '../../lib/exhibit';
import { Plate } from './visual';

export function TerritoryMap() {
  const [index,setIndex] = useState(0);
  const [name,asset,description] = maps[index];
  return <div className="atlas-widget">
    <div className="exhibit-tools" aria-label="Escalas do mapa">{maps.map(([label],i)=><button key={label} aria-pressed={i===index} onClick={()=>setIndex(i)}>{label}</button>)}</div>
    <div className="map-grid">
      <Plate key={asset} src={`/exhibit/masterplan/${asset}.webp`} alt={`Mapa oficial · ${name}`} caption="Cartografia da apresentação acadêmica · adaptação de Rocha (2026)" className="map-plate"/>
      <div className="widget-note" aria-live="polite"><small>Escala {index+1} / {maps.length}</small><h3>{name}</h3><p>{description}</p></div>
    </div>
  </div>;
}

const planViews = [['Implantação','implantacao-geral.webp'],['Setores','setorizacao.svg'],['Fluxos e acessos','fluxos-acessos.svg'],['Topografia','topografia-terreno.webp'],['Vegetação','vegetacao.webp'],['Locação dos blocos','locacao-edificacoes.webp']];

const sectorContext: Partial<Record<(typeof sectors)[number][0],{asset:string;caption:string;href?:string;link?:string;plan?:string;secondPlan?:string}>> = {
  'Recepção e restaurante': {asset:'architecture/volumetria-recepcao-restaurante-01.webp',caption:'Volumetria da recepção e do restaurante · apresentação acadêmica',plan:'reception/planta-recepcao.webp',secondPlan:'restaurant/planta-restaurante.webp',href:'#gastronomia',link:'Ver recepção e restaurante'},
  Lazer: {asset:'a22.webp',caption:'Pavilhão e piscinas · render A22',plan:'leisure/planta-lazer-terreo.webp',secondPlan:'wellness/planta-lazer-bem-estar.webp',href:'#lazer',link:'Ver lazer e bem-estar'},
  Hospedagem: {asset:'chalets/presidencial-volume.webp',caption:'Chalé presidencial · apresentação acadêmica',plan:'chalets/presidencial-planta.webp',href:'#hospedagem',link:'Ver tipologias'},
  Serviço: {asset:'architecture/volumetria-servico.webp',caption:'Volumetria do setor de serviço · apresentação acadêmica',plan:'floorplans/planta-servico.webp'},
};

export function Masterplan() {
  const [layer,setLayer] = useState(0);
  const [loaded,setLoaded] = useState<number|null>(null);
  const [sector,setSector] = useState(1);
  const [view,setView] = useState<'perspective'|'plan'|'second'>('perspective');
  function selectSector(index:number) {
    if (index !== sector) setView('perspective');
    setSector(index);
  }
  const [large,setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const [title,description,x,y] = sectors[sector];
  const context = sectorContext[title];
  const contextualPlan = view==='plan' ? context?.plan : view==='second' ? context?.secondPlan : undefined;
  const [layerName,filename] = planViews[layer];
  const url = `/exhibit/masterplan/${filename}`;
  function showLayer(index:number) {
    if (index!==layer) {
      setLoaded(null);
      setLayer(index);
    }
  }
  return <div className="atlas-widget masterplan-widget" id="atlas-implantacao">
    <div className="exhibit-tools plan-tabs" aria-label="Camadas da implantação">{planViews.map(([label],i)=><button key={label} aria-pressed={i===layer} onClick={()=>showLayer(i)}>{label}</button>)}</div>
    <div className="plan-workspace">
      <div className="plan-document">
        <div className="plan-wrap" data-layer={layer}>
          <Plate key={layer} src={url} alt={layerName} className="plan-plate" onLoad={()=>setLoaded(layer)}/>
          {layer===1 && loaded===layer && <svg className="sector-locator" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={`M ${x} ${y} H 98`}/>
          </svg>}
          {layer===1 && loaded===layer && sectors.map(([label,,x,y],i)=><button className="hotspot" key={label} style={{left:`${x}%`,top:`${y}%`}} aria-label={`Destacar ${label}`} aria-pressed={i===sector} onClick={()=>selectSector(i)}>{i+1}</button>)}
        </div>
        <div className="plan-caption"><span>{layerName} · prancha acadêmica</span><button ref={openButton} onClick={()=>{setLarge(false);dialog.current?.showModal();}}>Ampliar prancha ↗</button></div>
        {layer===2 && <p className="flow-caption">Verde · carrinhos de golfe. Ocre · veículos dos hóspedes. Roxo · serviço.</p>}
      </div>
      <aside className="sector-index">
        <div className="exhibit-tools sector-buttons" aria-label="Setores da implantação">{sectors.map(([label],i)=><button key={label} aria-pressed={i===sector && layer===1} onClick={()=>{selectSector(i);showLayer(1);}}><span>{String(i+1).padStart(2,'0')}</span>{label}</button>)}</div>
        <div className="widget-note sector-note" aria-live="polite"><h3>{title}</h3><p>{description}</p>
          {layer===1 && <svg className="sector-closeup" viewBox={`${Math.max(0,Math.min(x-12,76))*12.98} ${Math.max(0,Math.min(y-14,72))*6.24} 311.52 174.72`} role="img" aria-label={`Recorte do setor ${title} na prancha oficial`}>
            <image href="/exhibit/masterplan/setorizacao.svg" width="1298" height="624"/>
            <circle cx={x*12.98} cy={y*6.24} r="8" fill="#883d28" stroke="#fff" strokeWidth="2"/>
          </svg>}
          {context && <div className="sector-context">
            {context.plan && <div className="exhibit-tools" aria-label="Representações do setor">
              <button aria-pressed={view==='perspective'} onClick={()=>setView('perspective')}>Perspectiva</button>
              <button aria-pressed={view==='plan'} onClick={()=>setView('plan')}>{title==='Recepção e restaurante'?'Planta da recepção':'Planta'}</button>
              {context.secondPlan && <button aria-pressed={view==='second'} onClick={()=>setView('second')}>{title==='Lazer'?'Planta de bem-estar':'Planta do restaurante'}</button>}
            </div>}
            <Plate key={contextualPlan??context.asset} src={`/exhibit/${contextualPlan??context.asset}`} alt={contextualPlan ? `Planta oficial · ${title}` : context.caption} caption={contextualPlan ? 'Planta do acervo acadêmico' : context.caption} className={contextualPlan?'sector-technical':''}/>
            {context.href && <a href={context.href}>{context.link} ↗</a>}
          </div>}
        </div>
      </aside>
    </div>
    <dialog className="gallery-dialog plan-dialog" ref={dialog} aria-label="Prancha ampliada" onClose={()=>openButton.current?.focus()}>
      <div className="exhibit-tools"><button aria-pressed={large} onClick={()=>setLarge(value=>!value)}>{large?'Ajustar à janela':'Zoom 2×'}</button><form method="dialog"><button>Fechar ×</button></form></div>
      <div className="plan-scroll" data-large={large || undefined} tabIndex={0} aria-label="Área rolável da prancha">
        <Plate src={url} alt={layerName} className="expanded-plate"/>
      </div>
    </dialog>
  </div>;
}

export function ChaletGallery() {
  const [plans,setPlans] = useState<Record<string,boolean>>({});
  const rail = useRef<HTMLDivElement>(null);
  function move(offset:number) {
    const element = rail.current;
    if (!element) return;
    const sequence = element.closest<HTMLElement>('.chalet-sequence');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'instant' : 'smooth';
    const step = offset*element.clientWidth*.78;
    if (sequence?.dataset.scrollRail === 'true') {
      const bounds = sequence.getBoundingClientRect();
      const sticky = getComputedStyle(element.parentElement!);
      const start = scrollY + bounds.top - Number.parseFloat(sticky.top);
      const end = scrollY + bounds.bottom - innerHeight;
      const max = element.scrollWidth - element.clientWidth;
      const ratio = Math.min(1,Math.max(0,(element.scrollLeft+step)/max));
      if (Number.isFinite(ratio) && end > start) {
        window.scrollTo({top:start+(end-start)*ratio,behavior});
        return;
      }
    }
    element.scrollBy({left:step,behavior});
  }
  return <div className="chalet-sequence"><div className="chalet-sticky">
    <div className="rail-controls exhibit-tools"><button onClick={()=>move(-1)}>← Anterior</button><button onClick={()=>move(1)}>Próximo →</button></div>
    <div ref={rail} className="chalet-rail" tabIndex={0} aria-label="Galeria horizontal de tipologias">
      {chalets.map(([name,id,description],i)=>{
        const plan = Boolean(plans[id]);
        return <article key={id} className="chalet">
          <span className="micro">Tipologia {String(i+1).padStart(2,'0')}</span>
          <h3>{name}</h3>
          <Plate key={String(plan)} src={`/exhibit/chalets/${id}-${plan?'planta':'volume'}.webp`} alt={`${name} · ${plan?'Planta':'Perspectiva'}`} className={`chalet-plate ${plan?'chalet-plan':''}`}/>
          <div className="exhibit-tools"><button aria-pressed={!plan} onClick={()=>setPlans({...plans,[id]:false})}>Perspectiva</button><button aria-pressed={plan} onClick={()=>setPlans({...plans,[id]:true})}>Planta</button><a href={`/exhibit/chalets/${id}-planta.webp`}>Abrir planta ↗</a></div>
          <p>{description}</p>
          <p className="chalet-capacity">Até {[2,3,3,6,4,4][i]} pessoas <small>· memorial, pp. 115–116</small></p>
        </article>;
      })}
    </div>
  </div></div>;
}

const works = [
  ['Implantação','masterplan/implantacao-geral.webp','Implantação geral · slide 26'],
  ['Arquitetura','architecture/aerea-conjunto.webp','Vista aérea do conjunto · slide 43'],
  ['Fachadas','a15.webp','Fachada envidraçada com escada · A15'],
  ['Hospedagem','chalets/presidencial-volume.webp','Chalé presidencial · slide 37'],
  ['Recepção','reception/planta-recepcao.webp','Planta da recepção · slide 29'],
  ['Gastronomia','restaurant/planta-restaurante.webp','Planta do restaurante · slide 30'],
  ['Lazer','a22.webp','Pavilhão e piscinas · A22'],
  ['Bem-estar','a13.webp','Entrada do spa · A13'],
  ['Interiores','a24.webp','Sala de jogos · A24'],
  ['Materiais','materials/moodboard.webp','Moodboard do memorial · Rocha (2026)'],
  ['Paisagem','geology/figura-03-cidade-encantada.webp','Cidade Encantada · Rocha (2026)'],
];

export function Gallery() {
  const [category,setCategory] = useState('Todos');
  const [photo,setPhoto] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement|null>(null);
  const visible = works.filter(([label])=>category==='Todos'||label===category);
  const selected = visible[photo] ?? visible[0];
  function step(delta:number) {setPhoto(value=>(value+delta+visible.length)%visible.length);}
  return <>
    <div className="exhibit-tools gallery-filters" aria-label="Categorias da galeria">{['Todos',...works.map(([label])=>label)].map(label=><button key={label} aria-pressed={label===category} onClick={()=>{setCategory(label);setPhoto(0);}}>{label}</button>)}</div>
    <div className="gallery-spread">{visible.map(([label,asset,caption],i)=><button key={label} aria-label={`Ampliar: ${caption}`} onClick={event=>{trigger.current=event.currentTarget;setPhoto(i);dialog.current?.showModal();}}>
      <Plate src={`/exhibit/${asset}`} alt={caption} caption={caption}/>
    </button>)}</div>
    <dialog className="gallery-dialog" ref={dialog} aria-label="Visualização ampliada" onClose={()=>trigger.current?.focus()} onKeyDown={event=>{
      if (event.key==='ArrowLeft') step(-1);
      if (event.key==='ArrowRight') step(1);
    }}>
      <div className="exhibit-tools"><button onClick={()=>step(-1)} disabled={visible.length<2}>← Anterior</button><button onClick={()=>step(1)} disabled={visible.length<2}>Próxima →</button><form method="dialog"><button>Fechar ×</button></form></div>
      <Plate src={`/exhibit/${selected[1]}`} alt={selected[2]} caption={selected[2]} className="expanded-plate"/>
    </dialog>
  </>;
}

const strategyDiagrams = [
  [['Cotas do terreno','Apoios elevados','Passagem da chuva']],
  [['Fachadas a oeste','Proteção solar'],['Aberturas opostas','Ventilação cruzada'],['Aberturas altas','Saída do ar quente']],
  [['Resíduos orgânicos','Compostagem','Horta'],['Sol','Painéis fotovoltaicos','Energia'],['Efluentes','Tratamento previsto']],
];

const strategies = [
  ['Solo, sombra e água','masterplan/condicionantes-ambientais.webp','Condicionantes ambientais · slide 24','Apoios elevados em alguns chalés e implantação em cotas ajudam a manter a passagem das águas pluviais. A proposta prioriza vegetação adaptada ao semiárido e áreas livres permeáveis.'],
  ['Conforto passivo','sustainability/telhado-verde.webp','Telhado verde · figura 40 do memorial','O diagnóstico identifica maior incidência direta à tarde nas fachadas a oeste. No projeto, aberturas opostas favorecem a ventilação cruzada e aberturas altas permitem a saída do ar quente. O restaurante recebe telhado verde, e o bar da piscina tem isolamento com argila expandida.'],
  ['Energia e ciclos de recursos','masterplan/setorizacao.svg','Horta, compostagem e tratamento de efluentes · slide 27','O programa prevê geração fotovoltaica, tratamento de efluentes, compostagem e horta. O memorial deixa o dimensionamento para a fase executiva.'],
];

export function SustainabilityAtlas() {
  const [index,setIndex] = useState(0);
  const [title,source,caption,description] = strategies[index];
  return <>
    <div className="concept-spread sustainability-spread">
      <Plate key={source} src={`/exhibit/${source}`} alt={caption} caption={caption}/>
      <div className="strategy-list">
        <div className="exhibit-tools">{strategies.map(([name],i)=><button key={name} aria-pressed={i===index} onClick={()=>setIndex(i)}>{name}</button>)}</div>
        <div className="widget-note" aria-live="polite"><h3>{title}</h3><p>{description}</p></div>
        <p className="source-note">Diagrama conceitual · relações qualitativas do memorial</p>
        <div key={index} className="strategy-diagrams" aria-label="Relações propostas no projeto">
          {strategyDiagrams[index].map((nodes)=><ol key={nodes[0]} className="strategy-route">
            {nodes.map((label,i)=><li key={label}>
              {i>0 && <svg viewBox="0 0 55 8" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M 0 4 H 54 M 50 1 L 54 4 L 50 7"/>
              </svg>}
              <span>{label}</span>
            </li>)}
          </ol>)}
        </div>
      </div>
    </div>
    <details className="editorial-detail"><summary>Memorial das estratégias ambientais</summary>{strategies.map(([name,,,text])=><p key={name}><strong>{name}.</strong> {text}</p>)}</details>
  </>;
}
