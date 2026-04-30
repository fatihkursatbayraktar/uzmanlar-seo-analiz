import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { GlassCard } from '@/components/primitives/glass-card';
import type { SlideCtx } from './types';

const products = [
  { title: 'Sepetli Platformlar', desc: 'Araç üstü teleskopik · Hidrolik makaslı · Kendinden yürüyüşlü eklemli · Çekilebilir teleskopik · 10-53m' },
  { title: 'Vinç Grubu', desc: 'Araç üstü mobil vinç · 8-160 ton katlanır bomlu (knuckle boom) vinçler' },
  { title: 'Özel Araçlar', desc: 'İtfaiye · Çevre · Havalimanı ekipmanları · Römork tipi platform' },
  { title: 'Teknoloji', desc: 'Tam otomatik hidrolik · Uzaktan kumanda · Sepet içi dijital kontrol · Strenx + Hardox' },
];

const facts = [
  ['Kuruluş', '2006', '20 yıl tecrübe'],
  ['Lokasyon', 'Kocaeli – Kartepe', '10.000 m² fabrika'],
  ['İhracat', '20+ ülke', '%40 sektör payı'],
  ['Saha', '2.000+', 'aktif makine'],
];

export function UzmanlarProfileSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Uzmanlar Platform Profili</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-5xl md:text-7xl font-bold tracking-display max-w-5xl text-balance">
            Üretimde Türkiye lideri.
            <br />
            <em className="not-italic text-bone-500">Şimdi sıra dijitalde.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden">
            {facts.map(([label, big, sub]) => (
              <div key={label} className="bg-ink-900 p-7 flex flex-col gap-1.5">
                <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">{label}</span>
                <span className="text-3xl md:text-4xl font-bold tracking-tight text-bone-100">{big}</span>
                <span className="text-xs text-bone-500 font-mono">{sub}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p, i) => (
              <Reveal key={p.title} delay={0.4 + i * 0.06}>
                <GlassCard variant="default" className="h-full">
                  <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-2">
                    Ürün Grubu · {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-bone-100 mb-2">{p.title}</h3>
                  <p className="text-sm text-bone-400 leading-relaxed">{p.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.6}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 mr-2">Sertifikalar:</span>
            {['ISO 9001', 'CE', 'TS EN 280', 'TS EN 12999', 'TS EN 13001'].map((c) => (
              <span
                key={c}
                className="font-mono text-2xs tracking-wider px-2.5 py-1 rounded-full border border-white/10 text-bone-300"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Kaynak: uzmanlarplatform.com kurumsal · LinkedIn şirket profili" />
    </Slide>
  );
}
