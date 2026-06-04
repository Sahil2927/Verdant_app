import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/queryClient';
import { spacesService } from '@/services/spaces.service';

export function useSpaces() {
  return useQuery({
    queryKey: queryKeys.spaces,
    queryFn: () => spacesService.getSpaces(),
  });
}
