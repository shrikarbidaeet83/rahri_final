import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types/blog';

interface BlogCardProps {
  blog: BlogPost;
}

export default function BlogCard ({ blog }: BlogCardProps) {
  return (
    <article className="group h-full bg-[var(--bg-1)] rounded-2xl border border-[var(--line-soft)] p-4 flex flex-col gap-4 shadow-[var(--card-shadow)]">
      <Link href={`/blogs/${blog.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-4/3 bg-gray-200 overflow-hidden rounded-[28px]">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            suppressHydrationWarning
          />
        </div>

        {/* Content */}
        <div className="pt-4">
          <h4
            className="type-h4 text-[22px] text-[var(--text-1-light-bg)] line-clamp-2 leading-tight"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {blog.title}
          </h4>
          <p
            className="text-[16px] text-[var(--sub-text-1-light-bg)] mt-3 line-clamp-3 leading-relaxed"
            style={{ fontFamily: 'var(--font-lato)', fontWeight: 400 }}
          >
            {blog.description}
          </p>
        </div>
      </Link>

      {/* Read the blog button */}
      <div className="mt-auto">
        <Link href={`/blogs/${blog.slug}`} className="pub-btn pub-btn-secondary w-full justify-center h-12 rounded-xl">
          Read the Blogs
        </Link>
      </div>
    </article>
  );
}
