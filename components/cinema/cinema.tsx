import type { ArchitecturalModel } from '../../lib/architectural-model';
import type { ReactNode } from 'react';
import { ArchitectureExhibits, LandExhibits } from '../exhibit/exhibits';
import { StrataLines } from '../exhibit/strata-lines';
import { OfficialBrand } from '../official-brand';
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

export function Cinema({architecturalModel}:{architecturalModel:ArchitecturalModel|null}) {
  return (
    <main id="cinema" aria-label="Narrativa Devon Ecoresort">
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
      <Scene index={1} reveal>
        <StrataLines className="origin-etching"/>
        <div className="scene-copy origin-copy">
          <h2>380.000.000</h2>
          <p>Antes da arquitetura, existia a paisagem.</p>
          <p className="origin-context">A leitura do projeto começa nas formações da Capadócia Nordestina. Seu tempo geológico orienta o nome, o olhar sobre o terreno e a maneira de percorrê-lo.</p>
          <span className="fine-rule" aria-hidden="true" />
        </div>
      </Scene>
      <LandExhibits />
      <Scene index={2} reveal>
        <RenderPicture render={renders.territory} />
        <div className="scene-copy territory-copy">
          <h2>Uma arquitetura<br />que nasce da terra.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
      </Scene>
      <ArchitectureExhibits architecturalModel={architecturalModel} />
      <Scene index={3}>
        <div className="day-night-gallery">
          <RenderPicture render={renders.day} />
          <RenderPicture render={renders.night} />
        </div>
        <div className="scene-copy transformation-copy">
          <h2>A transformação.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
      </Scene>
      <Scene index={4} reveal>
        <RenderPicture render={renders.contemplation} />
        <div className="scene-copy contemplation-copy">
          <h2>O tempo desacelera.<br />O espaço convida à permanência.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
        <a className="scroll-invite micro" href="#creditos">Créditos do projeto<span aria-hidden="true" /></a>
      </Scene>
      <CinemaMotion />
    </main>
  );
}
