import React, { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { COUNTRY_LIST, type Country } from '@/constants/countries';
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

interface CountryPickerProps {
  selected: Country;
  onSelect: (country: Country) => void;
  containerStyle?: ViewStyle;
}

export function CountryPicker({ selected, onSelect, containerStyle }: CountryPickerProps) {
  const [visible, setVisible] = useState(false);
  const bgColor = useThemeColor({}, 'inputBackground');
  const borderColor = useThemeColor({}, 'inputBorder');

  return (
    <View style={[styles.container, containerStyle]}>
      <ThemedText type="defaultSemiBold" style={styles.label}>
        Country
      </ThemedText>
      <Pressable
        style={[styles.selector, { backgroundColor: bgColor, borderColor }]}
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel={`Selected country: ${selected.name}. Tap to change.`}
      >
        <ThemedText style={styles.selectorText} numberOfLines={1}>
          {selected.name}
        </ThemedText>
        <ThemedText style={styles.chevron}>›</ThemedText>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <Pressable onPress={() => {}}>
            <ThemedView style={styles.sheet}>
              <ThemedText type="subtitle" style={styles.sheetTitle}>
                Select Country
              </ThemedText>
              <FlatList
                data={COUNTRY_LIST}
                keyExtractor={(item) => item.code}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <Pressable
                    style={[styles.option, item.code === selected.code && styles.optionSelected]}
                    onPress={() => {
                      onSelect(item);
                      setVisible(false);
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: item.code === selected.code }}
                  >
                    <ThemedText type={item.code === selected.code ? 'defaultSemiBold' : 'default'}>
                      {item.name} — {item.dialPrefix} ({item.currency})
                    </ThemedText>
                  </Pressable>
                )}
              />
            </ThemedView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { marginBottom: 6, fontSize: 14 },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
  },
  selectorText: { fontSize: 16 },
  chevron: { fontSize: 20, opacity: 0.5 },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  sheetTitle: { textAlign: 'center', marginBottom: 12 },
  option: { paddingVertical: 16, paddingHorizontal: 24 },
  optionSelected: { backgroundColor: `${Colors.light.tint}1a` },
});
