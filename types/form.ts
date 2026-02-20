import type { Country } from '@/constants/countries';

export interface ValidationResult {
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  usdAmount: string | null;
}

export type SubmitState = 'idle' | 'loading' | 'success';

export interface UseSendFormResult {
  firstName: string;
  setFirstName: (v: string) => void;
  lastName: string;
  setLastName: (v: string) => void;
  selectedCountry: Country;
  handleCountrySelect: (country: Country) => void;
  phoneDigits: string;
  setPhoneDigits: (v: string) => void;
  handlePhoneBlur: () => void;
  usdAmount: string;
  setUsdAmount: (v: string) => void;
  errors: ValidationResult;
  submitState: SubmitState;
  convertedAmount: string | null;
  isFormDirty: boolean;
  handleSend: () => Promise<void>;
}
