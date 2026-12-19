'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FaCheck, FaCopy, FaEnvelope, FaFileAlt, FaSearch } from 'react-icons/fa';
import SocialIcons from '@/layout/SocialIcons';
import ThemeToggle from '@/components/ThemeToggle';
import LiveStatusStrip from './LiveStatusStrip';
import styles from './Sidebar.module.scss';

interface SidebarProps {
  activeLink: string;
  onNameClick: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'organizations', label: 'Organizations' },
];

const EMAIL = 'felixfdnd@gmail.com';

export default function Sidebar({
  activeLink,
  onNameClick,
  onOpenCommandPalette,
}: SidebarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open default mail client if clipboard permission is unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-20 lg:overflow-y-auto">
      <div>
        <div className="stagger-enter" style={{ animationDelay: '0ms' }}>
          <h1
            className={`text-4xl sm:text-5xl font-bold tracking-tight cursor-pointer text-[var(--text-heading)] ${styles.name}`}
            onClick={onNameClick}
          >
            Felix Ferdinand
          </h1>

          <h2 className="mt-3 text-lg sm:text-xl font-medium tracking-tight text-[var(--text-primary)]">
            Software Engineer &amp; AI Master&apos;s Student
          </h2>
        </div>

        <div className="stagger-enter" style={{ animationDelay: '60ms' }}>
          <p className="mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            I build fast, clear web apps with React and TypeScript, and research Information
            Retrieval &amp; RAG at National Dong Hwa University.
          </p>

          <LiveStatusStrip />
        </div>

        <div
          className="stagger-enter mt-6 flex flex-wrap items-center gap-2.5"
          style={{ animationDelay: '120ms' }}
        >
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,transform] duration-200 hover:bg-[var(--accent-soft-hover)] active:scale-[0.97] focus-ring"
          >
            <FaEnvelope
              aria-hidden="true"
              className="text-xs transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            <span>Email Me</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
            title="Copy felixfdnd@gmail.com"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,border-color,color,transform] duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-ink)] active:scale-[0.97] focus-ring"
          >
            {copied ? (
              <FaCheck aria-hidden="true" className="text-xs" style={{ color: 'var(--accent-ink)' }} />
            ) : (
              <FaCopy aria-hidden="true" className="text-xs" />
            )}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <Link
            href="/resume"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,border-color,color,transform] duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-ink)] active:scale-[0.97] focus-ring"
          >
            <FaFileAlt
              aria-hidden="true"
              className="text-xs transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            <span>View Resume</span>
          </Link>
        </div>

        <nav
          aria-label="Primary sections"
          className="stagger-enter mt-9 hidden lg:block"
          style={{ animationDelay: '180ms' }}
        >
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

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 lg:mt-8">
        <SocialIcons />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            title="Quick jump (Ctrl+K or /)"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 text-xs font-medium text-[var(--text-secondary)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,border-color,color,transform] duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)] active:scale-95 focus-ring"
          >
            <FaSearch aria-hidden="true" size={12} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-[var(--border-strong)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--text-primary)]">
              Ctrl K
            </kbd>
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
