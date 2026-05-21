import type { PolymarketEvent } from "./types";

const BASE_URL = "https://gamma-api.polymarket.com";

interface FetchEventsParams {
  query?: string;
  limit?: number;
  offset?: number;
  active?: boolean;
  closed?: boolean;
}

export async function fetchEvents(
  params: FetchEventsParams = {}
): Promise<PolymarketEvent[]> {
  const { query, limit = 20, offset = 0, active = true, closed = false } = params;
  const url = new URL(`${BASE_URL}/events`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("active", String(active));
  url.searchParams.set("closed", String(closed));
  if (query) {
    url.searchParams.set("title", query);
  }

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Polymarket API error: ${res.status}`);
  return res.json();
}

export async function fetchEvent(id: string): Promise<PolymarketEvent> {
  const res = await fetch(`${BASE_URL}/events/${id}`);
  if (!res.ok) throw new Error(`Polymarket API error: ${res.status}`);
  return res.json();
}

export function getProbability(market: { outcomePrices: string[] }): number {
  const price = parseFloat(market.outcomePrices[0] || "0");
  return Math.round(price * 100);
}

export function formatVolume(volume: number | string): string {
  const num = typeof volume === "string" ? parseFloat(volume) : volume;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(0)}K`;
  return `$${num.toFixed(0)}`;
}
