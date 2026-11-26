import { ExhibitHeading } from '../exhibit-heading';
import { Gallery } from '../interactive';

export default function Content() {
  return <>
    <ExhibitHeading index={11} heading="Um arquivo de vistas." intro="Explore a proposta em diferentes escalas, da implantação às superfícies de fachada e aos interiores. As legendas identificam o desenho, render ou fotografia usados em cada quadro."/>
    <Gallery />
  </>;
}
