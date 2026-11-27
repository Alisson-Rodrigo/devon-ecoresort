import { frames } from '../../../lib/film';
import { bridge, FilmStage, suitePhoto, suites } from './stage';

export default function Content({ staticContent }: { staticContent?: boolean }) {
  return <>
    <FilmStage shots={[
        {photo:frames.land,title:'Cidade Encantada · Rocha, 2026'},
        {photo:frames.aerial,title:'Vista aérea · A03',mask:'arch'},
        {photo:frames.gate,title:'O pórtico · A06',mask:'diagonal'},
      ]} caption={<><h2>Uma arquitetura que nasce do território.</h2><p>Os blocos acompanham as cotas e abrem visadas para a paisagem.</p><a href={`${staticContent ? '/leitura' : ''}/projeto#implantacao`}>Explorar a implantação ↗</a></>}>
        {bridge(suitePhoto(suites[0]),'habitar')}
      </FilmStage>
  </>;
}
