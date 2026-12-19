import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-deep-brown/65 p-gutter-md md:p-gutter-xl flex items-center justify-center overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-near-white border border-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-lg my-auto">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-sm text-brown">{project.meta}</p>
            <h2
              id="project-modal-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-icon bg-taupe text-on-taupe hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div>
            <h3 className="font-title text-title-sm text-deep-brown mb-gutter-xs">
              Problem &amp; Architecture
            </h3>
            <p className="font-body text-body-md text-brown">{project.architecture}</p>
          </div>
          <div>
            <h3 className="font-title text-title-sm text-deep-brown mb-gutter-xs">
              Measurable Outcome
            </h3>
            <p className="font-body text-body-md text-brown">{project.outcome}</p>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            {project.modalTags.map((tag) => (
              <span
                key={tag}
                className="px-gutter-md py-gutter-xs rounded-full bg-taupe text-on-taupe font-label text-label-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-taupe">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
