'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import { observeNearViewport } from '../lib/observe-near-viewport';
import { revealSection } from '../lib/reveal-section';
import { getSection, type SectionProps } from '../lib/section-content';
import { subscribeViewport } from '../lib/viewport-motion';
import type { SectionContentProps } from './section-content';

export function ProgressiveSection({ name, architecturalModel }: SectionContentProps) {
  const marker = useRef<HTMLDivElement>(null);
  const destination = useRef('');
  const [Content, setContent] = useState<ComponentType<SectionProps> | null>(null);
  const [status, setStatus] = useState<'waiting' | 'loading' | 'error'>('waiting');
  const [attempt, setAttempt] = useState(0);
  const { load, reserve, aliases } = getSection(name);

  useEffect(() => {
    const placeholder = marker.current;
    const section = placeholder?.closest<HTMLElement>('[id]');
    if (!placeholder || !section || Content) return;
    let cancelled = false;
    let started = false;
    let stopObserving: (() => void) | undefined;
    let stopInitialScroll: (() => void) | undefined;

    function start() {
      if (started || cancelled) return;
      started = true;
      stopObserving?.();
      stopInitialScroll?.();
      setStatus('loading');
      void load().then(({ default: Body }) => {
        if (!cancelled) setContent(() => Body);
      }, () => {
        if (!cancelled) setStatus('error');
      });
    }

    function followHash() {
      const id = location.hash.slice(1);
      if (id === section?.id) {
        destination.current = id;
        start();
        return;
      }
      if (!aliases?.includes(id)) return;
      destination.current = id;
      section?.scrollIntoView({ block: 'start', behavior: 'instant' });
      start();
    }

    function observe() {
      if (!started && placeholder) stopObserving = observeNearViewport(placeholder, start);
    }

    section.addEventListener('focusin', start);
    window.addEventListener('hashchange', followHash);
    followHash();
    if (attempt) start();
    if (scrollY > 0 || placeholder.getBoundingClientRect().top < innerHeight) observe();
    else stopInitialScroll = subscribeViewport(({ y }) => {
      if (y === 0) return;
      stopInitialScroll?.();
      observe();
    });

    return () => {
      cancelled = true;
      stopObserving?.();
      stopInitialScroll?.();
      section.removeEventListener('focusin', start);
      window.removeEventListener('hashchange', followHash);
    };
  }, [Content, aliases, attempt, load]);

  useLayoutEffect(() => {
    if (!Content) return;
    const section = marker.current?.closest<HTMLElement>('[id]');
    if (!section) return;
    section.dataset.sectionEnhanced = '';
    const stopReveal = revealSection(section);
    const cleanup = () => {
      stopReveal?.();
      delete section.dataset.sectionEnhanced;
    };
    section.dispatchEvent(new Event('devon:section-ready', { bubbles: true }));

    const id = destination.current;
    destination.current = '';
    if (!id || location.hash !== `#${id}`) return cleanup;
    const target = document.getElementById(id);
    if (!target) return cleanup;
    if (target === section && (section.getBoundingClientRect().top >= innerHeight || section.getBoundingClientRect().bottom <= 0)) return cleanup;
    if (target instanceof HTMLDetailsElement) target.open = true;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
    target.focus({ preventScroll: true });
    return cleanup;
  }, [Content]);

  if (Content) return <><Content architecturalModel={architecturalModel}/><div ref={marker} hidden/></>;

  const style = { '--section-desktop': `${reserve[0]}svh`, '--section-mobile': `${reserve[1]}svh` } as CSSProperties;
  return <div className="progressive-slot" ref={marker} style={style}>
    {status === 'loading' && <p role="status">Carregando seção…</p>}
    {status === 'error' && <button type="button" onClick={() => setAttempt(value => value + 1)}>Tentar carregar novamente</button>}
  </div>;
}
