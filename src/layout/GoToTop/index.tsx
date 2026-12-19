'use client';
import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function GoToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      className={`fixed bottom-24 right-4 z-40 transition-opacity duration-300 lg:bottom-8 lg:right-8 ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
      aria-hidden={!isVisible}
    >
      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={isVisible ? 0 : -1}
        className="group flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--surface)] text-[var(--accent-ink)] shadow-lg transition-[background-color,transform] duration-200 hover:bg-[var(--accent-soft-hover)] active:scale-95 focus-ring"
        aria-label="Back to top"
      >
        <FaArrowUp
          size={17}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  );
}
