import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROFILE,
  RESUME_CERTIFICATIONS_SUMMARY,
  RESUME_EXPERIENCE,
  RESUME_PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-deep-brown/65 p-gutter-md md:p-gutter-xl flex items-start justify-center overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-near-white border border-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-lg my-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-taupe">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="resume-modal-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase"
            >
              {PROFILE.name}
            </h2>
            <p className="font-title text-title-sm text-brown">{PROFILE.resumeSubtitle}</p>
            <p className="font-label text-label-sm text-brown tabular-nums">
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
            <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-clay transition-colors duration-200"
              >
                {PROFILE.linkedinDisplay}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-clay transition-colors duration-200"
              >
                {PROFILE.githubDisplay}
              </a>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-clay transition-colors duration-200"
              >
                {PROFILE.portfolioDisplay}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className="inline-flex items-center justify-center w-11 h-11 rounded-icon bg-taupe text-on-taupe hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Summary
            </h3>
            <p className="font-body text-body-md text-brown">{PROFILE.resumeSummary}</p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Education
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-body text-body-md text-deep-brown font-bold">
                University of Agriculture, Faisalabad
              </p>
              <span className="font-label text-label-sm text-brown tabular-nums">
                Sep 2026 – Mar 2030
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <p className="font-body text-body-md text-brown">B.S. in Computer Science</p>
              <span className="font-label text-label-sm text-brown">Faisalabad, Pakistan</span>
            </div>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Technical Skills
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              {TECHNICAL_SKILLS.map((skill) => (
                <li key={skill.label} className="font-body text-body-md text-brown">
                  <strong className="text-deep-brown">{skill.label}:</strong> {skill.items}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Experience
            </h3>
            {RESUME_EXPERIENCE.map((exp) => (
              <div key={exp.role} className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                  <p className="font-body text-body-md text-deep-brown font-bold">{exp.role}</p>
                  <span className="font-label text-label-sm text-brown">{exp.meta}</span>
                </div>
                <ul className="list-disc pl-5 flex flex-col gap-gutter-xs">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="font-body text-body-md text-brown">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Projects
            </h3>
            {RESUME_PROJECTS.map((project) => (
              <div key={project.title} className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                  <p className="font-body text-body-md text-deep-brown font-bold">
                    {project.title}
                  </p>
                  <span className="font-label text-label-sm text-brown tabular-nums">
                    {project.period}
                  </span>
                </div>
                <p className="font-label text-label-sm text-clay">{project.stack}</p>
                <ul className="list-disc pl-5 flex flex-col gap-gutter-xs">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="font-body text-body-md text-brown">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-sm text-deep-brown uppercase tracking-wide pb-gutter-xs border-b border-taupe/60">
              Certifications
            </h3>
            <p className="font-body text-body-md text-brown">{RESUME_CERTIFICATIONS_SUMMARY}</p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-taupe">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              <span>Open LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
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
