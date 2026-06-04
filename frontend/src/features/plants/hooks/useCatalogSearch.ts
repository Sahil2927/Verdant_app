import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/queryClient';
import { plantsService } from '@/services/plants.service';

export function useCatalogSearch(query: string) {
  return useQuery({
    queryKey: queryKeys.catalog(query),
    queryFn: () => plantsService.searchCatalog(query),
  });
}
