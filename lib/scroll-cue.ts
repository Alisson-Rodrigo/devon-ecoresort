export const filmMotionQuery = '(prefers-reduced-motion: no-preference) and (min-height: 620px)';
export const sceneMotionQuery = '(prefers-reduced-motion: no-preference)';
export const scrollCueEvent = 'devon:scroll-cue';
export const scrollCueFallbackEvent = 'devon:scroll-cue-fallback';

export function releaseScrollCue(cue: Element) {
  if (cue.hasAttribute('data-scroll-cued')) return;
  cue.setAttribute('data-scroll-cued', '');
  cue.dispatchEvent(new Event(scrollCueEvent));
}

export function fallBackToViewport(cinema: HTMLElement) {
  cinema.setAttribute('data-scroll-cue-fallback', '');
  cinema.dispatchEvent(new Event(scrollCueFallbackEvent));
}
