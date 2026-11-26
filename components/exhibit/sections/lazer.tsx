import { ExhibitHeading } from '../exhibit-heading';
import { Plate } from '../visual';

export default function Content() {
  return <>
    <ExhibitHeading index={8} heading="O descanso também tem planta." intro="O lazer ocupa uma cota elevada, com piscinas adulta e infantil, bar de apoio e mirante. O bloco reúne ambientes de atividade e recolhimento, da brinquedoteca e academia às salas de massagem e sauna."/>
    <div className="leisure-spread" data-image-sequence="vertical">
        <Plate src="/exhibit/a21.webp" alt="Terraço e piscina diante do horizonte rochoso" caption="Piscinas e terraço · render de projeto A21" className="leisure-hero"/>
        <div className="double-plate wellness-spread">
          <Plate src="/exhibit/a17.webp" alt="Interior do spa com maca de massagem" caption="Sala de massagem em render · A17"/>
          <Plate src="/exhibit/wellness/planta-lazer-bem-estar.webp" alt="Planta numerada do bloco de lazer" caption="Bloco de lazer · slide 35. 1: brinquedoteca. 2: jogos. 4: academia. 5: spa. 8 e 10: massagem. 13: sauna."/>
        </div>
      </div>
  </>;
}
