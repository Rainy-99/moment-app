import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSeedCards } from "../utils/seed";
import { parseHtmlToText } from "../utils/dates";

const createId = () =>
  `card-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const nowISO = () => new Date().toISOString();

const hydrateNewCard = () => {
  const createdAt = nowISO();
  return {
    id: createId(),
    createdAt,
    updatedAt: createdAt,
    contentHtml: "",
    tags: [],
    images: [],
  };
};

export const useAppStore = create(
  persist(
    (set, get) => ({
      cards: createSeedCards(),
      editingCardId: null,
      expandedCardId: null,
      deleteTargetId: null,
      relationQuery: "",
      timelineQuery: "",
      timelinePickerVisible: false,

      createDraftCard: () => {
        const card = hydrateNewCard();
        set((state) => ({
          cards: [card, ...state.cards],
          editingCardId: card.id,
          expandedCardId: card.id,
        }));
        return card.id;
      },

      openEditor: (cardId) =>
        set({ editingCardId: cardId, expandedCardId: cardId }),

      closeEditor: () => set({ editingCardId: null }),

      cancelDraftIfEmpty: (cardId) => {
        const card = get().cards.find((item) => item.id === cardId);
        if (!card) return;

        const isEmpty =
          !parseHtmlToText(card.contentHtml) &&
          card.tags.length === 0 &&
          card.images.length === 0;
        if (isEmpty) {
          get().deleteCard(cardId);
        }
      },

      updateCard: (cardId, patch) => {
        set((state) => ({
          cards: state.cards.map((card) => {
            if (card.id !== cardId) return card;
            return {
              ...card,
              ...patch,
              updatedAt: nowISO(),
            };
          }),
        }));
      },

      updateCardContent: (cardId, contentHtml) => {
        get().updateCard(cardId, { contentHtml });
      },

      updateCardTags: (cardId, tags) => {
        get().updateCard(cardId, { tags: [...new Set(tags)] });
      },

      updateCardImages: (cardId, images) => {
        get().updateCard(cardId, { images });
      },

      deleteCard: (cardId) => {
        set((state) => ({
          cards: state.cards.filter((card) => card.id !== cardId),
          editingCardId:
            state.editingCardId === cardId ? null : state.editingCardId,
          expandedCardId:
            state.expandedCardId === cardId ? null : state.expandedCardId,
          deleteTargetId: null,
        }));
      },

      toggleExpandedCard: (cardId) => {
        set((state) => ({
          expandedCardId: state.expandedCardId === cardId ? null : cardId,
        }));
      },

      setDeleteTargetId: (cardId) => set({ deleteTargetId: cardId }),

      clearDeleteTargetId: () => set({ deleteTargetId: null }),

      setRelationQuery: (text) => set({ relationQuery: text }),

      setTimelineQuery: (text) => set({ timelineQuery: text }),

      setTimelinePickerVisible: (visible) =>
        set({ timelinePickerVisible: visible }),

      setTagPickerModalOpen: (open) => set({ tagPickerModalOpen: open }),

      ensureTagExists: (tagName) => {
        const clean = tagName.trim().replace(/^#/, "");
        if (!clean) return;
        const cards = get().cards;
        const exists = cards.some((card) => card.tags.includes(clean));
        if (exists) return;
        const card = hydrateNewCard();
        card.contentHtml = `<p>${clean}</p>`;
        card.tags = [clean];
        set((state) => ({
          cards: [card, ...state.cards],
        }));
      },

      deleteTag: (tagName) => {
        const clean = tagName.trim().replace(/^#/, "");
        if (!clean) return;

        set((state) => ({
          cards: state.cards
            .map((card) => {
              // Remove tag from card's tags array
              const filteredTags = card.tags.filter((t) => t !== clean);
              return {
                ...card,
                tags: filteredTags,
              };
            })
            // Remove cards that have no content and no tags after deletion
            .filter((card) => {
              const hasContent =
                card.contentHtml && card.contentHtml.trim() !== "";
              const hasTags = card.tags.length > 0;
              const hasImages = card.images.length > 0;
              return hasContent || hasTags || hasImages;
            }),
        }));
      },

      resetUIState: () =>
        set({
          editingCardId: null,
          expandedCardId: null,
          deleteTargetId: null,
          timelinePickerVisible: false,
        }),
    }),
    {
      name: "moment-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        cards: state.cards,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        const todayKey = toDateKey(new Date());

        const hasTodayCard = state.cards?.some(
          (c) => toDateKey(c.createdAt) === todayKey,
        );

        if (!hasTodayCard) {
          state.cards = createSeedCards();
        }
      },
    },
  ),
);
