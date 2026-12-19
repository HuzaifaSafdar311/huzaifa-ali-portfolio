import { ArrowUp } from 'lucide-react';
import { FOOTER_MARQUEE, PROFILE } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-warm-sand border-t border-taupe/50 overflow-hidden">
      <div
        className="footer-stream w-full bg-near-white border-b border-taupe/40 py-gutter-sm overflow-hidden"
        aria-hidden="true"
      >
        <div className="footer-stream-track items-center gap-gutter-lg">
          <div className="flex items-center gap-gutter-lg px-gutter-md">
            {FOOTER_MARQUEE.map((text) => (
              <div key={`a-${text}`} className="flex items-center gap-gutter-lg">
                <span className="font-label text-label-sm text-brown whitespace-nowrap">
                  {text}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-clay shrink-0" />
              </div>
            ))}
          </div>
          <div className="marquee-dup flex items-center gap-gutter-lg px-gutter-md">
            {FOOTER_MARQUEE.map((text) => (
              <div key={`b-${text}`} className="flex items-center gap-gutter-lg">
                <span className="font-label text-label-sm text-brown whitespace-nowrap">
                  {text}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-clay shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-page-x py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <p className="font-body text-label-md text-brown">
          {PROFILE.name} · {PROFILE.location}
        </p>
        <MagneticButton
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-taupe text-on-taupe font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
        >
          <span>Back to top</span>
          <ArrowUp
            className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-200"
            aria-hidden="true"
          />
        </MagneticButton>
      </div>
    </footer>
  );
}
