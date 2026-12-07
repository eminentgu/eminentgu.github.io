import { Glass } from 'glisse';
import type { ReactNode } from 'react';

// Glisse flattens controls inside another Glass. Keep the material behind
// its content so each title bar and selector can sample its own backdrop.
export function GlassPanel({ className, children, variant = 'regular' }: { className: string; children: ReactNode; variant?: 'regular' | 'clear' }) {
  return <div className={`glass-panel ${className}`}>
    <Glass variant={variant} aria-hidden="true" className="panel-material" />
    {children}
  </div>;
}
