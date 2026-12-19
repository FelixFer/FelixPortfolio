import { social } from '@/utils/social';

export default function SocialIcons() {
  return (
    <ul aria-label="Social links" className="flex flex-row items-center gap-1 text-xl">
      {social.map(({ link, logo: Icon, label }) => {
        const isExternal = link.startsWith('http');
        return (
          <li key={label}>
            <a
              href={link}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={label}
              title={label}
              className="group inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-[background-color,color,transform] duration-200 hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)] active:scale-95 focus-ring"
            >
              <Icon
                aria-hidden="true"
                className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
