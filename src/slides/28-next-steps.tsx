import { motion } from 'framer-motion';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import type { SlideCtx } from './types';

const weeks = [
  {
    week: 'Hafta 01',
    items: [
      'Kickoff toplantısı (yönetim + mühendislik + Bayraktar)',
      'GA4 + Search Console hesap erişim ve audit',
      '26 firma rakip izleme dashboard kurulumu',
      'Mevcut site full teknik audit (Sitebulb)',
    ],
  },
  {
    week: 'Hafta 02',
    items: [
      'Acil teknik düzeltmeler (LCP, schema, hreflang)',
      'İçerik takvimi onayı (3 ay detaylı)',
      'Yeni site bilgi mimarisi onayı',
      'Tasarım sistemi atomic seviye',
    ],
  },
  {
    week: 'Hafta 03',
    items: [
      'İlk 4 blog post (TR + EN) yayında',
      'Yeni site wireframe (homepage + ürün sayfası + vaka)',
      'İlk vaka çalışması taslak',
      'Backlink outreach hattı (HARO, sektör basın)',
    ],
  },
  {
    week: 'Hafta 04',
    items: [
      'İlk aylık rapor — KPI dashboard ilk ölçüm',
      'Yeni site high-fidelity tasarım (3 sayfa)',
      'Front-end başlangıç (Next.js iskelet)',
      'Çeyrek 2 strateji ayarı',
    ],
  },
];

export function NextStepsSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="cinematic">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Sonraki Adım</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-display max-w-5xl text-balance">
            İlk 30 günde ne teslim edeceğiz.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {weeks.map((w, i) => (
            <Reveal key={w.week} delay={0.25 + i * 0.08}>
              <div className="h-full rounded-2xl border border-white/8 bg-ink-900/60 p-6">
                <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-4">
                  {w.week}
                </span>
                <ul className="space-y-2.5">
                  {w.items.map((it, j) => (
                    <li key={j} className="text-xs text-bone-300 flex gap-2 leading-relaxed">
                      <span className="text-accent shrink-0">›</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.65}>
          <motion.div
            className="mt-14 max-w-4xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <p className="text-2xl md:text-3xl text-bone-200 font-light leading-snug text-balance">
              <span className="text-bone-100 font-medium">12 ay sonra Google'da</span>{' '}
              "araç üstü vinç" ve "truck mounted crane manufacturer Turkey" arandığında ilk
              gördüğünüz site <em className="not-italic text-accent">uzmanlarplatform.com</em> olacak.
            </p>
          </motion.div>
        </Reveal>

        <Reveal delay={0.85}>
          <div className="mt-12 flex items-center gap-4 font-mono text-2xs tracking-widest uppercase text-bone-500">
            <span className="block w-2 h-2 rounded-full bg-accent" />
            Bayraktar Digital · Stratejik SEO Danışmanlığı · Mayıs 2026
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Soru &amp; cevap için süre" />
    </Slide>
  );
}
