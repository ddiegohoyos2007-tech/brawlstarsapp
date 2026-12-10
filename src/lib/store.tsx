import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { baseData, getCachedMeta, loadMeta, REFRESH_MS } from '../api/brawlify';
import type { MetaData } from '../api/types';

interface Store {
  data: MetaData;
  loading: boolean;
  error?: string;
  refresh: () => void;
}

const Ctx = createContext<Store | null>(null);

export function MetaProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<MetaData>(() => getCachedMeta() ?? baseData());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  const run = useCallback(async (force: boolean) => {
    setLoading(true);
    const res = await loadMeta(force);
    setData(res.data);
    setError(res.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    run(false);
    // Actualización automática mientras la app esté abierta y al volver a ella.
    const timer = setInterval(() => run(false), REFRESH_MS);
    const onVisible = () => document.visibilityState === 'visible' && run(false);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onVisible);
    };
  }, [run]);

  return (
    <Ctx.Provider value={{ data, loading, error, refresh: () => run(true) }}>{children}</Ctx.Provider>
  );
}

export function useMeta(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useMeta fuera de MetaProvider');
  return s;
}
