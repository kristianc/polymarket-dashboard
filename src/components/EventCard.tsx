import { Bookmark, BookmarkCheck, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { PolymarketEvent, Category } from "../types";
import { getProbability, formatVolume } from "../api";
import { ProbabilityBar } from "./ProbabilityBar";

interface Props {
  event: PolymarketEvent;
  saved: boolean;
  categories: Category[];
  currentCategoryId: string | null;
  onSave: (eventId: string, categoryId: string | null) => void;
  onUnsave: (eventId: string) => void;
  onMove: (eventId: string, categoryId: string | null) => void;
}

export function EventCard({
  event,
  saved,
  categories,
  currentCategoryId,
  onSave,
  onUnsave,
  onMove,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const primaryMarket = event.markets[0];
  const probability = primaryMarket ? getProbability(primaryMarket) : null;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors">
      <div className="flex items-start gap-4">
        {event.image && (
          <img
            src={event.image}
            alt=""
            className="w-14 h-14 rounded-lg object-cover shrink-0"
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-zinc-100 leading-snug">
              {event.title}
            </h3>
            <button
              onClick={() => (saved ? onUnsave(event.id) : onSave(event.id, null))}
              className="shrink-0 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
              title={saved ? "Remove from watchlist" : "Save to watchlist"}
            >
              {saved ? (
                <BookmarkCheck className="w-5 h-5 text-violet-400" />
              ) : (
                <Bookmark className="w-5 h-5 text-zinc-500" />
              )}
            </button>
          </div>

          {probability !== null && (
            <div className="mt-3">
              <ProbabilityBar probability={probability} />
            </div>
          )}

          <div className="flex items-center gap-4 mt-3 text-xs text-zinc-500">
            <span>Vol {formatVolume(event.volume)}</span>
            {event.category && (
              <span className="px-2 py-0.5 bg-zinc-800 rounded-full">
                {event.category}
              </span>
            )}
            {event.endDate && (
              <span>
                Ends {new Date(event.endDate).toLocaleDateString()}
              </span>
            )}
          </div>

          {saved && categories.length > 0 && (
            <div className="flex items-center gap-2 mt-3">
              <select
                value={currentCategoryId ?? ""}
                onChange={(e) =>
                  onMove(event.id, e.target.value || null)
                }
                className="text-xs bg-zinc-800 border border-zinc-700 rounded-lg px-2 py-1 text-zinc-300 outline-none"
              >
                <option value="">Uncategorized</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {event.markets.length > 1 && (
        <>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 mt-3 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            {event.markets.length} markets
          </button>

          {expanded && (
            <div className="mt-3 space-y-2 pl-2 border-l border-zinc-800">
              {event.markets.map((m) => (
                <div key={m.id} className="text-sm">
                  <p className="text-zinc-400 mb-1">{m.question}</p>
                  <ProbabilityBar probability={getProbability(m)} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
