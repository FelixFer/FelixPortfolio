interface TechBadgeProps {
  label: string;
}

export default function TechBadge({ label }: TechBadgeProps) {
  return (
    <li
      className="rounded-full border border-transparent px-3 py-1 text-xs font-medium leading-5 transition-colors duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft-hover)]"
      style={{
        backgroundColor: 'var(--accent-soft)',
        color: 'var(--accent-ink)',
      }}
    >
      {label}
    </li>
  );
}
