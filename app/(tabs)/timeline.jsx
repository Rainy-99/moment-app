import { useMemo, useRef, useEffect, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  useWindowDimensions,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Screen from "../../components/Screen";
import AppHeader from "../../components/AppHeader";
import SectionTitle from "../../components/SectionTitle";
import SearchBar from "../../components/SearchBar";
import CardItem from "../../components/CardItem";
import TimelineCard from "../../components/TimelineCard";
import SwipeDeleteRow from "../../components/SwipeDeleteRow";
import { useAppStore } from "../../store/useAppStore";
import {
  formatSearchDate,
  groupByDateKey,
  toHumanDate,
  calcStreak,
} from "../../utils/dates";
import { colors } from "../../utils/colors";
import ScreenWrapper from "../../components/ScreenWrapper";
import CardEditOverlay from "../../components/CardEditOverlay";


export default function TimelineScreen() {
  const cards = useAppStore((s) => s.cards);
  const { width } = useWindowDimensions();
  const editingCardId = useAppStore((s) => s.editingCardId);
  const expandedCardId = useAppStore((s) => s.expandedCardId);
  const deleteCard = useAppStore((s) => s.deleteCard);
  const openEditor = useAppStore((s) => s.openEditor);
  const closeEditor = useAppStore((s) => s.closeEditor);
  const cancelDraftIfEmpty = useAppStore((s) => s.cancelDraftIfEmpty);
  const updateCardContent = useAppStore((s) => s.updateCardContent);
  const updateCardTags = useAppStore((s) => s.updateCardTags);
  const updateCardImages = useAppStore((s) => s.updateCardImages);
  const toggleExpandedCard = useAppStore((s) => s.toggleExpandedCard);
  const resetUIState = useAppStore((s) => s.resetUIState);
  const [searchDate, setSearchDate] = useState("");
  const [pickerVisible, setPickerVisible] = useState(false);
  const listRef = useRef(null);

  const sections = useMemo(() => groupByDateKey(cards), [cards]);
  const streak = useMemo(() => calcStreak(cards), [cards]);

  // Map each card to its section info (section index, item index, date label)
  const cardSectionMap = useMemo(() => {
    const map = new Map();
    sections.forEach((section, sectionIndex) => {
      section.data.forEach((card, itemIndex) => {
        map.set(card.id, {
          sectionIndex,
          itemIndex,
          isFirst: itemIndex === 0,
          isLast: itemIndex === section.data.length - 1,
          dateLabel: section.dateLabel,
        });
      });
    });
    return map;
  }, [sections]);

  useEffect(() => {
    if (!searchDate) return;
    const index = sections.findIndex(
      (section) => section.dateKey === searchDate,
    );
    if (index >= 0) {
      requestAnimationFrame(() => {
        listRef.current?.scrollToLocation({
          sectionIndex: index,
          itemIndex: 0,
          viewPosition: 0,
        });
      });
    }
  }, [searchDate, sections]);


  const today = new Date();

  // Reset UI state when screen gains focus
  useFocusEffect(
    useCallback(() => {
      resetUIState();
    }, [resetUIState]),
  );

  const handlePick = (event, date) => {
    if (event.type === "dismissed") {
      setPickerVisible(false);
      return;
    }
    const chosen = date || new Date();
    const key = formatSearchDate(chosen);
    setSearchDate(key);
    useAppStore.getState().setTimelineQuery(key);
    setPickerVisible(false);
  };

  const renderCard = ({ item }) => {
    const sectionInfo = cardSectionMap.get(item.id);
    if (!sectionInfo) return null;

    const isEditing = editingCardId === item.id;

    return (
      <TimelineCard
        key={item.id}
        isFirst={sectionInfo.isFirst}
        isLast={sectionInfo.isLast}
        dateLabel={sectionInfo.dateLabel}
      >
        <View style={{ marginBottom: 12 }}>
          <SwipeDeleteRow
            onDelete={() => deleteCard(item.id)}
            confirmTitle="是否要刪除卡片"
            confirmMessage="這張卡片會從所有頁面同步移除。"
            onDeleteType="card"
          >
            {isEditing && (
              <CardEditOverlay isEditing onExitEdit={closeEditor} />
            )}
            <CardItem
              card={item}
              cards={cards}
              width={width}
              isEditing={isEditing}
              isExpanded={expandedCardId === item.id}
              onPress={() => {}}
              onDoublePress={() => openEditor(item.id)}
              onCancelEdit={() => {
                closeEditor();
                cancelDraftIfEmpty(item.id);
              }}
              onChangeHtml={(html) => updateCardContent(item.id, html)}
              onChangeTags={(tags) => updateCardTags(item.id, tags)}
              onChangeImages={(images) => updateCardImages(item.id, images)}
              onToggleExpanded={() => toggleExpandedCard(item.id)}
            />
          </SwipeDeleteRow>
        </View>
      </TimelineCard>
    );
  };

  return (
    <Screen>
      <ScreenWrapper>
        <AppHeader
          dateLabel={toHumanDate(today)}
          streak={streak}
          total={cards.length}
        />
        <View style={styles.content}>
          <SectionTitle
            title="時間軸"
            subtitle="回顧過去，看看生活中有哪些值得被記錄的時刻吧。"
          />
          <SearchBar
            value={searchDate}
            onChangeText={setSearchDate}
            placeholder="搜尋日期"
            onPressRightIcon={() => setPickerVisible(true)}
            rightIcon="calendar-month"
          />
          <View style={{ flex: 1 }}>
            <View style={styles.globalLine} />
            <SectionList
              ref={listRef}
              sections={sections}
              keyExtractor={(item) => item.id}
              renderSectionHeader={() => null}
              renderItem={renderCard}
              stickySectionHeadersEnabled={false}
              contentContainerStyle={styles.list}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>目前還沒有卡片</Text>
                  <Text style={styles.emptySub}>
                    回首頁新增第一張卡片後，時間軸會自動出現。
                  </Text>
                </View>
              }
            />
          </View>
          {pickerVisible ? (
            <View style={styles.pickerWrap}>
              <DateTimePicker
                value={new Date()}
                mode="date"
                display="spinner"
                onChange={handlePick}
              />
            </View>
          ) : null}
        </View>
      </ScreenWrapper>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  list: {
    paddingTop: 12,
    paddingBottom: 130,
  },
  emptyBox: {
    backgroundColor: colors.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.divider,
    marginTop: 16,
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
  pickerWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },
  globalLine: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 18, // 🔥 對齊 timeline column 中心
    width: 2,
    backgroundColor: colors.divider,
  },
});
