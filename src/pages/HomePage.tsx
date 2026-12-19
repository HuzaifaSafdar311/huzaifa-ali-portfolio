import { ArrowUpRight, FileText } from 'lucide-react';
import {
  DIRECTORY_TILES,
  HERO_METRICS,
  PROFILE,
  SERVICE_TILES,
  STACK_MARQUEE,
  type PageRoute,
  type ProjectCategory,
} from '../data/portfolio';
import { DriftTile, MagneticButton, MagneticLink } from '../components/MotionPrimitives';
import { usePrefersReducedMotion } from '../hooks/useMotionPreferences';

interface HomePageProps {
  onNavigate: (route: PageRoute, category?: ProjectCategory) => void;
  onOpenResume: () => void;
}

export function HomePage({ onNavigate, onOpenResume }: HomePageProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <>
      {/* 1. Hero Section (Warm Sand) */}
      <section
        id="hero"
        className="relative w-full bg-warm-sand overflow-hidden py-12 md:py-16"
      >
        <div className="max-w-6xl mx-auto px-page-x relative flex flex-col gap-gutter-lg">
          <div className="relative z-20 grid grid-cols-1 md:grid-cols-[1.25fr_0.9fr] items-center gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col items-start text-left gap-gutter-md min-w-0">
              <div
                className="select-none pointer-events-none leading-none -mb-2 md:-mb-3"
                aria-hidden="true"
              >
                <span className="font-display text-pale-taupe uppercase text-[clamp(2.2rem,5.5vw,4.75rem)] leading-[0.95] tracking-wide whitespace-nowrap">
                  {PROFILE.name.toUpperCase()}
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-[clamp(2.35rem,4.4vw,3.5rem)] md:leading-[1.06] text-deep-brown uppercase text-balance">
                {PROFILE.title}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-brown max-w-xl text-pretty">
                {PROFILE.heroSummary}
              </p>

              <div className="flex flex-wrap items-center justify-start gap-gutter-sm md:gap-gutter-md mt-gutter-xs">
                <MagneticLink
                  href="#/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects', 'all');
                  }}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 md:py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
                >
                  See projects
                </MagneticLink>

                <MagneticLink
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 md:py-gutter-md rounded-full bg-taupe text-on-taupe font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
                >
                  Get in touch
                </MagneticLink>

                <MagneticButton
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 md:py-gutter-md rounded-full bg-near-white border border-taupe text-deep-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>View Resume</span>
                </MagneticButton>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-end">
              <div className="w-full max-w-[340px] md:max-w-[420px] aspect-square overflow-hidden">
                {prefersReducedMotion ? (
                  <img
                    src="/assets/aistudio/developer-desk-warm.jpg"
                    alt="Illustrated developer working at a wooden desk on a laptop"
                    className="w-full h-full object-contain desk-video-blend"
                  />
                ) : (
                  <video
                    src="/assets/aistudio/developer-desk-warm.mp4"
                    poster="/assets/aistudio/developer-desk-warm.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label="Animated illustration of a developer working at a wooden desk on a laptop"
                    className="w-full h-full object-contain desk-video-blend"
                  />
                )}
              </div>
            </div>
          </div>

          <dl className="pt-gutter-lg border-t border-taupe/70 grid grid-cols-3 gap-gutter-md sm:gap-gutter-xl w-full max-w-2xl">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-start gap-gutter-xs"
              >
                <dt className="font-label text-label-sm text-brown">{metric.label}</dt>
                <dd className="font-title text-title-sm text-deep-brown tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Horizontal Moving Skills Stream Bar */}
      <section
        aria-label="Core stack stream"
        className="skills-marquee w-full bg-taupe border-y border-brown/20 py-gutter-md"
      >
        <div className="skills-marquee-track items-center gap-gutter-lg">
          <div className="flex items-center gap-gutter-lg px-gutter-md">
            {STACK_MARQUEE.map((skill) => (
              <div key={`a-${skill}`} className="flex items-center gap-gutter-lg">
                <span className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase whitespace-nowrap">
                  {skill}
                </span>
                <span className="w-2 h-2 rounded-full bg-clay shrink-0" aria-hidden="true" />
              </div>
            ))}
          </div>
          <div className="marquee-dup flex items-center gap-gutter-lg px-gutter-md" aria-hidden="true">
            {STACK_MARQUEE.map((skill) => (
              <div key={`b-${skill}`} className="flex items-center gap-gutter-lg">
                <span className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase whitespace-nowrap">
                  {skill}
                </span>
                <span className="w-2 h-2 rounded-full bg-clay shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Services Section (Near White) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="w-full bg-near-white py-section-y"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <h2 id="services-heading" className="sr-only">
            Services
          </h2>

          <div className="flex flex-col lg:flex-row items-stretch gap-gutter-lg">
            <div
              className="order-1 lg:order-2 flex items-center justify-start lg:justify-center select-none"
              aria-hidden="true"
            >
              <span className="services-vertical giant-title font-display text-pale-taupe uppercase leading-none">
                SERVICES
              </span>
            </div>

            <div className="order-2 lg:order-1 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
              {SERVICE_TILES.map((service) => (
                <DriftTile
                  key={service.title}
                  href={`#/projects?category=${service.category}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects', service.category);
                  }}
                  className={`group bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col justify-between hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 ${
                    service.featured
                      ? 'lg:row-span-2 min-h-[280px] lg:min-h-[420px] gap-gutter-xl'
                      : 'min-h-[200px] gap-gutter-lg'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <h3
                      className={`font-headline text-deep-brown uppercase ${
                        service.featured
                          ? 'text-headline-lg-mobile md:text-headline-lg'
                          : 'text-headline-md-mobile md:text-headline-md'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-on-taupe max-w-prose">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-gutter-md">
                    <span className="font-label text-label-md text-deep-brown underline decoration-clay decoration-2 underline-offset-4">
                      Check Projects
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-11 h-11 rounded-icon bg-brown text-on-brown group-hover:rotate-45 transition-transform duration-200 shrink-0"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>
                </DriftTile>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Portfolio Directory Section (Warm Sand) */}
      <section
        id="directory"
        aria-labelledby="directory-heading"
        className="w-full bg-warm-sand py-section-y"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">EXPLORE</span>
          </div>
          <div className="-mt-6 md:-mt-10 relative z-10 mb-gutter-xl">
            <h2
              id="directory-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase"
            >
              Dedicated Pages
            </h2>
            <p className="font-body text-body-md text-brown max-w-prose mt-gutter-xs">
              Every part of the portfolio lives on its own page for fast reading. Jump straight to
              what you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {DIRECTORY_TILES.map((tile) => (
              <DriftTile
                key={tile.index}
                href={`#/${tile.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tile.route);
                }}
                className="group bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col justify-between gap-gutter-lg hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-brown tabular-nums">
                    {tile.index}
                  </span>
                  <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase">
                    {tile.title}
                  </h3>
                  <p className="font-body text-body-md text-on-taupe max-w-prose">
                    {tile.description}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-deep-brown underline decoration-clay decoration-2 underline-offset-4">
                    {tile.cta}
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-icon bg-brown text-on-brown group-hover:rotate-45 transition-transform duration-200 shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </DriftTile>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
