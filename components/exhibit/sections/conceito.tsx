import { ExhibitHeading } from '../exhibit-heading';
import { Plate } from '../visual';

export default function Content() {
  return <>
    <ExhibitHeading index={3} heading="Edificar acompanhando o relevo." intro="A implantação escalonada distribui o programa em blocos separados. Os chalés acompanham as cotas para favorecer privacidade e visadas. Recepção e restaurante ocupam níveis sobrepostos, enquanto o lazer tira partido de uma posição elevada."/>
    <div className="concept-spread">
        <Plate src="/exhibit/architecture/aerea-chegada-lazer.webp" alt="Vista geral do acesso, do bloco central e das piscinas" caption="Perspectiva do conjunto · apresentação, slide 44"/>
        <dl className="concept-pillars">
          <div><dt>Preservar.</dt><dd>Drenagens e vegetação orientam a distribuição dos volumes e os pontos de contato com o solo.</dd></div>
          <div><dt>Hospedar.</dt><dd>Percursos de chegada conectam o núcleo comum a unidades independentes, em cotas sucessivas.</dd></div>
          <div><dt>Valorizar.</dt><dd>Pedra, madeira, cerâmica e coberturas inclinadas aproximam a expressão arquitetônica do lugar.</dd></div>
        </dl>
      </div>
  </>;
}
