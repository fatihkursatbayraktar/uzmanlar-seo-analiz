import { useEffect } from 'react';

interface NavOptions {
  onNext: () => void;
  onPrev: () => void;
  onFirst?: () => void;
  onLast?: () => void;
  onOverview?: () => void;
  enabled?: boolean;
}

export function useKeyboardNav({ onNext, onPrev, onFirst, onLast, onOverview, enabled = true }: NavOptions) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          onNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          onPrev();
          break;
        case 'Home':
          e.preventDefault();
          onFirst?.();
          break;
        case 'End':
          e.preventDefault();
          onLast?.();
          break;
        case 'Escape':
        case 'o':
        case 'O':
          e.preventDefault();
          onOverview?.();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          if (document.fullscreenElement) {
            document.exitFullscreen();
          } else {
            document.documentElement.requestFullscreen();
          }
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onNext, onPrev, onFirst, onLast, onOverview, enabled]);
}
