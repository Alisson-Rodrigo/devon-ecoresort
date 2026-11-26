type Viewport = { y: number; height: number; layout: boolean };
type Subscriber = (viewport: Viewport) => void;

const scrolling = new Set<Subscriber>();
const layouts = new Set<Subscriber>();
let frame = 0;
let layoutChanged = true;
let observer: ResizeObserver | undefined;

function flush() {
  frame = 0;
  const viewport: Viewport = { y: window.scrollY, height: window.innerHeight, layout: layoutChanged };
  layoutChanged = false;
  if (viewport.layout) layouts.forEach(update => update(viewport));
  scrolling.forEach(update => update(viewport));
}

function queue() {
  if (!frame) frame = requestAnimationFrame(flush);
}

function queueLayout() {
  layoutChanged = true;
  queue();
}

export function subscribeViewport(update: Subscriber, layoutOnly = false) {
  if (!scrolling.size && !layouts.size) {
    window.addEventListener('resize', queueLayout);
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(queueLayout);
      observer.observe(document.body);
    }
  }

  if (!layoutOnly && !scrolling.size) window.addEventListener('scroll', queue, { passive: true });

  const subscribers = layoutOnly ? layouts : scrolling;
  subscribers.add(update);
  queueLayout();

  return () => {
    subscribers.delete(update);
    if (!layoutOnly && !scrolling.size) window.removeEventListener('scroll', queue);
    if (scrolling.size || layouts.size) return;
    window.removeEventListener('resize', queueLayout);
    observer?.disconnect();
    observer = undefined;
    cancelAnimationFrame(frame);
    frame = 0;
  };
}
