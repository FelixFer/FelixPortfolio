export default function Footer() {
  return (
    <footer
      data-nosnippet
      className="mt-20 border-t border-[var(--border)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)]"
    >
      <p>
        Built by{' '}
        <span className="font-medium text-[var(--text-heading)]">Felix Ferdinand</span> with{' '}
        <a
          href="https://nextjs.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
        >
          Next.js
        </a>
        , TypeScript, and{' '}
        <a
          href="https://tailwindcss.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
        >
          Tailwind CSS
        </a>
        , set in Inter, and deployed on Vercel. Layout inspired by{' '}
        <a
          href="https://brittanychiang.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-ring rounded"
        >
          Brittany Chiang
        </a>
        .
      </p>
      <p className="mt-2 text-xs text-[var(--text-secondary)]">
        <a
          href="https://github.com/FelixFer/FelixPortfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:decoration-[var(--accent)] focus-ring rounded"
        >
          View source on GitHub
        </a>
        <span className="mx-2 opacity-50" aria-hidden="true">
          ·
        </span>
        <span>Press Ctrl+K to jump anywhere</span>
        <span className="mx-2 opacity-50" aria-hidden="true">
          ·
        </span>
        <span>© {new Date().getFullYear()} Felix Ferdinand</span>
      </p>
    </footer>
  );
}
