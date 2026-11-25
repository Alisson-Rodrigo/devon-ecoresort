import type { ArchitecturalModel } from '../../lib/architectural-model';
import { ArchitectureViewer } from '../architecture/viewer';
import type { ReactNode } from 'react';
import { atlas, finishes } from '../../lib/exhibit';
import { ChaletGallery, Gallery, Masterplan, SustainabilityAtlas, TerritoryMap } from './interactive';
import { Model } from './model';
import { ImplantationSequence, ChaletComparison } from './architecture-atlas';
import { ArchitectureConsultation, DevonJourney } from './architectural-journey';
import { Plate } from './visual';

function Exhibit({index,heading,intro,children,theme='paper'}:{index:number;heading:string;intro:string;children:ReactNode;theme?:'paper'|'night'|'sand'}) {
  const {id,title}=atlas[index];
  return <section id={id} tabIndex={-1} className={`exhibit exhibit--${theme}`} aria-labelledby={`${id}-heading`}>
    <header className="exhibit-heading">
      <p className="micro chapter-tag"><span>{String(index+3).padStart(2,'0')}</span>{title}</p>
      <h2 id={`${id}-heading`}>{heading}</h2>
      <p className="exhibit-intro">{intro}</p>
    </header>
    {children}
  </section>;
}

export function LandExhibits() {
  return <>
    <section id="geologia" tabIndex={-1} className="exhibit geology-exhibit" aria-labelledby="geologia-heading">
      <div className="geology-room" data-geology-room>
        <header className="geology-intro">
          <p className="micro chapter-tag"><span>03</span>Origem geológica</p>
          <h2 id="geologia-heading">O tempo, <br/>em camadas.</h2>
          <p>O nome Devon remete ao período Devoniano, associado no TCC à deposição dos sedimentos da Formação Cabeças. A assinatura de 380 milhões de anos em paisagem dá escala a essa relação entre tempo e território.</p>
        </header>
        <Model kind="geology"/>
        <div className="geology-text"><span className="micro">Estratos sedimentares</span><p>As sete camadas ilustram a sobreposição de sedimentos. Observe as bordas quando os estratos se separam. A composição e a escala são conceituais.</p></div>
      </div>
    </section>
    <Exhibit index={1} heading="A pedra encontra o horizonte." intro="O relevo ruiniforme da Capadócia Nordestina alterna paredões, pináculos e superfícies escavadas. Na paisagem semiárida de São José do Piauí, as formações registradas no TCC dão contexto à proposta de geoturismo, ecoturismo e contemplação.">
      <div className="landspread">
        <Plate src="/exhibit/geology/figura-03-cidade-encantada.webp" alt="Afloramentos rochosos da Cidade Encantada" caption="Cidade Encantada · Jamille Leal Brito Rocha, 2026" className="land-depth"/>
        <div className="land-aside"><Plate src="/exhibit/geology/figura-04-tres-irmaos.webp" alt="Picos Três Irmãos" caption="Picos Três Irmãos · Rocha, 2026"/>
        <p>O projeto propõe aproximação com o patrimônio geológico por meio da leitura da paisagem e do tempo de permanência. A arquitetura estabelece pontos de observação e percursos articulados às visadas.</p></div>
      </div>
    </Exhibit>
    <Exhibit index={2} theme="sand" heading="Do mapa ao terreno." intro="São José do Piauí faz parte do contexto regional de Picos. O TCC situa o projeto próximo à Capadócia Nordestina, com acesso pela PI-245 e conexão por estrada rural. Explore as escalas cartográficas documentadas na apresentação.">
      <TerritoryMap />
      <details className="editorial-detail"><summary>Referência territorial e coordenadas</summary><p>6°54′05,3″ S, 41°25′05,0″ O. Distância aproximada de 2 km da Capadócia Nordestina indicada no diagnóstico. As imagens correspondem a mapas de escalas diferentes.</p></details>
    </Exhibit>
  </>;
}

const metrics = [
  ['69.697,50','m² de terreno'],['5.267,90','m² de área construída'],['79,88%','área permeável'],['8,31%','taxa de ocupação'],
  ['~30 m','desnível'],['25','chalés independentes'],['4','tipologias'],['3','unidades acessíveis'],
];

