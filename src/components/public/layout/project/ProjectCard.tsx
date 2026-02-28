'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/types/property';
import { useWishlist } from '@/hooks/useWishlist';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

export default function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(project.id);
  const statusLabel = project.status === 'Pre-launch' ? 'Pre-launch' : project.status;
  const locationLabel = project.location.replace(/,\s*/g, ', ');
  const detailsHref = `/projects/${project.slug}`;

  return (
    <article
      className={`group/card h-full bg-[var(--bg-1)] rounded-[16px] border border-[var(--line-soft)] flex flex-col shadow-[var(--card-shadow)] ${compact ? 'p-2.5 md:p-3 gap-1.5' : 'p-3.5 gap-2'}`}
    >
      {/* Image */}
      <div className={`group/thumb relative bg-gray-200 overflow-hidden rounded-[16px] ${compact ? 'aspect-[16/10]' : 'aspect-4/3'}`}>
        <Link href={detailsHref} aria-label={`View details for ${project.title}`} className="absolute inset-0 z-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={`object-cover transition-transform duration-500 ease-out ${compact ? 'group-hover/thumb:scale-[1.06]' : 'group-hover/thumb:scale-105'}`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            suppressHydrationWarning
          />
        </Link>

        {/* Status tag */}
        {project.status && (
          <span
            className={`absolute z-10 inline-flex items-center bg-[var(--bg-1)] leading-none font-bold text-[var(--text-1-light-bg)] rounded-[8px] border-[0.6px] border-[#BDBDBF] ${compact ? 'top-3 left-3 gap-2 px-2.5 py-1.5 text-[12px]' : 'top-4 left-4 gap-2.5 px-3 py-2 text-[14px]'}`}
          >
            {statusLabel}
          </span>
        )}

        {/* Wishlist heart */}
        <button
          type="button"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggle(project.id)}
          className={`group/btn absolute z-10 flex items-center justify-center bg-[var(--bg-1)] border border-[var(--line-soft)] rounded-lg transition-colors ${compact ? 'top-3 right-3 w-8 h-8' : 'top-4 right-4 w-8 h-8'}`}
        >
          <svg
            className={`w-5 h-5 transition-colors ${wishlisted
              ? 'fill-[var(--text-1-light-bg)] stroke-[var(--text-1-light-bg)]'
              : 'fill-transparent stroke-[var(--text-1-light-bg)] group-hover/btn:fill-[var(--color-primary)] group-hover/btn:stroke-[var(--color-primary)]'
              }`}
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col ${compact ? 'pt-2 gap-0.5' : 'pt-4 gap-1'}`}>
        <h4
          className={`type-h4 text-[var(--text-1-light-bg)] leading-tight line-clamp-2 ${compact ? 'min-h-[28px]' : 'min-h-[0px]'}`}
          style={{ fontFamily: 'var(--font-playfair)', fontSize: compact ? 'clamp(20px, 1.08vw, 20px)' : '18px' }}
        >
          {project.title}
          
        </h4>

        <p
          className={`leading-[1.35] text-[var(--sub-text-1-light-bg)] flex items-center gap-2 line-clamp-1 ${compact ? 'text-[clamp(15px,0.74vw,12px)] min-h-[26px]' : 'text-[14px] min-h-[20px]'}`}
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span className="line-clamp-1">{locationLabel}</span>
        </p>

        <p
          className={`leading-[1.35] pt-2 font-semibold text-[var(--text-1-light-bg)] line-clamp-2 ${compact ? 'text-[clamp(18px,0.9vw,15px)] min-h-[38px]' : 'text-[16px] min-h-[28px]'}`}
        >
          {project.price}
        </p>

        {/* BHK & Carpet Area */}
        <div className={`${compact ? 'min-h-[24px] mb-4  text-[clamp(14px,0.81vw,12px)]' : 'min-h-[38px] text-[13px]'} leading-[1.35] text-[var(--sub-text-1-light-bg)]`}>
          {(project.bhkTypes || project.carpetArea) ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {project.bhkTypes && (
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 7.5h15m-15 0v9.75A1.75 1.75 0 006.25 19h11.5a1.75 1.75 0 001.75-1.75V7.5M4.5 12h15m-11.25 7v-2.25a1.5 1.5 0 011.5-1.5h4.5a1.5 1.5 0 011.5 1.5V19" />
                  </svg>
                  <span className="line-clamp-1">{project.bhkTypes}</span>
                </span>
              )}
              {project.bhkTypes && project.carpetArea && <span className="text-[var(--sub-text-1-light-bg)]">|</span>}
              {project.carpetArea && <span className="line-clamp-1">Carpet Area: {project.carpetArea}</span>}
            </div>
          ) : (
            <span className="invisible select-none">.</span>
          )}
        </div>

        {/* View Details button */}
        <Link href={detailsHref} className={`pub-btn pub-btn-secondary mt-auto  mb-5 w-full justify-center rounded-xl ${compact ? 'h-10' : 'h-11'}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}
