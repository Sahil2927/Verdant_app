export type ListingCategory = 'Seeds' | 'Soil' | 'Nutrients' | 'Tools' | 'Plants';

export const LISTING_CATEGORIES: ListingCategory[] = [
  'Seeds',
  'Soil',
  'Nutrients',
  'Tools',
  'Plants',
];

export interface Listing {
  id: string;
  title: string;
  category: ListingCategory;
  price: number;
  currency: string;
  imageUrl?: string;
  sellerName: string;
  distanceKm: number;
}
