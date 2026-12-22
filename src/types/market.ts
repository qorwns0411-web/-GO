export type StockStatus = 'in_stock' | 'low_stock' | 'sold_out';

export type CategoryFilter =
  | '전체'
  | '생선'
  | '갑각류'
  | '조개류'
  | '전복'
  | '오징어'
  | '문어'
  | '해조류'
  | '회/횟감';

export type ScreenName = 'home' | 'stores' | 'detail' | 'review';

export type IllustratedVisualKey = 'shrimp' | 'shell' | 'squid' | 'octopus' | 'seaweed';

export interface SeafoodItem {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, '전체'>;
  imageUrl?: string;
  visualKey?: IllustratedVisualKey;
  unit: string;
  referencePrice: string;
  stockStatus: StockStatus;
  summaryText: string;
  origin: string;
}

export interface StoreProduct {
  seafoodId: string;
  name: string;
  priceText: string;
  unitText: string;
  stockStatus: StockStatus;
  stockNote: string;
}

export interface Review {
  id: string;
  storeId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  purchasedItem: string;
  photoUrl?: string;
}

export interface Store {
  id: string;
  name: string;
  zone: string;
  specialty: string;
  isOpen: boolean;
  openStatusNote: string;
  hours: string;
  phone: string;
  locationGuide: string;
  exitLabel: string;
  walkMinutes: number;
  trustBadges: string[];
  mapCoords: { x: number; y: number };
  products: StoreProduct[];
}
