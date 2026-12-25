import { useSyncExternalStore } from "react";
import {
  readLessonProgress,
  readSavedSchemes,
  markLessonDone,
  toggleSavedScheme,
} from "./local-progress";

/** Lesson progress and saved schemes as shared state, kept in browser storage. */
function createList(read: () => string[]) {
  let cache: string[] | null = null;
  const listeners = new Set<() => void>();
  const EMPTY: string[] = [];
  const set = (next: string[]) => {
    cache = next;
    listeners.forEach((fn) => fn());
  };
  const use = () =>
    useSyncExternalStore(
      (fn) => {
        listeners.add(fn);
        return () => {
          listeners.delete(fn);
        };
      },
      () => (cache ??= read()),
      () => EMPTY,
    );
  return { use, set };
}
const lessons = createList(readLessonProgress);
const saved = createList(readSavedSchemes);
export const useLessonProgress = lessons.use;
export const finishLesson = (id: string) => lessons.set(markLessonDone(id));
export const useSavedSchemes = saved.use;
export const toggleSaved = (id: string) => saved.set(toggleSavedScheme(id));
