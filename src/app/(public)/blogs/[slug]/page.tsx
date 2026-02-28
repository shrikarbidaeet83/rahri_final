/**
 * Blog Detail Page - /blogs/[slug]
 * Sections: Title + Hero Image, Blog Content, More Blogs, Contact Section
 */

'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getBlogBySlug, getLatestBlogs } from '@/services/blog.service';
import { onStaticDataReady } from '@/services/static-data.service';
import BlogContent from '@/components/public/layout/blog/BlogContent';
import BlogCard from '@/components/public/layout/blog/BlogCard';
import ContactSection from '@/components/public/layout/ContactSection';
import type { BlogPost } from '@/types/blog';

export default function BlogDetailPage () {
  const params = useParams();
  const slug = params.slug as string;
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [moreBogs, setMoreBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadData = () => {
      if (!mounted) return;
      const found = getBlogBySlug(slug);
      setBlog(found);
      const latest = getLatestBlogs(4).filter((b) => b.slug !== slug).slice(0, 3);
      setMoreBlogs(latest);
      setLoading(false);
    };

    (async () => {
      await Promise.resolve();
      loadData();
    })();

    const unsubscribe = onStaticDataReady(loadData);

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="type-h3 text-gray-900 mb-4">Blog Not Found</h1>
        <p className="text-gray-600 mb-6">The blog post you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/blogs" className="text-blue-600 font-medium hover:underline">
          ← Back to blogs
        </Link>
      </div>
    );
  }

  const allBlocks = blog.blocks || [];
  const heroImageBlock = allBlocks.find((block) => block.type === 'image' && block.value?.trim());
  const heroImageSrc = heroImageBlock?.value || blog.image;

  const contentBlocks = allBlocks.filter((block, index) => {
    // Avoid repeating the same title at the top of content.
    if (index === 0 && block.type === 'title') return false;
    // First admin image is used as full-width hero image.
    if (heroImageBlock && block === heroImageBlock) return false;
    return true;
  });

  return (
    <>
      {/* Title + Description */}
      <div className="bg-white pt-10 pb-8" style={{ marginTop: 'var(--navbar-height)' }}>
        <div className="site-container">
          <div className="max-w-5xl">
            <Link href="/blogs" className="text-sm text-gray-400 hover:text-gray-700 mb-6 inline-block transition-colors">
              ← Back to blogs
            </Link>
            <h1
              className="type-h2 text-gray-900 leading-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {blog.title}
            </h1>
            {blog.description && (
              <p className="mt-3 text-[16px] text-gray-500 leading-relaxed">
                {blog.description}
              </p>
            )}
            {blog.publishedAt && (
              <p className="mt-3 text-sm text-gray-400">{blog.publishedAt}</p>
            )}
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="bg-white">
        <div className="relative h-[260px] sm:h-[380px] lg:h-[520px] bg-gray-200 overflow-hidden">
          <Image
            src={heroImageSrc}
            alt={blog.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            suppressHydrationWarning
          />
        </div>
      </div>

      {/* Blog Content */}
      <div className="bg-white py-10 lg:py-14">
        <div className="site-container">
          <div className="max-w-5xl">
            {contentBlocks.length > 0 ? (
              <BlogContent blocks={contentBlocks} />
            ) : (
              <p className="text-gray-600">No content blocks added for this blog yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* More Blogs */}
      {moreBogs.length > 0 && (
        <div className="bg-white py-8 lg:py-12">
          <div className="site-container">
            <h2
              className="type-h3 text-gray-900 mb-1"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              More Blogs
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Your buying decisions made easy with our blogs
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreBogs.map((b) => (
                <BlogCard key={b.id} blog={b} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
