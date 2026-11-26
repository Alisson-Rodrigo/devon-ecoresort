'use client';
import { useEffect } from 'react';

/** Progressive photography only: no pins, spacer elements or changes to document flow. */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.devon-home');
    if (!root) return;
    let disposed = false;
    let started = false;
    let revert: (() => void) | undefined;
    const enhance = async () => {
      if (started) return;
      started = true;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)', motion: '(prefers-reduced-motion: no-preference)' }, context => {
        if (!context.conditions?.motion) return;
        const mobile = Boolean(context.conditions.mobile);
        const select = gsap.utils.selector(root);
        const scrub = (selector: string, start: string, end: string) => gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { id: `devon-home:${selector}`, trigger: select(selector)[0], start, end, scrub: true, invalidateOnRefresh: true },
        });
        scrub('.dh-arrival-frame', 'top top', 'bottom top')
          .fromTo(select('.dh-arrival-frame .dh-photo'), { scale: 1 }, { scale: mobile ? 1.08 : 1.15, yPercent: 3, duration: 1 });
        scrub('.dh-origin-photo', 'top 95%', 'bottom 15%')
          .fromTo(select('.dh-origin-photo .dh-photo'), { scale: 1.12, yPercent: -3 }, { scale: 1.02, yPercent: 0, duration: 1 });
        scrub('.dh-expand', 'top 95%', 'top 18%')
          .fromTo(select('.dh-expand'), { clipPath: mobile ? 'inset(3% 5% 3% 5%)' : 'inset(7% 10% 7% 10%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 })
          .fromTo(select('.dh-expand .dh-photo'), { scale: 1.13 }, { scale: 1, duration: 1 }, 0);
        scrub('.dh-gallery', 'top 95%', 'top 18%')
          .fromTo(select('.dh-gallery-image'), { clipPath: 'inset(0% 14% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 })
          .fromTo(select('.dh-gallery-image img'), { scale: 1.09 }, { scale: 1, duration: 1 }, 0);
        scrub('.dh-material-main', 'top 95%', 'top 20%')
          .fromTo(select('.dh-material-main .dh-photo'), { xPercent: 5, scale: 1.12 }, { xPercent: 0, scale: 1, duration: 1 })
          .fromTo(select('.dh-material-main'), { clipPath: 'inset(0% 0% 0% 20%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0);
        scrub('.dh-material-detail', 'top 100%', 'bottom 30%')
          .fromTo(select('.dh-material-detail .dh-photo'), { scale: 1.14, yPercent: -4 }, { scale: 1, yPercent: 0, duration: 1 });
        // Both official frames remain inside this figure; no cross-section stacking.
        scrub('.dh-day-night', 'top 65%', 'bottom 65%')
          .fromTo(select('.dh-night-layer'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 });
        root.dataset.homeMotion = 'ready';
        root.dataset.homeTriggers = String(ScrollTrigger.getAll().filter(trigger => String(trigger.vars.id).startsWith('devon-home:')).length);
        let active = true;
        let frame = 0;
        const refresh = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => { if (!disposed && active) ScrollTrigger.refresh(); });
        };
        const images = [...root.querySelectorAll('img')];
        images.forEach(image => image.addEventListener('load', refresh));
        void document.fonts.ready.then(() => { if (!disposed && active) refresh(); });
        refresh();
        return () => {
          active = false;
          cancelAnimationFrame(frame);
          images.forEach(image => image.removeEventListener('load', refresh));
          delete root.dataset.homeMotion;
          delete root.dataset.homeTriggers;
        };
      }, root);
      revert = () => media.revert();
    };
    // Reading and reduced-motion modes do not even request the animation library.
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const activate = () => { if (!preference.matches) void enhance().catch(() => { /* HTML and native gallery remain usable. */ }); };
    preference.addEventListener('change', activate);
    activate();
    return () => { disposed = true; preference.removeEventListener('change', activate); revert?.(); };
  }, []);
  return null;
}
