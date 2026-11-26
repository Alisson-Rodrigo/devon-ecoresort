import { atlas } from '../../lib/exhibit';

export function ExhibitHeading({ index, heading, intro }: { index:number; heading:string; intro:string }) {
  const {id,title}=atlas[index];
  return (
    <header className="exhibit-heading">
      <p className="micro chapter-tag"><span>{String(index+3).padStart(2,'0')}</span>{title}</p>
      <h2 id={`${id}-heading`}>{heading}</h2>
      <p className="exhibit-intro">{intro}</p>
    </header>
  );
}
