export type NewsCategory =
  | 'for-you'
  | 'local'
  | 'politics'
  | 'business'
  | 'sports'
  | 'entertainment'
  | 'community';

export interface Article {
  id: string;
  title: string;
  summary: string;
  body: string;
  source: string;
  category: NewsCategory;
  imageUrl: string;
  publishedAt: string;
  readTime: string;
  commentCount: number;
  isBreaking?: boolean;
  location?: string;
}
