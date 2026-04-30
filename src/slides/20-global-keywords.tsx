import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { KeywordScatterChart } from '@/components/charts/keyword-scatter';
import { loadKeywords, type KeywordsData } from '@/lib/data';
import type { SlideCtx } from './types';

const reachable = [
  { kw: 'Turkey crane manufacturer', vol: '480/ay', kd: 22 },
  { kw: 'knuckle boom crane Turkey', vol: '140/ay', kd: 16 },
  { kw: 'Turkish aerial platform exporter', vol: '90/ay', kd: 14 },
];

const longtail = [
  { kw: 'ISO 9001 CE certified aerial platform', vol: '70/ay', kd: 9 },
  { kw: 'TS EN 280 truck mounted lift', vol: '50/ay', kd: 7 },
  { kw: 'Strenx steel crane Turkey', vol: '40/ay', kd: 8 },
  { kw: 'self-propelled telescopic platform mfg', vol: '70/ay', kd: 9 },
];

export function GlobalKeywordsSlide({ ctx }: { ctx: SlideCtx }) {
  const [kw, setKw] = useState<KeywordsData | null>(null);
  useEffect(() => {
    loadKeywords().then(setKw);
  }, []);

  const allKeywords = kw ? [
    ...kw.english_export.primary_money_keywords,
    ...kw.english_export.long_tail_opportunities,
  ] : [];

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Global · Anahtar Kelime Gap</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-5xl text-balance">
            "Turkish aerial platform exporter".{' '}
            <em className="not-italic text-bone-500">Düşük zorluk, yüksek niyet.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <Reveal delay={0.25} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-4 h-[440px]">
              {kw ? <KeywordScatterChart keywords={allKeywords} showRank={false} /> : null}
            </div>
          </Reveal>

          <Reveal delay={0.4} className="lg:col-span-2">
            <div className="space-y-5">
              <div>
                <p className="font-mono text-2xs tracking-widest uppercase text-success mb-3">
                  Türk Avantajı · Erişilebilir
                </p>
                <ul className="space-y-2">
                  {reachable.map((r, i) => (
                    <li key={i} className="border-t border-white/8 pt-2 first:border-t-0 first:pt-0">
                      <span className="block text-sm text-bone-100">{r.kw}</span>
                      <span className="font-mono text-2xs text-bone-500">
                        {r.vol} · KD {r.kd}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-3">
                  Long-Tail Altın Madeni
                </p>
                <ul className="space-y-2">
                  {longtail.map((r, i) => (
                    <li key={i} className="border-t border-white/8 pt-2 first:border-t-0 first:pt-0">
                      <span className="block text-sm text-bone-100">{r.kw}</span>
                      <span className="font-mono text-2xs text-bone-500">
                        {r.vol} · KD {r.kd}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.6}>
          <p className="mt-6 font-mono text-2xs tracking-wider text-bone-500">
            Almanca, Rusça, Arapça, İspanyolca, Fransızca için ek 80+ kelime havuzu (keywords.json)
          </p>
        </Reveal>
      </SlideBody>
      <SlideFooter left="İhracat hedef pazarları için 6 dilde anahtar kelime stratejisi" />
    </Slide>
  );
}
