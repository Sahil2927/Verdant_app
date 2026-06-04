import { useInfiniteQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/queryClient';
import { communityService } from '@/services/community.service';

export function usePostsInfinite() {
  return useInfiniteQuery({
    queryKey: queryKeys.posts,
    queryFn: ({ pageParam }) =>
      communityService.getPosts({ cursor: pageParam, limit: 8 }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}
