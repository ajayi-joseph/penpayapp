import { formatLocalAmount } from '@/utils/currency';

describe('formatLocalAmount', () => {
  it('formats KES with correct decimal places', () => {
    expect(formatLocalAmount(10, 130.45, 'KES')).toBe('1304.50 KES');
  });

  it('formats NGN correctly', () => {
    expect(formatLocalAmount(1, 1500, 'NGN')).toBe('1500.00 NGN');
  });

  it('always shows exactly 2 decimal places', () => {
    expect(formatLocalAmount(1, 100, 'UGX')).toBe('100.00 UGX');
  });

  it('appends the correct currency code', () => {
    expect(formatLocalAmount(5, 200, 'TZS')).toContain('TZS');
  });

  it('handles large amounts', () => {
    expect(formatLocalAmount(1000, 130, 'KES')).toBe('130000.00 KES');
  });
});
