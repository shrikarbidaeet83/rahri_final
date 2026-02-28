/**
 * Blog service
 * Reads from localStorage (admin panel data only)
 */

import type { BlogPost } from '@/types/blog';
import type { BlogBlock } from '@/types/blog';
import { getStaticArray } from '@/services/static-data.service';

// Admin blog shape
type AdminBlogBlock = BlogBlock;

interface AdminBlog {
  id?: string;
  author: string;
  published: boolean;
  blocks: AdminBlogBlock[];
  createdAt?: string;
}

function isSupportedImageUrl(url: string): boolean {
  return /^(https?:\/\/|data:image\/|blob:|\/)/i.test(url);
}

function normalizeBlocks(blocks: AdminBlogBlock[]): BlogBlock[] {
  return (blocks || [])
    .filter((bl) => bl && (bl.type === 'title' || bl.type === 'text' || bl.type === 'image'))
    .map((bl) => ({ ...bl, value: String(bl.value ?? '').trim() }))
    .filter((bl) => {
      if (!bl.value) return false;
      if (bl.type === 'image') return isSupportedImageUrl(bl.value);
      return true;
    });
}

// Convert admin blog → web BlogPost format
function adminToBlogPost(b: AdminBlog, index: number): BlogPost {
  const blocks = normalizeBlocks(b.blocks);
  const titleBlock = blocks.find((bl) => bl.type === 'title');
  const textBlock = blocks.find((bl) => bl.type === 'text');
  const imageBlock = blocks.find((bl) => bl.type === 'image');

  const title = titleBlock?.value || `Blog Post #${index + 1}`;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return {
    id: b.id || String(index + 1),
    slug,
    title,
    description: textBlock?.value?.slice(0, 200) || '',
    image: imageBlock?.value || 'https://placehold.co/600x375/1e3a5f/white?text=Blog',
    blocks,
    publishedAt: b.createdAt || new Date().toISOString().split('T')[0],
    author: b.author || 'Admin',
    // legacy content fallback for any page still using HTML rendering
    content: blocks
      .map((bl) => {
        if (bl.type === 'title') return `<h2>${bl.value}</h2>`;
        if (bl.type === 'text') return `<p>${bl.value}</p>`;
        if (bl.type === 'image') return `<img src="${bl.value}" alt="" style="max-width:100%;border-radius:8px;" />`;
        return '';
      })
      .join('\n'),
  };
}

function getAdminBlogs(): AdminBlog[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('blogs');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return getStaticArray<AdminBlog>('blogs');
  } catch {
    return [];
  }
}

export function getBlogs(): BlogPost[] {
  const adminBlogs = getAdminBlogs();
  return adminBlogs.filter((b) => b.published).map(adminToBlogPost);
}

export function getLatestBlogs(limit = 3): BlogPost[] {
  const blogs = getBlogs();
  return blogs.slice(0, limit);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const adminBlogs = getAdminBlogs();
  const allPosts = adminBlogs.filter((b) => b.published).map(adminToBlogPost);
  return allPosts.find((p) => p.slug === slug) || null;
}
