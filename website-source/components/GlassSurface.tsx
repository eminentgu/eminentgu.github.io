import { Glass } from 'glisse';

export function GlassSurface({ clear = false }: { clear?: boolean }) {
  return <Glass className="surface-glass" variant={clear ? 'clear' : 'regular'} aria-hidden="true" />;
}
