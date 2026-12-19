import { useEffect, useRef, useState } from 'react';
import { PROFILE, type PageRoute } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/useMotionPreferences';
import { MagneticLink } from './MotionPrimitives';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: Array<{ route: PageRoute; label: string; href: string }> = [
  { route: 'home', label: 'Home', href: '#/' },
  { route: 'projects', label: 'Projects', href: '#/projects' },
  { route: 'experience', label: 'Experience', href: '#/experience' },
  { route: 'education', label: 'Education', href: '#/education' },
  { route: 'contact', label: 'Contact', href: '#/contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHidden, setIsHidden] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const currentY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, currentY / maxScroll));

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (!prefersReducedMotion) {
        if (currentY > 120 && currentY > lastScrollY.current + 6) {
          setIsHidden(true);
        } else if (currentY < lastScrollY.current - 4 || currentY <= 120) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [prefersReducedMotion, currentRoute]);

  return (
    <header
      className={`site-header sticky top-0 z-40 w-full bg-warm-sand/95 backdrop-blur-sm border-b border-taupe/40 ${
        isHidden ? 'is-hidden' : ''
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-page-x py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
      >
        <MagneticLink
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-headline-md-mobile md:text-headline-md text-deep-brown uppercase tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay"
        >
          {PROFILE.initials}
        </MagneticLink>

        <ul className="flex items-center flex-wrap gap-gutter-md md:gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <li key={item.route}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className={`nav-link font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay ${
                    isActive
                      ? 'is-active text-deep-brown'
                      : 'text-brown hover:text-deep-brown'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="w-full h-0.5 bg-taupe/40 overflow-hidden" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full bg-clay origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </header>
  );
}
