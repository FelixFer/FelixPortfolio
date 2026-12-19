import TechBadge from '@/components/TechBadge';
import { ExperienceGroup } from '@/data/experience';
import styles from './experience.module.scss';

interface ExperienceCardProps {
  group: ExperienceGroup;
}

export default function ExperienceCard({ group }: ExperienceCardProps) {
  const { company, companyNote, overallPeriod, roles } = group;
  const isGrouped = roles.length > 1;

  if (isGrouped) {
    return (
      <article className={`${styles.card} sm:grid sm:grid-cols-[28%_72%] sm:gap-4`}>
        <p className={styles.period}>{overallPeriod}</p>
        <div className="mt-1 sm:mt-0">
          <h3 className={styles.companyTitle}>
            {company}{' '}
            {companyNote && <span className={styles.companyNote}>{companyNote}</span>}
          </h3>

          <ol className={styles.timeline} aria-label={`Roles at ${company}`}>
            {roles.map((item, idx) => (
              <li key={`${item.role}-${item.period}`} className={styles.timelineItem}>
                <span
                  className={`${styles.timelineDot} ${idx === 0 ? styles.current : ''}`}
                  aria-hidden="true"
                />
                <h4 className={styles.roleTitle}>{item.role}</h4>
                <p className={styles.roleMeta}>
                  {item.period} · {item.type}
                </p>

                {item.bullets.length > 1 ? (
                  <ul className={styles.bulletList}>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.singleDesc}>{item.bullets[0]}</p>
                )}

                {item.tech.length > 0 && (
                  <ul className={styles.techList} aria-label="Technologies used">
                    {item.tech.map((t) => (
                      <TechBadge key={t} label={t} />
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </article>
    );
  }

  const single = roles[0];

  return (
    <article className={`${styles.card} sm:grid sm:grid-cols-[28%_72%] sm:gap-4`}>
      <p className={styles.period}>{single.period}</p>
      <div className="mt-1 sm:mt-0">
        <h3 className={styles.companyTitle}>
          {single.role} · <span className="text-[var(--text-primary)]">{company}</span>
        </h3>
        <p className={styles.roleMeta}>{single.type}</p>

        {single.bullets.length > 1 ? (
          <ul className={styles.bulletList}>
            {single.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.singleDesc}>{single.bullets[0]}</p>
        )}

        {single.tech.length > 0 && (
          <ul className={styles.techList} aria-label="Technologies used">
            {single.tech.map((t) => (
              <TechBadge key={t} label={t} />
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
