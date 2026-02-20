export type CountryCode = "KE" | "NG" | "TZ" | "UG";

export type CurrencyCode = "KES" | "NGN" | "TZS" | "UGX";

export interface Country {
  code: CountryCode;
  name: string;
  currency: CurrencyCode;
  dialPrefix: string;
  phoneDigits: number;
}

export const COUNTRIES: Record<CountryCode, Country> = {
  KE: {
    code: "KE",
    name: "Kenya",
    currency: "KES",
    dialPrefix: "+254",
    phoneDigits: 9,
  },
  NG: {
    code: "NG",
    name: "Nigeria",
    currency: "NGN",
    dialPrefix: "+234",
    phoneDigits: 7,
  },
  TZ: {
    code: "TZ",
    name: "Tanzania",
    currency: "TZS",
    dialPrefix: "+255",
    phoneDigits: 9,
  },
  UG: {
    code: "UG",
    name: "Uganda",
    currency: "UGX",
    dialPrefix: "+256",
    phoneDigits: 7,
  },
};

export const COUNTRY_LIST: Country[] = [
  COUNTRIES.KE,
  COUNTRIES.NG,
  COUNTRIES.TZ,
  COUNTRIES.UG,
];

export const DEFAULT_COUNTRY: Country = COUNTRIES.KE;
