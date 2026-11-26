import { atlas } from '../../lib/exhibit';
import { SectionContent, type SectionContentProps } from '../section-content';

const sandy = new Set(['localizacao', 'implantacao', 'gastronomia', 'materiais', 'sustentabilidade']);

export function Exhibit({ name, staticContent, architecturalModel }: SectionContentProps & { staticContent?: boolean }) {
  const title = atlas.find(item => item.id === name)?.title;
  const theme = sandy.has(name) ? 'sand' : name === 'indicadores' ? 'night' : 'paper';
  return <section id={name} tabIndex={-1} className={`exhibit exhibit--${theme}`} aria-label={title}>
    <SectionContent name={name} staticContent={staticContent} architecturalModel={architecturalModel}/>
  </section>;
}
