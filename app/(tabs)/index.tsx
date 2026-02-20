import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { LabeledInput } from '@/components/labeled-input';
import { CountryPicker } from '@/components/country-picker';
import { SendButton } from '@/components/send-button';
import { useExchangeRates } from '@/hooks/use-exchange-rates';
import { useSendForm } from '@/hooks/use-send-form';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function SendScreen() {
  const { rates, loading: ratesLoading, error: ratesError } = useExchangeRates();
  const {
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
  } = useSendForm(rates);

  const rateStatusColor = useThemeColor({}, ratesError ? 'error' : 'placeholder');

  const rateDisplay = rates
    ? `1 USD = ${rates[selectedCountry.currency].toFixed(2)} ${selectedCountry.currency}`
    : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.heading}>
              Send Money
            </ThemedText>

            {(ratesLoading || ratesError) && (
              <ThemedText style={[styles.rateStatus, { color: rateStatusColor }]}>
                {ratesLoading ? 'Loading exchange rates…' : ratesError}
              </ThemedText>
            )}

            <LabeledInput
              label="First Name"
              value={firstName}
              onChangeText={setFirstName}
              error={errors.firstName}
              autoCapitalize="words"
              returnKeyType="next"
              testID="input-first-name"
            />
            <LabeledInput
              label="Last Name"
              value={lastName}
              onChangeText={setLastName}
              error={errors.lastName}
              autoCapitalize="words"
              returnKeyType="next"
              testID="input-last-name"
            />

            <View style={styles.phoneRow}>
              <CountryPicker
                selected={selectedCountry}
                onSelect={handleCountrySelect}
                containerStyle={styles.countryCol}
              />
              <LabeledInput
                label="Phone Number"
                value={phoneDigits}
                onChangeText={setPhoneDigits}
                onBlur={handlePhoneBlur}
                error={errors.phone}
                prefix={selectedCountry.dialPrefix}
                keyboardType="phone-pad"
                maxLength={selectedCountry.phoneDigits}
                returnKeyType="next"
                containerStyle={styles.phoneCol}
                testID="input-phone"
              />
            </View>

            <LabeledInput
              label="You send"
              value={usdAmount}
              onChangeText={setUsdAmount}
              error={errors.usdAmount}
              keyboardType="number-pad"
              maxLength={7}
              returnKeyType="done"
              placeholder="0"
              suffix="USD"
              testID="input-amount"
            />

            <LabeledInput
              label="They receive"
              value={convertedAmount ?? ''}
              placeholder="—"
              editable={false}
              suffix={selectedCountry.currency}
              testID="display-converted-amount"
            />

            {rateDisplay ? (
              <ThemedText style={styles.rateInfo}>{rateDisplay}</ThemedText>
            ) : null}

            <SendButton
              onPress={handleSend}
              loading={submitState !== 'idle'}
              disabled={!isFormDirty || ratesLoading || !!ratesError}
            />
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  container: { flex: 1, padding: 24 },
  heading: { marginBottom: 28, marginTop: 8 },
  rateStatus: { marginBottom: 12, fontSize: 13 },
  rateInfo: { fontSize: 13, opacity: 0.6, marginBottom: 16, marginTop: -8 },
  phoneRow: { flexDirection: 'row', gap: 8 },
  countryCol: { flex: 1 },
  phoneCol: { flex: 2 },
});
