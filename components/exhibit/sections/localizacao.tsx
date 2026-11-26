import { ExhibitHeading } from '../exhibit-heading';
import { TerritoryMap } from '../interactive';

export default function Content() {
  return <>
    <ExhibitHeading index={2} heading="Do mapa ao terreno." intro="São José do Piauí faz parte do contexto regional de Picos. O TCC situa o projeto próximo à Capadócia Nordestina, com acesso pela PI-245 e conexão por estrada rural. Explore as escalas cartográficas documentadas na apresentação."/>
    <TerritoryMap />
      <details className="editorial-detail"><summary>Referência territorial e coordenadas</summary><p>6°54′05,3″ S, 41°25′05,0″ O. Distância aproximada de 2 km da Capadócia Nordestina indicada no diagnóstico. As imagens correspondem a mapas de escalas diferentes.</p></details>
  </>;
}
