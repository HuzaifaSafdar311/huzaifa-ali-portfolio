import { useEffect, useRef } from 'react';
import { useCanAnimatePointer } from '../hooks/useMotionPreferences';

export function CursorRing() {
  const canAnimate = useCanAnimatePointer();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canAnimate) return;
    const ring = ringRef.current;
    if (!ring) return;

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        cx = tx;
        cy = ty;
        visible = true;
        ring.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, article, input, textarea'));
      ring.classList.toggle('is-active', isInteractive);
    };

    const handleLeave = () => {
      visible = false;
      ring.style.opacity = '0';
    };

    const tick = () => {
      if (visible) {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        ring.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [canAnimate]);

  if (!canAnimate) return null;

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />;
}
