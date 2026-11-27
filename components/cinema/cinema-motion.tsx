'use client';

import { useEffect } from 'react';
import { fallBackToViewport, releaseScrollCue, sceneMotionQuery } from '../../lib/scroll-cue';

export function CinemaMotion() {
  useEffect(() => {
    const cinema = document.querySelector<HTMLElement>('#cinema');
    if (!cinema) return;
    const motionPreference = window.matchMedia(sceneMotionQuery);
    let dispose: (() => void) | undefined;
    let cancelled = false;
    let loading = false;

    const enhance = async () => {
      if (!motionPreference.matches || loading) return;
      loading = true;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(cinema);
      media.add(sceneMotionQuery, context => {
        function sceneTrack(section: HTMLElement) {
          const frame = section.querySelector<HTMLElement>('.scene-frame')!;
          return {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(1, section.offsetHeight - frame.offsetHeight)}`,
            scrub: true,
          };
        }

        const target = document.getElementById(window.location.hash.slice(1));
        const keepTarget = target && (window.scrollY === 0 || target.getBoundingClientRect().top < window.innerHeight
          && target.getBoundingClientRect().bottom > 0);
        cinema.dataset.motion = 'true';
        if (keepTarget) target.scrollIntoView();

        const arrival = cinema.querySelector<HTMLElement>('#chegada')!;
        const composition = arrival.querySelector('.arrival-copy');

        const arrivalTimeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: sceneTrack(arrival),
        });
        arrivalTimeline
          .to(arrival.querySelector('.render img'), { scale: 1.095, yPercent: -1.7, duration: 1 }, 0)
          .to(arrival.querySelector('.hero-coordinate'), {y:-18,opacity:0,duration:.7},.16)
          .to(composition, { opacity: 0, y: -30, duration: 0.62 }, 0.38);

        const pointer = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          arrival.style.setProperty('--hero-x', `${(event.clientX / innerWidth - .5) * 12}px`);
          arrival.style.setProperty('--hero-y', `${(event.clientY / innerHeight - .5) * 8}px`);
        };
        const reset = () => {
          arrival.style.removeProperty('--hero-x');
          arrival.style.removeProperty('--hero-y');
        };
        arrival.addEventListener('pointermove', pointer);
        arrival.addEventListener('pointerleave', reset);

        const prepared = new WeakSet<Element>();
        function prepareSection(section: HTMLElement) {
          if (prepared.has(section) || section.querySelector('.progressive-slot')) return;
          prepared.add(section);
          if (section.hasAttribute('data-reveal')) {
            gsap.from(section.querySelector('.scene-copy'), {
              opacity: 0,
              y: 24,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top 82%', end: 'top 18%', scrub: true },
            });
          }
          switch (section.id) {
            case 'origem': {
              gsap.fromTo('.origin-etching path',{strokeDasharray:850,strokeDashoffset:850},{
                strokeDashoffset:0,stagger:.06,ease:'none',
                scrollTrigger:{trigger:section,start:'top 95%',end:'top 18%',scrub:true},
              });
              break;
            }
            case 'territorio': {
              gsap.to(section.querySelector('img'), {
                scale: 1.03,
                yPercent: 0.6,
                ease: 'none',
                scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom bottom', scrub: true },
              });
              break;
            }
            case 'transformacao': {
              // A07 has different silhouettes and framing. Fade to the backdrop before showing it.
              const change = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: sceneTrack(section),
              });
              const night = section.querySelector('.render--a07');
              if (night) change.call(() => releaseScrollCue(night), [], .4);
              change.to(section.querySelector('.render--a06'), { opacity: 0, duration: 0.16 }, 0.34);
              change.fromTo(night, { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.50);
              change.to({}, { duration: 0.34 }, 0.66);
              break;
            }
            case 'capadocia': {
              gsap.fromTo('.land-depth .plate-image', {clipPath:'inset(5% 9% 10% 0 round 1.5% 3% 2.5% 1%)'}, {
                clipPath:'inset(0 0 0 0 round 0%)',ease:'none',
                scrollTrigger:{trigger:'.land-depth',start:'top 95%',end:'top 43%',scrub:true},
              });
              gsap.fromTo('.land-depth img', { yPercent: -6 }, {
                yPercent: 6, scale: 1.16, ease: 'none',
                scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
              });
              gsap.from('.land-aside', {
                y: 36, ease: 'none',
                scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 10%', scrub: true },
              });
              break;
            }
            case 'indicadores': {
              gsap.fromTo('.permeability .measure', { strokeDasharray: '0 100' }, {
                strokeDasharray: '79.88 100', ease: 'none',
                scrollTrigger: { trigger: '.metrics-spread', start: 'top 90%', end: 'bottom 75%', scrub: true },
              });
              break;
            }
            case 'localizacao': {
              gsap.fromTo('.map-grid', {clipPath:'inset(0 14% 11% 0)',y:28},{
                clipPath:'inset(0%)',y:0,ease:'none',
                scrollTrigger:{trigger:section,start:'top 92%',end:'top 28%',scrub:true},
              });
              break;
            }
            case 'implantacao': {
              gsap.fromTo('.plan-workspace', {clipPath:'inset(9% 0 0 0)'},{
                clipPath:'inset(0%)',ease:'none',
                scrollTrigger:{trigger:section,start:'top bottom',end:'top 35%',scrub:true},
              });
              break;
            }
            case 'gastronomia': {
              gsap.fromTo('.hospitality-perspective .plate-image', {clipPath:'inset(11% 0 0 0)'},{
                clipPath:'inset(0%)',ease:'none',
                scrollTrigger:{trigger:section,start:'top 85%',end:'top 22%',scrub:true},
              });
              break;
            }
            case 'hospedagem': {
              for (const rail of section.querySelectorAll<HTMLElement>('.chalet-rail')) {
                gsap.from(rail.querySelectorAll('.plate'), {
                  y: 25, opacity: .55, stagger: .06, ease: 'none',
                  scrollTrigger: { trigger: rail, start: 'top 95%', end: 'top 55%', scrub: true },
                });
              }
              break;
            }
          }
        }

        const onSectionReady = (event: Event) => {
          const section = event.target;
          if (!(section instanceof HTMLElement)) return;
          context.add(() => {
            prepareSection(section);
            ScrollTrigger.refresh();
          });
        };
        cinema.addEventListener('devon:section-ready', onSectionReady);
        cinema.querySelectorAll<HTMLElement>(':scope > section').forEach(prepareSection);
        ScrollTrigger.refresh();
        return () => {
          cinema.removeEventListener('devon:section-ready', onSectionReady);
          arrival.removeEventListener('pointermove', pointer);
          arrival.removeEventListener('pointerleave', reset);
          reset();
          delete cinema.dataset.motion;
        };
      });
      media.add('(min-width: 980px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', context => {
        let releaseRail: (() => void) | undefined;
        const prepareRail = () => {
          if (releaseRail) return;
          const sequence = cinema.querySelector<HTMLElement>('.chalet-sequence');
          const rail = sequence?.querySelector<HTMLElement>('.chalet-rail');
          const sticky = sequence?.querySelector<HTMLElement>('.chalet-sticky');
          if (!sequence || !rail || !sticky) return;
          const target = document.getElementById(window.location.hash.slice(1));
          const keepTarget = target && target.getBoundingClientRect().top >= -2
            && target.getBoundingClientRect().top < window.innerHeight * .65;
          sequence.dataset.scrollRail = 'true';
          if (keepTarget) target.scrollIntoView();
          const track = ScrollTrigger.create({
            trigger: sequence,
            start: () => `top ${getComputedStyle(sticky).top}`,
            end: 'bottom bottom',
            onUpdate: ({ progress }) => {
              rail.scrollLeft = (rail.scrollWidth - rail.clientWidth) * progress;
            },
          });
          ScrollTrigger.refresh();
          releaseRail = () => {
            track.kill();
            delete sequence.dataset.scrollRail;
          };
        };
        const onSectionReady = (event: Event) => {
          if (event.target instanceof HTMLElement && event.target.id === 'hospedagem') context.add(prepareRail);
        };
        cinema.addEventListener('devon:section-ready', onSectionReady);
        prepareRail();
        return () => {
          cinema.removeEventListener('devon:section-ready', onSectionReady);
          releaseRail?.();
        };
      });
      dispose = () => media.revert();
    };

    const allowMotion = () => {
      void enhance().catch(() => {
        if (!cancelled) fallBackToViewport(cinema);
      });
    };
    motionPreference.addEventListener('change', allowMotion);
    allowMotion();
    return () => {
      cancelled = true;
      motionPreference.removeEventListener('change', allowMotion);
      dispose?.();
    };
  }, []);

  return null;
}
