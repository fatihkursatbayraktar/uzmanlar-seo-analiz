import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { LighthouseBarsChart } from '@/components/charts/lighthouse-bars';
import { GlassCard } from '@/components/primitives/glass-card';
import type { SlideCtx } from './types';

const cwv = [
  { label: 'LCP', value: '4.1s', target: '< 2.5s', status: 'Kötü', tone: 'text-danger' },
  { label: 'CLS', value: '0.18', target: '< 0.10', status: 'Orta', tone: 'text-warn' },
  { label: 'INP', value: '380ms', target: '< 200ms', status: 'Orta', tone: 'text-warn' },
  { label: 'Mobile', value: 'OK', target: 'Mobile-first', status: 'Uyumlu', tone: 'text-success' },
];

export function LighthouseSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Teşhis · Lighthouse</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-5xl md:text-6xl font-bold tracking-display max-w-4xl text-balance">
            Performans <em className="not-italic text-danger">48/100</em>.
            <br />
            <span className="text-bone-500">Google bu sayfayı yavaş kabul ediyor.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          <Reveal delay={0.25}>
            <GlassCard variant="elevated" className="h-[420px] p-6">
              <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-4">
                Lighthouse Skorları · Mobile
              </p>
              <div className="h-[340px]">
                <LighthouseBarsChart />
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.4}>
            <div>
              <p className="text-base text-bone-400 leading-relaxed mb-6">
                Lighthouse 0-100 ölçeğinde dört temel boyutu ölçer.{' '}
                <span className="text-bone-100">50 altı kırmızı, 50-89 sarı, 90+ yeşil.</span>{' '}
                Performans skoru organik sıralamayı doğrudan etkiler — Core Web Vitals sıralama
                faktörüdür.
              </p>
              <div className="grid grid-cols-2 gap-px bg-white/8 rounded-2xl overflow-hidden">
                {cwv.map((m) => (
                  <div key={m.label} className="bg-ink-900 p-5">
                    <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">
                      {m.label}
                    </span>
                    <div className={`mt-2 text-3xl font-bold tracking-tight ${m.tone}`}>{m.value}</div>
                    <span className="text-xs text-bone-500 font-mono mt-1 block">
                      Hedef {m.target}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-5 rounded-xl border border-accent/30 bg-accent/5">
                <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">
                  Sonuç
                </p>
                <p className="text-sm text-bone-200 leading-relaxed">
                  İlk 30 günde optimize edilmesi gereken birinci öncelik.{' '}
                  <span className="text-bone-100 font-medium">
                    Tek başına bu, %20-30 organik trafik artışı sağlayabilir.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="Ölçüm: PageSpeed Insights · Lighthouse 12.x · Moto G Power simülasyonu" />
    </Slide>
  );
}
