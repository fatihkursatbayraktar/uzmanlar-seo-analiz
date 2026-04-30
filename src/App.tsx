import { Suspense, useEffect, useState } from 'react';
import { Presentation } from './components/presentation/presentation';
import { loadCompetitors, loadKeywords } from './lib/data';

export function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([loadCompetitors(), loadKeywords()])
      .then(() => setReady(true))
      .catch((e) => setError(String(e)));
  }, []);

  if (error) {
    return (
      <div className="slide-stage grid place-items-center bg-ink">
        <div className="text-center">
          <p className="font-mono text-2xs tracking-widest uppercase text-danger mb-3">Hata</p>
          <p className="text-bone-300">{error}</p>
        </div>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="slide-stage grid place-items-center bg-ink">
        <div className="flex flex-col items-center gap-6">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <p className="font-mono text-2xs tracking-widest uppercase text-bone-500">
            Veriler yükleniyor
          </p>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={null}>
      <Presentation />
    </Suspense>
  );
}
