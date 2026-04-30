import { ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, Legend } from 'recharts';
import { chartTheme, chartFont, chartTooltipStyle } from './theme';
import type { CompetitorData } from '@/lib/data';

const palette = [chartTheme.info, chartTheme.purple, chartTheme.teal, chartTheme.accent];
const targetDomains = ['hidrokon.com', 'arnikon.com.tr', 'worldpower.com.tr', 'uzmanlarplatform.com'];

interface Props {
  data: CompetitorData;
}

export function CompetitorRadarChart({ data }: Props) {
  const all = [...data.local, data.client_self];

  const dims = ['DR', 'Trafik', 'Sayfa', 'Dil', 'Blog', 'Perf', 'Schema'] as const;
  const norm = (val: number, max: number) => Math.round((val / max) * 100);

  const points = dims.map((dim) => {
    const row: Record<string, string | number> = { dim };
    targetDomains.forEach((d) => {
      const c = all.find((x) => x.domain === d);
      if (!c) return;
      let v = 0;
      switch (dim) {
        case 'DR': v = norm(c.dr, 50); break;
        case 'Trafik': v = norm(Math.min(c.organic_traffic, 25000), 25000); break;
        case 'Sayfa': v = norm(Math.min(c.indexed_pages, 700), 700); break;
        case 'Dil': v = norm(c.languages, 8); break;
        case 'Blog': v = norm(Math.min(c.blog_active, 30), 30); break;
        case 'Perf': v = c.lighthouse_perf; break;
        case 'Schema': v = norm(c.schema_types.length, 6); break;
      }
      row[c.name] = v;
    });
    return row;
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={points} margin={{ top: 16, right: 30, left: 30, bottom: 16 }}>
        <PolarGrid stroke={chartTheme.grid} />
        <PolarAngleAxis dataKey="dim" tick={{ ...chartFont, fontSize: 11 }} />
        <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
        {targetDomains.map((d, i) => {
          const c = all.find((x) => x.domain === d);
          if (!c) return null;
          return (
            <Radar
              key={d}
              name={c.name}
              dataKey={c.name}
              stroke={palette[i]}
              fill={palette[i]}
              fillOpacity={0.12}
              strokeWidth={2}
              isAnimationActive
              animationDuration={1200}
            />
          );
        })}
        <Tooltip {...chartTooltipStyle} />
        <Legend
          wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', paddingTop: 12 }}
          iconType="square"
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
