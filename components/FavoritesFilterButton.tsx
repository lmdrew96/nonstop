"use client";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M12 3.5l2.6 5.4 5.9.7-4.3 4.1 1 5.9L12 16.9l-5.2 2.7 1-5.9-4.3-4.1 5.9-.7L12 3.5Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface FavoritesFilterButtonProps {
  active: boolean;
  count: number;
  onToggle: () => void;
}

export function FavoritesFilterButton({ active, count, onToggle }: FavoritesFilterButtonProps) {
  if (count === 0) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      className={`flex max-h-11 items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-medium transition-colors ${
        active
          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-surface-foreground)] hover:border-[var(--color-accent)]"
      }`}
    >
      <StarIcon filled={active} />
      My Dearest ({count})
    </button>
  );
}
