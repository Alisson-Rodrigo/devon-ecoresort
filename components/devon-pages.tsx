import Link from 'next/link';
import { readArchitecturalModel } from '../lib/architectural-source';
import { mobileRenderQuery, renderPath, renders } from '../lib/narrative';
import { AcademicCredits } from './academic-credits';
import { FormeHome } from './forme/home';
import { Cinema } from './cinema/cinema';
import { SiteNavigation } from './site-navigation';

function ReadingLink({ page }: { page: 'filme' | 'projeto' }) {
  return <noscript><p className="reading-link"><a href={`/leitura/${page}`}>Abrir versão completa sem JavaScript</a></p></noscript>;
}

export function HomePage({ staticContent = false }: { staticContent?: boolean }) {
  return <FormeHome reading={staticContent}/>;
}

export async function ProjectPage({ staticContent = false }: { staticContent?: boolean }) {
  const architecturalModel=await readArchitecturalModel();
  return (
    <div className="devon-project">
      <link rel="preload" as="image" media={mobileRenderQuery} href={renderPath(renders.arrival.id, true)} />
      <link rel="preload" as="image" media="(min-width: 768px)" href={renderPath(renders.arrival.id)} />
      <noscript><style>{'.site-header .menu-button { visibility: hidden; }'}</style></noscript>
      <SiteNavigation reading={staticContent}/>
      <div className="return-to-film micro"><Link prefetch={false} href={staticContent ? '/leitura/filme' : '/'}>← Experiência Devon</Link><span>Conheça o projeto</span></div>
      {!staticContent && <ReadingLink page="projeto"/>}
      <Cinema architecturalModel={architecturalModel} staticContent={staticContent} />
      <AcademicCredits staticContent={staticContent} />
    </div>
  );
}
