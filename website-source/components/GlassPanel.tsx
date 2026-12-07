import { Glass } from 'glisse';
import type { ReactNode } from 'react';

// Glisse flattens controls inside another Glass. Keep the material behind
// its content so each title bar and selector can sample its own backdrop.
export function GlassPanel({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`glass-panel ${className}`}>
    <Glass variant="regular" aria-hidden="true" className="panel-material" />
    {children}
  </div>;
}
