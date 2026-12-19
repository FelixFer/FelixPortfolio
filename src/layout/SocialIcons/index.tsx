import { social } from '@/utils/social';

export default function SocialIcons() {
  return (
    <ul
      aria-label="Social links"
      className="mt-6 flex flex-row items-center gap-1 text-2xl text-slate-400 lg:mt-8"
    >
      {social.map(({ link, logo: Icon, label }) => {
        const isExternal = link.startsWith('http');
        return (
          <li key={label}>
            <a
              href={link}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={label}
              title={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-400 transition-colors duration-200 hover:text-teal-300 focus-ring"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
