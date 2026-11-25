import Image from 'next/image';

export function Plate({src,alt,caption,className,onLoad}:{src:string;alt:string;caption?:string;className?:string;onLoad?:()=>void}) {
  return <figure className={`plate ${className ?? ''}`}>
    <div className="plate-image"><Image src={src} alt={alt} fill unoptimized onLoad={onLoad} sizes="(max-width: 767px) 100vw, 65vw" /></div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
