import { validateName, validatePhone, validateAmount, validateForm, hasErrors } from '@/utils/validation';
import { COUNTRIES } from '@/constants/countries';

const KE = COUNTRIES.KE;
const NG = COUNTRIES.NG;
const TZ = COUNTRIES.TZ;
const UG = COUNTRIES.UG;

describe('validateName', () => {
  it('returns null for a valid name', () => {
    expect(validateName('Joseph', 'First name')).toBeNull();
  });

  it('errors on empty string', () => {
    expect(validateName('', 'First name')).toMatch(/required/i);
  });

  it('errors on whitespace-only input', () => {
    expect(validateName('   ', 'First name')).toMatch(/required/i);
  });

  it('errors when fewer than 2 characters', () => {
    expect(validateName('A', 'First name')).toMatch(/at least 2/i);
  });

  it('errors on digits or special characters', () => {
    expect(validateName('Jos3ph', 'First name')).toMatch(/invalid/i);
  });

  it('accepts names with hyphens and apostrophes', () => {
    expect(validateName("O'Brien", 'First name')).toBeNull();
    expect(validateName('Mary-Jane', 'First name')).toBeNull();
  });

  it('includes the field label in the error message', () => {
    expect(validateName('', 'Last name')).toContain('Last name');
  });
});

describe('validatePhone', () => {
  it('accepts valid Kenya phone (9 digits)', () => {
    expect(validatePhone('712345678', KE)).toBeNull();
  });

  it('accepts valid Nigeria phone (7 digits)', () => {
    expect(validatePhone('8012345', NG)).toBeNull();
  });

  it('accepts valid Tanzania phone (9 digits)', () => {
    expect(validatePhone('612345678', TZ)).toBeNull();
  });

  it('accepts valid Uganda phone (7 digits)', () => {
    expect(validatePhone('7012345', UG)).toBeNull();
  });

  it('errors on empty input', () => {
    expect(validatePhone('', KE)).toMatch(/required/i);
  });

  it('errors on non-digit characters', () => {
    expect(validatePhone('71234567a', KE)).toMatch(/only digits/i);
  });

  it('errors when digits are too short', () => {
    expect(validatePhone('71234567', KE)).toMatch(/exactly 9/i);
  });

  it('errors when digits are too long', () => {
    expect(validatePhone('7123456789', KE)).toMatch(/exactly 9/i);
  });

  it('errors with wrong digit count for Nigeria', () => {
    expect(validatePhone('80123456', NG)).toMatch(/exactly 7/i);
  });

  it('includes the country name in the error', () => {
    expect(validatePhone('123', KE)).toContain('Kenya');
    expect(validatePhone('123', NG)).toContain('Nigeria');
    expect(validatePhone('123', TZ)).toContain('Tanzania');
    expect(validatePhone('123', UG)).toContain('Uganda');
  });
});

describe('validateAmount', () => {
  it('returns null for a valid integer', () => {
    expect(validateAmount('100')).toBeNull();
  });

  it('errors on empty string', () => {
    expect(validateAmount('')).toMatch(/required/i);
  });

  it('errors on decimal input', () => {
    expect(validateAmount('10.5')).toMatch(/whole number/i);
  });

  it('errors on negative numbers', () => {
    expect(validateAmount('-1')).toMatch(/whole number/i);
  });

  it('errors on zero', () => {
    expect(validateAmount('0')).toMatch(/greater than 0/i);
  });

  it('errors on non-numeric strings', () => {
    expect(validateAmount('abc')).toMatch(/whole number/i);
  });
});

describe('validateForm + hasErrors', () => {
  it('returns all nulls for fully valid input', () => {
    const result = validateForm('Joseph', 'Ajayi', '712345678', KE, '50');
    expect(hasErrors(result)).toBe(false);
  });

  it('returns errors for all invalid fields', () => {
    const result = validateForm('', '', '', KE, '');
    expect(hasErrors(result)).toBe(true);
    expect(result.firstName).not.toBeNull();
    expect(result.lastName).not.toBeNull();
    expect(result.phone).not.toBeNull();
    expect(result.usdAmount).not.toBeNull();
  });
});
