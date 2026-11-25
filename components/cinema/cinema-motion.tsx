'use client';

import { useEffect } from 'react';

export function CinemaMotion() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;
    let cancelled = false;
    let loading = false;

    async function enhance() {
      if (!motionPreference.matches || loading) return;
      loading = true;

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      const cinema = document.querySelector<HTMLElement>('#cinema');
      if (!cinema) return;

      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(cinema);
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const target = document.getElementById(window.location.hash.slice(1));
        const keepTarget = target && (window.scrollY === 0 || target.getBoundingClientRect().top < window.innerHeight
          && target.getBoundingClientRect().bottom > 0);
        cinema.dataset.motion = 'true';
        if (keepTarget) target.scrollIntoView();

        const arrival = cinema.querySelector<HTMLElement>('#chegada')!;
        const title = arrival.querySelectorAll('.arrival-line');
        const composition = arrival.querySelector('.arrival-copy');

        if (window.scrollY < 24) {
          gsap.from(title, {
            opacity: 0,
            y: 22,
            duration: 1,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
          });
          gsap.fromTo(arrival.querySelector('h1'), {clipPath:'inset(0 100% 0 0)'}, {
            clipPath:'inset(0 0% 0 0)', duration:1.28, ease:'power3.out', clearProps:'clipPath',
          });
        }

        const arrivalTimeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: arrival, start: 'top top', end: 'bottom bottom', scrub: true },
        });
        arrivalTimeline
          .to(arrival.querySelector('.render img'), { scale: 1.095, yPercent: -1.7, duration: 1 }, 0)
          .to(arrival.querySelector('.hero-coordinate'), {y:-18,opacity:0,duration:.7},.16)
          .to(composition, { opacity: 0, y: -30, duration: 0.62 }, 0.38);

        for (const scene of cinema.querySelectorAll<HTMLElement>('[data-reveal]')) {
          gsap.from(scene.querySelector('.scene-copy'), {
            opacity: 0,
            y: 24,
            ease: 'none',
            scrollTrigger: { trigger: scene, start: 'top 82%', end: 'top 18%', scrub: true },
          });
        }

        const territory = cinema.querySelector<HTMLElement>('#territorio')!;
        gsap.to(territory.querySelector('img'), {
          scale: 1.03,
          yPercent: 0.6,
          ease: 'none',
          scrollTrigger: { trigger: territory, start: 'top bottom', end: 'bottom bottom', scrub: true },
        });

        const transformation = cinema.querySelector<HTMLElement>('#transformacao')!;
        // A07 has different silhouettes and framing. Fade to the backdrop before showing it.
        const change = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: transformation, start: 'top top', end: 'bottom bottom', scrub: true },
        });
        change.to(transformation.querySelector('.render--a06'), { opacity: 0, duration: 0.16 }, 0.34);
        change.fromTo(transformation.querySelector('.render--a07'), { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.50);
        change.to({}, { duration: 0.34 }, 0.66);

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

        gsap.fromTo('.origin-etching path',{strokeDasharray:850,strokeDashoffset:850},{
          strokeDashoffset:0,stagger:.06,ease:'none',
          scrollTrigger:{trigger:'#origem',start:'top 95%',end:'top 18%',scrub:true},
        });
        gsap.fromTo('.land-depth .plate-image', {clipPath:'inset(5% 9% 10% 0 round 1.5% 3% 2.5% 1%)'}, {
          clipPath:'inset(0 0 0 0 round 0%)',ease:'none',
          scrollTrigger:{trigger:'.land-depth',start:'top 95%',end:'top 43%',scrub:true},
        });
        gsap.fromTo('.land-depth img', { yPercent: -6 }, {
          yPercent: 6, scale: 1.16, ease: 'none',
          scrollTrigger: { trigger: '#capadocia', start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.from('.land-aside', {
          y: 36, ease: 'none',
          scrollTrigger: { trigger: '#capadocia', start: 'top 85%', end: 'top 10%', scrub: true },
        });
        gsap.fromTo('.permeability .measure', { strokeDasharray: '0 100' }, {
          strokeDasharray: '79.88 100', ease: 'none',
          scrollTrigger: { trigger: '.metrics-spread', start: 'top 90%', end: 'bottom 75%', scrub: true },
        });
        gsap.fromTo('.map-grid', {clipPath:'inset(0 14% 11% 0)',y:28},{
          clipPath:'inset(0%)',y:0,ease:'none',
          scrollTrigger:{trigger:'#localizacao',start:'top 92%',end:'top 28%',scrub:true},
        });
        gsap.fromTo('.plan-workspace', {clipPath:'inset(9% 0 0 0)'},{
          clipPath:'inset(0%)',ease:'none',
          scrollTrigger:{trigger:'#implantacao',start:'top bottom',end:'top 35%',scrub:true},
        });
        gsap.fromTo('.hospitality-perspective .plate-image', {clipPath:'inset(11% 0 0 0)'},{
          clipPath:'inset(0%)',ease:'none',
          scrollTrigger:{trigger:'#gastronomia',start:'top 85%',end:'top 22%',scrub:true},
        });
        for (const rail of cinema.querySelectorAll<HTMLElement>('.chalet-rail')) {
          gsap.from(rail.querySelectorAll('.plate'), {
            y: 25, opacity: .55, stagger: .06, ease: 'none',
            scrollTrigger: { trigger: rail, start: 'top 95%', end: 'top 55%', scrub: true },
          });
        }
        ScrollTrigger.refresh();
        return () => {
          arrival.removeEventListener('pointermove', pointer);
          arrival.removeEventListener('pointerleave', reset);
          reset();
          delete cinema.dataset.motion;
        };
      });
      media.add('(min-width: 980px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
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
        return () => {
          track.kill();
          delete sequence.dataset.scrollRail;
        };
      });
      dispose = () => media.revert();
    }

    function allowMotion() { void enhance(); }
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
