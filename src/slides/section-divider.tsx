import { motion } from 'framer-motion';
import { Slide } from '@/components/presentation/slide';

interface DividerProps {
  num: string;
  kicker: string;
  title: string;
  subtitle: string;
}

export function SectionDivider({ num, kicker, title, subtitle }: DividerProps) {
  return (
    <Slide bg="cinematic">
      <div className="flex-1 flex items-center max-w-slide w-full mx-auto px-12 lg:px-32">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-baseline gap-6 mb-12"
          >
            <span className="text-[180px] lg:text-[220px] leading-none font-bold tracking-display text-bone-100/[0.08]">
              {num}
            </span>
            <span className="font-mono text-eyebrow uppercase text-accent">{kicker}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-hero-sm md:text-hero font-bold tracking-display text-balance"
          >
            <span className="text-gradient-accent">{title}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 text-xl md:text-2xl text-bone-400 max-w-3xl font-light leading-snug"
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </Slide>
  );
}

export const DivDiagnosis = () => (
  <SectionDivider
    num="02"
    kicker="Bölüm · Teşhis"
    title="uzmanlarplatform.com&#39;un mevcut SEO durumu."
    subtitle="Lighthouse skorları, teknik altyapı, içerik denetimi ve backlink profili. Reçete vermeden önce hastalığı teşhis edelim."
  />
);

export const DivLocal = () => (
  <SectionDivider
    num="03"
    kicker="Bölüm · Yerel"
    title="Türkiye 13 firma rakip SEO analizi."
    subtitle="Hidrokon, Arnikon, Erkin, Visan, Paksan, MPG ve diğer 7 firma. Neden Google&#39;da üstler, ne yapıyorlar, biz neyi farklı yapacağız."
  />
);

export const DivGlobal = () => (
  <SectionDivider
    num="04"
    kicker="Bölüm · Global"
    title="Global 13 firma rakip SEO analizi."
    subtitle="Liebherr, Palfinger, Hiab, Tadano, Manitowoc, Genie, Fassi ve diğer 6 firma. Global pazarın oynanma şekli."
  />
);

export const DivStrategy = () => (
  <SectionDivider
    num="05"
    kicker="Bölüm · Strateji"
    title="Yeni web sitesi ve 12 aylık yol haritası."
    subtitle="Bilgi mimarisi, UX, içerik takvimi, sprint bazlı 90/180/365 günlük plan ve KPI&#39;lar. Reçete vakti."
  />
);

export const DivInvestment = () => (
  <SectionDivider
    num="06"
    kicker="Bölüm · Yatırım"
    title="Yatırım ve sonraki adım."
    subtitle="Ücretsiz vs profesyonel araçlar, sözleşme sonrası ilk 30 günde ne teslim edeceğimiz."
  />
);
