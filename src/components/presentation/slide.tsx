import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SlideProps {
  children: ReactNode;
  className?: string;
  bg?: 'plain' | 'mesh' | 'mesh-soft' | 'cinematic' | 'grid';
}

const bgMap = {
  plain: 'bg-ink',
  mesh: 'bg-mesh-accent',
  'mesh-soft': 'bg-mesh-soft',
  cinematic: 'bg-mesh-cinematic',
  grid: 'bg-ink bg-grid-subtle',
};

export function Slide({ children, className, bg = 'plain' }: SlideProps) {
  return (
    <motion.section
      className={cn('slide-stage flex flex-col', bgMap[bg], className)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

interface SlideHeaderProps {
  index: number;
  total: number;
  section: string;
}

export function SlideHeader({ index, total, section }: SlideHeaderProps) {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-12 lg:px-16 pt-8">
      <div className="flex items-center gap-3">
        <span className="block w-2 h-2 rounded-full bg-accent" />
        <span className="font-mono text-2xs tracking-widest uppercase text-bone-500">
          Bayraktar Digital
        </span>
      </div>
      <span className="font-mono text-2xs tracking-widest uppercase text-bone-500 nums-tabular">
        {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')} · {section}
      </span>
    </header>
  );
}

interface SlideFooterProps {
  left?: string;
  right?: string;
}

export function SlideFooter({ left, right }: SlideFooterProps) {
  return (
    <footer className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-12 lg:px-16 pb-8 font-mono text-2xs tracking-wider uppercase text-bone-600">
      <span>{left ?? 'uzmanlarplatform.com'}</span>
      <span>{right ?? 'SEO Strateji Sunumu · Mayıs 2026'}</span>
    </footer>
  );
}

export function SlideBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex-1 flex flex-col justify-center max-w-slide w-full mx-auto px-12 lg:px-20 py-24', className)}>
      {children}
    </div>
  );
}
