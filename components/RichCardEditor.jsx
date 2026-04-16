import { View, Text, Pressable, StyleSheet, Keyboard } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../utils/colors';
import TagPickerModal from './TagPickerModal';

export default function RichCardEditor({
  card,
  cards,
  onChangeHtml,
  onChangeTags,
  onChangeImages,
  onCancel,
}) {
  const editorRef = useRef(null);
  const historyRef = useRef([card.contentHtml || '']);
  const historyIndexRef = useRef(0);
  const [tagPickerVisible, setTagPickerVisible] = useState(false);

  const currentTags = card.tags || [];
  const currentImages = card.images || [];

  useEffect(() => {
    const handler = Keyboard.addListener('keyboardDidHide', onCancel);
    return () => handler.remove();
  }, [onCancel]);

  useEffect(() => {
    historyRef.current = [card.contentHtml || ''];
    historyIndexRef.current = 0;
    if (editorRef.current) {
      editorRef.current.setContentHTML(card.contentHtml || '');
    }
  }, [card.id]);

  const pushHistory = (html) => {
    const stack = historyRef.current.slice(0, historyIndexRef.current + 1);
    stack.push(html);
    historyRef.current = stack;
    historyIndexRef.current = stack.length - 1;
  };

  const handleChange = (html) => {
    onChangeHtml(html);
    pushHistory(html);
  };

  const undo = () => {
    if (historyIndexRef.current <= 0) return;
    historyIndexRef.current -= 1;
    const html = historyRef.current[historyIndexRef.current] ?? '';
    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    const html = historyRef.current[historyIndexRef.current] ?? '';
    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
  };

  const insertImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: false,
      quality: 0.85,
    });

    if (result.canceled || !result.assets?.length) return;
    const uri = result.assets[0].uri;
    const nextImages = [...currentImages, uri];
    onChangeImages(nextImages);

    const html = `${card.contentHtml || ''}<p><img src="${uri}" style="max-width: 100%; border-radius: 16px;" /></p>`;
    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
    pushHistory(html);
  };

  const applyTags = (tags) => {
    onChangeTags(tags);
    setTagPickerVisible(false);
  };

  const toolbarActions = [
    actions.undo,
    actions.redo,
    actions.setBold,
    actions.setItalic,
    actions.setUnderline,
    actions.insertImage,
  ];

  return (
    <View style={styles.editorWrap}>
      <View style={styles.topRow}>
        <Pressable onPress={() => setTagPickerVisible(true)} style={styles.tagButton}>
          <MaterialCommunityIcons name="tag" size={18} color={colors.textPrimary} />
          <Text style={styles.tagButtonText}>Hashtag</Text>
        </Pressable>
        <View style={{ flex: 1 }} />
        <Pressable onPress={onCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </View>

      <RichToolbar
        getEditor={() => editorRef.current}
        actions={toolbarActions}
        iconTint={colors.icon}
        selectedIconTint={colors.accentDark}
        selectedButtonStyle={styles.selectedButton}
        style={styles.richToolbar}
        onPressAddImage={insertImage}
      />

      <RichEditor
        key={card.id}
        ref={editorRef}
        placeholder="開始寫下今天的內容..."
        initialContentHTML={card.contentHtml || ''}
        editorInitializedCallback={() => editorRef.current?.focusContentEditor()}
        onChange={handleChange}
        style={styles.richEditor}
        useContainer={false}
        initialHeight={190}
        editorStyle={{
          backgroundColor: colors.card,
          placeholderColor: colors.textSecondary,
          color: colors.textPrimary,
          caretColor: colors.accentDark,
          contentCSSText: 'font-size: 16px; line-height: 1.7; padding: 8px 12px;',
        }}
      />

      <View style={styles.tagPreview}>
        {currentTags.length === 0 ? (
          <Text style={styles.emptyText}>尚未加入標籤</Text>
        ) : (
          currentTags.map((tag) => (
            <View key={tag} style={styles.tagChip}>
              <Text style={styles.tagChipText}>#{tag}</Text>
            </View>
          ))
        )}
      </View>

      <TagPickerModal
        visible={tagPickerVisible}
        cards={cards}
        selectedTags={currentTags}
        onClose={() => setTagPickerVisible(false)}
        onApply={applyTags}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  editorWrap: {
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.divider,
    overflow: 'hidden',
    marginTop: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
    backgroundColor: '#FAF8F4',
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  tagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF2C8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  tagButtonText: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '800',
  },
  cancelBtn: {
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: '#FDE8E8',
  },
  cancelText: {
    color: colors.danger,
    fontWeight: '800',
  },
  richToolbar: {
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  selectedButton: {
    backgroundColor: '#FFF2C8',
  },
  richEditor: {
    minHeight: 200,
    backgroundColor: colors.card,
  },
  tagPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: '#FAF8F4',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  tagChip: {
    backgroundColor: colors.chipActive,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  tagChipText: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 12,
  },
});
