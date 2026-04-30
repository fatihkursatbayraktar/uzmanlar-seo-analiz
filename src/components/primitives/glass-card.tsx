import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'accent' | 'subtle' | 'elevated';
}

export function GlassCard({ children, className, variant = 'default' }: GlassCardProps) {
  const variants = {
    default: 'bg-ink-900/60 border-white/8',
    accent: 'bg-ink-900/60 border-accent/30',
    subtle: 'bg-white/[0.02] border-white/5',
    elevated: 'bg-ink-800/80 border-white/10 shadow-apple',
  };
  return (
    <div
      className={cn(
        'rounded-2xl border backdrop-blur-xl p-7 lg:p-8',
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardLabelProps {
  number?: string;
  label?: string;
  tone?: 'default' | 'accent' | 'success' | 'warn' | 'danger';
}

export function CardLabel({ number, label, tone = 'accent' }: CardLabelProps) {
  const tones = {
    default: 'text-bone-500',
    accent: 'text-accent',
    success: 'text-success',
    warn: 'text-warn',
    danger: 'text-danger',
  };
  return (
    <div className={cn('flex items-center gap-3 mb-4', tones[tone])}>
      {number && (
        <span className="font-mono text-2xs tracking-widest font-medium nums-tabular">
          {number}
        </span>
      )}
      {label && (
        <span className="font-mono text-2xs tracking-widest uppercase font-medium">{label}</span>
      )}
    </div>
  );
}
