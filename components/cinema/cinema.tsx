import type { ArchitecturalModel } from '../../lib/architectural-model';
import type { ReactNode } from 'react';
import { Exhibit } from '../exhibit/exhibits';
import { StrataLines } from '../exhibit/strata-lines';
import { OfficialBrand } from '../official-brand';
import { SectionContent } from '../section-content';
import { chapters, renders } from '../../lib/narrative';
import { CinemaMotion } from './cinema-motion';
import { RenderPicture } from './render-picture';

function Scene({ index, children, reveal = false }: { index: number; children: ReactNode; reveal?: boolean }) {
  const chapter = chapters[index];
  return (
    <section
      id={chapter.id}
      className={`scene scene--${chapter.id}`}
      aria-label={chapter.title}
      data-reveal={reveal || undefined}
      tabIndex={-1}
    >
      <div className="scene-frame">{children}</div>
    </section>
  );
}

export function Cinema({ architecturalModel, staticContent }: { architecturalModel: ArchitecturalModel | null; staticContent?: boolean }) {
  return (
    <main id="cinema" aria-label="Narrativa Devon Ecoresort" data-scroll-cue-fallback={staticContent ? '' : undefined}>
      <Scene index={0}>
        <RenderPicture render={renders.arrival} priority />
        <div className="arrival-copy">
          <h1 className="arrival-line"><OfficialBrand className="hero-brand" /></h1>
          <p className="arrival-line hero-signature">380 milhões de anos em paisagem.</p>
          <p className="arrival-line hero-location micro">São José do Piauí · Brasil</p>
        </div>
        <div className="hero-coordinate" aria-hidden="true"><StrataLines/><span>06°54′05,3″ S<br/>41°25′05,0″ O</span></div>
        <a className="scroll-invite micro" href="#origem">
          Role para explorar
          <span aria-hidden="true" />
        </a>
      </Scene>
      <Scene index={1} reveal><SectionContent name="origem" staticContent={staticContent}/></Scene>
      <section id="geologia" tabIndex={-1} className="exhibit geology-exhibit" aria-label="Origem geológica">
        <SectionContent name="geologia" staticContent={staticContent}/>
      </section>
      <Exhibit name="capadocia" staticContent={staticContent}/>
      <Exhibit name="localizacao" staticContent={staticContent}/>
      <Scene index={2} reveal><SectionContent name="territorio" staticContent={staticContent}/></Scene>
      <Exhibit name="conceito" staticContent={staticContent}/>
      <Exhibit name="implantacao" staticContent={staticContent} architecturalModel={architecturalModel}/>
      <Exhibit name="indicadores" staticContent={staticContent}/>
      <Exhibit name="hospedagem" staticContent={staticContent}/>
      <Exhibit name="gastronomia" staticContent={staticContent}/>
      <Exhibit name="lazer" staticContent={staticContent}/>
      <Exhibit name="materiais" staticContent={staticContent}/>
      <Exhibit name="sustentabilidade" staticContent={staticContent}/>
      <Exhibit name="galeria" staticContent={staticContent}/>
      <section id="jornada" tabIndex={-1} className="devon-journey" aria-label="Uma jornada pelo Devon">
        <SectionContent name="jornada" staticContent={staticContent}/>
      </section>
      <Scene index={3}><SectionContent name="transformacao" staticContent={staticContent}/></Scene>
      <Scene index={4} reveal><SectionContent name="contemplacao" staticContent={staticContent}/></Scene>
      {!staticContent && <CinemaMotion/>}
    </main>
  );
}
