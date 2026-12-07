import type { ReactNode } from 'react';

interface ChoiceProps {
  className?: string;
  items: { value: string; label: ReactNode }[];
  value: string;
  onValueChange: (value: string) => void;
  'aria-label': string;
  'aria-controls'?: string;
}

export function GallerySwitch({ className, items, value, onValueChange, 'aria-controls': controls, ...label }: ChoiceProps) {
  return <div className={`choice-list ${className ?? ''}`} role="group" {...label}>
    {items.map(item => <button type="button" key={item.value} aria-pressed={item.value === value}
      aria-controls={controls} onClick={() => onValueChange(item.value)}>
      {item.label}
    </button>)}
  </div>;
}
