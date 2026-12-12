import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

function centerSlide(rail: HTMLDivElement, slide: HTMLElement, behavior: ScrollBehavior = 'instant') {
  rail.scrollTo({ left: slide.offsetLeft + (slide.offsetWidth - rail.clientWidth) / 2, behavior });
}

export function useCardTrack(trackKey: string, imageKey: string, onSelect: (id: string) => void) {
  const track = useRef<HTMLDivElement>(null);
  const requestedSlide = useRef<HTMLElement | null>(null);
  const scrollTimer = useRef(0);
  const [readyImages, setReadyImages] = useState('');

  const centerCurrent = useCallback(() => {
    window.clearTimeout(scrollTimer.current);
    requestedSlide.current = null;
    const rail = track.current;
    const slide = rail?.querySelector<HTMLElement>('[data-current]');
    if (rail && slide) centerSlide(rail, slide);
  }, []);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    let current = true;
    const images = Array.from(rail.querySelectorAll<HTMLImageElement>('img[data-rail-image]'));
    Promise.allSettled(images.map(image => image.decode())).then(() => {
      if (current) setReadyImages(imageKey);
    });
    return () => { current = false; };
  }, [imageKey]);

  useLayoutEffect(() => {
    const rail = track.current;
    if (!rail) return;
    // Touch and trackpads use native scrolling. Mouse drags snap on release.
    let drag: { id: number; x: number; left: number; index: number } | undefined;
    const startDrag = (event: PointerEvent) => {
      requestedSlide.current = null;
      if (event.pointerType !== 'mouse' || event.button !== 0 || rail.children.length < 2) return;
      if ((event.target as Element).closest('a,button,input,summary,p,dd,dt,.choice-list,.photo-inspector[data-open="true"]')) return;
      const index = Array.from(rail.children).findIndex(slide => slide.hasAttribute('data-current'));
      if (index < 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: rail.scrollLeft, index };
      rail.setPointerCapture(event.pointerId);
    };
    const updateDrag = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = drag.x - event.clientX;
      if (!rail.hasAttribute('data-dragging') && Math.abs(dx) < 6) return;
      rail.dataset.dragging = '';
      rail.scrollLeft = drag.left + dx;
    };
    const endDrag = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { x, index } = drag;
      drag = undefined;
      if (!rail.hasAttribute('data-dragging')) return;
      const dx = x - event.clientX;
      const step = event.type === 'pointerup' && Math.abs(dx) > Math.min(90, rail.clientWidth * .12) ? Math.sign(dx) : 0;
      const target = rail.children[index + step] as HTMLElement;
      requestedSlide.current = target;
      delete rail.dataset.dragging;
      centerSlide(rail, target, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
    };
    const settle = () => {
      if (drag) return;
      const slides = Array.from(rail.children) as HTMLElement[];
      if (slides.length < 2) return;
      const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
      let index = 0;
      let nearest = Infinity;
      for (const [i, slide] of slides.entries()) {
        const rect = slide.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance >= nearest) continue;
        nearest = distance;
        index = i;
      }
      // A canceled smooth scroll can emit scrollend during a newer selection.
      if (requestedSlide.current) {
        if (slides[index] !== requestedSlide.current || nearest > 2) return;
        requestedSlide.current = null;
      }
      // Rebase a wraparound preview to its equivalent position among the real slides.
      if (index === 0 || index === slides.length - 1) {
        centerSlide(rail, slides[index === 0 ? slides.length - 2 : 1]);
      }
      const id = slides[index].dataset.slide;
      if (id && rail.querySelector<HTMLElement>('[data-current]')?.dataset.slide !== id) onSelect(id);
    };
    const onScroll = () => {
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(settle, 140);
    };
    const onScrollEnd = () => {
      settle();
    };
    const interruptSelection = () => { requestedSlide.current = null; };
    centerCurrent();
    let width = rail.clientWidth;
    const observer = new ResizeObserver(() => {
      if (rail.clientWidth === width) return;
      width = rail.clientWidth;
      centerCurrent();
    });
    observer.observe(rail);
    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('scrollend', onScrollEnd);
    rail.addEventListener('pointerdown', startDrag);
    rail.addEventListener('pointermove', updateDrag);
    rail.addEventListener('pointerup', endDrag);
    rail.addEventListener('lostpointercapture', endDrag);
    rail.addEventListener('wheel', interruptSelection, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('scrollend', onScrollEnd);
      rail.removeEventListener('pointerdown', startDrag);
      rail.removeEventListener('pointermove', updateDrag);
      rail.removeEventListener('pointerup', endDrag);
      rail.removeEventListener('lostpointercapture', endDrag);
      rail.removeEventListener('wheel', interruptSelection);
      window.clearTimeout(scrollTimer.current);
    };
  }, [trackKey, onSelect, centerCurrent]);

  function moveTo(index: number, animate: boolean) {
    const rail = track.current;
    const slide = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !slide) return false;
    window.clearTimeout(scrollTimer.current);
    // Animate across the boundary using the neighboring clone.
    const last = rail.children.length - 2;
    const current = rail.querySelector('[data-current]');
    const wrap = last > 2 && index === last && current === rail.children[1] ? 0
      : last > 2 && index === 1 && current === rail.children[last] ? last + 1 : index;
    const target = rail.children[wrap] as HTMLElement;
    requestedSlide.current = target;
    const smooth = (animate || wrap !== index) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    centerSlide(rail, target, smooth ? 'smooth' : 'instant');
    return true;
  }

  return { track, imagesReady: readyImages === imageKey, moveTo, centerCurrent };
}
