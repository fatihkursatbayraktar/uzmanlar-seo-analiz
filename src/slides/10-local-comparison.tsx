import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { CompetitorBarsChart } from '@/components/charts/competitor-bars';
import { GlassCard } from '@/components/primitives/glass-card';
import { loadCompetitors, type CompetitorData } from '@/lib/data';
import type { SlideCtx } from './types';

export function LocalComparisonSlide({ ctx }: { ctx: SlideCtx }) {
  const [data, setData] = useState<CompetitorData | null>(null);
  useEffect(() => {
    loadCompetitors().then(setData);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · Karşılaştırma</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Türkiye 13 firma. <em className="not-italic text-bone-500">Uzmanlar Platform 9. sırada.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 rounded-2xl border border-white/8 bg-ink-900/40 p-6 h-[440px]">
            {data ? <CompetitorBarsChart data={data} /> : null}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Reveal delay={0.4}>
            <GlassCard variant="default">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-3">
                Lider Üçlü
              </span>
              <p className="text-sm text-bone-300 leading-relaxed">
                <span className="text-bone-100 font-medium">Arnikon DR 34 · Hidrokon DR 31 · Erkin DR 28.</span>{' '}
                Konya kümelenmesi + ihracat odaklı SEO + çok dilli site = öne taşıyan üçlü.
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.5}>
            <GlassCard variant="default">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-3">
                Orta Grup
              </span>
              <p className="text-sm text-bone-300 leading-relaxed">
                Güralp 27 · Visan 24 · Paksan 22 · MPG 19. Niş güçleri var ama dil ve içerik
                derinliği lider üçlünün gerisinde.
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.6}>
            <GlassCard variant="accent">
              <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-3">
                Uzmanlar Platform Konumu
              </span>
              <p className="text-sm text-bone-300 leading-relaxed">
                <span className="text-bone-100 font-medium">DR 12 ile 9. sırada.</span> Üretimde lider
                ama dijital varlıkta lider grubun çok altında. 12 ay hedef:{' '}
                <span className="text-accent font-medium">DR 30+, ilk 4'e girmek</span>.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="13 yerel firma · 12 metrik · Ahrefs Free + SimilarWeb + manuel" />
    </Slide>
  );
}
