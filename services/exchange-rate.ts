import type { ExchangeRates } from '@/types/exchange-rate';
import {
  EXCHANGE_RATES_BASE_URL,
  EXCHANGE_RATE_SYMBOLS,
  EXCHANGE_RATES_API_KEY,
} from '@/constants/api';

export async function fetchExchangeRates(): Promise<ExchangeRates> {
  const url = `${EXCHANGE_RATES_BASE_URL}?app_id=${EXCHANGE_RATES_API_KEY}&symbols=${EXCHANGE_RATE_SYMBOLS}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rates: ${response.status}`);
  }

  const data = await response.json();
  return data.rates as ExchangeRates;
}
