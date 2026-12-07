import type { CSSProperties } from 'react';
import { SegmentedControl, type SegmentedControlProps } from 'glisse';

export function GallerySwitch({ className, items, ...props }: Omit<SegmentedControlProps, 'size'>) {
  const base = className ? `gallery-switch-base ${className}-base` : 'gallery-switch-base';
  return <div className={base} style={{ '--choice-count': items.length } as CSSProperties}>
    <SegmentedControl {...props} items={items} size="lg" className={`gallery-switch ${className ?? ''}`} />
  </div>;
}
