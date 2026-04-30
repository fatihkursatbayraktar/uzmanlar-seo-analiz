import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { LanguageBarsChart } from '@/components/charts/language-bars';
import { loadCompetitors, type CompetitorData } from '@/lib/data';
import type { SlideCtx } from './types';

const palfinger = [
  '18 dil · ülke bazlı subfolder (palfinger.com/tr/, /de/, /ar/...)',
  'hreflang otomatik 18×18 = 324 etiket',
  'PALDigital konfigüratör — schema.org Product zengin',
  'Bayi locator: 3.000+ bayi sayfası — local SEO altın madeni',
  'Aylık 4-5 vaka çalışması',
];

const hiab = [
  'Episerver/Optimizely CMS · ProCare müşteri portalı + B2B login',
  '16 dil · alt markalar (Loglift, Jonsered, Effer) aynı ekosistemde',
  'Müşteri başarı hikayeleri her ürün altında otomatik',
];

export function MultilangModelsSlide({ ctx }: { ctx: SlideCtx }) {
  const [data, setData] = useState<CompetitorData | null>(null);
  useEffect(() => {
    loadCompetitors().then(setData);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Global · Çoklu Dil Modeli</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Palfinger 18 dil. <em className="not-italic text-bone-500">Hiab 16 dil. Liebherr 23.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <Reveal delay={0.25} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-4 h-[440px]">
              {data ? <LanguageBarsChart data={data} /> : null}
            </div>
          </Reveal>

          <Reveal delay={0.4} className="lg:col-span-2 space-y-5">
            <div>
              <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-3">Palfinger.com</p>
              <ul className="space-y-2">
                {palfinger.map((p, i) => (
                  <li key={i} className="text-xs text-bone-300 flex gap-2 leading-relaxed">
                    <span className="text-accent shrink-0">›</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-3">Hiab.com</p>
              <ul className="space-y-2">
                {hiab.map((h, i) => (
                  <li key={i} className="text-xs text-bone-300 flex gap-2 leading-relaxed">
                    <span className="text-accent shrink-0">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.6}>
          <div className="mt-8 p-5 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">Bizim İçin Çıkarım</p>
            <p className="text-sm text-bone-200 leading-relaxed">
              uzmanlarplatform için <span className="text-bone-100 font-medium">7 dil hedefi</span>{' '}
              (TR, EN, DE, RU, AR, ES, FR) — Palfinger seviyesi değil ama ihracat ülkelerini kapsayan
              akıllı seçim. Her dil için subfolder + hreflang + lokal içerik + lokal bayi sayfası.{' '}
              <span className="text-accent">Tek başına bu, organik trafiği 5-7x artırır.</span>
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Subfolder yaklaşımı (tek domain otoritesi) · subdomain veya ccTLD'den daha güçlü" />
    </Slide>
  );
}
