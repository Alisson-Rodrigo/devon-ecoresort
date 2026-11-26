type Observation = {
  observer: IntersectionObserver;
  pending: Map<Element, Set<() => void>>;
};
const observations = new Map<string, Observation>();

export function observeNearViewport(target: Element, load: () => void, rootMargin = '560px 0px', threshold = 0) {
  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }

  const key = `${rootMargin}/${threshold}`;
  let observation = observations.get(key);
  if (!observation) {
    const pending = new Map<Element, Set<() => void>>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < threshold) continue;
        const callbacks = pending.get(entry.target);
        pending.delete(entry.target);
        observer.unobserve(entry.target);
        callbacks?.forEach(start => start());
      }
      if (!pending.size && observations.get(key)?.observer === observer) observations.delete(key);
    }, { rootMargin, threshold });
    observation = { observer, pending };
    observations.set(key, observation);
  }
  const { observer, pending } = observation;

  let callbacks = pending.get(target);
  if (!callbacks) {
    callbacks = new Set();
    pending.set(target, callbacks);
    observer.observe(target);
  }
  callbacks.add(load);

  return () => {
    callbacks.delete(load);
    if (!callbacks.size && pending.get(target) === callbacks) {
      pending.delete(target);
      observer.unobserve(target);
      if (!pending.size && observations.get(key) === observation) observations.delete(key);
    }
  };
}
