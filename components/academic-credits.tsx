import { SectionContent } from './section-content';

export function AcademicCredits({ compact = false, staticContent }: { compact?: boolean; staticContent?: boolean }) {
  return <footer id="creditos" className={compact ? 'film-credits' : 'credits'} tabIndex={-1}>
    <SectionContent name={compact ? 'film-creditos' : 'creditos'} staticContent={staticContent}/>
  </footer>;
}
