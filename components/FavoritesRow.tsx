"use client";

import type { Clip } from "@/lib/clips";
import { ClipButton } from "@/components/ClipButton";
import { useFavoriteIds } from "@/lib/favorites";

interface FavoritesRowProps {
  clips: Clip[];
}

export function FavoritesRow({ clips }: FavoritesRowProps) {
  const favoriteIds = useFavoriteIds();
  const favoriteClips = clips.filter((c) => favoriteIds.includes(c.id));

  if (favoriteClips.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="inline-flex w-fit items-center rounded-full bg-[var(--color-accent-deep)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wide text-[var(--color-foreground)]">
        My Dearest
      </h2>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
        {favoriteClips.map((clip) => (
          <ClipButton key={clip.id} clip={clip} />
        ))}
      </div>
    </section>
  );
}
