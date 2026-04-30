import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { GlassCard } from '@/components/primitives/glass-card';
import { Pill } from '@/components/primitives/pill';
import type { SlideCtx } from './types';

const cards = [
  {
    badge: 'Direkt Rakip',
    tone: 'accent' as const,
    name: 'Erkin / WorldPower',
    domain: 'worldpower.com.tr',
    pros: ['8 dilli site', '16-200 ton ürün gamı', 'Almanya GmbH (worldpower.de)', '40+ yıl mesajı'],
    cons: ['Schema kısıtlı', 'Blog frekansı düşük (ayda 2-3)', 'Özel CMS — değiştirmek zor'],
    win: 'Daha kaliteli içerik + daha iyi UX + vaka çalışmaları yeterli; teknik altyapımız daha modern olsun.',
  },
  {
    badge: 'Direkt Rakip',
    tone: 'accent' as const,
    name: 'Paksan',
    domain: 'paksan.com',
    pros: ['Geniş ürün portföyü', 'Askeri/savunma referansları', 'Bayi ağı'],
    cons: ['Sadece 3 dil (TR/EN/AR)', 'Ürün sayfaları sığ', 'Performans 61'],
    win: 'Çok dil + içerik derinliği + performans optimizasyonu ile rahat geçilir.',
  },
  {
    badge: 'Niş Rakip',
    tone: 'warn' as const,
    name: 'MPG Makina',
    domain: 'mpg.com.tr',
    pros: ['4 dilli (TR/EN/RU/AR)', 'Konya kümelenme avantajı', 'Niş knuckle boom odağı'],
    cons: ['DR 19 (uzmanlardan az önde)', 'Blog 4 post/90 gün — pasif', 'Schema yetersiz'],
    win: 'Hızlı kazanılabilir — 6 ay içinde geçilir.',
  },
  {
    badge: 'Benchmark',
    tone: 'info' as const,
    name: 'Güralp Vinç',
    domain: 'guralpvinc.com.tr',
    pros: ['80 ülke ihracat', '20.000+ aktif vinç sahasında', '"Gravity Ant" innovasyon hikayesi'],
    cons: ['Farklı segment (overhead/gezer köprülü)'],
    win: 'Dijital strateji öğrenilesi — hikayeleştirme ve case study modeli kopyalanmalı.',
  },
];

export function MidTierSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · Orta Grup</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Erkin · Paksan · MPG · Güralp.{' '}
            <em className="not-italic text-bone-500">Gerçek rekabet alanı.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <Reveal key={c.domain} delay={0.25 + i * 0.08}>
              <GlassCard variant="elevated" className="h-full">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-bone-100">{c.name}</h3>
                    <span className="font-mono text-2xs text-bone-500">{c.domain}</span>
                  </div>
                  <Pill tone={c.tone}>{c.badge}</Pill>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <span className="font-mono text-2xs tracking-widest uppercase text-success block mb-2">Güçlü</span>
                    <ul className="space-y-1.5">
                      {c.pros.map((p, j) => (
                        <li key={j} className="text-xs text-bone-300 flex gap-2">
                          <span className="text-success shrink-0">+</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-mono text-2xs tracking-widest uppercase text-danger block mb-2">Zayıf</span>
                    <ul className="space-y-1.5">
                      {c.cons.map((p, j) => (
                        <li key={j} className="text-xs text-bone-400 flex gap-2">
                          <span className="text-danger shrink-0">−</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/8">
                  <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-1">
                    Yenmek için
                  </span>
                  <p className="text-xs text-bone-300 leading-relaxed">{c.win}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.7}>
          <div className="mt-6 p-5 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="text-sm text-bone-200 leading-relaxed">
              <span className="font-mono text-2xs tracking-widest uppercase text-accent mr-3">Net Çıkarım</span>
              Asıl rekabet <span className="text-bone-100 font-medium">Hidrokon-Arnikon-Erkin üçlüsüyle</span>. Orta
              grup bir 6 aylık hamle ile geçilebilir.
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="12 metrik üzerinden derin SWOT analizi" />
    </Slide>
  );
}
