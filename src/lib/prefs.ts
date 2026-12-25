import { useSyncExternalStore } from "react";
import { contentLang, isAppLang, type AppLang, type Lang } from "./i18n";
import { isTheme, THEME_FOR, type Theme } from "./themes";
import type { Persona } from "./experience";
import { isAgeGroup, isInterest, type AgeGroup, type Interest } from "./age-groups";

const LANG_KEY = "artha.lang";
const AUTOPLAY_KEY = "artha.autoplay";
const PERSONA_KEY = "artha.persona";
const AGE_KEY = "artha.age";
const INTERESTS_KEY = "artha.interests";
/** "1" is large and "2" extra large. Older visits only ever stored "1". */
const BIG_KEY = "artha.big-text";
const CALM_KEY = "artha.calm";
const THEME_KEY = "artha.theme";

/** Bengali is shown until the visitor chooses another language. */
export const DEFAULT_LANG: AppLang = "bn";

/** Standard, large, extra large. */
export type TextSize = 0 | 1 | 2;
const NONE: readonly Interest[] = [];
type Stored = {
  chosen: AppLang | null;
  autoplay: boolean;
  /** From an older version of the site. No longer asked; still used to word answers for those who chose it. */
  persona: Persona | null;
  /** Null: not asked yet. "unspecified": asked, and preferred not to say. */
  age: AgeGroup | null;
  interests: readonly Interest[];
  size: TextSize;
  calm: boolean;
  /** Null: the colours follow the language. */
  look: Theme | null;
};
const SERVER: Stored = {
  chosen: null,
  autoplay: false,
  persona: null,
  age: null,
  interests: NONE,
  size: 0,
  calm: false,
  look: null,
};
const listeners = new Set<() => void>();
let cache: Stored | null = null;

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* works for this visit only */
  }
}
function readInterests(): readonly Interest[] {
  try {
    const list: unknown = JSON.parse(read(INTERESTS_KEY) ?? "[]");
    return Array.isArray(list) ? list.filter(isInterest) : NONE;
  } catch {
    return NONE;
  }
}
function load(): Stored {
  const lang = read(LANG_KEY),
    age = read(AGE_KEY),
    big = read(BIG_KEY),
    persona = read(PERSONA_KEY),
    look = read(THEME_KEY);
  return {
    chosen: isAppLang(lang) ? lang : null,
    autoplay: read(AUTOPLAY_KEY) === "1",
    age: isAgeGroup(age) ? age : null,
    interests: readInterests(),
    size: big === "2" ? 2 : big === "1" ? 1 : 0,
    calm: read(CALM_KEY) === "1",
    look: isTheme(look) ? look : null,
    persona: persona === "woman" || persona === "teen" || persona === "senior" ? persona : null,
  };
}
const snapshot = () => (cache ??= load());
function subscribe(fn: () => void) {
  const onStorage = () => {
    cache = null;
    fn();
  };
  listeners.add(fn);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}
function update(patch: Partial<Stored>) {
  cache = { ...snapshot(), ...patch };
  listeners.forEach((fn) => fn());
}

const themeOf = (s: Stored): Theme => s.look ?? THEME_FOR[s.chosen ?? DEFAULT_LANG];
/** The page colours hang on html[data-theme]; the head script in __root.tsx sets it before the first paint. */
const dress = () => {
  document.documentElement.dataset["theme"] = themeOf(snapshot());
};
function setTheme(next: Theme | null) {
  write(THEME_KEY, next);
  update({ look: next });
  dress();
}

function setLang(next: AppLang) {
  write(LANG_KEY, next);
  update({ chosen: next });
  dress();
  document.documentElement.lang = contentLang(next);
}
function setAutoplay(next: boolean) {
  write(AUTOPLAY_KEY, next ? "1" : "0");
  update({ autoplay: next });
}
/** The age group replaces the older question, so its answer is dropped rather than left to contradict this one. */
function setAge(next: AgeGroup) {
  write(AGE_KEY, next);
  write(PERSONA_KEY, null);
  update({ age: next, persona: null });
}
function toggleInterest(id: Interest) {
  const now = snapshot().interests;
  const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
  write(INTERESTS_KEY, next.length ? JSON.stringify(next) : null);
  update({ interests: next });
}

function setSize(next: TextSize) {
  write(BIG_KEY, next ? String(next) : null);
  update({ size: next });
  if (next) document.documentElement.dataset["bigText"] = next === 2 ? "xl" : "";
  else delete document.documentElement.dataset["bigText"];
}
/** Clears choices about how the site looks and speaks. Lessons, saved schemes and papers are not touched. */
export function resetPreferences() {
  for (const key of [
    LANG_KEY,
    AUTOPLAY_KEY,
    PERSONA_KEY,
    AGE_KEY,
    INTERESTS_KEY,
    BIG_KEY,
    CALM_KEY,
    THEME_KEY,
  ])
    write(key, null);
  cache = null;
}

function setCalm(next: boolean) {
  write(CALM_KEY, next ? "1" : null);
  update({ calm: next });
  document.documentElement.toggleAttribute("data-calm", next);
}

export function readAppLang(): AppLang | null {
  return typeof window === "undefined" ? null : snapshot().chosen;
}

/** One shared store, so moving between screens never waits for preferences again. */
export function usePrefs() {
  const s = useSyncExternalStore(subscribe, snapshot, () => SERVER);
  const appLang = s.chosen ?? DEFAULT_LANG;
  const lang: Lang = contentLang(appLang);
  return {
    lang,
    appLang,
    chosen: s.chosen !== null,
    setLang,
    autoplay: s.autoplay,
    setAutoplay,
    persona: s.persona,
    age: s.age,
    setAge,
    interests: s.interests,
    toggleInterest,
    size: s.size,
    setSize,
    calm: s.calm,
    setCalm,
    theme: themeOf(s),
    look: s.look,
    setTheme,
  };
}
