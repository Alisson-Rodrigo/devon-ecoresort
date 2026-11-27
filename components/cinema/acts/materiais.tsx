import { Model } from '../../exhibit/model';
import { frames } from '../../../lib/film';
import { bridge, still } from './stage';

export default function Content({ staticContent }: { staticContent?: boolean }) {
  return <>
    <div className="film-material-cover">{still(frames.timber,'film-image')}</div>
      <div className="exhibit film-material-room">
        <div className="film-material-copy"><h2>Matéria e natureza.</h2><p>Pedra, madeira e cerâmica aproximam a arquitetura do terreno. A implantação prevê preservar a passagem das águas e manter áreas permeáveis.</p><a href={`${staticContent ? '/leitura' : ''}/projeto#sustentabilidade`}>Estratégias ambientais ↗</a></div>
        <Model kind="materials" cinematic/>
      </div>
      <div className="film-material-ending" aria-hidden="true">
        <div className="film-window">{still(frames.timber,'film-image',true)}{bridge(frames.gate,'night')}</div>
      </div>
  </>;
}
