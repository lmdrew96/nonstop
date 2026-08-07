"use client";

import { stopAllClips, usePlayingCount } from "@/lib/audioManager";

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  );
}

export function StopAllButton() {
  const playingCount = usePlayingCount();

  if (playingCount === 0) return null;

  return (
    <button
      type="button"
      onClick={stopAllClips}
      className="flex max-h-11 flex-col rounded-full items-center justify-center px-4 py-1 bg-(--color-accent) text-xs font-medium text-(--color-accent-foreground)"
    >
      <StopIcon />
      Stop all ({playingCount})
    </button>
  );
}
