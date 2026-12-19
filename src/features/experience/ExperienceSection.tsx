import Link from 'next/link';
import { RxArrowTopRight } from 'react-icons/rx';
import ExperienceCard from './ExperienceCard';
import { experienceGroups } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20">
      <div className="section-nav">
        <h2
          id="experience-heading"
          className="text-sm font-bold uppercase tracking-wider text-[var(--text-heading)]"
        >
          Experience
        </h2>
      </div>

      <div className="space-y-8 lg:space-y-4">
        {experienceGroups.map((group) => (
          <ExperienceCard key={`${group.company}-${group.overallPeriod}`} group={group} />
        ))}
      </div>

      <div className="mt-8 lg:px-5">
        <Link
          href="/resume"
          className="group inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[var(--text-heading)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
        >
          <span>View Full Resume</span>
          <RxArrowTopRight
            aria-hidden="true"
            className="shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
