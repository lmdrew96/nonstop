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

/**
 * clips.json can store either a full URL (R2, or any other host) or a path
 * relative to the R2 public bucket. Relative paths resolve against
 * NEXT_PUBLIC_R2_PUBLIC_BASE_URL when set, and fall back to /public/audio
 * (the current local dev clips) otherwise.
 */
export function resolveAudioUrl(audioUrl: string): string {
  if (/^https?:\/\//i.test(audioUrl)) return audioUrl;
  const base = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
  return base ? `${base.replace(/\/$/, "")}/${audioUrl.replace(/^\//, "")}` : audioUrl;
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
