import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { GlobalComparisonChart } from '@/components/charts/global-comparison';
import { GlassCard } from '@/components/primitives/glass-card';
import { loadCompetitors, type CompetitorData } from '@/lib/data';
import type { SlideCtx } from './types';

const tiers = [
  { tone: 'border-accent/40 bg-accent/[0.06]', tier: 'Tier 01 · DR 65+', tag: 'Geçilemez (kısa vade)', firms: 'Liebherr 81 · Palfinger 73 · Hiab 68 · Tadano 67 · Manitowoc 65', plan: '5+ yıllık hedef.' },
  { tone: 'border-white/10 bg-ink-900/60', tier: 'Tier 02 · DR 50-65', tag: '24-36 ay yaklaşılabilir', firms: 'Genie 62 · Hyva 58 · Fassi 54 · Atlas 52', plan: 'İçerik+otorite stratejisiyle yaklaşılır.' },
  { tone: 'border-success/30 bg-success/[0.05]', tier: 'Tier 03 · DR 40-50', tag: 'Erişilebilir hedef', firms: 'Effer 49 · UNIC 47 · HMF 46 · Cormach 41', plan: '12-18 ay gerçekçi hedef.' },
];

export function GlobalComparisonSlide({ ctx }: { ctx: SlideCtx }) {
  const [data, setData] = useState<CompetitorData | null>(null);
  useEffect(() => {
    loadCompetitors().then(setData);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Global · Karşılaştırma</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            13 global firma. <em className="not-italic text-bone-500">3 tier referans.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 rounded-2xl border border-white/8 bg-ink-900/40 p-6 h-[420px]">
            {data ? <GlobalComparisonChart data={data} /> : null}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((t, i) => (
            <Reveal key={t.tier} delay={0.4 + i * 0.08}>
              <GlassCard className={`h-full border ${t.tone}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-2xs tracking-widest uppercase text-bone-100 font-medium">
                    {t.tier}
                  </span>
                </div>
                <span className="font-mono text-2xs text-bone-500 tracking-wider uppercase block mb-3">
                  {t.tag}
                </span>
                <p className="text-sm text-bone-300 mb-3">{t.firms}</p>
                <p className="text-xs text-bone-500 italic">{t.plan}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </SlideBody>
      <SlideFooter left="Global oyuncular için akıllı strateji şart · 12-18 ayda Tier 3'e ulaşılabilir" />
    </Slide>
  );
}
