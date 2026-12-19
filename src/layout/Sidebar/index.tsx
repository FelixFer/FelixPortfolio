'use client';
import Link from 'next/link';
import { FaEnvelope, FaFileAlt } from 'react-icons/fa';
import SocialIcons from '@/layout/SocialIcons';
import styles from './Sidebar.module.scss';

interface SidebarProps {
  activeLink: string;
  onNameClick: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'organizations', label: 'Organizations' },
];

export default function Sidebar({ activeLink, onNameClick }: SidebarProps) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-20 lg:overflow-y-auto">
      <div>
        <h1
          className={`text-slate-100 text-4xl sm:text-5xl font-bold tracking-tight cursor-pointer ${styles.name}`}
          onClick={onNameClick}
        >
          Felix Ferdinand
        </h1>

        <h2 className="mt-3 text-lg sm:text-xl font-medium tracking-tight text-slate-200">
          Software Engineer &amp; AI Master&apos;s Student
        </h2>

        <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-slate-400">
          I build fast, clear web apps with React and TypeScript, and research Information
          Retrieval &amp; RAG at National Dong Hwa University.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="mailto:felixfdnd@gmail.com"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-teal-400/15 px-4 py-2 text-sm font-medium text-teal-300 ring-1 ring-inset ring-teal-400/30 transition-colors duration-200 hover:bg-teal-400/25 focus-ring"
          >
            <FaEnvelope aria-hidden="true" className="text-xs" />
            <span>Email Me</span>
          </a>
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-teal-400/40 hover:text-teal-300 focus-ring"
          >
            <FaFileAlt aria-hidden="true" className="text-xs" />
            <span>View Resume</span>
          </Link>
        </div>

        <nav aria-label="Primary sections" className="mt-10 hidden lg:block">
          <ul>
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = activeLink === id;
              return (
                <li key={id} className="my-1">
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`${styles.navLink} ${isActive ? styles.active : ''} focus-ring rounded`}
                  >
                    <span className={styles.indicator} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <SocialIcons />
    </header>
  );
}
