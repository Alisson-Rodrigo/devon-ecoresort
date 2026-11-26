import { ExhibitHeading } from '../exhibit-heading';
import { Plate } from '../visual';

export default function Content() {
  return <>
    <ExhibitHeading index={7} heading="O percurso começa pelo encontro." intro="O lobby concentra acolhimento, orientação e apoio ao visitante. O restaurante ocupa o outro nível do conjunto, com salão, bar e área externa. Cozinha, lavagem e recebimento integram o percurso de apoio."/>
    <div id="estudo-recepcao" className="hospitality-spread" data-image-sequence="vertical">
        <Plate src="/exhibit/a15.webp" alt="Escada e superfícies envidraçadas no conjunto" caption="Vista de arquitetura · render A15" className="hospitality-perspective"/>
        <div className="double-plate">
        <Plate src="/exhibit/reception/planta-recepcao.webp" alt="Planta numerada da recepção" caption="Recepção · slide 29. 1: lobby. 5: ligação com o restaurante. 13: convivência externa."/>
        <Plate src="/exhibit/restaurant/planta-restaurante.webp" alt="Planta numerada do restaurante" caption="Restaurante · slide 30. 1: acesso ao lobby. 3: salão. 4: bar. 5: área externa. 14: cozinha."/>
        </div>
      </div>
      <details className="editorial-detail"><summary>Volumetria do bloco de recepção e restaurante</summary><Plate src="/exhibit/architecture/volumetria-recepcao-restaurante-01.webp" alt="Volumetria oficial da recepção e restaurante" caption="Apresentação acadêmica · slide 31"/></details>
      <details className="editorial-detail"><summary>O que o bloco reúne</summary><p>A recepção inclui concierge, loja de produtos locais, maleiro, enfermaria e administração. A área de alimentação integra salão, bar, cozinha e armazenagem, com higienização e descarte temporário previstos no programa.</p></details>
  </>;
}
