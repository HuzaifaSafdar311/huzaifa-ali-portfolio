import { useState } from 'react';
import {
  TIMELINE_ITEMS,
  TIMELINE_STATS,
  type PageRoute,
  type TimelineCategory,
} from '../data/portfolio';
import { MagneticLink } from '../components/MotionPrimitives';

interface ExperiencePageProps {
  onNavigate: (route: PageRoute) => void;
}

const TIMELINE_FILTERS: Array<{ key: TimelineCategory; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'work', label: 'Work' },
  { key: 'project', label: 'Projects' },
  { key: 'education', label: 'Education' },
];

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  const [filter, setFilter] = useState<TimelineCategory>('all');

  const visibleItems = TIMELINE_ITEMS.filter(
    (item) => filter === 'all' || item.type === filter,
  );

  return (
    <>
      {/* 1. Timeline Header (Warm Sand) */}
      <section
        id="timeline-hero"
        className="relative w-full bg-warm-sand py-section-y overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">TIMELINE</span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-gutter-lg -mt-4 md:-mt-8 relative z-10">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase">
                Work Experience &amp; Milestones
              </h1>
              <p className="font-body text-body-lg text-brown max-w-prose">
                A chronological view of internships, shipped AI/full-stack systems, and computer
                science education from 2024 to 2026.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-gutter-xs"
              role="group"
              aria-label="Filter timeline entries"
            >
              {TIMELINE_FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(item.key)}
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-brown text-on-brown'
                        : 'bg-taupe text-on-taupe hover:bg-taupe-hover'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Chronological Timeline (Near White) */}
      <section
        id="timeline"
        aria-labelledby="timeline-list-heading"
        className="w-full bg-near-white py-section-y"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <h2 id="timeline-list-heading" className="sr-only">
            Chronological Career Timeline
          </h2>

          <ol className="relative border-l-2 border-taupe ml-gutter-sm md:ml-gutter-md pl-gutter-lg md:pl-gutter-xl flex flex-col gap-gutter-xl">
            {visibleItems.map((item) => (
              <li
                key={item.index}
                className="relative grid grid-cols-1 lg:grid-cols-[180px_1fr] gap-gutter-md items-start"
              >
                <span
                  className={`absolute -left-[33px] md:-left-[41px] top-2 w-4 h-4 rounded-full border-4 border-near-white ${
                    item.type === 'work' ? 'bg-clay' : 'bg-brown'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-brown tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-label text-label-sm text-brown">{item.period}</span>
                </div>
                <article className="bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-md hover:bg-taupe-hover transition-colors duration-200">
                  <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-taupe">{item.org}</span>
                      <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${
                        item.type === 'work'
                          ? 'bg-brown text-on-brown'
                          : 'bg-near-white text-deep-brown'
                      }`}
                    >
                      {item.typeLabel}
                    </span>
                  </header>

                  {item.bullets ? (
                    <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-taupe list-disc pl-5">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}

                  {item.description ? (
                    <p className="font-body text-body-md text-on-taupe max-w-prose">
                      {item.description}
                    </p>
                  ) : null}

                  {item.tags && item.tags.length > 0 ? (
                    <footer className="flex flex-wrap gap-gutter-xs">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-gutter-md py-gutter-xs rounded-full bg-near-white text-deep-brown font-label text-label-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </footer>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Summary & CTA Section (Warm Sand) */}
      <section aria-labelledby="timeline-cta-heading" className="w-full bg-warm-sand py-section-y">
        <div className="max-w-6xl mx-auto px-page-x flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
            {TIMELINE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-xs"
              >
                <span className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-deep-brown tabular-nums">
                  {stat.value}
                </span>
                <p className="font-title text-title-sm text-deep-brown">{stat.label}</p>
                <p className="font-body text-body-md text-on-taupe">{stat.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-lg border-t border-taupe">
            <div className="flex flex-col gap-gutter-xs">
              <h2
                id="timeline-cta-heading"
                className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase"
              >
                Ready to collaborate?
              </h2>
              <p className="font-body text-body-md text-brown">
                Seeking a Software Engineering internship and open to AI engineering
                builds.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <MagneticLink
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
              >
                Back to Portfolio
              </MagneticLink>
              <MagneticLink
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
              >
                Get in touch
              </MagneticLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
