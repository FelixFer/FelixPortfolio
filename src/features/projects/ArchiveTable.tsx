'use client';
import Image from 'next/image';
import { useState } from 'react';
import { FaGithub, FaImages } from 'react-icons/fa';
import { RxArrowTopRight } from 'react-icons/rx';
import TechBadge from '@/components/TechBadge';
import Modal from '@/components/Modal';
import Carousel from '@/components/Carousel';
import { Project, projects } from '@/data/projects';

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

  return (
    <>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 border-b border-slate-700/70 bg-indigo-950/95">
            <tr>
              <th className="py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-slate-200">
                Year
              </th>
              <th className="py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-slate-200">
                Project
              </th>
              <th className="hidden py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-slate-200 md:table-cell">
                Made at
              </th>
              <th className="hidden py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-slate-200 lg:table-cell">
                Built with
              </th>
              <th className="py-4 text-xs font-semibold uppercase tracking-wider text-slate-200">
                Links
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {projects.map((project) => (
              <tr key={`${project.title}-${project.year}`} className="align-top">
                <td className="py-5 pr-6 text-sm font-medium text-slate-400">{project.year}</td>
                <td className="py-5 pr-6">
                  <div className="text-base font-semibold text-slate-100">{project.title}</div>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <p className="mt-1 text-xs text-slate-400 md:hidden">{project.madeAt}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5 lg:hidden">
                    {project.tech.map((t) => (
                      <TechBadge key={t} label={t} />
                    ))}
                  </ul>
                </td>
                <td className="hidden py-5 pr-6 text-sm text-slate-400 md:table-cell">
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
                        className="group inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap font-medium text-slate-200 transition-colors hover:text-teal-300 focus-ring rounded"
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
                        className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-slate-300 transition-colors hover:text-teal-300 focus-ring rounded"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.slides && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-teal-300 transition-colors hover:text-teal-200 focus-ring rounded"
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
