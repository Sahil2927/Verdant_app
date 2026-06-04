import type { PostPage } from '@/models';
import { delay } from './http/client';
import { mockPosts } from './mock/db';

const PAGE_SIZE = 8;

/**
 * Cursor-based pagination only (offset strategies forbidden per spec).
 * Mirrors GET /posts?cursor={last_id}&limit={n}.
 */
export const communityService = {
  getPosts(params: { cursor?: string; limit?: number }): Promise<PostPage> {
    const limit = params.limit ?? PAGE_SIZE;
    const startIndex = params.cursor
      ? mockPosts.findIndex((p) => p.id === params.cursor) + 1
      : 0;
    const items = mockPosts.slice(startIndex, startIndex + limit);
    const last = items[items.length - 1];
    const hasMore = startIndex + limit < mockPosts.length;
    return delay({
      items,
      nextCursor: hasMore && last ? last.id : undefined,
    });
  },
};
