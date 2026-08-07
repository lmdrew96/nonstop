"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { ClipButton } from "@/components/ClipButton";
import { FavoritesRow } from "@/components/FavoritesRow";
import { SearchBar } from "@/components/SearchBar";
import { StopAllButton } from "@/components/StopAllButton";
import { filterClips, getAllClips, getCharacters, getSongs, searchClips } from "@/lib/clips";

export default function Home() {
  const allClips = useMemo(() => getAllClips(), []);
  const [character, setCharacter] = useState<string | null>(null);
  const [song, setSong] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const characters = useMemo(() => getCharacters(allClips), [allClips]);
  const songs = useMemo(() => {
    const scoped = character ? filterClips(allClips, { character }) : allClips;
    return getSongs(scoped);
  }, [allClips, character]);

  const visibleClips = useMemo(() => {
    const scoped = filterClips(allClips, { character: character ?? undefined, song: song ?? undefined });
    return searchClips(scoped, query);
  }, [allClips, character, song, query]);

  const handleSelectCharacter = (next: string | null) => {
    setCharacter(next);
    setSong(null);
  };

  return (
    <main className="flex flex-1 flex-col gap-6 bg-[var(--color-background)] px-4 py-6 sm:px-8">
      <div className="grid grid-cols-3 min-w-full gap-4">
        <div className="flex"></div>
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-4xl">NonStop</h1>
          <p className="text-xs text-border font-black whitespace-nowrap">The Room Where It Happens</p>
        </div>
          <div className="flex items-center justify-end"><StopAllButton /></div>
      </div>
      <FavoritesRow clips={allClips} />
      <SearchBar value={query} onChange={setQuery} />
      <CategoryTabs
        characters={characters}
        songs={songs}
        selectedCharacter={character}
        selectedSong={song}
        onSelectCharacter={handleSelectCharacter}
        onSelectSong={setSong}
      />
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
        {visibleClips.map((clip) => (
          <ClipButton key={clip.id} clip={clip} />
        ))}
      </div>
      {visibleClips.length === 0 && (
        <p className="text-sm opacity-70">No clips match this filter yet.</p>
      )}
    </main>
  );
}
