import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../utils/colors";
import SwipeDeleteRow from "./SwipeDeleteRow";

export default function TagItem({
  tag,
  count,
  selected = false,
  onPress,
  onDelete,
  containerStyle,
}) {
  const wrapperStyle = [styles.container, containerStyle];

  const chip = (
    <View style={wrapperStyle}>
      <Pressable
        onPress={() => onPress?.(tag)}
        style={({ pressed }) => [
          styles.chip,
          selected && styles.selected,
          pressed && { opacity: 0.88 },
        ]}
      >
        <Text style={[styles.text, selected && styles.selectedText]}>
          {count == null ? `#${tag}` : `#${tag} (${count})`}
        </Text>
      </Pressable>
    </View>
  );

  if (!onDelete) {
    return chip;
  }

  return (
    <SwipeDeleteRow
      onDelete={() => onDelete(tag)}
      confirmTitle="是否要刪除標籤"
      confirmMessage="刪除後，所有卡片將移除此標籤。"
      onDeleteType="tag"
      borderRadius={999}
      containerStyle={wrapperStyle}
    >
      <View style={styles.container}>
        <Pressable
          onPress={() => onPress?.(tag)}
          style={({ pressed }) => [
            styles.chip,
            selected && styles.selected,
            pressed && { opacity: 0.88 },
          ]}
        >
          <Text style={[styles.text, selected && styles.selectedText]}>
            {`#${tag}`}
          </Text>
        </Pressable>
      </View>
    </SwipeDeleteRow>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    backgroundColor: colors.chipActive,
    borderColor: colors.accent,
  },
  text: {
    color: colors.textPrimary,
    fontWeight: "600",
  },
  selectedText: {
    color: colors.textPrimary,
    fontWeight: "800",
  },
});