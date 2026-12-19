import TechBadge from '@/components/TechBadge';
import { organizations } from '@/data/organizations';

export default function OrganizationsSection() {
  return (
    <section id="organizations" aria-labelledby="organizations-heading" className="scroll-mt-20">
      <div className="section-nav">
        <h2
          id="organizations-heading"
          className="text-sm font-bold uppercase tracking-wider text-[var(--text-heading)]"
        >
          Campus &amp; Organizations
        </h2>
      </div>

      <div className="mb-4 hidden lg:block lg:px-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Campus &amp; Organizations
        </p>
      </div>

      <div className="space-y-6 lg:space-y-3">
        {organizations.map((org) => (
          <article
            key={`${org.organization}-${org.period}`}
            className="group rounded-xl py-1 sm:grid sm:grid-cols-[28%_72%] sm:gap-4 lg:border lg:border-transparent lg:p-5 lg:transition-[background-color,border-color] lg:duration-200 lg:hover:border-[var(--border)] lg:hover:bg-[var(--surface-hover)]"
          >
            <p className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)] tabular-nums">
              {org.period}
            </p>
            <div className="mt-1 sm:mt-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover:-translate-y-0.5">
              <h3 className="text-base font-semibold leading-snug text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent-ink)]">
                {org.role} · <span className="text-[var(--text-primary)]">{org.organization}</span>
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{org.type}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {org.description}
              </p>
              {org.tech.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {org.tech.map((t) => (
                    <TechBadge key={t} label={t} />
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
