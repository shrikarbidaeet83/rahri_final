'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const partners = [
  { name: 'Lodha', logo: '/images/partners/lodha.png' },
  { name: 'VTP', logo: '/images/partners/vtp.png' },
  { name: 'Godrej', logo: '/images/partners/godrej.png' },
  { name: 'Gera', logo: '/images/partners/gera.png' },
  { name: 'Kohinoor', logo: '/images/partners/kohinoor.png' },
  { name: 'VJ', logo: '/images/partners/vj.png' },
  { name: 'Mantra', logo: '/images/partners/mantra.png' },
];

export default function PartnersCarousel () {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-16 lg:py-20">
      <div className="site-container">
        <div className="text-center mb-10">
          <h2
            className="type-h2 text-gray-900"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our Partners
          </h2>
          <p className="text-gray-500 mt-2">
            Trusted developers shaping spaces with precision and care.
          </p>
        </div>

        {/* Mobile: Static Grid List */}
        {isMobile ? (
          <div className="grid grid-cols-2 gap-8">
            {partners.map((partner) => (
              <div key={partner.name} className="flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={220}
                  height={96}
                  className={`w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 ${partner.name === 'Godrej' ? 'h-32' : 'h-20'}`}
                  suppressHydrationWarning
                />
              </div>
            ))}
          </div>
        ) : (
          /* Desktop/Tablet: Carousel */
          <Swiper
            modules={[Autoplay]}
            spaceBetween={40}
            slidesPerView={3}
            loop
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 6 },
            }}
            className="partner-carousel"
          >
            {partners.map((partner) => (
              <SwiperSlide key={partner.name}>
                <div className="flex items-center justify-center h-28 opacity-70 hover:opacity-100 transition-opacity">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={220}
                    height={96}
                    className={`w-auto object-contain ${partner.name === 'Godrej' ? 'h-32' : 'h-20'}`}
                    suppressHydrationWarning
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
