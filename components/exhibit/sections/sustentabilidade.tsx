import { ExhibitHeading } from '../exhibit-heading';
import { SustainabilityAtlas } from '../interactive';

export default function Content() {
  return <>
    <ExhibitHeading index={10} heading="Preservar orienta as decisões." intro="A implantação busca controlar a interferência no relevo, manter a drenagem e conservar trechos de vegetação. As estratégias abaixo fazem parte da proposta acadêmica, com dimensionamento executivo previsto como etapa posterior."/>
    <SustainabilityAtlas />
  </>;
}
