import { View, Text, StyleSheet } from "react-native";
import { colors } from "../utils/colors";

const LEFT_WIDTH = 36;
const LINE_WIDTH = 2;

export default function TimelineCard({ isFirst, dateLabel, children }) {
  return (
    <View style={styles.container}>
      {/* 日期 row */}
      {isFirst && (
        <View style={styles.dateRow}>
          <View style={styles.timelineColumn}>
            <View style={styles.dot} />
          </View>
          <Text style={styles.dateLabel}>{dateLabel}</Text>
        </View>
      )}

      {/* 卡片 */}
      <View style={styles.row}>
        <View style={styles.timelineColumn} />
        <View style={styles.cardColumn}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  timelineColumn: {
    width: LEFT_WIDTH,
    alignItems: "center",
  },

  dateLabel: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "800",
    marginLeft: 4,
  },

  row: {
    flexDirection: "row",
  },

  cardColumn: {
    flex: 1,
    paddingRight: 4,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
});
