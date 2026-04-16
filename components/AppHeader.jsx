import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

export default function AppHeader({ dateLabel, streak, total }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.date}>{dateLabel}</Text>
      <View style={styles.statsRow}>
        <Text style={styles.stat}>🔥 {streak}</Text>
        <Text style={styles.stat}>▣ {total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.header,
    paddingTop: 20,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  date: {
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  stat: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
});
