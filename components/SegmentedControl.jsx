import { View, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export default function SegmentedControl({ value, onChange, options }) {
  return (
    <View style={styles.wrap}>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <Pressable key={option.value} onPress={() => onChange(option.value)} style={[styles.item, active && styles.active]}>
            <Text style={[styles.text, active && styles.activeText]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: '#EDE7DE',
    padding: 4,
    borderRadius: 999,
    gap: 4,
  },
  item: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  active: {
    backgroundColor: colors.accent,
  },
  text: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  activeText: {
    color: '#222',
  },
});
