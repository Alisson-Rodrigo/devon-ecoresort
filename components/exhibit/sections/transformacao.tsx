import { renders } from '../../../lib/narrative';
import { RenderPicture } from '../../cinema/render-picture';

export default function Content() {
  return <>
    <div className="day-night-gallery" data-image-sequence="vertical">
          <RenderPicture render={renders.day} />
          <RenderPicture render={renders.night} cue="scene" />
        </div>
        <div className="scene-copy transformation-copy">
          <h2>A transformação.</h2>
          <span className="fine-rule" aria-hidden="true" />
        </div>
  </>;
}
