import type { Listing, ListingCategory } from '@/models';
import { delay } from './http/client';
import { mockListings } from './mock/db';

export const marketplaceService = {
  getListings(category?: ListingCategory): Promise<Listing[]> {
    const items = category
      ? mockListings.filter((l) => l.category === category)
      : mockListings;
    return delay([...items]);
  },
};
