"use client";

import { useSyncExternalStore } from "react";

// Saved places live in this browser only (localStorage), so no account is needed.
const KEY = "ayumi-shortlist";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage blocked: keep in memory */ }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; listener(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}

export function useShortlist() {
  const list = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = (slug: string) => write(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
  const clear = () => write([]);
  return { list, toggle, clear, has: (slug: string) => list.includes(slug) };
}
