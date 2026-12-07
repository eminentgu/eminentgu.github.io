import { useRef, type TouchEvent } from 'react';

export function useCardSwipe(enabled: boolean, onSwipe: (direction: -1 | 1) => void) {
  const origin = useRef<{ x: number; y: number } | null>(null);
  function offset(point: { clientX: number; clientY: number }) {
    const start = origin.current;
    if (!start) return 0;
    const dx = point.clientX - start.x;
    return Math.abs(dx) > 1.6 * Math.abs(point.clientY - start.y) ? dx : 0;
  }
  function reset(event: TouchEvent<HTMLElement>) {
    origin.current = null;
    event.currentTarget.style.removeProperty('--card-drag');
  }
  return {
    onTouchStart(event: TouchEvent<HTMLElement>) {
      if (!enabled || event.touches.length !== 1 || (event.target as Element).closest('a,button,[data-open="true"]')) {
        reset(event);
        return;
      }
      const { clientX: x, clientY: y } = event.touches[0];
      origin.current = { x, y };
    },
    onTouchMove(event: TouchEvent<HTMLElement>) {
      if (!origin.current || event.touches.length !== 1) return;
      const dx = offset(event.touches[0]);
      event.currentTarget.style.setProperty('--card-drag', Math.max(-30, Math.min(30, dx * .35)) + 'px');
    },
    onTouchCancel: reset,
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      const dx = offset(event.changedTouches[0]);
      reset(event);
      if (Math.abs(dx) > 55 && !event.touches.length && !window.getSelection()?.toString()) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}
