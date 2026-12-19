'use client';
import { FaUser, FaBriefcase, FaCode, FaUsers } from 'react-icons/fa';

interface MobileNavProps {
  activeLink: string;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', icon: FaUser },
  { id: 'experience', label: 'Work', icon: FaBriefcase },
  { id: 'projects', label: 'Projects', icon: FaCode },
  { id: 'organizations', label: 'Orgs', icon: FaUsers },
];

export default function MobileNav({ activeLink }: MobileNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <div
        className="rounded-full border px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--surface-nav)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <ul className="grid grid-cols-4 items-center gap-1">
          {NAV_LINKS.map(({ id, label, icon: Icon }) => {
            const isActive = activeLink === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1.5 text-[11px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-95 focus-ring [-webkit-tap-highlight-color:transparent]"
                  style={
                    isActive
                      ? {
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent-ink)',
                        }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <Icon size={15} aria-hidden="true" className="shrink-0" />
                  <span className="leading-none">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
