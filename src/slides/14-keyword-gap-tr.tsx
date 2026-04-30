import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { KeywordScatterChart } from '@/components/charts/keyword-scatter';
import { loadKeywords, type KeywordsData } from '@/lib/data';
import type { SlideCtx } from './types';

const wins = [
  { kw: 'araç üstü sepetli platform', vol: '1.400/ay', kd: 18, current: '12.', target: '3.' },
  { kw: 'teleskopik sepetli platform', vol: '880/ay', kd: 16, current: '8.', target: '1.' },
  { kw: 'hidrolik makaslı platform', vol: '720/ay', kd: 14, current: '22.', target: '5.' },
  { kw: 'araç üstü platform', vol: '1.100/ay', kd: 19, current: '14.', target: '3.' },
];

export function KeywordGapTrSlide({ ctx }: { ctx: SlideCtx }) {
  const [kw, setKw] = useState<KeywordsData | null>(null);
  useEffect(() => {
    loadKeywords().then(setKw);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · Anahtar Kelime Gap</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            15 ana para kelimesi.{' '}
            <em className="not-italic text-bone-500">Daire büyüklüğü = aylık hacim.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <Reveal delay={0.25} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-4 h-[420px]">
              {kw ? <KeywordScatterChart keywords={kw.turkish.primary_money_keywords} /> : null}
            </div>
            <div className="mt-3 flex items-center gap-4 font-mono text-2xs tracking-wider uppercase">
              <span className="flex items-center gap-2 text-success"><span className="w-2 h-2 rounded-full bg-success" /> Top 10</span>
              <span className="flex items-center gap-2 text-warn"><span className="w-2 h-2 rounded-full bg-warn" /> 10-30</span>
              <span className="flex items-center gap-2 text-danger"><span className="w-2 h-2 rounded-full bg-danger" /> 30+ veya yok</span>
            </div>
          </Reveal>

          <Reveal delay={0.4} className="lg:col-span-2">
            <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-4">
              Hızlı Kazanım Kelimeler
            </p>
            <div className="space-y-3">
              {wins.map((w, i) => (
                <div key={i} className="flex items-center justify-between border-t border-white/8 pt-3 first:border-t-0 first:pt-0">
                  <div className="min-w-0">
                    <span className="block text-sm text-bone-100 truncate">{w.kw}</span>
                    <span className="font-mono text-2xs text-bone-500">{w.vol} · KD {w.kd}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs shrink-0">
                    <span className="text-bone-500">{w.current}</span>
                    <span className="text-accent">→</span>
                    <span className="text-bone-100 font-medium">{w.target}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 p-4 rounded-xl border border-success/25 bg-success/[0.05]">
              <span className="font-mono text-2xs tracking-widest uppercase text-success block mb-1">
                Long-Tail Altın
              </span>
              <p className="text-xs text-bone-300 leading-relaxed">
                "TS EN 280 standartı" (140/ay, KD 6) · "iveco üzerine sepetli platform" (110/ay, KD 6) · "Strenx 700 çelik vinç" (90/ay, KD 8)
              </p>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="Toplam 50+ kelime havuzu · keywords.json'da tam liste" />
    </Slide>
  );
}