export function ArchitectureExhibits({architecturalModel}:{architecturalModel:ArchitecturalModel|null}) {
  return <>
    <Exhibit index={3} heading="Edificar acompanhando o relevo." intro="A implantação escalonada distribui o programa em blocos separados. Os chalés acompanham as cotas para favorecer privacidade e visadas. Recepção e restaurante ocupam níveis sobrepostos, enquanto o lazer tira partido de uma posição elevada.">
      <div className="concept-spread">
        <Plate src="/exhibit/architecture/aerea-chegada-lazer.webp" alt="Vista geral do acesso, do bloco central e das piscinas" caption="Perspectiva do conjunto · apresentação, slide 44"/>
        <dl className="concept-pillars">
          <div><dt>Preservar.</dt><dd>Drenagens e vegetação orientam a distribuição dos volumes e os pontos de contato com o solo.</dd></div>
          <div><dt>Hospedar.</dt><dd>Percursos de chegada conectam o núcleo comum a unidades independentes, em cotas sucessivas.</dd></div>
          <div><dt>Valorizar.</dt><dd>Pedra, madeira, cerâmica e coberturas inclinadas aproximam a expressão arquitetônica do lugar.</dd></div>
        </dl>
      </div>
    </Exhibit>
    <Exhibit index={4} theme="sand" heading="Uma leitura por setores." intro="Da guarita junto à via local aos chalés distribuídos nos caminhos internos, a proposta concilia percursos de pedestres, hóspedes, serviço e carrinhos de golfe. Explore a implantação e selecione os setores sobre o desenho oficial.">
      <ArchitectureConsultation hasModel={Boolean(architecturalModel)}/>
      <Masterplan />
      <ImplantationSequence />
      {architecturalModel && <div id="maquete"><ArchitectureViewer model={architecturalModel}/></div>}
    </Exhibit>
    <Exhibit index={5} theme="night" heading="Os números do terreno." intro="O memorial descreve cotas aproximadas entre +310 e +340 m, em direção ao Riacho das Tabocas. A distribuição dos blocos acompanha esse desnível. Os índices abaixo são valores da proposta acadêmica.">
      <div className="metrics-spread">
        <div className="permeability"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88"/><circle className="measure" cx="100" cy="100" r="88" pathLength="100" strokeDasharray="79.88 100"/></svg><strong>79,88%</strong><span>área permeável</span></div>
        <dl className="metrics">{metrics.filter((_,i)=>i!==2).map(([value,label])=><div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
      </div>
      <p className="source-note">Quadro geral de áreas e memorial do TCC · pp. 106, 107, 115 e 129.</p>
    </Exhibit>
    <Exhibit index={6} heading="Estar perto, em sua própria cota." intro="São 25 chalés independentes, distribuídos entre quatro tipologias e três unidades acessíveis. As plantas mostram como as diferentes relações entre suíte, varanda e convivência respondem ao programa e às visadas.">
      <ChaletGallery />
      <ChaletComparison />
    </Exhibit>
    <Exhibit index={7} theme="sand" heading="O percurso começa pelo encontro." intro="O lobby concentra acolhimento, orientação e apoio ao visitante. O restaurante ocupa o outro nível do conjunto, com salão, bar e área externa. Cozinha, lavagem e recebimento integram o percurso de apoio.">
      <div id="estudo-recepcao" className="hospitality-spread">
        <Plate src="/exhibit/a15.webp" alt="Escada e superfícies envidraçadas no conjunto" caption="Vista de arquitetura · render A15" className="hospitality-perspective"/>
        <div className="double-plate">
        <Plate src="/exhibit/reception/planta-recepcao.webp" alt="Planta numerada da recepção" caption="Recepção · slide 29. 1: lobby. 5: ligação com o restaurante. 13: convivência externa."/>
        <Plate src="/exhibit/restaurant/planta-restaurante.webp" alt="Planta numerada do restaurante" caption="Restaurante · slide 30. 1: acesso ao lobby. 3: salão. 4: bar. 5: área externa. 14: cozinha."/>
        </div>
      </div>
      <details className="editorial-detail"><summary>Volumetria do bloco de recepção e restaurante</summary><Plate src="/exhibit/architecture/volumetria-recepcao-restaurante-01.webp" alt="Volumetria oficial da recepção e restaurante" caption="Apresentação acadêmica · slide 31"/></details>
      <details className="editorial-detail"><summary>O que o bloco reúne</summary><p>A recepção inclui concierge, loja de produtos locais, maleiro, enfermaria e administração. A área de alimentação integra salão, bar, cozinha e armazenagem, com higienização e descarte temporário previstos no programa.</p></details>
    </Exhibit>
    <Exhibit index={8} heading="O descanso também tem planta." intro="O lazer ocupa uma cota elevada, com piscinas adulta e infantil, bar de apoio e mirante. O bloco reúne ambientes de atividade e recolhimento, da brinquedoteca e academia às salas de massagem e sauna.">
      <div className="leisure-spread">
        <Plate src="/exhibit/a21.webp" alt="Terraço e piscina diante do horizonte rochoso" caption="Piscinas e terraço · render de projeto A21" className="leisure-hero"/>
        <div className="double-plate wellness-spread">
          <Plate src="/exhibit/a17.webp" alt="Interior do spa com maca de massagem" caption="Sala de massagem em render · A17"/>
          <Plate src="/exhibit/wellness/planta-lazer-bem-estar.webp" alt="Planta numerada do bloco de lazer" caption="Bloco de lazer · slide 35. 1: brinquedoteca. 2: jogos. 4: academia. 5: spa. 8 e 10: massagem. 13: sauna."/>
        </div>
      </div>
    </Exhibit>
    <Exhibit index={9} theme="sand" heading="Matéria que pertence ao lugar." intro="Pedra, madeira, cerâmica, vidro e cobogós articulam superfícies minerais, luz filtrada e abertura à paisagem. Selecione um material para comparar sua expressão e seu uso no memorial.">
      <Model kind="materials" />
      <details className="editorial-detail"><summary>Aplicações dos cinco materiais</summary>{finishes.map(item=><p key={item.name}><strong>{item.name}.</strong> {item.description}</p>)}</details>
    </Exhibit>
    <Exhibit index={10} theme="sand" heading="Preservar orienta as decisões." intro="A implantação busca controlar a interferência no relevo, manter a drenagem e conservar trechos de vegetação. As estratégias abaixo fazem parte da proposta acadêmica, com dimensionamento executivo previsto como etapa posterior.">
      <SustainabilityAtlas />
    </Exhibit>
    <Exhibit index={11} heading="Um arquivo de vistas." intro="Explore a proposta em diferentes escalas, da implantação às superfícies de fachada e aos interiores. As legendas identificam o desenho, render ou fotografia usados em cada quadro.">
      <Gallery />
    </Exhibit>
    <DevonJourney />
  </>;
}
