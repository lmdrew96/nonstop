"use client";

import type { Clip } from "@/lib/clips";
import { resolveAudioUrl } from "@/lib/clips";
import { playClip, stopClip, useIsPlaying } from "@/lib/audioManager";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path d="M7 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 7 5.5Z" fill="currentColor" />
    </svg>
  );
}

function PlayingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect x="5" y="9" width="3" height="6" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "0ms" }} />
      <rect x="10.5" y="5" width="3" height="14" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "150ms" }} />
      <rect x="16" y="8" width="3" height="8" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "300ms" }} />
    </svg>
  );
}

interface ClipButtonProps {
  clip: Clip;
}

export function ClipButton({ clip }: ClipButtonProps) {
  const playing = useIsPlaying(clip.id);

  const handleClick = () => {
    if (playing) {
      stopClip(clip.id);
    } else {
      playClip(clip.id, resolveAudioUrl(clip.audioUrl));
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={playing}
      className={`clip-button flex min-h-16 items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
        playing
          ? "clip-playing border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]"
      }`}
    >
      {playing ? <PlayingIcon /> : <PlayIcon />}
      <span className="flex flex-col">
        <span>{clip.label}</span>
        <span className="text-xs font-normal opacity-60">{clip.character}</span>
      </span>
    </button>
  );
}
