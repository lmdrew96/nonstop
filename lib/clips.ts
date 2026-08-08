import Fuse from "fuse.js";
import clipsData from "@/data/clips.json";

export interface Clip {
  id: string;
  label: string;
  character: string | string[];
  song: string;
  audioUrl: string;
  durationMs?: number;
  tags?: string[];
}

function characterList(character: string | string[]): string[] {
  return Array.isArray(character) ? character : [character];
}

export function getAllClips(): Clip[] {
  return clipsData as Clip[];
}

/**
 * clips.json stores either a full URL (R2, or any other host) or a bare
 * filename. Bare filenames resolve against NEXT_PUBLIC_R2_PUBLIC_BASE_URL
 * (matching the flat structure R2 objects get uploaded with — no folder
 * prefix) when set, and fall back to /public/audio otherwise.
 */
export function resolveAudioUrl(audioUrl: string): string {
  if (/^https?:\/\//i.test(audioUrl)) return audioUrl;
  const filename = audioUrl.replace(/^\/?(audio\/)?/, "");
  const base = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
  return base ? `${base.replace(/\/$/, "")}/${filename}` : `/audio/${filename}`;
}

export function getCharacters(clips: Clip[] = getAllClips()): string[] {
  return Array.from(new Set(clips.flatMap((c) => characterList(c.character)))).sort();
}

export function getSongs(clips: Clip[] = getAllClips()): string[] {
  return Array.from(new Set(clips.map((c) => c.song))).sort();
}

export interface ClipFilters {
  characters?: string[];
  songs?: string[];
}

export function filterClips(clips: Clip[], { characters, songs }: ClipFilters): Clip[] {
  return clips.filter(
    (c) =>
      (!characters?.length || characterList(c.character).some((name) => characters.includes(name))) &&
      (!songs?.length || songs.includes(c.song)),
  );
}

export function searchClips(clips: Clip[], query: string): Clip[] {
  const q = query.trim();
  if (!q) return clips;
  const fuse = new Fuse(clips, {
    keys: [
      { name: "label", weight: 0.6 },
      { name: "character", weight: 0.25 },
      { name: "tags", weight: 0.15 },
    ],
    threshold: 0.3,
    ignoreLocation: true,
  });
  return fuse.search(q).map((result) => result.item);
}
