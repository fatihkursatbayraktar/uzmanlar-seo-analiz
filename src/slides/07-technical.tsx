import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { DataTable } from '@/components/primitives/data-table';
import { Pill } from '@/components/primitives/pill';
import type { SlideCtx } from './types';

interface AuditRow {
  check: string;
  status: 'ok' | 'partial' | 'missing';
  finding: string;
  priority: 'low' | 'mid' | 'high' | 'critical';
}

const rows: AuditRow[] = [
  { check: 'sitemap.xml', status: 'partial', finding: 'Mevcut ama image/video sitemap yok, son güncelleme eski', priority: 'high' },
  { check: 'robots.txt', status: 'ok', finding: 'Doğru yapılandırılmış', priority: 'low' },
  { check: 'hreflang TR↔EN', status: 'missing', finding: 'İki dil var ama hreflang etiketi yok; arama motoru ayırt edemiyor', priority: 'critical' },
  { check: 'Schema.org', status: 'missing', finding: 'Sadece Organization. Product / FAQPage / Breadcrumb / VideoObject yok', priority: 'critical' },
  { check: 'Canonical URL', status: 'partial', finding: 'Bazı ürün sayfalarında self-referential canonical eksik', priority: 'high' },
  { check: 'HTTPS / SSL', status: 'ok', finding: 'Geçerli sertifika', priority: 'low' },
  { check: 'Mobile usability', status: 'partial', finding: 'Tıklanabilir alanlar dar, viewport zoom kapalı', priority: 'mid' },
  { check: 'Görsel optimizasyon', status: 'missing', finding: 'Çoğu görselde alt yok, JPEG sıkıştırma yok, WebP yok', priority: 'high' },
  { check: 'HTTP/2 + Brotli', status: 'partial', finding: 'HTTP/2 var, Brotli compression yok (gzip)', priority: 'mid' },
  { check: 'Lazy load + preconnect', status: 'missing', finding: 'İlk render\'da gereksiz kaynaklar yükleniyor', priority: 'high' },
  { check: 'OG + Twitter Card', status: 'partial', finding: 'OG var ama tutarsız, sosyal paylaşım kötü', priority: 'mid' },
  { check: 'Core Web Vitals', status: 'missing', finding: '3 metriğin 2\'si Google eşik değerini aşıyor', priority: 'critical' },
];

const statusMap = {
  ok: { label: 'OK', tone: 'success' as const },
  partial: { label: 'Kısmi', tone: 'warn' as const },
  missing: { label: 'Eksik', tone: 'danger' as const },
};
const priorityMap = {
  low: '—',
  mid: 'Orta',
  high: 'Yüksek',
  critical: 'Kritik',
};

export function TechnicalSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Teşhis · Teknik SEO</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            12 kontrol noktası. <em className="not-italic text-bone-500">3 kritik, 5 yüksek öncelikli sorun.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10">
            <DataTable
              size="sm"
              columns={[
                { key: 'check', header: 'Kontrol Noktası', width: '24%' },
                {
                  key: 'status',
                  header: 'Durum',
                  width: '10%',
                  render: (r: AuditRow) => (
                    <Pill tone={statusMap[r.status].tone}>{statusMap[r.status].label}</Pill>
                  ),
                },
                { key: 'finding', header: 'Bulgu', className: 'text-bone-400' },
                {
                  key: 'priority',
                  header: 'Öncelik',
                  align: 'right',
                  width: '12%',
                  render: (r: AuditRow) => (
                    <span
                      className={
                        r.priority === 'critical'
                          ? 'text-danger font-medium'
                          : r.priority === 'high'
                          ? 'text-warn'
                          : 'text-bone-400'
                      }
                    >
                      {priorityMap[r.priority]}
                    </span>
                  ),
                },
              ]}
              rows={rows}
            />
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Araçlar: Screaming Frog Free · Rich Results Test · BuiltWith · manuel kaynak inceleme" />
    </Slide>
  );
}
