import { Glass } from 'glisse';
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { useLocale } from '../locale';

export function ProjectLoupe({ src }: { src: string }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const point = useRef({ x: 53, y: 50 });
  const label = t('Magnify photo', '放大照片');

  function move(x: number, y: number) {
    const el = surface.current;
    if (!el) return;
    const radius = (el.querySelector('.loupe-window')?.clientWidth ?? 0) / 2;
    const marginX = Math.min(50, (100 * radius) / el.clientWidth);
    const marginY = Math.min(50, (100 * radius) / el.clientHeight);
    point.current = {
      x: Math.max(marginX, Math.min(100 - marginX, x)),
      y: Math.max(marginY, Math.min(100 - marginY, y)),
    };
    el.style.setProperty('--lens-x', point.current.x + 'cqw');
    el.style.setProperty('--lens-y', point.current.y + 'cqh');
  }

  function pointAt(event: PointerEvent<HTMLDivElement>) {
    if (!open || event.target !== surface.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    move((100 * (event.clientX - rect.left)) / rect.width, (100 * (event.clientY - rect.top)) / rect.height);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) return;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-5, 0],
      ArrowRight: [5, 0],
      ArrowUp: [0, -5],
      ArrowDown: [0, 5],
    };
    if (event.key === 'Escape') setOpen(false);
    else if (delta[event.key]) {
      event.preventDefault();
      const [dx, dy] = delta[event.key];
      move(point.current.x + dx, point.current.y + dy);
    }
  }

  return (
    <div
      ref={surface}
      className="photo-inspector"
      data-open={open}
      style={{ '--lens-x': '53cqw', '--lens-y': '50cqh' } as CSSProperties}
      onPointerDown={pointAt}
      onPointerMove={pointAt}
    >
      {open && (
        <div aria-hidden="true" className="loupe-window">
          <img src={src} alt="" draggable={false} />
          <Glass variant="clear" className="loupe-lens-rim" aria-hidden="true" />
        </div>
      )}
      <div className="loupe-controls">
        <Glass variant="clear" className="loupe-btn-glass" aria-hidden="true" />
        <button
          type="button"
          className="loupe-toggle"
          aria-label={label}
          aria-pressed={open}
          title={label}
          onClick={() => setOpen(!open)}
          onKeyDown={handleKey}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="10" cy="10" r="6.5" />
            <path d="m15 15 5.5 5.5M7.5 10h5" />
            {!open && <path d="M10 7.5v5" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
