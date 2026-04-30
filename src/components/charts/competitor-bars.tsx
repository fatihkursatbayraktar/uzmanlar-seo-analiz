import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Cell, Legend } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { CompetitorData } from '@/lib/data';

interface Props {
  data: CompetitorData;
}

export function CompetitorBarsChart({ data }: Props) {
  const all = [...data.local, data.client_self].sort((a, b) => b.dr - a.dr);
  const rows = all.map((c) => ({
    name: c.name,
    dr: c.dr,
    traffic: c.organic_traffic,
    isClient: c.domain === 'uzmanlarplatform.com',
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
          dx={-4}
          label={{ value: 'Domain Rating', angle: -90, position: 'insideLeft', style: { fontFamily: 'JetBrains Mono', fontSize: 10, fill: chartTheme.bone500, textTransform: 'uppercase', letterSpacing: 2 } }}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v: number) => (v >= 1000 ? `${v / 1000}K` : `${v}`)}
        />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(v: number, n: string) =>
            n === 'dr' ? [`${v}`, 'DR'] : [v.toLocaleString('tr-TR'), 'Trafik']
          }
        />
        <Legend
          wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          iconType="square"
          formatter={(v) => (v === 'dr' ? 'Domain Rating' : 'Aylık Organik Trafik')}
        />
        <Bar yAxisId="left" dataKey="dr" radius={[3, 3, 0, 0]} maxBarSize={32}>
          {rows.map((r, i) => (
            <Cell key={i} fill={r.isClient ? chartTheme.accent : 'rgba(255,255,255,0.18)'} />
          ))}
        </Bar>
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="traffic"
          stroke={chartTheme.accent2}
          strokeWidth={2.5}
          dot={{ r: 3, fill: chartTheme.accent2, strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
