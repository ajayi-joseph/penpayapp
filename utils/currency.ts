import type { CurrencyCode } from '@/constants/countries';

export function formatLocalAmount(
  usdAmount: number,
  rate: number,
  currency: CurrencyCode,
): string {
  const localAmount = usdAmount * rate;
  return `${localAmount.toFixed(2)} ${currency}`;
}
