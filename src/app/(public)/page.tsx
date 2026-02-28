'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { getProjects } from '@/services/property.service';
import { getLatestBlogs } from '@/services/blog.service';
import { onStaticDataReady } from '@/services/static-data.service';
import type { Project } from '@/types/property';
import type { BlogPost } from '@/types/blog';

import HeroSection from '@/components/public/layout/HeroSection';
import FeaturedProjects from '@/components/public/layout/FeaturedProjects';
import AboutSection from '@/components/public/layout/AboutSection';
import TestimonialsSection from '@/components/public/layout/TestimonialsSection';
import ServicesSection from '@/components/public/layout/ServicesSection';
import BlogCard from '@/components/public/layout/blog/BlogCard';
import PartnersCarousel from '@/components/public/layout/PartnersCarousel';
import ContactSection from '@/components/public/layout/ContactSection';
import ContactModal from '@/components/common/ContactModal';

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadData = () => {
      if (!mounted) return;
      setProjects(getProjects({ featuredOnly: true }));
      setBlogs(getLatestBlogs(3));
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
      {/* Hero */}
      <HeroSection
        title="Find the Right Property. Make the Right Investment."
        description="Rahri Services helps you discover, evaluate, and invest in premium real estate  with complete transparency and expert guidance."
        imageSrc="/images/hero-building.png"
        primaryCta={{ label: 'View our projects', href: '/projects' }}
        secondaryCta={{ label: 'Talk with our team', onClick: () => setContactOpen(true) }}
      />

      {/* Featured Projects */}
      <FeaturedProjects projects={projects} />

      {/* Partners */}
      <PartnersCarousel />

      {/* Our Other Services */}
      <ServicesSection />

      {/* About Us */}
      <AboutSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Blogs */}
      {blogs.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="site-container">
            <div className="text-center mb-10">
              <h2
                className="type-h2 text-gray-900"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Our Blogs
              </h2>
              <p className="text-gray-500 mt-2">
                Your buying decisions made easy with our blogs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mobile-stack-list md:grid">
              {blogs.map((blog, index) => (
                <div
                  key={blog.id}
                  className="mobile-stack-item md:mt-0 md:transform-none"
                  style={{ '--stack-index': index } as CSSProperties}
                >
                  <BlogCard blog={blog} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Us */}
      <ContactSection />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
