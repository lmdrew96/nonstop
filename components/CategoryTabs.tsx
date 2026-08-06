"use client";

interface CategoryTabsProps {
  characters: string[];
  songs: string[];
  selectedCharacter: string | null;
  selectedSong: string | null;
  onSelectCharacter: (character: string | null) => void;
  onSelectSong: (song: string | null) => void;
}

export function CategoryTabs({
  characters,
  songs,
  selectedCharacter,
  selectedSong,
  onSelectCharacter,
  onSelectSong,
}: CategoryTabsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by character">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCharacter === null}
          onClick={() => onSelectCharacter(null)}
          className={tabClass(selectedCharacter === null)}
        >
          All
        </button>
        {characters.map((character) => (
          <button
            key={character}
            type="button"
            role="tab"
            aria-selected={selectedCharacter === character}
            onClick={() => onSelectCharacter(character)}
            className={tabClass(selectedCharacter === character)}
          >
            {character}
          </button>
        ))}
      </div>
      {songs.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="Filter by song">
          <button
            type="button"
            aria-pressed={selectedSong === null}
            onClick={() => onSelectSong(null)}
            className={chipClass(selectedSong === null)}
          >
            All songs
          </button>
          {songs.map((song) => (
            <button
              key={song}
              type="button"
              aria-pressed={selectedSong === song}
              onClick={() => onSelectSong(song)}
              className={chipClass(selectedSong === song)}
            >
              {song}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function tabClass(active: boolean): string {
  return `flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors ${
    active
      ? "bg-[var(--color-accent-secondary)] text-[var(--color-foreground)]"
      : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-surface-foreground)] hover:border-[var(--color-accent-secondary)]"
  }`;
}

function chipClass(active: boolean): string {
  return `flex min-h-11 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
    active
      ? "border-[var(--color-accent-secondary)] bg-[var(--color-accent-secondary)]/20 text-[var(--color-foreground)]"
      : "border-[var(--color-border)] text-[var(--color-foreground)] opacity-80 hover:opacity-100"
  }`;
}
