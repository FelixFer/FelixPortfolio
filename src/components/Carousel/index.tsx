'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import styles from './Carousel.module.scss';

interface CarouselProps {
  children: React.ReactNode[];
}

export default function Carousel({ children: slides }: CarouselProps) {
  const [curr, setCurr] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(
    () => setCurr((c) => (c === 0 ? slides.length - 1 : c - 1)),
    [slides.length]
  );

  const next = useCallback(
    () => setCurr((c) => (c === slides.length - 1 ? 0 : c + 1)),
    [slides.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) prev();
      else next();
    }
  };

  return (
    <div className={styles.outer}>
      <div className={styles.row}>
        <button
          type="button"
          onClick={prev}
          className={styles.navBtn}
          aria-label="Previous screenshot"
        >
          <FaChevronLeft size={16} aria-hidden="true" />
        </button>

        <div
          className={styles.viewport}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className={styles.track}
            style={{ transform: `translateX(-${curr * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div key={i} className={styles.slide}>
                {slide}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          className={styles.navBtn}
          aria-label="Next screenshot"
        >
          <FaChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.footerBar}>
        <span className={styles.counter} aria-live="polite">
          {curr + 1} / {slides.length}
        </span>

        <div className={styles.dots} role="group" aria-label="Slide selector">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={styles.dotBtn}
              onClick={() => setCurr(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              aria-current={curr === i ? 'true' : undefined}
            >
              <span
                className={`${styles.dotPip} ${curr === i ? styles.active : ''}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
