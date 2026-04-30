import { useCountUp } from '@/hooks/use-count-up';
import { cn } from '@/lib/utils';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix,
  suffix,
  duration = 1500,
  className,
  format,
}: AnimatedNumberProps) {
  const { value: v, ref } = useCountUp(value, duration, decimals);
  const display = format
    ? format(v)
    : v.toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={cn('nums-tabular tabular-nums', className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
