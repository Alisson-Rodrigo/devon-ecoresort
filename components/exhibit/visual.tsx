import { ScrollImage } from '../scroll-image';

export function Plate({src,alt,caption,className,onLoad}:{src:string;alt:string;caption?:string;className?:string;onLoad?:()=>void}) {
  return <figure className={`plate ${className ?? ''}`}>
    <div className="plate-image"><ScrollImage src={src} alt={alt} onLoad={onLoad}/></div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
