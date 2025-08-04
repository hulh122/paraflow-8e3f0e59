// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Labubu Mystery Box Types
export interface LabubuItem {
  id: string;
  name: string;
  rarity: 'rare' | 'limited' | 'common';
  probability: number;
  description: string;
  imageUrl: string;
  rarityColor: string;
}

export interface MysteryBoxSeries {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  items: LabubuItem[];
  boxImageUrl: string;
}

export type BoxState = 'ready' | 'opening' | 'revealed';