'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import ProjectCard from './ProjectCard';
import Modal from '@/components/Modal';
import Carousel from '@/components/Carousel';
import { featuredProjects } from '@/data/projects';

export default function ProjectsSection() {
  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
  const activeProject = openModalIndex !== null ? featuredProjects[openModalIndex] : null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20">
      <div className="section-nav">
        <h2
          id="projects-heading"
          className="text-sm font-bold uppercase tracking-widest text-slate-200"
        >
          Projects
        </h2>
      </div>

      <div className="group/list space-y-10 lg:space-y-4">
        {featuredProjects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            onOpenModal={project.slides ? () => setOpenModalIndex(i) : undefined}
          />
        ))}
      </div>

      <div className="mt-8 lg:px-5">
        <Link
          href="/archive"
          className="group inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-slate-200 transition-colors hover:text-teal-300 focus-ring rounded"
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
          onClose={() => setOpenModalIndex(null)}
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
