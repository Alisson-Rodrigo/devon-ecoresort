import type { ReactNode } from 'react';
import { OfficialBrand } from '../official-brand';
import { SectionContent } from '../section-content';
import { acts, frames } from '../../lib/film';
import { renders } from '../../lib/narrative';
import { RenderPicture } from './render-picture';
import { FilmMotion } from './film-motion';
import { ScrollImage } from '../scroll-image';
import { suitePhoto, suites } from './acts/stage';

const highlights = [
  { act: acts[2], photo: frames.aerial },
  { act: acts[3], photo: suitePhoto(suites[0]) },
  { act: acts[4], photo: frames.pool },
  { act: acts[5], photo: frames.timber },
];

function FilmAct({index,className,children}:{index:number;className:string;children:ReactNode}) {
  const [id,title]=acts[index];
  return <section id={id} className={`film-act ${className}`} data-act={index+1} aria-label={title} tabIndex={-1}>{children}</section>;
}

export function DevonFilm({ staticContent }: { staticContent?: boolean }) {
  return <main id="cinema" className="devon-film" aria-label="Experiência Devon" data-scroll-cue-fallback={staticContent ? '' : undefined}>
    <FilmAct index={0} className="film-arrival">
      <div className="film-window">
        <RenderPicture render={renders.arrival} priority/>
        <div className="film-opening" data-copy>
          <span className="micro">São José do Piauí · Projeto acadêmico</span>
          <h1>380 milhões de anos em paisagem.</h1>
        </div>
        <a className="film-invite devon-button" href="#origem">Role para explorar <span aria-hidden="true">↓</span></a>
        <div className="film-opening-panel">
          <OfficialBrand/>
          <span>Projeto acadêmico de arquitetura</span>
          <a href="#creditos">Autoria e créditos ↗</a>
        </div>
        <div className="film-bridge film-bridge-origin" data-bridge="origin" aria-hidden="true"><span>380.000.000</span></div>
      </div>
    </FilmAct>
    <nav className="film-highlights" aria-label="Experiência Devon">
      <h2>Experiência Devon</h2>
      <div>
        {highlights.map(({ act: [id, title], photo }) => <a href={`#${id}`} key={id}>
          <span className="film-highlight-image"><ScrollImage src={photo.src} alt=""/></span>
          <span>{title} <span aria-hidden="true">↗</span></span>
        </a>)}
      </div>
    </nav>
    <FilmAct index={1} className="film-origin">
      <SectionContent name="film-origem" staticContent={staticContent}/>
    </FilmAct>
    <FilmAct index={2} className="film-land">
      <SectionContent name="film-territorio" staticContent={staticContent}/>
    </FilmAct>
    <FilmAct index={3} className="film-habitar">
      <SectionContent name="film-hospedagem" staticContent={staticContent}/>
    </FilmAct>
    <FilmAct index={4} className="film-sentir">
      <SectionContent name="film-sentir" staticContent={staticContent}/>
    </FilmAct>
    <FilmAct index={5} className="film-materia">
      <SectionContent name="film-materiais" staticContent={staticContent}/>
    </FilmAct>
    <FilmAct index={6} className="film-night">
      <SectionContent name="film-contemplacao" staticContent={staticContent}/>
    </FilmAct>
    {!staticContent && <FilmMotion/>}
  </main>;
}
