jest.mock('@/constants/api', () => ({
  EXCHANGE_RATES_BASE_URL: 'https://openexchangerates.org/api/latest.json',
  EXCHANGE_RATE_SYMBOLS: 'KES,NGN,TZS,UGX',
  EXCHANGE_RATES_API_KEY: 'test-key',
}));

import { fetchExchangeRates } from '@/services/exchange-rate';

const mockFetch = jest.fn();
global.fetch = mockFetch;

const MOCK_RATES = { KES: 130, NGN: 1500, TZS: 2600, UGX: 3700 };

beforeEach(() => {
  mockFetch.mockReset();
});

describe('fetchExchangeRates', () => {
  it('returns parsed rates on success', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ rates: MOCK_RATES }),
    });

    const rates = await fetchExchangeRates();
    expect(rates).toEqual(MOCK_RATES);
  });

  it('includes the api key and symbols in the request URL', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ rates: MOCK_RATES }),
    });

    await fetchExchangeRates();
    const calledUrl: string = mockFetch.mock.calls[0][0];
    expect(calledUrl).toContain('app_id=test-key');
    expect(calledUrl).toContain('symbols=KES,NGN,TZS,UGX');
  });

  it('throws on a non-ok HTTP response', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 401, statusText: 'Unauthorized' });
    await expect(fetchExchangeRates()).rejects.toThrow('401');
  });

  it('throws when fetch rejects (network error)', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network request failed'));
    await expect(fetchExchangeRates()).rejects.toThrow('Network request failed');
  });
});
