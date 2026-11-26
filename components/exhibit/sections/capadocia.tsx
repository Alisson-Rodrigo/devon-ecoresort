import { ExhibitHeading } from '../exhibit-heading';
import { Plate } from '../visual';

export default function Content() {
  return <>
    <ExhibitHeading index={1} heading="A pedra encontra o horizonte." intro="O relevo ruiniforme da Capadócia Nordestina alterna paredões, pináculos e superfícies escavadas. Na paisagem semiárida de São José do Piauí, as formações registradas no TCC dão contexto à proposta de geoturismo, ecoturismo e contemplação."/>
    <div className="landspread" data-image-sequence="vertical">
        <Plate src="/exhibit/geology/figura-03-cidade-encantada.webp" alt="Afloramentos rochosos da Cidade Encantada" caption="Cidade Encantada · Jamille Leal Brito Rocha, 2026" className="land-depth"/>
        <div className="land-aside"><Plate src="/exhibit/geology/figura-04-tres-irmaos.webp" alt="Picos Três Irmãos" caption="Picos Três Irmãos · Rocha, 2026"/>
        <p>O projeto propõe aproximação com o patrimônio geológico por meio da leitura da paisagem e do tempo de permanência. A arquitetura estabelece pontos de observação e percursos articulados às visadas.</p></div>
      </div>
  </>;
}
