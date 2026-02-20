import { useEffect, useState } from 'react';
import { fetchExchangeRates } from '@/services/exchange-rate';
import type { ExchangeRates, UseExchangeRatesResult } from '@/types/exchange-rate';

export function useExchangeRates(): UseExchangeRatesResult {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchExchangeRates()
      .then((data) => {
        setRates(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Failed to load exchange rates');
        setLoading(false);
      });
  }, []);

  return { rates, loading, error };
}
