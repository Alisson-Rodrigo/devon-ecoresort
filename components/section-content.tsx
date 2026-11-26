import { getSection, type SectionName, type SectionProps } from '../lib/section-content';
import { ProgressiveSection } from './progressive-section';

export type SectionContentProps = SectionProps & { name: SectionName };

async function CompleteSection({ name, architecturalModel }: SectionContentProps) {
  const { default: Content } = await getSection(name).load();
  return <Content architecturalModel={architecturalModel} staticContent/>;
}

export function SectionContent({ staticContent, ...props }: SectionContentProps) {
  return staticContent ? <CompleteSection {...props}/> : <ProgressiveSection {...props}/>;
}
