import { BookOpen, GraduationCap } from 'lucide-react';
import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  type PageRoute,
} from '../data/portfolio';
import { MagneticLink } from '../components/MotionPrimitives';

interface EducationPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function EducationPage({ onNavigate }: EducationPageProps) {
  return (
    <>
      {/* 1. Education Section (Warm Sand) */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="w-full bg-warm-sand py-section-y overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">EDUCATION</span>
          </div>
          <h1
            id="education-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase -mt-4 md:-mt-8 relative z-10 mb-gutter-lg"
          >
            Academic Background
          </h1>

          <ol className="flex flex-col divide-y divide-taupe relative z-10">
            {EDUCATION_ITEMS.map((item) => (
              <li
                key={item.index}
                className="py-gutter-xl grid grid-cols-1 md:grid-cols-[120px_1fr] gap-gutter-md md:gap-gutter-xl items-start"
              >
                <span className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-brown tabular-nums">
                  {item.index}
                </span>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm text-brown">
                    {item.icon === 'graduation' ? (
                      <GraduationCap className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-label text-label-md text-brown">
                      {item.institution} · {item.period}
                    </span>
                  </div>
                  <h2 className="font-title text-title-sm text-deep-brown">{item.degree}</h2>
                  <p className="font-body text-body-md text-brown max-w-prose">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Certifications Section (Near White) */}
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="w-full bg-near-white py-section-y overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">
              CERTIFICATIONS
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs -mt-4 md:-mt-8 relative z-10 mb-gutter-xl">
            <h2
              id="certifications-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase"
            >
              Verified Credentials
            </h2>
            <p className="font-body text-body-md text-brown max-w-prose">
              Completed coursework and simulations in machine learning, AI agents, generative AI,
              and cloud computing.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg relative z-10">
            {CERTIFICATION_ITEMS.map((cert) => (
              <li
                key={cert.index}
                className="bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col justify-between gap-gutter-md hover:bg-taupe-hover transition-colors duration-200"
              >
                <span className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-deep-brown tabular-nums">
                  {cert.index}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-sm text-deep-brown">{cert.title}</h3>
                  <p className="font-label text-label-sm text-on-taupe">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. CTA (Warm Sand) */}
      <section aria-labelledby="edu-cta-heading" className="w-full bg-warm-sand py-section-y">
        <div className="max-w-6xl mx-auto px-page-x flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="edu-cta-heading"
              className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase"
            >
              Explore shipped work next
            </h2>
            <p className="font-body text-body-md text-brown">
              See how these foundations translate into production AI and full-stack systems.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <MagneticLink
              href="#/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              View Projects
            </MagneticLink>
            <MagneticLink
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
            >
              Contact Me
            </MagneticLink>
          </div>
        </div>
      </section>
    </>
  );
}
