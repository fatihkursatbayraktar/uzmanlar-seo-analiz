import { cn } from '@/lib/utils';

interface ScoreBarProps {
  value: number;
  max?: number;
  className?: string;
  thresholds?: { good: number; ok: number };
}

export function ScoreBar({
  value,
  max = 100,
  className,
  thresholds = { good: 90, ok: 50 },
}: ScoreBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  const color =
    value >= thresholds.good ? 'bg-success' : value >= thresholds.ok ? 'bg-warn' : 'bg-danger';
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex-1 h-1.5 rounded-full bg-white/8 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="font-mono text-xs nums-tabular text-bone-200 min-w-[36px] text-right">
        {value}
      </span>
    </div>
  );
}
