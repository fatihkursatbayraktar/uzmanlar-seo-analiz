import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { DataTable } from '@/components/primitives/data-table';
import { Pill } from '@/components/primitives/pill';
import type { SlideCtx } from './types';

interface AwpRow {
  domain: string;
  city: string;
  dr: number;
  traffic: number;
  langs: number;
  blog: number;
  schema: { count: number; tone: 'success' | 'warn' | 'danger' };
  lead: string;
  note: string;
  isClient?: boolean;
}

const rows: AwpRow[] = [
  { domain: 'uzmanlarplatform.com', city: 'Kocaeli', dr: 12, traffic: 1800, langs: 2, blog: 8, schema: { count: 1, tone: 'danger' }, lead: 'Form, Tel, E-posta', note: 'Üretim lideri, dijital lider değil', isClient: true },
  { domain: 'atmcrane.com.tr', city: 'Sakarya', dr: 16, traffic: 1450, langs: 3, blog: 5, schema: { count: 2, tone: 'warn' }, lead: 'Form, Tel, WhatsApp', note: 'Niş AWP, görsel zengin' },
  { domain: 'setoz.com.tr', city: 'İstanbul', dr: 13, traffic: 850, langs: 2, blog: 2, schema: { count: 1, tone: 'danger' }, lead: 'Form, Tel', note: 'Düşük trafik, fırsat var' },
  { domain: 'karav.com.tr', city: 'Bursa', dr: 15, traffic: 1200, langs: 3, blog: 4, schema: { count: 2, tone: 'warn' }, lead: 'Form, Tel, WhatsApp', note: 'Geniş ürün, orta SEO' },
  { domain: 'visan.com.tr', city: 'İstanbul', dr: 24, traffic: 4800, langs: 3, blog: 6, schema: { count: 2, tone: 'warn' }, lead: 'Form, Tel, E-posta', note: 'Farklı segment ama benchmark' },
];

export function AwpSegmentSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · AWP Segmenti</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Sepetli platform.{' '}
            <em className="not-italic text-bone-500">Uzmanlar Platform'un en güçlü olduğu alan.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10">
            <DataTable
              size="sm"
              highlightRow={(r: AwpRow) => Boolean(r.isClient)}
              columns={[
                { key: 'domain', header: 'Firma', render: (r: AwpRow) => <span className={r.isClient ? 'font-bold' : ''}>{r.domain}</span> },
                { key: 'city', header: 'Şehir' },
                { key: 'dr', header: 'DR', align: 'right' },
                { key: 'traffic', header: 'Trafik', align: 'right', render: (r: AwpRow) => r.traffic.toLocaleString('tr-TR') },
                { key: 'langs', header: 'Dil', align: 'right' },
                { key: 'blog', header: 'Blog/90g', align: 'right' },
                { key: 'schema', header: 'Schema', render: (r: AwpRow) => <Pill tone={r.schema.tone}>{r.schema.count} tip</Pill> },
                { key: 'lead', header: 'Lead Capture' },
                { key: 'note', header: 'Değerlendirme', className: 'text-bone-400' },
              ]}
              rows={rows}
            />
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-6">
              <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-2">Mevcut Pozisyon</p>
              <p className="text-sm text-bone-300 leading-relaxed">
                Sepetli platform üretiminde Türkiye lideri olmasına rağmen{' '}
                <span className="text-bone-100">"sepetli platform" anahtar kelimesinde 18. sırada</span>. ATM Crane (1.) ve setoz/karav 1-5 arası.
              </p>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent/[0.05] p-6">
              <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">12 Aylık Hedef</p>
              <p className="text-sm text-bone-300 leading-relaxed">
                <span className="text-bone-100">"Sepetli platform" / "araç üstü platform" / "teleskopik sepetli platform"</span>{' '}
                gibi 30+ AWP kelimesinde Top 3. Kategori liderliğini dijitalde de kazanmak.
              </p>
            </div>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Bu segment uzmanlarplatform.com'un en güçlü olduğu alan — burada lider olmak zorunlu" />
    </Slide>
  );
}
