import { useEffect, useState } from 'react';
import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { CompetitorRadarChart } from '@/components/charts/competitor-radar';
import { loadCompetitors, type CompetitorData } from '@/lib/data';
import type { SlideCtx } from './types';

const traits = [
  { title: 'Çok dilli site', desc: '6-8 dil. WPML/Polylang ile yapılandırılmış. Hreflang doğru.' },
  { title: 'Schema zenginliği', desc: 'Product · FAQPage · Breadcrumb · Review aktif. Rich snippet alıyorlar.' },
  { title: 'Derin ürün sayfaları', desc: 'Teknik tablo + PDF spec + video + 3D + bayi sorgu.' },
  { title: 'Aktif blog', desc: 'Aylık 7-10 post. Trend, kullanım kılavuzu, vaka.' },
  { title: 'WhatsApp + Live Chat', desc: 'Mobile-first lead capture. Türkiye için kritik.' },
  { title: 'Bayi sayfaları', desc: 'Arnikon\'un 10 TR + 15 yurtdışı bayi sayfası, lokal SEO altın madeni.' },
];

export function LeadersRadarSlide({ ctx }: { ctx: SlideCtx }) {
  const [data, setData] = useState<CompetitorData | null>(null);
  useEffect(() => {
    loadCompetitors().then(setData);
  }, []);

  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yerel · Liderlerin Anatomisi</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Hidrokon, Arnikon, Erkin neden üstte? <em className="not-italic text-bone-500">7 boyutlu radar.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8">
          <Reveal delay={0.25} className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-ink-900/40 p-4 h-[460px]">
              {data ? <CompetitorRadarChart data={data} /> : null}
            </div>
          </Reveal>
          <Reveal delay={0.4} className="lg:col-span-2">
            <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-4">
              Liderlerin Ortak Özellikleri
            </p>
            <ul className="space-y-3">
              {traits.map((t, i) => (
                <li key={i} className="border-t border-white/8 pt-3 first:border-t-0 first:pt-0">
                  <span className="text-sm font-medium text-bone-100">{t.title}</span>
                  <span className="block text-xs text-bone-500 mt-1 leading-relaxed">{t.desc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 p-4 rounded-xl border border-accent/30 bg-accent/[0.05]">
              <span className="font-mono text-2xs tracking-widest uppercase text-accent block mb-1">
                Uzmanlarplatform Eksiği
              </span>
              <p className="text-xs text-bone-300 leading-relaxed">
                Sadece 2 dil · Schema zayıf · Blog pasif · Bayi sayfası yok · WhatsApp yok
              </p>
            </div>
          </Reveal>
        </div>
      </SlideBody>
      <SlideFooter left="Boyutlar: DR · trafik · sayfa · dil · blog · perf · schema (0-100 normalize)" />
    </Slide>
  );
}
