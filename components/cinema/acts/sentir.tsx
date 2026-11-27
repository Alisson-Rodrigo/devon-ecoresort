import { frames } from '../../../lib/film';
import { bridge, FilmStage } from './stage';

export default function Content({ staticContent }: { staticContent?: boolean }) {
  return <>
    <FilmStage shots={[
        {photo:frames.hall,title:'Pedra e vidro · A15'},
        {photo:frames.pool,title:'Terraço das piscinas · A21',mask:'arch'},
        {photo:frames.spa,title:'Entrada do spa · A13',mask:'diagonal'},
        {photo:frames.massage,title:'Sala de massagem · A17',mask:'vertical',detail:frames.spa},
      ]} caption={<><h2>Sentir.</h2><p>Da amplitude do terraço ao recolhimento do spa.</p><a href={`${staticContent ? '/leitura' : ''}/projeto#lazer`}>Lazer e bem-estar ↗</a></>}>
        {bridge(frames.timber,'materia')}
      </FilmStage>
  </>;
}
