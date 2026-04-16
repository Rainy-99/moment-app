import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export default function Chip({ label, selected = false, onPress, count }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && { opacity: 0.88 }]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{count == null ? label : `${label} (${count})`}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  selected: {
    backgroundColor: colors.chipActive,
    borderColor: colors.accent,
  },
  text: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  selectedText: {
    color: colors.textPrimary,
    fontWeight: '800',
  },
});
