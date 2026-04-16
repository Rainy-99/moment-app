import { useRef } from "react";
import { Pressable, Text, StyleSheet, Animated } from "react-native";
import { colors } from "../utils/colors";

export default function AnimatedChip({
  label,
  selected = false,
  onPress,
  count,
  borderRadius = 999,
  variant = "neutral",
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    if (variant !== "interactive") return;

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1.06,
        useNativeDriver: true,
        speed: 20,
        bounciness: 6,
      }),
      Animated.timing(bgAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (variant !== "interactive") return;

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 6,
      }),
      Animated.timing(bgAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const bgColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [selected ? colors.chipActive : colors.chip, "#F1BC1A4D"],
  });

  const displayText = count == null ? label : `${label} (${count})`;

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        backgroundColor:
          variant === "interactive"
            ? bgColor
            : selected
              ? colors.chipActive
              : colors.chip,
        borderRadius,
        borderWidth: 1,
        borderColor: selected ? colors.accent : colors.divider,
        marginBottom: 8,
      }}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.pressable}
      >
        <Text style={[styles.text, selected && styles.selectedText]}>
          {displayText}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.textPrimary,
    fontWeight: "600",
    fontSize: 14,
  },
  selectedText: {
    fontWeight: "800",
  },
});
