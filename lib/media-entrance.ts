import { observeNearViewport } from './observe-near-viewport';

const rows = new WeakMap<HTMLElement, Map<Element, number>>();
const itemSelector = 'img[data-scroll-image]:not([data-image-buffer])';

function offsetWithinRow(sequence: HTMLElement, image: Element) {
  let offsets = rows.get(sequence);
  if (!offsets) {
    offsets = new Map();
    const previous: { top: number; left: number; checkpoint: number }[] = [];
    const step = Math.min(128, Math.max(76, innerHeight * .13));
    for (const item of sequence.querySelectorAll(itemSelector)) {
      if (item.closest('[data-image-sequence]') !== sequence) continue;
      const { top, left, width, height } = item.getBoundingClientRect();
      if (!width || !height) continue;
      let checkpoint = top;
      for (const earlier of previous) {
        if (earlier.left < left - 2 && Math.abs(earlier.top - top) < Math.min(100, height * .5)) {
          checkpoint = Math.max(checkpoint, earlier.checkpoint + step);
        }
      }
      offsets.set(item, Math.round((checkpoint - top) / 12) * 12);
      previous.push({ top, left, checkpoint });
    }
    rows.set(sequence, offsets);
    queueMicrotask(() => rows.delete(sequence));
  }
  return offsets.get(image) ?? 0;
}

export function observeImageEntrance(image: HTMLImageElement, approach: () => void, enter: (instant: boolean) => void) {
  const sequence = image.closest<HTMLElement>('[data-image-sequence]');
  const horizontal = sequence?.dataset.imageSequence === 'horizontal';
  const offset = sequence && !horizontal ? offsetWithinRow(sequence, image) : 0;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const dataSaver = connection?.saveData || connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g';
  const anticipation = dataSaver ? 0 : Math.round(Math.min(84, innerHeight * .095) / 12) * 12;
  const stopApproach = observeNearViewport(image, approach,
    horizontal ? '0px' : `0px 0px ${anticipation - offset}px`, horizontal ? .28 : 0);
  const stopEnter = observeNearViewport(image, () => {
    const bounds = image.getBoundingClientRect();
    const viewportBottom = innerHeight - 18 - offset;
    // A jump across multiple checkpoints settles the frames already passed.
    // Only the frame nearest the current checkpoint needs an entrance.
    const instant = horizontal && sequence
      ? Math.min(sequence.getBoundingClientRect().right, innerWidth) - bounds.left > bounds.width * .84
      : viewportBottom - bounds.top > 64;
    enter(instant);
  },
    horizontal ? '0px' : `0px 0px ${-18 - offset}px`, horizontal ? .52 : 0);
  return () => { stopApproach?.(); stopEnter?.(); };
}
