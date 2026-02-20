import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View, type ViewStyle } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface LabeledInputProps extends TextInputProps {
  label: string;
  error?: string | null;
  prefix?: string;
  suffix?: string;
  containerStyle?: ViewStyle;
}

export function LabeledInput({ label, error, prefix, suffix, style, containerStyle, ...inputProps }: LabeledInputProps) {
  const textColor = useThemeColor({}, 'text');
  const bgColor = inputProps.editable === false
    ? useThemeColor({}, 'disabledInputBackground')
    : useThemeColor({}, 'inputBackground');
  const borderColor = error ? useThemeColor({}, 'error') : useThemeColor({}, 'inputBorder');
  const placeholderColor = useThemeColor({}, 'placeholder');

  return (
    <View style={[styles.container, containerStyle]}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        {label}
      </ThemedText>
      <View style={[styles.inputRow, { backgroundColor: bgColor, borderColor }]}>
        {prefix ? (
          <ThemedText type="defaultSemiBold" style={[styles.prefix, { color: textColor }]}>
            {prefix}
          </ThemedText>
        ) : null}
        <TextInput
          style={[styles.input, { color: textColor }, style]}
          placeholderTextColor={placeholderColor}
          {...inputProps}
        />
        {suffix ? (
          <ThemedText type="defaultSemiBold" style={[styles.suffix, { color: textColor }]}>
            {suffix}
          </ThemedText>
        ) : null}
      </View>
      {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { marginBottom: 6, fontSize: 14 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
  },
  prefix: { marginRight: 6, fontSize: 16 },
  suffix: { marginLeft: 6, fontSize: 16 },
  input: { flex: 1, fontSize: 16, height: '100%' },
  errorText: { marginTop: 4, fontSize: 13, color: '#d93025' },
});
