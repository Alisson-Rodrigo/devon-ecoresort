import { readArchitecturalModel } from '../lib/architectural-source';
import { AcademicCredits } from '../components/academic-credits';
import { Cinema } from '../components/cinema/cinema';
import { SiteNavigation } from '../components/site-navigation';
import { mobileRenderQuery, renderPath, renders } from '../lib/narrative';

export default async function Home() {
  const architecturalModel=await readArchitecturalModel();
  return (
    <>
      <link rel="preload" as="image" media={mobileRenderQuery} href={renderPath(renders.arrival.id, true)} />
      <link rel="preload" as="image" media="(min-width: 768px)" href={renderPath(renders.arrival.id)} />
      <noscript><style>{'.site-header .menu-button { visibility: hidden; }'}</style></noscript>
      <SiteNavigation />
      <Cinema architecturalModel={architecturalModel} />
      <AcademicCredits />
    </>
  );
}
