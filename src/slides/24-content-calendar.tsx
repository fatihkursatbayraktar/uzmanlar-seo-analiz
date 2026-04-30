import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { DataTable } from '@/components/primitives/data-table';
import type { SlideCtx } from './types';

interface CalRow {
  q: string;
  theme: string;
  blog: string;
  caseStudy: string;
  video: string;
  pdf: string;
  goal: string;
  isTotal?: boolean;
}

const rows: CalRow[] = [
  { q: 'Q1 (Ay 1-3)', theme: 'Temel + Ürün Eğitimi', blog: '52 (TR+EN)', caseStudy: '6', video: '10', pdf: '5', goal: '"sepetli platform" + ürün adları' },
  { q: 'Q2 (Ay 4-6)', theme: 'Sektörel Uzmanlık', blog: '52', caseStudy: '6', video: '5', pdf: '3', goal: '"araç üstü vinç" + sektör' },
  { q: 'Q3 (Ay 7-9)', theme: 'İhracat + Çoklu Dil', blog: '52+39 (DE/RU/AR)', caseStudy: '6', video: '4', pdf: '5', goal: 'EN+DE+RU+AR ihracat kelimeleri' },
  { q: 'Q4 (Ay 10-12)', theme: 'Otorite + Liderlik', blog: '52+91 (5 ek dil)', caseStudy: '6', video: '5', pdf: '1 trend', goal: '"manufacturer" + Top 10' },
  { q: 'YIL TOPLAMI', theme: '—', blog: '247', caseStudy: '24', video: '24', pdf: '14', goal: '~120 ana + 300+ long-tail', isTotal: true },
];

export function ContentCalendarSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · İçerik Takvimi</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Yıl 1: 247 blog, 24 vaka, 24 video, 14 PDF.{' '}
            <em className="not-italic text-bone-500">Haftada 2 post.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10">
            <DataTable
              size="md"
              highlightRow={(r: CalRow) => Boolean(r.isTotal)}
              columns={[
                { key: 'q', header: 'Çeyrek' },
                { key: 'theme', header: 'Tema' },
                { key: 'blog', header: 'Blog', align: 'right' },
                { key: 'caseStudy', header: 'Vaka', align: 'right' },
                { key: 'video', header: 'Video', align: 'right' },
                { key: 'pdf', header: 'PDF/Rapor', align: 'right' },
                { key: 'goal', header: 'SEO Hedefi' },
              ]}
              rows={rows}
            />
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Reveal delay={0.4}>
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-5">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">Ekip</span>
              <p className="text-xs text-bone-300 leading-relaxed">
                Bayraktar Digital tarafında: 1 SEO content lead + 2 yazar (TR/EN) + 1 video editor.
                Çeviri: profesyonel native (DE/RU/AR/ES/FR).
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-5">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">Onay Akışı</span>
              <p className="text-xs text-bone-300 leading-relaxed">
                Konu listesi haftalık → ilk taslak (2g) → uzmanlarplatform mühendislik onayı → SEO
                optimizasyon → yayın.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="rounded-xl border border-white/8 bg-ink-900/60 p-5">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 block mb-2">Standart</span>
              <p className="text-xs text-bone-300 leading-relaxed">
                Min 1.500 kelime/blog · Min 1 görsel/200 kelime · 3+ iç bağlantı · VideoObject schema ·
                Her video × 7 dil altyazı.
              </p>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="İçerik kalitesi standardı disipline edilmiş — sadece volume değil otorite üretimi" />
    </Slide>
  );
}
