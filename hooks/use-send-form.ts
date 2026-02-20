import { useState } from 'react';
import { Alert } from 'react-native';
import { DEFAULT_COUNTRY, type Country } from '@/constants/countries';
import { validateForm, hasErrors, validatePhone } from '@/utils/validation';
import { formatLocalAmount } from '@/utils/currency';
import type { ExchangeRates } from '@/types/exchange-rate';
import type { UseSendFormResult, ValidationResult, SubmitState } from '@/types/form';

const EMPTY_ERRORS: ValidationResult = {
  firstName: null,
  lastName: null,
  phone: null,
  usdAmount: null,
};

export function useSendForm(rates: ExchangeRates | null): UseSendFormResult {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phoneDigits, setPhoneDigits] = useState('');
  const [usdAmount, setUsdAmount] = useState('');
  const [errors, setErrors] = useState<ValidationResult>(EMPTY_ERRORS);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const parsedUsd = parseInt(usdAmount, 10);
  const convertedAmount =
    rates && !isNaN(parsedUsd) && parsedUsd > 0
      ? formatLocalAmount(parsedUsd, rates[selectedCountry.currency], selectedCountry.currency)
      : null;

  const isFormDirty =
    firstName.length > 0 || lastName.length > 0 || phoneDigits.length > 0 || usdAmount.length > 0;

  function handlePhoneBlur() {
    setErrors((prev) => ({ ...prev, phone: validatePhone(phoneDigits, selectedCountry) }));
  }

  function handleCountrySelect(country: Country) {
    setSelectedCountry(country);
    setPhoneDigits('');
    setErrors((prev) => ({ ...prev, phone: null }));
  }

  async function handleSend() {
    const validationResult = validateForm(firstName, lastName, phoneDigits, selectedCountry, usdAmount);
    setErrors(validationResult);
    if (hasErrors(validationResult)) return;

    setSubmitState('loading');
    await new Promise<void>((resolve) => setTimeout(resolve, 1500));
    setSubmitState('success');

    Alert.alert(
      'Transfer Sent!',
      `${convertedAmount} will be delivered to ${selectedCountry.dialPrefix}${phoneDigits}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setFirstName('');
            setLastName('');
            setPhoneDigits('');
            setUsdAmount('');
            setErrors(EMPTY_ERRORS);
            setSubmitState('idle');
          },
        },
      ],
    );
  }

  return {
    firstName, setFirstName,
    lastName, setLastName,
    selectedCountry, handleCountrySelect,
    phoneDigits, setPhoneDigits, handlePhoneBlur,
    usdAmount, setUsdAmount,
    errors,
    submitState,
    convertedAmount,
    isFormDirty,
    handleSend,
  };
}
