'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import ProjectCard from './ProjectCard';
import Modal from '@/components/Modal';
import Carousel from '@/components/Carousel';
import { featuredProjects, PROJECT_DOMAINS, Project, ProjectDomain } from '@/data/projects';

type FilterTab = 'All' | ProjectDomain;

export default function ProjectsSection() {
  const [activeDomain, setActiveDomain] = useState<FilterTab>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const tabs: { label: FilterTab; count: number }[] = useMemo(() => {
    return [
      { label: 'All', count: featuredProjects.length },
      ...PROJECT_DOMAINS.map((domain) => ({
        label: domain,
        count: featuredProjects.filter((p) => p.domains.includes(domain)).length,
      })),
    ];
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeDomain === 'All') return featuredProjects;
    return featuredProjects.filter((p) => p.domains.includes(activeDomain));
  }, [activeDomain]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20">
      <div className="section-nav">
        <h2
          id="projects-heading"
          className="text-sm font-bold uppercase tracking-wider text-[var(--text-heading)]"
        >
          Projects
        </h2>
      </div>

      <div
        role="tablist"
        aria-label="Filter featured projects by domain"
        className="mb-6 flex flex-wrap items-center gap-2 lg:px-5"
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
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-95 focus-ring"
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

      <div key={activeDomain} className="group/list space-y-10 lg:space-y-4">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onOpenModal={project.slides ? () => setActiveProject(project) : undefined}
          />
        ))}
      </div>

      <div className="mt-8 lg:px-5">
        <Link
          href="/archive"
          className="group inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[var(--text-heading)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
        >
          <span>View Full Project Archive</span>
          <FaArrowRight
            aria-hidden="true"
            size={14}
            className="shrink-0 transition-transform duration-150 group-hover:translate-x-1"
          />
        </Link>
      </div>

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
    </section>
  );
}
