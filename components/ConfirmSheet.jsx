import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { colors } from "../utils/colors";

export default function ConfirmSheet({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "刪除",
  cancelText = "取消",
}) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.overlay} onPress={onCancel}>
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <Pressable style={[styles.button, styles.danger]} onPress={onConfirm}>
            <Text style={styles.dangerText}>{confirmText}</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={onCancel}>
            <Text style={styles.cancelText}>{cancelText}</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.26)",
  },
  sheet: {
    backgroundColor: colors.card,
    padding: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    gap: 12,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: "800",
  },
  message: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    minHeight: 48,
    borderRadius: 16,
    backgroundColor: "#F2EEE7",
    alignItems: "center",
    justifyContent: "center",
  },
  danger: {
    backgroundColor: "#FDE8E8",
  },
  dangerText: {
    color: colors.danger,
    fontWeight: "800",
    fontSize: 15,
  },
  cancelText: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 15,
  },
});
