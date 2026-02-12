import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Универсальный хук загрузки данных.
 * - Отмена при размонтировании / смене deps (race condition safe)
 * - Stale-while-revalidate (при ошибке рефетча сохраняет старые данные)
 * - Опциональный polling (auto-refresh по интервалу)
 */
interface UseFetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

interface UseFetchOptions {
  /** Интервал авто-обновления в мс (0 = выключен) */
  pollingInterval?: number;
}

export function useFetch<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
  options: UseFetchOptions = {}
): UseFetchState<T> & { refetch: () => void } {
  const { pollingInterval = 0 } = options;

  const [state, setState] = useState<UseFetchState<T>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const lastDataRef = useRef<T | null>(null);
  const isCancelledRef = useRef(false);

  const load = useCallback(async () => {
    isCancelledRef.current = false;

    setState((prev) => ({
      data: prev.data ?? lastDataRef.current,
      isLoading: true,
      error: null,
    }));

    try {
      const result = await fetcher();
      if (isCancelledRef.current) return;

      lastDataRef.current = result;
      setState({ data: result, isLoading: false, error: null });
    } catch (err) {
      if (isCancelledRef.current) return;

      const message =
        err instanceof Error ? err.message : "Произошла ошибка при загрузке";
      setState({
        data: lastDataRef.current,
        isLoading: false,
        error: message,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Первоначальная загрузка + cleanup
  useEffect(() => {
    load();
    return () => {
      isCancelledRef.current = true;
    };
  }, [load]);

  // Polling — авто-рефреш по интервалу
  useEffect(() => {
    if (!pollingInterval || pollingInterval <= 0) return;

    const interval = setInterval(() => {
      load();
    }, pollingInterval);

    return () => clearInterval(interval);
  }, [load, pollingInterval]);

  return { ...state, refetch: load };
}
