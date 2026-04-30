import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Column<T> {
  key: keyof T | string;
  header: ReactNode;
  align?: 'left' | 'right' | 'center';
  render?: (row: T, idx: number) => ReactNode;
  className?: string;
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  highlightRow?: (row: T, idx: number) => boolean;
  className?: string;
  rowKey?: (row: T, idx: number) => string;
  size?: 'sm' | 'md';
}

export function DataTable<T>({
  columns,
  rows,
  highlightRow,
  className,
  rowKey,
  size = 'md',
}: DataTableProps<T>) {
  const padX = size === 'sm' ? 'px-3' : 'px-4';
  const padY = size === 'sm' ? 'py-2.5' : 'py-3.5';
  const fontSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className={cn('w-full overflow-hidden rounded-2xl border border-white/8 bg-ink-900/40', className)}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-white/8 bg-white/[0.02]">
            {columns.map((c, i) => (
              <th
                key={i}
                style={c.width ? { width: c.width } : undefined}
                className={cn(
                  'font-mono text-2xs tracking-widest uppercase font-medium text-bone-500',
                  padX,
                  padY,
                  c.align === 'right' && 'text-right',
                  c.align === 'center' && 'text-center',
                  c.align !== 'right' && c.align !== 'center' && 'text-left',
                  c.className
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const highlighted = highlightRow?.(row, i);
            return (
              <tr
                key={rowKey ? rowKey(row, i) : i}
                className={cn(
                  'border-b border-white/5 last:border-b-0 transition-colors',
                  highlighted ? 'bg-accent/8' : 'hover:bg-white/[0.02]'
                )}
              >
                {columns.map((c, j) => (
                  <td
                    key={j}
                    className={cn(
                      fontSize,
                      'text-bone-200',
                      padX,
                      padY,
                      c.align === 'right' && 'text-right nums-tabular font-medium text-bone-100',
                      c.align === 'center' && 'text-center',
                      c.align !== 'right' && c.align !== 'center' && 'text-left',
                      highlighted && 'text-bone-100 font-medium',
                      c.className
                    )}
                  >
                    {c.render
                      ? c.render(row, i)
                      : (() => {
                          const v = (row as Record<string, unknown>)[c.key as string];
                          return v as ReactNode;
                        })()}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
