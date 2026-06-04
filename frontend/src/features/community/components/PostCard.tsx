import { IonIcon } from '@ionic/react';
import { chatbubbleOutline, heartOutline, locationOutline } from 'ionicons/icons';
import { AppCard } from '@/components/primitives/AppCard';
import { InitialsAvatar } from '@/components/primitives/InitialsAvatar';
import { MicroBadge } from '@/components/primitives/MicroBadge';
import { formatRelativeTime } from '@/lib/format';
import type { Post } from '@/models';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <AppCard className="mb-3">
      <AppCard.Body className="!p-4">
        <div className="flex items-center gap-3 mb-3">
          <InitialsAvatar name={post.authorName} src={post.authorAvatarUrl} size={40} />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{post.authorName}</p>
            <p className="text-xs" style={{ color: 'var(--verdant-muted)' }}>
              {formatRelativeTime(post.createdAt)}
            </p>
          </div>
          {post.regionTag && (
            <MicroBadge variant="secondary">
              <IonIcon icon={locationOutline} className="mr-1" />
              {post.regionTag}
            </MicroBadge>
          )}
        </div>

        <p className="text-sm mb-3">{post.body}</p>

        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt=""
            loading="lazy"
            className="rounded-xl w-full h-48 object-cover mb-3"
          />
        )}

        <div className="flex items-center gap-5 text-sm" style={{ color: 'var(--verdant-muted)' }}>
          <span className="flex items-center gap-1">
            <IonIcon icon={heartOutline} /> {post.likeCount}
          </span>
          <span className="flex items-center gap-1">
            <IonIcon icon={chatbubbleOutline} /> {post.commentCount}
          </span>
        </div>
      </AppCard.Body>
    </AppCard>
  );
}
