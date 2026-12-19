'use client';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { FaGithub, FaImages, FaSearch, FaTimes } from 'react-icons/fa';
import { RxArrowTopRight } from 'react-icons/rx';
import TechBadge from '@/components/TechBadge';
import Modal from '@/components/Modal';
import Carousel from '@/components/Carousel';
import { Project, PROJECT_DOMAINS, ProjectDomain, projects } from '@/data/projects';

type FilterTab = 'All' | ProjectDomain;

function formatHost(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function ArchiveTable() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [query, setQuery] = useState('');
  const [activeDomain, setActiveDomain] = useState<FilterTab>('All');

  const tabs: { label: FilterTab; count: number }[] = useMemo(() => {
    return [
      { label: 'All', count: projects.length },
      ...PROJECT_DOMAINS.map((domain) => ({
        label: domain,
        count: projects.filter((p) => p.domains.includes(domain)).length,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const domainOk = activeDomain === 'All' || project.domains.includes(activeDomain);
      if (!domainOk) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.madeAt.toLowerCase().includes(q) ||
        project.year.includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeDomain]);

  const resetFilters = () => {
    setQuery('');
    setActiveDomain('All');
  };

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <label
            htmlFor="archive-search"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Search projects or tech
          </label>
          <div className="relative flex items-center">
            <FaSearch
              aria-hidden="true"
              size={13}
              className="pointer-events-none absolute left-3.5 text-[var(--text-secondary)]"
            />
            <input
              id="archive-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="React, PostgreSQL, Bookroom..."
              className="h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-9 pr-11 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--accent)] focus-ring"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)] focus-ring"
              >
                <FaTimes aria-hidden="true" size={13} />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter archive by domain"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map(({ label, count }) => {
            const selected = activeDomain === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveDomain(label)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-95 focus-ring"
                style={
                  selected
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent-ink)',
                      }
                    : {
                        backgroundColor: 'var(--surface-elevated)',
                        borderColor: 'var(--border)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                <span>{label}</span>
                <span className="tabular-nums opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-xs text-[var(--text-secondary)] tabular-nums" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
          <p className="text-base font-medium text-[var(--text-heading)]">
            No projects matched &quot;{query.trim() || activeDomain}&quot;.
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try a different technology keyword or clear the active filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-soft-hover)] active:scale-95 focus-ring"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead
              className="sticky top-0 z-10 border-b"
              style={{
                backgroundColor: 'var(--surface-sticky)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <tr>
                <th className="py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)]">
                  Year
                </th>
                <th className="py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)]">
                  Project
                </th>
                <th className="hidden py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)] md:table-cell">
                  Made at
                </th>
                <th className="hidden py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)] lg:table-cell">
                  Built with
                </th>
                <th className="py-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)]">
                  Links
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((project) => (
                <tr
                  key={`${project.title}-${project.year}`}
                  className="align-top transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                >
                  <td className="py-5 pr-6 text-sm font-medium text-[var(--text-secondary)] tabular-nums">
                    {project.year}
                  </td>
                  <td className="py-5 pr-6">
                    <div className="text-base font-semibold text-[var(--text-heading)]">
                      {project.title}
                    </div>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] md:hidden">
                      {project.madeAt}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5 lg:hidden">
                      {project.tech.map((t) => (
                        <TechBadge key={t} label={t} />
                      ))}
                    </ul>
                  </td>
                  <td className="hidden py-5 pr-6 text-sm text-[var(--text-secondary)] md:table-cell">
                    {project.madeAt}
                  </td>
                  <td className="hidden py-5 pr-6 lg:table-cell">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <TechBadge key={t} label={t} />
                      ))}
                    </ul>
                  </td>
                  <td className="py-5">
                    <div className="flex flex-col items-start gap-2 text-sm">
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap font-medium text-[var(--text-heading)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
                        >
                          <span>{formatHost(project.href)}</span>
                          <RxArrowTopRight
                            aria-hidden="true"
                            className="shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
                        >
                          <FaGithub aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.slides && (
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[var(--accent-ink)] transition-colors hover:underline focus-ring rounded"
                        >
                          <FaImages aria-hidden="true" />
                          <span>Screenshots ({project.slides.length})</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeProject?.slides && (
        <Modal
          key={activeProject.title}
          open={true}
          onClose={() => setActiveProject(null)}
          title={activeProject.title}
          maxWidthClass={activeProject.aspect === 'portrait' ? 'max-w-md' : 'max-w-4xl'}
        >
          <Carousel>
            {activeProject.slides.map((slide, j) => (
              <Image
                key={j}
                src={slide.src}
                alt={slide.alt}
                placeholder="blur"
                sizes={
                  activeProject.aspect === 'portrait'
                    ? '(max-width: 640px) 85vw, 380px'
                    : '(max-width: 768px) 92vw, 820px'
                }
              />
            ))}
          </Carousel>
        </Modal>
      )}
    </>
  );
}
