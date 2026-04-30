import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';

const data = [
  { metric: 'Performans', value: 48 },
  { metric: 'SEO', value: 82 },
  { metric: 'Erişilebilirlik', value: 71 },
  { metric: 'Best Practices', value: 78 },
];

const colorFor = (v: number) => (v >= 90 ? chartTheme.success : v >= 50 ? chartTheme.warn : chartTheme.danger);

export function LighthouseBarsChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 30, right: 16, left: -10, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid stroke={chartTheme.grid} vertical={false} />
        <XAxis dataKey="metric" axisLine={false} tickLine={false} tick={chartFont} dy={8} />
        <YAxis axisLine={false} tickLine={false} tick={chartFont} domain={[0, 100]} dx={-4} />
        <Tooltip {...chartTooltipStyle} formatter={(v: number) => [`${v}/100`, 'Skor']} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={1200}>
          {data.map((d, i) => (
            <Cell key={i} fill={colorFor(d.value)} />
          ))}
          <LabelList
            dataKey="value"
            position="top"
            fill={chartTheme.bone}
            fontSize={14}
            fontWeight={600}
            offset={8}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
