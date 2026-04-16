import { Pressable, StyleSheet } from "react-native";

export default function CardEditOverlay({ visible, onExitEdit }) {
  if (!visible) return null;

  return <Pressable style={styles.overlay} onPress={onExitEdit} />;
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
    zIndex: 1, 
  },
});
