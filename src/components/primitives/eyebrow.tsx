import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Eyebrow({ children, className, accent }: { children: ReactNode; className?: string; accent?: boolean }) {
  return (
    <p
      className={cn(
        'font-mono text-eyebrow uppercase font-medium',
        accent ? 'text-accent' : 'text-bone-500',
        className
      )}
    >
      {children}
    </p>
  );
}
