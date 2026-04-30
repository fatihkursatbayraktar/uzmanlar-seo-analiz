import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { DataTable } from '@/components/primitives/data-table';
import type { SlideCtx } from './types';

interface KpiRow {
  group?: string;
  metric: string;
  current: string;
  d90: string;
  d180: string;
  d365: string;
}

const rows: KpiRow[] = [
  { group: 'Görünürlük', metric: 'Top 10 anahtar kelime (TR)', current: '3', d90: '12', d180: '22', d365: '30+' },
  { metric: 'Top 10 anahtar kelime (EN)', current: '0', d90: '3', d180: '8', d365: '15+' },
  { metric: 'Domain Rating', current: '12', d90: '16', d180: '22', d365: '30+' },
  { group: 'Trafik', metric: 'Aylık organik (toplam)', current: '1.800', d90: '3.400', d180: '8.000', d365: '29.000' },
  { metric: 'Aylık organik (TR)', current: '1.500', d90: '2.700', d180: '5.500', d365: '16.000' },
  { metric: 'Aylık organik (yurt dışı)', current: '300', d90: '700', d180: '2.500', d365: '13.000' },
  { group: 'Davranış', metric: 'Ortalama oturum süresi', current: '1:42', d90: '2:30', d180: '3:00', d365: '3:30+' },
  { metric: 'Sayfa/oturum', current: '2.1', d90: '3.0', d180: '3.5', d365: '4.0+' },
  { metric: 'Bounce rate', current: '%62', d90: '%52', d180: '%45', d365: '<%40' },
  { group: 'Dönüşüm', metric: 'Aylık lead (toplam)', current: '12', d90: '26', d180: '64', d365: '234' },
  { metric: 'Lead → MQL dönüşüm', current: '%18', d90: '%22', d180: '%28', d365: '%32' },
  { metric: 'İhracat lead\'i', current: '3/ay', d90: '8/ay', d180: '22/ay', d365: '85/ay' },
  { metric: 'Ortalama lead değeri', current: '~75K TL', d90: '~85K TL', d180: '~110K TL', d365: '~150K TL' },
  { group: 'Teknik', metric: 'PageSpeed Mobile', current: '48', d90: '75', d180: '85', d365: '90+' },
  { metric: 'LCP', current: '4.1s', d90: '2.8s', d180: '2.2s', d365: '<2.0s' },
  { metric: 'İndexli sayfa', current: '95', d90: '180', d180: '320', d365: '480+' },
];

export function KpiSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · KPI Çerçevesi</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            5 grup. 16 metrik. <em className="not-italic text-bone-500">Aylık dashboard.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-8">
            <DataTable
              size="sm"
              columns={[
                {
                  key: 'group',
                  header: 'Grup',
                  width: '12%',
                  render: (r: KpiRow) =>
                    r.group ? (
                      <span className="font-mono text-2xs tracking-widest uppercase text-accent font-medium">
                        {r.group}
                      </span>
                    ) : null,
                },
                { key: 'metric', header: 'Metrik' },
                { key: 'current', header: 'Mevcut', align: 'right' },
                { key: 'd90', header: '90G', align: 'right' },
                { key: 'd180', header: '180G', align: 'right' },
                { key: 'd365', header: '365G', align: 'right' },
              ]}
              rows={rows}
            />
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-4">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-1">Haftalık</span>
              <span className="text-xs text-bone-300">Slack/e-posta · indexlenmeler, sıralama, lead</span>
            </div>
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-4">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-1">Aylık</span>
              <span className="text-xs text-bone-300">8-10 sayfa PDF · KPI tablosu + insights + sonraki ay aksiyon</span>
            </div>
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-4">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-1">Çeyreklik</span>
              <span className="text-xs text-bone-300">60-90 dk sunum · yönetime, strateji ayarlamalı</span>
            </div>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Looker Studio dashboard · GA4 + Search Console + Ahrefs + CRM bağlantılı" />
    </Slide>
  );
}
