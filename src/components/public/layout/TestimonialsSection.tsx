'use client';

import { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { getFromStorage, STORAGE_KEYS } from '@/services/admin/storage.service';
import { getStaticArray, onStaticDataReady } from '@/services/static-data.service';

interface Testimonial {
  id: number;
  name: string;
  description: string;
  rating?: number;
}

export default function TestimonialsSection () {
  const MAX_STARS = 5;
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    let mounted = true;
    const loadTestimonials = () => {
      if (!mounted) return;
      const stored = getFromStorage<Testimonial[]>(STORAGE_KEYS.testimonials, []);
      setTestimonials(stored.length > 0 ? stored : getStaticArray<Testimonial>('testimonials'));
    };

    (async () => {
      await Promise.resolve();
      loadTestimonials();
    })();
    const unsubscribe = onStaticDataReady(loadTestimonials);

    const handleStorageChange = () => {
      const updated = getFromStorage<Testimonial[]>(STORAGE_KEYS.testimonials, []);
      setTestimonials(updated.length > 0 ? updated : getStaticArray<Testimonial>('testimonials'));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      mounted = false;
      unsubscribe();
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="site-container">
        <div className="text-center mb-12">
          <h2
            className="type-h2 text-gray-900"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our Happy Customer
          </h2>
          <p className="text-gray-500 mt-2">
            Hear what our clients say about their journey with us.
          </p>
        </div>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="h-47.5 bg-white rounded-xl p-6 border border-gray-100 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-(--color-secondary-soft) flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-(--color-secondary)" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{t.name}</h3>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: MAX_STARS }).map((_, index) => {
                    const isFilled = index < Math.min(Math.max(t.rating ?? MAX_STARS, 0), MAX_STARS);
                    return (
                      <svg
                        key={`${t.id}-star-${index}`}
                        className={`w-4 h-4 ${isFilled ? 'text-[#FACC15]' : 'text-[#FACC15]/40'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.05 2.927c.3-.921 1.603-.921 1.902 0l1.02 3.138a1 1 0 00.95.69h3.298c.969 0 1.371 1.24.588 1.81l-2.668 1.938a1 1 0 00-.364 1.118l1.02 3.138c.3.922-.755 1.688-1.539 1.118l-2.668-1.938a1 1 0 00-1.176 0l-2.668 1.938c-.784.57-1.838-.196-1.539-1.118l1.02-3.138a1 1 0 00-.364-1.118L2.24 8.565c-.783-.57-.38-1.81.588-1.81h3.298a1 1 0 00.95-.69l1.02-3.138z" />
                      </svg>
                    );
                  })}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-4 flex-1">{t.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={isBeginning}
              aria-label="Previous testimonials"
              className="w-10 h-10 rounded-full border-2 border-gray-900 flex items-center justify-center text-gray-900 hover:bg-(--color-secondary) hover:border-(--color-secondary) hover:text-white transition-colors disabled:border-gray-200 disabled:text-gray-300 disabled:cursor-not-allowed disabled:bg-transparent"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              disabled={isEnd}
              aria-label="Next testimonials"
              className="w-10 h-10 rounded-full border-2 border-gray-900 flex items-center justify-center text-gray-900 hover:bg-(--color-secondary) hover:border-(--color-secondary) hover:text-white transition-colors disabled:border-gray-200 disabled:text-gray-300 disabled:cursor-not-allowed disabled:bg-transparent"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
