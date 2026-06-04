import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/queryClient';
import { marketplaceService } from '@/services/marketplace.service';
import type { ListingCategory } from '@/models';

export function useListings(category?: ListingCategory) {
  return useQuery({
    queryKey: queryKeys.listings(category),
    queryFn: () => marketplaceService.getListings(category),
  });
}
