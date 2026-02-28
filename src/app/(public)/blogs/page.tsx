'use client';

import { useState, useEffect } from 'react';
import { getBlogs } from '@/services/blog.service';
import { onStaticDataReady } from '@/services/static-data.service';
import BlogCard from '@/components/public/layout/blog/BlogCard';
import ContactSection from '@/components/public/layout/ContactSection';
import type { BlogPost } from '@/types/blog';

export default function BlogsPage () {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadData = () => {
      if (!mounted) return;
      setBlogs(getBlogs());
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
  }, []);

  return (
    <>
      {/* Page Title */}
      <section className="pt-28 lg:pt-32 pb-0 bg-white blogs-title-no-pb blogs-page-half-space">
        <div className="site-container">
          <h1
            className="type-h2 text-gray-900"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Blogs
          </h1>
          <p className="mt-2 text-gray-500 max-w-lg">
            Your buying decisions made easy with our blogs
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-8 lg:py-12 blogs-page-half-space">
        <div className="site-container">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-72 bg-gray-200 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : blogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <div key={blog.id}>
                  <BlogCard blog={blog} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12">No blogs published yet. Check back soon!</p>
          )}
        </div>
      </section>

      {/* Contact */}
      <ContactSection />
    </>
  );
}
