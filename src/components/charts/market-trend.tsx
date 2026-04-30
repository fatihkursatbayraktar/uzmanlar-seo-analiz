import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';

const data = [
  { y: '2022', v: 38.5 },
  { y: '2023', v: 40.2 },
  { y: '2024', v: 41.8 },
  { y: '2025', v: 43.0 },
  { y: '2026', v: 44.1 },
  { y: '2027', v: 45.2 },
  { y: '2028', v: 46.5 },
  { y: '2029', v: 47.8 },
  { y: '2030', v: 49.1 },
  { y: '2031', v: 50.4 },
  { y: '2032', v: 51.7 },
];

export function MarketTrendChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 16, right: 16, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="market-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartTheme.accent} stopOpacity={0.45} />
            <stop offset="100%" stopColor={chartTheme.accent} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={chartTheme.grid} vertical={false} />
        <XAxis dataKey="y" axisLine={false} tickLine={false} tick={chartFont} dy={8} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v) => `$${v}B`}
          dx={-4}
        />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(v: number) => [`$${v}B`, 'Pazar']}
        />
        <Area
          type="monotone"
          dataKey="v"
          stroke={chartTheme.accent}
          strokeWidth={2.5}
          fill="url(#market-grad)"
          dot={{ r: 3, fill: chartTheme.accent, strokeWidth: 0 }}
          activeDot={{ r: 6, fill: chartTheme.accent, strokeWidth: 4, stroke: chartTheme.ink }}
          isAnimationActive
          animationDuration={1500}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
