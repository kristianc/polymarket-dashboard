import { useState, useCallback } from "react";
import type { AppState, Category, SavedEvent } from "../types";

const STORAGE_KEY = "polymarket-dashboard";

const CATEGORY_COLORS = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-cyan-500",
  "bg-orange-500",
  "bg-pink-500",
];

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { categories: [], savedEvents: [] };
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useStorage() {
  const [state, setState] = useState<AppState>(loadState);

  const persist = useCallback((next: AppState) => {
    setState(next);
    saveState(next);
  }, []);

  const addCategory = useCallback(
    (name: string) => {
      const color = CATEGORY_COLORS[state.categories.length % CATEGORY_COLORS.length];
      const category: Category = { id: crypto.randomUUID(), name, color };
      persist({ ...state, categories: [...state.categories, category] });
      return category;
    },
    [state, persist]
  );

  const removeCategory = useCallback(
    (id: string) => {
      persist({
        categories: state.categories.filter((c) => c.id !== id),
        savedEvents: state.savedEvents.map((e) =>
          e.categoryId === id ? { ...e, categoryId: null } : e
        ),
      });
    },
    [state, persist]
  );

  const renameCategory = useCallback(
    (id: string, name: string) => {
      persist({
        ...state,
        categories: state.categories.map((c) =>
          c.id === id ? { ...c, name } : c
        ),
      });
    },
    [state, persist]
  );

  const saveEvent = useCallback(
    (eventId: string, categoryId: string | null = null) => {
      if (state.savedEvents.some((e) => e.eventId === eventId)) return;
      const saved: SavedEvent = {
        eventId,
        categoryId,
        addedAt: new Date().toISOString(),
      };
      persist({ ...state, savedEvents: [...state.savedEvents, saved] });
    },
    [state, persist]
  );

  const unsaveEvent = useCallback(
    (eventId: string) => {
      persist({
        ...state,
        savedEvents: state.savedEvents.filter((e) => e.eventId !== eventId),
      });
    },
    [state, persist]
  );

  const moveEvent = useCallback(
    (eventId: string, categoryId: string | null) => {
      persist({
        ...state,
        savedEvents: state.savedEvents.map((e) =>
          e.eventId === eventId ? { ...e, categoryId } : e
        ),
      });
    },
    [state, persist]
  );

  const isEventSaved = useCallback(
    (eventId: string) => state.savedEvents.some((e) => e.eventId === eventId),
    [state]
  );

  return {
    categories: state.categories,
    savedEvents: state.savedEvents,
    addCategory,
    removeCategory,
    renameCategory,
    saveEvent,
    unsaveEvent,
    moveEvent,
    isEventSaved,
  };
}
