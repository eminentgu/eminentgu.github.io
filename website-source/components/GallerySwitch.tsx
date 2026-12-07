import { Glass } from 'glisse';
import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

interface ChoiceProps {
  className?: string;
  items: { value: string; label: ReactNode }[];
  value: string;
  onValueChange: (value: string) => void;
  'aria-label': string;
  'aria-controls'?: string;
}

export function GallerySwitch({ className, items, value, onValueChange, 'aria-controls': controls, ...label }: ChoiceProps) {
  const root = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; dragged: boolean } | null>(null);
  const [preview, setPreview] = useState<string>();
  const visibleValue = preview ?? value;

  useLayoutEffect(() => {
    const track = root.current;
    if (!track) return;
    const measure = () => {
      const selected = Array.from(track.querySelectorAll('button')).find(button => button.value === visibleValue);
      if (!selected) return;
      track.style.setProperty('--lens-x', selected.offsetLeft + 'px');
      track.style.setProperty('--lens-y', selected.offsetTop + 'px');
      track.style.setProperty('--lens-width', selected.offsetWidth + 'px');
      track.style.setProperty('--lens-height', selected.offsetHeight + 'px');
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.querySelectorAll('button').forEach(button => observer.observe(button));
    return () => observer.disconnect();
  }, [visibleValue, items]);

  function choiceAt(event: PointerEvent<HTMLDivElement>) {
    const button = document.elementFromPoint(event.clientX, event.clientY)?.closest('button');
    return button?.parentElement === event.currentTarget ? button.value : undefined;
  }

  return <div ref={root} className={`choice-list ${className ?? ''}`} role="group" {...label}
    onPointerDown={event => {
      if (event.isPrimary && event.button === 0) {
        gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragged: false };
      }
    }}
    onPointerMove={event => {
      const start = gesture.current;
      if (!start || start.id !== event.pointerId) return;
      const dx = Math.abs(event.clientX - start.x);
      const dy = Math.abs(event.clientY - start.y);
      if (!start.dragged && dx > 7 && dx >= dy) {
        event.currentTarget.setPointerCapture(event.pointerId);
        start.dragged = true;
      }
      if (start.dragged) {
        const choice = choiceAt(event);
        if (choice) setPreview(choice);
      }
    }}
    onPointerUp={event => {
      const start = gesture.current;
      if (!start || start.id !== event.pointerId) return;
      gesture.current = null;
      if (start.dragged) {
        const choice = choiceAt(event) ?? preview;
        if (choice) onValueChange(choice);
        setPreview(undefined);
      }
    }}
    onPointerCancel={() => { gesture.current = null; setPreview(undefined); }}
    onPointerLeave={() => { if (!gesture.current?.dragged) gesture.current = null; }}>
    <Glass variant="clear" className="choice-track" aria-hidden="true" />
    <Glass variant="clear" className="choice-lens" aria-hidden="true" />
    {items.map(item => <button type="button" key={item.value} value={item.value} aria-pressed={item.value === value}
      aria-controls={controls} onClick={() => onValueChange(item.value)}>
      {item.label}
    </button>)}
  </div>;
}
