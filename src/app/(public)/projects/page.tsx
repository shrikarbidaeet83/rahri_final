'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getProjects } from '@/services/property.service';
import type { ProjectFilters } from '@/services/property.service';
import { onStaticDataReady } from '@/services/static-data.service';
import ProjectCard from '@/components/public/layout/project/ProjectCard';
import ProjectFiltersPanel from '@/components/public/layout/project/ProjectFilters';
import ContactSection from '@/components/public/layout/ContactSection';
import type { Project } from '@/types/property';

const LOCATION_TABS = ['All', 'Kharadi', 'Viman Nagar', 'Baner', 'Hinjewadi', 'Bavdhan'];

export default function ProjectsPage () {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeLocation, setActiveLocation] = useState('All');
  const [filters, setFilters] = useState<{ bhkTypes: string[]; statuses: string[]; budgets: string[] }>({
    bhkTypes: [],
    statuses: [],
    budgets: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const runLoad = () => {
      if (!mounted) return;
      setLoading(true);

      const f: ProjectFilters = {
        location: activeLocation === 'All' ? undefined : activeLocation,
        bhkTypes: filters.bhkTypes.length > 0 ? filters.bhkTypes : undefined,
        statuses: filters.statuses.length > 0 ? filters.statuses : undefined,
        budgets: filters.budgets.length > 0 ? filters.budgets : undefined,
      };

      const result = getProjects(f);
      setProjects(result);
      setLoading(false);
    };

    (async () => {
      await Promise.resolve();
      runLoad();
    })();

    const unsubscribe = onStaticDataReady(runLoad);

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [activeLocation, filters]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 lg:h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-building.png"
          alt="Projects hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          suppressHydrationWarning
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 to-black/70" />
        <h1
          className="relative type-h1 text-white text-center z-10"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Ready to find your new home?
        </h1>
      </section>

      {/* Projects Section */}
      <section className="pt-8 pb-12 lg:pt-10 lg:pb-16">
        <div className="site-container">
          {/* Header row: title + filter button */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
            <div>
              <h2
                className="type-h2 text-gray-900"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Our Projects
              </h2>
              <p className="text-gray-500 mt-1 text-sm max-w-lg">
                Explore our thoughtfully designed properties built with quality and comfort in mind.
              </p>
            </div>
            <ProjectFiltersPanel
              onApply={(f) => setFilters(f)}
              initial={filters}
            />
          </div>

          {/* Location Tabs */}
          <div className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar scroll-smooth border-b border-gray-100 mb-8">
            {LOCATION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveLocation(tab)}
                className={`px-1 pb-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${activeLocation === tab
                  ? 'text-(--color-primary) border-b-2 border-(--color-primary)'
                  : 'text-gray-500 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid - extra bottom padding on mobile for FAB */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24 md:pb-0">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24 md:pb-0">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className=""
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12 pb-24 md:pb-12">No projects match your criteria. Try adjusting the filters.</p>
          )}
        </div>
      </section>

      {/* Contact */}
      <ContactSection />
    </>
  );
}
