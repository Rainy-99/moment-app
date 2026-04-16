import { View, Text, Pressable, StyleSheet, Keyboard } from "react-native";
import { useEffect, useRef } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  RichEditor,
  RichToolbar,
  actions,
} from "react-native-pell-rich-editor";
import * as ImagePicker from "expo-image-picker";
import { colors } from "../utils/colors";
import TagSelector from "./TagSelector";

export default function RichCardEditor({
  card,
  cards,
  onChangeHtml,
  onChangeTags,
  onChangeImages,
  onCancel,
}) {
  const editorRef = useRef(null);
  const historyRef = useRef([card.contentHtml || ""]);
  const historyIndexRef = useRef(0);

  const currentTags = card.tags || [];
  const currentImages = card.images || [];

  useEffect(() => {
    const handler = Keyboard.addListener("keyboardDidHide", onCancel);
    return () => handler.remove();
  }, [onCancel]);

  useEffect(() => {
    historyRef.current = [card.contentHtml || ""];
    historyIndexRef.current = 0;
    editorRef.current?.setContentHTML(card.contentHtml || "");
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
    const html = historyRef.current[historyIndexRef.current] ?? "";
    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    const html = historyRef.current[historyIndexRef.current] ?? "";
    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
  };

  // 🔥 重點：base64 image
  const insertImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.5,
      base64: true,
    });

    if (result.canceled || !result.assets?.length) return;

    const asset = result.assets[0];

    if (!asset.base64) {
      console.warn("No base64 data");
      return;
    }

    const base64 = `data:image/jpeg;base64,${asset.base64}`;

    const nextImages = [...currentImages, base64];
    onChangeImages(nextImages);

    const html = `${card.contentHtml || ""}<p><img src="${base64}" style="max-width:100%;border-radius:16px;" /></p>`;

    onChangeHtml(html);
    editorRef.current?.setContentHTML(html);
    pushHistory(html);
  };

  return (
    <View style={styles.editorWrap}>
      {/* Header */}
      <View style={styles.topRow}>
        <View style={{ flex: 1 }} />
        <Pressable onPress={onCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>取消</Text>
        </Pressable>
      </View>

      <RichToolbar
        getEditor={() => editorRef.current}
        actions={[
          actions.undo,
          actions.redo,
          actions.setBold,
          actions.setItalic,
          actions.setUnderline,
          actions.insertImage,
        ]}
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
        initialContentHTML={card.contentHtml || ""}
        editorInitializedCallback={() =>
          editorRef.current?.focusContentEditor()
        }
        onChange={handleChange}
        style={styles.richEditor}
        useContainer={false}
        initialHeight={190}
        editorStyle={{
          backgroundColor: colors.card,
          placeholderColor: colors.textSecondary,
          color: colors.textPrimary,
          caretColor: colors.accentDark,
          contentCSSText: "font-size:16px;line-height:1.7;padding:8px 12px;",
        }}
      />

      {/* Tags */}
      <TagSelector
        cards={cards}
        selectedTags={currentTags}
        onChange={onChangeTags}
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
    overflow: "hidden",
    marginTop: 8,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
    backgroundColor: "#FAF8F4",
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  cancelBtn: {
    paddingHorizontal: 14,
    height: 24,
    borderRadius: 10,
    justifyContent: "center",
    backgroundColor: "#FDE8E8",
  },
  cancelText: {
    color: colors.danger,
    fontWeight: "800",
  },
  richToolbar: {
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  selectedButton: {
    backgroundColor: "#FFF2C8",
  },
  richEditor: {
    minHeight: 200,
    backgroundColor: colors.card,
  },
});
