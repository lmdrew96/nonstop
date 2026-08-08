"use client";

import { useState, type ReactNode } from "react";

interface CategoryTabsProps {
  characters: string[];
  songs: string[];
  selectedCharacters: string[];
  selectedSongs: string[];
  onToggleCharacter: (character: string) => void;
  onToggleSong: (song: string) => void;
  onClearCharacters: () => void;
  onClearSongs: () => void;
}

export function CategoryTabs({
  characters,
  songs,
  selectedCharacters,
  selectedSongs,
  onToggleCharacter,
  onToggleSong,
  onClearCharacters,
  onClearSongs,
}: CategoryTabsProps) {
  const [charactersOpen, setCharactersOpen] = useState(false);
  const [songsOpen, setSongsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <FilterSection
        label="Characters"
        open={charactersOpen}
        onToggleOpen={() => setCharactersOpen((v) => !v)}
        selectedCount={selectedCharacters.length}
      >
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by character">
          <button
            type="button"
            aria-pressed={selectedCharacters.length === 0}
            onClick={onClearCharacters}
            className={chipClass(selectedCharacters.length === 0)}
          >
            All
          </button>
          {characters.map((character) => (
            <button
              key={character}
              type="button"
              aria-pressed={selectedCharacters.includes(character)}
              onClick={() => onToggleCharacter(character)}
              className={chipClass(selectedCharacters.includes(character))}
            >
              {character}
            </button>
          ))}
        </div>
      </FilterSection>
      {songs.length > 0 && (
        <FilterSection
          label="Songs"
          open={songsOpen}
          onToggleOpen={() => setSongsOpen((v) => !v)}
          selectedCount={selectedSongs.length}
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by song">
            <button
              type="button"
              aria-pressed={selectedSongs.length === 0}
              onClick={onClearSongs}
              className={chipClass(selectedSongs.length === 0)}
            >
              All songs
            </button>
            {songs.map((song) => (
              <button
                key={song}
                type="button"
                aria-pressed={selectedSongs.includes(song)}
                onClick={() => onToggleSong(song)}
                className={chipClass(selectedSongs.includes(song))}
              >
                {song}
              </button>
            ))}
          </div>
        </FilterSection>
      )}
    </div>
  );
}

interface FilterSectionProps {
  label: string;
  open: boolean;
  onToggleOpen: () => void;
  selectedCount: number;
  children: ReactNode;
}

function FilterSection({ label, open, onToggleOpen, selectedCount, children }: FilterSectionProps) {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={open}
        className="flex min-h-11 w-fit items-center gap-1.5 text-xs font-medium uppercase tracking-wide opacity-80 hover:opacity-100"
      >
        <ChevronIcon open={open} />
        {label}
        {selectedCount > 0 && (
          <span className="rounded-full bg-[var(--color-accent-secondary)] px-1.5 py-0.5 text-[10px] text-[var(--color-foreground)]">
            {selectedCount}
          </span>
        )}
      </button>
      {open && children}
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-90" : ""}`}
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function chipClass(active: boolean): string {
  return `flex min-h-11 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
    active
      ? "border-[var(--color-accent-secondary)] bg-[var(--color-accent-secondary)]/20 text-[var(--color-foreground)]"
      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-surface-foreground)] opacity-80 hover:opacity-100 hover:border-[var(--color-accent-secondary)]"
  }`;
}
