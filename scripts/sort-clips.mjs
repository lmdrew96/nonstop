#!/usr/bin/env node
// Sorts data/clips.json alphabetically by `id`.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const clipsPath = path.join(rootDir, "data", "clips.json");

const clips = JSON.parse(readFileSync(clipsPath, "utf-8"));
const sorted = [...clips].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

writeFileSync(clipsPath, `${JSON.stringify(sorted, null, 2)}\n`);

console.log(`Sorted ${sorted.length} clips by id.`);
