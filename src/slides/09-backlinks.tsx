import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { KpiStrip, KpiStripItem } from '@/components/primitives/kpi-stat';
import type { SlideCtx } from './types';

const existing = [
  'linkedin.com (kurumsal profil)',
  'Yerel haber siteleri (sektör fuarları)',
  'Türkiye İhracatçılar Meclisi (TİM) listeleri',
  'ISO/TSE sertifika dizinleri',
  'Birkaç sektörel B2B portal',
];

const targets = [
  { label: 'Sektör portalları', items: 'craneblogger · vinçhaber · machinerypoint' },
  { label: 'Fuar / sergi siteleri', items: 'WorldOfConcrete · Conexpo · Bauma · IFAT · Intermat' },
  { label: 'İhracat platformları', items: 'Alibaba (DR 95) · Made-in-Turkey · EuropePages' },
  { label: 'Sektörel basın', items: 'Cranes Today · Heavy Lift · Vertikal.net · Lift & Hoist' },
  { label: 'Akademik / teknik', items: 'ResearchGate · üniversite makine müh. araştırmaları' },
  { label: 'Müşteri vaka', items: '2.000+ aktif makinanın kurumsal sahipleri' },
];

export function BacklinksSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Teşhis · Otorite Profili</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            DR 12. <em className="not-italic text-bone-500">Hidrokon 31. Arnikon 34.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10">
            <KpiStrip>
              <KpiStripItem label="Domain Rating" value={12} tone="danger" sub="Sektör ort. 24" />
              <KpiStripItem label="Referans Alan" value={38} tone="warn" sub="Hidrokon 280 · Arnikon 340" />
              <KpiStripItem label="Toplam Backlink" value={165} sub="Çoğu düşük otoriteli" />
              <KpiStripItem label="Sektörel Dizin" value={12} tone="warn" sub="Eksik kayıtlar var" />
            </KpiStrip>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0.4}>
            <div className="rounded-2xl border border-white/8 bg-ink-900/60 p-7">
              <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-4">
                Mevcut Backlink Kaynakları
              </p>
              <ul className="space-y-2.5">
                {existing.map((e, i) => (
                  <li key={i} className="flex gap-3 text-sm text-bone-300">
                    <span className="text-bone-600 shrink-0 mt-1">{String(i + 1).padStart(2, '0')}</span>
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="rounded-2xl border border-accent/30 bg-accent/[0.05] p-7">
              <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-4">
                Hedeflenmesi Gereken Kaynaklar
              </p>
              <ul className="space-y-3">
                {targets.map((t, i) => (
                  <li key={i} className="text-sm">
                    <span className="text-bone-100 font-medium">{t.label}: </span>
                    <span className="text-bone-400">{t.items}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="Veri: Ahrefs Backlink Checker (free) · manuel sektörel dizin · ±%15 sapma" />
    </Slide>
  );
}
