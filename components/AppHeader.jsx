import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AppHeader({ dateLabel, streak, total }) {
  return (
    <View style={styles.wrap}>
      <SafeAreaView>
        <Text style={styles.date}>{dateLabel}</Text>
        <View style={styles.statsRow}>
          <Text style={styles.stat}>
            <MaterialCommunityIcons
              name="fire"
              color={colors.textPrimary}
              size={16}
            />{" "}
            {streak}
          </Text>
          <Text style={styles.stat}>
            <MaterialCommunityIcons
              name="card-multiple-outline"
              color={colors.textPrimary}
              size={16}
            />{" "}
            {total}
          </Text>
        </View>
      </SafeAreaView>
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
