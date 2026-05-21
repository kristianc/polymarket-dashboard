export interface PolymarketMarket {
  id: string;
  question: string;
  slug: string;
  outcomes: string[];
  outcomePrices: string[];
  volume: string;
  liquidity: string;
  active: boolean;
  closed: boolean;
  endDate: string;
}

export interface PolymarketEvent {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  category: string;
  active: boolean;
  closed: boolean;
  volume: number;
  liquidity: number;
  startDate: string;
  endDate: string;
  markets: PolymarketMarket[];
  tags: { id: string; label: string; slug: string }[];
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface SavedEvent {
  eventId: string;
  categoryId: string | null;
  addedAt: string;
}

export interface AppState {
  categories: Category[];
  savedEvents: SavedEvent[];
}
