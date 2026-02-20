export interface ExchangeRates {
  KES: number;
  NGN: number;
  TZS: number;
  UGX: number;
}

export interface UseExchangeRatesResult {
  rates: ExchangeRates | null;
  loading: boolean;
  error: string | null;
}
