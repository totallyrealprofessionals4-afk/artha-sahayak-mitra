const LESSONS_KEY = "artha.lesson-progress";
const SAVED_SCHEMES_KEY = "artha.saved-schemes";
const SCAM_REPORTS_KEY = "artha.scam-solidarity";

function readIds(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function toggleId(key: string, id: string) {
  const ids = readIds(key);
  const next = ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
  window.localStorage.setItem(key, JSON.stringify(next));
  return next;
}

const LEGACY_LESSON_MAP: Record<string, string> = {
  budget: "saving",
  bank: "payments",
  interest: "protection",
  loans: "protection",
};

export const readLessonProgress = () =>
  Array.from(new Set(readIds(LESSONS_KEY).map((id) => LEGACY_LESSON_MAP[id] ?? id)));
export const toggleLessonProgress = (id: string) => {
  const ids = readLessonProgress();
  const next = ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
  window.localStorage.setItem(LESSONS_KEY, JSON.stringify(next));
  return next;
};
/** Finishing a lesson again keeps it finished. */
export const markLessonDone = (id: string) => {
  const next = Array.from(new Set([...readLessonProgress(), id]));
  try {
    window.localStorage.setItem(LESSONS_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  return next;
};
export const readSavedSchemes = () => readIds(SAVED_SCHEMES_KEY);
export const toggleSavedScheme = (id: string) => toggleId(SAVED_SCHEMES_KEY, id);
export const readScamSolidarity = () => readIds(SCAM_REPORTS_KEY);
export const addScamSolidarity = (id: string) => {
  const ids = readIds(SCAM_REPORTS_KEY);
  if (ids.includes(id)) return ids;
  const next = [...ids, id];
  window.localStorage.setItem(SCAM_REPORTS_KEY, JSON.stringify(next));
  return next;
};
