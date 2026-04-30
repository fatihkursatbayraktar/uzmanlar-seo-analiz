import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { GlassCard, CardLabel } from '@/components/primitives/glass-card';
import { Cog, FileText, Link2, Sparkles } from 'lucide-react';
import type { SlideCtx } from './types';

const pillars = [
  {
    icon: Cog,
    label: 'Sütun 01',
    title: 'Teknik Altyapı',
    items: [
      'Next.js + Headless CMS (Strapi/Sanity)',
      'SSR/SSG ile LCP < 2s',
      'WebP/AVIF + lazy load',
      'HTTP/3 + Brotli',
      'Schema: Org · Product · FAQ · Breadcrumb · Review · Video · HowTo',
      'Hreflang tam matris (7 dil × 7)',
      'XML sitemap (image + video)',
      'CDN: Cloudflare Pro',
    ],
  },
  {
    icon: FileText,
    label: 'Sütun 02',
    title: 'İçerik Üretimi',
    items: [
      'Ürün sayfaları derinleştirme (40+ ürün × 7 dil)',
      'Vaka çalışmaları (yıl 1: 24 adet)',
      'Blog: haftada 2 post (104/yıl × TR/EN)',
      'Sektör rehberleri (TS EN 280, Strenx)',
      'YouTube video SEO (demo, fabrika turu)',
      'İhracat ülke sayfaları (10 ülke × 5 dil)',
      'SSS hub\'ı + indirilebilir PDF',
    ],
  },
  {
    icon: Link2,
    label: 'Sütun 03',
    title: 'Otorite (Backlink)',
    items: [
      'Sektör basını outreach (Cranes Today, KHL, Vertikal)',
      'SSAB Strenx co-marketing',
      'TİM ihracat liderleri programı',
      'Üniversite makine müh. case study',
      'Bauma/Conexpo fuar mention',
      'Cranepedia, Machinerypoint',
      'İhracat platformları (Made-in-Turkey, EuropePages)',
      'Müşteri başarı linkleri',
    ],
  },
  {
    icon: Sparkles,
    label: 'Sütun 04',
    title: 'UX + Dönüşüm',
    items: [
      'Ürün konfigüratörü (kasa+vinç eşleşmesi)',
      'Kapasite hesaplayıcı',
      'WhatsApp + Live Chat + Form 3\'lü',
      'Bayi/distribütör locator',
      '3D ürün görselleştirme',
      'Mobile-first redesign',
      'Multi-step lead form',
      'GA4 + Hotjar + CRM entegrasyonu',
    ],
  },
];

export function StrategyPillarsSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · Çerçeve</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-5xl text-balance">
            4 sütun. <em className="not-italic text-bone-500">Paralel sprintler. Tek sonuç.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.label} delay={0.25 + i * 0.08}>
                <GlassCard variant="elevated" className="h-full p-6">
                  <CardLabel number={String(i + 1).padStart(2, '0')} label={p.label} />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-accent/10 grid place-items-center">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-bone-100">{p.title}</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {p.items.map((item, j) => (
                      <li key={j} className="text-2xs text-bone-400 flex gap-2 leading-relaxed">
                        <span className="text-accent shrink-0">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.6}>
          <div className="mt-8 p-5 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="text-sm text-bone-200 leading-relaxed">
              <span className="font-mono text-2xs tracking-widest uppercase text-accent mr-3">Felsefe</span>
              4 sütun paralel ilerler. Tek başına teknik SEO, tek başına içerik, tek başına backlink yetmez.{' '}
              <span className="text-bone-100 font-medium">UX dönüşüm sütunu olmadan trafik artışı kâra dönüşmez.</span>
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Sprint metodolojisi: 2 haftalık · Bayraktar Digital + uzmanlarplatform iç ekibi ortak" />
    </Slide>
  );
}
