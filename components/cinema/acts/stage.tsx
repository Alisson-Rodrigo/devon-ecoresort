import type { ReactNode } from 'react';
import { ScrollImage } from '../../scroll-image';
import { chalets } from '../../../lib/exhibit';

type Photo = {src:string;alt:string};
type Shot = {photo:Photo;title?:string;detail?:Photo;mask?:'arch'|'diagonal'|'vertical'};

export const suites = chalets.filter(([,id])=>!id.endsWith('acessivel'));
export const suitePhoto = ([name,id]:string[]):Photo=>({
  src:`/exhibit/chalets/${id}-volume.webp`,alt:`Perspectiva oficial · chalé ${name}`,
});

export function still(photo:Photo, className:string, decorative=false) {
  return <ScrollImage src={photo.src} alt={decorative?'':photo.alt} className={className}/>;
}

export function bridge(photo:Photo, kind:string) {
  return <div className="film-bridge" data-bridge={kind} data-image-cue="film" aria-hidden="true">{still(photo,'film-image',true)}</div>;
}

export function FilmStage({shots,caption,children}:{shots:Shot[];caption:ReactNode;children?:ReactNode}) {
  return <div className="film-stage" data-film-stage>
    <div className="film-window">
      <div className="film-stage-copy" data-copy>{caption}</div>
      <div className="film-stage-visual">
        {shots.map(({photo,title,detail,mask},index)=><figure className="film-shot" data-shot={index} data-mask={mask} data-image-cue={index > 0 ? 'film' : undefined} key={photo.src}>
          {still(photo,'film-image')}
          {detail && <div className="film-detail">{still(detail,'film-image')}</div>}
          {title && <figcaption className="micro">{title}</figcaption>}
        </figure>)}
      </div>
      {children}
    </div>
  </div>;
}

