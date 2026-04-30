import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { ProjectionChart } from '@/components/charts/projection';
import type { SlideCtx } from './types';

const phases = [
  {
    label: '0-90G',
    title: 'Temel',
    color: 'border-warn/40 bg-warn/[0.05]',
    items: [
      'Yeni site teknik altyapı kurulum',
      'Acil teknik düzeltmeler (LCP, schema, hreflang)',
      '26 firma rakip izleme dashboard',
      'İlk 6 vaka çalışması',
      'İlk 26 blog post (TR + EN)',
      'GA4 + Search Console + CRM',
    ],
    target: '3.4K trafik · 26 lead/ay',
  },
  {
    label: '90-180G',
    title: 'İvme',
    color: 'border-accent/40 bg-accent/[0.05]',
    items: [
      'Yeni site canlı (TR + EN)',
      'Ürün konfigüratörü + kapasite hesaplayıcı',
      'DE + RU dil eklenmesi',
      'Sektör basını outreach (10+ link)',
      'SSAB + TİM ortaklık görüşmeleri',
    ],
    target: '8K trafik · 64 lead/ay',
  },
  {
    label: '180-365G',
    title: 'Liderlik',
    color: 'border-success/40 bg-success/[0.05]',
    items: [
      'AR + ES + FR dil (7 dil tam)',
      '10+ ihracat ülke landing page',
      '24 vaka çalışması tamam',
      'YouTube kanal optimizasyonu (24+ video)',
      'İlk 10\'da 30+ kelime (TR), 15+ (EN)',
    ],
    target: '29K trafik · 234 lead/ay',
  },
];

export function RoadmapSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · Yol Haritası</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            12 ayda <em className="not-italic text-accent">29.000 ziyaret</em>, <em className="not-italic text-accent">234 lead</em>.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {phases.map((p, i) => (
            <Reveal key={p.label} delay={0.25 + i * 0.08}>
              <div className={`h-full rounded-2xl border p-6 ${p.color}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-2xs tracking-widest uppercase font-medium text-bone-100">
                    {p.label}
                  </span>
                  <span className="text-xl font-bold tracking-tight text-bone-100">{p.title}</span>
                </div>
                <ul className="space-y-1.5 mb-5">
                  {p.items.map((it, j) => (
                    <li key={j} className="text-xs text-bone-300 flex gap-2 leading-relaxed">
                      <span className="text-accent shrink-0">›</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-white/8">
                  <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-1">
                    Hedef
                  </span>
                  <span className="text-sm text-bone-100 font-medium">{p.target}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.55}>
          <div className="mt-8 rounded-2xl border border-white/8 bg-ink-900/40 p-6 h-[300px]">
            <ProjectionChart />
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Projeksiyon: muhafazakar tahmin · içerik üretim hızı + backlink kazanımına bağlı" />
    </Slide>
  );
}
