import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { useMemo, useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { tagCountsFromCards } from "../utils/dates";
import { colors } from "../utils/colors";
import Chip from "./Chip";
import TagItem from "./TagItem";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function TagSelector({ cards, selectedTags = [], onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [createInput, setCreateInput] = useState("");

  const allTagsWithCounts = useMemo(() => {
    return tagCountsFromCards(cards);
  }, [cards]);

  const tagCountMap = useMemo(() => {
    return new Map(allTagsWithCounts.map(({ tag, count }) => [tag, count]));
  }, [allTagsWithCounts]);

  const filteredTags = useMemo(() => {
    const query = searchQuery.trim().toLowerCase().replace(/^#/, "");
    if (!query) return allTagsWithCounts;

    return allTagsWithCounts.filter(({ tag }) =>
      tag.toLowerCase().includes(query),
    );
  }, [allTagsWithCounts, searchQuery]);

  const createInputClean = createInput.trim().toLowerCase().replace(/^#/, "");
  const canCreate =
    createInputClean &&
    !selectedTags.some((t) => t.toLowerCase() === createInputClean) &&
    !allTagsWithCounts.some(
      ({ tag }) => tag.toLowerCase() === createInputClean,
    );

  const applyTags = (next) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onChange(next);
  };

  const toggleTag = (tag) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];
    applyTags(next);
  };

  const createTag = () => {
    if (!createInputClean) return;
    const newTag = createInputClean;
    const next = [...selectedTags, newTag];
    applyTags(next);
    setCreateInput("");
    setSearchQuery("");
  };

  const removeTag = (tag) => {
    const next = selectedTags.filter((item) => item !== tag);
    applyTags(next);
  };

  const handleToggleDropdown = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsOpen(!isOpen);
    setSearchQuery("");
    setCreateInput("");
  };

  return (
    <View style={styles.container}>
      <View style={styles.selectedRow}>
        {selectedTags.length === 0 ? (
          <Text style={styles.placeholderText}>尚未加入標籤</Text>
        ) : (
          selectedTags.map((tag) => (
            <TagItem
              key={tag}
              tag={tag}
              count={tagCountMap.get(tag)}
              selected
              onPress={toggleTag}
              onDelete={removeTag}
              containerStyle={styles.selectedTagItem}
            />
          ))
        )}
      </View>

      <Pressable onPress={handleToggleDropdown} style={styles.toggleButton}>
        <MaterialCommunityIcons
          name="tag-multiple"
          size={16}
          color={colors.textPrimary}
        />
        <Text style={styles.toggleText}>{isOpen ? "收起" : "編輯標籤"}</Text>
        <MaterialCommunityIcons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={16}
          color={colors.textPrimary}
        />
      </Pressable>

      {isOpen && (
        <View style={styles.dropdown}>
          <View style={styles.searchContainer}>
            <MaterialCommunityIcons
              name="magnify"
              size={16}
              color={colors.icon}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="搜尋標籤"
              placeholderTextColor={colors.textSecondary}
              style={styles.searchInput}
            />
          </View>

          <ScrollView
            style={styles.tagsScroll}
            contentContainerStyle={styles.tagsContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {filteredTags.length > 0 ? (
              filteredTags.map(({ tag, count }) => (
                <Pressable
                  key={tag}
                  onPress={() => toggleTag(tag)}
                  style={({ pressed }) => [
                    styles.tagRow,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <View style={styles.tagContent}>
                    <View
                      style={[
                        styles.checkbox,
                        selectedTags.includes(tag) && styles.checkboxActive,
                      ]}
                    >
                      {selectedTags.includes(tag) && (
                        <MaterialCommunityIcons
                          name="check"
                          size={12}
                          color={colors.textPrimary}
                        />
                      )}
                    </View>
                    <Text style={styles.tagName}>#{tag}</Text>
                  </View>
                  <Text style={styles.tagCount}>{count}</Text>
                </Pressable>
              ))
            ) : (
              <Text style={styles.emptyText}>
                {searchQuery ? "沒有符合的標籤" : "還沒有標籤"}
              </Text>
            )}

            {canCreate && (
              <Pressable
                onPress={createTag}
                style={({ pressed }) => [
                  styles.createTagRow,
                  pressed && { opacity: 0.7 },
                ]}
              >
                <View style={styles.createTagContent}>
                  <MaterialCommunityIcons
                    name="plus-circle-outline"
                    size={16}
                    color={colors.accent}
                  />
                  <Text style={styles.createTagText}>
                    建立 #{createInputClean}
                  </Text>
                </View>
              </Pressable>
            )}
          </ScrollView>

          <View style={styles.createInputContainer}>
            <TextInput
              value={createInput}
              onChangeText={setCreateInput}
              placeholder="新增標籤"
              placeholderTextColor={colors.textSecondary}
              style={styles.createInput}
              returnKeyType="done"
              returnKeyLabel="新增"
              onSubmitEditing={createTag}
            />
            {createInput ? (
              <Pressable onPress={createTag} style={styles.createBtn}>
                <MaterialCommunityIcons
                  name="plus"
                  size={18}
                  color={colors.textPrimary}
                />
              </Pressable>
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 8,
  },
  selectedRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    minHeight: 44,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  placeholderText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontStyle: "italic",
  },
  selectedTagItem: {
    marginBottom: 0,
  },
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#FAF8F4",
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  toggleText: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: "700",
  },
  dropdown: {
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    maxHeight: 340,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2EEE7",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.divider,
    marginHorizontal: 12,
    marginTop: 10,
    paddingHorizontal: 10,
    minHeight: 38,
  },
  searchInput: {
    flex: 1,
    marginLeft: 6,
    color: colors.textPrimary,
    fontSize: 13,
    paddingVertical: 8,
  },
  tagsScroll: {
    maxHeight: 200,
  },
  tagsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.card,
    marginBottom: 6,
  },
  tagContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  tagName: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
  },
  tagCount: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "600",
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    paddingVertical: 12,
  },
  createTagRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#FFF9E6",
    marginBottom: 6,
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: "dashed",
  },
  createTagContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  createTagText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "600",
  },
  createInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: "#FAF8F4",
  },
  createInput: {
    flex: 1,
    minHeight: 36,
    borderRadius: 8,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: 10,
    color: colors.textPrimary,
    fontSize: 13,
  },
  createBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
});
