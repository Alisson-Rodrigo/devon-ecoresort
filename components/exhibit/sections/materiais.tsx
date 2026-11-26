import { ExhibitHeading } from '../exhibit-heading';
import { Model } from '../model';
import { finishes } from '../../../lib/exhibit';

export default function Content() {
  return <>
    <ExhibitHeading index={9} heading="Matéria que pertence ao lugar." intro="Pedra, madeira, cerâmica, vidro e cobogós articulam superfícies minerais, luz filtrada e abertura à paisagem. Selecione um material para comparar sua expressão e seu uso no memorial."/>
    <Model kind="materials" />
      <details className="editorial-detail"><summary>Aplicações dos cinco materiais</summary>{finishes.map(item=><p key={item.name}><strong>{item.name}.</strong> {item.description}</p>)}</details>
  </>;
}
