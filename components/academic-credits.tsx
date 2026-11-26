import { SectionContent } from './section-content';

export function AcademicCredits({ staticContent }: { staticContent?: boolean }) {
  return <footer id="creditos" className="credits" tabIndex={-1}>
    <SectionContent name="creditos" staticContent={staticContent}/>
  </footer>;
}
