import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type PageRoute,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { MagneticLink, TiltCard } from '../components/MotionPrimitives';
import { ProjectModal } from '../components/ProjectModal';

interface ProjectsPageProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onNavigate: (route: PageRoute) => void;
}

const FILTERS: Array<{ key: ProjectCategory; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'ai-ml', label: 'AI / ML' },
  { key: 'full-stack', label: 'Full-Stack' },
  { key: 'pipelines', label: 'Pipelines & Tools' },
];

export function ProjectsPage({
  activeCategory,
  onCategoryChange,
  onNavigate,
}: ProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = PROJECTS.filter(
    (project) => activeCategory === 'all' || project.categories.includes(activeCategory),
  );

  return (
    <>
      {/* 1. Projects Header (Warm Sand) */}
      <section
        id="projects-hero"
        className="relative w-full bg-warm-sand py-section-y overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">PROJECTS</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg -mt-4 md:-mt-8 relative z-10">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase">
                Selected Work
              </h1>
              <p className="font-body text-body-lg text-brown max-w-prose">
                Production RAG engines, RLHF pipelines, multi-tenant SaaS backends, and async
                automation tools.
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-gutter-xs"
              role="group"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((filter) => {
                const active = activeCategory === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCategoryChange(filter.key)}
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-brown text-on-brown'
                        : 'bg-taupe text-on-taupe hover:bg-taupe-hover'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Projects Grid (Near White) */}
      <section id="projects-grid" aria-label="Projects list" className="w-full bg-near-white py-section-y">
        <div className="max-w-6xl mx-auto px-page-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleProjects.map((project) => (
            <TiltCard
              key={project.id}
              className="bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col justify-between gap-gutter-lg hover:bg-taupe-hover transition-colors duration-200"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase">
                    {project.title}
                  </h2>
                  <p className="font-label text-label-sm text-on-taupe">{project.meta}</p>
                </header>
                <p className="font-body text-body-md text-on-taupe">{project.summary}</p>
              </div>
              <footer className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <div className="flex flex-wrap gap-gutter-xs">
                  {project.cardTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-gutter-md py-gutter-xs rounded-full bg-near-white text-deep-brown font-label text-label-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="font-label text-label-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
                  >
                    Details
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-brown transition-colors duration-200"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </footer>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 3. Next Step CTA (Warm Sand) */}
      <section aria-labelledby="projects-cta-heading" className="w-full bg-warm-sand py-section-y">
        <div className="max-w-6xl mx-auto px-page-x flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="projects-cta-heading"
              className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase"
            >
              Want to see the timeline?
            </h2>
            <p className="font-body text-body-md text-brown">
              Explore internships, milestones, or reach out for an AI/full-stack build.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <MagneticLink
              href="#/experience"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('experience');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              View Experience
            </MagneticLink>
            <MagneticLink
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              Hire Me
            </MagneticLink>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
