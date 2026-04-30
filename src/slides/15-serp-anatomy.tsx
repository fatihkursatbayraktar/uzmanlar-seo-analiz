import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { DataTable } from '@/components/primitives/data-table';
import { GlassCard } from '@/components/primitives/glass-card';
import type { SlideCtx } from './types';

interface SerpRow {
  rank: string;
  domain: string;
  type: string;
  words: string;
  schema: string;
  imgs: number;
  videos: number;
  intl: number;
}

const rows: SerpRow[] = [
  { rank: '1', domain: 'arnikon.com.tr', type: 'Kategori', words: '~1.800', schema: 'Product+FAQ+Breadcrumb', imgs: 14, videos: 2, intl: 22 },
  { rank: '2', domain: 'hidrokon.com', type: 'Kategori', words: '~2.100', schema: 'Product+FAQ+Review', imgs: 18, videos: 3, intl: 28 },
  { rank: '3', domain: 'worldpower.com.tr', type: 'Ürün listesi', words: '~1.200', schema: 'Product+Breadcrumb', imgs: 12, videos: 1, intl: 14 },
  { rank: '4', domain: 'paksan.com', type: 'Kategori', words: '~900', schema: 'Product', imgs: 8, videos: 0, intl: 10 },
  { rank: '5', domain: 'mpg.com.tr', type: 'Ürün', words: '~600', schema: 'Product', imgs: 6, videos: 0, intl: 6 },
  { rank: '6-9', domain: 'diğer Türk üreticiler', type: 'Ürün/kategori', words: '400-800', schema: 'Org/Product', imgs: 6, videos: 0, intl: 6 },
  { rank: '10', domain: 'wikipedia.org', type: 'Bilgi sayfası', words: '~3.500', schema: '—', imgs: 5, videos: 0, intl: 0 },
];

export function SerpAnatomySlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · SERP Anatomisi</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            "Araç üstü vinç". <em className="not-italic text-bone-500">İlk 10 sonucun anatomisi.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10">
            <DataTable
              size="sm"
              columns={[
                { key: 'rank', header: '#', align: 'right', width: '5%' },
                { key: 'domain', header: 'Domain' },
                { key: 'type', header: 'İçerik Tipi' },
                { key: 'words', header: 'Kelime', align: 'right' },
                { key: 'schema', header: 'Schema' },
                { key: 'imgs', header: 'Görsel', align: 'right' },
                { key: 'videos', header: 'Video', align: 'right' },
                { key: 'intl', header: 'Iç Bağlantı', align: 'right' },
              ]}
              rows={rows}
            />
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Reveal delay={0.45}>
            <GlassCard>
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">Featured Snippet</span>
              <p className="text-sm text-bone-300 leading-relaxed">
                "Araç üstü vinç nedir?" sorusuna <span className="text-bone-100 font-medium">arnikon.com.tr</span>{' '}
                0. sırada bilgi paneli. <span className="text-accent">FAQ schema sayesinde.</span>
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.55}>
            <GlassCard>
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">People Also Ask</span>
              <p className="text-sm text-bone-300 leading-relaxed">
                4 ek soru: "kaç çeşit", "fiyatlar", "ehliyeti", "katlanır bomlu ne demek".{' '}
                <span className="text-accent">Hepsi içerik fırsatı.</span>
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.65}>
            <GlassCard>
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">Image Pack</span>
              <p className="text-sm text-bone-300 leading-relaxed">
                <span className="text-bone-100 font-medium">Hidrokon, arnikon, worldpower</span> baskın.
                uzmanlarplatform yok. <span className="text-accent">Görsel SEO kritik.</span>
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="50+ kelime için tam SERP analizi · Featured snippet hedefli FAQ stratejisi şart" />
    </Slide>
  );
}
