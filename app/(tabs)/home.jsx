import { useMemo, useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, FlatList, useWindowDimensions, Keyboard } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import AppHeader from '../../components/AppHeader';
import SectionTitle from '../../components/SectionTitle';
import PrimaryButton from '../../components/PrimaryButton';
import CardItem from '../../components/CardItem';
import SwipeDeleteRow from '../../components/SwipeDeleteRow';
import ConfirmSheet from '../../components/ConfirmSheet';
import { useAppStore } from '../../store/useAppStore';
import { calcStreak, sameDay, sameMonthDay, toHumanDate } from '../../utils/dates';
import { colors } from '../../utils/colors';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const cards = useAppStore((s) => s.cards);
  const editingCardId = useAppStore((s) => s.editingCardId);
  const expandedCardId = useAppStore((s) => s.expandedCardId);
  const deleteTargetId = useAppStore((s) => s.deleteTargetId);
  const setDeleteTargetId = useAppStore((s) => s.setDeleteTargetId);
  const clearDeleteTargetId = useAppStore((s) => s.clearDeleteTargetId);
  const createDraftCard = useAppStore((s) => s.createDraftCard);
  const openEditor = useAppStore((s) => s.openEditor);
  const closeEditor = useAppStore((s) => s.closeEditor);
  const cancelDraftIfEmpty = useAppStore((s) => s.cancelDraftIfEmpty);
  const updateCardContent = useAppStore((s) => s.updateCardContent);
  const updateCardTags = useAppStore((s) => s.updateCardTags);
  const updateCardImages = useAppStore((s) => s.updateCardImages);
  const toggleExpandedCard = useAppStore((s) => s.toggleExpandedCard);
  const scrollRef = useRef(null);

  const today = new Date();
  const streak = useMemo(() => calcStreak(cards), [cards]);
  const total = cards.length;

  const todayCards = useMemo(() => {
    return cards.filter((card) => sameDay(card.createdAt, today)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [cards]);

  const sameDayCards = useMemo(() => {
    return cards.filter((card) => !sameDay(card.createdAt, today) && sameMonthDay(card.createdAt, today)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [cards]);

  const dateLabel = toHumanDate(today);

  useEffect(() => {
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      closeEditor();
    });
    return () => hideSub.remove();
  }, [closeEditor]);

  const handleAdd = () => {
    const id = createDraftCard();
    requestAnimationFrame(() => {
      const nextCards = useAppStore.getState().cards;
      const index = nextCards.findIndex((card) => card.id === id);
      if (index >= 0) {
        scrollRef.current?.scrollTo({ y: index * 140, animated: true });
      }
    });
  };

  const handleCancel = (id) => {
    closeEditor();
    cancelDraftIfEmpty(id);
  };

  const renderCard = (card) => (
    <SwipeDeleteRow
      key={card.id}
      onDelete={() => setDeleteTargetId(card.id)}
    >
      <CardItem
        card={card}
        cards={cards}
        width={width}
        isEditing={editingCardId === card.id}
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
  );

  return (
    <Screen>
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
          subtitle="同月同日的舊卡片，會自動整理在這裡。"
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

      <Pressable style={styles.fab} onPress={handleAdd}>
        <MaterialCommunityIcons name="plus" size={28} color="#222" />
      </Pressable>

      <ConfirmSheet
        visible={Boolean(deleteTargetId)}
        title="是否要刪除卡片"
        message="刪除後就會從首頁、時間軸與關聯標籤中一起移除。"
        confirmText="刪除"
        cancelText="取消"
        onConfirm={() => {
          if (deleteTargetId) {
            useAppStore.getState().deleteCard(deleteTargetId);
          }
        }}
        onCancel={clearDeleteTargetId}
      />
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
    fontWeight: '800',
    marginBottom: 6,
  },
  emptySub: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 96,
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
});
