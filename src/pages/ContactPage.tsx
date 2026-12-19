import { useState, type FormEvent } from 'react';
import { Briefcase, Check, Code2, Copy, Phone, Send } from 'lucide-react';
import { HELP_AREAS, PROFILE } from '../data/portfolio';
import { MagneticButton, MagneticLink } from '../components/MotionPrimitives';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const trimmedScope = scope.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('Please enter your name, email, and project or role brief.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
    const lines = [`Name: ${trimmedName}`, `Email: ${trimmedEmail}`];
    if (trimmedCompany) lines.push(`Company: ${trimmedCompany}`);
    if (trimmedScope) lines.push(`Role / Scope: ${trimmedScope}`);
    lines.push('', trimmedMessage);

    setStatus('Drafted! Opening your email client.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      lines.join('\n'),
    )}`;
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setScope('');
    setMessage('');
    setStatus('');
  };

  return (
    <>
      {/* 1. Hero / Intro Section (Warm Sand) */}
      <section
        id="contact-hero"
        className="relative w-full bg-warm-sand py-section-y overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-page-x">
          <div className="select-none pointer-events-none" aria-hidden="true">
            <span className="giant-title font-display text-pale-taupe uppercase">CONTACT</span>
          </div>

          <div className="flex flex-col gap-gutter-md -mt-4 md:-mt-8 relative z-10 max-w-3xl">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-brown uppercase">
              Let&apos;s Build Something Useful
            </h1>
            <p className="font-body text-body-lg text-brown max-w-prose">
              {PROFILE.location} · Seeking a Software Engineering internship and open to
              AI/ML engineering or full-stack product builds.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-taupe text-on-taupe font-label text-label-sm">
                <span className="w-2 h-2 rounded-full bg-clay shrink-0" aria-hidden="true" />
                Available for Internships &amp; Remote Builds
              </span>
              <span className="font-label text-label-sm text-brown">
                Typical response within 24 hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Channels & Hire Me Form (Near White) */}
      <section
        id="hire-form-section"
        aria-labelledby="hire-form-heading"
        className="w-full bg-near-white py-section-y"
      >
        <div className="max-w-6xl mx-auto px-page-x grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Direct Channels & Roles */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2
                id="hire-form-heading"
                className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase"
              >
                Direct Channels
              </h2>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-title text-title-sm text-deep-brown underline decoration-clay decoration-2 underline-offset-4 hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay break-all"
              >
                {PROFILE.email}
              </a>
              <div>
                <MagneticButton
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-taupe text-on-taupe font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </MagneticButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <MagneticLink
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-taupe text-on-taupe font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </MagneticLink>
              <MagneticLink
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-taupe text-on-taupe font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </MagneticLink>
              <MagneticLink
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-taupe text-on-taupe font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-taupe-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </MagneticLink>
            </div>

            <div className="bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase">
                How I Can Help
              </h3>
              <ol className="flex flex-col gap-gutter-md">
                {HELP_AREAS.map((area) => (
                  <li key={area.index} className="flex items-start gap-gutter-md">
                    <span className="font-numeral text-title-sm text-deep-brown tabular-nums">
                      {area.index}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-sm text-deep-brown">
                        {area.title}
                      </span>
                      <span className="font-body text-body-md text-on-taupe">
                        {area.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Hire Me Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            onReset={handleReset}
            noValidate
            className="lg:col-span-7 bg-taupe text-on-taupe rounded-tile p-tile-pad flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-brown uppercase">
                Hire Me Inquiry
              </h2>
              <p className="font-body text-body-md text-on-taupe">
                Send your project brief or role details directly to Huzaifa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-deep-brown">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-icon bg-near-white border border-brown/30 px-gutter-md py-gutter-sm font-body text-body-md text-deep-brown placeholder:text-brown/70 focus:outline-2 focus:outline-clay"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-deep-brown">Your Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-icon bg-near-white border border-brown/30 px-gutter-md py-gutter-sm font-body text-body-md text-deep-brown placeholder:text-brown/70 focus:outline-2 focus:outline-clay"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-deep-brown">Company / Team</span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-icon bg-near-white border border-brown/30 px-gutter-md py-gutter-sm font-body text-body-md text-deep-brown placeholder:text-brown/70 focus:outline-2 focus:outline-clay"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-deep-brown">Role or Scope</span>
                <input
                  type="text"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="e.g., SWE Intern / RAG MVP"
                  className="w-full rounded-icon bg-near-white border border-brown/30 px-gutter-md py-gutter-sm font-body text-body-md text-deep-brown placeholder:text-brown/70 focus:outline-2 focus:outline-clay"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-deep-brown">
                Project Brief or Role Details
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you're building, team context, or next interview steps..."
                className="w-full rounded-icon bg-near-white border border-brown/30 px-gutter-md py-gutter-sm font-body text-body-md text-deep-brown placeholder:text-brown/70 focus:outline-2 focus:outline-clay"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-full bg-brown text-on-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-deep-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </MagneticButton>
                <button
                  type="reset"
                  className="px-gutter-lg py-gutter-md rounded-full bg-near-white text-deep-brown font-label text-label-md whitespace-nowrap shrink-0 hover:bg-warm-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay transition-colors duration-200 cursor-pointer"
                >
                  Clear
                </button>
              </div>
              {status ? (
                <p role="status" aria-live="polite" className="font-label text-label-sm text-deep-brown">
                  {status}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
