import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const queryKeys = {
  spaces: ['spaces'] as const,
  posts: ['posts'] as const,
  listings: (category?: string) => ['listings', category ?? 'all'] as const,
  catalog: (query: string) => ['catalog', query] as const,
};
