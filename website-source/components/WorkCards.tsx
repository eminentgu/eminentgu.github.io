import { useLayoutEffect, useRef, useState } from 'react';
import type { WorkEntry } from '../workEntries';

interface Props {
  entries: readonly WorkEntry[];
  active: string;
  select: (id: string) => void;
}

export function WorkCards({ entries, active, select }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const [limits, setLimits] = useState({ start: true, end: false });

  function updateLimits() {
    const el = rail.current;
    if (el) setLimits({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }

  useLayoutEffect(() => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (card) {
      const left = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
      if (left < el.scrollLeft || left + card.offsetWidth > el.scrollLeft + el.clientWidth) {
        el.scrollLeft += card.getBoundingClientRect().left - el.getBoundingClientRect().left - 5;
      }
    }
    updateLimits();
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(updateLimits) : null;
    resize?.observe(el);
    return () => resize?.disconnect();
  }, [active, entries.length]);

  function page(direction: number) {
    const el = rail.current;
    if (!el) return;
    const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    el.scrollBy({ left: direction * el.clientWidth * .84, behavior: smooth ? 'smooth' : 'auto' });
  }

  return <div className="work-shelf">
    <div className="shelf-arrows" aria-label="Browse cards">
      <button type="button" aria-label="Previous cards" disabled={limits.start} onClick={() => page(-1)}>←</button>
      <button type="button" aria-label="Next cards" disabled={limits.end} onClick={() => page(1)}>→</button>
    </div>
    <div className="catalog-index" ref={rail} onScroll={updateLimits} aria-label="Matching records">
      {entries.map(e => {
        const [name, subtitle] = e.title.split(' · ');
        return <button type="button" key={e.id} className="index-card" aria-pressed={e.id === active} aria-controls="record-detail" onClick={() => select(e.id)}>
          <span className={'card-print' + (e.thumbnail ? ' logo-print' : '')}>
            {e.thumbnail || e.image ? <img src={e.thumbnail || e.image} alt="" loading="lazy" /> : <span className="type-print" aria-hidden="true">{name}</span>}
            <span className="selection-mark" aria-hidden="true">✓</span>
          </span>
          <span className="card-text"><small>{e.meta}</small><strong>{name}</strong><span className="record-subtitle">{subtitle}</span></span>
        </button>;
      })}
    </div>
  </div>;
}
