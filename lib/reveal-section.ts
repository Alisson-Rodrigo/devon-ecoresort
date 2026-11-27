import { observeNearViewport } from './observe-near-viewport';
import { filmMotionQuery, scrollCueEvent, scrollCueFallbackEvent } from './scroll-cue';

const entrances = [
  { kind: 'title', inset: 24, selectors: [
    '.exhibit-heading > :is(.chapter-tag, h2)', '.geology-intro > :is(.chapter-tag, h2)',
    '.film-stage-copy > h2', '.film-habitar-room > header > h2', '.film-material-copy > h2',
    '.devon-journey > header > h2', '.transformation-copy > h2',
  ] },
  { kind: 'detail', inset: 52, selectors: [
    '.exhibit-intro', '.geology-intro > p:last-child', '.geology-text', '.film-stage-copy > p',
    '.film-habitar-room > header > p', '.film-material-copy > p', '.devon-journey > header > p',
    '.land-aside > p', '.concept-pillars > div', '.metrics-spread > dl > div', '.widget-note',
    '.specimen-note', '.credits-intro', '.credits-list', '.film-credits > div', '.film-credits > dl',
  ] },
  { kind: 'action', inset: 70, selectors: [
    '.film-stage-copy > a', '.film-habitar-link', '.film-material-copy > a', '.architecture-consultation',
    '.editorial-detail', '.plan-tabs', '.sector-buttons', '.rail-controls', '.gallery-filters',
    '.atlas-widget > .exhibit-tools', '.strategy-list > .exhibit-tools', '.material-tabs',
    '.back-to-start', '.film-credits > a',
  ] },
  { kind: 'visual', inset: 24, selectors: [
    '.film-shot[data-shot="0"]', '.specimen-display', '.specimen-bar', '.implantation-caption',
    '.journey-frame > figcaption', '.wellness-spread figcaption', '.hospitality-spread figcaption',
    '.metrics-spread > .permeability', '.strategy-diagrams', '.architecture-viewer > header',
  ] },
  { kind: 'ornament', inset: 36, selectors: ['.scene-copy > .fine-rule'] },
] as const;

function reachesFilmCue(element: HTMLElement) {
  return element.matches('.film-stage-copy > :is(h2,p,a), .film-habitar-room > header > p, .film-habitar-link');
}

export function revealSection(section: HTMLElement) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const film = section.closest('.devon-film');
  const motion = film && matchMedia(filmMotionQuery);
  const entries = new Map<HTMLElement, { inset: number; timed: boolean; stop?: () => void }>();
  const pending = new Set<HTMLElement>();

  function reveal(element: HTMLElement) {
    if (!pending.delete(element)) return;
    entries.get(element)?.stop?.();
    element.dataset.scrollState = 'shown';
  }

  function connect() {
    for (const element of pending) {
      const entry = entries.get(element)!;
      entry.stop?.();
      if (element.hasAttribute('data-scroll-cued')) reveal(element);
      else if (!(entry.timed && motion?.matches && !film?.hasAttribute('data-scroll-cue-fallback'))) {
        const inset = Math.min(entry.inset, Math.round(innerHeight * .13 / 12) * 12);
        entry.stop = observeNearViewport(element, () => reveal(element), `0px 0px -${inset}px`);
      }
    }
  }

  function onFocus(event: FocusEvent) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    for (const element of pending) {
      if (element.contains(target)) reveal(element);
    }
  }

  function onCue(event: Event) {
    if (event.target instanceof HTMLElement) reveal(event.target);
  }

  for (const { kind, inset, selectors } of entrances) {
    for (const element of section.querySelectorAll<HTMLElement>(selectors.join(','))) {
      if (entries.has(element) || element.contains(document.activeElement)) continue;
      const timed = Boolean(film && reachesFilmCue(element));
      element.dataset.scrollEnter = kind;
      element.dataset.scrollState = 'waiting';
      pending.add(element);
      entries.set(element, { inset, timed });
      if (timed) element.addEventListener(scrollCueEvent, onCue);
    }
  }

  connect();
  section.addEventListener('focusin', onFocus);
  film?.addEventListener(scrollCueFallbackEvent, connect);
  motion?.addEventListener('change', connect);
  return () => {
    section.removeEventListener('focusin', onFocus);
    film?.removeEventListener(scrollCueFallbackEvent, connect);
    motion?.removeEventListener('change', connect);
    for (const [element, entry] of entries) {
      entry.stop?.();
      if (entry.timed) element.removeEventListener(scrollCueEvent, onCue);
      delete element.dataset.scrollState;
      delete element.dataset.scrollEnter;
    }
  };
}
