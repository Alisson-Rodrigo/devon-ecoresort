import { renders } from '../../../lib/narrative';
import { RenderPicture } from '../../cinema/render-picture';

export default function Content() {
  return <>
    <RenderPicture render={renders.territory} />
        <div className="scene-copy territory-copy">
          <h2>Uma arquitetura<br />que nasce da terra.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
  </>;
}
