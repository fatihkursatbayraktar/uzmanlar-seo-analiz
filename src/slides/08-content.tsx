import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { Check, X } from 'lucide-react';
import type { SlideCtx } from './types';

const pros = [
  'Kurumsal sayfada güçlü otorite sinyalleri (sertifika, fabrika, üretim hacmi)',
  'Türkçe + İngilizce iki dil destekli',
  'Ürün gruplarına göre kategori yapısı net',
  '"Garanti İş Vinç" gibi vaka haberleri mevcut',
  'Strenx + Hardox malzeme vurgusu — premium algı için iyi',
];

const cons = [
  'Ürün sayfaları sığ — teknik tablo, PDF spec, video, 360°, 3D yok',
  'Blog pasif — son 90 günde 8 post (rakip ortalaması 22-28)',
  'Yapılandırılmış vaka çalışması yok (2.000+ aktif makineye rağmen)',
  'İhracat ülkelerine özel sayfa yok (20+ ülke ihracat var)',
  'Sadece 2 dil (Hidrokon 6, Arnikon 7, Erkin 8)',
  'İç bağlantı yapısı zayıf — ürün ↔ kullanım ↔ vaka kurulmamış',
];

export function ContentSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Teşhis · İçerik</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Üretim deneyimi muazzam.{' '}
            <em className="not-italic text-bone-500">Site bunu yansıtmıyor.</em>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={0.25}>
            <div className="rounded-2xl border border-success/25 bg-success/[0.04] p-7 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-full bg-success/15 grid place-items-center">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <span className="font-mono text-2xs tracking-widest uppercase text-success">
                  Güçlü Yönler · 5
                </span>
              </div>
              <ul className="space-y-3">
                {pros.map((p, i) => (
                  <li key={i} className="flex gap-3 text-sm text-bone-300 leading-relaxed">
                    <span className="text-success mt-1 shrink-0">›</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="rounded-2xl border border-danger/25 bg-danger/[0.04] p-7 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-full bg-danger/15 grid place-items-center">
                  <X className="w-4 h-4 text-danger" />
                </div>
                <span className="font-mono text-2xs tracking-widest uppercase text-danger">
                  Eksikler / Riskler · 6
                </span>
              </div>
              <ul className="space-y-3">
                {cons.map((c, i) => (
                  <li key={i} className="flex gap-3 text-sm text-bone-300 leading-relaxed">
                    <span className="text-danger mt-1 shrink-0">›</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.5}>
          <div className="mt-8 p-6 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">
              Stratejik Önem · E-E-A-T
            </p>
            <p className="text-base text-bone-200 leading-relaxed">
              Google E-E-A-T (Experience, Expertise, Authority, Trust) ölçüsünde uzmanlarplatform.com'un
              üretim deneyimi muazzam, ama bu deneyim siteye yansımıyor.{' '}
              <span className="text-bone-100">
                2.000+ aktif makineden 50'sinin yapılandırılmış vaka çalışmasına dönüşmesi tek başına
                otorite sinyalini katlar.
              </span>
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Yöntem: Manuel sayfa-sayfa içerik audit (95 indexli sayfa)" />
    </Slide>
  );
}
