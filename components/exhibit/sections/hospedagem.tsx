import { ExhibitHeading } from '../exhibit-heading';
import { ChaletGallery } from '../interactive';
import { ChaletComparison } from '../architecture-atlas';

export default function Content() {
  return <>
    <ExhibitHeading index={6} heading="Estar perto, em sua própria cota." intro="São 25 chalés independentes, distribuídos entre quatro tipologias e três unidades acessíveis. As plantas mostram como as diferentes relações entre suíte, varanda e convivência respondem ao programa e às visadas."/>
    <ChaletGallery />
      <ChaletComparison />
  </>;
}
