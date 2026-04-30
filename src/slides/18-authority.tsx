import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import { GlassCard } from '@/components/primitives/glass-card';
import type { SlideCtx } from './types';

const liebherr = [
  { label: 'Sektörel basın', pct: 18, source: 'Cranes Today, Heavy Lift, KHL' },
  { label: 'Akademik / teknik', pct: 12, source: 'Üniversite, ResearchGate' },
  { label: 'Müşteri vaka', pct: 22, source: 'Kurumsal müşteri siteleri' },
  { label: 'Fuar / sergi', pct: 14, source: 'Bauma, Conexpo' },
  { label: 'Wikipedia / ansiklopedik', pct: 6, source: 'Bilgi siteleri' },
  { label: 'Haber kaynakları', pct: 8, source: 'Reuters, Bloomberg, FT' },
  { label: 'Diğer', pct: 20, source: 'Sosyal, dizin, partner' },
];

const tadano = [
  '2025 Manitex satın alması — büyük PR backlink dalgası',
  '2025 IHI Crane satın alması — Japon ekonomi basını sürekli mention',
  'Hello-Net IoT platformu — teknoloji bloglarında mention',
  'Sektör konferansları sponsorluğu — sponsor sayfaları do-follow',
  'Kurumsal sosyal sorumluluk (afet sonrası vinç bağışı vb.)',
];

const ourPlan = [
  '%40 ihracat lideri hikayesi sektör basınında değerlendirilmemiş — basın bülteni hattı',
  'Strenx + Hardox malzeme — SSAB ile co-marketing fırsatı',
  'Türkiye İhracatçılar Meclisi (TİM) ihracat liderleri programı',
  'Üniversite makine müh. bölümleri ile case study işbirlikleri',
];

export function AuthoritySlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Global · Otorite</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            Liebherr DR 81. <em className="not-italic text-bone-500">Backlink kaynaklarının anatomisi.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal delay={0.25}>
            <GlassCard variant="elevated">
              <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-1">Liebherr</p>
              <h3 className="text-2xl font-bold tracking-tight text-bone-100 mb-1">DR 81 · 2.85M aylık trafik</h3>
              <p className="text-xs text-bone-500 mb-5">Backlink kaynak dağılımı</p>
              <div className="space-y-3">
                {liebherr.map((l) => (
                  <div key={l.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-bone-200">{l.label}</span>
                      <span className="font-mono text-xs text-bone-100 nums-tabular">{l.pct}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/8 overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${l.pct * 4}%` }}
                      />
                    </div>
                    <span className="font-mono text-2xs text-bone-600 mt-1 block">{l.source}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.4}>
            <GlassCard variant="elevated">
              <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-1">Tadano</p>
              <h3 className="text-2xl font-bold tracking-tight text-bone-100 mb-1">DR 67 · 380K aylık trafik</h3>
              <p className="text-xs text-bone-500 mb-5">Backlink stratejisi</p>
              <ul className="space-y-3">
                {tadano.map((t, i) => (
                  <li key={i} className="text-sm text-bone-300 flex gap-3 leading-relaxed">
                    <span className="font-mono text-xs text-accent shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal delay={0.6}>
          <div className="mt-8 p-6 rounded-xl border border-accent/30 bg-accent/[0.05]">
            <p className="font-mono text-2xs tracking-widest uppercase text-accent mb-3">
              Uzmanlar Platform İçin Stratejik PR Hattı
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              {ourPlan.map((p, i) => (
                <div key={i} className="flex gap-3 text-sm text-bone-200 leading-relaxed">
                  <span className="font-mono text-2xs text-accent shrink-0 mt-1">{String(i + 1).padStart(2, '0')}</span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </SlideBody>
      <SlideFooter left="Backlink kategorizasyonu: Ahrefs Free + manuel referrer analizi" />
    </Slide>
  );
}
