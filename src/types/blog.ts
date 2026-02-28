/**
 * Blog type definitions
 * Used for blog listing and detail pages
 */

export type BlogBlockType = 'title' | 'text' | 'image';

export interface BlogBlock {
  type: BlogBlockType;
  value: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  blocks?: BlogBlock[];
  content?: string;
  publishedAt?: string;
  author?: string;
}
