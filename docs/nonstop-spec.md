# NonStop — Hamilton Soundboard

## Overview
A shareable, installable web soundboard for Hamilton audio clips. Nae edits clips in Audacity; the app organizes, plays, and lets friends browse them by character, song, favorites, or search.

## Stack
- **Next.js** (App Router) — matches the rest of the Chaos ecosystem, easy PWA setup
- **PWA** — installable, offline-capable once clips are cached (via `pwa-setup` skill)
- **Cloudflare R2** — audio file storage (already connected)
- **localStorage** — favorites + recently played, no auth needed for v1
- **adhdesigns-theme** — house visual style, but with room for Hamilton-flavored accent colors (deep navy/gold, era-appropriate)

No Clerk/auth for v1 — this is a shared-link app, not a multi-user account system. Can bolt on auth later if cross-device favorites become worth it.

## Data Model
```ts
interface Clip {
  id: string;
  label: string;          // "You'll Be Back" / "I am not throwing away my shot"
  character: string;       // "King George", "Hamilton", "Burr", etc.
  song: string;             // source song title
  audioUrl: string;         // R2 object URL
  durationMs?: number;
  tags?: string[];          // free-form: "iconic", "sassy", "sad", etc.
}
```
Stored as a single `clips.json` manifest (loaded client-side or via a simple API route). No DB needed for v1 — flat file is fine at soundboard scale (dozens to low hundreds of clips).

## Core Features (v1 — full-featured tier)
1. **Button grid** — tap a clip, it plays instantly (no loading spinner; pre-fetch or lazy-load smartly)
2. **Category tabs** — primary grouping by **character** (filter chips for song as secondary filter)
3. **Search** — fuzzy match against label/character/song/tags
4. **Favorites** — star a clip; favorited clips pin to a "Most Used" row at the top; persisted in localStorage
5. **Now playing indicator** — visual feedback on the active button (subtle pulse/glow, not jarring)
6. **Stop-all button** — because someone will double-tap chaos into the room

## Non-Goals for v1
- No account system / cross-device sync
- No clip upload UI — clips added by dropping files + editing `clips.json` (upload flow can be a v2 patch if it becomes annoying)
- No mixing/looping/soundboard-of-soundboards features — this is playback, not a DAW

## Sharing Note
Unlisted share link (not indexed, not posted publicly) — keeps this squarely in fan-made/personal-use territory rather than public redistribution.

## File Structure (proposed)
```
/app
  /page.tsx              — main soundboard view
  /api/clips/route.ts    — serves clips.json (or direct import if static)
/components
  ClipButton.tsx
  CategoryTabs.tsx
  SearchBar.tsx
  FavoritesRow.tsx
  StopAllButton.tsx
/lib
  clips.ts               — clip data + helpers (filter, search)
  favorites.ts           — localStorage favorites logic
/public
  /audio/                — clip files (or proxied from R2)
/data
  clips.json
```
