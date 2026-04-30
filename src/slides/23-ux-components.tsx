import { Slide, SlideHeader, SlideBody, SlideFooter } from '@/components/presentation/slide';
import { Eyebrow } from '@/components/primitives/eyebrow';
import { Reveal } from '@/components/primitives/reveal';
import {
  Settings2,
  Calculator,
  MapPin,
  Award,
  MousePointerClick,
  Box,
  ListChecks,
  Smartphone,
  GraduationCap,
} from 'lucide-react';
import type { SlideCtx } from './types';

const items = [
  { icon: Settings2, t: 'Ürün Konfigüratörü', d: 'Kasa tipi (Iveco, MAN, Renault, Mercedes) → uygun vinç önerileri. SEO: 1.000+ uzun kuyruk URL.' },
  { icon: Calculator, t: 'Kapasite Hesaplayıcı', d: 'Yük + erişim + açı → uygun model + WLL diyagramı + PDF. "vinç tonajı hesaplama" 480/ay.' },
  { icon: MapPin, t: 'Bayi/Distribütör Locator', d: 'Harita + filtre. Her bayi NAP schema ile ayrı sayfa. Lokal SEO patlaması.' },
  { icon: Award, t: 'Vaka Çalışması Hub\'ı', d: 'Yıl 1: 24+ vaka. Müşteri logosu + alıntı + sayısal sonuç. Organik backlink kaynağı.' },
  { icon: MousePointerClick, t: 'Çoklu CTA Stratejisi', d: 'Form + WhatsApp + PDF + Video. Sticky mobile bar. ~%40 daha yüksek lead.' },
  { icon: Box, t: '3D Ürün Görselleştirme', d: 'model-viewer + GLB. 360° döndür. Dwell time 3-4x artar (ranking sinyali).' },
  { icon: ListChecks, t: 'Multi-Step B2B Form', d: 'Tek form yerine 3 adım. Tamamlanma %2.4 → ~%6. CRM entegrasyonu.' },
  { icon: Smartphone, t: 'Mobile-First Tasarım', d: 'Tek tık WhatsApp/telefon/video. LCP < 2s. B2B aramaların %58\'i mobilden.' },
  { icon: GraduationCap, t: 'Eğitim Merkezi', d: 'Operatör eğitim videoları, bakım kılavuzları. "Araç üstü vinç ehliyeti" 720/ay yakalanır.' },
];

export function UxComponentsSlide({ ctx }: { ctx: SlideCtx }) {
  return (
    <Slide bg="plain">
      <SlideHeader index={ctx.index} total={ctx.total} section={ctx.section} />
      <SlideBody>
        <Reveal>
          <Eyebrow accent>Strateji · UX/UI</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-display max-w-4xl text-balance">
            9 bileşen. <em className="not-italic text-bone-500">Sıralamayı dönüşüme çevirir.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <Reveal key={it.t} delay={0.2 + i * 0.05}>
                <div className="h-full rounded-2xl border border-white/8 bg-ink-900/60 p-6 hover:border-accent/30 transition-colors">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 grid place-items-center shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-2xs tracking-widest text-bone-500 block mb-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base font-bold tracking-tight text-bone-100">{it.t}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-bone-400 leading-relaxed">{it.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </SlideBody>
      <SlideFooter left="Tasarım sistemi: Atomic design · Figma kit · 12 sayfa wireframe + 12 high-fidelity yıl 1" />
    </Slide>
  );
}
