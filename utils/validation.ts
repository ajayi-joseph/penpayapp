import type { Country } from "@/constants/countries";
import type { ValidationResult } from "@/types/form";

export function validateName(value: string, fieldLabel: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return `${fieldLabel} is required`;
  }
  if (trimmed.length < 2) {
    return `${fieldLabel} must be at least 2 characters`;
  }
  if (!/^[A-Za-z\s'\-]+$/.test(trimmed)) {
    return `${fieldLabel} contains invalid characters`;
  }
  return null;
}

export function validatePhone(digits: string, country: Country): string | null {
  const trimmed = digits.trim();
  if (trimmed.length === 0) {
    return "Phone number is required";
  }
  if (!/^\d+$/.test(trimmed)) {
    return "Phone number must contain only digits";
  }
  if (trimmed.length !== country.phoneDigits) {
    return `Phone number must be exactly ${country.phoneDigits} digits for ${country.name} (after ${country.dialPrefix})`;
  }
  return null;
}

const MAX_SEND_USD = 1_000_000;

export function validateAmount(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "Amount is required";
  }
  if (!/^\d+$/.test(trimmed)) {
    return "Amount must be a whole number";
  }
  const amount = parseInt(trimmed, 10);
  if (amount <= 0) {
    return "Amount must be greater than 0";
  }
  if (amount > MAX_SEND_USD) {
    return `Amount cannot exceed $${MAX_SEND_USD.toLocaleString()}`;
  }
  return null;
}

export function validateForm(
  firstName: string,
  lastName: string,
  phoneDigits: string,
  country: Country,
  usdAmount: string,
): ValidationResult {
  return {
    firstName: validateName(firstName, "First name"),
    lastName: validateName(lastName, "Last name"),
    phone: validatePhone(phoneDigits, country),
    usdAmount: validateAmount(usdAmount),
  };
}

export function hasErrors(result: ValidationResult): boolean {
  return Object.values(result).some((e) => e !== null);
}
