import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import type { SlideCtx } from './types';

const questions = [
  {
    n: '01',
    q: 'Rakiplerimiz neden Google\'da bizim önümüzde?',
    a: 'Hidrokon, Arnikon, Erkin, Palfinger, Hiab, Liebherr siteleri tek tek incelenecek. URL yapısı, schema, içerik derinliği, backlink kaynakları ve teknik SEO kararları kanıtlarıyla gösterilecek.',
  },
  {
    n: '02',
    q: 'uzmanlarplatform.com şu an hangi noktada?',
    a: 'PageSpeed, Core Web Vitals, indexlenme, schema, içerik durumu, backlink profili — net teşhis. Hangi tek bir değişiklik en büyük etkiyi yaratır, görülecek.',
  },
  {
    n: '03',
    q: 'Yeni web sitesi nasıl tasarlanmalı?',
    a: 'Bilgi mimarisi, çoklu dil stratejisi (TR + EN + 5 ihracat dili), UX bileşenleri (ürün konfigüratörü, kapasite hesaplayıcı, vaka çalışmaları), B2B lead capture mimarisi.',
  },
  {
    n: '04',
    q: '12 ayda nereye geliriz, nasıl ölçeriz?',
    a: '90 / 180 / 365 günlük yol haritası. Trafik, sıralama, lead, MQL, ihracat lead\'i ülke bazında. Yatırımın ROI projeksiyonu.',
  },
];

export function QuestionsSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Bu sunumda cevaplayacağımız 4 soru</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-5xl md:text-6xl font-bold tracking-display max-w-4xl text-balance">
            Önce teşhis.
            <br />
            <em className="not-italic text-bone-500">Sonra reçete.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {questions.map((q, i) => (
            <Reveal key={q.n} delay={0.25 + i * 0.08}>
              <div className="border-t border-white/10 pt-6">
                <span className="font-mono text-2xs tracking-widest uppercase text-accent">
                  Soru · {q.n}
                </span>
                <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-bone-100 leading-tight text-balance">
                  {q.q}
                </h3>
                <p className="mt-4 text-sm md:text-base text-bone-400 leading-relaxed text-pretty">{q.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SlideBody>
      <SlideFooter left="Sunum 6 bölüm · 28 slayt · 45-60 dakika" />
    </Slide>
  );
}
