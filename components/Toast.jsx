import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { colors } from "../utils/colors";

export default function Toast({ message, visible, duration = 1500, onHide }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const hideTimerRef = useRef(null);
  const onHideRef = useRef(onHide);
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    onHideRef.current = onHide;
  }, [onHide]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      opacity.stopAnimation();
    };
  }, [opacity]);

  useEffect(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    opacity.stopAnimation();

    if (!visible) {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }).start(() => {
        setMounted(false);
      });
      return;
    }

    setMounted(true);
    opacity.setValue(0);

    Animated.timing(opacity, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      hideTimerRef.current = setTimeout(
        () => {
          Animated.timing(opacity, {
            toValue: 0,
            duration: 180,
            useNativeDriver: true,
          }).start(({ finished }) => {
            if (finished) {
              setMounted(false);
              onHideRef.current?.();
            }
          });
        },
        Math.max(duration, 300),
      );
    });
  }, [visible, message, duration, opacity]);

  if (!mounted) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          opacity,
        },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 80,
    left: "10%",
    right: "10%",
    backgroundColor: colors.textPrimary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  text: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
