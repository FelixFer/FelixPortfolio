'use client';
import { useEffect, useRef } from 'react';

export default function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia(
      '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    if (!mediaQuery.matches) return;

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;
    let revealed = false;

    const flush = () => {
      rafId = 0;
      el.style.setProperty('--mx', `${latestX}px`);
      el.style.setProperty('--my', `${latestY}px`);
      if (!revealed) {
        revealed = true;
        el.style.opacity = '1';
      }
    };

    const onMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px at var(--mx, -999px) var(--my, -999px), rgba(94, 234, 212, 0.07), transparent 80%)',
      }}
    />
  );
}
