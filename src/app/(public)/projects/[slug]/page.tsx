'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProjectBySlug } from '@/services/property.service';
import Amenities from '@/components/public/layout/project/Amenities';
import FloorPlanTabs from '@/components/public/layout/project/FloorPlanTabs';
import NearbyLocations from '@/components/public/layout/project/NearbyLocations';
import Gallery from '@/components/public/layout/project/Gallery';
import ContactSection from '@/components/public/layout/ContactSection';
import ContactModal from '@/components/common/ContactModal';
import type { Project } from '@/types/property';
import type { SelectOption } from '@/components/common/FormField';

export default function ProjectDetailPage () {
  const params = useParams();
  const slug = params.slug as string;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await Promise.resolve();
      if (!mounted) return;
      setProject(getProjectBySlug(slug));
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-[var(--color-secondary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="type-h3 text-gray-900 mb-4">Project Not Found</h1>
        <p className="text-gray-600 mb-6">The project you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/projects" className="text-[var(--color-secondary)] font-medium hover:underline">
          &larr; Back to all projects
        </Link>
      </div>
    );
  }

  const hasProjectMap = Boolean(
    project.mapUrl?.trim() &&
    (project.mapUrl.startsWith('https://') || project.mapUrl.startsWith('http://'))
  );
  const hasBrochure = Boolean(project.brochureUrl?.trim());
  const galleryCategories = (project.galleryCategories || []).filter((g) => g.label && g.images?.length);
  const galleryImages = (project.images || []);
  const projectRoomOptions: SelectOption[] = (project.bhkTypes || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
    .map((v) => ({ label: v, value: v }));
  const projectLocationOptions: SelectOption[] = [
    { label: project.location, value: project.location },
  ];

  return (
    <>
      {/* Hero - Side by side */}
      <section className="pt-24 lg:pt-28 pb-8 bg-white">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Info */}
            <div>
              <p className="text-sm text-gray-500 mb-2 flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {project.location}
              </p>
              <h1
                className="type-h2 text-gray-900"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {project.title}
              </h1>
              <p className="mt-4 text-gray-500 leading-relaxed max-w-md">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="pub-btn pub-btn-primary"
                >
                  Talk with our team
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
                {hasBrochure && (
                  <a
                    href={project.brochureUrl}
                    download={`${project.title.replace(/\s+/g, '-')}-brochure.pdf`}
                    className="pub-btn pub-btn-secondary"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Get Brochure
                  </a>
                )}
              </div>

              {/* Price + BHK + Carpet Area — inline below buttons */}
              {(project.price || project.bhkTypes || project.carpetArea) && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  {project.price && (
                    <p className="text-lg font-semibold text-gray-900">{project.price}</p>
                  )}
                  {(project.bhkTypes || project.carpetArea) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
                      {project.bhkTypes && (
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                          </svg>
                          {project.bhkTypes}
                        </span>
                      )}
                      {project.bhkTypes && project.carpetArea && (
                        <span className="text-gray-300 select-none">|</span>
                      )}
                      {project.carpetArea && (
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                          </svg>
                          Carpet Area: {project.carpetArea}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Image */}
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>
      </section>


      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-12 lg:py-16 bg-gray-50">
          <div className="site-container">
            <h3
              className="type-h3 text-gray-900 mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Highlights
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.highlights.filter(Boolean).map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-700 shadow-sm"
                >
                  <svg className="w-4 h-4 shrink-0 text-[var(--color-secondary)]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {h}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="site-container">
            <Amenities amenities={project.amenities} />
          </div>
        </section>
      )}

      {/* Specifications */}
      {project.specifications && project.specifications.length > 0 && (
        <section className="py-12 lg:py-16 bg-gray-50">
          <div className="site-container">
            <h3
              className="type-h3 text-gray-900 mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Specifications
            </h3>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              {project.specifications.map((spec, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-2 gap-4 px-5 py-3.5 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <span className="font-medium text-gray-900">{spec.label}</span>
                  <span className="text-gray-600">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Floor Plans */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="py-12 lg:py-16 bg-[var(--bg-2)]">
          <div className="site-container">
            <FloorPlanTabs floorPlans={project.floorPlans} />
          </div>
        </section>
      )}

      {/* Nearby Locations */}
      {project.nearbyLocations && project.nearbyLocations.length > 0 && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="site-container">
            <NearbyLocations nearbyLocations={project.nearbyLocations} />
          </div>
        </section>
      )}

      {/* Gallery */}
      {galleryImages.length > 0 && (
        <section className="py-12 lg:py-16 bg-[var(--bg-2)]">
          <div className="site-container">
            <h3
              className="type-h3 text-gray-900 mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Gallery
            </h3>
            <Gallery images={galleryImages} categories={galleryCategories} alt={project.title} />
          </div>
        </section>
      )}

      {/* Location Map */}
      {hasProjectMap && (
        <section className="py-12 lg:py-16 bg-white">
          <div className="site-container">
            <h3
              className="type-h3 text-gray-900 mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Location of the project
            </h3>
            <div className="aspect-video rounded-xl overflow-hidden border border-gray-300">
              <iframe
                src={project.mapUrl}
                title={`${project.title} location map`}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <ContactSection />

      {/* Enquiry Popup */}
      <ContactModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        roomOptions={projectRoomOptions}
        locationOptions={projectLocationOptions}
        defaultLocation={project.location}
      />
    </>
  );
}
