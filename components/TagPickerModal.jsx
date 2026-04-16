import { Modal, View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { colors } from '../utils/colors';
import { tagCountsFromCards } from '../utils/dates';
import Chip from './Chip';

export default function TagPickerModal({ visible, cards, selectedTags, onClose, onApply }) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const tags = useMemo(() => {
    const all = tagCountsFromCards(cards);
    const filtered = all.filter(({ tag }) => tag.includes(query.trim().replace(/^#/, '')));
    return filtered;
  }, [cards, query]);

  const toggleTag = (tag) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];
    onApply(next);
  };

  const createTag = () => {
    const clean = draft.trim().replace(/^#/, '');
    if (!clean) return;
    if (!selectedTags.includes(clean)) {
      onApply([...selectedTags, clean]);
    }
    setDraft('');
  };

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Hashtag Picker</Text>
            <Pressable onPress={onClose}>
              <MaterialCommunityIcons name="close" size={22} color={colors.icon} />
            </Pressable>
          </View>

          <View style={styles.search}>
            <MaterialCommunityIcons name="magnify" size={18} color={colors.icon} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="搜尋標籤"
              placeholderTextColor={colors.textSecondary}
              style={styles.input}
            />
          </View>

          <ScrollView contentContainerStyle={styles.grid} keyboardShouldPersistTaps="handled">
            {tags.map(({ tag, count }) => (
              <Chip
                key={tag}
                label={tag}
                count={count}
                selected={selectedTags.includes(tag)}
                onPress={() => toggleTag(tag)}
              />
            ))}
            {tags.length === 0 ? <Text style={styles.empty}>沒有符合的標籤</Text> : null}
          </ScrollView>

          <View style={styles.createRow}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="新增標籤"
              placeholderTextColor={colors.textSecondary}
              style={styles.createInput}
              onSubmitEditing={createTag}
            />
            <Pressable onPress={createTag} style={styles.createBtn}>
              <Text style={styles.createText}>新增</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.26)',
  },
  sheet: {
    backgroundColor: colors.background,
    padding: 16,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    gap: 14,
    maxHeight: '82%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: 14,
    minHeight: 46,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    color: colors.textPrimary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingBottom: 10,
  },
  empty: {
    color: colors.textSecondary,
    marginTop: 8,
  },
  createRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  createInput: {
    flex: 1,
    minHeight: 46,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: 14,
    color: colors.textPrimary,
  },
  createBtn: {
    minHeight: 46,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: 16,
  },
  createText: {
    fontWeight: '800',
    color: '#222',
  },
});
