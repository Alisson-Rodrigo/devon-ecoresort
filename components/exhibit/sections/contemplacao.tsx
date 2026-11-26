import { renders } from '../../../lib/narrative';
import { RenderPicture } from '../../cinema/render-picture';

export default function Content() {
  return <>
    <RenderPicture render={renders.contemplation} />
        <div className="scene-copy contemplation-copy">
          <h2>O tempo desacelera.<br />O espaço convida à permanência.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
        <a className="scroll-invite micro" href="#creditos">Créditos do projeto<span aria-hidden="true" /></a>
  </>;
}
