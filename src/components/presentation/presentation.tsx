import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, LayoutGrid } from 'lucide-react';
import { useKeyboardNav } from '@/hooks/use-keyboard-nav';
import { slides } from '@/slides';
import { cn } from '@/lib/utils';

export function Presentation() {
  const [index, setIndex] = useState(() => {
    const hash = parseInt(window.location.hash.replace('#/', ''), 10);
    return isNaN(hash) ? 0 : Math.max(0, Math.min(slides.length - 1, hash - 1));
  });
  const [overview, setOverview] = useState(false);
  const wheelLockRef = useRef(false);
  const touchStartX = useRef(0);

  const total = slides.length;
  const current = slides[index];

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goTo = useCallback(
    (i: number) => {
      setIndex(Math.max(0, Math.min(total - 1, i)));
      setOverview(false);
    },
    [total]
  );

  useKeyboardNav({
    onNext: goNext,
    onPrev: goPrev,
    onFirst: () => setIndex(0),
    onLast: () => setIndex(total - 1),
    onOverview: () => setOverview((o) => !o),
    enabled: !overview,
  });

  // URL hash sync
  useEffect(() => {
    window.location.hash = `/${index + 1}`;
  }, [index]);

  useEffect(() => {
    const handler = () => {
      const hash = parseInt(window.location.hash.replace('#/', ''), 10);
      if (!isNaN(hash)) setIndex(Math.max(0, Math.min(total - 1, hash - 1)));
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, [total]);

  // Wheel navigation (debounced)
  useEffect(() => {
    if (overview) return;
    const handler = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 30) return;
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) goNext();
      else goPrev();
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 750);
    };
    window.addEventListener('wheel', handler, { passive: true });
    return () => window.removeEventListener('wheel', handler);
  }, [goNext, goPrev, overview]);

  // Touch swipe
  useEffect(() => {
    if (overview) return;
    const start = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) < 60) return;
      if (dx < 0) goNext();
      else goPrev();
    };
    window.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('touchend', end, { passive: true });
    return () => {
      window.removeEventListener('touchstart', start);
      window.removeEventListener('touchend', end);
    };
  }, [goNext, goPrev, overview]);

  if (overview) {
    return <OverviewMode index={index} onPick={goTo} onClose={() => setOverview(false)} />;
  }

  const Slide = current.Component;
  const ctx = { index: index + 1, total, section: current.section };

  return (
    <div className="relative bg-ink text-bone">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-ink-700">
        <motion.div
          className="h-full bg-accent"
          initial={false}
          animate={{ width: `${((index + 1) / total) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={current.id} className="slide-stage">
          <Slide ctx={ctx} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom navigation HUD */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-3 py-2 rounded-full glass">
        <NavBtn onClick={goPrev} disabled={index === 0} aria={'Önceki'}>
          <ChevronLeft className="w-4 h-4" />
        </NavBtn>
        <span className="font-mono text-2xs tracking-wider text-bone-400 px-3 nums-tabular min-w-[68px] text-center">
          {String(index + 1).padStart(2, '0')} <span className="text-bone-600">/</span> {String(total).padStart(2, '0')}
        </span>
        <NavBtn onClick={goNext} disabled={index === total - 1} aria={'Sonraki'}>
          <ChevronRight className="w-4 h-4" />
        </NavBtn>
        <span className="w-px h-5 bg-white/10 mx-1" />
        <NavBtn onClick={() => setOverview(true)} aria={'Genel görünüm'}>
          <LayoutGrid className="w-4 h-4" />
        </NavBtn>
        <NavBtn
          onClick={() => {
            if (document.fullscreenElement) document.exitFullscreen();
            else document.documentElement.requestFullscreen();
          }}
          aria={'Tam ekran'}
        >
          <Maximize2 className="w-4 h-4" />
        </NavBtn>
      </div>
    </div>
  );
}

function NavBtn({
  children,
  onClick,
  disabled,
  aria,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  aria: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={aria}
      className={cn(
        'w-8 h-8 grid place-items-center rounded-full transition-all',
        'text-bone-300 hover:text-bone-100 hover:bg-white/5',
        'disabled:text-bone-600 disabled:hover:bg-transparent disabled:cursor-not-allowed'
      )}
    >
      {children}
    </button>
  );
}

function OverviewMode({
  index,
  onPick,
  onClose,
}: {
  index: number;
  onPick: (i: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="slide-stage overflow-y-auto p-12 bg-ink">
      <div className="max-w-slide mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="font-mono text-2xs tracking-widest uppercase text-bone-500 mb-2">
              Sunum Haritası
            </p>
            <h2 className="text-3xl font-bold tracking-display">
              {slides.length} Slayt · 6 Bölüm
            </h2>
          </div>
          <button
            onClick={onClose}
            className="font-mono text-xs tracking-wider text-bone-400 hover:text-bone-100 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 transition-colors"
          >
            ESC ile kapat
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => onPick(i)}
              className={cn(
                'group text-left aspect-video rounded-2xl border p-4 flex flex-col justify-between transition-all',
                i === index
                  ? 'border-accent bg-accent/10'
                  : 'border-white/8 bg-ink-900 hover:border-white/20 hover:bg-ink-800'
              )}
            >
              <span className="font-mono text-2xs tracking-wider text-bone-500 nums-tabular">
                {String(i + 1).padStart(2, '0')} · {s.section}
              </span>
              <span
                className={cn(
                  'text-sm font-medium tracking-tight text-pretty',
                  i === index ? 'text-bone-100' : 'text-bone-200 group-hover:text-bone-100'
                )}
              >
                {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
