'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  FaAdjust,
  FaArchive,
  FaBriefcase,
  FaCheck,
  FaCode,
  FaCopy,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaSearch,
  FaTimes,
  FaUser,
  FaUsers,
} from 'react-icons/fa';
import { IconType } from 'react-icons';
import { projects } from '@/data/projects';
import { useTheme } from '@/components/ThemeProvider';
import styles from './CommandPalette.module.scss';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  title: string;
  subtitle?: string;
  keywords: string;
  icon: IconType;
  run: () => void;
}

const EMAIL = 'felixfdnd@gmail.com';

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusNotice, setStatusNotice] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commands: CommandItem[] = useMemo(() => {
    const jumpSection = (id: string) => {
      onClose();
      const target = document.getElementById(id);
      if (target) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    };

    const navItems: CommandItem[] = [
      {
        id: 'nav-about',
        group: 'Navigate',
        title: 'About & Education',
        subtitle: '#about',
        keywords: 'about bio education ndhu umn',
        icon: FaUser,
        run: () => jumpSection('about'),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        title: 'Work Experience',
        subtitle: '#experience',
        keywords: 'experience work pertamina concise backend frontend',
        icon: FaBriefcase,
        run: () => jumpSection('experience'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        title: 'Featured Projects',
        subtitle: '#projects',
        keywords: 'projects featured portfolio',
        icon: FaCode,
        run: () => jumpSection('projects'),
      },
      {
        id: 'nav-orgs',
        group: 'Navigate',
        title: 'Campus & Organizations',
        subtitle: '#organizations',
        keywords: 'organizations campus umn tvonair festival',
        icon: FaUsers,
        run: () => jumpSection('organizations'),
      },
      {
        id: 'nav-archive',
        group: 'Navigate',
        title: 'All Projects Archive',
        subtitle: '/archive',
        keywords: 'archive all projects table search',
        icon: FaArchive,
        run: () => {
          onClose();
          router.push('/archive');
        },
      },
      {
        id: 'nav-resume',
        group: 'Navigate',
        title: 'View Resume',
        subtitle: '/resume',
        keywords: 'resume cv pdf print',
        icon: FaFileAlt,
        run: () => {
          onClose();
          router.push('/resume');
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.title}`,
      group: 'Projects',
      title: project.title,
      subtitle: `${project.year} · ${project.tech.slice(0, 3).join(', ')}`,
      keywords: `${project.title} ${project.category} ${project.madeAt} ${project.tech.join(' ')}`,
      icon: project.href || project.githubUrl ? FaExternalLinkAlt : FaCode,
      run: () => {
        onClose();
        const destination = project.href ?? project.githubUrl;
        if (destination) {
          window.open(destination, '_blank', 'noopener,noreferrer');
        } else {
          router.push('/archive');
        }
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: EMAIL,
        keywords: 'copy email contact mailto',
        icon: statusNotice ? FaCheck : FaCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setStatusNotice(`Copied ${EMAIL}`);
            window.setTimeout(() => {
              setStatusNotice('');
              onClose();
            }, 900);
          } catch {
            window.location.href = `mailto:${EMAIL}`;
            onClose();
          }
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        title: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        subtitle: 'Shortcut: T',
        keywords: 'theme light dark mode toggle appearance',
        icon: FaAdjust,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/FelixFer',
        keywords: 'github code repositories',
        icon: FaGithub,
        run: () => {
          onClose();
          window.open('https://github.com/FelixFer', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/felix-frdnnd',
        keywords: 'linkedin profile career',
        icon: FaLinkedin,
        run: () => {
          onClose();
          window.open('https://www.linkedin.com/in/felix-frdnnd/', '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [onClose, router, statusNotice, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setQuery('');
    setStatusNotice('');
    window.setTimeout(() => inputRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (filtered.length > 0 ? (idx + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) =>
          filtered.length > 0 ? (idx - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, filtered, activeIndex]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>('[data-active="true"]');
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  if (!open || typeof document === 'undefined') return null;

  const groups: ('Navigate' | 'Projects' | 'Actions')[] = ['Navigate', 'Projects', 'Actions'];
  let runningIdx = -1;

  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick command palette"
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.searchBar}>
          <FaSearch aria-hidden="true" size={14} className="shrink-0 text-[var(--text-secondary)]" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            Search sections, projects, and actions
          </label>
          <input
            ref={inputRef}
            id="cmd-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or action..."
            className={styles.input}
            aria-activedescendant={filtered[activeIndex]?.id}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)] focus-ring"
          >
            <FaTimes aria-hidden="true" size={14} />
          </button>
        </div>

        <div ref={listRef} className={styles.list} role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[var(--text-heading)]">
                No commands matched &quot;{query.trim()}&quot;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 inline-flex min-h-[38px] items-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-soft-hover)] focus-ring"
              >
                Clear search
              </button>
            </div>
          ) : (
            groups.map((group) => {
              const itemsInGroup = filtered.filter((item) => item.group === group);
              if (itemsInGroup.length === 0) return null;
              return (
                <div key={group}>
                  <div className={styles.groupLabel}>{group}</div>
                  {itemsInGroup.map((item) => {
                    runningIdx += 1;
                    const idx = runningIdx;
                    const isActive = idx === activeIndex;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        id={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-active={isActive}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`${styles.item} ${isActive ? styles.active : ''} focus-ring`}
                      >
                        <span className={styles.itemMain}>
                          <Icon aria-hidden="true" size={13} className="shrink-0 opacity-85" />
                          <span className={styles.itemTitle}>{item.title}</span>
                        </span>
                        {item.subtitle && (
                          <span className={styles.itemSubtitle}>{item.subtitle}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className={styles.footer}>
          <span aria-live="polite">
            {statusNotice || 'Use arrow keys to navigate, Enter to select'}
          </span>
          <span className="font-mono text-[11px]">Esc to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
