export interface Post {
  id: string;
  authorName: string;
  authorAvatarUrl?: string;
  createdAt: string;
  body: string;
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  regionTag?: string;
}

export interface PostPage {
  items: Post[];
  nextCursor?: string;
}
