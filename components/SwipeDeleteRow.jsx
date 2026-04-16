import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { colors } from '../utils/colors';

export default function SwipeDeleteRow({ children, onDelete }) {
  const renderRightActions = () => (
    <Pressable onPress={onDelete} style={styles.delete}>
      <Text style={styles.deleteText}>刪除</Text>
    </Pressable>
  );

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false} rightThreshold={80}>
      {children}
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  delete: {
    width: 88,
    marginBottom: 12,
    borderRadius: 22,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 15,
  },
});
