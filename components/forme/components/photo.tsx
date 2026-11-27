import Image from 'next/image';
import { Reveal } from './reveal';
export function FormePhoto({src,mobile,alt,className='',priority=false}:{src:string;mobile?:string;alt:string;className?:string;priority?:boolean}) {
  const hero = src === '/renders/a01.webp';
  return <Reveal className={`forme-photo ${className}`} staticContent={priority}><picture>
    {hero && <source type="image/avif" media="(max-width: 700px)" srcSet="/renders/optimized/a01-mobile.avif"/>}
    {hero && <source type="image/avif" media="(min-width: 701px)" srcSet="/renders/optimized/a01.avif"/>}
    {mobile && <source media="(max-width: 700px)" srcSet={mobile}/>}
    <Image src={src} alt={alt} fill unoptimized sizes="100vw" loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'low'}/>
  </picture></Reveal>;
}
