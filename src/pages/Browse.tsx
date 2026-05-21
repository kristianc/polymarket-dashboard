import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import type { PolymarketEvent, Category, SavedEvent } from "../types";
import { fetchEvents } from "../api";
import { EventCard } from "../components/EventCard";
import { SearchBar } from "../components/SearchBar";

interface Props {
  categories: Category[];
  savedEvents: SavedEvent[];
  isEventSaved: (id: string) => boolean;
  onSave: (eventId: string, categoryId: string | null) => void;
  onUnsave: (eventId: string) => void;
  onMove: (eventId: string, categoryId: string | null) => void;
}

export function Browse({
  categories,
  savedEvents,
  isEventSaved,
  onSave,
  onUnsave,
  onMove,
}: Props) {
  const [events, setEvents] = useState<PolymarketEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const load = useCallback(
    async (searchQuery: string, pageOffset: number, append: boolean) => {
      setLoading(true);
      setError(null);
      try {
        const results = await fetchEvents({
          query: searchQuery || undefined,
          offset: pageOffset,
          limit: 20,
        });
        setEvents((prev) => (append ? [...prev, ...results] : results));
        setHasMore(results.length === 20);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load events");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(0);
      load(query, 0, false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, load]);

  function loadMore() {
    const next = offset + 20;
    setOffset(next);
    load(query, next, true);
  }

  return (
    <div className="space-y-6">
      <SearchBar value={query} onChange={setQuery} />

      {error && (
        <div className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl p-4">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {events.map((event) => {
          const saved = savedEvents.find((s) => s.eventId === event.id);
          return (
            <EventCard
              key={event.id}
              event={event}
              saved={isEventSaved(event.id)}
              categories={categories}
              currentCategoryId={saved?.categoryId ?? null}
              onSave={onSave}
              onUnsave={onUnsave}
              onMove={onMove}
            />
          );
        })}
      </div>

      {loading && (
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 text-zinc-500 animate-spin" />
        </div>
      )}

      {!loading && hasMore && events.length > 0 && (
        <div className="flex justify-center">
          <button
            onClick={loadMore}
            className="px-6 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:border-zinc-700 hover:text-zinc-300 transition-colors"
          >
            Load more
          </button>
        </div>
      )}

      {!loading && events.length === 0 && !error && (
        <p className="text-center text-zinc-600 py-12">
          No events found{query ? ` for "${query}"` : ""}.
        </p>
      )}
    </div>
  );
}
