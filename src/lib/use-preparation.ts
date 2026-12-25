import { useCallback, useSyncExternalStore } from "react";
import { emptyPreparation, parsePreparation, type Preparation } from "./preparation";

const PREFIX = "artha.apply.";
const listeners = new Set<() => void>();
let all: Record<string, Preparation> | null = null;
const NONE: Record<string, Preparation> = {};

function load(): Record<string, Preparation> {
  const out: Record<string, Preparation> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(PREFIX)) continue;
      const value = parsePreparation(localStorage.getItem(key));
      if (value) out[key.slice(PREFIX.length)] = value;
    }
  } catch {
    /* storage unavailable */
  }
  return out;
}
const snapshot = () => (all ??= load());
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
const publish = (next: Record<string, Preparation>) => {
  all = next;
  listeners.forEach((fn) => fn());
};

export function savePreparation(id: string, prep: Preparation | null) {
  const next = { ...snapshot() };
  if (prep) next[id] = { ...prep, updatedAt: Date.now() };
  else delete next[id];
  try {
    if (next[id]) localStorage.setItem(PREFIX + id, JSON.stringify(next[id]));
    else localStorage.removeItem(PREFIX + id);
  } catch {
    /* this visit only */
  }
  publish(next);
}
export function clearPreparations() {
  for (const id of Object.keys(snapshot())) {
    try {
      localStorage.removeItem(PREFIX + id);
    } catch {
      /* nothing stored */
    }
  }
  publish({});
}
export const usePreparations = () => useSyncExternalStore(subscribe, snapshot, () => NONE);
export function usePreparation(id: string) {
  const list = usePreparations();
  const save = useCallback((prep: Preparation | null) => savePreparation(id, prep), [id]);
  return { prep: list[id] ?? null, value: list[id] ?? emptyPreparation(), save };
}
