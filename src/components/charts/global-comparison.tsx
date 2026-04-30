import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Cell, Legend } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { CompetitorData } from '@/lib/data';

interface Props {
  data: CompetitorData;
}

export function GlobalComparisonChart({ data }: Props) {
  const rows = [...data.global]
    .sort((a, b) => b.dr - a.dr)
    .map((c) => ({
      name: c.name,
      dr: c.dr,
      traffic: c.organic_traffic / 1_000_000,
    }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={rows} margin={{ top: 12, right: 16, left: -10, bottom: 60 }}>
        <CartesianGrid stroke={chartTheme.grid} vertical={false} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ ...chartFont, fontSize: 10 }}
          interval={0}
          angle={-30}
          textAnchor="end"
          height={70}
        />
        <YAxis
          yAxisId="left"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          domain={[0, 90]}
          dx={-4}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v: number) => `${v}M`}
        />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(v: number, n: string) =>
            n === 'dr' ? [`${v}`, 'DR'] : [`${v.toFixed(2)}M`, 'Aylık Trafik']
          }
        />
        <Legend
          wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          iconType="square"
          formatter={(v) => (v === 'dr' ? 'Domain Rating' : 'Aylık Organik Trafik (M)')}
        />
        <Bar yAxisId="left" dataKey="dr" radius={[3, 3, 0, 0]} maxBarSize={36}>
          {rows.map((_r, i) => (
            <Cell key={i} fill={chartTheme.accent} fillOpacity={0.85 - i * 0.03} />
          ))}
        </Bar>
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="traffic"
          stroke={chartTheme.info}
          strokeWidth={2.5}
          dot={{ r: 3, fill: chartTheme.info, strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
