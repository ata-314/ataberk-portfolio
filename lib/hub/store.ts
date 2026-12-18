"use client";

import { useCallback, useSyncExternalStore } from "react";

// Favourites, recently used items and saved outputs, kept in this browser
// only (localStorage). Nothing here is sent anywhere.

const PREFIX = "ax:";
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(PREFIX + key);
  } catch {}
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value = fallback;
  if (raw) {
    try {
      value = JSON.parse(raw) as T;
    } catch {}
  }
  cache.set(key, { raw, value });
  return value;
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key?.startsWith(PREFIX) && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStored<T>(key: string, fallback: T): [T, (next: T) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => fallback,
  );
  const set = useCallback((next: T) => write(key, next), [key]);
  return [value, set];
}

const EMPTY: string[] = [];

// A set of keys (favourite tools, favourite prompts…).
export function useFavorites(kind: string) {
  const [list, set] = useStored<string[]>(`fav:${kind}`, EMPTY);
  const toggle = useCallback(
    (key: string) => set(list.includes(key) ? list.filter((k) => k !== key) : [key, ...list]),
    [list, set],
  );
  return { list, has: (key: string) => list.includes(key), toggle };
}

// The last few items opened, newest first.
export function useRecent(kind: string, max = 6) {
  const [list, set] = useStored<string[]>(`recent:${kind}`, EMPTY);
  const push = useCallback(
    (key: string) => {
      const current = read<string[]>(`recent:${kind}`, EMPTY);
      if (current[0] === key) return;
      set([key, ...current.filter((k) => k !== key)].slice(0, max));
    },
    [kind, max, set],
  );
  return { list, push };
}

export type Saved = { id: string; text: string; at: number; fav?: boolean; label?: string };
const NONE: Saved[] = [];

// Outputs a visitor chose to keep (prompt history, favourite prompts).
export function useSaved(kind: string, max = 30) {
  const [list, set] = useStored<Saved[]>(`saved:${kind}`, NONE);
  const add = useCallback(
    (text: string, label?: string) => {
      const current = read<Saved[]>(`saved:${kind}`, NONE);
      if (!text.trim() || current[0]?.text === text) return;
      const next = [{ id: Math.random().toString(36).slice(2, 10), text, at: Date.now(), label }, ...current.filter((s) => s.text !== text)];
      // Favourites are never pushed out by newer history.
      const keep = [...next.filter((s) => s.fav), ...next.filter((s) => !s.fav).slice(0, max)].sort((a, b) => b.at - a.at);
      set(keep);
    },
    [kind, max, set],
  );
  const star = useCallback((id: string) => set(list.map((s) => (s.id === id ? { ...s, fav: !s.fav } : s))), [list, set]);
  const remove = useCallback((id: string) => set(list.filter((s) => s.id !== id)), [list, set]);
  const clear = useCallback(() => set(list.filter((s) => s.fav)), [list, set]);
  return { list, add, star, remove, clear };
}
