import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { GlassCard, CardLabel } from '@/components/primitives/glass-card';
import { Reveal } from '@/components/primitives/reveal';
import type { SlideCtx } from './types';

const findings = [
  {
    label: 'Bulgu 01',
    tone: 'danger' as const,
    title: 'Rakipler 10 kat önde',
    body: (
      <>
        Hidrokon (DR 31) ve Arnikon (DR 34) gibi yerli rakipler{' '}
        <span className="text-bone-100 font-medium">6-7 dilli sitelerle</span>, gelişmiş schema yapısıyla
        ve aktif blog stratejisiyle organik aramada{' '}
        <span className="text-accent font-medium">10x daha fazla trafik</span> alıyor. uzmanlarplatform.com
        DR 12, aylık ~1.800 ziyaret ile geride.
      </>
    ),
  },
  {
    label: 'Bulgu 02',
    tone: 'warn' as const,
    title: 'Teknik altyapı zayıf',
    body: (
      <>
        Mevcut site PageSpeed mobil performans{' '}
        <span className="text-bone-100 font-medium">48/100</span>, LCP 4.1s, schema.org yalnızca
        Organization tipinde. Palfinger 74, Liebherr 78 skorlarıyla çalışıyor. Bu fark direkt
        sıralamaya yansıyor.
      </>
    ),
  },
  {
    label: 'Bulgu 03',
    tone: 'success' as const,
    title: 'Fırsat penceresi açık',
    body: (
      <>
        İhracatın <span className="text-bone-100 font-medium">%40'ını</span> yapan firma olmasına
        rağmen "Turkish aerial platform exporter", "TS EN 280", "Strenx steel crane" gibi düşük zorlukta{' '}
        <span className="text-accent font-medium">Top 3 fırsatı</span> mevcut. 12 ayda 16x büyüme
        projeksiyonu.
      </>
    ),
  },
];

export function ExecSummarySlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="mesh-soft">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yönetici Özeti · 3 Kritik Bulgu</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-5xl md:text-7xl font-bold tracking-display text-balance max-w-4xl">
            Üretimde lider, dijitalde <em className="not-italic text-accent">geride</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-lg md:text-xl text-bone-400 max-w-3xl leading-snug">
            Bu sunumda göreceğiniz 3 ana bulgu, uzmanlarplatform.com'un üretim liderliğinin neden
            dijital varlığa yansımadığını ve nasıl tersine çevrileceğini net olarak gösteriyor.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {findings.map((f, i) => (
            <Reveal key={f.label} delay={0.35 + i * 0.1}>
              <GlassCard variant="elevated" className="h-full">
                <CardLabel number={`0${i + 1}`} label={f.label} tone={f.tone} />
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-balance text-bone-100 mb-4">
                  {f.title}
                </h3>
                <p className="text-sm md:text-base text-bone-400 leading-relaxed text-pretty">
                  {f.body}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </SlideBody>
      <SlideFooter />
    </Slide>
  );
}
