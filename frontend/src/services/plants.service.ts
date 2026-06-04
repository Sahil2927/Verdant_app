import type { CatalogPlant } from '@/models';
import { delay } from './http/client';
import { mockCatalog } from './mock/db';

export const plantsService = {
  searchCatalog(query: string): Promise<CatalogPlant[]> {
    const q = query.trim().toLowerCase();
    const items = q
      ? mockCatalog.filter(
          (c) =>
            c.commonName.toLowerCase().includes(q) ||
            c.scientificName.toLowerCase().includes(q),
        )
      : mockCatalog;
    return delay([...items]);
  },
};
