import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { KpiStrip, KpiStripItem } from '@/components/primitives/kpi-stat';
import { MarketTrendChart } from '@/components/charts/market-trend';
import type { SlideCtx } from './types';

export function MarketSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="mesh-soft">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Sektör Panoraması</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-5xl md:text-7xl font-bold tracking-display text-balance max-w-5xl">
            $43 milyar pazar.
            <br />
            <em className="not-italic text-bone-500">%4.7 yıllık büyüme.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-14">
            <KpiStrip>
              <KpiStripItem label="Pazar 2025" value={43} prefix="$" suffix="B" tone="accent" sub="6Wresearch · KHL ICM20" />
              <KpiStripItem
                label="CAGR 2026-2032"
                value={4.7}
                suffix="%"
                decimals={1}
                tone="default"
                sub="Yıllık bileşik büyüme"
              />
              <KpiStripItem
                label="ICM20 Toplam Ciro"
                value={32.6}
                prefix="$"
                suffix="B"
                decimals={1}
                tone="default"
                sub="KHL ICM20 raporu"
              />
              <KpiStripItem
                label="UP AWP İhracat Lideri"
                value={40}
                suffix="%"
                tone="accent"
                sub="10-53m AWP segmenti"
              />
            </KpiStrip>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold tracking-tight text-bone-100 mb-3">
                Pazar Büyüme Projeksiyonu
              </h3>
              <p className="text-sm text-bone-400 leading-relaxed">
                İnşaat, altyapı, lojistik ve enerji sektörleri vinç talebini sürüklüyor. Asya-Pasifik
                bölgesi büyümenin lokomotifi. Türk üreticiler İskandinav, Orta Doğu, Rusya, Latin
                Amerika hatlarında pazar payını hızla büyütüyor.
              </p>
              <p className="mt-3 text-sm text-bone-400 leading-relaxed">
                Çift haneli büyüyen alt segmentler:{' '}
                <span className="text-accent font-medium">knuckle boom, AWP, electric/hybrid, telematik</span>.
              </p>
            </div>
            <div className="lg:col-span-2 h-[340px]">
              <MarketTrendChart />
            </div>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Kaynak: 6Wresearch · KHL ICM20 2025 · Mordor Intelligence" />
    </Slide>
  );
}
