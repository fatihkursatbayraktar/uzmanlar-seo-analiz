import { motion } from 'framer-motion';
import { Slide } from '@/components/presentation/slide';
import type { SlideCtx } from './types';

export function CoverSlide(_: { ctx: SlideCtx }) {
  return (
    <Slide bg="cinematic">
      <div className="relative slide-stage flex flex-col">
        {/* Brand mark top */}
        <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-12 lg:px-20 pt-10">
          <div className="flex items-center gap-3">
            <span className="block w-2 h-2 rounded-full bg-accent" />
            <span className="font-mono text-2xs tracking-widest uppercase text-bone-300">
              Bayraktar Digital
            </span>
          </div>
          <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">
            Sektörel SEO ve Dijital Strateji · v1.0
          </span>
        </header>

        {/* Hero */}
        <div className="flex-1 flex items-end max-w-slide w-full mx-auto px-12 lg:px-20 pb-32 lg:pb-40">
          <div className="max-w-5xl">
            <motion.p
              className="font-mono text-eyebrow uppercase text-accent mb-10"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Mayıs 2026 · Stratejik Sunum
            </motion.p>
            <motion.h1
              className="text-hero font-bold tracking-display text-balance"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-gradient-accent">uzmanlarplatform.com</span>
              <br />
              için sektörel SEO ve <em className="not-italic text-accent">dijital büyüme</em> stratejisi.
            </motion.h1>
            <motion.p
              className="mt-12 text-xl md:text-2xl text-bone-400 font-light max-w-3xl text-pretty leading-snug"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Vinç sektöründe 26 firma karşılaştırmalı analiz, rakiplerin Google'da neden üst sırada
              olduğunun teknik teşhisi ve 12 aylık ölçülebilir büyüme yol haritası.
            </motion.p>
          </div>
        </div>

        {/* Footer meta */}
        <motion.footer
          className="absolute bottom-0 left-0 right-0 px-12 lg:px-20 pb-10 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            ['Hazırlayan', 'Bayraktar Digital'],
            ['Hazırlanan', 'Uzmanlar Platform A.Ş.'],
            ['Tarih', 'Mayıs 2026'],
            ['Sürüm', 'v1.0 · Sunum'],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1.5 border-t border-white/10 pt-4">
              <span className="font-mono text-2xs tracking-widest uppercase text-bone-600">{k}</span>
              <span className="text-base font-medium text-bone-200">{v}</span>
            </div>
          ))}
        </motion.footer>
      </div>
    </Slide>
  );
}
