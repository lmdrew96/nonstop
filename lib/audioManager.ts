"use client";

import { useSyncExternalStore } from "react";

type Listener = () => void;

const activeAudio = new Map<string, HTMLAudioElement>();
const listeners = new Set<Listener>();

function notify(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isPlaying(id: string): boolean {
  return activeAudio.has(id);
}

export function getPlayingIds(): string[] {
  return Array.from(activeAudio.keys());
}

export function playClip(id: string, url: string): void {
  stopClip(id);
  const audio = new Audio(url);
  audio.addEventListener("ended", () => {
    activeAudio.delete(id);
    notify();
  });
  audio.play().catch(() => {
    activeAudio.delete(id);
    notify();
  });
  activeAudio.set(id, audio);
  notify();
}

export function stopClip(id: string): void {
  const audio = activeAudio.get(id);
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
  activeAudio.delete(id);
  notify();
}

export function stopAllClips(): void {
  activeAudio.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
  activeAudio.clear();
  notify();
}

export function useIsPlaying(id: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isPlaying(id),
    () => false,
  );
}

export function usePlayingCount(): number {
  return useSyncExternalStore(
    subscribe,
    () => activeAudio.size,
    () => 0,
  );
}
