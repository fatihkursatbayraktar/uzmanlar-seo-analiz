import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Area, AreaChart, ComposedChart } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';

const data = [
  { m: '0', t: 1800, l: 12 },
  { m: '1', t: 2100, l: 15 },
  { m: '2', t: 2600, l: 19 },
  { m: '3', t: 3400, l: 26 },
  { m: '4', t: 4500, l: 35 },
  { m: '5', t: 6000, l: 47 },
  { m: '6', t: 8000, l: 64 },
  { m: '7', t: 10500, l: 84 },
  { m: '8', t: 13500, l: 108 },
  { m: '9', t: 17000, l: 138 },
  { m: '10', t: 20500, l: 168 },
  { m: '11', t: 24500, l: 200 },
  { m: '12', t: 29000, l: 234 },
];

export function ProjectionChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 16, right: 24, left: -10, bottom: 8 }}>
        <defs>
          <linearGradient id="proj-traffic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartTheme.accent} stopOpacity={0.4} />
            <stop offset="100%" stopColor={chartTheme.accent} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={chartTheme.grid} vertical={false} />
        <XAxis
          dataKey="m"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v) => `Ay ${v}`}
        />
        <YAxis
          yAxisId="left"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v: number) => (v >= 1000 ? `${v / 1000}K` : `${v}`)}
          dx={-4}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          dx={4}
        />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(v: number, n: string) =>
            n === 't' ? [v.toLocaleString('tr-TR'), 'Aylık Trafik'] : [`${v}`, 'Aylık Lead']
          }
          labelFormatter={(v) => `Ay ${v}`}
        />
        <Legend
          wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          iconType="square"
          formatter={(v) => (v === 't' ? 'Aylık Organik Trafik' : 'Aylık Lead')}
        />
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="t"
          stroke={chartTheme.accent}
          strokeWidth={2.5}
          fill="url(#proj-traffic)"
          isAnimationActive
          animationDuration={1500}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="l"
          stroke={chartTheme.success}
          strokeWidth={2}
          dot={{ r: 3, fill: chartTheme.success, strokeWidth: 0 }}
          isAnimationActive
          animationDuration={1500}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
