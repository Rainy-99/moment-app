import { useMemo, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Screen from "../../components/Screen";
import AppHeader from "../../components/AppHeader";
import SectionTitle from "../../components/SectionTitle";
import SegmentedControl from "../../components/SegmentedControl";
import SearchBar from "../../components/SearchBar";
import TagItem from "../../components/TagItem";
import Toast from "../../components/Toast";
import { useAppStore } from "../../store/useAppStore";
import { tagCountsFromCards, toHumanDate, calcStreak } from "../../utils/dates";
import { colors } from "../../utils/colors";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function RelationScreen() {
  const cards = useAppStore((s) => s.cards);
  const deleteTag = useAppStore((s) => s.deleteTag);
  const [segment, setSegment] = useState("tag");
  const [query, setQuery] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const today = new Date();
  const streak = useMemo(() => calcStreak(cards), [cards]);

  const handleTagPress = () => {
    setToastVisible(true);
  };

  const handleToastHide = () => {
    setToastVisible(false);
  };

  const tags = useMemo(() => {
    const all = tagCountsFromCards(cards);
    const trimmed = query.trim().replace(/^#/, "");
    const filtered = all.filter(({ tag }) => tag.includes(trimmed));
    if (!trimmed) return all;
    const first = filtered.find((item) => item.tag === trimmed);
    return first
      ? [first, ...filtered.filter((item) => item.tag !== trimmed)]
      : filtered;
  }, [cards, query]);

  return (
    <Screen>
      <ScreenWrapper>
        <AppHeader
          dateLabel={toHumanDate(today)}
          streak={streak}
          total={cards.length}
        />
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <SectionTitle
            title="關聯"
            subtitle="標籤與地圖兩個區塊。預設停在 Tag。"
          />
          <SegmentedControl
            value={segment}
            onChange={setSegment}
            options={[
              { value: "tag", label: "Tag" },
              { value: "map", label: "Map" },
            ]}
          />

          {segment === "tag" ? (
            <>
              <View style={{ height: 14 }} />
              <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="搜尋標籤"
              />

              <View style={styles.grid}>
                {tags.map(({ tag, count }) => (
                  <TagItem
                    key={tag}
                    tag={tag}
                    count={count}
                    selected={query.trim().replace(/^#/, "") === tag}
                    onPress={handleTagPress}
                    onDelete={deleteTag}
                  />
                ))}
              </View>

              {tags.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>還沒有太多標籤</Text>
                  <Text style={styles.emptySub}>
                    慢慢記錄，標籤自然會長出一張關聯地圖。
                  </Text>
                </View>
              ) : null}
            </>
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>尚未開放，敬請期待</Text>
              <Text style={styles.emptySub}>
                Map 區塊先保留，之後可以接地圖、關聯視覺化或節點圖。
              </Text>
            </View>
          )}
        </ScrollView>
      </ScreenWrapper>
      <Toast
        visible={toastVisible}
        message="尚未開放，敬請期待"
        onHide={handleToastHide}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 16,
  },
  emptyBox: {
    marginTop: 18,
    backgroundColor: colors.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  emptyText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 6,
  },
  emptySub: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
});
