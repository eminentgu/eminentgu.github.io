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
    const settle = () => {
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
    rail.addEventListener('pointerdown', interruptSelection, { passive: true });
    rail.addEventListener('wheel', interruptSelection, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('scrollend', onScrollEnd);
      rail.removeEventListener('pointerdown', interruptSelection);
      rail.removeEventListener('wheel', interruptSelection);
      window.clearTimeout(scrollTimer.current);
    };
  }, [trackKey, onSelect, centerCurrent]);

  function moveTo(index: number, animate: boolean) {
    const rail = track.current;
    const slide = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !slide) return false;
    window.clearTimeout(scrollTimer.current);
    requestedSlide.current = slide;
    const smooth = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    centerSlide(rail, slide, smooth ? 'smooth' : 'instant');
    return true;
  }

  return { track, imagesReady: readyImages === imageKey, moveTo, centerCurrent };
}
