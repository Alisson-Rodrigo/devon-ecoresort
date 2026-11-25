import Image from 'next/image';
import type { ReactNode } from 'react';
import { Model } from '../exhibit/model';
import { OfficialBrand } from '../official-brand';
import { chalets } from '../../lib/exhibit';
import { frames, acts } from '../../lib/film';
import { renders } from '../../lib/narrative';
import { RenderPicture } from './render-picture';
import { FilmMotion } from './film-motion';

type Photo = {src:string;alt:string};
type Shot = {photo:Photo;title?:string;detail?:Photo;mask?:'arch'|'diagonal'|'vertical'};

const suites = chalets.filter(([,id])=>!id.endsWith('acessivel'));
const suitePhoto = ([name,id]:string[]):Photo=>({
  src:`/exhibit/chalets/${id}-volume.webp`,alt:`Perspectiva oficial · chalé ${name}`,
});

function still(photo:Photo, className:string, decorative=false) {
  return <Image src={photo.src} alt={decorative?'':photo.alt} className={className} fill unoptimized sizes="100vw"/>;
}

function bridge(photo:Photo, kind:string) {
  return <div className="film-bridge" data-bridge={kind} aria-hidden="true">{still(photo,'film-image',true)}</div>;
}

function FilmAct({index,className='',children}:{index:number;className?:string;children:ReactNode}) {
  const [id,title]=acts[index];
  return <section id={id} className={`film-act ${className}`} data-act={index+1} aria-label={title} tabIndex={-1}>{children}</section>;
}

function FilmStage({shots,caption,children}:{shots:Shot[];caption:ReactNode;children?:ReactNode}) {
  return <div className="film-stage" data-film-stage>
    <div className="film-window">
      {shots.map(({photo,title,detail,mask},index)=><figure className="film-shot" data-shot={index} data-mask={mask} key={photo.src}>
        {still(photo,'film-image')}
        {detail && <div className="film-detail">{still(detail,'film-image')}</div>}
        {title && <figcaption className="micro">{title}</figcaption>}
      </figure>)}
      <div className="film-stage-copy" data-copy>{caption}</div>
      {children}
    </div>
  </div>;
}

export function DevonFilm() {
  return <main id="cinema" className="devon-film" aria-label="Experiência Devon">
    <FilmAct index={0} className="film-arrival">
      <div className="film-window">
        <RenderPicture render={renders.arrival} priority/>
        <div className="film-opening" data-copy>
          <h1><OfficialBrand/></h1>
          <p>380 milhões de anos em paisagem.</p>
          <span className="micro">São José do Piauí · Projeto acadêmico</span>
        </div>
        <a className="film-invite micro" href="#origem">Role para explorar <span aria-hidden="true">↓</span></a>
        <div className="film-bridge film-bridge-origin" data-bridge="origin" aria-hidden="true"><span>380.000.000</span></div>
      </div>
    </FilmAct>
    <FilmAct index={1} className="film-origin">
      <div id="geologia" className="exhibit geology-exhibit" tabIndex={-1} aria-labelledby="film-origin-title">
        <div className="geology-room" data-geology-room>
          <header className="geology-intro">
            <h2 id="film-origin-title">O tempo,<br/> em camadas.</h2>
            <p>Devon remete ao Devoniano. Na Capadócia Nordestina, as formações rochosas dão escala ao tempo que inspira o projeto.</p>
          </header>
          <Model kind="geology"/>
          <div className="geology-text"><p>Sete estratos ilustram a sobreposição de sedimentos.</p></div>
        </div>
      </div>
    </FilmAct>
    <FilmAct index={2} className="film-land">
      <FilmStage shots={[
        {photo:frames.land,title:'Cidade Encantada · Rocha, 2026'},
        {photo:frames.aerial,title:'Vista aérea · A03',mask:'arch'},
        {photo:frames.gate,title:'O pórtico · A06',mask:'diagonal'},
      ]} caption={<><h2>Uma arquitetura que nasce do território.</h2><p>Os blocos acompanham as cotas e abrem visadas para a paisagem.</p><a href="/projeto#implantacao">Explorar a implantação ↗</a></>}>
        {bridge(suitePhoto(suites[0]),'habitar')}
      </FilmStage>
    </FilmAct>
    <FilmAct index={3} className="film-habitar">
      <div className="film-window film-habitar-room">
        <header data-copy><h2>Habitar.</h2><p>Quatro famílias de chalés entre as cotas do terreno.</p></header>
        <div className="film-rail" tabIndex={0} aria-label="Perspectivas oficiais dos chalés">
          {suites.map((suite,index)=><figure key={suite[1]}>{still(suitePhoto(suite),'film-image')}<figcaption><span className="micro">0{index+1} / 04</span><h3>{suite[0]}</h3></figcaption></figure>)}
        </div>
        <a className="film-habitar-link" href="/projeto#hospedagem">Plantas, tipologias e variantes acessíveis ↗</a>
        {bridge(frames.hall,'sentir')}
      </div>
    </FilmAct>
    <FilmAct index={4} className="film-sentir">
      <FilmStage shots={[
        {photo:frames.hall,title:'Pedra e vidro · A15'},
        {photo:frames.pool,title:'Terraço das piscinas · A21',mask:'arch'},
        {photo:frames.spa,title:'Entrada do spa · A13',mask:'diagonal'},
        {photo:frames.massage,title:'Sala de massagem · A17',mask:'vertical',detail:frames.spa},
      ]} caption={<><h2>Sentir.</h2><p>Da amplitude do terraço ao recolhimento do spa.</p><a href="/projeto#lazer">Lazer e bem-estar ↗</a></>}>
        {bridge(frames.timber,'materia')}
      </FilmStage>
    </FilmAct>
    <FilmAct index={5} className="film-materia">
      <div className="film-material-cover">{still(frames.timber,'film-image')}</div>
      <div className="exhibit film-material-room">
        <div className="film-material-copy"><h2>Matéria e natureza.</h2><p>Pedra, madeira e cerâmica aproximam a arquitetura do terreno. A implantação prevê preservar a passagem das águas e manter áreas permeáveis.</p><a href="/projeto#sustentabilidade">Estratégias ambientais ↗</a></div>
        <Model kind="materials" cinematic/>
      </div>
      <div className="film-material-ending" aria-hidden="true">
        <div className="film-window">{still(frames.timber,'film-image',true)}{bridge(frames.gate,'night')}</div>
      </div>
    </FilmAct>
    <FilmAct index={6} className="film-night">
      <FilmStage shots={[
        {photo:frames.gate,title:'Chegada diurna · A06'},
        {photo:frames.gateNight,title:'Pórtico à noite · A07',mask:'vertical'},
        {photo:frames.lakeNight,title:'Lago à noite · A05',mask:'arch'},
      ]} caption={<><h2>O tempo desacelera.</h2><p>O espaço convida à permanência.</p><a href="#creditos">Autoria e créditos ↗</a></>}/>
    </FilmAct>
    <FilmMotion/>
  </main>;
}
