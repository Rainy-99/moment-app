import { useMemo, useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, SectionList, useWindowDimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Screen from '../../components/Screen';
import AppHeader from '../../components/AppHeader';
import SectionTitle from '../../components/SectionTitle';
import SearchBar from '../../components/SearchBar';
import CardItem from '../../components/CardItem';
import SwipeDeleteRow from '../../components/SwipeDeleteRow';
import ConfirmSheet from '../../components/ConfirmSheet';
import { useAppStore } from '../../store/useAppStore';
import { formatSearchDate, groupByDateKey, toHumanDate, calcStreak } from '../../utils/dates';
import { colors } from '../../utils/colors';

export default function TimelineScreen() {
  const cards = useAppStore((s) => s.cards);
  const { width } = useWindowDimensions();
  const editingCardId = useAppStore((s) => s.editingCardId);
  const expandedCardId = useAppStore((s) => s.expandedCardId);
  const setDeleteTargetId = useAppStore((s) => s.setDeleteTargetId);
  const clearDeleteTargetId = useAppStore((s) => s.clearDeleteTargetId);
  const deleteTargetId = useAppStore((s) => s.deleteTargetId);
  const openEditor = useAppStore((s) => s.openEditor);
  const closeEditor = useAppStore((s) => s.closeEditor);
  const cancelDraftIfEmpty = useAppStore((s) => s.cancelDraftIfEmpty);
  const updateCardContent = useAppStore((s) => s.updateCardContent);
  const updateCardTags = useAppStore((s) => s.updateCardTags);
  const updateCardImages = useAppStore((s) => s.updateCardImages);
  const toggleExpandedCard = useAppStore((s) => s.toggleExpandedCard);
  const [searchDate, setSearchDate] = useState('');
  const [pickerVisible, setPickerVisible] = useState(false);
  const listRef = useRef(null);

  const sections = useMemo(() => groupByDateKey(cards), [cards]);
  const streak = useMemo(() => calcStreak(cards), [cards]);

  useEffect(() => {
    if (!searchDate) return;
    const index = sections.findIndex((section) => section.dateKey === searchDate);
    if (index >= 0) {
      requestAnimationFrame(() => {
        listRef.current?.scrollToLocation({ sectionIndex: index, itemIndex: 0, viewPosition: 0 });
      });
    }
  }, [searchDate, sections]);

  const today = new Date();

  const handlePick = (event, date) => {
    if (event.type === 'dismissed') {
      setPickerVisible(false);
      return;
    }
    const chosen = date || new Date();
    const key = formatSearchDate(chosen);
    setSearchDate(key);
    useAppStore.getState().setTimelineQuery(key);
    setPickerVisible(false);
  };

  const renderCard = ({ item }) => (
    <SwipeDeleteRow key={item.id} onDelete={() => setDeleteTargetId(item.id)}>
      <CardItem
        card={item}
        cards={cards}
        width={width}
        isEditing={editingCardId === item.id}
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
  );

  return (
    <Screen>
      <AppHeader dateLabel={toHumanDate(today)} streak={streak} total={cards.length} />
      <View style={styles.content}>
        <SectionTitle title="時間軸" subtitle="依新增時間排序，最新在最上面。" />
        <SearchBar
          value={searchDate}
          onChangeText={setSearchDate}
          placeholder="搜尋日期"
          onPressRightIcon={() => setPickerVisible(true)}
          rightIcon="calendar-month"
        />

        <SectionList
          ref={listRef}
          sections={sections}
          keyExtractor={(item) => item.id}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionHeader}>{section.dateLabel}</Text>
          )}
          renderItem={renderCard}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>目前還沒有卡片</Text>
              <Text style={styles.emptySub}>回首頁新增第一張卡片後，時間軸會自動出現。</Text>
            </View>
          }
        />

        {pickerVisible ? (
          <View style={styles.pickerWrap}>
            <DateTimePicker value={new Date()} mode="date" display="spinner" onChange={handlePick} />
          </View>
        ) : null}
      </View>

      <ConfirmSheet
        visible={Boolean(deleteTargetId)}
        title="是否要刪除卡片"
        message="這張卡片會從所有頁面同步移除。"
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
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  list: {
    paddingTop: 12,
    paddingBottom: 130,
  },
  sectionHeader: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 10,
    paddingLeft: 4,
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
    fontWeight: '800',
    marginBottom: 6,
  },
  emptySub: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  pickerWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
});
