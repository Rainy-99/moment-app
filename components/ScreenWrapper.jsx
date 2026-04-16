import { Keyboard, Pressable } from "react-native";
import { useAppStore } from "../store/useAppStore";

export default function ScreenWrapper({ children }) {
  const closeEditor = useAppStore((s) => s.closeEditor);

  const handlePress = () => {
    if (useAppStore.getState().editingCardId) {
      Keyboard.dismiss();
      closeEditor();
    }
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={handlePress}>
      {children}
    </Pressable>
  );
}
