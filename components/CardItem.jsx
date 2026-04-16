import { View, Text, Pressable, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useEffect, useMemo, useRef } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import RenderHTML from 'react-native-render-html';
import { colors } from '../utils/colors';
import { parseHtmlToText, truncatePreview } from '../utils/dates';
import RichCardEditor from './RichCardEditor';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function CardItem({
  card,
  cards,
  width,
  isEditing,
  isExpanded,
  onPress,
  onDoublePress,
  onCancelEdit,
  onChangeHtml,
  onChangeTags,
  onChangeImages,
  onToggleExpanded,
  dragDeleteAction,
}) {
  const lastTap = useRef(0);

  const previewText = useMemo(() => truncatePreview(parseHtmlToText(card.contentHtml), 20), [card.contentHtml]);
  const hasImage = (card.images?.length || 0) > 0 || /<img\b/i.test(card.contentHtml || '');

  const handlePress = () => {
    const now = Date.now();
    if (now - lastTap.current < 260) {
      lastTap.current = 0;
      onDoublePress?.();
      return;
    }
    lastTap.current = now;
    onPress?.();
    if (!isEditing) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      onToggleExpanded?.();
    }
  };

  return (
    <Pressable onPress={handlePress} style={({ pressed }) => [styles.wrap, pressed && !isEditing && { opacity: 0.96 }]}>
      <View style={styles.topLine}>
        <View style={styles.meta}>
          {isEditing ? <Text style={styles.editing}>編輯中</Text> : <Text style={styles.time}>{new Date(card.createdAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}</Text>}
        </View>

        {!isEditing ? (
          <View style={styles.tagsRow}>
            {dragDeleteAction}
          </View>
        ) : null}
      </View>

      {isEditing ? (
        <RichCardEditor
          card={card}
          cards={cards}
          onChangeHtml={(html) => onChangeHtml(html)}
          onChangeTags={(tags) => onChangeTags(tags)}
          onChangeImages={(images) => onChangeImages(images)}
          onCancel={onCancelEdit}
        />
      ) : (
        <View style={styles.previewArea}>
          <View style={styles.previewRow}>
            {hasImage ? <MaterialCommunityIcons name="image-outline" size={16} color={colors.icon} style={{ marginRight: 6 }} /> : null}
            <Text style={styles.previewText} numberOfLines={2}>
              {previewText}
            </Text>
          </View>

          {isExpanded ? (
            <View style={styles.expanded}>
              {card.images?.length ? (
                <View style={styles.imageRow}>
                  {card.images.map((uri) => (
                    <View key={uri} style={styles.imageBox}>
                      <MaterialCommunityIcons name="image" size={16} color={colors.icon} />
                      <Text style={styles.imageLabel}>圖片</Text>
                    </View>
                  ))}
                </View>
              ) : null}
              <View style={{ marginTop: 10 }}>
                <RenderHTML
                  contentWidth={width}
                  source={{ html: card.contentHtml || '<p></p>' }}
                  baseStyle={{ color: colors.textPrimary, fontSize: 15, lineHeight: 24 }}
                />
              </View>
              <View style={styles.tagRow}>
                {(card.tags || []).map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      )}

      {!isEditing ? (
        <View style={styles.footer}>
          <Text style={styles.footerText}>{(card.tags || []).map((tag) => `#${tag}`).join('  ')}</Text>
          <Text style={styles.footerText}>{new Date(card.updatedAt).toLocaleDateString('zh-TW')}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  meta: {
    flex: 1,
  },
  time: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  editing: {
    color: colors.accentDark,
    fontSize: 12,
    fontWeight: '800',
  },
  previewArea: {},
  previewRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  previewText: {
    color: colors.textPrimary,
    fontSize: 15,
    lineHeight: 24,
    flex: 1,
  },
  expanded: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  imageRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  imageBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: '#F2EEE7',
  },
  imageLabel: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: colors.chipActive,
    borderRadius: 999,
  },
  tagText: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  footer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 11,
  },
});
