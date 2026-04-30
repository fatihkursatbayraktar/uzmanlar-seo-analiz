import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { KnuckleBubbleChart } from '@/components/charts/knuckle-bubble';
import { loadCompetitors, type CompetitorData } from '@/lib/data';
import type { SlideCtx } from './types';

export function KnuckleSegmentSlide({ ctx }: { ctx: SlideCtx }) {
  const [data, setData] = useState<CompetitorData | null>(null);
  useEffect(() => {
    loadCompetitors().then(setData);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Global · Knuckle Boom Segmenti</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-5xl text-balance">
            8-160 ton katlanır bomlu vinç. <em className="not-italic text-bone-500">Direkt rekabet alanı.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <Reveal delay={0.25} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-4 h-[460px]">
              {data ? <KnuckleBubbleChart data={data} /> : null}
            </div>
            <p className="mt-3 font-mono text-2xs tracking-wider uppercase text-bone-500">
              X: Domain Rating · Y: Aylık Trafik · Daire: Dil sayısı
            </p>
          </Reveal>

          <Reveal delay={0.4} className="lg:col-span-2">
            <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-4">
              Stratejik Çıkarım
            </p>
            <p className="text-sm text-bone-300 leading-relaxed mb-4">
              Knuckle boom segmenti uzmanlarplatform.com'un{' '}
              <span className="text-bone-100 font-medium">8-160 ton ürün gamı</span> ile direkt rekabet
              edeceği alan.
            </p>
            <ul className="space-y-3">
              <li className="border-l-2 border-danger pl-3">
                <span className="block text-xs text-bone-100 font-medium">Tier 01 · DR 65+</span>
                <span className="text-2xs text-bone-500">Palfinger, Hiab — geçilemez kısa vadede</span>
              </li>
              <li className="border-l-2 border-warn pl-3">
                <span className="block text-xs text-bone-100 font-medium">Tier 02 · DR 50-65</span>
                <span className="text-2xs text-bone-500">Hyva, Fassi, Atlas — 24-36 ayda yaklaşılabilir</span>
              </li>
              <li className="border-l-2 border-success pl-3">
                <span className="block text-xs text-bone-100 font-medium">Tier 03 · DR 40-50</span>
                <span className="text-2xs text-bone-500">Effer, UNIC, HMF, Cormach — 12-18 ayda erişilebilir</span>
              </li>
              <li className="border-l-2 border-accent pl-3">
                <span className="block text-xs text-bone-100 font-medium">Türk üreticiler · DR 28-34</span>
                <span className="text-2xs text-bone-500">Hidrokon, Arnikon, Erkin — başlama hedefi</span>
              </li>
            </ul>
            <div className="mt-5 p-4 rounded-xl border border-accent/30 bg-accent/[0.05]">
              <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-1">
                Lokalizasyon Avantajı
              </span>
              <p className="text-xs text-bone-300 leading-relaxed">
                Türk üreticiler bu segmentte avantajlı (fiyat-performans + Avrupa yakınlığı).{' '}
                <span className="text-bone-100">"Turkish knuckle boom crane manufacturer"</span> arayan
                global müşteriye direkt ulaşılabilir.
              </p>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="Hedef pazarlar: Almanya · Rusya · Suudi Arabistan · Polonya · Romanya · Mısır · Cezayir" />
    </Slide>
  );
}
