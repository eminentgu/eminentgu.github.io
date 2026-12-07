import { SegmentedControl } from 'glisse';
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface ChoiceProps {
  className?: string;
  items: { value: string; label: ReactNode }[];
  value: string;
  onValueChange: (value: string) => void;
  'aria-label': string;
  'aria-controls'?: string;
}

export function GallerySwitch({ className, items, value, onValueChange, 'aria-controls': controls, 'aria-label': label }: ChoiceProps) {
  const track = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(items.length || 1);

  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => {
      const minWidth = Number.parseFloat(getComputedStyle(element).getPropertyValue('--segment-min'));
      setColumns(Math.max(1, Math.min(items.length, Math.floor(element.clientWidth / (minWidth || 100)))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [items.length]);

  const rowCount = Math.max(1, Math.ceil(items.length / columns));
  const perRow = Math.ceil(items.length / rowCount);
  const rows = Array.from({ length: Math.ceil(items.length / perRow) }, (_, row) =>
    items.slice(row * perRow, (row + 1) * perRow));
  return <div ref={track} className={`choice-list ${className ?? ''}`} role="group" aria-label={label}>
    {rows.map((row, index) => <SegmentedControl key={row[0].value} size="lg" className="choice-row"
      style={{ '--segment-count': row.length } as CSSProperties}
      items={row} value={row.some(item => item.value === value) ? value : null}
      onValueChange={onValueChange} aria-controls={controls}
      aria-label={rows.length === 1 ? label : `${label} (${index + 1}/${rows.length})`} />)}
  </div>;
}
