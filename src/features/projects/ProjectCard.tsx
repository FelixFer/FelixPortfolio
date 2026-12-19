'use client';
import Image from 'next/image';
import { FaGithub, FaImages } from 'react-icons/fa';
import { RxArrowTopRight } from 'react-icons/rx';
import TechBadge from '@/components/TechBadge';
import { Project } from '@/data/projects';
import styles from './projects.module.scss';

interface ProjectCardProps {
  project: Project;
  onOpenModal?: () => void;
}

export default function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
  const { title, year, category, description, tech, thumbnail, thumbnailAlt, href, githubUrl, slides } =
    project;

  const isGalleryOnly = Boolean(slides && !href);

  return (
    <article className="card-hover group grid gap-4 sm:grid-cols-[32%_68%] sm:gap-5 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="sm:order-last">
        <h3>
          {isGalleryOnly ? (
            <button
              type="button"
              onClick={onOpenModal}
              className={`${styles.titleLink} group-hover:text-teal-300 focus-ring rounded`}
            >
              <span
                className="absolute -inset-x-2 -inset-y-2 rounded-md lg:inset-0"
                aria-hidden="true"
              />
              <span>{title}</span>
              <span className="ml-2 inline-flex items-center gap-1 whitespace-nowrap align-middle text-xs font-medium text-teal-300/90">
                <FaImages
                  aria-hidden="true"
                  className="inline-block shrink-0 transition-transform duration-150 group-hover:scale-110"
                />
                <span>Screenshots</span>
              </span>
            </button>
          ) : (
            <a
              href={href ?? githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.titleLink} group-hover:text-teal-300 focus-ring rounded`}
            >
              <span
                className="absolute -inset-x-2 -inset-y-2 rounded-md lg:inset-0"
                aria-hidden="true"
              />
              <span>{title}</span>
              <RxArrowTopRight
                aria-hidden="true"
                className="ml-1 inline-block shrink-0 align-middle transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </h3>

        <p className={styles.category}>
          {category} · {year}
        </p>

        <p className={styles.description}>{description}</p>

        {githubUrl && href && (
          <div className="relative z-10 mt-2.5 flex flex-wrap items-center gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-teal-300 focus-ring rounded"
            >
              <FaGithub aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        )}

        <ul className={styles.techList} aria-label="Technologies used">
          {tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </ul>
      </div>

      {thumbnail && (
        <div
          className={`${styles.thumbFrame} sm:order-first sm:mt-1 group-hover:border-slate-200/35`}
        >
          <Image
            src={thumbnail}
            alt={thumbnailAlt ?? `${title} preview`}
            placeholder="blur"
            loading="lazy"
            sizes="(min-width: 1280px) 220px, (min-width: 1024px) 180px, (min-width: 640px) 32vw, 100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}
    </article>
  );
}
