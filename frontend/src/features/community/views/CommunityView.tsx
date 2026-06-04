import { useState } from 'react';
import {
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonToast,
  type InfiniteScrollCustomEvent,
} from '@ionic/react';
import { addOutline } from 'ionicons/icons';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { PostCardSkeleton } from '@/components/primitives/Skeleton';
import { usePostsInfinite } from '../hooks/usePosts';
import { PostCard } from '../components/PostCard';

export function CommunityView() {
  const [toastOpen, setToastOpen] = useState(false);
  const { data, isLoading, fetchNextPage, hasNextPage } = usePostsInfinite();

  const posts = data?.pages.flatMap((page) => page.items) ?? [];

  const loadMore = async (e: InfiniteScrollCustomEvent) => {
    if (hasNextPage) {
      await fetchNextPage();
    }
    await e.target.complete();
  };

  const sharePost = () => setToastOpen(true);

  return (
    <PageLayout title="Community">
      <PageHeader
        title="Community Feed"
        subtitle="Share tips, discoveries, and questions"
        actionLabel="Share Post"
        actionIcon={addOutline}
        onAction={sharePost}
      />

      {isLoading && (
        <>
          <PostCardSkeleton />
          <PostCardSkeleton />
        </>
      )}

      {!isLoading && posts.length === 0 && (
        <EmptyState
          title="No posts yet"
          subtitle="Be the first to share your gardening journey with the community."
          ctaLabel="Share Post"
          ctaIcon={addOutline}
          onCta={sharePost}
        />
      )}

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      <IonInfiniteScroll onIonInfinite={loadMore} disabled={!hasNextPage}>
        <IonInfiniteScrollContent loadingText="Loading more posts…" />
      </IonInfiniteScroll>

      <IonToast
        isOpen={toastOpen}
        message="Share Post is coming soon."
        duration={2200}
        onDidDismiss={() => setToastOpen(false)}
      />
    </PageLayout>
  );
}
