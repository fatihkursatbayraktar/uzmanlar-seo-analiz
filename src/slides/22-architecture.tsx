import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import type { SlideCtx } from './types';

const langs = ['TR', 'EN', 'DE', 'RU', 'AR', 'ES', 'FR'];

const hubs = [
  { name: '/urunler/', items: ['sepetli-platformlar', 'arac-ustu-vinc', 'katlanir-bomlu-vinc', 'makasli-platform', 'kendinden-yuruyuslu', 'ozel-araclar'] },
  { name: '/sektorler/', items: ['enerji', 'insaat', 'belediye', 'havacilik', 'itfaiye', 'savunma', 'lojistik'] },
  { name: '/cozumler/', items: ['arac-tipi-eslestirme', 'kapasite-hesaplama', 'konfigurator', 'finansman'] },
  { name: '/referanslar/', items: ['vaka-calismalari', 'musteri-listesi', 'ulkeler'] },
  { name: '/bilgi-merkezi/', items: ['blog', 'rehberler', 'video', 'indirilebilir-pdf', 'sertifikalar', 'sss'] },
  { name: '/kurumsal/', items: ['hakkimizda', 'fabrika-turu', 'uretim-sureci', 'kalite-cevre', 'kariyer', 'basin'] },
];

export function ArchitectureSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · Bilgi Mimarisi</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-5xl text-balance">
            7 dil × 6 hub. <em className="not-italic text-bone-500">~480 sayfa scalable yapı.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/10 border border-accent/30">
            <span className="block w-2 h-2 rounded-full bg-accent" />
            <span className="font-mono text-xs tracking-wider uppercase text-accent">
              uzmanlarplatform.com
            </span>
            <span className="text-bone-500 mx-1">→</span>
            {langs.map((l) => (
              <span
                key={l}
                className="font-mono text-2xs tracking-wider uppercase text-bone-300 px-2 py-0.5 rounded border border-white/10 bg-ink-900"
              >
                /{l.toLowerCase()}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {hubs.map((h, i) => (
            <Reveal key={h.name} delay={0.35 + i * 0.05}>
              <div className="rounded-xl border border-white/8 bg-ink-900/60 p-5 h-full">
                <span className="font-mono text-xs tracking-wider text-accent mb-3 block">
                  {h.name}
                </span>
                <ul className="space-y-1">
                  {h.items.map((it, j) => (
                    <li key={j} className="font-mono text-2xs text-bone-300 flex gap-2">
                      <span className="text-bone-600">└</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.7}>
          <div className="mt-8 p-5 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">
              Dil Seçimi Gerekçesi
            </p>
            <p className="text-sm text-bone-200 leading-relaxed">
              <span className="text-bone-100">TR</span> ana ülke ·{' '}
              <span className="text-bone-100">EN</span> global B2B ·{' '}
              <span className="text-bone-100">DE</span> Almanya/AT/CH ·{' '}
              <span className="text-bone-100">RU</span> Rusya + BDT ·{' '}
              <span className="text-bone-100">AR</span> SA/AE/EG/DZ ·{' '}
              <span className="text-bone-100">ES</span> İspanya + Latam ·{' '}
              <span className="text-bone-100">FR</span> Fransa + Kuzey Afrika.{' '}
              Mevcut 20+ ihracat ülkesinin <span className="text-accent">~%85'ini kapsar</span>.
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Subfolder yaklaşımı (tek domain otoritesi) · 7×7 = 49 hreflang etiketi her sayfada" />
    </Slide>
  );
}
