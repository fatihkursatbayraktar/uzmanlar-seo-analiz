import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ZAxis, Cell } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { CompetitorData } from '@/lib/data';

const knuckleDomains = [
  'palfinger.com',
  'hiab.com',
  'fassi.com',
  'effer.com',
  'hmf.dk',
  'cormach.com',
  'atlas-gmbh.com',
  'furukawaunic.com',
  'hyva.com',
];

const palette = [
  chartTheme.accent,
  chartTheme.accent2,
  chartTheme.info,
  chartTheme.teal,
  chartTheme.success,
  chartTheme.purple,
  chartTheme.pink,
  chartTheme.warn,
  chartTheme.danger,
];

interface Props {
  data: CompetitorData;
}

export function KnuckleBubbleChart({ data }: Props) {
  const points = data.global
    .filter((c) => knuckleDomains.includes(c.domain))
    .map((c, i) => ({
      x: c.dr,
      y: c.organic_traffic,
      z: Math.max(180, c.languages * 110),
      name: c.name,
      langs: c.languages,
      tone: palette[i % palette.length],
    }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 16, right: 16, left: 8, bottom: 16 }}>
        <CartesianGrid stroke={chartTheme.grid} />
        <XAxis
          type="number"
          dataKey="x"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          domain={[35, 80]}
          label={{
            value: 'Domain Rating',
            position: 'insideBottom',
            offset: -8,
            style: { fontFamily: 'JetBrains Mono', fontSize: 10, fill: chartTheme.bone500, textTransform: 'uppercase', letterSpacing: 2 },
          }}
        />
        <YAxis
          type="number"
          dataKey="y"
          scale="log"
          domain={[10000, 1000000]}
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v) => (v >= 1000000 ? `${v / 1000000}M` : `${v / 1000}K`)}
        />
        <ZAxis type="number" dataKey="z" range={[80, 1500]} />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(_, _name, p) => {
            const r = p.payload;
            return [`DR ${r.x} · ${r.y.toLocaleString()} · ${r.langs} dil`, r.name];
          }}
          labelFormatter={() => ''}
        />
        <Scatter data={points} isAnimationActive animationDuration={1100}>
          {points.map((p, i) => (
            <Cell key={i} fill={p.tone} fillOpacity={0.78} stroke={chartTheme.ink} strokeWidth={1.5} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
