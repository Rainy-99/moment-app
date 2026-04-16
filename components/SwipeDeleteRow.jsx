import { useRef, useState } from "react";
import { View, StyleSheet, Pressable, Text } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { colors } from "../utils/colors";
import ConfirmSheet from "./ConfirmSheet";

export default function SwipeDeleteRow({
  children,
  onDelete,
  confirmTitle = "是否要刪除",
  confirmMessage = "刪除後將無法復原",
  borderRadius = 22,
}) {
  const swipeRef = useRef(null);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [width, setWidth] = useState(0);

  const handleOpen = () => {
    setConfirmVisible(true);
  };

  const handleConfirm = () => {
    setConfirmVisible(false);
    onDelete?.();
    swipeRef.current?.close();
  };

  const handleCancel = () => {
    setConfirmVisible(false);
    swipeRef.current?.close();
  };

  return (
    <>
      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={{ borderRadius, overflow: "hidden" }}
      >
        <Swipeable
          ref={swipeRef}
          renderRightActions={() => (
            <View
              style={{
                width, 
                backgroundColor: colors.danger,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "800" }}>刪除</Text>
            </View>
          )}
          overshootRight={false}
          rightThreshold={width * 0.5} //  50% 觸發
          onSwipeableRightOpen={handleOpen}
        >
          {children}
        </Swipeable>
      </View>

      <ConfirmSheet
        visible={confirmVisible}
        title={confirmTitle}
        message={confirmMessage}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
}
