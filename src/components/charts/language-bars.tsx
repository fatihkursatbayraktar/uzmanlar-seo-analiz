import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { CompetitorData } from '@/lib/data';

interface Props {
  data: CompetitorData;
}

export function LanguageBarsChart({ data }: Props) {
  const rows = [...data.global, data.client_self]
    .sort((a, b) => b.languages - a.languages)
    .map((c) => ({
      name: c.name,
      langs: c.languages,
      isClient: c.domain === 'uzmanlarplatform.com',
    }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={rows} layout="vertical" margin={{ top: 6, right: 36, left: 28, bottom: 6 }}>
        <CartesianGrid stroke={chartTheme.grid} horizontal={false} />
        <XAxis
          type="number"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          domain={[0, 25]}
        />
        <YAxis
          type="category"
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ ...chartFont, fontSize: 11 }}
          width={140}
        />
        <Tooltip {...chartTooltipStyle} formatter={(v: number) => [`${v} dil`, 'Dil sayısı']} />
        <Bar dataKey="langs" radius={[0, 4, 4, 0]} maxBarSize={20}>
          {rows.map((r, i) => (
            <Cell key={i} fill={r.isClient ? chartTheme.accent : 'rgba(255,255,255,0.20)'} />
          ))}
          <LabelList dataKey="langs" position="right" fill={chartTheme.bone300} fontSize={11} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
