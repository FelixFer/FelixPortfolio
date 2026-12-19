'use client';
import { FaPrint } from 'react-icons/fa';

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-teal-400/15 px-4 py-2 text-sm font-medium text-teal-300 ring-1 ring-inset ring-teal-400/30 transition-colors hover:bg-teal-400/25 focus-ring print:hidden"
    >
      <FaPrint aria-hidden="true" className="text-xs" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
