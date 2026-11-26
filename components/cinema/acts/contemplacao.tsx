import { frames } from '../../../lib/film';
import { FilmStage } from './stage';

export default function Content() {
  return <>
    <FilmStage shots={[
        {photo:frames.gate,title:'Chegada diurna · A06'},
        {photo:frames.gateNight,title:'Pórtico à noite · A07',mask:'vertical'},
        {photo:frames.lakeNight,title:'Lago à noite · A05',mask:'arch'},
      ]} caption={<><h2>O tempo desacelera.</h2><p>O espaço convida à permanência.</p><a href="#creditos">Autoria e créditos ↗</a></>}/>
  </>;
}
