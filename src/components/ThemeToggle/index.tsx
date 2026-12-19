'use client';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '@/components/ThemeProvider';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!isDark}
      title={isDark ? 'Switch to light theme (T)' : 'Switch to dark theme (T)'}
      className={`group relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-[inset_0_1px_0_var(--top-highlight)] transition-[background-color,border-color,color,transform] duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)] active:scale-95 focus-ring ${className}`}
    >
      <FaSun
        aria-hidden="true"
        size={16}
        className={`absolute transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-45 scale-75'
        }`}
      />
      <FaMoon
        aria-hidden="true"
        size={15}
        className={`absolute transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark ? 'opacity-0 rotate-45 scale-75' : 'opacity-100 rotate-0 scale-100'
        }`}
      />
    </button>
  );
}
