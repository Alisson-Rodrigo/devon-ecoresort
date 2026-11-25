'use client';

import { useEffect } from 'react';

const masks = {
  arch: ['ellipse(0% 0% at 62% 74%)','ellipse(112% 142% at 62% 74%)'],
  diagonal: ['polygon(0 100%,0 100%,100% 100%,100% 100%)','polygon(0 0,0 100%,100% 100%,100% 0)'],
  vertical: ['inset(0 0 100% 0)','inset(0 0 0% 0)'],
} as const;

const bridges = {
  origin: ['inset(100% 12% 0 round 60% 60% 0 0)','inset(0% 0% 0 round 0% 0% 0 0)'],
  habitar: ['inset(15% 0 15% 100%)','inset(7% 0 7% 16%)'],
  sentir: ['inset(14% 100% 18% 0)','inset(0% 0% 0% 0)'],
  materia: ['inset(100% 0 0 0)','inset(0% 0 0 0)'],
  night: ['ellipse(18% 0% at 50% 100%)','ellipse(124% 150% at 50% 100%)'],
} as const;

export function FilmMotion() {
  useEffect(()=>{
    const film=document.querySelector<HTMLElement>('.devon-film');
    if(!film) return;
    let cancel=false;
    let cleanup: (()=>void)|undefined;
    void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
      if(cancel) return;
      gsap.registerPlugin(ScrollTrigger);
      const media=gsap.matchMedia();
      const header=document.querySelector<HTMLElement>('.film-header');
      media.add('(prefers-reduced-motion: no-preference) and (min-height: 620px)',()=>{
        const id=location.hash.slice(1);
        const target=document.getElementById(id);
        const keepAnchor=target && Math.abs(target.getBoundingClientRect().top)<innerHeight*.8;
        film.dataset.motion='true';
        film.dataset.filmMotion='true';
        if(keepAnchor) target.scrollIntoView({block:'start'});
        const compact=matchMedia('(max-width:767px)').matches;
        const timeline=(element:Element)=>gsap.timeline({
          defaults:{ease:'none'},
          scrollTrigger:{trigger:element,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true},
        });

        function revealBridge(tl:ReturnType<typeof timeline>, host:Element, position:number, duration:number) {
          const item=host.querySelector<HTMLElement>('[data-bridge]');
          if(!item) return;
          const [closed,open]=bridges[item.dataset.bridge as keyof typeof bridges];
          tl.fromTo(item,{clipPath:closed},{clipPath:open,duration},position);
          const image=item.querySelector('img');
          if(image) tl.fromTo(image,{scale:1.18},{scale:1,duration},position);
        }

        const arrival=film.querySelector<HTMLElement>('.film-arrival')!;
        const opening=arrival.querySelector('[data-copy]')!;
        gsap.from(opening.querySelector('h1'),{clipPath:'inset(0 100% 0 0)',duration:1.2,ease:'power3.out',clearProps:'clipPath'});
        const arrivalTrack=timeline(arrival);
        arrivalTrack.to(arrival.querySelector('.render img'),{scale:compact?1.12:1.24,yPercent:-2,duration:1},0)
          .to(opening,{yPercent:-40,clipPath:'inset(0 0 100% 0)',duration:.58},.22)
          .to(arrival.querySelector('.film-invite'),{autoAlpha:0,duration:.33},.18);
        revealBridge(arrivalTrack,arrival,.46,.54);

        for(const stage of film.querySelectorAll<HTMLElement>('[data-film-stage]')) {
          const tl=timeline(stage.closest('[data-act]')!);
          const shots=[...stage.querySelectorAll<HTMLElement>('[data-shot]')];
          const count=shots.length;
          const step=.82/(count-1);
          shots.forEach((shot,index)=>{
            const start=index===0?0:index*step-.12;
            if(index>0) {
              const [closed,open]=masks[shot.dataset.mask as keyof typeof masks];
              tl.fromTo(shot,{clipPath:closed,visibility:'hidden'},{clipPath:open,visibility:'visible',duration:.22},start);
            }
            tl.fromTo(shot.querySelector(':scope > img'),{scale:1.015,yPercent:-1},{
              scale:compact?1.08:1.15,yPercent:2,duration:Math.min(.47,1-start),
            },start);
            const detail=shot.querySelector('.film-detail');
            if(detail) tl.fromTo(detail,{clipPath:'inset(0 0 100% 0)',yPercent:20},{clipPath:'inset(0 0 0% 0)',yPercent:0,duration:.19},start+.1);
          });
          const caption=stage.querySelector('[data-copy]');
          tl.fromTo(caption,{yPercent:10},{yPercent:-8,duration:.64},0);
          if(stage.querySelector('[data-bridge]')) {
            tl.to(caption,{clipPath:'inset(0 0 100% 0)',yPercent:-24,duration:.23},.77);
            revealBridge(tl,stage,.85,.15);
          }
          tl.to({}, {duration:.01},.99);
        }

        const habitar=film.querySelector<HTMLElement>('.film-habitar')!;
        const rail=habitar.querySelector<HTMLElement>('.film-rail')!;
        const connection=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
        const prefetch=new IntersectionObserver(([entry])=>{
          if(!entry.isIntersecting) return;
          for(const image of rail.querySelectorAll('img')) image.loading='eager';
          prefetch.disconnect();
        },{rootMargin:'700px 0px'});
        if(!connection?.saveData && !['slow-2g','2g'].includes(connection?.effectiveType??'')) prefetch.observe(habitar);
        const track=timeline(habitar);
        track.fromTo(rail,{scrollLeft:0},{scrollLeft:()=>rail.scrollWidth-rail.clientWidth,duration:.81},.04);
        track.fromTo(habitar.querySelector('header h2'),{xPercent:0},{xPercent:compact?-9:-22,duration:.78},0);
        revealBridge(track,habitar,.86,.14);

        const material=film.querySelector<HTMLElement>('.film-material-ending')!;
        const ending=timeline(material);
        revealBridge(ending,material,0,1);
        const observers=[...film.querySelectorAll<HTMLElement>('[data-act]')];
        const linkStates=document.querySelectorAll<HTMLElement>('[data-film-link]');
        const update=()=>{
          header?.style.setProperty('--film-progress',String(window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
          const active=observers.findLast(section=>section.getBoundingClientRect().top<=innerHeight*.45);
          for(const link of linkStates) {
            if(link.dataset.filmLink===active?.id) link.setAttribute('aria-current','location');
            else link.removeAttribute('aria-current');
          }
        };
        const sceneProgress=ScrollTrigger.create({start:0,end:'max',onUpdate:update,onRefresh:update});
        update();
        ScrollTrigger.refresh();
        return ()=>{
          sceneProgress.kill();
          prefetch.disconnect();
          delete film.dataset.filmMotion;
          delete film.dataset.motion;
          header?.style.removeProperty('--film-progress');
        };
      });
      cleanup=()=>media.revert();
    });
    return ()=>{cancel=true;cleanup?.();};
  },[]);
  return null;
}
