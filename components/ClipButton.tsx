"use client";

import type { Clip } from "@/lib/clips";
import { resolveAudioUrl } from "@/lib/clips";
import { playClip, stopClip, useIsPlaying } from "@/lib/audioManager";
import { toggleFavorite, useIsFavorite } from "@/lib/favorites";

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

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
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

interface ClipButtonProps {
  clip: Clip;
}

export function ClipButton({ clip }: ClipButtonProps) {
  const playing = useIsPlaying(clip.id);
  const favorite = useIsFavorite(clip.id);

  const handlePlayClick = () => {
    if (playing) {
      stopClip(clip.id);
    } else {
      playClip(clip.id, resolveAudioUrl(clip.audioUrl));
    }
  };

  return (
    <div
      className={`clip-button flex min-h-16 items-stretch rounded-xl border transition-colors ${
        playing
          ? "clip-playing border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-surface-foreground)]"
      }`}
    >
      <button
        type="button"
        onClick={handlePlayClick}
        aria-pressed={playing}
        className={`flex flex-1 items-center gap-2 rounded-l-xl px-4 py-3 text-left text-sm font-medium ${
          playing ? "" : "hover:border-[var(--color-accent)]"
        }`}
      >
        {playing ? <PlayingIcon /> : <PlayIcon />}
        <span className="flex flex-col">
          <span>{clip.label}</span>
          <span className="text-xs font-normal opacity-60">
            {Array.isArray(clip.character) ? clip.character.join(", ") : clip.character}
          </span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => toggleFavorite(clip.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${clip.label} from favorites` : `Add ${clip.label} to favorites`}
        className={`flex w-11 shrink-0 items-center justify-center rounded-r-xl ${
          favorite ? "text-[var(--color-accent)]" : "opacity-50 hover:opacity-90"
        }`}
      >
        <StarIcon filled={favorite} />
      </button>
    </div>
  );
}
