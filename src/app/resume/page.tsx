import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import PrintResumeButton from '@/features/resume/PrintResumeButton';
import ThemeToggle from '@/components/ThemeToggle';
import { experienceGroups } from '@/data/experience';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Resume of Felix Ferdinand: AI Master student at National Dong Hwa University and Software Engineer with 2+ years of frontend, backend, and database experience.',
  alternates: {
    canonical: '/resume',
  },
};

export default function ResumePage() {
  return (
    <div className="page-canvas min-h-screen print:bg-white print:text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-10 md:px-12 md:py-16 print:max-w-none print:p-0">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--accent-ink)] transition-colors focus-ring rounded"
          >
            <FaArrowLeft
              aria-hidden="true"
              size={13}
              className="transition-transform duration-150 group-hover:-translate-x-1"
            />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <PrintResumeButton />
          </div>
        </div>

        <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0">
          <header className="border-b border-[var(--border)] pb-6 print:border-slate-300">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl print:text-slate-900">
              Felix Ferdinand
            </h1>
            <p className="mt-1 text-base font-medium text-[var(--accent-ink)] print:text-teal-700">
              Artificial Intelligence &amp; Innovative Applications Master&apos;s Student | Software
              Engineer
            </p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)] print:text-slate-600">
              <span>Hualien, Taiwan</span>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:felixfdnd@gmail.com"
                className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-ink)] print:text-slate-900 print:no-underline"
              >
                felixfdnd@gmail.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/FelixFer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-ink)] print:text-slate-900 print:no-underline"
              >
                github.com/FelixFer
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/felix-frdnnd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-ink)] print:text-slate-900 print:no-underline"
              >
                linkedin.com/in/felix-frdnnd
              </a>
            </p>
          </header>

          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] print:text-teal-700">
              Profile
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)] print:text-slate-800">
              Master&apos;s student in Artificial Intelligence and Innovative Applications at
              National Dong Hwa University with 2+ years of professional software engineering
              experience across frontend, backend, and database systems. Currently pursuing research
              in Information Retrieval and Retrieval-Augmented Generation (RAG), applying AI and
              software optimization to practical industrial challenges.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] print:text-teal-700">
              Education
            </h2>
            <ul className="mt-3 space-y-4">
              <li>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-heading)] print:text-slate-900">
                    National Dong Hwa University · Shoufeng, Hualien, Taiwan
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums print:text-slate-600">
                    Sep 2026 - Expected Jun 2028
                  </span>
                </div>
                <p className="text-sm text-[var(--text-primary)] print:text-slate-700">
                  Master of Artificial Intelligence and Innovative Applications
                </p>
              </li>
              <li>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-heading)] print:text-slate-900">
                    Universitas Multimedia Nusantara (UMN) · Tangerang, Banten, Indonesia
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums print:text-slate-600">
                    2019 - 2023
                  </span>
                </div>
                <p className="text-sm text-[var(--text-primary)] print:text-slate-700">
                  Faculty of Engineering &amp; Informatics, Informatics Major · GPA: 3.84 / 4.00
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] print:text-slate-600">
                  Thesis: Handwriting Classification of Korean Syllables Using Convolutional Neural
                  Networks
                </p>
              </li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] print:text-teal-700">
              Work Experience
            </h2>
            <div className="mt-3 space-y-6">
              {experienceGroups.map((group) => (
                <div key={`${group.company}-${group.overallPeriod}`}>
                  {group.roles.map((item) => (
                    <div key={`${item.role}-${item.period}`} className="mb-4 last:mb-0">
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[var(--text-heading)] print:text-slate-900">
                          {item.role} · {group.company}{' '}
                          {group.companyNote ? group.companyNote : ''}
                        </h3>
                        <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums print:text-slate-600">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[var(--text-primary)] print:text-slate-800">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <p className="mt-1.5 text-xs text-[var(--text-secondary)] print:text-slate-600">
                        Tech: {item.tech.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] print:text-teal-700">
              Skills &amp; Languages
            </h2>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[160px_1fr]">
              <dt className="font-semibold text-[var(--text-heading)] print:text-slate-900">
                Languages
              </dt>
              <dd className="text-[var(--text-primary)] print:text-slate-700">
                JavaScript, TypeScript, Python, Java, SQL
              </dd>

              <dt className="font-semibold text-[var(--text-heading)] print:text-slate-900">
                Frontend
              </dt>
              <dd className="text-[var(--text-primary)] print:text-slate-700">
                React, React Vite, Next.js, HTML5, CSS3, SCSS, Tailwind CSS
              </dd>

              <dt className="font-semibold text-[var(--text-heading)] print:text-slate-900">
                Mobile &amp; Backend
              </dt>
              <dd className="text-[var(--text-primary)] print:text-slate-700">
                React Native, Ionic React, Expo · Express.js, RESTful APIs, NextAuth.js, JWT
              </dd>

              <dt className="font-semibold text-[var(--text-heading)] print:text-slate-900">
                Databases
              </dt>
              <dd className="text-[var(--text-primary)] print:text-slate-700">
                PostgreSQL, MySQL
              </dd>

              <dt className="font-semibold text-[var(--text-heading)] print:text-slate-900">
                Spoken
              </dt>
              <dd className="text-[var(--text-primary)] print:text-slate-700">
                Indonesian (Native) · English (Intermediate, TOEIC 900, TOEFL ITP 560) · Mandarin
                (Beginner)
              </dd>
            </dl>
          </section>
        </article>
      </div>
    </div>
  );
}
