'use client';

import { useEffect } from 'react';
import { fallBackToViewport, filmMotionQuery, releaseScrollCue } from '../../lib/scroll-cue';
import { subscribeViewport } from '../../lib/viewport-motion';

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
    const preference=matchMedia(filmMotionQuery);
    let cancel=false;
    let loading=false;
    let cleanup: (()=>void)|undefined;
    const enhance=async()=>{
      if(loading || !preference.matches) return;
      loading=true;
      const [{gsap},{ScrollTrigger}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger')]);
      if(cancel) return;
      gsap.registerPlugin(ScrollTrigger);
      const media=gsap.matchMedia();
      const header=document.querySelector<HTMLElement>('.film-header');
      media.add(filmMotionQuery,context=>{
        const id=location.hash.slice(1);
        const target=document.getElementById(id);
        const keepAnchor=target && Math.abs(target.getBoundingClientRect().top)<innerHeight*.8;
        film.dataset.motion='true';
        film.dataset.filmMotion='true';
        if(keepAnchor) target.scrollIntoView({block:'start'});
        const compact=matchMedia('(max-width:767px)');
        const timeline=(element:Element)=>gsap.timeline({
          defaults:{ease:'none'},
          scrollTrigger:{trigger:element,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true},
        });

        function loadBefore(tl: ReturnType<typeof timeline>, cue: Element, start: number) {
          tl.call(() => releaseScrollCue(cue), [], Math.max(.001, start - .095));
        }

        function revealBridge(tl:ReturnType<typeof timeline>, host:Element, position:number, duration:number) {
          const item=host.querySelector<HTMLElement>('[data-bridge]');
          if(!item) return;
          if (item.hasAttribute('data-image-cue')) loadBefore(tl, item, position);
          const [closed,open]=bridges[item.dataset.bridge as keyof typeof bridges];
          tl.fromTo(item,{clipPath:closed},{clipPath:open,duration},position);
          const image=item.querySelector('img');
          if(image) tl.fromTo(image,{scale:1.18},{scale:1,duration},position);
        }

        const arrival=film.querySelector<HTMLElement>('.film-arrival')!;
        const opening=arrival.querySelector('[data-copy]')!;
        const arrivalTrack=timeline(arrival);
        arrivalTrack.to(arrival.querySelector('.render img'),{scale:()=>compact.matches?1.12:1.24,yPercent:-2,duration:1},0)
          .to(opening,{yPercent:-40,clipPath:'inset(0 0 100% 0)',duration:.58},.22)
          .to(arrival.querySelectorAll('.film-invite, .film-opening-panel'),{opacity:0,duration:.33},.18);
        revealBridge(arrivalTrack,arrival,.46,.54);

        const prepared = new WeakSet<Element>();
        function prepareAct(act: HTMLElement) {
          if (prepared.has(act) || act.querySelector(':scope > .progressive-slot')) return;
          prepared.add(act);
          const stage = act.querySelector<HTMLElement>('[data-film-stage]');
          if (stage) {
            const tl=timeline(act);
            const shots=[...stage.querySelectorAll<HTMLElement>('[data-shot]')];
            const count=shots.length;
            const step=.82/(count-1);
            shots.forEach((shot,index)=>{
              const start=index===0?0:index*step-.12;
              if(index>0) {
                loadBefore(tl, shot, start);
                const [closed,open]=masks[shot.dataset.mask as keyof typeof masks];
                tl.fromTo(shot,{clipPath:closed,visibility:'hidden'},{clipPath:open,visibility:'visible',duration:.22},start);
              }
              tl.fromTo(shot.querySelector(':scope > img'),{scale:1.015,yPercent:-1},{
                scale:()=>compact.matches?1.08:1.15,yPercent:2,duration:Math.min(.47,1-start),
              },start);
              const detail=shot.querySelector('.film-detail');
              if(detail) tl.fromTo(detail,{clipPath:'inset(0 0 100% 0)',yPercent:20},{clipPath:'inset(0 0 0% 0)',yPercent:0,duration:.19},start+.1);
            });
            const caption=stage.querySelector('[data-copy]');
            const title=caption?.querySelector('h2');
            const detail=caption?.querySelector('p');
            const link=caption?.querySelector('a');
            if(title) tl.call(()=>releaseScrollCue(title),[],.035);
            if(detail) tl.call(()=>releaseScrollCue(detail),[],.075);
            if(link) tl.call(()=>releaseScrollCue(link),[],.18);
            tl.fromTo(caption,{yPercent:10},{yPercent:-8,duration:.64},0);
            if(stage.querySelector('[data-bridge]')) {
              tl.to(caption,{clipPath:'inset(0 0 100% 0)',yPercent:-24,duration:.23},.77);
              revealBridge(tl,stage,.85,.15);
            }
            tl.to({}, {duration:.01},.99);
          }

          if (act.id === 'hospedagem') {
            const rail=act.querySelector<HTMLElement>('.film-rail')!;
            const track=timeline(act);
            track.fromTo(rail,{scrollLeft:0},{scrollLeft:()=>rail.scrollWidth-rail.clientWidth,duration:.81},.04);
            track.fromTo(act.querySelector('header h2'),{xPercent:0},{xPercent:()=>compact.matches?-9:-22,duration:.78},0);
            const detail=act.querySelector('.film-habitar-room > header > p');
            const link=act.querySelector('.film-habitar-link');
            if(detail) track.call(()=>releaseScrollCue(detail),[],.085);
            if(link) track.call(()=>releaseScrollCue(link),[],.58);
            revealBridge(track,act,.86,.14);
          }
          const material = act.querySelector<HTMLElement>('.film-material-ending');
          if (material) {
            const ending=timeline(material);
            revealBridge(ending,material,0,1);
          }
        }

        const onSectionReady = (event: Event) => {
          if (!(event.target instanceof HTMLElement) || !event.target.matches('[data-act]')) return;
          const act = event.target;
          context.add(() => {
            prepareAct(act);
            ScrollTrigger.refresh();
          });
        };
        film.addEventListener('devon:section-ready', onSectionReady);
        const observers=[...film.querySelectorAll<HTMLElement>('[data-act]')];
        observers.forEach(prepareAct);
        const linkStates=document.querySelectorAll<HTMLElement>('[data-film-link]');
        let offsets: number[]=[];
        let distance=1;
        let previousAct='';
        const stopProgress=subscribeViewport(({y,height,layout})=>{
          if(layout) {
            offsets=observers.map(section=>y+section.getBoundingClientRect().top);
            distance=Math.max(1,document.documentElement.scrollHeight-height);
          }
          header?.style.setProperty('--film-progress',String(y/distance));
          const active=observers[offsets.findLastIndex(top=>top<=y+height*.45)]?.id??'';
          if(active===previousAct) return;
          previousAct=active;
          for(const link of linkStates) {
            if(link.dataset.filmLink===active) link.setAttribute('aria-current','location');
            else link.removeAttribute('aria-current');
          }
        });
        ScrollTrigger.refresh();
        return ()=>{
          stopProgress();
          film.removeEventListener('devon:section-ready', onSectionReady);
          delete film.dataset.filmMotion;
          delete film.dataset.motion;
          header?.style.removeProperty('--film-progress');
        };
      });
      cleanup=()=>media.revert();
    };
    const allowMotion=()=>{void enhance().catch(()=>{if(!cancel) fallBackToViewport(film);});};
    preference.addEventListener('change',allowMotion);
    allowMotion();
    return ()=>{cancel=true;preference.removeEventListener('change',allowMotion);cleanup?.();};
  },[]);
  return null;
}
