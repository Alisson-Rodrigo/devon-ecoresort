'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

import { filmMotionQuery, scrollCueEvent, scrollCueFallbackEvent, sceneMotionQuery } from '../lib/scroll-cue';
import { observeImageEntrance } from '../lib/media-entrance';
import { subscribeViewport } from '../lib/viewport-motion';

type ScrollImageProps = {
  src: string;
  alt: string;
  className?: string;
  picture?: {
    className: string;
    media: string;
    mobileSrc: string;
    width: number;
    mobileWidth: number;
    height: number;
    cue?: 'scene';
  };
  onLoad?: () => void;
};

type Frame = { src: string; resource: string };

// Os arquivos WebP e SVG do acervo já são servidos diretamente.
/* eslint-disable @next/next/no-img-element */
export function ScrollImage({ src, alt, className, picture, onLoad }: ScrollImageProps) {
  const image = useRef<HTMLImageElement>(null);
  const [requested, setRequested] = useState(false);
  const [entrance, setEntrance] = useState<'animate' | 'instant'>();
  const visible = Boolean(entrance);
  const [frames, setFrames] = useState<{ current?: Frame; previous?: Frame }>({});
  const [failed, setFailed] = useState<string>();
  const classes = className ? `scroll-image ${className}` : 'scroll-image';

  useEffect(() => {
    const element = image.current;
    if (visible || !element) return;
    const cue = element.closest<HTMLElement>('[data-image-cue]');
    const cinema = cue?.closest('#cinema');
    const film = cue?.dataset.imageCue === 'film';
    const motion = cue && matchMedia(film ? filmMotionQuery : sceneMotionQuery);
    const sequence = element.closest('[data-image-sequence="vertical"]');
    const details = element.closest('details');
    const control = element.closest('button, .chalet, .comparison-grid > div, .plan-wrap');
    let stopObserving: (() => void) | undefined;

    function request() { setRequested(true); }
    function enter(instant: boolean) { request(); setEntrance(instant ? 'instant' : 'animate'); }
    const wake = () => enter(true);

    function observe() {
      stopObserving?.();
      if (cue?.hasAttribute('data-scroll-cued') || control?.contains(document.activeElement)) wake();
      else if (!(motion?.matches && cinema && !cinema.hasAttribute('data-scroll-cue-fallback')) && element) {
        stopObserving = observeImageEntrance(element, request, enter);
      }
    }

    cue?.addEventListener(scrollCueEvent, wake);
    cinema?.addEventListener(scrollCueFallbackEvent, observe);
    motion?.addEventListener('change', observe);
    const stopLayout = sequence ? subscribeViewport(observe, true) : undefined;
    details?.addEventListener('toggle', observe);
    control?.addEventListener('focusin', wake);
    observe();
    return () => {
      stopObserving?.();
      stopLayout?.();
      cue?.removeEventListener(scrollCueEvent, wake);
      cinema?.removeEventListener(scrollCueFallbackEvent, observe);
      motion?.removeEventListener('change', observe);
      details?.removeEventListener('toggle', observe);
      control?.removeEventListener('focusin', wake);
    };
  }, [visible]);

  const buffer = frames.current?.src === src ? frames.previous : frames.current;

  function imageLoaded(event: SyntheticEvent<HTMLImageElement>) {
    const element = event.currentTarget;
    const expected = [src, picture?.mobileSrc].some(path => path && new URL(path, document.baseURI).href === element.currentSrc);
    if (!expected || !element.naturalWidth) return;
    const resource = element.currentSrc;
    const retain = !picture && matchMedia(sceneMotionQuery).matches && !document.documentElement.hasAttribute('data-presentation');
    setFrames(({ current, previous }) => ({
      current: { src, resource },
      previous: retain && current?.src !== src ? current : previous,
    }));
    onLoad?.();
  }

  function renderImage(ready: boolean, fallback = false) {
    const content = <img key="current" ref={fallback ? undefined : image} src={ready ? src : undefined} alt={alt} className={classes} decoding="async"
      width={picture?.width} height={picture?.height} loading={fallback ? 'lazy' : undefined}
      data-scroll-image={fallback ? undefined : ''} data-image-loaded={!fallback && frames.current?.src === src ? '' : undefined}
      data-image-visible={!fallback && visible ? '' : undefined} data-image-error={!fallback && !frames.current && failed === src ? '' : undefined}
      data-image-instant={!fallback && entrance === 'instant' && !buffer ? '' : undefined}
      onLoad={fallback ? undefined : imageLoaded} onError={fallback ? undefined : () => setFailed(src)}
      onTransitionEnd={fallback ? undefined : event => {
        if (event.propertyName === 'opacity' && frames.previous && frames.current?.src === src) {
          setFrames({ current: frames.current });
        }
      }}/>;
    if (!picture) return content;
    return <picture className={picture.className} data-image-cue={picture.cue}>
      <source media={picture.media} srcSet={ready ? picture.mobileSrc : undefined} width={picture.mobileWidth} height={picture.height}/>
      {content}
    </picture>;
  }

  return <>
    {visible && !picture && buffer &&
      <img key="previous" className={classes} src={buffer.resource} alt="" aria-hidden="true" data-image-buffer=""/>}
    {renderImage(requested)}
    <noscript>{renderImage(true, true)}</noscript>
  </>;
}
