import { useState, useEffect } from "react";
import { Loader2, BookmarkX } from "lucide-react";
import type { PolymarketEvent, Category, SavedEvent } from "../types";
import { fetchEvent } from "../api";
import { EventCard } from "../components/EventCard";
import { CategoryManager } from "../components/CategoryManager";

interface Props {
  categories: Category[];
  savedEvents: SavedEvent[];
  isEventSaved: (id: string) => boolean;
  onSave: (eventId: string, categoryId: string | null) => void;
  onUnsave: (eventId: string) => void;
  onMove: (eventId: string, categoryId: string | null) => void;
  onAddCategory: (name: string) => void;
  onRemoveCategory: (id: string) => void;
  onRenameCategory: (id: string, name: string) => void;
}

export function Watchlist({
  categories,
  savedEvents,
  isEventSaved,
  onSave,
  onUnsave,
  onMove,
  onAddCategory,
  onRemoveCategory,
  onRenameCategory,
}: Props) {
  const [events, setEvents] = useState<Map<string, PolymarketEvent>>(new Map());
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    if (savedEvents.length === 0) return;

    const missing = savedEvents
      .map((s) => s.eventId)
      .filter((id) => !events.has(id));

    if (missing.length === 0) return;

    setLoading(true);
    Promise.all(missing.map((id) => fetchEvent(id).catch(() => null)))
      .then((results) => {
        setEvents((prev) => {
          const next = new Map(prev);
          for (const event of results) {
            if (event) next.set(event.id, event);
          }
          return next;
        });
      })
      .finally(() => setLoading(false));
  }, [savedEvents, events]);

  const filtered = savedEvents.filter(
    (s) => selectedCategory === null || s.categoryId === selectedCategory
  );

  return (
    <div className="space-y-6">
      <CategoryManager
        categories={categories}
        selectedCategoryId={selectedCategory}
        onSelect={setSelectedCategory}
        onAdd={onAddCategory}
        onRemove={onRemoveCategory}
        onRename={onRenameCategory}
      />

      {loading && (
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 text-zinc-500 animate-spin" />
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="flex flex-col items-center py-16 text-zinc-600">
          <BookmarkX className="w-10 h-10 mb-3" />
          <p className="text-sm">
            {savedEvents.length === 0
              ? "No saved events yet. Browse and bookmark events to build your watchlist."
              : "No events in this category."}
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((saved) => {
          const event = events.get(saved.eventId);
          if (!event) return null;
          return (
            <EventCard
              key={event.id}
              event={event}
              saved={isEventSaved(event.id)}
              categories={categories}
              currentCategoryId={saved.categoryId}
              onSave={onSave}
              onUnsave={onUnsave}
              onMove={onMove}
            />
          );
        })}
      </div>
    </div>
  );
}
