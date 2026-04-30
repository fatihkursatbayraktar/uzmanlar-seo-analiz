import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import type { SlideCtx } from './types';

const free = [
  ['Google Search Console + Analytics 4', 'kendi sitemiz için resmi veri'],
  ['Google PageSpeed / Lighthouse', 'performans + Core Web Vitals'],
  ['Ahrefs Backlink Checker (Free)', 'DR + Top 100 backlink'],
  ['SimilarWeb Free', 'trafik tahmini, ülke dağılımı'],
  ['Ubersuggest Free', 'günde 3 sorgu, kelime keşif'],
  ['Screaming Frog Free', '500 URL crawl'],
  ['BuiltWith / Wappalyzer', 'rakip teknoloji yığını'],
  ['Schema Validator + Rich Results', 'yapısal veri kontrolü'],
];

const pro = [
  ['Ahrefs Lite', '$129/ay', 'Sınırsız rakip, 500 takip'],
  ['SEMrush Pro', '$139/ay', '5.000 kelime izleme, sosyal, ads'],
  ['Screaming Frog Pro', '£239/yıl', 'Sınırsız URL crawl'],
  ['Sitebulb Pro', '£35/ay', 'Görsel teknik audit'],
  ['Hotjar Business', '$80/ay', 'Heatmap + session recording'],
  ['Surfer SEO', '$89/ay', 'İçerik AI optimizasyon'],
  ['Cloudflare Pro', '$25/ay', 'CDN + WAF + image optim'],
  ['HubSpot CRM Starter', '$20/kullanıcı', 'Lead → satış pipeline'],
];

export function ToolsSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Yatırım · Araç Yığını</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Bu sunum ücretsiz hazırlandı.{' '}
            <em className="not-italic text-bone-500">Sözleşme sonrası profesyonel set.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Reveal delay={0.25}>
            <div className="rounded-2xl border border-success/25 bg-success/[0.04] p-7 h-full">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-2xs tracking-widest uppercase text-success">
                  Şu Anki Set · Ücretsiz
                </span>
                <span className="text-2xl font-bold text-success">0 ₺/ay</span>
              </div>
              <ul className="space-y-2.5">
                {free.map(([name, desc]) => (
                  <li key={name} className="flex items-start gap-3">
                    <span className="text-success mt-1 shrink-0">›</span>
                    <div className="min-w-0">
                      <span className="block text-sm text-bone-100 font-medium">{name}</span>
                      <span className="text-2xs text-bone-500">{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="rounded-2xl border border-accent/30 bg-accent/[0.05] p-7 h-full">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-2xs tracking-widest uppercase text-accent">
                  Sözleşme Sonrası · Profesyonel
                </span>
                <span className="text-2xl font-bold text-accent">~17.500 ₺/ay</span>
              </div>
              <ul className="space-y-2.5">
                {pro.map(([name, price, desc]) => (
                  <li key={name} className="flex items-start gap-3">
                    <span className="text-accent mt-1 shrink-0">›</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm text-bone-100 font-medium">{name}</span>
                        <span className="font-mono text-xs text-bone-300 nums-tabular">{price}</span>
                      </div>
                      <span className="text-2xs text-bone-500">{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.6}>
          <div className="mt-6 p-5 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-2">Bayraktar Digital Sözü</p>
            <p className="text-sm text-bone-200 leading-relaxed">
              Bu araçların aboneliği <span className="text-bone-100 font-medium">hizmet bütçemize dahildir</span>{' '}
              — uzmanlarplatform üzerinde ek maliyet yoktur. Aboneler Bayraktar Digital'e aittir; tüm
              raporlar / ham veri / dashboardlar tarafınızla paylaşılır.
            </p>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Araç stack'i hizmet maliyetinin parçası · paylaşımlı erişim modeli" />
    </Slide>
  );
}
