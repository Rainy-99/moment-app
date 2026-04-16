import { Pressable, Text, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';

export default function PrimaryButton({ title, onPress, icon = 'plus', variant = 'filled', style }) {
  const filled = variant === 'filled';

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, filled ? styles.filled : styles.tonal, pressed && { opacity: 0.88 }, style]}>
      <View style={styles.inner}>
        {icon ? <MaterialCommunityIcons name={icon} size={22} color={filled ? '#222' : colors.textPrimary} /> : null}
        <Text style={[styles.title, !filled && { color: colors.textPrimary }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 16,
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    marginVertical: 6,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  filled: {
    backgroundColor: colors.accent,
  },
  tonal: {
    backgroundColor: '#F4E7C1',
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: '#222',
  },
});
