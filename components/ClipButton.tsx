"use client";

import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/lib/clips";
import { resolveAudioUrl } from "@/lib/clips";
import { playClip, stopClip, useIsPlaying } from "@/lib/audioManager";
import { toggleFavorite, useIsFavorite } from "@/lib/favorites";

const TAG_REVEAL_DELAY_MS = 600;

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M7 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 7 5.5Z" fill="currentColor" />
    </svg>
  );
}

function PlayingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="5" y="9" width="3" height="6" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "0ms" }} />
      <rect x="10.5" y="5" width="3" height="14" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "150ms" }} />
      <rect x="16" y="8" width="3" height="8" rx="1" fill="currentColor" className="clip-eq-bar" style={{ animationDelay: "300ms" }} />
    </svg>
  );
}

function renderLabel(label: string) {
  const nodes = [];
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(label)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(label.slice(lastIndex, match.index));
    }
    nodes.push(
      match[1] !== undefined ? <strong key={key++}>{match[1]}</strong> : <em key={key++}>{match[2]}</em>
    );
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < label.length) {
    nodes.push(label.slice(lastIndex));
  }
  return nodes;
}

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

interface ClipButtonProps {
  clip: Clip;
}

export function ClipButton({ clip }: ClipButtonProps) {
  const playing = useIsPlaying(clip.id);
  const favorite = useIsFavorite(clip.id);
  const plainLabel = clip.label.replace(/\*\*(.+?)\*\*|\*(.+?)\*/g, "$1$2");
  const hasTags = Boolean(clip.tags?.length);
  const [tagsVisible, setTagsVisible] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(hoverTimeout.current), []);

  const handlePlayClick = () => {
    if (playing) {
      stopClip(clip.id);
    } else {
      playClip(clip.id, resolveAudioUrl(clip.audioUrl));
    }
  };

  const handleMouseEnter = () => {
    if (!hasTags) return;
    hoverTimeout.current = setTimeout(() => setTagsVisible(true), TAG_REVEAL_DELAY_MS);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout.current);
    setTagsVisible(false);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`clip-button group relative flex aspect-square flex-col items-stretch rounded-xl border transition-colors ${
        playing
          ? "clip-playing border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-surface-foreground)]"
      }`}
    >
      <button
        type="button"
        onClick={handlePlayClick}
        aria-pressed={playing}
        className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center ${
          playing ? "" : "hover:border-[var(--color-accent)]"
        }`}
      >
        {playing ? <PlayingIcon /> : <PlayIcon />}
        <span className="text-xs font-medium leading-tight">{renderLabel(clip.label)}</span>
        <span className="text-[10px] font-normal leading-tight opacity-60">
          {Array.isArray(clip.character) ? clip.character.join(", ") : clip.character}
        </span>
      </button>
      <button
        type="button"
        onClick={() => toggleFavorite(clip.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${plainLabel} from favorites` : `Add ${plainLabel} to favorites`}
        className={`absolute right-1 top-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
          favorite ? "text-[var(--color-accent)]" : "opacity-50 hover:opacity-90"
        }`}
      >
        <StarIcon filled={favorite} />
      </button>
      {hasTags && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 rounded-b-xl bg-[var(--color-background)]/90 px-2 py-1 text-center text-[9px] leading-tight text-[var(--color-foreground)] transition-opacity duration-300 ${
            tagsVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {clip.tags!.join(" · ")}
        </div>
      )}
    </div>
  );
}
