import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';

export default function SearchBar({ value, onChangeText, placeholder, onPressRightIcon, rightIcon = 'magnify' }) {
  return (
    <View style={styles.wrap}>
      <MaterialCommunityIcons name="magnify" size={18} color={colors.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
      />
      {onPressRightIcon ? (
        <Pressable onPress={onPressRightIcon} hitSlop={8}>
          <MaterialCommunityIcons name={rightIcon} size={20} color={colors.icon} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2EEE7',
    borderRadius: 16,
    paddingHorizontal: 14,
    minHeight: 46,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    color: colors.textPrimary,
    fontSize: 14,
    paddingVertical: 10,
  },
});
