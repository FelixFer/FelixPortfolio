'use client';
import { FaPrint } from 'react-icons/fa';

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,transform] duration-200 hover:bg-[var(--accent-soft-hover)] active:scale-[0.97] focus-ring print:hidden"
    >
      <FaPrint aria-hidden="true" className="text-xs" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
