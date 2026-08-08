"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { ClipButton } from "@/components/ClipButton";
import { FavoritesFilterButton } from "@/components/FavoritesFilterButton";
import { SearchBar } from "@/components/SearchBar";
import { StopAllButton } from "@/components/StopAllButton";
import { filterClips, getAllClips, getCharacters, getSongs, searchClips } from "@/lib/clips";
import { useFavoriteIds } from "@/lib/favorites";

export default function Home() {
  const allClips = useMemo(() => getAllClips(), []);
  const [characters, setCharacters] = useState<string[]>([]);
  const [songs, setSongs] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favoriteIds = useFavoriteIds();

  const characterOptions = useMemo(() => getCharacters(allClips), [allClips]);
  const songOptions = useMemo(() => {
    const scoped = characters.length ? filterClips(allClips, { characters }) : allClips;
    return getSongs(scoped);
  }, [allClips, characters]);
  const selectedSongs = useMemo(
    () => songs.filter((song) => songOptions.includes(song)),
    [songs, songOptions],
  );

  const visibleClips = useMemo(() => {
    const scoped = filterClips(allClips, { characters, songs: selectedSongs });
    const favorited = favoritesOnly ? scoped.filter((c) => favoriteIds.includes(c.id)) : scoped;
    return searchClips(favorited, query);
  }, [allClips, characters, selectedSongs, favoritesOnly, favoriteIds, query]);

  const handleToggleCharacter = (next: string) => {
    setCharacters((prev) => (prev.includes(next) ? prev.filter((c) => c !== next) : [...prev, next]));
  };

  const handleToggleSong = (next: string) => {
    setSongs((prev) => (prev.includes(next) ? prev.filter((s) => s !== next) : [...prev, next]));
  };

  return (
    <main className="flex flex-1 flex-col gap-6 bg-[var(--color-background)] px-4 py-6 sm:px-8">
      <div className="grid grid-cols-3 min-w-full gap-4">
        <div className="flex items-center justify-start">
          <FavoritesFilterButton
            active={favoritesOnly}
            count={favoriteIds.length}
            onToggle={() => setFavoritesOnly((v) => !v)}
          />
        </div>
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-4xl">NonStop</h1>
          <p className="text-xs text-border font-black whitespace-nowrap">The Room Where It Happens</p>
        </div>
          <div className="flex items-center justify-end"><StopAllButton /></div>
      </div>
      <SearchBar value={query} onChange={setQuery} />
      <CategoryTabs
        characters={characterOptions}
        songs={songOptions}
        selectedCharacters={characters}
        selectedSongs={selectedSongs}
        onToggleCharacter={handleToggleCharacter}
        onToggleSong={handleToggleSong}
        onClearCharacters={() => setCharacters([])}
        onClearSongs={() => setSongs([])}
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
