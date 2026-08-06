"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "nonstop:favorites";
const EMPTY_IDS: string[] = [];
const listeners = new Set<() => void>();

let favoriteIds = new Set<string>();
let favoriteIdsSnapshot: string[] = EMPTY_IDS;
let loaded = false;

function refreshSnapshot(): void {
  favoriteIdsSnapshot = Array.from(favoriteIds);
}

function loadFromStorage(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) favoriteIds = new Set(JSON.parse(raw));
  } catch {
    favoriteIds = new Set();
  }
  refreshSnapshot();
}

function persist(): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favoriteIds)));
}

function notify(): void {
  refreshSnapshot();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  loadFromStorage();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isFavorite(id: string): boolean {
  loadFromStorage();
  return favoriteIds.has(id);
}

export function getFavoriteIds(): string[] {
  loadFromStorage();
  return favoriteIdsSnapshot;
}

export function toggleFavorite(id: string): void {
  loadFromStorage();
  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
  } else {
    favoriteIds.add(id);
  }
  persist();
  notify();
}

export function useIsFavorite(id: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isFavorite(id),
    () => false,
  );
}

export function useFavoriteIds(): string[] {
  return useSyncExternalStore(subscribe, getFavoriteIds, () => EMPTY_IDS);
}
