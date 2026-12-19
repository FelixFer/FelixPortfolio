import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import CursorSpotlight from '@/components/CursorSpotlight';
import ReadingProgress from '@/components/ReadingProgress';
import ThemeToggle from '@/components/ThemeToggle';
import ArchiveTable from '@/features/projects/ArchiveTable';
import Footer from '@/layout/Footer';

export const metadata: Metadata = {
  title: 'Project Archive',
  description:
    'A complete archive of web, mobile, and AI projects built by Felix Ferdinand across university, internships, and personal work.',
  alternates: {
    canonical: '/archive',
  },
};

export default function ArchivePage() {
  return (
    <div className="page-canvas min-h-screen">
      <a
        href="#archive-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--selection-text)] focus:shadow-lg"
      >
        Skip to content
      </a>

      <ReadingProgress />
      <CursorSpotlight />

      <div className="mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-16 xl:px-24">
        <header>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--accent-ink)] transition-colors focus-ring rounded"
            >
              <FaArrowLeft
                aria-hidden="true"
                size={13}
                className="transition-transform duration-150 group-hover:-translate-x-1"
              />
              <span>Felix Ferdinand</span>
            </Link>

            <ThemeToggle />
          </div>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-heading)] sm:text-5xl">
            All Projects
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            A complete list of web apps, mobile apps, academic work, and personal experiments I have
            built over the years.
          </p>
        </header>

        <main id="archive-content">
          <ArchiveTable />
        </main>

        <Footer />
      </div>
    </div>
  );
}
