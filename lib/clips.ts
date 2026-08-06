import clipsData from "@/data/clips.json";

export interface Clip {
  id: string;
  label: string;
  character: string;
  song: string;
  audioUrl: string;
  durationMs?: number;
  tags?: string[];
}

export function getAllClips(): Clip[] {
  return clipsData as Clip[];
}

export function getCharacters(clips: Clip[] = getAllClips()): string[] {
  return Array.from(new Set(clips.map((c) => c.character))).sort();
}

export function getSongs(clips: Clip[] = getAllClips()): string[] {
  return Array.from(new Set(clips.map((c) => c.song))).sort();
}

export interface ClipFilters {
  character?: string;
  song?: string;
}

export function filterClips(clips: Clip[], { character, song }: ClipFilters): Clip[] {
  return clips.filter(
    (c) => (!character || c.character === character) && (!song || c.song === song),
  );
}

export function searchClips(clips: Clip[], query: string): Clip[] {
  const q = query.trim().toLowerCase();
  if (!q) return clips;
  return clips.filter(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      c.character.toLowerCase().includes(q) ||
      c.song.toLowerCase().includes(q) ||
      (c.tags ?? []).some((t) => t.toLowerCase().includes(q)),
  );
}
