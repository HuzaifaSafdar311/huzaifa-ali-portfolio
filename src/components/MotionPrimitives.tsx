import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, MouseEvent } from 'react';
import { useCanAnimatePointer } from '../hooks/useMotionPreferences';

function applyMagneticTransform(el: HTMLElement, e: MouseEvent<HTMLElement>) {
  const rect = el.getBoundingClientRect();
  const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
  const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
  el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
}

function resetTransform(el: HTMLElement) {
  el.style.transform = 'translate3d(0, 0, 0)';
}

export function MagneticButton({
  onMouseMove,
  onMouseLeave,
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const canAnimate = useCanAnimatePointer();

  return (
    <button
      {...props}
      className={`magnetic-btn ${className}`}
      onMouseMove={(e) => {
        if (canAnimate) applyMagneticTransform(e.currentTarget, e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        if (canAnimate) resetTransform(e.currentTarget);
        onMouseLeave?.(e);
      }}
    >
      {children}
    </button>
  );
}

export function MagneticLink({
  onMouseMove,
  onMouseLeave,
  className = '',
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const canAnimate = useCanAnimatePointer();

  return (
    <a
      {...props}
      className={`magnetic-btn ${className}`}
      onMouseMove={(e) => {
        if (canAnimate) applyMagneticTransform(e.currentTarget, e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        if (canAnimate) resetTransform(e.currentTarget);
        onMouseLeave?.(e);
      }}
    >
      {children}
    </a>
  );
}

export function DriftTile({
  onMouseMove,
  onMouseLeave,
  className = '',
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const canAnimate = useCanAnimatePointer();

  return (
    <a
      {...props}
      className={`drift-tile ${className}`}
      onMouseMove={(e) => {
        if (canAnimate) {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          e.currentTarget.style.transform = `translate3d(${(nx * 8).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
        }
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        if (canAnimate) resetTransform(e.currentTarget);
        onMouseLeave?.(e);
      }}
    >
      {children}
    </a>
  );
}

export function TiltCard({
  onMouseMove,
  onMouseLeave,
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  const canAnimate = useCanAnimatePointer();

  return (
    <article
      {...props}
      className={`tilt-card ${className}`}
      onMouseMove={(e) => {
        if (canAnimate) {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          e.currentTarget.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
        }
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        if (canAnimate) {
          e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
        }
        onMouseLeave?.(e);
      }}
    >
      {children}
    </article>
  );
}
