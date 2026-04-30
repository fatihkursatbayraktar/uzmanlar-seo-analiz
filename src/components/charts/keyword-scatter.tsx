import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ZAxis, Cell } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { Keyword } from '@/lib/data';

interface Props {
  keywords: Keyword[];
  showRank?: boolean;
}

export function KeywordScatterChart({ keywords, showRank = true }: Props) {
  const points = keywords.map((k) => {
    let tone = chartTheme.danger;
    if (showRank && typeof k.uzmanlar_rank === 'number') {
      if (k.uzmanlar_rank <= 10) tone = chartTheme.success;
      else if (k.uzmanlar_rank <= 30) tone = chartTheme.warn;
    } else if (k.opportunity === 'very_high') tone = chartTheme.success;
    else if (k.opportunity === 'high') tone = chartTheme.warn;
    else if (k.opportunity) tone = chartTheme.info;

    return {
      x: k.kd,
      y: k.vol,
      z: Math.max(80, Math.min(450, k.vol / 10)),
      kw: k.kw,
      rank: k.uzmanlar_rank ?? '—',
      opp: k.opportunity ?? '—',
      tone,
    };
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 16, right: 16, left: 8, bottom: 16 }}>
        <CartesianGrid stroke={chartTheme.grid} />
        <XAxis
          type="number"
          dataKey="x"
          name="KD"
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          domain={[0, 50]}
          label={{
            value: 'Anahtar Kelime Zorluğu (KD)',
            position: 'insideBottom',
            offset: -8,
            style: { fontFamily: 'JetBrains Mono', fontSize: 10, fill: chartTheme.bone500, textTransform: 'uppercase', letterSpacing: 2 },
          }}
        />
        <YAxis
          type="number"
          dataKey="y"
          name="Hacim"
          scale="log"
          domain={[10, 10000]}
          axisLine={false}
          tickLine={false}
          tick={chartFont}
          tickFormatter={(v) => (v >= 1000 ? `${v / 1000}K` : `${v}`)}
        />
        <ZAxis type="number" dataKey="z" range={[40, 500]} />
        <Tooltip
          {...chartTooltipStyle}
          formatter={(_, _name, p) => {
            const r = p.payload;
            return [`${r.y.toLocaleString('tr-TR')} / KD ${r.x}`, r.kw];
          }}
          labelFormatter={() => ''}
        />
        <Scatter data={points} isAnimationActive animationDuration={1100}>
          {points.map((p, i) => (
            <Cell key={i} fill={p.tone} fillOpacity={0.85} stroke={chartTheme.ink} strokeWidth={1.5} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
