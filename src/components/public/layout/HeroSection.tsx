'use client';

import Image from 'next/image';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  description: string;
  imageSrc: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href?: string; onClick?: () => void };
}

export default function HeroSection ({ title, description, imageSrc, primaryCta, secondaryCta }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="site-container">
        <div className="grid w-full items-end gap-8 pt-8 sm:gap-10 sm:pt-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8 lg:pt-0 xl:gap-12">
          {/* Text content */}
          <div className="max-w-[600px] md:mx-auto md:text-center lg:mx-0 lg:self-center lg:text-left">
            <h1
              className="type-h1 text-gray-900 tracking-tight"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {title}
            </h1>
            <p className="mt-5 max-w-[560px] type-body-18 leading-relaxed text-gray-500 md:mx-auto lg:mx-0">
              {description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 md:justify-center sm:gap-4 lg:justify-start">
              {primaryCta && (
                <Link href={primaryCta.href} className="pub-btn pub-btn-primary">
                  {primaryCta.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              )}
              {secondaryCta && (
                secondaryCta.onClick ? (
                  <button type="button" className="pub-btn pub-btn-secondary" onClick={secondaryCta.onClick}>
                    {secondaryCta.label}
                  </button>
                ) : (
                  <Link href={secondaryCta.href ?? '#'} className="pub-btn pub-btn-secondary">
                    {secondaryCta.label}
                  </Link>
                )
              )}
            </div>

            {/* Scroll indicator */}
            <div className="mt-10 hidden items-center gap-3 text-sm text-gray-400 sm:flex md:justify-center lg:mt-20 lg:justify-start">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" suppressHydrationWarning>
                <rect x="7" y="2" width="10" height="17" rx="5" />
                <line x1="12" y1="6" x2="12" y2="10" strokeLinecap="round" />
              </svg>
              <span>Scroll to see more</span>
            </div>
          </div>

          {/* Hero image with arch shape */}
          <div className="relative flex justify-center lg:items-end lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-[680px] xl:max-w-[760px]">
              <Image
                src={imageSrc}
                alt="Premium real estate"
                width={900}
                height={1200}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
