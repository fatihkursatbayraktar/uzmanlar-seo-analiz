import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PillProps {
  children: ReactNode;
  tone?: 'default' | 'accent' | 'success' | 'warn' | 'danger' | 'info';
  className?: string;
  size?: 'sm' | 'md';
}

const tones = {
  default: 'bg-white/5 text-bone-300 border-white/8',
  accent: 'bg-accent/12 text-accent border-accent/30',
  success: 'bg-success/10 text-success border-success/25',
  warn: 'bg-warn/10 text-warn border-warn/25',
  danger: 'bg-danger/10 text-danger border-danger/25',
  info: 'bg-info/10 text-info border-info/25',
};

export function Pill({ children, tone = 'default', className, size = 'sm' }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-mono uppercase font-medium tracking-wider border rounded-full whitespace-nowrap',
        size === 'sm' ? 'text-2xs px-2.5 py-0.5' : 'text-xs px-3 py-1',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
