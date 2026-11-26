import { frames } from '../../../lib/film';
import { bridge, still, suitePhoto, suites } from './stage';

export default function Content({ staticContent }: { staticContent?: boolean }) {
  return <>
    <div className="film-window film-habitar-room">
        <header data-copy><h2>Habitar.</h2><p>Quatro famílias de chalés entre as cotas do terreno.</p></header>
        <div className="film-rail" data-image-sequence="horizontal" tabIndex={0} aria-label="Perspectivas oficiais dos chalés">
          {suites.map((suite,index)=><figure key={suite[1]}>{still(suitePhoto(suite),'film-image')}<figcaption><span className="micro">0{index+1} / 04</span><h3>{suite[0]}</h3></figcaption></figure>)}
        </div>
        <a className="film-habitar-link" href={`${staticContent ? '/leitura' : ''}/projeto#hospedagem`}>Plantas, tipologias e variantes acessíveis ↗</a>
        {bridge(frames.hall,'sentir')}
      </div>
  </>;
}
