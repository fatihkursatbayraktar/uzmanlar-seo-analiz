import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AnimatedNumber } from './animated-number';

interface KpiStatProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sub?: string;
  tone?: 'default' | 'accent' | 'success' | 'warn' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  format?: (n: number) => string;
}

const toneMap = {
  default: 'text-bone-100',
  accent: 'text-accent',
  success: 'text-success',
  warn: 'text-warn',
  danger: 'text-danger',
};

const sizeMap = {
  sm: 'text-3xl md:text-4xl',
  md: 'text-4xl md:text-5xl',
  lg: 'text-5xl md:text-6xl',
  xl: 'text-7xl md:text-8xl',
};

export function KpiStat({
  label,
  value,
  prefix,
  suffix,
  decimals,
  sub,
  tone = 'default',
  size = 'md',
  className,
  format,
}: KpiStatProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">{label}</span>
      <span className={cn('font-bold tracking-tighter', sizeMap[size], toneMap[tone])}>
        <AnimatedNumber
          value={value}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          format={format}
        />
      </span>
      {sub && <span className="text-sm text-bone-500 font-mono">{sub}</span>}
    </div>
  );
}

export function KpiStrip({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden">
      {children}
    </div>
  );
}

export function KpiStripItem({
  label,
  value,
  prefix,
  suffix,
  decimals,
  sub,
  tone = 'default',
  format,
}: KpiStatProps) {
  return (
    <div className="bg-ink-900 p-7 lg:p-8 flex flex-col gap-2">
      <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">{label}</span>
      <span className={cn('font-bold tracking-tight text-4xl lg:text-5xl', toneMap[tone])}>
        <AnimatedNumber
          value={value}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          format={format}
        />
      </span>
      {sub && <span className="text-xs text-bone-500 font-mono leading-relaxed">{sub}</span>}
    </div>
  );
}
