export default function Footer() {
  return (
    <footer
      data-nosnippet
      className="mt-20 border-t border-slate-800/70 pt-8 text-sm leading-relaxed text-slate-400"
    >
      <p>
        Built by{' '}
        <span className="font-medium text-slate-200">Felix Ferdinand</span> with{' '}
        <a
          href="https://nextjs.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-300 transition-colors hover:text-teal-300 focus-ring rounded"
        >
          Next.js
        </a>
        , TypeScript, and{' '}
        <a
          href="https://tailwindcss.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-slate-300 transition-colors hover:text-teal-300 focus-ring rounded"
        >
          Tailwind CSS
        </a>
        , set in Inter, and deployed on Vercel.
      </p>
      <p className="mt-2 text-xs text-slate-400">
        <a
          href="https://github.com/FelixFer/FelixPortfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-teal-300 hover:decoration-teal-300 focus-ring rounded"
        >
          View source on GitHub
        </a>
        <span className="mx-2 text-slate-600" aria-hidden="true">
          ·
        </span>
        <span>© {new Date().getFullYear()} Felix Ferdinand</span>
      </p>
    </footer>
  );
}
