import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  useWindowDimensions,
  Keyboard,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import Screen from "../../components/Screen";
import ScreenWrapper from "../../components/ScreenWrapper";
import AppHeader from "../../components/AppHeader";
import SectionTitle from "../../components/SectionTitle";
import PrimaryButton from "../../components/PrimaryButton";
import CardItem from "../../components/CardItem";
import SwipeDeleteRow from "../../components/SwipeDeleteRow";

import { useAppStore } from "../../store/useAppStore";
import {
  calcStreak,
  sameDay,
  sameMonthDay,
  toHumanDate,
} from "../../utils/dates";
import { colors } from "../../utils/colors";

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const scrollRef = useRef(null);
  // Map to store refs for each card (cardId -> ref)
  const cardRefs = useRef({});

  const cards = useAppStore((s) => s.cards);
  const editingCardId = useAppStore((s) => s.editingCardId);
  const expandedCardId = useAppStore((s) => s.expandedCardId);

  const createDraftCard = useAppStore((s) => s.createDraftCard);
  const openEditor = useAppStore((s) => s.openEditor);
  const closeEditor = useAppStore((s) => s.closeEditor);
  const cancelDraftIfEmpty = useAppStore((s) => s.cancelDraftIfEmpty);

  const updateCardContent = useAppStore((s) => s.updateCardContent);
  const updateCardTags = useAppStore((s) => s.updateCardTags);
  const updateCardImages = useAppStore((s) => s.updateCardImages);

  const toggleExpandedCard = useAppStore((s) => s.toggleExpandedCard);
  const resetUIState = useAppStore((s) => s.resetUIState);
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);

  const today = new Date();
  const streak = useMemo(() => calcStreak(cards), [cards]);
  const total = cards.length;

  const todayCards = useMemo(() => {
    return cards
      .filter((card) => sameDay(card.createdAt, today))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [cards, today]);

  const sameDayCards = useMemo(() => {
    return cards
      .filter(
        (card) =>
          !sameDay(card.createdAt, today) &&
          sameMonthDay(card.createdAt, today),
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [cards, today]);

  const dateLabel = toHumanDate(today);

  // Reset UI state when screen gains focus
  useFocusEffect(
    useCallback(() => {
      resetUIState();
    }, [resetUIState]),
  );

  useEffect(() => {
    const sub = Keyboard.addListener("keyboardDidHide", () => {
      if (useAppStore.getState().editingCardId) {
        closeEditor();
      }
    });
    return () => sub.remove();
  }, [closeEditor]);

  // Clean up refs for deleted cards
  useEffect(() => {
    const allCardIds = new Set(cards.map((card) => card.id));
    const refKeys = Object.keys(cardRefs.current);

    refKeys.forEach((cardId) => {
      if (!allCardIds.has(cardId)) {
        delete cardRefs.current[cardId];
      }
    });
  }, [cards]);
  useEffect(() => {
    if (!editingCardId) return;

    requestAnimationFrame(() => {
      const cardRef = cardRefs.current[editingCardId];
      if (!cardRef || !scrollRef.current) return;

      cardRef.measureLayout(scrollRef.current, (x, y) => {
        scrollRef.current?.scrollTo({
          y: y - 12,
          animated: true,
        });
      });
    });
  }, [editingCardId]);

  const handleAdd = () => {
    const id = createDraftCard();

    // Wait for layout to complete, then scroll to the new card
    
  };

  const handleCancel = (id) => {
    closeEditor();
    cancelDraftIfEmpty(id);
  };

  const deleteCard = useAppStore((s) => s.deleteCard);

  const renderCard = (card) => {
    const isEditing = editingCardId === card.id;

    return (
      // Wrap card in View with ref to measure layout
      <View
        ref={(ref) => {
          if (ref) cardRefs.current[card.id] = ref;
        }}
        key={card.id}
        style={{ marginBottom: 12 }}
      >
        <SwipeDeleteRow
          onDelete={() => deleteCard(card.id)}
          confirmTitle="是否要刪除卡片"
          confirmMessage="刪除後就會從首頁、時間軸與關聯標籤中一起移除。"
          onDeleteType="card"
        >
          <CardItem
            card={card}
            cards={cards}
            width={width}
            isEditing={isEditing}
            isExpanded={expandedCardId === card.id}
            onPress={() => {}}
            onDoublePress={() => openEditor(card.id)}
            onCancelEdit={() => handleCancel(card.id)}
            onChangeHtml={(html) => updateCardContent(card.id, html)}
            onChangeTags={(tags) => updateCardTags(card.id, tags)}
            onChangeImages={(images) => updateCardImages(card.id, images)}
            onToggleExpanded={() => toggleExpandedCard(card.id)}
          />
        </SwipeDeleteRow>
      </View>
    );
  };

  return (
    <Screen>
      <ScreenWrapper disabled={isTagModalOpen}>
        <AppHeader dateLabel={dateLabel} streak={streak} total={total} />

        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <SectionTitle title="今天" subtitle="用一張卡片，把生活慢慢留回來" />

          <PrimaryButton
            title="新增卡片"
            onPress={handleAdd}
            icon="plus-circle-outline"
          />

          <View style={{ height: 20 }} />

          {todayCards.length > 0 ? (
            <View style={styles.list}>{todayCards.map(renderCard)}</View>
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>今天還沒有新卡片</Text>
              <Text style={styles.emptySub}>
                點一下上面的按鈕，先留下一張空白卡片。
              </Text>
            </View>
          )}

          <View style={styles.divider} />

          <SectionTitle
            title="去年的今天，你在做什麼？"
          />

          {sameDayCards.length > 0 ? (
            <View style={styles.list}>{sameDayCards.map(renderCard)}</View>
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>去年的今天，還沒有留下記錄</Text>
              <Text style={styles.emptySub}>
                從今天開始，慢慢累積會越來越完整。
              </Text>
            </View>
          )}

          <View style={{ height: 120 }} />
        </ScrollView>
      </ScreenWrapper>

      {/* FAB */}
      <Pressable style={styles.fab} onPress={handleAdd}>
        <MaterialCommunityIcons name="plus" size={28} color="#222" />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
  },
  list: {
    gap: 0,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 18,
  },
  emptyBox: {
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
  fab: {
    position: "absolute",
    right: 18,
    bottom: 96,
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
});
