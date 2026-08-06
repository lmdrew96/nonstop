#!/usr/bin/env node
// Scans public/audio for .mp3 files not yet in data/clips.json and appends
// stub entries. character/song/tags/label are guesses to fill in by hand —
// see docs/r2-setup.md for the full add-a-clip flow.
//
// Export tools drop files as "#_<TITLE>_(Vocals).mp3" (e.g.
// "5_Me? I Loved Him_(Vocals).mp3"). Before syncing, files matching that
// pattern are renamed on disk to "<TITLE>.mp3" so the label, audioUrl, and
// actual filename all stay in sync.

import { readdirSync, readFileSync, renameSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const audioDir = path.join(rootDir, "public", "audio");
const clipsPath = path.join(rootDir, "data", "clips.json");

function normalizeSourceFilename(filename) {
  const ext = path.extname(filename);
  const base = filename.slice(0, -ext.length);
  const normalized = base.replace(/^\d+_/, "").replace(/_\(Vocals\)$/i, "");
  return `${normalized}${ext}`;
}

function normalizeToFilename(audioUrl) {
  let raw = audioUrl;
  if (/^https?:\/\//i.test(raw)) {
    try {
      raw = new URL(raw).pathname;
    } catch {
      // not a valid URL, fall through and treat as a path
    }
  }
  raw = decodeURIComponent(raw);
  return raw.replace(/^\/?(audio\/)?/, "");
}

function slugify(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uniqueId(baseId, existingIds) {
  if (!existingIds.has(baseId)) return baseId;
  let n = 2;
  while (existingIds.has(`${baseId}-${n}`)) n++;
  return `${baseId}-${n}`;
}

const clips = JSON.parse(readFileSync(clipsPath, "utf-8"));
const knownFilenames = new Set(clips.map((c) => normalizeToFilename(c.audioUrl)));
const existingIds = new Set(clips.map((c) => c.id));

const rawFiles = readdirSync(audioDir).filter((f) => f.toLowerCase().endsWith(".mp3"));

const localFiles = rawFiles.map((filename) => {
  const normalized = normalizeSourceFilename(filename);
  if (normalized === filename) return filename;

  const targetPath = path.join(audioDir, normalized);
  if (existsSync(targetPath)) {
    console.warn(`Skipping rename: "${normalized}" already exists (from "${filename}").`);
    return filename;
  }

  renameSync(path.join(audioDir, filename), targetPath);
  console.log(`Renamed "${filename}" -> "${normalized}"`);
  return normalized;
});

const newFiles = localFiles.filter((f) => !knownFilenames.has(f));

if (newFiles.length === 0) {
  console.log("clips.json is already up to date with public/audio.");
  process.exit(0);
}

const newEntries = newFiles.map((filename) => {
  const label = filename.replace(/\.mp3$/i, "");
  const id = uniqueId(slugify(filename), existingIds);
  existingIds.add(id);
  return {
    id,
    label,
    character: "",
    song: "",
    audioUrl: encodeURIComponent(filename),
    tags: [],
  };
});

writeFileSync(clipsPath, `${JSON.stringify([...clips, ...newEntries], null, 2)}\n`);

console.log(`Added ${newEntries.length} new clip${newEntries.length === 1 ? "" : "s"} to data/clips.json:\n`);
for (const entry of newEntries) {
  console.log(`  - ${entry.id} ("${entry.label}")`);
}
console.log("\nFill in `character` and `song` on each before shipping.");
