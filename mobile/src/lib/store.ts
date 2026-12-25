import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";
import type { DbScheme } from "@shared/apply";
import { BUNDLED_GUIDES, buildCatalog } from "@shared/catalog";
import type { ChatMessage } from "@shared/chat-stream";
import type { Persona } from "@shared/experience";
import { isAgeGroup, type AgeGroup } from "@shared/age-groups";
import { contentLang, isAppLang, type AppLang } from "@shared/i18n";
import { emptyPreparation, parsePreparation, type Preparation } from "@shared/preparation";

export type WorkshopSession = { id: string; title: string; starts_at: string; venue: string };
export type SavedQuestion = {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
};
type State = {
  ready: boolean;
  onboarded: boolean;
  appLang: AppLang;
  persona: Persona | null;
  /** Null: not asked yet. */
  age: AgeGroup | null;
  lessons: string[];
  saved: string[];
  preparations: Record<string, Preparation>;
  guides: { rows: DbScheme[]; at: number };
  workshops: { rows: WorkshopSession[]; at: number };
  questions: SavedQuestion[];
};
const INITIAL: State = {
  ready: false,
  onboarded: false,
  appLang: "bn",
  persona: null,
  age: null,
  lessons: [],
  saved: [],
  preparations: {},
  guides: { rows: BUNDLED_GUIDES, at: 0 },
  workshops: { rows: [], at: 0 },
  questions: [],
};
const PREFIX = "artha.";
const KEYS = [
  "onboarded",
  "appLang",
  "persona",
  "age",
  "lessons",
  "saved",
  "preparations",
  "guides",
  "workshops",
  "questions",
] as const;
type Key = (typeof KEYS)[number];

let state: State = INITIAL;
const listeners = new Set<() => void>();
const publish = (next: State) => {
  state = next;
  listeners.forEach((fn) => fn());
};
export const getState = () => state;

/** Changes the screen at once and writes to the phone in the background. */
export function setState(patch: Partial<Pick<State, Key>>) {
  publish({ ...state, ...patch });
  const pairs = (Object.keys(patch) as Key[]).map(
    (k) => [PREFIX + k, JSON.stringify(state[k])] as [string, string],
  );
  AsyncStorage.multiSet(pairs).catch(() => {
    /* phone storage full: the change lasts until the app closes */
  });
}

const strings = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
export const isGuide = (v: unknown): v is DbScheme => {
  const s = v as DbScheme | null;
  return Boolean(
    s &&
    typeof s.id === "string" &&
    s.name?.en &&
    s.short_description?.en !== undefined &&
    Array.isArray(s.documents?.en) &&
    Array.isArray(s.documents?.bn) &&
    Array.isArray(s.documents?.hi) &&
    Array.isArray(s.steps?.en) &&
    Array.isArray(s.where_to_apply),
  );
};

/** Reads everything once at start. A damaged entry falls back to its default instead of stopping the app. */
export async function hydrate() {
  const read: Partial<Record<Key, unknown>> = {};
  try {
    for (const [key, raw] of await AsyncStorage.multiGet(KEYS.map((k) => PREFIX + k))) {
      if (raw)
        try {
          read[key.slice(PREFIX.length) as Key] = JSON.parse(raw);
        } catch {
          /* skip */
        }
    }
  } catch {
    /* start fresh */
  }
  const preparations: Record<string, Preparation> = {};
  for (const [id, value] of Object.entries((read.preparations as Record<string, unknown>) ?? {})) {
    const prep = parsePreparation(JSON.stringify(value));
    if (prep) preparations[id] = prep;
  }
  const guides = read.guides as State["guides"] | undefined;
  const rows = Array.isArray(guides?.rows) ? guides.rows.filter(isGuide) : [];
  const workshops = read.workshops as State["workshops"] | undefined;
  publish({
    ready: true,
    onboarded: read.onboarded === true,
    appLang: isAppLang(read.appLang) ? read.appLang : "bn",
    persona:
      read.persona === "woman" || read.persona === "teen" || read.persona === "senior"
        ? read.persona
        : null,
    age: isAgeGroup(read.age) ? read.age : null,
    lessons: strings(read.lessons),
    saved: strings(read.saved),
    preparations,
    guides: rows.length ? { rows, at: Number(guides?.at) || 0 } : INITIAL.guides,
    workshops: Array.isArray(workshops?.rows)
      ? { rows: workshops.rows, at: Number(workshops.at) || 0 }
      : INITIAL.workshops,
    questions: Array.isArray(read.questions) ? (read.questions as SavedQuestion[]) : [],
  });
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
/** Re-renders a screen only when the part it uses changes. */
export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(state),
  );
}
export const useLang = () => contentLang(useStore((s) => s.appLang));

let catalogFor: DbScheme[] | null = null;
let catalog: DbScheme[] = [];
export function useCatalog() {
  return useStore((s) => {
    if (s.guides.rows !== catalogFor) {
      catalogFor = s.guides.rows;
      catalog = buildCatalog(catalogFor);
    }
    return catalog;
  });
}

export const markLesson = (id: string) => {
  if (!state.lessons.includes(id)) setState({ lessons: [...state.lessons, id] });
};
export const toggleSaved = (id: string) =>
  setState({
    saved: state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id],
  });
export const preparationOf = (id: string) => state.preparations[id] ?? emptyPreparation();
export function savePreparation(id: string, prep: Preparation | null) {
  const next = { ...state.preparations };
  if (prep) next[id] = { ...prep, updatedAt: Date.now() };
  else delete next[id];
  setState({ preparations: next });
}
export function saveQuestion(q: SavedQuestion) {
  setState({ questions: [q, ...state.questions.filter((x) => x.id !== q.id)].slice(0, 20) });
}
/** Deletes everything a person entered. The language and the downloaded scheme list stay. */
export async function clearPersonalData() {
  const { appLang, guides, workshops } = state;
  await AsyncStorage.multiRemove(KEYS.map((k) => PREFIX + k)).catch(() => {});
  publish({ ...INITIAL, ready: true, onboarded: true, appLang, guides, workshops });
  setState({ onboarded: true, appLang, guides, workshops });
}
