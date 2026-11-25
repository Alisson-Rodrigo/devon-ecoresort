import Link from 'next/link';
import type { Metadata } from 'next';
import { readArchitecturalModel } from '../../lib/architectural-source';
import { AcademicCredits } from '../../components/academic-credits';
import { Cinema } from '../../components/cinema/cinema';
import { SiteNavigation } from '../../components/site-navigation';
import { mobileRenderQuery, renderPath, renders } from '../../lib/narrative';

export const metadata: Metadata = { title: 'Conheça o projeto | Devon Ecoresort' };

export default async function Projeto() {
  const architecturalModel=await readArchitecturalModel();
  return (
    <>
      <link rel="preload" as="image" media={mobileRenderQuery} href={renderPath(renders.arrival.id, true)} />
      <link rel="preload" as="image" media="(min-width: 768px)" href={renderPath(renders.arrival.id)} />
      <noscript><style>{'.site-header .menu-button { visibility: hidden; }'}</style></noscript>
      <SiteNavigation />
      <div className="return-to-film micro"><Link prefetch={false} href="/">← Experiência Devon</Link><span>Conheça o projeto</span></div>
      <Cinema architecturalModel={architecturalModel} />
      <AcademicCredits />
    </>
  );
}
