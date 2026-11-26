import type { ReactNode } from 'react';
import { OfficialBrand } from '../official-brand';
import { SectionContent } from '../section-content';
import { acts } from '../../lib/film';
import { renders } from '../../lib/narrative';
import { RenderPicture } from './render-picture';
import { FilmMotion } from './film-motion';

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
          <h1><OfficialBrand/></h1>
          <p>380 milhões de anos em paisagem.</p>
          <span className="micro">São José do Piauí · Projeto acadêmico</span>
        </div>
        <a className="film-invite micro" href="#origem">Role para explorar <span aria-hidden="true">↓</span></a>
        <div className="film-bridge film-bridge-origin" data-bridge="origin" aria-hidden="true"><span>380.000.000</span></div>
      </div>
    </FilmAct>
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
