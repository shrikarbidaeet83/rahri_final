import Link from 'next/link';
import type { Project } from '@/types/property';
import ProjectCard from '@/components/public/layout/project/ProjectCard';

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects ({ projects }: FeaturedProjectsProps) {
  if (!projects?.length) return null;

  return (
    <section className="section bg-[var(--bg-2)]">
      <div className="site-container">
        <div className="mb-6 lg:mb-7 flex items-start lg:items-center justify-between gap-6">
          <div className="min-w-0">
            <h2
              className="type-h2 text-gray-900"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Our Featured Projects
            </h2>
            <p className="text-gray-500 mt-1.5">
              Explore our thoughtfully designed properties built with quality and comfort in mind.
            </p>
          </div>
          <div className="hidden sm:flex items-center justify-end gap-4 flex-1">
            <Link href="/projects" className="pub-btn pub-btn-primary !border-0 shrink-0 whitespace-nowrap focus-visible:outline-none">
              View our projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24 md:pb-0">
          {projects.slice(0, 3).map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="mt-6 lg:mt-7 text-center sm:hidden">
          <Link href="/projects" className="pub-btn pub-btn-primary !border-0 focus-visible:outline-none">
            View our projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
